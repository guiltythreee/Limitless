/* Limitless account-scoped localStorage cloud sync.
 * The existing modules keep their storage formats and local-first APIs.
 * This adapter mirrors their first-party localStorage records to Supabase.
 */
(function () {
  "use strict";

  const client = window.limitlessSupabase;
  if (!client || !window.localStorage) return;

  const TABLE = "user_progress";
  const OWNER_KEY = "limitless.cloud-sync.owner";
  const PENDING_PREFIX = "__limitless.cloud-sync.pending.";
  const GUEST_KEY = "__limitless.cloud-sync.guest.v1";
  const GUEST_IMPORT_KEY = "__limitless.cloud-sync.guest-import-user";
  const SIGNOUT_START_KEY = "__limitless.cloud-sync.signout-start";
  const SIGNOUT_DONE_KEY = "__limitless.cloud-sync.signout-done";
  const DEBOUNCE_MS = 450;
  const RETRY_BASE_MS = 1000;
  const RETRY_MAX_MS = 30000;
  const original = {
    getItem: Storage.prototype.getItem,
    setItem: Storage.prototype.setItem,
    removeItem: Storage.prototype.removeItem,
    clear: Storage.prototype.clear
  };

  let activeUserId = null;
  let syncingUserId = null;
  let queuedRefreshUserId = null;
  let ready = false;
  let suppress = false;
  let timer = null;
  let inFlight = Promise.resolve();
  let pending = new Map();
  let revisionByKey = new Map();
  let activeGeneration = null;
  let pendingOwnerUserId = null;
  let outboxRestoreFailedUserId = null;
  let guestChanges = new Map();
  let externalSignoutCleanup =
    localStorage.getItem(SIGNOUT_START_KEY) !== localStorage.getItem(SIGNOUT_DONE_KEY);
  let state = "signed-out";
  let lastRefreshAt = 0;
  let retryAttempt = 0;
  let retryTimer = null;

  function clearNetworkRetry() {
    if (retryTimer) clearTimeout(retryTimer);
    retryTimer = null;
  }

  function scheduleNetworkRetry(userId) {
    if (!userId || retryTimer) return;
    const delay = Math.min(RETRY_BASE_MS * (2 ** Math.min(retryAttempt, 5)), RETRY_MAX_MS);
    retryAttempt += 1;
    retryTimer = setTimeout(() => {
      retryTimer = null;
      if (activeUserId !== userId) return;
      if (ready) void flush();
      else void syncUser(userId, true);
    }, delay);
  }

  function isRetryableRemoteError(error) {
    const status = Number(error?.status ?? error?.statusCode);
    return !Number.isFinite(status) || status === 0 || status === 408 || status === 425 || status === 429 || status >= 500;
  }

  function pendingStorageKey(userId) {
    return PENDING_PREFIX + userId;
  }

  function recoveryStorageKey(userId) {
    return "__limitless.cloud-sync.recovery." + userId;
  }

  // While an account's main outbox is unreadable, keep newer local edits in a
  // separate journal. This is especially important for deletes: a missing
  // localStorage key alone cannot distinguish a deliberate delete from an
  // absent value after a reload.
  function persistPausedLocalChanges(userId, rowsToApply) {
    if (!userId || !Array.isArray(rowsToApply)) return false;
    const key = recoveryStorageKey(userId);
    try {
      const raw = original.getItem.call(localStorage, key);
      const rows = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(rows)) return false;
      const changes = new Map();
      for (const existing of rows) {
        if (!existing || typeof existing.storage_key !== "string" ||
            !isSyncable(existing.storage_key) ||
            typeof existing.is_deleted !== "boolean" ||
            (!existing.is_deleted && typeof existing.value_text !== "string")) return false;
        changes.set(existing.storage_key, existing);
      }
      for (const row of rowsToApply) {
        if (!row || typeof row.storage_key !== "string" || !isSyncable(row.storage_key) ||
            typeof row.is_deleted !== "boolean" ||
            (!row.is_deleted && typeof row.value_text !== "string")) return false;
        changes.set(row.storage_key, {
          storage_key: row.storage_key,
          value_text: row.is_deleted ? null : row.value_text,
          is_deleted: row.is_deleted
        });
      }
      // Commit the complete batch with one storage write. In particular,
      // clear() must never leave a prefix of tombstones if journaling fails.
      original.setItem.call(localStorage, key, JSON.stringify([...changes.values()]));
      return true;
    } catch (error) {
      console.warn("Limitless paused local edits could not be journaled:", error.message || error);
      return false;
    }
  }

  function persistPausedLocalChange(userId, row) {
    return persistPausedLocalChanges(userId, [row]);
  }

  function restorePausedLocalChanges(userId) {
    const key = recoveryStorageKey(userId);
    try {
      const raw = original.getItem.call(localStorage, key);
      if (!raw) return true;
      const rows = JSON.parse(raw);
      if (!Array.isArray(rows)) return false;
      for (const row of rows) {
        if (!row || typeof row.storage_key !== "string" || !isSyncable(row.storage_key) ||
            typeof row.is_deleted !== "boolean" ||
            (!row.is_deleted && typeof row.value_text !== "string")) return false;
        const previous = pending.get(row.storage_key);
        const restored = {
          storage_key: row.storage_key,
          value_text: row.is_deleted ? null : row.value_text,
          is_deleted: row.is_deleted,
          recoveryConflict: true
        };
        if (previous && Object.prototype.hasOwnProperty.call(previous, "base_revision")) {
          restored.base_revision = previous.base_revision;
        }
        if (previous?.generation) restored.generation = previous.generation;
        else if (activeGeneration) restored.generation = activeGeneration;
        pending.set(row.storage_key, restored);
      }
      return true;
    } catch (error) {
      console.warn("Limitless paused local edits could not be restored:", error.message || error);
      return false;
    }
  }

  function clearPausedLocalChanges(userId) {
    try {
      original.removeItem.call(localStorage, recoveryStorageKey(userId));
      return true;
    } catch (error) {
      console.warn("Limitless paused local edit journal could not be cleared:", error.message || error);
      return false;
    }
  }

  // Keep a per-account outbox in localStorage. If the network is unavailable
  // or the browser closes before a compare-and-set request finishes, the next session can
  // replay these exact local writes after hydrating that same account.
  function persistPending(userId = activeUserId) {
    if (!userId) return true;
    const key = pendingStorageKey(userId);
    try {
      if (pending.size) {
        original.setItem.call(localStorage, key, JSON.stringify([...pending.values()]));
      } else {
        original.removeItem.call(localStorage, key);
      }
      return true;
    } catch (error) {
      console.warn("Limitless cloud sync outbox could not be saved:", error.message || error);
      return false;
    }
  }

  function restorePending(userId) {
    pending.clear();
    try {
      const raw = localStorage.getItem(pendingStorageKey(userId));
      const rows = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(rows)) return false;
      for (const row of rows) {
        // Known local-only legacy entries may be discarded at the sync boundary,
        // but malformed records must not cause the durable outbox to be replaced.
        if (!row || typeof row.storage_key !== "string") return false;
        if (!isSyncable(row.storage_key)) continue;
        if (typeof row.is_deleted !== "boolean") return false;
        if (!row.is_deleted && typeof row.value_text !== "string") return false;
        const restored = {
          storage_key: row.storage_key,
          value_text: row.is_deleted ? null : row.value_text,
          is_deleted: row.is_deleted
        };
        if (Number.isInteger(row.base_revision) && row.base_revision >= 1) restored.base_revision = row.base_revision;
        else if (row.base_revision === null) restored.base_revision = null;
        if (typeof row.generation === "string") restored.generation = row.generation;
        if (row.conflict && typeof row.conflict === "object") restored.conflict = row.conflict;
        pending.set(row.storage_key, restored);
      }
      return true;
    } catch (error) {
      console.warn("Limitless cloud sync outbox could not be restored:", error.message || error);
      return false;
    }
  }

  function persistGuest() {
    try {
      // Older releases may have moved local-only book records into the guest
      // snapshot before clearing the active localStorage surface. Preserve
      // those records even when syncable guest progress is imported/discarded.
      let preservedBookRows = [];
      try {
        const raw = localStorage.getItem(GUEST_KEY);
        const rows = raw ? JSON.parse(raw) : [];
        if (Array.isArray(rows)) {
          preservedBookRows = rows.filter(row =>
            row && isLocalOnlyBookDataKey(row.storage_key) &&
            typeof row.is_deleted === "boolean" &&
            (row.is_deleted || typeof row.value_text === "string")
          );
        }
      } catch { /* Keep the in-memory guest map; malformed snapshots are not trusted. */ }
      const rows = [...preservedBookRows, ...guestChanges.values()];
      if (rows.length) {
        original.setItem.call(localStorage, GUEST_KEY, JSON.stringify(rows));
      } else {
        original.removeItem.call(localStorage, GUEST_KEY);
      }
      return true;
    } catch (error) {
      console.warn("Limitless guest progress could not be saved:", error.message || error);
      return false;
    }
  }

  function restoreGuest() {
    try {
      const raw = localStorage.getItem(GUEST_KEY);
      const rows = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(rows)) return;
      for (const row of rows) {
        if (!row || typeof row.storage_key !== "string" || typeof row.is_deleted !== "boolean") continue;
        if (!row.is_deleted && typeof row.value_text !== "string") continue;
        if (isLocalOnlyBookDataKey(row.storage_key)) {
          // Recover pre-boundary guest records locally if an older release
          // moved them out of the active storage surface. Never upload them.
          if (!row.is_deleted && localStorage.getItem(row.storage_key) === null) {
            try {
              original.setItem.call(localStorage, row.storage_key, row.value_text);
            } catch (error) {
              console.warn("Local-only book data could not be restored from the guest snapshot:", error.message || error);
            }
          }
          continue;
        }
        if (!isSyncable(row.storage_key)) continue;
        guestChanges.set(row.storage_key, {
          storage_key: row.storage_key,
          value_text: row.is_deleted ? null : row.value_text,
          is_deleted: row.is_deleted
        });
      }
    } catch (error) {
      console.warn("Limitless guest progress could not be restored:", error.message || error);
    }
  }

  function clearGuest() {
    // Clear the retry-choice marker first. The durable guest snapshot is the
    // source of recovery and must remain intact if either removal fails.
    try {
      original.removeItem.call(localStorage, GUEST_IMPORT_KEY);
    } catch (error) {
      console.warn("Limitless guest choice could not be cleared:", error.message || error);
      return false;
    }

    const previous = new Map(guestChanges);
    guestChanges.clear();
    if (!persistGuest()) {
      guestChanges = previous;
      return false;
    }
    return true;
  }

  async function resolveGuestProgress(importGuest, userId = activeUserId) {
    if (!userId || activeUserId !== userId || !ready) return false;
    if (!importGuest) {
      return clearGuest();
    }

    const rows = [...guestChanges.values()];
    let previousLocal;
    let previousPending;
    try {
      previousLocal = new Map(rows.map(row => [
        row.storage_key, original.getItem.call(localStorage, row.storage_key)
      ]));
      previousPending = new Map(rows.map(row => [
        row.storage_key, pending.has(row.storage_key)
          ? { ...pending.get(row.storage_key) } : null
      ]));
    } catch (error) {
      setState("error", "The account's existing progress could not be read safely. The guest snapshot remains available for retry.");
      console.warn("Limitless guest progress import snapshot:", error.message || error);
      return false;
    }
    try {
      original.setItem.call(localStorage, GUEST_IMPORT_KEY, userId);
    } catch (error) {
      setState("error", "The guest-import choice could not be saved. The guest snapshot remains available for retry.");
      console.warn("Limitless guest progress import marker:", error.message || error);
      return false;
    }

    // Apply the replacement as a local transaction: if any storage operation
    // or outbox persistence fails, restore the pre-import account surface.
    // The durable guest snapshot and retry marker remain untouched.
    const rollbackLocalImport = () => {
      let rollbackError = null;
      const wasSuppressing = suppress;
      suppress = true;
      try {
        for (const [key, value] of previousLocal) {
          try {
            if (value === null) original.removeItem.call(localStorage, key);
            else original.setItem.call(localStorage, key, value);
          } catch (error) {
            rollbackError ||= error;
          }
        }
      } finally {
        suppress = wasSuppressing;
      }
      for (const [key, previous] of previousPending) {
        if (previous) pending.set(key, previous);
        else pending.delete(key);
      }
      if (rollbackError) throw rollbackError;
    };

    suppress = true;
    try {
      for (const row of rows) {
        if (row.is_deleted) original.removeItem.call(localStorage, row.storage_key);
        else original.setItem.call(localStorage, row.storage_key, row.value_text);
        pending.set(row.storage_key, {
          ...row,
          base_revision: revisionByKey.get(row.storage_key) ?? null,
          generation: activeGeneration
        });
      }
    } catch (error) {
      try { rollbackLocalImport(); }
      catch (rollbackError) {
        console.warn("Limitless guest progress rollback failed:", rollbackError.message || rollbackError);
      }
      setState("error", "Guest progress could not be applied atomically. The saved guest snapshot remains available for retry.");
      console.warn("Limitless guest progress import:", error.message || error);
      return false;
    } finally {
      suppress = false;
    }
    if (!persistPending(userId)) {
      try { rollbackLocalImport(); }
      catch (rollbackError) {
        console.warn("Limitless guest progress rollback failed:", rollbackError.message || rollbackError);
      }
      setState("error", "The guest import could not be saved to the durable outbox. The account's previous local progress was restored where storage allowed.");
      return false;
    }
    await flush();

    // A direct account switch can interrupt the queued flush. Never interpret
    // the replacement account's pending map as proof that this import completed.
    if (activeUserId !== userId || !ready) return false;

    // Retain the recoverable guest snapshot if any cloud write failed.
    const complete = rows.every(row => !pending.has(row.storage_key));
    if (complete) return clearGuest();
    return false;
  }

  // Explicit first-party storage registry. Unknown same-origin keys stay local.
  // Keep this list aligned with the storage owners in the application modules.
  const SYNC_KEYS = new Set([
    // Shared profile, goals, projects and activity.
    "limitless.profile-equipment.v1",
    "limitless-lsr1-project-registry-v1",
    "limitless.global-level-notifications.v1",
    "limitless.global-activity-goal.v1",

    // Competition and Codeforces.
    "limitless.competition.regional-qualification.v1",
    "limitless.competition.linked-accounts.v1",
    "limitless.competition.codeforces-learning.v1",
    "limitless.competition.codeforces-learning-accounts.v1",
    "limitless-competitive-programming-lsr1-v1",
    "limitless.competition.codeforces-problemset.v2",
    "limitless.competition.codeforces-mistake-tags.v1",
    "limitless.competition.codeforces-notes.v1",
    "limitless.competition.codeforces-shelf-snapshot.v1",
    "limitless.competition.codeforces-replacement-snapshot.v1",
    "limitless.codeforces.virtual-contests.v1",

    // Math Trainer.
    "limitless.math.v1.runs",
    "limitless.math.v1.attempts",
    "limitless.math.v1.prefs",
    "limitless.math.v1.meta",
    "limitless.math.v1.profile",
    "limitless-math-lsr1-v1",

    // Probability (including read-only legacy migration roots).
    "hc3-progress-v1",
    "hc3-progress-v2",
    "hc3-progress-v3",
    "limitless.reward.probability-activated-at.v1",

    // Quant Trading career readiness.
    "limitless.quant.career-track.v1",

    // Metallurgy.
    "mm-mt200-v1",
    "mm-mt200-practice-v1",
    "mm-mt201-v1",
    "mm-mt202-v1",
    "mm-mt203-v1",
    "mm-degree-planner-v1",
    "mm-mt201-drafts-v1",
    "mm-mt202-drafts-v1",
    "mm-mt203-drafts-v1",
    "mm-theme-v1",
    "limitless.study.mistake-classifications.v1",

    // Bookkeys and Lectern are intentionally device-local.
  ]);

  // Bookkeys and Lectern contain user books, book-derived identifiers, reading
  // positions, drafts, annotations and other book-specific state. Keep every
  // such record on this device; do not sync even apparently harmless metadata.
  const LOCAL_ONLY_BOOK_DATA_PREFIXES = [
    "bookkeys:",
    "bookkeys-lsr1-",
    "limitless.bookTracker.",
    "limitless.lectern."
  ];

  function isLocalOnlyBookDataKey(key) {
    return typeof key === "string" &&
      LOCAL_ONLY_BOOK_DATA_PREFIXES.some(prefix => key.startsWith(prefix));
  }

  function isSyncable(key) {
    if (typeof key !== "string" || key.length === 0 || key.length > 512) return false;
    if (key === OWNER_KEY || key === "limitless.site.theme") return false;
    if (key.startsWith("sb-") || key.startsWith("__") || isLocalOnlyBookDataKey(key)) return false;
    return SYNC_KEYS.has(key) ||
      key.startsWith("limitless.competition.codeforces-note.v1.") &&
      key.length > "limitless.competition.codeforces-note.v1.".length;
  }

  function setState(next, detail) {
    state = next;
    window.dispatchEvent(new CustomEvent("limitless:cloud-sync-status", {
      detail: { state: next, message: detail || "" }
    }));
  }

  // PostgREST may cap a response at the project's configured max_rows.
  // Page by storage_key so accounts with many per-problem Codeforces notes do
  // not silently hydrate only the first response window.
  async function readAccountProgress(userId, isCurrent = () => true) {
    const pageSize = 500;
    const rows = [];
    let afterKey = null;
    while (true) {
      // Account changes can happen while a large account is being paged.
      // Stop issuing requests as soon as the caller's account context is stale.
      if (!isCurrent()) return { data: rows, error: null, cancelled: true };
      let query = client.from(TABLE)
        .select("storage_key,value_text,is_deleted,revision,updated_at")
        .order("storage_key", { ascending: true })
        .limit(pageSize);
      if (afterKey !== null) query = query.gt("storage_key", afterKey);
      const result = await query.eq("user_id", userId);
      if (!isCurrent()) return { data: rows, error: null, cancelled: true };
      if (result?.error) throw result.error;
      if (!Array.isArray(result?.data)) {
        throw new Error("Cloud progress returned an invalid page; no partial snapshot was applied.");
      }
      const page = result.data;
      if (page.length > pageSize) {
        throw new Error("Cloud progress returned an oversized page; no partial snapshot was applied.");
      }
      let previousKey = afterKey;
      for (const row of page) {
        if (!row || typeof row.storage_key !== "string" || row.storage_key <= (previousKey ?? "") ||
            typeof row.is_deleted !== "boolean" ||
            (row.is_deleted ? row.value_text !== null : typeof row.value_text !== "string") ||
            !Number.isInteger(row.revision) || row.revision < 1) {
          throw new Error("Cloud progress returned an invalid or unordered row; no partial snapshot was applied.");
        }
        previousKey = row.storage_key;
      }
      rows.push(...page);
      if (page.length < pageSize) return { data: rows, error: null };
      afterKey = previousKey;
    }
  }

  function snapshotLocal() {
    const result = new Map();
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (isSyncable(key)) result.set(key, localStorage.getItem(key));
    }
    return result;
  }

  function queueWrite(key, value, deleted) {
    if (suppress || externalSignoutCleanup || !isSyncable(key)) return;
    if (activeUserId && outboxRestoreFailedUserId === activeUserId) {
      // Keep the durable main outbox untouched and journal every newer local
      // edit separately so values and tombstones survive reloads.
      if (!persistPausedLocalChange(activeUserId, {
        storage_key: key, value_text: deleted ? null : value, is_deleted: !!deleted
      })) {
        setState("error", "The saved cloud-sync outbox is unreadable and a newer local edit could not be journaled; cloud sync remains paused.");
        return;
      }
      setState("error", "The saved cloud-sync outbox is unreadable; local edits are journaled and cloud sync remains paused.");
      return;
    }
    const previous = pending.get(key);
    const row = { storage_key: key, value_text: deleted ? null : value, is_deleted: !!deleted };
    if (!activeUserId) {
      guestChanges.set(key, row);
      persistGuest();
      return;
    }
    if (previous && Object.prototype.hasOwnProperty.call(previous, "base_revision")) {
      row.base_revision = previous.base_revision;
      if (previous.generation) row.generation = previous.generation;
    } else if (previous) {
      // An older outbox with no baseline remains untrusted even if the user
      // edits the same key while hydration is in flight.
      if (previous.conflict) row.conflict = previous.conflict;
    } else if (ready) {
      row.base_revision = revisionByKey.get(key) ?? null;
      if (activeGeneration) row.generation = activeGeneration;
    } else {
      // While the account is hydrating (or recovering from a failed read), no
      // trustworthy server baseline is available. Keep the local value but
      // require an explicit conflict choice instead of guessing a revision.
    }
    if (previous?.conflict) row.conflict = previous.conflict;
    pending.set(key, row);
    if (!persistPending()) {
      setState("error", "Progress is saved locally, but its durable cloud-sync outbox could not be saved. Cloud upload is paused until local storage is writable.");
      return;
    }
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, DEBOUNCE_MS);
  }

  function conflictSnapshot(row, remote, reason) {
    return {
      reason,
      remote_revision: Number.isInteger(remote?.revision) ? remote.revision : null,
      remote_value_text: remote?.value_text ?? null,
      remote_is_deleted: remote?.is_deleted === true,
      remote_updated_at: remote?.updated_at ?? null
    };
  }

  // A generation mismatch invalidates the old baseline, but it must not leave
  // the user with an unresolvable conflict. Refresh the enabled generation and
  // the current row under the same account before offering an explicit choice.
  async function refreshGenerationConflict(userId, storageKey, row) {
    const beforeSession = await client.auth.getSession();
    if (beforeSession?.error || beforeSession?.data?.session?.user?.id !== userId ||
        activeUserId !== userId) return false;

    const generationResult = await client.rpc("get_cloud_sync_generation");
    if (generationResult?.error) throw generationResult.error;
    const generationRow = Array.isArray(generationResult?.data)
      ? generationResult.data[0] : generationResult?.data;
    if (!generationRow || generationRow.enabled !== true ||
        typeof generationRow.generation !== "string") {
      setState("error", "Cloud sync remains paused until the restore-generation fence is enabled.");
      return false;
    }

    const readResult = await readAccountProgress(userId, () => activeUserId === userId);
    if (activeUserId !== userId) return false;
    if (readResult?.error) throw readResult.error;
    const afterSession = await client.auth.getSession();
    if (afterSession?.error || afterSession?.data?.session?.user?.id !== userId ||
        activeUserId !== userId) return false;
    if (pending.get(storageKey) !== row) return false;

    activeGeneration = generationRow.generation;
    const latestRemote = (readResult?.data || []).find(item => item.storage_key === storageKey);
    row.conflict = conflictSnapshot(row, latestRemote, "restore-generation-changed");
    return true;
  }

  function getConflicts() {
    return [...pending.values()]
      .filter(row => row.conflict)
      .map(row => ({
        storage_key: row.storage_key,
        local_value_text: row.value_text,
        local_is_deleted: row.is_deleted,
        ...row.conflict
      }));
  }

  function publishConflicts(userId) {
    const conflicts = getConflicts();
    if (conflicts.length) {
      setState("conflict", "Some saved records changed on another device. Choose which version to keep.");
      window.dispatchEvent(new CustomEvent("limitless:cloud-sync-conflict", {
        detail: { userId, conflicts }
      }));
    }
    return conflicts;
  }

  async function resolveConflict(storageKey, choice) {
    if (!ready || !activeUserId || !isSyncable(storageKey) || !["local", "cloud"].includes(choice)) return false;
    const row = pending.get(storageKey);
    if (!row?.conflict) return false;
    const conflict = row.conflict;
    if (choice === "cloud") {
      // Refresh the remote snapshot at the moment of choice. A second device
      // may have advanced the row again since the conflict was first shown.
      const userId = activeUserId;
      const beforeReadSession = await client.auth.getSession();
      if (beforeReadSession?.error || beforeReadSession?.data?.session?.user?.id !== userId) return false;
      const readResult = await readAccountProgress(userId, () => activeUserId === userId);
      if (activeUserId !== userId) return false;
      if (readResult?.error) throw readResult.error;
      const afterReadSession = await client.auth.getSession();
      if (afterReadSession?.error || afterReadSession?.data?.session?.user?.id !== userId ||
          activeUserId !== userId) return false;
      // Another tab may have changed the local row while this read was in
      // flight. Never let a stale button click discard that newer edit.
      if (pending.get(storageKey) !== row) return false;
      const latestRemote = (readResult?.data || []).find(item => item.storage_key === storageKey);
      if (!latestRemote && conflict.remote_revision !== null) {
        throw new Error("The cloud record is no longer readable. Both saved versions remain preserved.");
      }
      if (latestRemote && (!Number.isInteger(latestRemote.revision) || latestRemote.revision < 1)) {
        throw new Error("The cloud record has no valid revision. Both saved versions remain preserved.");
      }
      const previousLocalValue = original.getItem.call(localStorage, storageKey);
      const previousRevision = revisionByKey.get(storageKey);
      suppress = true;
      try {
        if (!latestRemote || latestRemote.is_deleted) original.removeItem.call(localStorage, storageKey);
        else if (typeof latestRemote.value_text === "string") original.setItem.call(localStorage, storageKey, latestRemote.value_text);
      } finally {
        suppress = false;
      }
      if (Number.isInteger(latestRemote?.revision)) revisionByKey.set(storageKey, latestRemote.revision);
      else revisionByKey.delete(storageKey);
      pending.delete(storageKey);
      if (!persistPending(userId)) {
        pending.set(storageKey, row);
        if (Number.isInteger(previousRevision)) revisionByKey.set(storageKey, previousRevision);
        else revisionByKey.delete(storageKey);
        suppress = true;
        try {
          if (previousLocalValue === null) original.removeItem.call(localStorage, storageKey);
          else original.setItem.call(localStorage, storageKey, previousLocalValue);
        } finally {
          suppress = false;
        }
        return false;
      }
    } else {
      const previousBaseRevision = row.base_revision;
      const previousGeneration = row.generation;
      row.base_revision = Number.isInteger(conflict.remote_revision) ? conflict.remote_revision : null;
      row.generation = activeGeneration;
      delete row.conflict;
      if (!persistPending(activeUserId)) {
        row.base_revision = previousBaseRevision;
        row.generation = previousGeneration;
        row.conflict = conflict;
        return false;
      }
      await flush();
    }
    if (choice === "cloud" && pending.size) await flush();
    if (!getConflicts().length && !pending.size && state === "conflict") setState("synced");
    return true;
  }

  async function flush() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!ready || !activeUserId || !pending.size) return inFlight;
    const userId = activeUserId;
    if (!persistPending(userId)) {
      setState("error", "The durable cloud-sync outbox could not be verified locally; no cloud write was attempted.");
      return inFlight;
    }
    const batch = [...pending.entries()];
    inFlight = inFlight.then(async () => {
      if (activeUserId !== userId) return;
      const currentBatch = batch.filter(([key, row]) => pending.get(key) === row && !row.conflict);
      if (!currentBatch.length) { publishConflicts(userId); return; }
      for (const [key, row] of currentBatch) {
        if (activeUserId !== userId) return;
        if (row.generation !== activeGeneration) {
          if (!await refreshGenerationConflict(userId, key, row)) return;
          if (!persistPending(userId)) throw new Error("Restore-generation conflict could not be saved to the local outbox.");
          continue;
        }
        if (!Object.prototype.hasOwnProperty.call(row, "base_revision") ||
            (row.base_revision !== null && (!Number.isInteger(row.base_revision) || row.base_revision < 1))) {
          row.conflict = conflictSnapshot(row, null, "missing-or-invalid-base-revision");
          if (!persistPending(userId)) throw new Error("Cloud conflict could not be saved to the local outbox.");
          continue;
        }
        let result;
        try {
          result = await client.rpc("compare_and_set_user_progress", {
            p_user_id: userId,
            p_storage_key: key,
            p_value_text: row.is_deleted ? null : row.value_text,
            p_is_deleted: row.is_deleted,
            p_expected_revision: row.base_revision,
            p_expected_generation: row.generation
          });
        } catch (error) {
          if (activeUserId !== userId) return;
          setState("error", error.message || "Cloud progress could not be uploaded.");
          if (isRetryableRemoteError(error)) scheduleNetworkRetry(userId);
          throw error;
        }
        if (activeUserId !== userId) return;
        if (result?.error) {
          const error = result.error;
          setState("error", error.message || "Cloud compare-and-set is unavailable; local progress remains queued.");
          if (isRetryableRemoteError(error)) scheduleNetworkRetry(userId);
          throw error;
        }
        const outcome = Array.isArray(result?.data) ? result.data[0] : result?.data;
        if (!outcome || !["applied", "conflict", "generation-conflict"].includes(outcome.outcome)) {
          const error = new Error("Cloud compare-and-set returned an invalid response; local progress remains queued.");
          setState("error", error.message);
          throw error;
        }
        if (outcome.outcome === "generation-conflict") {
          const latestPending = pending.get(key);
          if (latestPending === row) {
            if (!await refreshGenerationConflict(userId, key, row)) return;
            if (!persistPending(userId)) throw new Error("Restore-generation conflict could not be saved to the local outbox.");
          }
          continue;
        }
        if (outcome.outcome === "conflict") {
          const latestPending = pending.get(key);
          // Another tab for this same account can win the CAS with the exact
          // localStorage value this tab observed. Treat that as an idempotent
          // success rather than surfacing a false conflict to the user.
          const remoteMatchesAttempt = Number.isInteger(outcome.revision) && outcome.revision >= 1 &&
            outcome.value_text === (row.is_deleted ? null : row.value_text) &&
            outcome.is_deleted === row.is_deleted;
          if (remoteMatchesAttempt) {
            revisionByKey.set(key, outcome.revision);
            if (latestPending === row) {
              pending.delete(key);
            } else if (latestPending &&
                latestPending.base_revision === row.base_revision && !latestPending.conflict) {
              const remoteMatchesLatest = outcome.value_text ===
                (latestPending.is_deleted ? null : latestPending.value_text) &&
                outcome.is_deleted === latestPending.is_deleted;
              if (remoteMatchesLatest) pending.delete(key);
              else latestPending.base_revision = outcome.revision;
            }
            if (!persistPending(userId)) {
              throw new Error("An already-committed cloud value could not be reconciled with the local outbox.");
            }
            continue;
          }
          const conflictTarget = latestPending && latestPending !== row &&
            latestPending.base_revision === row.base_revision ? latestPending : row;
          conflictTarget.conflict = conflictSnapshot(conflictTarget, outcome, "remote-revision-changed");
          if (!persistPending(userId)) throw new Error("Cloud conflict could not be saved to the local outbox.");
          continue;
        }
        if (Number.isInteger(outcome.revision)) revisionByKey.set(key, outcome.revision);
        else throw new Error("Cloud compare-and-set did not return the committed revision.");
        const latestPending = pending.get(key);
        if (latestPending === row) pending.delete(key);
        else if (latestPending && latestPending.base_revision === row.base_revision && !latestPending.conflict) {
          // A newer local edit arrived while this write was in flight. It is
          // causally after the accepted write, so advance its baseline to the
          // revision just committed; any subsequent remote edit still fails CAS.
          latestPending.base_revision = outcome.revision;
        }
        if (!persistPending(userId)) throw new Error("Committed cloud progress could not be reconciled with the local outbox.");
      }
      if (activeUserId !== userId) return;
      retryAttempt = 0;
      clearNetworkRetry();
      if (publishConflicts(userId).length) return;
      if (pending.size) {
        setState("syncing");
        if (!timer) timer = setTimeout(flush, DEBOUNCE_MS);
        return;
      }
      setState("synced");
    }).catch(error => {
      console.warn("Limitless cloud sync:", error.message || error);
    });
    return inFlight;
  }

  async function syncUser(userId, force = false) {
    if (!userId) return;
    if (syncingUserId === userId) {
      // A foreground/online refresh during hydration must run once more after
      // the current read completes; dropping it can leave this tab stale.
      if (force) queuedRefreshUserId = userId;
      return;
    }
    if (activeUserId === userId && ready && !force) return;
    if (activeUserId && activeUserId !== userId) queuedRefreshUserId = null;
    if (force && activeUserId === userId) await inFlight;
    // A direct account switch may arrive without a preceding SIGNED_OUT event.
    // Persist the old account's outbox before restorePending replaces the map.
    const previousPendingOwner = pendingOwnerUserId || activeUserId;
    // A failed outbox parse means the durable bytes are authoritative. Do not
    // serialize the (necessarily incomplete) in-memory map on a retry or
    // account switch; only a successful re-parse may release this guard.
    if (previousPendingOwner && outboxRestoreFailedUserId !== previousPendingOwner &&
        !persistPending(previousPendingOwner)) {
      setState("error", "Unsynced progress could not be saved locally; account data was left untouched.");
      return;
    }
    pendingOwnerUserId = null;
    if (activeUserId && activeUserId !== userId) {
      retryAttempt = 0;
      clearNetworkRetry();
    }
    activeUserId = userId;
    externalSignoutCleanup = false;
    syncingUserId = userId;
    ready = false;
    const outboxRestored = restorePending(userId);
    outboxRestoreFailedUserId = outboxRestored ? null : userId;
    setState("syncing");
    let remoteReadFailed = false;

    try {
      if (!outboxRestored) {
        throw new Error("The saved cloud-sync outbox is malformed and was preserved unchanged; sync is paused to protect pending progress.");
      }
      if (!restorePausedLocalChanges(userId)) {
        outboxRestoreFailedUserId = userId;
        throw new Error("The paused local-edit recovery journal is malformed and was preserved unchanged; sync remains paused.");
      }
      // Rewrite the old outbox through the new allowlist, removing any
      // Bookkeys/Lectern entries left by an earlier adapter version.
      if (!persistPending(userId)) throw new Error("Pending cloud-sync records could not be safely updated locally.");
      const previousOwner = localStorage.getItem(OWNER_KEY);
      // First account sign-in on this browser: preserve any pre-account local
      // progress as a guest snapshot before account hydration can replace it.
      if (!previousOwner) {
        for (const [key, value] of snapshotLocal()) {
          if (!guestChanges.has(key)) guestChanges.set(key, {
            storage_key: key, value_text: value, is_deleted: false
          });
        }
        if (!persistGuest()) throw new Error("Guest progress could not be saved locally; account data was left untouched.");
      }
      // Guest values must not participate in the normal local-only upload
      // path, including when the same account signs back in. Remove those
      // keys from the active account surface; the durable guest snapshot is
      // presented separately after cloud hydration.
      if (guestChanges.size) {
        if (!persistGuest()) throw new Error("Guest progress could not be saved locally; account data was left untouched.");
        suppress = true;
        for (const key of guestChanges.keys()) original.removeItem.call(localStorage, key);
        suppress = false;
      }
      suppress = true;
      if (previousOwner && previousOwner !== userId) {
        for (const key of snapshotLocal().keys()) original.removeItem.call(localStorage, key);
      }
      suppress = false;

      // Capture same-account local state before cloud hydration. If a prior
      // release could not persist its outbox, a local value that differs from
      // the cloud must become an explicit conflict, not be silently replaced.
      const localBeforeHydration = snapshotLocal();

      // Read the server recovery epoch before hydrating or replaying any
      // durable outbox. A disabled or unavailable fence fails closed.
      const generationResult = await client.rpc("get_cloud_sync_generation");
      if (generationResult?.error) throw generationResult.error;
      const generationRow = Array.isArray(generationResult?.data)
        ? generationResult.data[0] : generationResult?.data;
      if (!generationRow || generationRow.enabled !== true ||
          typeof generationRow.generation !== "string") {
        throw new Error("Cloud sync is paused until the restore-generation fence is verified.");
      }
      activeGeneration = generationRow.generation;

      // Legacy Bookkeys/Lectern cloud rows are left untouched. The explicit
      // sync allowlist below ignores them; the database trigger blocks new
      // writes from both current and outdated clients.
      let readResult;
      try {
        readResult = await readAccountProgress(userId, () => activeUserId === userId);
      } catch (error) {
        remoteReadFailed = true;
        throw error;
      }
      const { data: rows, error } = readResult;
      if (error) {
        remoteReadFailed = true;
        throw error;
      }
      if (activeUserId !== userId) { suppress = false; return; }

      const remote = new Map((rows || []).map(row => [row.storage_key, row]));
      revisionByKey.clear();
      for (const [key, row] of remote) {
        if (!isSyncable(key)) continue;
        if (!Number.isInteger(row.revision) || row.revision < 1) {
          throw new Error("Cloud progress revisions are unavailable. Apply the compare-and-set migration before syncing.");
        }
        revisionByKey.set(key, row.revision);
      }
      // Outbox entries from pre-CAS clients have no trustworthy base revision.
      // Preserve them as explicit conflicts instead of silently adopting the
      // newest remote revision and overwriting another device's progress.
      for (const [key, row] of pending) {
        const remoteRow = remote.get(key);
        if (row.recoveryConflict) {
          row.conflict = conflictSnapshot(row, remoteRow, "local-value-changed-while-outbox-unreadable");
          delete row.recoveryConflict;
        } else if (row.generation !== activeGeneration) {
          row.conflict = conflictSnapshot(row, remoteRow, "restore-generation-changed");
        } else if (!Object.prototype.hasOwnProperty.call(row, "base_revision")) {
          row.conflict = conflictSnapshot(row, remoteRow, "outbox-missing-trustworthy-base-revision");
        } else if (row.base_revision !== (remoteRow ? remoteRow.revision : null)) {
          row.conflict = conflictSnapshot(row, remoteRow, "remote-revision-changed-during-offline-period");
        }
      }
      if (previousOwner === userId) {
        for (const [key, row] of pending) {
          if (!localBeforeHydration.has(key)) continue;
          const localValue = localBeforeHydration.get(key);
          if (row.is_deleted || localValue !== row.value_text) {
            row.conflict = conflictSnapshot(row, remote.get(key), "local-value-changed-while-outbox-unreadable");
          }
        }
        for (const [key, remoteRow] of remote) {
          if (!isSyncable(key) || pending.has(key) || !localBeforeHydration.has(key)) continue;
          const localValue = localBeforeHydration.get(key);
          if (remoteRow.is_deleted || localValue !== remoteRow.value_text) {
            const localRow = {
              storage_key: key,
              value_text: localValue,
              is_deleted: false,
              base_revision: remoteRow.revision,
              generation: activeGeneration,
              conflict: conflictSnapshot(null, remoteRow, "local-value-differs-from-cloud-without-outbox")
            };
            pending.set(key, localRow);
          }
        }
      }
      if (!persistPending(userId)) throw new Error("Revision-aware outbox could not be persisted locally.");
      if (!clearPausedLocalChanges(userId)) {
        throw new Error("Recovered local edits are safely in the outbox, but their recovery journal could not be cleared.");
      }
      suppress = true;
      for (const [key, row] of remote) {
        if (!isSyncable(key)) continue;
        if (row.is_deleted) original.removeItem.call(localStorage, key);
        else if (typeof row.value_text === "string") original.setItem.call(localStorage, key, row.value_text);
      }

      // Preserve pending local values over the hydrated snapshot. Entries
      // created before readiness without a known baseline are explicit
      // conflicts and cannot be uploaded until the user resolves them.
      for (const [key, row] of pending) {
        if (row.is_deleted) original.removeItem.call(localStorage, key);
        else original.setItem.call(localStorage, key, row.value_text);
      }

      // Upload local-only keys. Cloud values win unless a concurrent local
      // write was captured above.
      const local = snapshotLocal();
      for (const [key, value] of local) {
        if (!remote.has(key) && !pending.has(key)) pending.set(key, {
          storage_key: key, value_text: value, is_deleted: false, base_revision: null, generation: activeGeneration, user_id: userId
        });
      }

      original.setItem.call(localStorage, OWNER_KEY, userId);
      suppress = false;
      ready = true;
      // A successful hydration ends the previous retry streak.
      retryAttempt = 0;
      clearNetworkRetry();
      if (getConflicts().length) publishConflicts(userId);
      else setState("synced");
      // Notify local-first module stores that cloud values have replaced or
      // merged their persisted records. Storage.prototype writes are bypassed
      // intentionally during hydration, so the browser will not emit a
      // same-tab "storage" event for these changes.
      window.dispatchEvent(new CustomEvent("limitless:cloud-sync-hydrated", {
        detail: { userId }
      }));
      if (pending.size) await flush();

      // Ask before importing guest progress. This is a per-storage-record
      // replacement choice, not a JSON merge. Account-only keys are untouched.
      if (guestChanges.size && activeUserId === userId) {
        // If the user previously chose import but the network failed, retry
        // that same account-scoped choice after the durable outbox replays.
        const requestedImportFor = localStorage.getItem(GUEST_IMPORT_KEY);
        if (requestedImportFor === userId) {
          await resolveGuestProgress(true, userId);
        } else if (typeof window.confirm === "function") {
          const importGuest = window.confirm(
            "Guest saved data was found on this device. Import it into this account? " +
            "Matching saved records will be replaced by the guest versions. " +
            "Choose Cancel to keep this account's cloud progress."
          );
          await resolveGuestProgress(importGuest, userId);
        } else {
          window.dispatchEvent(new CustomEvent("limitless:guest-progress-available", {
            detail: { userId, keys: [...guestChanges.keys()] }
          }));
        }
      }
    } catch (error) {
      suppress = false;
      ready = false;
      if (remoteReadFailed && isRetryableRemoteError(error)) scheduleNetworkRetry(userId);
      setState("error", error.message || "Cloud sync failed");
      console.error("Limitless cloud sync failed:", error);
    } finally {
      if (syncingUserId === userId) syncingUserId = null;
      if (queuedRefreshUserId === userId) {
        queuedRefreshUserId = null;
        if (activeUserId === userId) void syncUser(userId, true);
      }
    }
  }

  Storage.prototype.setItem = function (key, value) {
    const storageKey = String(key);
    const storageValue = String(value);
    if (this === localStorage && activeUserId &&
        outboxRestoreFailedUserId === activeUserId && isSyncable(storageKey)) {
      const recoveryKey = recoveryStorageKey(activeUserId);
      let previousJournal;
      try {
        previousJournal = original.getItem.call(localStorage, recoveryKey);
      } catch (error) {
        setState("error", "The recovery journal could not be checked; the local edit was blocked to protect progress.");
        return;
      }
      if (!persistPausedLocalChange(activeUserId, {
        storage_key: storageKey, value_text: storageValue, is_deleted: false
      })) {
        setState("error", "The saved cloud-sync outbox is unreadable and this edit could not be journaled; the local value was left unchanged.");
        return;
      }
      try {
        original.setItem.call(this, storageKey, storageValue);
      } catch (error) {
        // Roll back the journal entry if the local write itself failed.
        // If rollback also fails, retaining the journal is safer than losing
        // the user's intended value.
        try {
          if (previousJournal === null) original.removeItem.call(localStorage, recoveryKey);
          else original.setItem.call(localStorage, recoveryKey, previousJournal);
        } catch (rollbackError) {
          console.warn("Limitless recovery journal rollback failed:", rollbackError.message || rollbackError);
        }
        throw error;
      }
      setState("error", "The saved cloud-sync outbox is unreadable; local edits are journaled and cloud sync remains paused.");
      return;
    }
    original.setItem.call(this, key, value);
    if (this === localStorage) queueWrite(storageKey, storageValue, false);
  };
  Storage.prototype.removeItem = function (key) {
    const storageKey = String(key);
    if (this === localStorage && activeUserId &&
        outboxRestoreFailedUserId === activeUserId && isSyncable(storageKey) &&
        !persistPausedLocalChange(activeUserId, {
          storage_key: storageKey, value_text: null, is_deleted: true
        })) {
      setState("error", "The saved cloud-sync outbox is unreadable and this deletion could not be journaled; the local value was retained.");
      return;
    }
    original.removeItem.call(this, key);
    if (this === localStorage) queueWrite(storageKey, null, true);
  };
  Storage.prototype.clear = function () {
    const keys = this === localStorage
      ? Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index)).filter(Boolean)
      : [];
    if (this === localStorage && activeUserId &&
        outboxRestoreFailedUserId === activeUserId) {
      const syncableKeys = keys.filter(key => isSyncable(key));
      const tombstones = syncableKeys.map(key => ({
        storage_key: key, value_text: null, is_deleted: true
      }));
      if (tombstones.length && !persistPausedLocalChanges(activeUserId, tombstones)) {
        setState("error", "The saved cloud-sync outbox is unreadable and clear() could not journal every deletion; local storage was left unchanged.");
        return;
      }
      // Remove ordinary keys individually instead of clear()+restore. If a
      // storage write fails after clear(), the outbox could be lost before it
      // is restored. Individual removals can fail partially but never erase
      // the protected recovery records.
      for (const key of keys) {
        if (key.startsWith(PENDING_PREFIX) || key.startsWith("__limitless.cloud-sync.recovery.") ||
            key === OWNER_KEY || key === SIGNOUT_START_KEY || key === SIGNOUT_DONE_KEY) continue;
        original.removeItem.call(localStorage, key);
      }
      return;
    }
    original.clear.call(this);
    if (this === localStorage) for (const key of keys) queueWrite(key, null, true);
  };

  window.addEventListener("storage", event => {
    if (event.storageArea !== localStorage) return;
    if (event.key === SIGNOUT_START_KEY) {
      // Another tab signed out. Persist this tab's pending writes before
      // isolating it, then ignore the storage-removal events from that cleanup.
      retryAttempt = 0;
      clearNetworkRetry();
      externalSignoutCleanup = true;
      const previousUserId = pendingOwnerUserId || activeUserId;
      if (previousUserId && outboxRestoreFailedUserId !== previousUserId &&
          !persistPending(previousUserId)) {
        pendingOwnerUserId = previousUserId;
        activeUserId = null;
        ready = false;
        setState("error", "Another tab signed out, but this tab could not persist its pending sync outbox. Sign in again to recover it safely.");
        return;
      }
      pendingOwnerUserId = null;
      activeUserId = null;
      ready = false;
      pending.clear();
      setState("signed-out");
      return;
    }
    if (event.key === SIGNOUT_DONE_KEY) {
      externalSignoutCleanup = false;
      return;
    }
    if (event.key === GUEST_KEY) {
      // Guest snapshots are shared across tabs. Keep each tab's in-memory
      // choice prompt aligned with the latest durable snapshot.
      guestChanges.clear();
      try {
        const rows = event.newValue ? JSON.parse(event.newValue) : [];
        if (Array.isArray(rows)) {
          for (const row of rows) {
            if (!row || !isSyncable(row.storage_key) || typeof row.is_deleted !== "boolean") continue;
            if (!row.is_deleted && typeof row.value_text !== "string") continue;
            guestChanges.set(row.storage_key, {
              storage_key: row.storage_key,
              value_text: row.is_deleted ? null : row.value_text,
              is_deleted: row.is_deleted
            });
          }
        }
      } catch (error) {
        console.warn("Limitless guest progress update could not be read:", error.message || error);
      }
      return;
    }
    if (!event.key || externalSignoutCleanup) return;
    queueWrite(event.key, event.newValue, event.newValue === null);
  });

  // Refresh cloud state when an already-open page returns to the foreground.
  // This lets another device's contest results appear without requiring sign-out.
  async function refresh() {
    if (!activeUserId || !client.auth) return;
    const now = Date.now();
    if (now - lastRefreshAt < 15000) return;
    lastRefreshAt = now;
    try {
      const { data, error } = await client.auth.getSession();
      if (error) throw error;
      const userId = data.session?.user?.id;
      if (userId && userId === activeUserId) await syncUser(userId, true);
    } catch (error) {
      setState("error", error.message || "Cloud refresh failed");
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void refresh();
  });
  window.addEventListener("focus", () => { void refresh(); });

  // A browser "online" event is a recovery hint, not proof that Supabase is
  // reachable. Retry the durable outbox or repeat account hydration; failures
  // remain visible and the normal backoff is re-established.
  window.addEventListener("online", () => {
    if (!activeUserId) return;
    retryAttempt = 0;
    clearNetworkRetry();
    if (ready) void flush();
    else void syncUser(activeUserId, true);
  });

  // Flush debounced progress when the page is backgrounded or closed. The
  // localStorage write remains durable even if the browser cancels the request;
  // this is a best-effort attempt to finish the cloud mirror before teardown.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush();
  });
  window.addEventListener("pagehide", () => { void flush(); });

  restoreGuest();

  client.auth.onAuthStateChange((event, session) => {
    if (session?.user) {
      if (event === "SIGNED_IN" || event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") {
        syncUser(session.user.id);
      }
    } else {
      const signedOutUserId = activeUserId;
      retryAttempt = 0;
      clearNetworkRetry();
      // A malformed outbox is still the durable source of truth. Never
      // serialize the partially restored in-memory map during sign-out.
      if (signedOutUserId && outboxRestoreFailedUserId !== signedOutUserId &&
          !persistPending(signedOutUserId)) {
        pendingOwnerUserId = signedOutUserId;
        activeUserId = null;
        ready = false;
        setState("error", "Unsynced progress could not be saved locally; account data was left untouched.");
        return;
      }
      pendingOwnerUserId = signedOutUserId && outboxRestoreFailedUserId === signedOutUserId
        ? signedOutUserId : null;
      // A reload after a failed sign-out may have no active session while the
      // previous account owner marker and local records are still present.
      // Never interpret those account-owned records as disposable guest data.
      if (!signedOutUserId && localStorage.getItem(OWNER_KEY)) {
        ready = false;
        setState("error", "Previous account data is still on this device; sign in again to sync or isolate it safely.");
        return;
      }
      // An initial signed-out session is not an account sign-out. Keep
      // unowned local progress active on this browser; clearing it here makes
      // local-first tools appear to lose their data on every reload. A later
      // sign-in snapshots these records and asks before importing them.
      if (!signedOutUserId) {
        activeUserId = null;
        ready = false;
        pending.clear();
        setState("signed-out");
        return;
      }
      // Only an actual transition away from an active account isolates the
      // account-owned local surface. Its durable cloud copy/outbox remains
      // account-scoped; subsequent guest writes are captured separately.
      const signoutToken = String(Date.now()) + ":" + String(Math.random());
      let cleanupError = null;
      externalSignoutCleanup = true;
      suppress = true;
      try {
        original.setItem.call(localStorage, SIGNOUT_START_KEY, signoutToken);
        for (const key of snapshotLocal().keys()) original.removeItem.call(localStorage, key);
        // A completed isolation no longer has an active local account owner.
        // Removing this marker lets a fresh signed-out tab treat later local
        // edits as guest progress instead of mistaking them for stale account data.
        original.removeItem.call(localStorage, OWNER_KEY);
        original.setItem.call(localStorage, SIGNOUT_DONE_KEY, signoutToken);
      } catch (error) {
        cleanupError = error;
      } finally {
        suppress = false;
      }
      if (cleanupError) {
        // The Supabase session is already gone, but the local account surface
        // may be only partly isolated. Keep the durable outbox and owner
        // marker for recovery; never recapture these records as guest writes.
        pendingOwnerUserId = signedOutUserId;
        activeUserId = null;
        ready = false;
        setState("error", "Sign-out started, but local account isolation could not finish. Sign in again to recover the saved progress safely.");
        console.warn("Limitless sign-out cleanup:", cleanupError.message || cleanupError);
        return;
      }
      externalSignoutCleanup = false;
      pendingOwnerUserId = null;
      activeUserId = null;
      ready = false;
      pending.clear();
      setState("signed-out");
    }
  });

  client.auth.getSession().then(({ data, error }) => {
    if (error) setState("error", error.message);
    else if (data.session?.user) syncUser(data.session.user.id);
  });

  window.LimitlessCloudSync = Object.freeze({
    flush,
    getConflicts,
    getStatus: () => state,
    isReady: () => ready,
    refresh,
    resolveConflict,
    resolveGuestProgress
  });
})();
