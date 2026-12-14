import assert from "node:assert/strict";
import {
  CODEFORCES_SYNC_STORAGE_KEY,
  CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY,
  COMPETITION_REWARD_STORAGE_KEY,
  createCompetitionBackup,
  restoreCompetitionBackup,
  resetCompetitionData,
} from "./competition-backup.mjs";
import { encodeCodeforcesAttemptArchive } from "./codeforces-sync.mjs";
import { encodeRewardLedgerArchive, readRewardLedger } from "../shared/rewards.mjs";

function makeStorage(seed = new Map()) {
  const values = new Map(seed);
  let failKey = "";
  return {
    values,
    failNextWriteFor(key) { failKey = key; },
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key, value) {
      if (key === failKey) {
        failKey = "";
        throw new Error("simulated storage failure");
      }
      values.set(key, String(value));
    },
    removeItem(key) { values.delete(key); },
  };
}

const learning = {
  version: 1,
  handle: "example",
  baselineAt: 1_800_000_000_000,
  lastSyncAt: 1_800_000_001_000,
  seenSubmissionIds: [101, 102],
  attempts: [{
    id: "codeforces:102", disciplineId: "competitive-programming",
    courseId: "codeforces", contentId: "2000A", questionId: "codeforces:2000A",
    subjectId: "implementation", conceptIds: ["implementation"],
    outcome: "correct", occurredAt: 1_800_000_001_000,
  }],
};
const reward = {
  policyVersion: "LSR-1",
  eventId: "codeforces:example:102",
  moduleId: "competitive-programming",
  itemId: "codeforces-problem:2000-A",
  ts: 1_800_000_001_000,
  activityClass: "focused-practice",
  difficulty: "foundational",
  completionEvidence: "verified-codeforces-accepted-submission",
  completed: true,
  eligible: true,
  reason: "awarded",
  countsTowardRepeatCap: true,
  repeatOrdinal: 1,
  baseExp: 20,
  difficultyMultiplier: 1,
  qualityBonus: 0,
  passBonus: 0,
  totalExp: 20,
};
const state = { mastery: { "w1-t0": "practiced" }, problemLog: [], mocks: [], icpcTeam: { checks: { "0:0": true }, ready: [0] } };
const source = makeStorage();
const histories = { version: 1, accounts: { other: { ...learning, handle: "other" } } };
source.setItem(CODEFORCES_SYNC_STORAGE_KEY, JSON.stringify(learning));
source.setItem(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, JSON.stringify(histories));
source.setItem(COMPETITION_REWARD_STORAGE_KEY, JSON.stringify({ rewardLedger: [reward] }));

const backup = createCompetitionBackup(source, state, "2026-11-15T00:00:00.000Z");
assert.equal(backup.version, 3);
assert.deepEqual(backup.data.icpcTeam, state.icpcTeam, "Competition backup includes the ICPC team subrecord");
assert.deepEqual(backup.codeforcesLearning, learning);
assert.deepEqual(backup.codeforcesAccountHistories, histories);

// Existing but malformed stores must abort export instead of being serialized
// as null, which would make a partial backup look complete.
for (const [key, raw] of [
  [CODEFORCES_SYNC_STORAGE_KEY, "{broken-json"],
  [CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, "{broken-json"],
  [COMPETITION_REWARD_STORAGE_KEY, "{broken-json"],
  [CODEFORCES_SYNC_STORAGE_KEY, ""],
]) {
  const damaged = makeStorage();
  damaged.setItem(key, raw);
  assert.throws(() => createCompetitionBackup(damaged, state), /malformed JSON/,
    "backup export fails closed for malformed " + key);
}
const unreadable = makeStorage();
const originalGetItem = unreadable.getItem;
unreadable.getItem = (key) => {
  if (key === CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY) throw new Error("simulated read failure");
  return originalGetItem(key);
};
const invalidSchema = makeStorage();
invalidSchema.setItem(CODEFORCES_SYNC_STORAGE_KEY, JSON.stringify({ version: 1, handle: "bad", attempts: "not-an-array" }));
assert.throws(() => createCompetitionBackup(invalidSchema, state), /invalid stored data/,
  "backup export rejects well-formed but structurally invalid records");
