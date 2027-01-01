import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./cloud-sync.js", import.meta.url), "utf8");
const schema = readFileSync(new URL("./schema.sql", import.meta.url), "utf8");
assert.match(schema, /create or replace function public\.block_local_only_book_data_progress[\s\S]*?new\.storage_key like 'bookkeys:%'[\s\S]*?new\.storage_key like 'bookkeys-lsr1-%'[\s\S]*?new\.storage_key like 'limitless\.bookTracker\.%'[\s\S]*?new\.storage_key like 'limitless\.lectern\.%'[\s\S]*?return null/i,
  "the database rejects Bookkeys/Lectern writes from outdated clients");
assert.match(schema, /create or replace function public\.block_local_only_book_data_progress\(\)\s+returns trigger[^\n]*as \$\$\s+begin[\s\S]*?end;\s+\$\$;/i,
  "the PostgreSQL trigger function uses a valid dollar-quoted body");
assert.match(schema, /before insert or update on public\.user_progress[\s\S]*?execute function public\.block_local_only_book_data_progress/i,
  "the local-only guard is enforced by a database trigger, not just the current browser client");
assert.doesNotMatch(source, /indexedDB|bookkeys-lib/i,
  "the generic cloud-sync adapter must never access Bookkeys or Lectern IndexedDB file stores");
const USER_ID = "user-1";
const PROGRESS_KEY = "hc3-progress-v3";
const CODEFORCES_ACCOUNT_HISTORY_KEY = "limitless.competition.codeforces-learning-accounts.v1";
const QUANT_CAREER_PROGRESS_KEY = "limitless.quant.career-track.v1";
const OUTBOX_KEY = "__limitless.cloud-sync.pending.user-1";
const GUEST_KEY = "__limitless.cloud-sync.guest.v1";

function makeStorage(seed = {}) {
  class StorageMock {
    constructor(values) { this.values = new Map(Object.entries(values)); this.failSetKeys = new Set(); this.failRemoveKeys = new Set(); }
    get length() { return this.values.size; }
    key(index) { return [...this.values.keys()][index] ?? null; }
    getItem(key) { return this.values.has(String(key)) ? this.values.get(String(key)) : null; }
    setItem(key, value) {
      if (this.failSetKeys.has(String(key))) throw new Error("simulated localStorage quota failure");
      this.values.set(String(key), String(value));
    }
    removeItem(key) {
      if (this.failRemoveKeys.has(String(key))) throw new Error("simulated localStorage removal failure");
      this.values.delete(String(key));
    }
    clear() { this.values.clear(); }
    dump() { return Object.fromEntries(this.values); }
  }
  return { StorageMock, storage: new StorageMock(seed) };
}

async function boot(seed, remoteRows, options = {}) {
  const { StorageMock, storage } = makeStorage(seed);
  for (const key of options.failSetKeys ?? []) storage.failSetKeys.add(key);
  for (const key of options.failRemoveKeys ?? []) storage.failRemoveKeys.add(key);
  const events = [];
  const windowListeners = new Map();
  const upserts = [];
  const deletes = [];
  let failures = options.failures ?? 0;
  let rejectedUpserts = options.rejectedUpserts ?? 0;
  let selectFailures = options.selectFailures ?? 0;
  let authListener = null;
  let resolveUpsertStarted;
  const upsertStarted = new Promise((resolve) => { resolveUpsertStarted = resolve; });
  const client = {
    auth: {
      onAuthStateChange(callback) { authListener = callback; },
      async getSession() {
        return {
          data: { session: options.signedOut ? null : { user: { id: options.userId ?? USER_ID } } },
          error: null,
        };
      },
    },
    from(table) {
      assert.equal(table, "user_progress");
      return {
        select() {
          return {
            async eq(column, value) {
              assert.equal(column, "user_id");
              if (selectFailures > 0) {
                selectFailures--;
                return { data: null, error: { message: "simulated offline read", status: options.selectErrorStatus ?? 503 } };
              }
              return { data: options.remoteRowsByUser?.[value] ?? remoteRows, error: null };
            },
          };
        },
        delete() {
          let targetUserId = null;
          const query = {
            eq(column, value) {
              assert.equal(column, "user_id");
              targetUserId = value;
              return query;
            },
            async like(column, pattern) {
              assert.equal(column, "storage_key");
              assert.ok(["bookkeys:%", "bookkeys-lsr1-%", "limitless.bookTracker.%", "limitless.lectern.%"].includes(pattern));
              deletes.push({ userId: targetUserId, type: "like", pattern });
              if (options.failDelete) return { error: { message: "simulated delete failure" } };
              const targetRows = options.remoteRowsByUser?.[targetUserId] ?? remoteRows;
              const prefix = pattern.slice(0, -1);
              for (let i = targetRows.length - 1; i >= 0; i--) {
                if (targetRows[i].storage_key.startsWith(prefix)) targetRows.splice(i, 1);
              }
              return { error: null };
            },
          };
          return query;
        },
        async upsert(rows, upsertOptions) {
          assert.equal(upsertOptions.onConflict, "user_id,storage_key");
          upserts.push(rows.map((row) => ({ ...row })));
          resolveUpsertStarted(rows);
          if (options.deferFirstUpsert && upserts.length === 1) await options.deferFirstUpsert;
          if (rejectedUpserts > 0) {
            rejectedUpserts--;
            throw Object.assign(new Error("simulated network rejection"), { status: 0 });
          }
          if (failures > 0) {
            failures--;
            return { error: { message: "simulated offline state", status: 503 } };
          }
          for (const row of rows) {
            const targetRows = options.remoteRowsByUser?.[row.user_id] ?? remoteRows;
            const index = targetRows.findIndex((existing) => existing.storage_key === row.storage_key);
            const saved = { storage_key: row.storage_key, value_text: row.value_text, is_deleted: row.is_deleted };
            if (index >= 0) targetRows[index] = saved;
            else targetRows.push(saved);
          }
          return { error: null };
        },
      };
    },
  };
  const window = {
    localStorage: storage,
    limitlessSupabase: client,
    confirm() { return options.confirmGuestImport === true; },
    addEventListener(type, callback) {
      const listeners = windowListeners.get(type) ?? [];
      listeners.push(callback);
      windowListeners.set(type, listeners);
    },
    dispatchEvent(event) { events.push(event.type); return true; },
  };
  const document = { visibilityState: "visible", addEventListener() {} };
  let timerId = 0;
  const scheduledDelays = [];
  const context = {
    window,
    document,
    localStorage: storage,
    Storage: StorageMock,
    CustomEvent: class CustomEvent {
      constructor(type, init = {}) { this.type = type; this.detail = init.detail; }
    },
    setTimeout(_callback, delay) { scheduledDelays.push(delay); return ++timerId; },
    clearTimeout() {},
    console: { warn() {}, error() {} },
    Promise,
    Map,
    JSON,
  };
  vm.runInNewContext(source, context, { filename: "cloud-sync.js" });
  for (let attempt = 0; attempt < 20 && !window.LimitlessCloudSync?.isReady(); attempt++) {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
  }
  assert.ok(window.LimitlessCloudSync, "cloud-sync API is installed");
  if (!options.allowSyncError) assert.equal(window.LimitlessCloudSync.isReady(), true, "account hydration completes");
  return {
    storage, window, remoteRows, upserts, deletes, events, upsertStarted, scheduledDelays,
    authEvent(event, session) { authListener?.(event, session); },
    storageEvent(key, newValue) {
      for (const callback of windowListeners.get("storage") ?? []) {
        callback({ storageArea: storage, key, newValue });
      }
    },
    fireWindowEvent(type) {
      for (const callback of windowListeners.get(type) ?? []) callback({ type });
    },
  };
}

