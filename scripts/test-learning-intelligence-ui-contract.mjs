import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const cpHtml = read("../competition/index.html");
const cpJs = read("../competition/competition.js");
const cpLearning = read("../competition/learning-intelligence.mjs");
const cpPractice = read("../competition/practice-recommendations.mjs");
const homeHtml = read("../index.html");
const homeModule = read("../home-learning-intelligence.mjs");
const homeDashboard = read("../home-dashboard.js");
const homeCss = read("../home-dashboard.css");
const homeCompletion = read("../home-learning-completion.mjs");
const studiesCatalog = read("../studies-catalog.js");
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
assert.ok(homeDashboard.includes("learning-pulse-error"), "a failed Learning Pulse module load must replace the loading placeholder with an error");
assert.ok(homeDashboard.includes("Your saved progress is unchanged"), "the recovery state must reassure learners that saved progress is unaffected");
assert.ok(homeDashboard.includes("learning-pulse-retry"), "the failed module state must expose a visible retry action");
assert.ok(homeDashboard.includes("window.location.reload()"), "retry must reset the browser module map so failed transitive imports can be fetched again");
assert.ok(homeDashboard.includes("learningIntelligenceLoading"), "the loader must prevent duplicate concurrent module imports");
assert.ok(homeDashboard.includes("replaceChildren(message, retry)"), "the error state must replace the permanent loading placeholder");
assert.ok(homeHtml.includes('class="lectern-home-feature"'), "homepage must retain the Lectern reading-room entry");
assert.match(homeCss, /\.lectern-home-feature\s*\{[^}]*\bdisplay\s*:\s*flex/, "Lectern home entry must remain a contained feature panel");
assert.match(homeCss, /\.lectern-feature-copy\s*\{[^}]*\bdisplay\s*:\s*grid/, "Lectern feature copy must stack its kicker, title, description and action");
assert.ok(homeCss.includes(".lectern-feature-description"), "Lectern description must retain its dedicated text treatment");
assert.ok(homeCss.includes(".lectern-feature-cta"), "Lectern entry must retain a visible call to action");
assert.ok(homeCss.includes("@media(max-width:480px)"), "Lectern home entry must retain its narrow-screen layout");
assert.ok(homeHtml.includes("A quick snapshot of your progress. Open the breakdown only when you need it."));
assert.ok(homeHtml.includes('<script src="studies-catalog.js" defer></script>'));
assert.ok(homeHtml.indexOf('<script src="studies-catalog.js" defer></script>') < homeHtml.indexOf('<script src="home-dashboard.js" defer></script>'), "the generated progress catalogue must load before the homepage module");
assert.ok(homeHtml.includes('aria-label="Learning Pulse progress overview"'), "Learning Pulse must expose a clear accessible label");
assert.ok(homeModule.includes("learning-pulse-summary"), "Learning Pulse must explain its headline metrics");
assert.ok(homeModule.includes('<details class="learning-pulse-details">'), "detailed learning analytics must be collapsed by default");
assert.ok(homeModule.includes("View learning details"), "the homepage must provide an explicit path to detailed analytics");
assert.ok(homeModule.includes("learning-pulse-quickview-meta"), "the homepage snapshot must keep only the compact progress and activity summary");
assert.ok(homeCss.includes(".learning-pulse-quickview"), "the compact homepage summary must have dedicated styling");

