import test from "node:test";
import assert from "node:assert/strict";
import { parseContestRound } from "./contest-round.mjs";

test("preserves the official duration and problem order", () => {
  const round = parseContestRound({
    contest: { id: 1900, durationSeconds: 7201 },
    problems: [
      { contestId: 1900, index: "A", name: "First", rating: 800, tags: ["math"] },
      { contestId: 1900, index: "B", name: "Second" },
      { contestId: 1901, index: "A", name: "Other" }
    ]
  }, 1900);
  assert.equal(round.durationSeconds, 7201);
  assert.equal(round.durationMinutes, 121);
  assert.deepEqual(round.problems.map(problem => problem.index), ["A", "B"]);
  assert.equal(round.problems[0].topic, "math");
  assert.equal(round.problems[1].rating, null);
});
test("rejects incomplete or mismatched rounds", () => {
  assert.throws(() => parseContestRound({ contest: { id: 1, durationSeconds: 60 }, problems: [] }, 1));
  assert.throws(() => parseContestRound({ contest: { id: 2, durationSeconds: 60 }, problems: [] }, 1));
});