const initialCloudValue = JSON.stringify({ completed: ["old-cloud-progress"] });
const offlineLocalValue = JSON.stringify({ completed: ["new-offline-progress"] });
const remoteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: initialCloudValue,
  is_deleted: false,
}];

// An initial signed-out session must leave unowned local-first progress
// available after reload. Only an actual account sign-out may clear that surface.
const initialGuestValue = JSON.stringify({ completed: ["guest-progress-before-reload"] });
const initialSignedOut = await boot({
  [PROGRESS_KEY]: initialGuestValue,
}, [], { signedOut: true, allowSyncError: true });
initialSignedOut.authEvent("INITIAL_SESSION", null);
assert.equal(initialSignedOut.window.LimitlessCloudSync.getStatus(), "signed-out");
assert.equal(initialSignedOut.storage.getItem(PROGRESS_KEY), initialGuestValue,
  "initial signed-out hydration preserves local guest progress");
assert.equal(initialSignedOut.storage.getItem("__limitless.cloud-sync.guest.v1"), null,
  "initial signed-out hydration does not unnecessarily move active guest progress out of local storage");

// First session: a local write is persisted immediately, but its cloud upsert fails.
const first = await boot({}, remoteRows, { failures: 1 });
first.storage.setItem(PROGRESS_KEY, offlineLocalValue);
assert.ok(first.storage.getItem(OUTBOX_KEY), "pending local progress is written to a per-account outbox");
await first.window.LimitlessCloudSync.flush();
assert.ok(first.storage.getItem(OUTBOX_KEY), "failed cloud writes remain durable after a failed flush");
assert.equal(remoteRows[0].value_text, initialCloudValue, "the simulated failed upsert does not change cloud data");
 
// A network-restored event immediately retries the durable account outbox.
const reconnectRows = [];
const reconnect = await boot({ "limitless.cloud-sync.owner": USER_ID }, reconnectRows, { failures: 1 });
reconnect.storage.setItem(PROGRESS_KEY, offlineLocalValue);
await reconnect.window.LimitlessCloudSync.flush();
assert.ok(reconnect.storage.getItem(OUTBOX_KEY), "failed uploads remain in the outbox before reconnection");
reconnect.fireWindowEvent("online");
await reconnect.window.LimitlessCloudSync.flush();
assert.equal(reconnectRows[0]?.value_text, offlineLocalValue, "reconnection retries the pending cloud write");
assert.equal(reconnect.storage.getItem(OUTBOX_KEY), null, "the outbox clears only after the retried write succeeds");

// A failed account hydration is retried when connectivity returns.
const hydrationRecovery = await boot({}, [], { selectFailures: 1, allowSyncError: true });
assert.equal(hydrationRecovery.window.LimitlessCloudSync.isReady(), false,
  "failed remote hydration must not mark the account ready");
