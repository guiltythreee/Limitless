import test from "node:test";
import assert from "node:assert/strict";
import { parseProblemId, parseProblemIds, problemId } from "./workspace-ids.mjs";

test("accept common problem ID forms and normalize case", () => {
  for (const value of ["1900A", "1900/A", "1900-a", " 1900 a "])
    assert.deepEqual(parseProblemId(value), { contestId: 1900, index: "A" });
  assert.equal(problemId(parseProblemId("1791b2")), "1791B2");
});
test("reject malformed IDs and incomplete input", () => {
  for (const value of ["", "A", "1900", "0A", "1900/../../A", "1900/A B"])
    assert.equal(parseProblemId(value), null);
});
test("batch input is bounded and deduplicated", () => {
  assert.deepEqual(parseProblemIds("1900A, 1900/a; 1791B"), [
    { contestId: 1900, index: "A" }, { contestId: 1791, index: "B" }
  ]);
  assert.equal(parseProblemIds("1900A invalid"), null);
  assert.equal(parseProblemIds("1A 2B 3C", 2), null);
  assert.equal(parseProblemIds(""), null);
});