assert.ok(homeModule.includes("of tracked lessons completed"), "the aggregate percent must state exactly what it measures");
assert.ok(homeModule.includes("completedLessons.toLocaleString()"), "the aggregate must show the explicit lesson numerator");
assert.ok(homeModule.includes("unreadableCurricula"), "unreadable saved records must be excluded and disclosed");
assert.ok(homeModule.includes("Course completion"), "Learning Pulse must lead with explicit course completion");
assert.ok(homeModule.includes("Practice activity and mastery"), "practice and mastery must be a separate metric group");
assert.ok(homeModule.includes("Other study areas"), "areas without explicit completion must be grouped instead of shown as false zero-percent cards");
assert.ok(homeModule.includes("This is activity history, not course completion."), "Metallurgy activity must not be reported as curriculum completion");
assert.ok(homeModule.includes("buildCompletionOverview"), "homepage must consume the explicit completion projection");
assert.ok(homeModule.includes("What to practise next"), "Learning Pulse must present an actionable practice area");
assert.ok(homeModule.includes('role="progressbar"'), "completion and checklist bars must expose accessible progress semantics");
assert.ok(homeModule.includes("Repeated patterns to revisit"), "recurring patterns must use learner-facing language");
assert.ok(!homeModule.includes("concepts secure or mastered</span></div>"), "mastery must not be presented as a curriculum-completion numerator");
assert.ok(homeCompletion.includes("readExplicitCompletion"), "syllabus percentages must use explicit saved completion IDs");
assert.ok(homeCompletion.includes("readChecklistProgress"), "the CP Learning Centre checklist must be reported separately");
assert.ok(homeCompletion.includes("overallPercent: totalLessons > 0"), "the aggregate syllabus percentage must use only explicit completed lessons");
assert.ok(homeModule.includes("OVERALL SYLLABUS COMPLETION"), "the aggregate syllabus percentage must be visible in plain language");
assert.ok(homeCompletion.includes("completedSteps / totalSteps"), "checklist completion must use checked steps over all declared steps");
assert.ok(studiesCatalog.includes('"totalContent": 63'), "Probability syllabus denominator must match its canonical 63 lessons");
assert.ok(studiesCatalog.includes('"totalContent": 6'), "Linear Algebra syllabus denominator must match its canonical 6 lessons");
assert.ok(studiesCatalog.includes('"totalContent": 30'), "Logical Reasoning syllabus denominator must match its canonical 30 lessons");
assert.ok(studiesCatalog.includes("LIMITLESS_STUDY_PROGRESS_TRACKERS"), "the generated catalogue must expose the separate CP checklist");
assert.ok(homeModule.includes("CHECKLIST · NOT SYLLABUS"), "the CP checklist must be distinguished from course completion");
assert.ok(homeCss.includes(".learning-pulse-syllabus-list"), "tracked courses must use a clear progress list");
assert.ok(homeCss.includes(".learning-pulse-summary-meter"), "overall completion must have a visible aggregate progress bar");
assert.ok(homeCss.includes(".learning-pulse-layout"), "Learning Pulse must use the side-by-side responsive layout");
assert.ok(homeCss.includes("@media (max-width: 920px)"), "the two-column layout must stack at tablet widths");
assert.ok(homeCss.includes("@media (max-width: 600px)"), "the mobile summary and activity layout must remain readable");
assert.ok(homeCss.includes(".learning-pulse-activity-grid"), "practice activity must have a separate visual group");

const pulseCss = homeCss.slice(homeCss.indexOf("/* Learning Pulse:"));
assert.match(pulseCss, /\.learning-pulse-summary-primary strong\s*\{[^}]*font:\s*750 48px/, "the headline completion figure must be large enough to scan");
assert.match(pulseCss, /\.learning-pulse-completion-identity h4\s*\{[^}]*font:\s*750 15px/, "course titles must be comfortably readable");
assert.match(pulseCss, /\.learning-pulse-completion-detail strong\s*\{[^}]*font-size:\s*12px/, "course completion counts must not use microcopy sizing");
assert.match(pulseCss, /\.learning-pulse-focus-card p,\s*\.learning-pulse-reassurance\s*\{[^}]*font-size:\s*12px/, "next-practice explanations must be readable");
assert.match(pulseCss, /\.learning-pulse-activity-card p\s*\{[^}]*font-size:\s*12px/, "practice activity descriptions must be readable");
assert.doesNotMatch(pulseCss, /font-size:\s*[7-9]px/, "Learning Pulse must not regress to 7–9 px text");
const pulseFontDeclarations = [...pulseCss.matchAll(/\bfont(?:-size)?\s*:\s*([^;]+);/g)].map(([, declaration]) => declaration);
assert.ok(pulseFontDeclarations.every((declaration) => !/(?:^|\s)[7-9](?:\.\d+)?px(?:\s|\/|$)/.test(declaration)), "Learning Pulse must not use 7–9 px type in font shorthand or font-size declarations");
assert.ok(homeModule.includes("tracked lessons remaining"), "the remaining count must be scoped to tracked syllabi");
assert.ok(homeModule.includes("No tracked course syllabi yet"), "an absent denominator must not be displayed as zero lessons remaining");
assert.ok(homeModule.includes('tools/math/index.html'), "homepage focus must use the current Math Trainer route");