hydrationRecovery.fireWindowEvent("online");
for (let attempt = 0; attempt < 30 && !hydrationRecovery.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(hydrationRecovery.window.LimitlessCloudSync.isReady(), true,
  "online recovery repeats failed account hydration before enabling cloud sync");
assert.ok(hydrationRecovery.scheduledDelays.includes(1000),
  "transient hydration failures schedule the first bounded retry");

const rejectedAuthHydration = await boot({}, [], {
  selectFailures: 1, selectErrorStatus: 401, allowSyncError: true
});
assert.equal(rejectedAuthHydration.scheduledDelays.includes(1000), false,
  "authentication failures are not retried as transient network failures");

// A rejected fetch promise is also a transient transport failure and must
// retain the durable outbox and schedule the same bounded retry.
const rejectedUpload = await boot({ "limitless.cloud-sync.owner": USER_ID }, [], { rejectedUpserts: 1 });
rejectedUpload.storage.setItem(PROGRESS_KEY, offlineLocalValue);
await rejectedUpload.window.LimitlessCloudSync.flush();
assert.ok(rejectedUpload.storage.getItem(OUTBOX_KEY),
  "a rejected upload promise leaves the durable outbox intact");
assert.ok(rejectedUpload.scheduledDelays.includes(1000),
  "a rejected upload promise schedules the first bounded retry");



// Simulate closing the browser and reopening it. The local outbox survives the reload.
const second = await boot(first.storage.dump(), remoteRows);
await second.window.LimitlessCloudSync.flush();
assert.equal(second.storage.getItem(PROGRESS_KEY), offlineLocalValue, "pending offline progress is replayed over the older cloud snapshot");
assert.equal(remoteRows[0].value_text, offlineLocalValue, "the recovered write reaches Supabase");
assert.equal(second.storage.getItem(OUTBOX_KEY), null, "the outbox is cleared only after a successful upsert");
assert.ok(second.events.includes("limitless:cloud-sync-hydrated"), "modules are notified after account hydration");

// An in-flight upload from one account must never write another account's
// pending queue into the first account's outbox after an account switch.
let releaseFirstUpload;
const firstUploadGate = new Promise((resolve) => { releaseFirstUpload = resolve; });
const userOneRows = [];
const userTwoRows = [];
const switching = await boot({}, userOneRows, {
  deferFirstUpsert: firstUploadGate,
  remoteRowsByUser: { "user-1": userOneRows, "user-2": userTwoRows },
});
switching.storage.setItem(PROGRESS_KEY, JSON.stringify({ owner: "user-one" }));
const inFlightUpload = switching.window.LimitlessCloudSync.flush();
await switching.upsertStarted;
switching.authEvent("SIGNED_OUT", null);
switching.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 20 && !switching.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(switching.window.LimitlessCloudSync.isReady(), true, "second account hydrates independently");
const userTwoValue = JSON.stringify({ owner: "user-two" });
switching.storage.setItem("limitless.global-level-notifications.v1", userTwoValue);
releaseFirstUpload();
await inFlightUpload;
const userOneOutbox = JSON.parse(switching.storage.getItem("__limitless.cloud-sync.pending.user-1"));
const userTwoOutbox = JSON.parse(switching.storage.getItem("__limitless.cloud-sync.pending.user-2"));
assert.equal(userOneOutbox[0].storage_key, PROGRESS_KEY, "the first account keeps only its own pending record");
assert.equal(userOneOutbox[0].value_text, JSON.stringify({ owner: "user-one" }), "the first account's pending value is not replaced");
assert.equal(userTwoOutbox[0].storage_key, "limitless.global-level-notifications.v1", "the second account keeps its own pending record");
assert.equal(userTwoOutbox[0].value_text, userTwoValue, "the second account's value is never copied into the first account's outbox");

// Direct account changes must persist the old account's pending queue even
// when Supabase does not emit a separate SIGNED_OUT event first.
const directSwitch = await boot({}, [], { userId: "user-1" });
const oldAccountValue = JSON.stringify({ completed: ["user-one-unsent"] });
directSwitch.storage.setItem(PROGRESS_KEY, oldAccountValue);
directSwitch.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 30 && !directSwitch.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
const directSwitchOutbox = JSON.parse(directSwitch.storage.getItem("__limitless.cloud-sync.pending.user-1"));
assert.equal(directSwitchOutbox[0].value_text, oldAccountValue, "direct account switch preserves the first account's unsent progress");

// The registry is an allowlist: unrelated same-origin app keys and visual preferences
// must neither upload nor be deleted during an account switch.
const expectedRegistryKeys = [
  "limitless.profile-equipment.v1",
  "limitless-lsr1-project-registry-v1",
  "limitless.global-level-notifications.v1",
  "limitless.global-activity-goal.v1",
  QUANT_CAREER_PROGRESS_KEY,
  "limitless.competition.regional-qualification.v1",
  "limitless.competition.linked-accounts.v1",
  "limitless.competition.codeforces-learning.v1",
  CODEFORCES_ACCOUNT_HISTORY_KEY,
  "limitless-competitive-programming-lsr1-v1",
  "limitless.competition.codeforces-problemset.v2",
  "limitless.competition.codeforces-mistake-tags.v1",
  "limitless.competition.codeforces-notes.v1",
  "limitless.competition.codeforces-shelf-snapshot.v1",
  "limitless.competition.codeforces-replacement-snapshot.v1",
  "limitless.codeforces.virtual-contests.v1",
  "limitless.math.v1.runs",
  "limitless.math.v1.attempts",
  "limitless.math.v1.prefs",
  "limitless.math.v1.meta",
  "limitless.math.v1.profile",
  "limitless-math-lsr1-v1",
  "hc3-progress-v1",
  "hc3-progress-v2",
  "hc3-progress-v3",
  "limitless.reward.probability-activated-at.v1",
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
  "limitless.competition.codeforces-note.v1.123A",
];
const archivedAccountHistory = JSON.stringify({
  version: 1,
  accounts: {
    accounta: {
      version: 1,
      handle: "accounta",
      baselineAt: 1795000000000,
      lastSyncAt: 1796000000000,
      seenSubmissionIds: [500001],
      seenContestIds: [9001],
      attempts: [{ id: "codeforces:9001A", outcome: "incorrect", occurredAt: 1795000001000 }],
      revisionState: [{ problemKey: "codeforces:9001A", failures: 1, successfulRevisions: 0 }],
    },
  },
});
const registrySeed = Object.fromEntries(expectedRegistryKeys.map((key) => [key, "registered"]));
registrySeed[CODEFORCES_ACCOUNT_HISTORY_KEY] = archivedAccountHistory;
Object.assign(registrySeed, {
  "limitless.cloud-sync.owner": USER_ID,
  "unrelated-app.private-state": "must-stay-local",
  "limitless.site.theme": "light",
  "limitless.typing.v1.theme": "dark",
  "bookkeys:size": "22",
  "bookkeys:settings": JSON.stringify({ fontSize: 22 }),
  "bookkeys:game": JSON.stringify({ xp: 40, bookProgress: { "private-book": 3 } }),
  "bookkeys:shelves": JSON.stringify([{ id: "private-shelf", name: "My Books" }]),
  "bookkeys:bgdef1": "1",
  "bookkeys:bgdef2": "1",
  "bookkeys-lsr1-v1": JSON.stringify({ pageFingerprint: "0123456789abcdef" }),
  "bookkeys-lsr1-v2": JSON.stringify({ pageFingerprint: "future-fingerprint" }),
  "bookkeys:chap:private-book": JSON.stringify({ title: "Private chapter" }),
  "bookkeys:chap:lib:private-library": JSON.stringify({ title: "Private library chapter" }),
  "bookkeys:draft:private-book:0": JSON.stringify({ typed: "private text" }),
  "bookkeys:lib:private-library": "0",
  "bookkeys:private-book": JSON.stringify({ position: 4 }),
  "bookkeys:future-key": "future-local-record",
  "limitless.bookTracker.v1": JSON.stringify({ books: ["Private Book"] }),
  "limitless.bookTracker.v2": JSON.stringify({ books: ["Future Private Book"] }),
  "limitless.lectern.fingerprints": JSON.stringify({ deadbeef: "Private Book" }),
  "limitless.lectern.annotations.v2": JSON.stringify({ private: true }),
});
const legacyBookCloudRows = [
  "bookkeys:size", "bookkeys:game", "bookkeys:chap:private-book",
  "bookkeys:draft:private-book:0", "bookkeys:private-book",
  "bookkeys-lsr1-v1", "bookkeys-lsr1-v2",
  "limitless.bookTracker.v1", "limitless.bookTracker.v2",
  "limitless.lectern.fingerprints", "limitless.lectern.annotations.v2",
].map((storage_key) => ({ storage_key, value_text: "legacy-cloud-copy", is_deleted: false }));
const registry = await boot(registrySeed, legacyBookCloudRows);
await registry.window.LimitlessCloudSync.flush();
const registryRows = registry.upserts.flat();
assert.deepEqual(
  registryRows.map((row) => row.storage_key).sort(),
  [...expectedRegistryKeys].sort(),
  "all documented keys and dynamic prefixes are accepted, and no others"
);
assert.equal(registry.storage.getItem("unrelated-app.private-state"), "must-stay-local");
assert.equal(registry.storage.getItem("limitless.site.theme"), "light");
assert.equal(registry.storage.getItem("limitless.typing.v1.theme"), "dark");
assert.equal(registry.remoteRows.some((row) =>
  ["bookkeys:", "bookkeys-lsr1-", "limitless.bookTracker.", "limitless.lectern."]
    .some((prefix) => row.storage_key.startsWith(prefix))
), true, "legacy Bookkeys and Lectern cloud rows are preserved rather than destructively cleaned up");
assert.equal(registry.deletes.length, 0, "sign-in never deletes legacy Bookkeys/Lectern cloud rows");
for (const key of [
  "bookkeys:size", "bookkeys:settings", "bookkeys:game", "bookkeys:shelves",
  "bookkeys:bgdef1", "bookkeys:bgdef2", "bookkeys-lsr1-v1", "bookkeys-lsr1-v2",
  "bookkeys:chap:private-book", "bookkeys:chap:lib:private-library",
  "bookkeys:draft:private-book:0", "bookkeys:lib:private-library",
  "bookkeys:private-book", "bookkeys:future-key",
  "limitless.bookTracker.v1", "limitless.bookTracker.v2",
  "limitless.lectern.fingerprints", "limitless.lectern.annotations.v2",
]) {
  assert.notEqual(registry.storage.getItem(key), null, `local-only book data remains on device: ${key}`);
  assert.equal(registryRows.some((row) => row.storage_key === key), false, `book data is never uploaded: ${key}`);
}

const archivedAccountRow = registryRows.find((row) => row.storage_key === CODEFORCES_ACCOUNT_HISTORY_KEY);
assert.equal(archivedAccountRow?.value_text, archivedAccountHistory,
  "inactive Codeforces account history is uploaded as an account-owned cloud record");

// A second browser/device must hydrate the archived handles from the same account.
const secondDevice = await boot({ "limitless.cloud-sync.owner": USER_ID }, registryRows);
assert.equal(secondDevice.storage.getItem(CODEFORCES_ACCOUNT_HISTORY_KEY), archivedAccountHistory,
  "per-account Codeforces history is restored on another device after sign-in");

// Legacy guest snapshots/outboxes may already contain Bookkeys data from
// older releases. Restore it locally, strip it from cloud queues, and retain
// it in the guest snapshot even when the user declines/imports other progress.
const oldBookProgress = JSON.stringify({ position: 12, book: "private-book" });
const oldGuestBookRows = [
  { storage_key: "bookkeys:private-book", value_text: oldBookProgress, is_deleted: false },
  { storage_key: "bookkeys:chap:private-book", value_text: JSON.stringify({ title: "Private chapter" }), is_deleted: false },
  { storage_key: "limitless.bookTracker.v1", value_text: JSON.stringify({ books: ["Private title"] }), is_deleted: false },
];
const legacyGuestSnapshot = JSON.stringify([
  ...oldGuestBookRows,
  { storage_key: PROGRESS_KEY, value_text: "guest-maths-progress", is_deleted: false },
]);
const legacyOutbox = JSON.stringify([
  { storage_key: "bookkeys:private-book", value_text: oldBookProgress, is_deleted: false },
  { storage_key: PROGRESS_KEY, value_text: "pending-maths-progress", is_deleted: false },
]);
const restoredGuestBooks = await boot({
  [GUEST_KEY]: legacyGuestSnapshot,
  [OUTBOX_KEY]: legacyOutbox,
  "limitless.cloud-sync.owner": USER_ID,
}, [], { confirmGuestImport: false, failures: 1 });
assert.equal(restoredGuestBooks.storage.getItem("bookkeys:private-book"), oldBookProgress,
  "legacy guest Bookkeys progress is recovered to localStorage");
assert.equal(restoredGuestBooks.storage.getItem("bookkeys:chap:private-book"),
  oldGuestBookRows[1].value_text, "legacy chapter metadata is recovered locally");
assert.equal(restoredGuestBooks.storage.getItem("limitless.bookTracker.v1"),
  oldGuestBookRows[2].value_text, "legacy Lectern reading data is recovered locally");
const cleanedOutbox = JSON.parse(restoredGuestBooks.storage.getItem(OUTBOX_KEY));
assert.deepEqual(cleanedOutbox.map((row) => row.storage_key), [PROGRESS_KEY],
  "legacy book records are removed from the cloud outbox without losing other queued progress");
const retainedGuestRows = JSON.parse(restoredGuestBooks.storage.getItem(GUEST_KEY));
for (const row of oldGuestBookRows) {
  assert.ok(retainedGuestRows.some((saved) => saved.storage_key === row.storage_key),
    `local-only guest snapshot retains ${row.storage_key}`);
}
assert.equal(restoredGuestBooks.upserts.flat().some((row) => row.storage_key.startsWith("bookkeys:")), false,
  "restored local-only guest books are never uploaded");

// Device-local Bookkeys/Lectern data survives sign-out and account isolation.
const localBooksAtSignout = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  "bookkeys:private-book": oldBookProgress,
  "limitless.bookTracker.v1": JSON.stringify({ books: ["Private title"] }),
}, []);
localBooksAtSignout.authEvent("SIGNED_OUT", null);
assert.equal(localBooksAtSignout.storage.getItem("bookkeys:private-book"), oldBookProgress,
  "Bookkeys reading state remains on this device after sign-out");
