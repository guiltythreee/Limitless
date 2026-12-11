import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY,
  CODEFORCES_SYNC_STORAGE_KEY,
  readCodeforcesSyncState,
  syncCodeforcesSubmissions,
  appendCodeforcesRevisionAttempt,
  activateCodeforcesAccount,
  getCodeforcesSyncFetchPlan,
} from "./codeforces-sync.mjs";

function makeStorage() {
  const values = new Map();
  return {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { values.set(key, String(value)); },
    removeItem(key) { values.delete(key); },
    snapshot(key) { return values.get(key) ?? null; },
  };
}

const storage = makeStorage();
const firstBaseline = syncCodeforcesSubmissions(storage, "AccountA", [], 1795000000000);
assert.equal(firstBaseline.ok, true);
assert.equal(firstBaseline.baseline, true);

const submissions = Array.from({ length: 5005 }, (_, index) => ({
  id: 500000 + index,
  contestId: 9000 + index,
  creationTimeSeconds: 1795000001 + index,
  verdict: "WRONG_ANSWER",
  problem: { contestId: 9000 + index, index: "A", tags: ["greedy"] },
}));
const imported = syncCodeforcesSubmissions(storage, "accounta", submissions, 1796000000000);
assert.equal(imported.ok, true);
assert.equal(imported.added, 5005);
assert.equal(imported.state.attempts.length, 5005);
const persisted = JSON.parse(storage.snapshot(CODEFORCES_SYNC_STORAGE_KEY));
assert.equal(persisted.attempts.length, 5000);
assert.equal(persisted.attemptsArchive.records.length, 5);
assert.equal(readCodeforcesSyncState(storage).attempts.length, 5005,
  "archived attempts remain visible to learning analysis");

const accountB = syncCodeforcesSubmissions(storage, "AccountB", [], 1797000000000);
assert.equal(accountB.ok, true);
assert.equal(accountB.baseline, true);
assert.equal(accountB.state.handle, "accountb");
assert.equal(accountB.state.attempts.length, 0);
assert.ok(JSON.parse(storage.snapshot(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY)).accounts.accounta,
  "switching accounts saves the outgoing account");

const returnToA = syncCodeforcesSubmissions(storage, "AccountA", [], 1798000000000);
assert.equal(returnToA.ok, true);
assert.equal(returnToA.baseline, false);
assert.equal(returnToA.state.handle, "accounta");
assert.equal(returnToA.state.attempts.length, 5005,
  "switching back restores the complete archived history");
assert.equal(readCodeforcesSyncState(storage, "AccountB").handle, "accountb",
  "inactive account history can be read without activating it");

const corrupt = makeStorage();
const invalidPayload = {
  version: 1,
  handle: "corrupt",
  baselineAt: 1795000000000,
  lastSyncAt: 1795000000000,
  seenSubmissionIds: [],
  attempts: [],
  attemptsArchive: { version: 1, strings: [], records: [[999]] },
};
corrupt.setItem(CODEFORCES_SYNC_STORAGE_KEY, JSON.stringify(invalidPayload));
const before = corrupt.snapshot(CODEFORCES_SYNC_STORAGE_KEY);
const rejected = syncCodeforcesSubmissions(corrupt, "corrupt", [], 1799000000000);
assert.equal(rejected.ok, false);
assert.equal(rejected.error, "invalid-attempts-archive");
assert.equal(corrupt.snapshot(CODEFORCES_SYNC_STORAGE_KEY), before,
  "an invalid archive is never overwritten by a partial sync");
assert.equal(readCodeforcesSyncState(corrupt).attemptsArchiveValid, false);

console.log("Codeforces account history integration: all assertions passed.");

const schedulerStorage = makeStorage();
syncCodeforcesSubmissions(schedulerStorage, "SchedulerA", [], 1_795_000_000_000);
const failedSubmission = {
  id: 990001, contestId: 9900, creationTimeSeconds: 1_795_000_001,
  verdict: "WRONG_ANSWER", problem: { contestId: 9900, index: "A", tags: ["dp", "greedy"] },
};
syncCodeforcesSubmissions(schedulerStorage, "SchedulerA", [failedSubmission], 1_795_000_002_000);
assert.equal(readCodeforcesSyncState(schedulerStorage).revisionState[0].failures, 1);
const revision = appendCodeforcesRevisionAttempt(schedulerStorage, "codeforces:9900A", "correct", 1_795_086_403_000);
assert.equal(revision.ok, true);
assert.equal(readCodeforcesSyncState(schedulerStorage).revisionState[0].successfulRevisions, 1);
syncCodeforcesSubmissions(schedulerStorage, "SchedulerB", [], 1_795_100_000_000);
assert.equal(readCodeforcesSyncState(schedulerStorage).revisionState.length, 0);
syncCodeforcesSubmissions(schedulerStorage, "SchedulerA", [], 1_795_200_000_000);
assert.equal(readCodeforcesSyncState(schedulerStorage).revisionState[0].successfulRevisions, 1,
  "switching back restores the original account's durable revision schedule");
assert.deepEqual(getCodeforcesSyncFetchPlan(schedulerStorage, "SchedulerA"),
  { mode: "since", sinceSeconds: 1795200000 - 86400 });
