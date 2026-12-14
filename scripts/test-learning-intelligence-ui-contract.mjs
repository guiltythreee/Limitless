import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const cpHtml = read("../competition/index.html");
const cpJs = read("../competition/competition.js");
const cpLearning = read("../competition/learning-intelligence.mjs");
const cpPractice = read("../competition/practice-recommendations.mjs");
const homeHtml = read("../index.html");
const homeModule = read("../home-learning-intelligence.mjs");
const homeCss = read("../home-dashboard.css");
const mathHtml = read("../tools/math/index.html");
const mathJs = read("../tools/math/game.js");
const overview = read("../shared/studies/overview.mjs");
const mathWorkflow = read("../.github/workflows/test-math-trainer.yml");

for (const id of [
  "revision-summary", "revision-upcoming", "revision-queue",
  "problem-search", "problem-filter-subject", "problem-filter-outcome",
  "problem-filter-band", "problem-catalogue-count", "problem-history",
  "problem-datetime", "problem-attempts",
]) assert.ok(cpHtml.includes('id="' + id + '"'), "CP HTML must expose #" + id);

assert.ok(cpHtml.includes('id="problem-datetime" type="datetime-local" required'), "problem log must capture date and time");
assert.ok(cpHtml.includes('id="problem-attempts" type="number" min="1" step="1"'), "problem log must capture a positive integer attempt count");
assert.ok(cpHtml.includes('id="problem-first-submitted-at" type="datetime-local" step="1" required'), "problem log must capture first submission time");
assert.ok(cpHtml.includes('id="problem-solved-at" type="datetime-local" step="1" required'), "solved problems must capture accepted submission time");
assert.ok(cpHtml.includes('id="problem-elapsed-preview"'), "problem log must preview first-to-accepted elapsed time");
assert.ok(cpLearning.includes("solveElapsedMs"), "learning adapter must retain elapsed first-to-accepted time");
assert.ok(cpJs.includes("Total active solving time"), "problem history must distinguish active time from wall-clock elapsed time");
assert.ok(cpJs.includes("dateTime:recordedAt.toISOString()"), "problem log must persist the full timestamp");
assert.ok(cpJs.includes("attempts:attemptsValue"), "problem log must persist attempts made");
assert.ok(cpJs.includes("formatProblemDateTime(problem)"), "problem history must display the recorded timestamp");
assert.ok(cpJs.includes("state.revisionAttempts.push("), "CP revision actions must record separate attempts");
assert.ok(cpJs.includes("codeforcesSyncPromise"), "Competition intelligence must load the archive-aware Codeforces reader");
assert.ok(cpJs.includes("appendCodeforcesRevisionAttempt("), "Codeforces revision feedback must use archive-aware persistence");
assert.ok(homeModule.includes("readCodeforcesSyncState(window.localStorage)"), "homepage intelligence must include archived Codeforces attempts");
assert.ok(cpJs.includes("if (button.disabled) return;"), "CP revision actions must prevent double submissions");
assert.ok(cpJs.includes("practiceRecommendationsPromise"), "CP catalogue must load targeted practice links");
assert.ok(cpJs.includes("data-revision-result"), "CP revision queue must expose result actions");
assert.ok(cpJs.includes("var openTopicStudies = {};"), "roadmap must capture expanded topic accordions before re-rendering");
assert.ok(cpJs.includes("data-topic-study"), "topic accordions must have stable keys for open-state restoration");
assert.ok(cpJs.includes("var openDailyDays = {};"), "roadmap must capture expanded daily-plan days before re-rendering");
assert.ok(cpJs.includes("data-daily-detail"), "daily-plan days must have stable keys for open-state restoration");
assert.ok(cpJs.includes("openCompartments[compartmentKey] = details.open;"), "all week compartments, including Topic mastery, must preserve their open state");
assert.ok(!cpJs.includes("if (!/-mastery$/.test(compartmentKey))"), "Topic mastery must not be excluded from accordion state restoration");

assert.ok(cpJs.includes("Invalid backup"), "CP import must reject malformed revision history");
assert.ok(cpPractice.includes("https://codeforces.com/problemset?tags="));
assert.ok(cpPractice.includes("https://cses.fi/problemset/task/"));

assert.ok(homeHtml.includes('id="learning-intelligence-content"'));
assert.ok(homeHtml.includes("Your progress by subject, what to practise next, and patterns worth revisiting."));
assert.ok(homeHtml.includes('aria-label="Learning Pulse progress overview"'), "Learning Pulse must expose a clear accessible label");
assert.ok(homeModule.includes("learning-pulse-summary"), "Learning Pulse must explain its headline metrics");
assert.ok(homeModule.includes("Progress by subject"), "Learning Pulse must label the subject progress section plainly");
assert.ok(homeModule.includes("Good topics to practise next"), "Learning Pulse must present an actionable practice area");
assert.ok(homeModule.includes('role="progressbar"'), "subject confidence bars must expose accessible progress semantics");
assert.ok(homeModule.includes("Repeated patterns to revisit"), "recurring patterns must use learner-facing language");
assert.ok(homeModule.includes("item.occurrences > 1"), "the repeated-pattern list must exclude one-off mistakes");
assert.ok(homeModule.includes("need more evidence"), "low-evidence concepts must be explained in plain language");
assert.ok(homeCss.includes(".learning-pulse-layout"), "Learning Pulse must use the side-by-side responsive layout");
assert.ok(homeCss.includes("@media(max-width: 920px)"), "Learning Pulse must stack cleanly on narrower screens");
assert.ok(homeModule.includes('tools/math/index.html'), "homepage focus must use the current Math Trainer route");

assert.ok(mathHtml.includes('id="math-learning-insights"'));
assert.ok(mathJs.includes("import('./learning-intelligence.mjs')"));
assert.ok(mathJs.includes("independent: !showHint"));
assert.ok(mathJs.includes("mistakeCategory: a.mistakeCategory || undefined"));
assert.ok(mathJs.includes("persistMistakeClassification"));

assert.ok(overview.includes("../../tools/math/learning-intelligence.mjs"));
assert.ok(!overview.includes("math-refactored"), "shared overview must not import the retired Math Trainer path");
assert.ok(mathWorkflow.includes("tools/math/tests/learning-intelligence.test.mjs"));
assert.ok(mathWorkflow.includes("node --check tools/math/game.js"));

console.log("Learning-intelligence UI contracts: all assertions passed.");
