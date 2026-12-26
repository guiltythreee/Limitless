import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const html = read("../codeforces-red/index.html");
const catalogue = read("../codeforces-red/codeforces-problems.js");
const analytics = read("../codeforces-red/codeforces-analytics.mjs");
const analyticsUi = read("../codeforces-red/codeforces-analytics-ui.js");
const serviceWorker = read("../codeforces-red/codeforces-offline-sw.js");
const productionVerifier = read("./verify-static-assets-production.mjs");

assert.match(html, /id="cf-learning-analytics"/, "the catalogue exposes a dedicated learning analytics panel");
assert.match(html, /id="cf-learning-analytics-content"/, "the analytics panel has a stable content target");
assert.doesNotMatch(html.match(/<details id="cf-learning-analytics"[^>]*>/)?.[0] || "", /\sopen(?:\s|>)/,
  "analytics remains collapsed by default to protect first-use focus");
assert.ok(html.indexOf('src="./codeforces-problems.js"') < html.indexOf('src="./codeforces-analytics-ui.js"'),
  "the read-only analytics controller loads after the catalogue state API");
assert.match(catalogue, /getAnalyticsSnapshot\(\)/, "analytics reads a cloned catalogue-state snapshot");
assert.match(catalogue, /limitless:codeforces-analytics-source-updated/, "sync and classification changes notify the open analytics panel");
assert.match(catalogue, /algorithm-choice/);
assert.match(catalogue, /boundary-condition/);
assert.match(catalogue, /statement-misunderstanding/);
assert.match(catalogue, /data-assistance-key/, "assistance attribution is an explicit optional per-problem selection");
assert.match(catalogue, /aria-label="Assistance attribution for /, "assistance attribution has a problem-specific accessible label");
assert.match(catalogue, /ASSISTANCE_TYPES/, "mistake and assistance labels share the existing per-problem mistake-tag record");
assert.match(analytics, /analyzeCompetitionLearning/, "topic evidence reuses shared Studies intelligence");
assert.match(analytics, /failedDistinctQuestions/);
assert.match(analytics, /item\.distinctQuestions >= 5/, "weakness labels require five distinct attempted problems");
assert.match(analytics, /historyComplete && attemptedCount > 0/, "acceptance rate is withheld when the official history is incomplete");
assert.match(analytics, /ratingBracketStart/, "rating breakdown reuses the catalogue's rating-band rules");
assert.match(analytics, /problems\.filter\(\(problem\) => !submitted\.has/, "recommendations use only officially unattempted catalogue problems");
assert.match(analytics, /failedQuestionsByConcept\.get\(item\.label\.toLowerCase\(\)\)\?\.size \|\| 0\) >= 2/,
  "one failed problem cannot trigger a weak-topic recommendation");
assert.match(analytics, /available: false/, "solve time is explicitly unavailable when no start timestamp exists");
assert.doesNotMatch(analytics, /timeConsumedMillis/, "Codeforces execution runtime is not misreported as solve duration");
assert.doesNotMatch(analytics, /localStorage|indexedDB/, "analytics creates no second data store");
assert.match(analyticsUi, /Local and remote practice-test results are not included/);
assert.match(analyticsUi, /!panel\.open\) return/, "analytics stays lazy until the learner opens the panel");
assert.match(analyticsUi, /Core → Popular → Recent → Niche/);
assert.match(analyticsUi, /Unrecorded assistance is unknown, not independent/);
assert.match(analyticsUi, /Solve duration is not reported/);
assert.match(serviceWorker, /limitless-codeforces-shell-v16/);
for (const asset of [
  "codeforces-analytics-ui.js",
  "codeforces-analytics.mjs",
  "/competition/learning-intelligence.mjs",
  "/shared/studies/intelligence.mjs",
]) {
  assert.ok(serviceWorker.includes(asset), "offline shell includes " + asset);
  assert.ok(productionVerifier.includes(asset), "production verifier checks " + asset);
}

process.stdout.write("PASS Codeforces learning analytics UI and data-source contracts\n");