assert.throws(() => createCompetitionBackup(unreadable, state), /could not read storage key/,
  "backup export fails closed when a store cannot be read");

assert.deepEqual(backup.codeforcesRewards.rewardLedger, [reward]);

const archivedReward = { ...reward, eventId: "codeforces:example:older", ts: 1_700_000_000_000 };
const rewardPayloadWithArchive = {
  rewardLedger: [reward],
  rewardLedgerArchive: encodeRewardLedgerArchive([archivedReward]),
};
const archivedRewardBackup = { version: 3, data: state, codeforcesLearning: learning,
  codeforcesAccountHistories: histories, codeforcesRewards: rewardPayloadWithArchive };
const archivedRewardTarget = makeStorage();
assert.deepEqual(restoreCompetitionBackup(archivedRewardTarget, "competition-state", state, archivedRewardBackup), { ok: true });
const restoredRewardRecords = readRewardLedger(JSON.parse(archivedRewardTarget.getItem(COMPETITION_REWARD_STORAGE_KEY)));
assert.deepEqual(restoredRewardRecords.map((record) => record.eventId),
  [archivedReward.eventId, reward.eventId],
  "backup restore preserves both archived and expanded reward history");
assert.equal(restoredRewardRecords[0].totalExp, archivedReward.totalExp);
assert.equal(restoredRewardRecords[1].totalExp, reward.totalExp);
assert.ok(restoredRewardRecords.every((record) => record.correctnessWeight === 1),
  "restored records are decoded with the canonical reward-ledger defaults");
assert.equal(restoredRewardRecords.reduce((sum, record) => sum + record.totalExp, 0),
  archivedReward.totalExp + reward.totalExp);
const invalidRewardArchiveTarget = makeStorage();
invalidRewardArchiveTarget.setItem("competition-state", "keep-state");
const invalidRewardArchiveBackup = { ...archivedRewardBackup, codeforcesRewards: {
  rewardLedger: [reward], rewardLedgerArchive: { version: 1, strings: [], records: [[999]] },
} };
assert.equal(restoreCompetitionBackup(invalidRewardArchiveTarget, "competition-state", state, invalidRewardArchiveBackup).ok, false);
assert.equal(invalidRewardArchiveTarget.getItem("competition-state"), "keep-state",
  "invalid reward archives are rejected before restore writes");

const restored = makeStorage();
restored.setItem("competition-state", "old-state");
assert.deepEqual(
  restoreCompetitionBackup(restored, "competition-state", state, backup),
  { ok: true },
);
assert.deepEqual(JSON.parse(restored.getItem(CODEFORCES_SYNC_STORAGE_KEY)), learning);
assert.deepEqual(JSON.parse(restored.getItem(COMPETITION_REWARD_STORAGE_KEY)).rewardLedger, [reward]);
assert.deepEqual(JSON.parse(restored.getItem("competition-state")), state);

const invalid = { ...backup, codeforcesLearning: { version: 1, attempts: "not-an-array" } };
const invalidTarget = makeStorage();
invalidTarget.setItem("competition-state", "keep-me");
assert.equal(restoreCompetitionBackup(invalidTarget, "competition-state", state, invalid).ok, false);
assert.equal(invalidTarget.getItem("competition-state"), "keep-me",
  "invalid optional backup data must be rejected before any writes");

const legacyTarget = makeStorage();
const existingIcpcTeam = { checks: { "1:2": true }, ready: [1] };
legacyTarget.setItem("competition-state", JSON.stringify({ ...state, icpcTeam: existingIcpcTeam }));
legacyTarget.setItem(CODEFORCES_SYNC_STORAGE_KEY, "keep-learning");
legacyTarget.setItem(COMPETITION_REWARD_STORAGE_KEY, "keep-rewards");
const legacyData = { mastery: state.mastery, problemLog: [], mocks: [] };
const legacyState = { ...legacyData, icpcTeam: { checks: {}, ready: [] } };
assert.equal(restoreCompetitionBackup(legacyTarget, "competition-state", legacyState, {
  version: 2, data: legacyData,
}).ok, true);
assert.deepEqual(JSON.parse(legacyTarget.getItem("competition-state")).icpcTeam, existingIcpcTeam,
  "legacy backup import preserves ICPC progress that the older backup cannot contain");
