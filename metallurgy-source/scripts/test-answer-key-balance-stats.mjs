import test from "node:test";
import assert from "node:assert/strict";
import { assessBalance, chiSquareUniform, GLOBAL_CHI_SQUARE_LIMIT, TOPIC_CHI_SQUARE_LIMIT } from "./answer-key-balance-stats.mjs";

test("uniform answer positions have zero chi-square", () => {
  assert.equal(chiSquareUniform({ a: 9, b: 9, c: 9, d: 9 }), 0);
});

test("observed MT203 topic variation is accepted as ordinary finite-sample variation", () => {
  for (const counts of [
    { a: 10, b: 10, c: 7, d: 9 },
    { a: 7, b: 6, c: 6, d: 5 },
    { a: 9, b: 8, c: 7, d: 8 },
    { a: 8, b: 8, c: 7, d: 9 },
  ]) {
    assert.equal(assessBalance(counts, TOPIC_CHI_SQUARE_LIMIT).passed, true);
  }
  assert.equal(assessBalance({ a: 90, b: 87, c: 81, d: 86 }, GLOBAL_CHI_SQUARE_LIMIT).passed, true);
});

test("severe positional concentration fails the topic and global thresholds", () => {
  const biased = { a: 30, b: 2, c: 2, d: 2 };
  assert.equal(assessBalance(biased, TOPIC_CHI_SQUARE_LIMIT).passed, false);
  assert.equal(assessBalance(biased, GLOBAL_CHI_SQUARE_LIMIT).passed, false);
});

test("small samples are marked inapplicable rather than given a misleading asymptotic pass", () => {
  const result = assessBalance({ a: 4, b: 3, c: 2, d: 1 }, TOPIC_CHI_SQUARE_LIMIT);
  assert.equal(result.applicable, false);
  assert.equal(result.passed, false);
});

test("invalid counts are rejected", () => {
  assert.throws(() => chiSquareUniform({ a: 1, b: -1, c: 0, d: 0 }), TypeError);
});