assert.notEqual(localBooksAtSignout.storage.getItem("limitless.bookTracker.v1"), null,
  "Lectern reading state remains on this device after sign-out");

// Existing legacy cloud rows are ignored during hydration, but left intact.
// Current clients never upload Bookkeys/Lectern data and the DB trigger rejects
// stale clients that still attempt to write those namespaces.
const legacyCloudPreserved = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  "hc3-progress-v3": "local-progress",
  "bookkeys:private-book": "local-book-progress",
}, [{ storage_key: "bookkeys:private-book", value_text: "old-cloud", is_deleted: false }]);
assert.equal(legacyCloudPreserved.storage.getItem("bookkeys:private-book"), "local-book-progress",
  "legacy cloud book data is not hydrated over local device data");
assert.equal(legacyCloudPreserved.storage.getItem("hc3-progress-v3"), "local-progress",
  "unrelated local progress is preserved");
assert.equal(legacyCloudPreserved.upserts.flat().some((row) => row.storage_key.startsWith("bookkeys:")), false,
  "legacy book rows are never uploaded again");
assert.equal(legacyCloudPreserved.deletes.length, 0,
  "the sync adapter does not delete old cloud records");

// Unknown keys survive the old-owner cleanup path too.
const isolated = await boot({
  "limitless.cloud-sync.owner": "previous-user",
  "unrelated-app.private-state": "must-survive",
  "limitless.learning-feedback.v1": "{\"enabled\":false,\"volume\":25}",
  "hc3-progress-v3": "previous-account-progress",
}, []);
assert.equal(isolated.storage.getItem("unrelated-app.private-state"), "must-survive");
assert.equal(isolated.storage.getItem("limitless.learning-feedback.v1"), "{\"enabled\":false,\"volume\":25}", "device-local sound preferences survive account cleanup without being synced");
assert.equal(isolated.storage.getItem("hc3-progress-v3"), null);

