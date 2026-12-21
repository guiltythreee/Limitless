import assert from "node:assert/strict";
import test from "node:test";
import { createOfflineQuestionSetHtml } from "./offline-export.ts";

const question = {
  key: "statements-connectives:0",
  lessonId: "statements-connectives",
  rank: 9,
  difficulty: "easy",
  lessonTitle: "Statements, Connectives & Truth Tables",
  item: {
    question: "Which sentence is a statement?",
    options: ["Please sit down.", "9 is a square number."],
    answer: 1,
    explanation: "The second sentence has a definite truth value.",
  },
};

test("creates a self-contained offline HTML question set with answer feedback", () => {
  const html = createOfflineQuestionSetHtml([question], "Sequence 09", "2026-12-22T00:00:00.000Z");
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /application\/json/);
  assert.match(html, /Check answer/);
  assert.match(html, /Partially correct/);
  assert.match(html, /The second sentence has a definite truth value/);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  assert.doesNotMatch(html, /<link[^>]+href=/i);
  assert.doesNotMatch(html, /localStorage|lr-progress-v1|supabase/i);
  const payload = html.match(/<script type="application\/json" id="offline-question-data">([\s\S]*?)<\/script>/);
  assert.ok(payload);
  const parsed = JSON.parse(payload[1]);
  assert.equal(parsed.title, "Sequence 09");
  assert.equal(parsed.questions[0].key, question.key);
  assert.equal(parsed.questions[0].item.answer, 1);
});

test("escapes script-closing content before embedding question data", () => {
  const hostile = {
    ...question,
    item: { ...question.item, question: "</script><script>window.compromised=true</script>" },
  };
  const html = createOfflineQuestionSetHtml([hostile], "Safe title");
  assert.doesNotMatch(html, /<\/script><script>window\.compromised/);
  const payload = html.match(/<script type="application\/json" id="offline-question-data">([\s\S]*?)<\/script>/);
  assert.ok(payload);
  const parsed = JSON.parse(payload[1]);
  assert.equal(parsed.questions[0].item.question, "</script><script>window.compromised=true</script>");
});

test("preserves multi-select and numeric grading metadata", () => {
  const multi = {
    ...question,
    key: "grid-matching:2",
    item: {
      question: "Select both valid deductions.",
      options: ["A", "B", "C"],
      answer: 0,
      answers: [0, 2],
      explanation: "Both A and C follow.",
    },
  };
  const numeric = {
    ...question,
    key: "fermi-estimation:1",
    item: {
      question: "Enter the estimate.",
      options: [],
      answer: 0,
      numericAnswer: { value: 42, tolerance: 0.5, unit: "people" },
      explanation: "The estimate is approximately 42 people.",
    },
  };
  const html = createOfflineQuestionSetHtml([multi, numeric], "Mixed practice");
  const payload = html.match(/<script type="application\/json" id="offline-question-data">([\s\S]*?)<\/script>/);
  assert.ok(payload);
  const parsed = JSON.parse(payload[1]);
  assert.deepEqual(parsed.questions[0].item.answers, [0, 2]);
  assert.deepEqual(parsed.questions[1].item.numericAnswer, { value: 42, tolerance: 0.5, unit: "people" });
});

test("rejects an empty practice set", () => {
  assert.throws(() => createOfflineQuestionSetHtml([], "Empty"), /no questions/i);
});
