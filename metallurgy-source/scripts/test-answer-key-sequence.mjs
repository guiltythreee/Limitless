#!/usr/bin/env node
// Detect only sustained answer-position runs that are unlikely under a uniform
// four-position null model. Aggregate positional bias is checked separately by
// test-answer-key-balance.mjs; short-window quotas and duplicate windows are not
// independent evidence of bias and create frequent false positives.
// The MT203 topic modules own question content; this script is only the
// answer-position sequence validation boundary.
import assert from "node:assert/strict";
import { TOPIC_IDS } from "../app/mt203/types.ts";
import { TOTAL_QUESTIONS } from "../app/data/qbank/meta.ts";

const errors = [];
const MAX_RUN = 8;
let checked = 0;

function findExcessiveRuns(sequence, maxRun = MAX_RUN) {
  const issues = [];
  let run = 0;
  let previous = "";
  for (let i = 0; i < sequence.length; i++) {
    run = sequence[i] === previous ? run + 1 : 1;
    previous = sequence[i];
    if (run === maxRun + 1) {
      issues.push({ index: i, answer: sequence[i], length: run });
    }
  }
  return issues;
}

// Guard the statistical boundary itself: eight identical positions are
// tolerated; nine are flagged. Repeated four-answer windows are not evidence
// of bias by themselves and must remain valid.
assert.equal(findExcessiveRuns("a".repeat(8)).length, 0);
assert.deepEqual(findExcessiveRuns("a".repeat(9)), [
  { index: 8, answer: "a", length: 9 },
]);
assert.equal(findExcessiveRuns("abcdabcd").length, 0);

for (const topicId of TOPIC_IDS) {
  const mod = await import(`../app/data/qbank/${topicId}.ts`);
  const questions = mod.default.questions.filter(
    (q) =>
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.map((o) => o.label).join("") === "abcd" &&
      ["a", "b", "c", "d"].includes(q.answer),
  );
  checked += questions.length;
  const sequence = questions.map((q) => q.answer);
  for (const issue of findExcessiveRuns(sequence)) {
    errors.push(
      `${topicId} ${questions[issue.index].id}: answer ${issue.answer.toUpperCase()} continues a run of ${issue.length}`,
    );
  }
}

if (checked !== TOTAL_QUESTIONS) errors.push(`Expected ${TOTAL_QUESTIONS} four-option questions, found ${checked}`);
if (errors.length) {
  console.error(`Answer-sequence regression FAILED with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(
  `Answer-sequence regression: ${checked} questions passed; sustained-run limit ${MAX_RUN}; calibrated run and repeated-window fixtures passed.`,
);
