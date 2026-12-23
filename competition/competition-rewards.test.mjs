import assert from "node:assert/strict";
import { createLedgerAdapter } from "../shared/ledger-adapter.mjs";
import { readGlobalRewardSummary } from "../shared/rewards.mjs";
import {
  COMPETITION_REWARD_MODULE_ID,
  COMPETITION_REWARD_STORAGE_KEY,
  codeforcesDifficulty,
  createCompetitionRewardAdapter,
} from "./competition-rewards.mjs";

const values = new Map();
const storage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, value); },
};
const adapter = createCompetitionRewardAdapter(storage, { now: () => 1_800_000_000_000 });
const accepted = {
  id: 7001,
  contestId: 2100,
  creationTimeSeconds: 1_800_000_000,
  verdict: "OK",
  problem: { contestId: 2100, index: "B", rating: 1400 },
};
assert.equal(codeforcesDifficulty(900), "foundational");
assert.equal(codeforcesDifficulty(1500), "intermediate");
assert.equal(codeforcesDifficulty(2200), "advanced");
assert.equal(codeforcesDifficulty(undefined), "foundational");

assert.equal(adapter.awardCodeforcesSubmission({ ...accepted, verdict: "WRONG_ANSWER" }, "handle"), null,
  "failed submissions never award EXP");
const first = adapter.awardCodeforcesSubmission(accepted, "ExampleHandle");
assert.ok(first);
assert.equal(first.created, true, "a new ledger record is identified as newly created");
assert.equal(first.moduleId, COMPETITION_REWARD_MODULE_ID);
assert.equal(first.itemId, "codeforces-problem:2100-B");
assert.equal(first.activityClass, "rated-problem");
assert.equal(first.difficulty, "intermediate");
assert.equal(first.completionEvidence, "verified-codeforces-accepted-submission");
assert.equal(first.baseExp, 28, "rating 1400 -> round(10 * 2^1.5)");
assert.equal(first.totalExp, 28, "no quality bonus and no second difficulty multiplier");
const repeated = adapter.awardCodeforcesSubmission(accepted, "examplehandle");
assert.equal(repeated.eventId, first.eventId,
  "the same account/submission pair is idempotent");
assert.equal(repeated.created, false, "an existing ledger record is not reported as a new award");
assert.equal(adapter.getRecords().length, 1);

const sameDay = [7002, 7003, 7004].map((id) => ({
  ...accepted, id, problem: { ...accepted.problem, rating: 800 },
}));
const repeats = sameDay.map((submission) => adapter.awardCodeforcesSubmission(submission, "examplehandle"));
assert.equal(repeats[0].eligible, true);
assert.equal(repeats[1].eligible, true);
assert.equal(repeats[2].eligible, false, "the existing LSR-1 daily repeat cap applies to repeated item completions");
assert.equal(repeats[2].totalExp, 0);

const otherAccount = adapter.awardCodeforcesSubmission({
  ...accepted,
  id: 7001,
  creationTimeSeconds: accepted.creationTimeSeconds + 86400,
  problem: { ...accepted.problem, index: "C" },
}, "differenthandle");
assert.ok(otherAccount);
assert.notEqual(otherAccount.eventId, first.eventId, "event identity is scoped to the linked Codeforces account");

const summary = readGlobalRewardSummary(storage);
assert.equal(summary.byModule.find((item) => item.moduleId === COMPETITION_REWARD_MODULE_ID).awards, 4);
assert.equal(summary.sources.find((item) => item.moduleId === COMPETITION_REWARD_MODULE_ID).exp, 76);
assert.equal(values.has(COMPETITION_REWARD_STORAGE_KEY), true);
console.log("Competition LSR-1 rewards: all assertions passed.");


