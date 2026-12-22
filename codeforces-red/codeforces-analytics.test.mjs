import assert from "node:assert/strict";
import { buildCodeforcesAnalytics } from "./codeforces-analytics.mjs";

const problems = [
  { contestId: 100, index: "A", name: "Core graph attempt", rating: 800, tags: ["graphs"], catalogueTier: "core" },
  { contestId: 101, index: "A", name: "Core graph next", rating: 800, tags: ["graphs"], catalogueTier: "core" },
  { contestId: 102, index: "A", name: "Popular graph attempt", rating: 900, tags: ["graphs", "greedy"], catalogueTier: "popular" },
  { contestId: 103, index: "A", name: "Popular graph next", rating: 1000, tags: ["graphs"], catalogueTier: "popular" },
  { contestId: 104, index: "A", name: "Recent graph attempt", rating: 1200, tags: ["graphs"], catalogueTier: "recent" },
  { contestId: 105, index: "A", name: "Recent graph next", rating: 1400, tags: ["graphs"], catalogueTier: "recent" },
  { contestId: 106, index: "A", name: "Niche graph next", rating: 2000, tags: ["graphs"], catalogueTier: "niche" },
];
const recent = [
  { id: 1, key: "100-A", verdict: "WRONG_ANSWER", created: 1000 },
  { id: 2, key: "102-A", verdict: "TIME_LIMIT_EXCEEDED", created: 2000 },
  { id: 3, key: "104-A", verdict: "OK", created: 3000 },
];
const input = {
  problems,
  submitted: ["100-A", "102-A", "104-A", "outside-A"],
  solved: ["104-A", "outside-A"],
  wrong: [["100-A", 2], ["102-A", 1]],
  recent,
  historyComplete: true,
  now: 10_000_000,
  mistakeTags: {
    "100-A": ["observation", "assist:hint"],
    "102-A": ["overflow", "assist:editorial"],
    "104-A": ["algorithm-choice", "assist:independent"],
  },
  // This field is intentionally ignored: local/remote practice results are not official history.
  practiceResults: [{ verdict: "OK", problemKey: "101-A" }],
};

const analytics = buildCodeforcesAnalytics(input);
assert.deepEqual(analytics.overall, {
  attemptedProblems: 4,
  solvedProblems: 2,
  problemSolveRate: 0.5,
  failedSubmissions: 3,
}, "overall counts use distinct official problem keys and the documented problem-level denominator");
assert.deepEqual(analytics.catalogueCoverage, {
  attemptedProblems: 3,
  solvedProblems: 1,
  denominator: "Distinct problems in the current curated catalogue with at least one official submission.",
});
assert.deepEqual(analytics.ratingBuckets.map(({ label, attempted, solved }) => ({ label, attempted, solved })), [
  { label: "800–899", attempted: 1, solved: 0 },
  { label: "900–999", attempted: 1, solved: 0 },
  { label: "1200–1399", attempted: 1, solved: 1 },
], "rating brackets preserve the catalogue's existing 100/200-point band rules");
assert.deepEqual(analytics.topicBuckets.map(({ tag, attempted, solved }) => ({ tag, attempted, solved })), [
  { tag: "graphs", attempted: 3, solved: 1 },
  { tag: "greedy", attempted: 1, solved: 0 },
], "topic denominators are distinct attempted catalogue problems per tag");
assert.deepEqual(analytics.retryProblems.map(({ key, count }) => ({ key, count })), [
  { key: "100-A", count: 2 },
  { key: "102-A", count: 1 },
], "retry history counts non-accepted official verdicts, not local test runs");
assert.deepEqual(analytics.verdictDistribution.map(({ verdict, count }) => ({ verdict, count })), [
  { verdict: "OK", count: 1 },
  { verdict: "TIME_LIMIT_EXCEEDED", count: 1 },
  { verdict: "WRONG_ANSWER", count: 1 },
]);
assert.deepEqual(analytics.mistakeCounts.map(({ category, count }) => ({ category, count })), [
  { category: "algorithm-choice", count: 1 },
  { category: "overflow", count: 1 },
  { category: "observation", count: 1 },
], "mistake tags count once per problem");
assert.deepEqual(analytics.assistanceCounts.map(({ assistance, count }) => ({ assistance, count })), [
  { assistance: "assist:editorial", count: 1 },
  { assistance: "assist:independent", count: 1 },
  { assistance: "assist:hint", count: 1 },
], "assistance attribution counts only explicit self-reported selections");
assert.equal(analytics.recordedAssistanceCount, 3);
assert.equal(analytics.solveTime.available, false);
assert.match(analytics.solveTime.reason, /do not record when a learner started solving/);
assert.deepEqual(analytics.recommendations.map((row) => row.key), [
  "101-A", "103-A", "105-A",
], "recommendations preserve the existing Core → Popular → Recent → Niche catalogue order");
assert.equal(analytics.recommendations[0].problem.catalogueTier, "core");
assert.equal(analytics.recommendations[1].problem.catalogueTier, "popular");
assert.equal(analytics.recommendations[2].problem.catalogueTier, "recent");
assert.equal(analytics.developingConcepts[0].label, "graphs");
assert.equal(analytics.developingConcepts[0].failedDistinctQuestions, 2,
  "a developing topic requires failures on at least two distinct problems");

const incomplete = buildCodeforcesAnalytics({ ...input, historyComplete: false });
assert.equal(incomplete.overall.problemSolveRate, null, "partial snapshots never display an acceptance rate");
assert.deepEqual(incomplete.ratingBuckets, [], "partial snapshots do not produce rating breakdowns");
assert.deepEqual(incomplete.topicBuckets, [], "partial snapshots do not produce topic breakdowns");
assert.deepEqual(incomplete.recommendations, [], "incomplete official history cannot label problems unattempted");

const oneFailure = buildCodeforcesAnalytics({
  ...input,
  recent: [
    { id: 11, key: "100-A", verdict: "WRONG_ANSWER", created: 1000 },
    { id: 12, key: "102-A", verdict: "OK", created: 2000 },
    { id: 13, key: "104-A", verdict: "OK", created: 3000 },
  ],
});
assert.equal(oneFailure.developingConcepts.length, 0,
  "one failed problem does not create a weakness diagnosis or topic recommendation");
assert.equal(oneFailure.recommendations.length, 0);

const repeatedSameProblem = buildCodeforcesAnalytics({
  ...input,
  recent: [
    { id: 21, key: "100-A", verdict: "WRONG_ANSWER", created: 1000 },
    { id: 22, key: "100-A", verdict: "WRONG_ANSWER", created: 2000 },
    { id: 23, key: "104-A", verdict: "OK", created: 3000 },
    { id: 24, key: "102-A", verdict: "OK", created: 4000 },
  ],
});
assert.equal(repeatedSameProblem.developingConcepts.length, 0,
  "repeated failures on one problem do not substitute for failures across distinct problems");

const noDetails = buildCodeforcesAnalytics({ ...input, recent: null });
assert.equal(noDetails.recentSubmissionCount, null);
assert.equal(noDetails.recommendations.length, 0);
assert.match(noDetails.recommendationNote, /Detailed recent submissions are unavailable/);

process.stdout.write("PASS Codeforces verdict-aware analytics contracts\n");
