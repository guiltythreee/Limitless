import assert from "node:assert/strict";
import test from "node:test";
import { lessons } from "../app/content/index.ts";

const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));

const requirements = {
  conditional: {
    body: "creates a new probability measure",
    formula: "Chain rule",
    example: "Apply the chain rule without assuming independence",
  },
  "conditional-independence": {
    body: "Conditional independence does not imply marginal independence",
    formula: "Conditional independence",
    example: "Conditionally independent sensors can be dependent overall",
  },
  "total-probability": {
    body: "direct consequence of a partition",
    formula: "Discrete partition",
    example: "Weight a mixture correctly",
  },
  bayes: {
    body: "Bayes' formula is a normalization identity",
    formula: "Posterior odds",
    example: "A rare-condition detector",
  },
};

test("Chapter 2 depth additions survive lesson assembly", () => {
  for (const [lessonId, expected] of Object.entries(requirements)) {
    const lesson = byId.get(lessonId);
    assert.ok(lesson, `missing lesson ${lessonId}`);
    assert.ok(lesson.body.some((paragraph) => paragraph.includes(expected.body)),
      `${lessonId}: original/depth body material missing`);
    assert.ok(lesson.formulas.some((formula) => formula.label === expected.formula),
      `${lessonId}: expected formula missing`);
    assert.ok(lesson.examples.some((example) => example.title === expected.example),
      `${lessonId}: worked example missing`);
    assert.ok(lesson.body.length >= 4, `${lessonId}: assembled body unexpectedly short`);
  }
});

test("Chapter 2 depth additions preserve conditional and Bayesian reasoning boundaries", () => {
  const conditional = byId.get("conditional");
  const independence = byId.get("conditional-independence");
  const total = byId.get("total-probability");
  const bayes = byId.get("bayes");

  assert.ok(conditional.body.some((p) => p.includes("not an independence assumption")));
  assert.ok(independence.body.some((p) => p.includes("under each hypothesis being compared")));
  assert.ok(total.body.some((p) => p.includes("unweighted average")));
  assert.ok(bayes.body.some((p) => p.includes("under both hypotheses")));
});