assert.ok(mathHtml.includes('id="math-learning-insights"'));
assert.ok(mathJs.includes("import('./learning-intelligence.mjs')"));
assert.match(mathJs, /independent:\s*!\s*\(\s*showHint\s*\|\|\s*teachingHintCount\s*>\s*0\s*\)/, "attempt independence must exclude both prompt hints and teaching hints");
assert.match(mathJs, /hintCount:\s*teachingHintCount\s*\+\s*\(\s*showHint\s*\?\s*1\s*:\s*0\s*\)/, "attempt hint count must include teaching hints and the prompt hint");
assert.match(mathJs, /mistakeCategory:\s*a\.mistakeCategory\s*\|\|\s*undefined/, "attempt classification must remain optional and preserve legacy attempts");
assert.ok(mathJs.includes("persistMistakeClassification"));
assert.match(mathJs, /questionInstanceId:\s*a\.questionInstanceId\s*\|\|\s*\(String\(r\.id\)\s*\+\s*['"]:['"]\s*\+\s*String\(a\.i\)\)/, "legacy attempt fallback must retain a stable per-run instance identity");

assert.ok(overview.includes("../../tools/math/learning-intelligence.mjs"));
assert.ok(!overview.includes("math-refactored"), "shared overview must not import the retired Math Trainer path");
assert.ok(mathWorkflow.includes("tools/math/tests/learning-intelligence.test.mjs"));
assert.ok(mathWorkflow.includes("node --check tools/math/game.js"));


function makeLearningPulseHarness(importer) {
  const host = {
    children: [],
    replaceChildren(...nodes) { this.children = nodes; },
  };
  const windowListeners = {};
  const documentListeners = {};
  let reloadCount = 0;
  let importCount = 0;

  const document = {
    hidden: false,
    getElementById(id) {
      assert.equal(id, "learning-intelligence-content");
      return host;
    },
    createElement(tagName) {
      const listeners = {};
      return {
        tagName: String(tagName).toUpperCase(),
        attributes: {},
        className: "",
        textContent: "",
        type: "",
        setAttribute(name, value) { this.attributes[name] = String(value); },
        addEventListener(name, callback) { listeners[name] = callback; },
        click() { listeners.click?.(); },
      };
    },
    addEventListener(name, callback) { documentListeners[name] = callback; },
  };
  const window = {
    location: { reload() { reloadCount += 1; } },
    addEventListener(name, callback) { windowListeners[name] = callback; },
    __loadLearningIntelligence() {
      importCount += 1;
      return importer();
    },
  };

  const instrumented = homeDashboard.replace(
    "import('./home-learning-intelligence.mjs')",
    "window.__loadLearningIntelligence()",
  );
  assert.notEqual(instrumented, homeDashboard, "the test must replace the one real Learning Pulse dynamic-import site");
  assert.equal(
    homeDashboard.split("import('./home-learning-intelligence.mjs')").length - 1,
    1,
    "the bootstrap should have one owned dynamic-import site",
  );
  vm.runInNewContext(instrumented, { window, document, Promise });

  return {
    host,
    windowListeners,
    documentListeners,
    get importCount() { return importCount; },
    get reloadCount() { return reloadCount; },
  };
}

async function flushLearningPulseImport() {
  await new Promise((resolve) => setImmediate(resolve));
}

async function testLearningPulseFailedImportRecovery() {
  const harness = makeLearningPulseHarness(() => Promise.reject(new Error("simulated offline module request")));
  await flushLearningPulseImport();

  assert.equal(harness.importCount, 1, "the initial page load should request the module graph once");
  assert.equal(harness.host.children.length, 2, "a failed import must replace the loading placeholder with a message and retry button");

  const [message, retry] = harness.host.children;
  assert.equal(message.tagName, "P");
  assert.equal(message.className, "learning-pulse-error");
  assert.equal(message.attributes.role, "alert");
  assert.match(message.textContent, /saved progress is unchanged/i);
  assert.match(message.textContent, /other modules remain available/i);
  assert.equal(retry.tagName, "BUTTON");
  assert.equal(retry.type, "button");
  assert.equal(retry.className, "learning-pulse-retry");
  assert.equal(retry.attributes["aria-label"], "Reload the page to retry Learning Pulse");
  assert.equal(retry.textContent, "Reload to retry");

  retry.click();
  assert.equal(harness.reloadCount, 1, "the recovery action must reload the document to reset failed transitive imports");

  harness.windowListeners.focus();
  harness.windowListeners.pageshow();
  harness.documentListeners.visibilitychange();
  assert.equal(harness.importCount, 1, "focus and visibility refreshes must not silently loop a failed import");
}

async function testLearningPulseSuccessfulLoadAndRefresh() {
  let renderCount = 0;
  const harness = makeLearningPulseHarness(() => Promise.resolve({
    renderLearningIntelligence() { renderCount += 1; },
  }));
  await flushLearningPulseImport();

  assert.equal(harness.importCount, 1, "a successful initial load must import only once");
  assert.equal(renderCount, 1, "the initial load must render Learning Pulse");

  harness.windowListeners.focus();
  harness.windowListeners.pageshow();
  harness.documentListeners.visibilitychange();
  assert.equal(renderCount, 4, "focus, pageshow and visible-tab refreshes must reuse the loaded module");
  assert.equal(harness.importCount, 1, "refresh must not create duplicate imports");
}

await testLearningPulseFailedImportRecovery();
await testLearningPulseSuccessfulLoadAndRefresh();

console.log("Learning-intelligence UI contracts: all assertions passed.");
