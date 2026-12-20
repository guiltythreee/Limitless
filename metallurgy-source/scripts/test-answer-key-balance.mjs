#!/usr/bin/env node
// Regression guard against statistically significant answer-position bias in the MT203 four-option bank.

import { TOPIC_IDS } from "../app/mt203/types.ts";
import {
  assessBalance,
  GLOBAL_CHI_SQUARE_LIMIT,
  MIN_EXPECTED_PER_POSITION,
  TOPIC_CHI_SQUARE_LIMIT,
} from "./answer-key-balance-stats.mjs";

const errors = [];
const totals = { a: 0, b: 0, c: 0, d: 0 };
let checked = 0;
let maxTopicStatistic = 0;
let skippedTopics = 0;

for (const topicId of TOPIC_IDS) {
  const mod = await import(`../app/data/qbank/${topicId}.ts`);
  const topic = mod.default;
  const questions = topic.questions.filter(
    (q) =>
      Array.isArray(q.options) &&
      q.options.length === 4 &&
      q.options.map((o) => o.label).join("") === "abcd" &&
      ["a", "b", "c", "d"].includes(q.answer),
  );
  const counts = { a: 0, b: 0, c: 0, d: 0 };
  for (const q of questions) {
    counts[q.answer]++;
    totals[q.answer]++;
    checked++;
  }
  const result = assessBalance(counts, TOPIC_CHI_SQUARE_LIMIT);
  if (!result.applicable) {
    skippedTopics++;
    console.log(`  ${topicId}: n=${result.total}; topic-level chi-square not applied (expected count per position < ${MIN_EXPECTED_PER_POSITION}); included in global check.`);
    continue;
  }
  maxTopicStatistic = Math.max(maxTopicStatistic, result.statistic);
  if (!result.passed) {
    errors.push(`${topicId}: chi-square ${result.statistic.toFixed(3)} exceeds ${TOPIC_CHI_SQUARE_LIMIT.toFixed(3)} (p < 0.001 family-wise threshold; ${JSON.stringify(counts)})`);
  }
}

const global = assessBalance(totals, GLOBAL_CHI_SQUARE_LIMIT);
if (!global.applicable) {
  errors.push(`global: expected count per position ${global.expected.toFixed(2)} is below ${MIN_EXPECTED_PER_POSITION}; global test is not valid`);
} else if (!global.passed) {
  errors.push(`global: chi-square ${global.statistic.toFixed(3)} exceeds ${GLOBAL_CHI_SQUARE_LIMIT.toFixed(3)} (p < 0.01; ${JSON.stringify(totals)})`);
}

if (errors.length) {
  console.error(`Answer-key balance FAILED with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(
  `Answer-key balance: ${checked} four-option questions; A=${totals.a}, B=${totals.b}, C=${totals.c}, D=${totals.d}; global chi-square ${global.statistic.toFixed(3)} (limit ${GLOBAL_CHI_SQUARE_LIMIT.toFixed(3)}); maximum topic chi-square ${maxTopicStatistic.toFixed(3)} (limit ${TOPIC_CHI_SQUARE_LIMIT.toFixed(3)}); ${skippedTopics} topic(s) below minimum sample size. All checks passed.`,
);