assert.equal(legacyTarget.getItem(CODEFORCES_SYNC_STORAGE_KEY), "keep-learning",
  "version 2 backups leave separate Codeforces learning data untouched");
assert.equal(legacyTarget.getItem(COMPETITION_REWARD_STORAGE_KEY), "keep-rewards",
  "version 2 backups leave the reward ledger untouched");

const rollbackTarget = makeStorage();
rollbackTarget.setItem("competition-state", "old-state");
rollbackTarget.setItem(CODEFORCES_SYNC_STORAGE_KEY, "old-learning");
rollbackTarget.setItem(COMPETITION_REWARD_STORAGE_KEY, "old-rewards");
rollbackTarget.failNextWriteFor(COMPETITION_REWARD_STORAGE_KEY);
const failedRestore = restoreCompetitionBackup(rollbackTarget, "competition-state", state, backup);
assert.deepEqual(failedRestore, { ok: false, error: "storage-write-failed" });
assert.equal(rollbackTarget.getItem("competition-state"), "old-state");
assert.equal(rollbackTarget.getItem(CODEFORCES_SYNC_STORAGE_KEY), "old-learning");
assert.equal(rollbackTarget.getItem(COMPETITION_REWARD_STORAGE_KEY), "old-rewards",
  "a failed multi-key restore rolls back earlier writes");

console.log("Competition backup integrity: all assertions passed.");

const resetTarget = makeStorage();
resetTarget.setItem("competition-state", "old-state");
resetTarget.setItem(CODEFORCES_SYNC_STORAGE_KEY, "active-learning");
resetTarget.setItem(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, "inactive-account-histories");
resetTarget.setItem(COMPETITION_REWARD_STORAGE_KEY, "competition-rewards");
resetTarget.setItem("limitless-probability-rewards-v1", "other-module-rewards");
assert.deepEqual(resetCompetitionData(resetTarget, "competition-state"), { ok: true });
for (const key of ["competition-state", CODEFORCES_SYNC_STORAGE_KEY,
  CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, COMPETITION_REWARD_STORAGE_KEY]) {
  assert.equal(resetTarget.getItem(key), null, "Competition reset clears " + key);
}
assert.equal(resetTarget.getItem("limitless-probability-rewards-v1"), "other-module-rewards",
  "Competition reset leaves other modules' reward ledgers untouched");

const failedResetTarget = makeStorage();
failedResetTarget.setItem("competition-state", "old-state");
failedResetTarget.setItem(CODEFORCES_SYNC_STORAGE_KEY, "active-learning");
failedResetTarget.setItem(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY, "inactive-account-histories");
failedResetTarget.setItem(COMPETITION_REWARD_STORAGE_KEY, "competition-rewards");
const remove = failedResetTarget.removeItem;
let failHistoryRemoval = true;
failedResetTarget.removeItem = (key) => {
  if (key === CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY && failHistoryRemoval) {
    failHistoryRemoval = false;
    throw new Error("simulated account-history removal failure");
  }
  remove(key);
};
assert.deepEqual(resetCompetitionData(failedResetTarget, "competition-state"),
  { ok: false, error: "storage-write-failed" });
assert.equal(failedResetTarget.getItem("competition-state"), "old-state");
assert.equal(failedResetTarget.getItem(CODEFORCES_SYNC_STORAGE_KEY), "active-learning");
assert.equal(failedResetTarget.getItem(CODEFORCES_ACCOUNT_HISTORY_STORAGE_KEY), "inactive-account-histories");
assert.equal(failedResetTarget.getItem(COMPETITION_REWARD_STORAGE_KEY), "competition-rewards");