// First sign-in with pre-existing unowned local data must not upload it
// before the user has answered the guest import prompt.
const firstSignInRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["existing-account"] }),
  is_deleted: false,
}];
const firstSignIn = await boot({
  [PROGRESS_KEY]: JSON.stringify({ completed: ["pre-account-guest"] }),
}, firstSignInRows, { confirmGuestImport: false });
assert.equal(firstSignInRows[0].value_text, JSON.stringify({ completed: ["existing-account"] }), "unowned local data is not uploaded before the user's choice");
assert.equal(firstSignIn.storage.getItem(PROGRESS_KEY), firstSignInRows[0].value_text, "keeping the account restores its cloud value");

// Signing out and back into the same account must follow the same explicit
// choice path as switching to another account.
const sameAccountRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["same-account-cloud"] }),
  is_deleted: false,
}];
const sameAccount = await boot({}, sameAccountRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": sameAccountRows },
  confirmGuestImport: false,
});
sameAccount.authEvent("SIGNED_OUT", null);
sameAccount.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["same-account-guest"] }));
sameAccount.authEvent("SIGNED_IN", { user: { id: "user-1" } });
for (let attempt = 0; attempt < 30 && sameAccount.storage.getItem(PROGRESS_KEY) !== sameAccountRows[0].value_text; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(sameAccountRows[0].value_text, JSON.stringify({ completed: ["same-account-cloud"] }), "same-account sign-in does not auto-import guest changes");
assert.equal(sameAccount.storage.getItem(PROGRESS_KEY), sameAccountRows[0].value_text, "same-account cloud progress remains active after the keep choice");

// A sign-out in another tab must not turn the shared localStorage cleanup
// into cloud tombstones for the account that is being signed out.
const crossTab = await boot({}, []);
crossTab.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["account-tab"] }));
crossTab.storageEvent("__limitless.cloud-sync.signout-start", "signout-1");
crossTab.storage.values.delete(PROGRESS_KEY);
crossTab.storageEvent(PROGRESS_KEY, null);
crossTab.storageEvent("__limitless.cloud-sync.signout-done", "signout-1");
assert.equal(crossTab.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "cross-tab cleanup events are not recorded as guest deletions");
crossTab.storage.setItem(PROGRESS_KEY, JSON.stringify({ completed: ["real-guest-edit"] }));
assert.ok(crossTab.storage.getItem("__limitless.cloud-sync.guest.v1"), "real guest edits after cleanup are captured");