assert.deepEqual(getCodeforcesSyncFetchPlan(schedulerStorage, "missing"),
  { mode: "all", sinceSeconds: null });
assert.deepEqual(getCodeforcesSyncFetchPlan(schedulerStorage, ""),
  { mode: "invalid", sinceSeconds: null });

console.log("Codeforces durable revision scheduler: all assertions passed.");

const malformedActive = makeStorage();
const malformedActiveValue = JSON.stringify({
  version: 1, handle: "broken", baselineAt: 1_795_000_000_000, lastSyncAt: 1_795_000_000_000,
  seenSubmissionIds: [1], attempts: [{ id: "not-codeforces", occurredAt: 1_795_000_000_000 }],
});
malformedActive.setItem(CODEFORCES_SYNC_STORAGE_KEY, malformedActiveValue);
assert.equal(syncCodeforcesSubmissions(malformedActive, "broken", [], 1_795_100_000_000).error,
  "invalid-active-learning-record", "malformed active attempts must be rejected before switching or syncing");
assert.equal(malformedActive.snapshot(CODEFORCES_SYNC_STORAGE_KEY), malformedActiveValue,
  "invalid active records must remain untouched");

const accountsSource = await readFile(new URL("./accounts.js", import.meta.url), "utf8");
assert.match(accountsSource, /getCodeforcesSyncFetchPlan\(localStorage, handle\)/,
  "account linking must choose a fetch window for the requested handle");
assert.match(accountsSource, /fetchCodeforcesSubmissionsSince\(handle, plan\.sinceSeconds\)/,
  "known handles must fetch incrementally with a 24-hour overlap");
assert.match(accountsSource, /fetchAllCodeforcesSubmissions\(handle\)/,
  "new handles must fetch a complete baseline");
assert.match(accountsSource, /plan\.mode === "invalid"/,
  "invalid handles must be rejected before a submission API request");

const malformedCollection = makeStorage();
const validActive = JSON.stringify({
  version: 1, handle: "active", baselineAt: 1_795_000_000_000, lastSyncAt: 1_795_000_000_000,
  seenSubmissionIds: [], attempts: [],
});
const invalidHistories = JSON.stringify({ version: 1, accounts: { other: { version: 1, handle: "wrong" } } });
malformedCollection.setItem(CODEFORCES_SYNC_STORAGE_KEY, validActive);
malformedCollection.setItem(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, invalidHistories);
assert.equal(syncCodeforcesSubmissions(malformedCollection, "other", [], 1_795_100_000_000).error,
  "invalid-account-history");
assert.equal(malformedCollection.snapshot(CODEFORCES_SYNC_STORAGE_KEY), validActive);
assert.equal(malformedCollection.snapshot(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY), invalidHistories,
  "invalid inactive-account history must not overwrite the active or account collection");
assert.equal(appendCodeforcesRevisionAttempt(corrupt, "codeforces:2000A", "correct", 1_795_100_000_000).error,
  "invalid-attempts-archive", "manual revision writes must also fail closed on a corrupt archive");

const activeKey = CODEFORCES_SYNC_STORAGE_KEY;
const historyKey = CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY;
const initialActive = JSON.stringify({
  version: 1, handle: "outgoing", baselineAt: 1000, lastSyncAt: 2000,
  seenSubmissionIds: [1], attempts: [], revisionState: [],
});
const initialHistory = JSON.stringify({
  version: 1,
  accounts: {
    incoming: {
      version: 1, handle: "incoming", baselineAt: 1500, lastSyncAt: 1800,
      seenSubmissionIds: [2], attempts: [], revisionState: [],
    },
  },
});
const transactionValues = new Map([[activeKey, initialActive], [historyKey, initialHistory]]);
let failActiveWrite = true;
const transactionalStorage = {
  getItem(key) { return transactionValues.has(key) ? transactionValues.get(key) : null; },
  setItem(key, value) {
    if (key === activeKey && failActiveWrite) throw new Error("simulated active-account write failure");
    transactionValues.set(key, value);
  },
  removeItem(key) { transactionValues.delete(key); },
};
const failedSwitch = activateCodeforcesAccount(transactionalStorage, "incoming");
assert.equal(failedSwitch.ok, false);
assert.equal(failedSwitch.error, "storage-write-failed");
assert.equal(transactionValues.get(activeKey), initialActive,
  "failed account activation restores the previous active record");
assert.equal(transactionValues.get(historyKey), initialHistory,
  "failed account activation restores the previous account collection");

const malformedSavedHistory = JSON.stringify({
  version: 1,
  accounts: {
    incoming: {
      version: 1, handle: "incoming", baselineAt: 1000, lastSyncAt: 1000,
      seenSubmissionIds: [0], attempts: [], revisionState: [],
    },
  },
});
transactionValues.set(historyKey, malformedSavedHistory);
const rejectedSavedHistory = activateCodeforcesAccount(transactionalStorage, "incoming");
assert.equal(rejectedSavedHistory.ok, false);
assert.equal(rejectedSavedHistory.error, "invalid-account-history");
assert.equal(transactionValues.get(historyKey), malformedSavedHistory,
  "invalid saved submission IDs are rejected without normalization or overwrite");
