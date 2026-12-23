import assert from "node:assert/strict";
import { createProbabilityPlayerAdapter } from "./adapter-core.ts";
import { probabilityPlayerAdapter } from "./adapter.ts";
import { finalQuizBank } from "../content/probability-final-bank.ts";
import { probabilityPackBank } from "../content/probability-pack-bank.ts";

const question = {
  key: "lesson-a:0",
  item: { options: ["A", "B", "C", "D"] },
};
const calls = [];
const adapter = createProbabilityPlayerAdapter((q, picked) => {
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
assert.deepEqual(probabilityPlayerAdapter.grade(realSingle, {
  kind: "single-choice", optionId: "1",
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(probabilityPlayerAdapter.grade(realSingle, {
  kind: "single-choice", optionId: "0",
}), { correct: false, score: 0, status: "incorrect" });

const realMulti = {
  key: "fixture-multi",
  item: {
    question: "multi", options: ["A", "B", "C", "D"], answer: 1,
    answers: [1, 2], explanation: "",
  },
};
assert.equal(probabilityPlayerAdapter.canRetry(realMulti), true);
assert.deepEqual(probabilityPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1"],
}), { correct: false, score: 0.5, status: "partial" });
assert.deepEqual(probabilityPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1", "2"],
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(probabilityPlayerAdapter.grade(realMulti, {
  kind: "multi-choice", optionIds: ["1", "2", "0"],
}), { correct: false, score: 0.5, status: "partial" });

const realNumeric = {
  key: "fixture-numeric",
  item: { question: "numeric", options: [], numericAnswer: { value: 0.5, tolerance: 0.001 }, answer: 0, explanation: "" },
};
assert.deepEqual(probabilityPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: 0.5005,
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(probabilityPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: 0.52,
}), { correct: false, score: 0, status: "incorrect" });
assert.throws(() => probabilityPlayerAdapter.grade(realNumeric, {
  kind: "single-choice", optionId: "0",
}), RangeError);
assert.throws(() => probabilityPlayerAdapter.grade(realNumeric, {
  kind: "numeric", value: Number.NaN,
}), TypeError);


const conditionalChildren = probabilityPackBank.conditional.find((item) => item.source === "conditional-b06");
assert.ok(conditionalChildren?.numericAnswer, "the active three-child conditional question must be numeric");
assert.equal(conditionalChildren.numericAnswer.tolerance, 0.00005,
  "the active supplemental bank must use half a unit in the fourth decimal place");
const conditionalQuestion = { key: "conditional-b06", item: conditionalChildren };
assert.deepEqual(probabilityPlayerAdapter.grade(conditionalQuestion, {
  kind: "numeric", value: 0.5714,
}), { correct: true, score: 1, status: "correct" });
assert.deepEqual(probabilityPlayerAdapter.grade(conditionalQuestion, {
  kind: "numeric", value: 0.5710,
}), { correct: false, score: 0, status: "incorrect" });
const finalConditional = finalQuizBank.conditional.find((item) => item.source === "conditional-b06");
assert.equal(finalConditional.numericAnswer.tolerance, 0.00005,
  "the final bank copy must retain the same precision-aligned tolerance");

console.log("Probability player adapter: numeric rounding regression passed");