// A guest snapshot written by another open tab must update this tab's
// in-memory import queue, not just the shared localStorage value.
const sharedGuestTab = await boot({}, []);
const sharedGuestValue = JSON.stringify({ completed: ["guest-from-another-tab"] });
sharedGuestTab.storageEvent(
  "__limitless.cloud-sync.guest.v1",
  JSON.stringify([{
    storage_key: PROGRESS_KEY,
    value_text: sharedGuestValue,
    is_deleted: false,
  }])
);
assert.equal(await sharedGuestTab.window.LimitlessCloudSync.resolveGuestProgress(true), true, "a guest snapshot received from another tab can be explicitly imported");
assert.equal(sharedGuestTab.remoteRows[0].value_text, sharedGuestValue, "cross-tab guest snapshot reaches the selected account");

// Signed-out edits are isolated from the previous account and require a
// deliberate choice before they can replace account records.
const keepCloudRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-progress"] }),
  is_deleted: false,
}];
const keepChoice = await boot({}, keepCloudRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": keepCloudRows, "user-2": keepCloudRows },
  confirmGuestImport: false,
});
keepChoice.authEvent("SIGNED_OUT", null);
assert.equal(keepChoice.storage.getItem(PROGRESS_KEY), null, "signed-out pages do not retain the previous account's progress");
const guestValue = JSON.stringify({ completed: ["guest-progress"] });
keepChoice.storage.setItem(PROGRESS_KEY, guestValue);
assert.ok(keepChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), "guest writes are durably snapshotted while signed out");
keepChoice.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 30 && keepChoice.storage.getItem(PROGRESS_KEY) !== keepCloudRows[0].value_text; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(keepChoice.storage.getItem(PROGRESS_KEY), keepCloudRows[0].value_text, "choosing to keep the account retains cloud progress");
assert.equal(keepChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared only after the keep choice completes");

const importCloudRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-progress"] }),
  is_deleted: false,
}];
const importChoice = await boot({}, importCloudRows, {
  userId: "user-1",
  remoteRowsByUser: { "user-1": importCloudRows, "user-2": importCloudRows },
  confirmGuestImport: true,
});
importChoice.authEvent("SIGNED_OUT", null);
importChoice.storage.setItem(PROGRESS_KEY, guestValue);
importChoice.authEvent("SIGNED_IN", { user: { id: "user-2" } });
for (let attempt = 0; attempt < 40 && importCloudRows[0].value_text !== guestValue; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(importCloudRows[0].value_text, guestValue, "explicit import replaces the matching account record with guest progress");
assert.equal(importChoice.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared after successful import");

// If the user explicitly chose import but the network fails, preserve both
// the guest snapshot and the account-scoped choice so a later session retries it.
const retryRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["account-before-import"] }),
  is_deleted: false,
}];
const retryFirst = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, retryRows, { failures: 1, confirmGuestImport: true });
retryFirst.authEvent("SIGNED_OUT", null);
const retryGuestValue = JSON.stringify({ completed: ["guest-import-after-retry"] });
retryFirst.storage.setItem(PROGRESS_KEY, retryGuestValue);
retryFirst.authEvent("SIGNED_IN", { user: { id: USER_ID } });
for (let attempt = 0; attempt < 30 && retryFirst.storage.getItem("__limitless.cloud-sync.guest-import-user") !== USER_ID; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(retryFirst.storage.getItem("__limitless.cloud-sync.guest-import-user"), USER_ID, "the explicit import choice is persisted for the target account");
assert.ok(retryFirst.storage.getItem("__limitless.cloud-sync.guest.v1"), "failed import retains the guest snapshot");

const retrySecond = await boot(retryFirst.storage.dump(), retryRows);
for (let attempt = 0; attempt < 40 && retrySecond.storage.getItem("__limitless.cloud-sync.guest.v1") !== null; attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(retryRows[0].value_text, retryGuestValue, "the previously selected import is retried after reload");
assert.equal(retrySecond.storage.getItem("__limitless.cloud-sync.guest.v1"), null, "the guest snapshot is cleared after the retry succeeds");
assert.equal(retrySecond.storage.getItem("__limitless.cloud-sync.guest-import-user"), null, "the completed import-choice marker is removed");


/* Forced localStorage quota failures must fail closed without deleting source data. */
const guestBeforeSignIn = JSON.stringify({ completed: ["guest-must-survive-quota-failure"] });
const guestQuotaFailure = await boot({
  [PROGRESS_KEY]: guestBeforeSignIn,
}, [], {
  failSetKeys: ["__limitless.cloud-sync.guest.v1"],
  allowSyncError: true,
});
assert.equal(guestQuotaFailure.storage.getItem(PROGRESS_KEY), guestBeforeSignIn,
  "failed guest snapshot persistence leaves the original guest progress key untouched");
assert.equal(guestQuotaFailure.storage.getItem("__limitless.cloud-sync.guest.v1"), null,
  "failed guest snapshot is not falsely reported as durable");
assert.equal(guestQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), null,
  "account ownership is not advanced after a failed guest snapshot");

/* Sign-out must retain account keys when the per-account outbox cannot be saved. */
const signoutQuotaFailure = await boot({}, []);
const signoutValue = JSON.stringify({ completed: ["account-must-survive-signout-quota-failure"] });
signoutQuotaFailure.storage.setItem(PROGRESS_KEY, signoutValue);
signoutQuotaFailure.storage.failSetKeys.add(OUTBOX_KEY);
signoutQuotaFailure.authEvent("SIGNED_OUT", null);
assert.equal(signoutQuotaFailure.storage.getItem(PROGRESS_KEY), signoutValue,
  "failed outbox persistence prevents sign-out cleanup from deleting account progress");

assert.equal(signoutQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "failed sign-out persistence does not clear the account ownership marker");

/* A successful sign-out clears local account ownership; subsequent signed-out writes are guest data. */
const successfulSignout = await boot({}, []);
const successfulAccountValue = JSON.stringify({ completed: ["account-before-successful-signout"] });
successfulSignout.storage.setItem(PROGRESS_KEY, successfulAccountValue);
successfulSignout.authEvent("SIGNED_OUT", null);
assert.equal(successfulSignout.storage.getItem(PROGRESS_KEY), null,
  "successful sign-out removes the old account's local progress surface");
assert.equal(successfulSignout.storage.getItem("limitless.cloud-sync.owner"), null,
  "successful sign-out clears the previous account-owner marker");
const signedOutReload = await boot(successfulSignout.storage.dump(), [], {
  signedOut: true,
  allowSyncError: true,
});
signedOutReload.authEvent("SIGNED_OUT", null);
assert.equal(signedOutReload.window.LimitlessCloudSync.getStatus(), "signed-out",
  "a clean signed-out reload is not misclassified as stale account data");
const reloadGuestValue = JSON.stringify({ completed: ["guest-after-clean-signout"] });
signedOutReload.storage.setItem(PROGRESS_KEY, reloadGuestValue);
assert.ok(signedOutReload.storage.getItem("__limitless.cloud-sync.guest.v1"),
  "signed-out edits after a reload are captured as guest progress");

/* Failure to remove the guest snapshot must retain the in-memory and durable snapshot. */
const guestCleanupRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["keep-this-guest-snapshot"] }),
  is_deleted: false,
}];
const guestCleanup = await boot({
  "__limitless.cloud-sync.guest.v1": JSON.stringify(guestCleanupRows),
}, [], {
  failRemoveKeys: ["__limitless.cloud-sync.guest.v1"],
});
assert.equal(await guestCleanup.window.LimitlessCloudSync.resolveGuestProgress(false), false,
  "guest cleanup reports failure when the durable snapshot cannot be removed");
