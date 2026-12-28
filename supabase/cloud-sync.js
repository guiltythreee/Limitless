/* Limitless account-scoped storage cloud sync.
 * The existing modules keep their storage formats and local-first APIs.
 * This adapter mirrors their first-party storage records to Supabase.
 */
(function () {
  "use strict";

  const client = window.limitlessSupabase;
  let storage;
  try {
    // Accessing the Storage property itself can throw SecurityError in
    // sandboxed/private contexts. Cloud sync is optional; local study stores
    // retain ownership of their own recovery behavior.
    storage = window.localStorage;
  } catch {
    return;
  }
  if (!client || !storage) return;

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
    setItem: Storage.prototype.setItem,
    removeItem: Storage.prototype.removeItem,
    clear: Storage.prototype.clear
  };

  let activeUserId = null;
  let syncingUserId = null;
  let ready = false;
  let suppress = false;
  let timer = null;
  let inFlight = Promise.resolve();
  let pending = new Map();
  let pendingOwnerUserId = null;
  let guestChanges = new Map();
  let externalSignoutCleanup =
    storage.getItem(SIGNOUT_START_KEY) !== storage.getItem(SIGNOUT_DONE_KEY);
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

  // Keep a per-account outbox in storage. If the network is unavailable
  // or the browser closes before an upsert finishes, the next session can
  // replay these exact local writes after hydrating that same account.
  function persistPending(userId = activeUserId) {
    if (!userId) return true;
    const key = pendingStorageKey(userId);
    try {
      if (pending.size) {
        original.setItem.call(storage, key, JSON.stringify([...pending.values()]));
      } else {
        original.removeItem.call(storage, key);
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
      const raw = storage.getItem(pendingStorageKey(userId));
      const rows = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(rows)) return;
      for (const row of rows) {
        if (!row || !isSyncable(row.storage_key) || typeof row.is_deleted !== "boolean") continue;
        if (!row.is_deleted && typeof row.value_text !== "string") continue;
        pending.set(row.storage_key, {
          storage_key: row.storage_key,
          value_text: row.is_deleted ? null : row.value_text,
          is_deleted: row.is_deleted
        });
      }
    } catch (error) {
      console.warn("Limitless cloud sync outbox could not be restored:", error.message || error);
    }
  }

  function persistGuest() {
    try {
      // Older releases may have moved local-only book records into the guest
      // snapshot before clearing the active storage surface. Preserve
      // those records even when syncable guest progress is imported/discarded.
      let preservedBookRows = [];
      try {
        const raw = storage.getItem(GUEST_KEY);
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
        original.setItem.call(storage, GUEST_KEY, JSON.stringify(rows));
      } else {
        original.removeItem.call(storage, GUEST_KEY);
      }
      return true;
    } catch (error) {
      console.warn("Limitless guest progress could not be saved:", error.message || error);
      return false;
    }
  }

  function restoreGuest() {
    try {
      const raw = storage.getItem(GUEST_KEY);
      const rows = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(rows)) return;
      for (const row of rows) {
        if (!row || typeof row.storage_key !== "string" || typeof row.is_deleted !== "boolean") continue;
        if (!row.is_deleted && typeof row.value_text !== "string") continue;
        if (isLocalOnlyBookDataKey(row.storage_key)) {
          // Recover pre-boundary guest records locally if an older release
          // moved them out of the active storage surface. Never upload them.
          if (!row.is_deleted && storage.getItem(row.storage_key) === null) {
            try {
              original.setItem.call(storage, row.storage_key, row.value_text);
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
      original.removeItem.call(storage, GUEST_IMPORT_KEY);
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
    original.setItem.call(storage, GUEST_IMPORT_KEY, userId);
    suppress = true;
    for (const row of rows) {
      if (row.is_deleted) original.removeItem.call(storage, row.storage_key);
      else original.setItem.call(storage, row.storage_key, row.value_text);
      pending.set(row.storage_key, row);
    }
    suppress = false;
    if (!persistPending(userId)) return false;
    await flush();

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
    "limitless.quant.jane-street.v1",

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
      key.startsWith("limitless.competition.codeforces-note.v1.");
  }

  function setState(next, detail) {
    state = next;
    window.dispatchEvent(new CustomEvent("limitless:cloud-sync-status", {
      detail: { state: next, message: detail || "" }
    }));
  }

  function snapshotLocal() {
    const result = new Map();
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (isSyncable(key)) result.set(key, storage.getItem(key));
    }
    return result;
  }

  function queueWrite(key, value, deleted) {
    if (suppress || externalSignoutCleanup || !isSyncable(key)) return;
    const row = { storage_key: key, value_text: deleted ? null : value, is_deleted: !!deleted };
    if (!activeUserId) {
      guestChanges.set(key, row);
      persistGuest();
      return;
    }
    pending.set(key, row);
    persistPending();
    if (timer) clearTimeout(timer);
    timer = setTimeout(flush, DEBOUNCE_MS);
  }

  async function flush() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!ready || !activeUserId || !pending.size) return inFlight;
    const userId = activeUserId;
    const batch = [...pending.entries()];
    inFlight = inFlight.then(async () => {
      if (activeUserId !== userId) return;
      const currentBatch = batch.filter(([key, row]) => pending.get(key) === row);
      if (!currentBatch.length) return;
      const payload = currentBatch.map(([, row]) => ({ ...row, user_id: userId }));
      let uploadResult;
      try {
        uploadResult = await client.from(TABLE).upsert(payload, { onConflict: "user_id,storage_key" });
      } catch (error) {
        // Some transport failures reject the promise instead of returning
        // Supabase's { error } result. They need the same bounded retry path.
        if (activeUserId !== userId) return;
        setState("error", error.message || "Cloud progress could not be uploaded.");
        if (isRetryableRemoteError(error)) scheduleNetworkRetry(userId);
        throw error;
      }
      const { error } = uploadResult;
      // The user may have signed out or switched accounts while the request
      // was in flight. Never write the new account's queue into the old
      // account's outbox or change the new account's sync status.
      if (activeUserId !== userId) return;
      if (error) {
        setState("error", error.message || "Cloud progress could not be uploaded.");
        if (isRetryableRemoteError(error)) scheduleNetworkRetry(userId);
        throw error;
      }
      // Remove only the exact versions sent. A newer write to the same key
      // made during the request must remain queued for the next batch.
      for (const [key, row] of currentBatch) if (pending.get(key) === row) pending.delete(key);
      persistPending(userId);
      retryAttempt = 0;
      clearNetworkRetry();
      setState("synced");
    }).catch(error => {
      console.warn("Limitless cloud sync:", error.message || error);
    });
    return inFlight;
  }

  async function syncUser(userId, force = false) {
    if (!userId || syncingUserId === userId || (activeUserId === userId && ready && !force)) return;
    if (force && activeUserId === userId) await inFlight;
    // A direct account switch may arrive without a preceding SIGNED_OUT event.
    // Persist the old account's outbox before restorePending replaces the map.
    const previousPendingOwner = pendingOwnerUserId || activeUserId;
    if (previousPendingOwner && !persistPending(previousPendingOwner)) {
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
    restorePending(userId);
    setState("syncing");
    let remoteReadFailed = false;

    try {
      // Rewrite the old outbox through the new allowlist, removing any
      // Bookkeys/Lectern entries left by an earlier adapter version.
      if (!persistPending(userId)) throw new Error("Pending cloud-sync records could not be safely updated locally.");
      const previousOwner = storage.getItem(OWNER_KEY);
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
        for (const key of guestChanges.keys()) original.removeItem.call(storage, key);
        suppress = false;
      }
      suppress = true;
      if (previousOwner && previousOwner !== userId) {
        for (const key of snapshotLocal().keys()) original.removeItem.call(storage, key);
      }
      suppress = false;

      // Legacy Bookkeys/Lectern cloud rows are left untouched. The explicit
      // sync allowlist below ignores them; the database trigger blocks new
      // writes from both current and outdated clients.
      let readResult;
      try {
        readResult = await client
          .from(TABLE)
          .select("storage_key,value_text,is_deleted")
          .eq("user_id", userId);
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
      suppress = true;
      for (const [key, row] of remote) {
        if (!isSyncable(key)) continue;
        if (row.is_deleted) original.removeItem.call(storage, key);
        else if (typeof row.value_text === "string") original.setItem.call(storage, key, row.value_text);
      }

      // A local edit made while the cloud read was in flight wins over the
      // snapshot being hydrated and is then uploaded as the newest change.
      for (const [key, row] of pending) {
        if (row.is_deleted) original.removeItem.call(storage, key);
        else original.setItem.call(storage, key, row.value_text);
      }

      // Upload local-only keys. Cloud values win unless a concurrent local
      // write was captured above.
      const local = snapshotLocal();
      for (const [key, value] of local) {
        if (!remote.has(key) && !pending.has(key)) pending.set(key, {
          storage_key: key, value_text: value, is_deleted: false, user_id: userId
        });
      }

      original.setItem.call(storage, OWNER_KEY, userId);
      suppress = false;
      ready = true;
      // A successful hydration ends the previous retry streak.
      retryAttempt = 0;
      clearNetworkRetry();
      setState("synced");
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
        const requestedImportFor = storage.getItem(GUEST_IMPORT_KEY);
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
    }
  }

  Storage.prototype.setItem = function (key, value) {
    original.setItem.call(this, key, value);
    if (this === storage) queueWrite(String(key), String(value), false);
  };
  Storage.prototype.removeItem = function (key) {
    original.removeItem.call(this, key);
    if (this === storage) queueWrite(String(key), null, true);
  };
  Storage.prototype.clear = function () {
    const keys = this === storage ? [...snapshotLocal().keys()] : [];
    original.clear.call(this);
    if (this === storage) for (const key of keys) queueWrite(key, null, true);
  };

  window.addEventListener("storage", event => {
    if (event.storageArea !== storage) return;
    if (event.key === SIGNOUT_START_KEY) {
      // Another tab signed out. Persist this tab's pending writes before
      // isolating it, then ignore the storage-removal events from that cleanup.
      retryAttempt = 0;
      clearNetworkRetry();
      persistPending(activeUserId);
      activeUserId = null;
      ready = false;
      pending.clear();
      externalSignoutCleanup = true;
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
  // storage write remains durable even if the browser cancels the request;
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
      if (!persistPending(signedOutUserId)) {
        pendingOwnerUserId = signedOutUserId;
        activeUserId = null;
        ready = false;
        setState("error", "Unsynced progress could not be saved locally; account data was left untouched.");
        return;
      }
      pendingOwnerUserId = null;
      // A reload after a failed sign-out may have no active session while the
      // previous account owner marker and local records are still present.
      // Never interpret those account-owned records as disposable guest data.
      if (!signedOutUserId && storage.getItem(OWNER_KEY)) {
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
      suppress = true;
      const signoutToken = String(Date.now()) + ":" + String(Math.random());
      original.setItem.call(storage, SIGNOUT_START_KEY, signoutToken);
      for (const key of snapshotLocal().keys()) original.removeItem.call(storage, key);
      // A completed isolation no longer has an active local account owner.
      // Removing this marker lets a fresh signed-out tab treat later local
      // edits as guest progress instead of mistaking them for stale account data.
      original.removeItem.call(storage, OWNER_KEY);
      original.setItem.call(storage, SIGNOUT_DONE_KEY, signoutToken);
      suppress = false;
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
    getStatus: () => state,
    isReady: () => ready,
    refresh,
    resolveGuestProgress
  });
})();
