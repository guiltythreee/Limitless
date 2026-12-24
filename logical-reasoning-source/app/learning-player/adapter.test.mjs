import assert from "node:assert/strict";
import { createReasoningPlayerAdapter } from "./adapter-core.ts";
import { reasoningPlayerAdapter } from "./adapter.ts";
import { allQuestions, correctSet, displayQuestionByKey, isMulti, toDisplayOptionIndices, toSourceOptionIndices } from "../lib/questions.ts";

const question = {
  key: "lesson-a:0",
  item: { options: ["A", "B", "C", "D"] },
};
const calls = [];
const adapter = createReasoningPlayerAdapter((q, picked) => {
  calls.push({ q, picked });
  if (picked.length === 1 && picked[0] === 1) return { score: 1, status: "correct" };
  if (picked.length === 1 && picked[0] === 0) return { score: 0.5, status: "partial" };
  return { score: 0, status: "incorrect" };
});

assert.equal(adapter.questionId(question), "lesson-a:0");
assert.equal(adapter.canRetry(question), true);
assert.deepEqual(adapter.grade(question, { kind: "single-choice", optionId: "1" }),
  { correct: true, score: 1, status: "correct" });
assert.deepEqual(calls.at(-1).picked, [1]);
assert.deepEqual(adapter.grade(question, { kind: "multi-choice", optionIds: ["0"] }),
  { correct: false, score: 0.5, status: "partial" });
assert.deepEqual(calls.at(-1).picked, [0]);
assert.deepEqual(adapter.grade(question, { kind: "multi-choice", optionIds: ["0", "2"] }),
  { correct: false, score: 0, status: "incorrect" });
assert.deepEqual(calls.at(-1).picked, [0, 2]);
assert.throws(() => adapter.grade(question, { kind: "single-choice", optionId: "8" }), RangeError);

// End-to-end adapter proof: this instance is bound to app/lib/questions.ts grade().
const realSingle = {
  key: "fixture-single",
  item: { question: "single", options: ["A", "B", "C"], answer: 1, explanation: "" },
};
assert.deepEqual(reasoningPlayerAdapter.grade(realSingle, {
  kind: "single-choice", optionId: "1",
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(reasoningPlayerAdapter.grade(realSingle, {
  kind: "single-choice", optionId: "0",
}), { correct: false, score: 0, status: "incorrect" });

const realMulti = {
  key: "fixture-multi",
  item: {
    question: "multi", options: ["A", "B", "C", "D"], answer: 1,
    answers: [1, 2], explanation: "",
  },
};
assert.equal(reasoningPlayerAdapter.canRetry(realMulti), true);
assert.deepEqual(reasoningPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1"],
}), { correct: false, score: 0.5, status: "partial" });
assert.deepEqual(reasoningPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1", "2"],
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(reasoningPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1", "2", "0"],
}), { correct: false, score: 0.5, status: "partial" });

const realNumeric = {
  key: "fixture-numeric",
  item: { question: "numeric", options: [], numericAnswer: { value: 0.5, tolerance: 0.001 }, answer: 0, explanation: "" },
};
assert.deepEqual(reasoningPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: 0.5005,
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(reasoningPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: 0.52,
}), { correct: false, score: 0, status: "incorrect" });
assert.throws(() => reasoningPlayerAdapter.grade(realNumeric, {
  kind: "single-choice", optionId: "0",
}), RangeError);
assert.throws(() => reasoningPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: Number.NaN,
}), TypeError);




// The source bank's correct answers were position-skewed. Learner-visible order is
// deterministic per question, balanced across the archive, and stable for saved progress.
const displayedCounts = [0, 0, 0, 0];
let singleChoiceCount = 0;
for (const sourceQuestion of allQuestions) {
  const displayedQuestion = displayQuestionByKey[sourceQuestion.key];
  assert.ok(displayedQuestion, `missing display question ${sourceQuestion.key}`);
  assert.deepEqual([...displayedQuestion.item.options].sort(), [...sourceQuestion.item.options].sort(),
    `option content must be preserved for ${sourceQuestion.key}`);
  const sourceCorrect = correctSet(sourceQuestion.item).map((index) => sourceQuestion.item.options[index]).sort();
  const displayedCorrect = correctSet(displayedQuestion.item).map((index) => displayedQuestion.item.options[index]).sort();
  assert.deepEqual(displayedCorrect, sourceCorrect, `correct option mapping must be preserved for ${sourceQuestion.key}`);
  assert.deepEqual(toDisplayOptionIndices(displayedQuestion, toSourceOptionIndices(displayedQuestion, [0])), [0],
    `saved option indexes must round-trip for ${sourceQuestion.key}`);
  if (!sourceQuestion.item.numericAnswer && !isMulti(sourceQuestion.item)) {
    displayedCounts[displayedQuestion.item.answer]++;
    singleChoiceCount++;
  }
}
assert.equal(singleChoiceCount, 180, "the published Logical Reasoning bank currently contains 180 single-choice questions");
assert.deepEqual(displayedCounts, [45, 45, 45, 45],
  "learner-visible correct answers must be balanced equally across A, B, C and D");
console.log("Logical Reasoning player adapter and balanced option-order checks passed.");