assert.equal(guestCleanup.storage.getItem("__limitless.cloud-sync.guest.v1"), JSON.stringify(guestCleanupRows),
  "failed guest cleanup leaves the durable guest snapshot intact");

/* A reload while signed out must not delete records left behind by failed cleanup. */
const reloadAfterFailedSignout = await boot(signoutQuotaFailure.storage.dump(), [], {
  signedOut: true,
  allowSyncError: true,
});
reloadAfterFailedSignout.authEvent("SIGNED_OUT", null);
assert.equal(reloadAfterFailedSignout.storage.getItem(PROGRESS_KEY), signoutValue,
  "a signed-out reload retains account-owned local records when the owner marker remains");
assert.equal(reloadAfterFailedSignout.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "the previous owner marker remains available for safe recovery");

/* A direct account switch must not replace the old account's pending queue on failure. */
const switchQuotaFailure = await boot({}, []);
const switchValue = JSON.stringify({ completed: ["account-must-survive-switch-quota-failure"] });
switchQuotaFailure.storage.setItem(PROGRESS_KEY, switchValue);
switchQuotaFailure.storage.failSetKeys.add(OUTBOX_KEY);
switchQuotaFailure.authEvent("SIGNED_IN", { user: { id: "user-2" } });
await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
assert.equal(switchQuotaFailure.storage.getItem(PROGRESS_KEY), switchValue,
  "failed old-account outbox persistence prevents account-switch cleanup");
