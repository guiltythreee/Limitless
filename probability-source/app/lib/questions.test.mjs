import test from "node:test";
import assert from "node:assert/strict";
import { grade } from "./questions.ts";

const fourDecimalQuestion = {
  question: "Give your answer to 4 decimal places.",
  options: [],
  answer: 0,
  numericAnswer: { value: 0.571429, tolerance: 0.0005 },
  explanation: "Exact probability is 4/7.",
};

test("numeric grading accepts the correctly rounded four-decimal answer", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5714]), { score: 1, status: "correct" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.57135]), { score: 1, status: "correct" });
});

test("numeric grading rejects answers outside the requested rounding interval", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5710]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.5715]), { score: 0, status: "incorrect" });
});

test("numeric questions without requested decimal precision retain their configured tolerance", () => {
  const question = { ...fourDecimalQuestion, question: "Give your answer.", numericAnswer: { value: 10, tolerance: 0.1 } };
  assert.deepEqual(grade(question, [10.05]), { score: 1, status: "correct" });
});