// The dictionary archive keeps the logical ledger complete while bounding the
// expanded payload to the newest twenty records.
for (let index = 0; index < 30; index += 1) {
  const record = adapter.awardCodeforcesSubmission({
    ...accepted,
    id: 8100 + index,
    contestId: 3100 + index,
    creationTimeSeconds: accepted.creationTimeSeconds + (index + 1) * 86400,
    problem: { ...accepted.problem, index: "A", rating: 800 },
  }, "examplehandle");
  assert.equal(record?.created, true);
}
const compactPayload = JSON.parse(values.get(COMPETITION_REWARD_STORAGE_KEY));
assert.equal(compactPayload.rewardLedger.length, 20);
assert.equal(compactPayload.rewardLedgerArchive.version, 1);
assert.equal(compactPayload.rewardLedgerArchive.records.length, 15);
assert.equal(adapter.getRecords().length, 35,
  "the adapter exposes all lifetime ledger evidence, including the zero-award daily-cap event");
assert.equal(adapter.awardCodeforcesSubmission(accepted, "ExampleHandle").created, false,
  "an archived submission remains idempotent");
const compactSummary = readGlobalRewardSummary(storage);
assert.equal(compactSummary.sources.find((item) => item.moduleId === COMPETITION_REWARD_MODULE_ID).awards, 34,
  "global award totals count only awarded records, not zero-award idempotency evidence");

const invalidArchiveBefore = JSON.stringify({
  rewardLedger: compactPayload.rewardLedger,
  rewardLedgerArchive: { version: 1, strings: [], records: [[999]] },
});
values.set(COMPETITION_REWARD_STORAGE_KEY, invalidArchiveBefore);
assert.equal(adapter.awardCodeforcesSubmission({
  ...accepted, id: 99999,
}, "examplehandle"), null, "a corrupt reward archive must fail closed");
assert.equal(values.get(COMPETITION_REWARD_STORAGE_KEY), invalidArchiveBefore,
  "a corrupt archive must never be overwritten by a partial ledger");


// A malformed or duplicate recent record must block new awards. Otherwise a
// later compaction could silently rewrite the ledger without the bad record.
const damagedValues = new Map([[COMPETITION_REWARD_STORAGE_KEY, JSON.stringify({
  ...compactPayload,
  rewardLedger: compactPayload.rewardLedger.map((record, index) =>
    index === 0 ? { ...record, eventId: "" } : record),
})]]);
const damagedStorage = {
  getItem(key) { return damagedValues.has(key) ? damagedValues.get(key) : null; },
  setItem(key, value) { damagedValues.set(key, value); },
};
const damagedAdapter = createCompetitionRewardAdapter(damagedStorage);
const damagedBefore = damagedValues.get(COMPETITION_REWARD_STORAGE_KEY);
assert.equal(damagedAdapter.awardCodeforcesSubmission({
  ...accepted, id: 99999, contestId: 99999,
}, "examplehandle"), null, "malformed recent ledger records block new awards");
assert.equal(damagedValues.get(COMPETITION_REWARD_STORAGE_KEY), damagedBefore,
  "a rejected award leaves the damaged source bytes untouched");

// Other disciplines keep their existing expanded ledger format unless they
// explicitly opt into compaction; the CP adapter owns this migration.
const otherValues = new Map();
const otherLedger = createLedgerAdapter({
  getItem(key) { return otherValues.has(key) ? otherValues.get(key) : null; },
  setItem(key, value) { otherValues.set(key, value); },
}, { moduleId: "other-discipline", storageKey: "other-rewards" });
assert.equal(otherLedger.award({
  eventId: "other:event:1", moduleId: "other-discipline", itemId: "item:1",
  ts: accepted.creationTimeSeconds * 1000, activityClass: "focused-practice",
  difficulty: "foundational", completionEvidence: "verified-completion",
  completed: true, quality: 0,
})?.created, true);
assert.equal(JSON.parse(otherValues.get("other-rewards")).rewardLedgerArchive, undefined,
  "shared ledger consumers do not silently change storage format");

