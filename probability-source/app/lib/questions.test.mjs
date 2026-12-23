import test from "node:test";
import assert from "node:assert/strict";
import { allQuestions, grade } from "./questions.ts";

const fourDecimalQuestion = {
  question: "Give your answer to 4 decimal places.",
  options: [],
  answer: 0,
  numericAnswer: { value: 0.571429, tolerance: 0.0005 },
  explanation: "Exact probability is 4/7.",
};

test("numeric grading accepts the correctly rounded four-decimal answer", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5714]), { score: 1, status: "correct" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.57136]), { score: 1, status: "correct" });
});

test("numeric grading rejects answers outside the requested rounding interval", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.5710]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.5715]), { score: 0, status: "incorrect" });
});

test("numeric grading rejects ambiguous decimal rounding midpoints", () => {
  assert.deepEqual(grade(fourDecimalQuestion, [0.57135]), { score: 0, status: "incorrect" });
  assert.deepEqual(grade(fourDecimalQuestion, [0.57145]), { score: 0, status: "incorrect" });
});

test("numeric questions without requested decimal precision retain their configured tolerance", () => {
  const question = { ...fourDecimalQuestion, question: "Give your answer.", numericAnswer: { value: 10, tolerance: 0.1 } };
  assert.deepEqual(grade(question, [10.05]), { score: 1, status: "correct" });
});

test("the seven numeric items without explicit precision retain their exact independently checked answers", () => {
  const expected = [
    ["divisible by none of 2, 3, 5", 26],
    ["divisible by 3, 5 or 7", 543],
    ["no bin is empty", 150],
    ["coprime to 60", 16],
    ["expected number of further boxes", 9],
    ["D_6", 265],
    ["exactly 3 fixed points", 315],
  ];
  for (const [fragment, answer] of expected) {
    const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.numericAnswer && candidate.question.includes(fragment));
    assert.ok(item, `missing numeric question: ${fragment}`);
    assert.equal(item.numericAnswer.value, answer, fragment);
    assert.deepEqual(grade(item, [answer]), { score: 1, status: "correct" }, fragment);
  }
});

test("the birthday conditional item accepts its four-decimal rounded answer", () => {
  const item = allQuestions.map(({ item }) => item).find((candidate) => candidate.question.includes("3 children") && candidate.numericAnswer);
  assert.ok(item);
  assert.equal(item.numericAnswer.value, 0.571429);
  assert.deepEqual(grade(item, [0.5714]), { score: 1, status: "correct" });
});
test("every bank question that requests decimal places accepts its rounded target", () => {
  const numeric = allQuestions.map(({ item }) => item).filter((item) => item.numericAnswer);
  const explicit = numeric.filter((item) => /\bto\s+\d+\s+decimal\s+places?\b/i.test(item.question));
  assert.equal(numeric.length, 41, "reviewed numeric bank count changed; re-audit the bank before updating this expectation");
  assert.equal(explicit.length, 34, "explicit-precision numeric question count changed; re-audit the bank before updating this expectation");
  for (const item of explicit) {
    const match = item.question.match(/\bto\s+(\d+)\s+decimal\s+places?\b/i);
    const places = Math.min(15, Number(match[1]));
    const target = Number(item.numericAnswer.value.toFixed(places));
    assert.deepEqual(grade(item, [target]), { score: 1, status: "correct" }, item.question);
    const outside = target + 0.6 * 10 ** -places;
    assert.deepEqual(grade(item, [outside]), { score: 0, status: "incorrect" }, item.question);
  }
});