assert.equal(switchQuotaFailure.storage.getItem("limitless.cloud-sync.owner"), USER_ID,
  "failed account switch leaves the previous account ownership marker intact");


// Account A → B → A must always hydrate each account's own cloud snapshot.
const accountAValue = JSON.stringify({ completed: ["account-a-progress"] });
const accountBValue = JSON.stringify({ completed: ["account-b-progress"] });
const accountARows = [{ storage_key: PROGRESS_KEY, value_text: accountAValue, is_deleted: false }];
const accountBRows = [{ storage_key: PROGRESS_KEY, value_text: accountBValue, is_deleted: false }];
const roundTripAccounts = await boot(
  {},
  accountARows,
  {
    userId: "account-a",
    remoteRowsByUser: { "account-a": accountARows, "account-b": accountBRows },
  }
);
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountAValue,
  "account A starts with its own cloud progress");
roundTripAccounts.authEvent("SIGNED_OUT", null);
roundTripAccounts.authEvent("SIGNED_IN", { user: { id: "account-b" } });
for (let attempt = 0; attempt < 30 && !roundTripAccounts.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountBValue,
  "account B receives only its own cloud progress");
roundTripAccounts.authEvent("SIGNED_OUT", null);
roundTripAccounts.authEvent("SIGNED_IN", { user: { id: "account-a" } });
for (let attempt = 0; attempt < 30 && !roundTripAccounts.window.LimitlessCloudSync.isReady(); attempt++) {
  await new Promise((resolve) => globalThis.setTimeout(resolve, 0));
}
assert.equal(roundTripAccounts.storage.getItem(PROGRESS_KEY), accountAValue,
  "returning to account A restores A's original cloud progress, not B's");
assert.equal(accountARows[0].value_text, accountAValue,
  "account B's transition never mutates account A's remote record");
assert.equal(accountBRows[0].value_text, accountBValue,
  "account A's return never mutates account B's remote record");

// Tombstones must round-trip as deletions, not as empty or stale progress.
const deletedRemoteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: null,
  is_deleted: true,
}];
const tombstoneHydration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: JSON.stringify({ completed: ["stale-local-copy"] }),
}, deletedRemoteRows);
assert.equal(tombstoneHydration.storage.getItem(PROGRESS_KEY), null,
  "a cloud tombstone removes a stale local progress record");
assert.equal(tombstoneHydration.upserts.flat().length, 0,
  "hydrating a tombstone does not echo it back as a new local write");

const tombstoneWriteRows = [{
  storage_key: PROGRESS_KEY,
  value_text: JSON.stringify({ completed: ["cloud-before-delete"] }),
  is_deleted: false,
}];
const tombstoneWrite = await boot({
  "limitless.cloud-sync.owner": USER_ID,
  [PROGRESS_KEY]: tombstoneWriteRows[0].value_text,
}, tombstoneWriteRows);
tombstoneWrite.storage.removeItem(PROGRESS_KEY);
await tombstoneWrite.window.LimitlessCloudSync.flush();
assert.equal(tombstoneWriteRows[0].is_deleted, true,
  "a local deletion is persisted as a cloud tombstone");
assert.equal(tombstoneWriteRows[0].value_text, null,
  "a cloud tombstone does not retain the deleted payload");

// Legacy Probability migration roots remain opaque, recoverable registered records.
const legacyV1 = JSON.stringify({ completed: ["legacy-v1"], migration: "preserve-v1" });
const legacyV2 = JSON.stringify({ completed: ["legacy-v2"], migration: "preserve-v2" });
const legacyRows = [
  { storage_key: "hc3-progress-v1", value_text: legacyV1, is_deleted: false },
  { storage_key: "hc3-progress-v2", value_text: legacyV2, is_deleted: false },
];
const legacyHydration = await boot({
  "limitless.cloud-sync.owner": USER_ID,
}, legacyRows);
assert.equal(legacyHydration.storage.getItem("hc3-progress-v1"), legacyV1,
  "legacy v1 migration data hydrates without adapter-side transformation");
assert.equal(legacyHydration.storage.getItem("hc3-progress-v2"), legacyV2,
  "legacy v2 migration data hydrates without adapter-side transformation");

// A browser may throw while exposing the localStorage property itself
// (for example, in a restricted or sandboxed browsing context). Cloud sync
// must fail closed without preventing the rest of the application from loading.
{
  const events = [];
  const window = {
    limitlessSupabase: {},
    addEventListener(type) { events.push(type); },
    dispatchEvent() { return true; },
  };
  Object.defineProperty(window, "localStorage", {
    get() { throw Object.assign(new Error("storage access denied"), { name: "SecurityError" }); },
  });
  const context = {
    window,
    Storage: class StorageMock {},
    console: { warn() {}, error() {} },
    Promise, Map, JSON, setTimeout, clearTimeout,
  };
  assert.doesNotThrow(() => vm.runInNewContext(source, context, { filename: "cloud-sync-storage-denied.js" }),
    "storage access denial must not crash page initialization");
  assert.equal(window.LimitlessCloudSync, undefined,
    "cloud sync remains disabled when browser storage cannot be accessed");
  assert.deepEqual(events, [],
    "the disabled adapter must not register listeners or partially initialize");
}

console.log("Supabase cloud-sync: offline recovery, account isolation, explicit registry, guest-choice flows, account round-trips, tombstones, legacy migration and quota-failure guards passed.");
