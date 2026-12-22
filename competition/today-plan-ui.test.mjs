import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const js = await readFile(new URL("./competition.js", import.meta.url), "utf8");
const html = await readFile(new URL("./index.html", import.meta.url), "utf8");
const css = await readFile(new URL("./competition.css", import.meta.url), "utf8");
const dashboardCss = await readFile(new URL("./competition-dashboard.css", import.meta.url), "utf8");
const ui = await readFile(new URL("./competition-ui.js", import.meta.url), "utf8");

// The entry experience presents one study action and keeps the full syllabus optional.
assert.match(html, /id="next-session-panel"/, "the overview needs one obvious next-session entry point");
assert.match(html, /data-screen-link="learning"/, "the workspace should have one Learning path destination");
assert.match(html, /data-screen-link="practice"/, "problem review and mocks should share one practice destination");
assert.doesNotMatch(html, /data-screen-link="daily"|data-screen-link="roadmap"|data-screen-link="problems"|data-screen-link="mocks"/,
  "the sidebar should not make each study-management surface a separate destination");
assert.match(html, /id="subjects"[^>]*data-screen="overview"/, "the subject mastery catalogue remains available from the overview");
assert.match(html, /<details class="section-block overview-syllabus"/, "the full subject catalogue should be collapsed until requested");
assert.match(html, /<details class="roadmap-insights"/, "phase analytics and subject filters should be progressively disclosed");
assert.match(html, /<details class="full-roadmap-details" id="full-roadmap-details">/,
  "the long weekly syllabus should be behind one optional disclosure");
assert.match(html, /<details class="full-roadmap-details" id="full-roadmap-details">[\s\S]*?<div id="week-list" class="week-list"><\/div>[\s\S]*?<\/details>\s*<\/section>/,
  "all 16 weekly cards and their supporting references should stay inside the collapsed syllabus");
assert.equal((html.match(/id="week-list"/g) || []).length, 1,
  "the syllabus must retain one canonical weekly roadmap render host");
assert.match(html, /id="roadmap-filter-note" role="status" aria-live="polite"/,
  "invalid subject routes and filter updates must be announced accessibly");
assert.match(ui, /var fullRoadmap = document.getElementById\('full-roadmap-details'\)/,
  "the screen controller must use the existing syllabus disclosure");
assert.match(ui, /if \(hash === '#roadmap'\) return \{ subject: 'all', valid: true \}/,
  "legacy direct links to #roadmap should still reveal the complete shared syllabus");
assert.match(ui, /new URLSearchParams\(match\[1\]\)/,
  "subject roadmap deep links should parse their subject query parameter");
assert.match(ui, /roadmapSubjectIds\.indexOf\(subject\) !== -1/,
  "unknown subjects must not fall through to a default roadmap");
assert.match(ui, /window\.history\.pushState\(\{ roadmapSubject: subject \}/,
  "subject selection should create browser history entries");
assert.match(ui, /window\.addEventListener\('popstate', restoreLocation\)/,
  "browser Back and Forward should restore the selected subject");
assert.match(ui, /window\.addEventListener\('hashchange', restoreLocation\)/,
  "hash-based direct navigation should restore the selected subject");
assert.match(ui, /if \(fullRoadmap\) fullRoadmap\.open = true/,
  "subject-specific roadmap links should reveal the matching syllabus filter");

// Legacy URLs must continue to open their new parent screen.
assert.match(ui, /routeHash === '#daily-plan' \|\| routeHash === '#roadmap'/,
  "both legacy and subject-specific roadmap URLs should resolve to the Learning path");
assert.match(ui, /routeHash === '#codeforces-problems'[\s\S]*?\? 'practice'/);
assert.match(ui, /data-start-learning/);
assert.match(ui, /activate\('learning', true\)/);
assert.match(ui, /activate\('practice', true\)/);

// Main focus and optional review reuse the original task records and checkbox identities.
assert.match(html, /id="daily-plan"/, "the original daily plan route must remain available");
assert.match(html, /id="daily-plan-panel"/, "the planner needs its render host");
assert.match(js, /selectedDay: 1/, "the selected session remains persisted under the existing state field");
assert.match(js, /icpcTeam: \{ checks:\{\}, ready:\[\] \}/, "the merged ICPC team subrecord remains in the shared Regional Qualification state");
assert.match(js, /if \(!merged\.icpcTeam \|\| typeof merged\.icpcTeam !== 'object'\)/, "existing regional saves gain a safe default for the ICPC subrecord");
assert.match(js, /function preserveLatestIcpcTeam\(\)/, "the individual planner must refresh the ICPC subrecord before saving");
assert.match(js, /var latest = JSON\.parse\(localStorage\.getItem\(STORAGE_KEY\) \|\| 'null'\)/, "stale individual tabs read the latest shared record");
assert.match(js, /preserveLatestIcpcTeam\(\);\s*var payload = JSON\.stringify\(state\)/, "individual saves merge the latest team subrecord before writing the root record");
assert.match(js, /function dailyPlanCoordinates\(dayNumber\)/);
assert.match(js, /offset % 7/, "session selection must not depend on the current date");
assert.match(js, /Array\.from\(\{length:16\}/, "navigation should jump by week rather than present 120 day choices");
assert.match(js, /focusIndices:\[2,3\]/, "Monday keeps Logic as the main focus while Probability remains optional");
assert.match(js, /focusIndices:\[0,1\]/, "the main subject's original task indexes remain explicit");
assert.match(js, /focusLabel:'Timed assessment', focusIndices:\[0\]/, "Saturday keeps timed assessment as the main task and upsolving as optional review");
assert.match(js, /function focusTaskIndices\(day, tasks\)/);
assert.match(js, /var reviewIndices = tasks\.map/);
assert.match(js, /data-day-task="\' \+ key/);
assert.match(js, /state\.dayChecks\[input\.dataset\.dayTask\] = input\.checked/);
assert.match(js, /function dailyPlanPrefix\(dayNumber, coords\)/);
assert.match(js, /'-exec2-' \+ coords\.day\.id \+ '-'/,
  "existing daily checklist storage keys must remain unchanged");
assert.match(js, /function dailyTaskProgress\(\)/, "the existing readiness coverage calculation remains in place");
assert.match(js, /state\.dayChecks\[prefix \+ index\]/, "readiness still reads the same saved task indexes");
assert.match(js, /renderDailyPlan\(\);[\s\S]*?renderNextSession\(\);[\s\S]*?renderWeeks\(\);/,
  "daily progress changes must refresh the planner, overview and weekly sequence");
assert.match(js, /function renderNextSession\(\)/);
assert.match(js, /data-start-learning/);
assert.doesNotMatch(js, /function renderToday\(\)/, "the duplicate automatic Today panel must remain removed");
assert.doesNotMatch(js, /compartment\('schedule'/, "daily execution must not reappear inside each weekly roadmap card");

// Weekly topics are presented as a sequential curriculum without changing their stored indexes.
assert.match(js, /var executionOrder=\['logic','combinatorics','probability','graphs','dp','coding'\]/);
assert.match(js, /roadmap-sequence-day/);
assert.match(js, /topicKey\(wi,ti\)/, "mastery is still keyed by its original week/topic index");

// Existing save, backup and cloud-sync protections are retained.
assert.match(js, /Storage verification failed/, "writes must be read back and verified");
assert.match(js, /\.recovery/, "unreadable saved progress must be preserved before fallback");
assert.match(js, /LimitlessCloudSync\.getStatus/, "the UI must expose the actual account cloud-sync state");
assert.match(js, /Cloud sync complete/, "successful account sync must be distinguishable from local saving");
assert.match(js, /Saved and verified in this browser/, "successful saves must report verification");
assert.match(js, /g\.readingKeys\.every/, "resource completion must reflect the exact reading checkboxes");

assert.match(css, /\.daily-plan-panel/);
assert.match(css, /\.daily-plan-navigation/);
assert.match(css, /#daily-plan-panel \.reference-task\s*\{/,
  "daily-plan assignment labels must have their own full-width grid layout");
assert.match(css, /#daily-plan-panel \.reference-task input/);
assert.match(css, /width: 15px !important/);
assert.match(css, /#daily-plan-panel \.reference-task > span/);
assert.match(dashboardCss, /\.next-session-card/, "the overview's next session must be visually distinct");
assert.match(dashboardCss, /\.focus-task-intro/, "the main focus needs explanatory hierarchy");
assert.match(dashboardCss, /\.optional-review/, "secondary study tasks must remain accessible but collapsed");
assert.match(dashboardCss, /\.roadmap-sequence-list/, "the weekly curriculum must read as a sequence");
assert.match(dashboardCss, /\.full-roadmap-details/, "the full syllabus needs a distinct optional container");
assert.match(dashboardCss, /\.full-roadmap-summary-action/, "the syllabus entry point needs a clear action");


// Exercise the actual navigation controller with a minimal DOM/history harness.
// This covers URL hydration, user filter changes, subject-card clicks and history restore.
function createNavigationHarness(initialHash) {
  function makeNode(attributes) {
    const listeners = Object.create(null);
    return {
      attributes: attributes || {},
      hidden: false,
      open: false,
      value: "all",
      options: [],
      textContent: "",
      innerHTML: "",
      className: "",
      classList: { toggle() {} },
      addEventListener(type, handler) {
        (listeners[type] ||= []).push(handler);
      },
      dispatchEvent(event) {
        (listeners[event.type] || []).forEach((handler) => handler(event));
        return true;
      },
      getAttribute(name) { return this.attributes[name] ?? null; },
      setAttribute(name, value) { this.attributes[name] = value; },
      removeAttribute(name) { delete this.attributes[name]; },
      appendChild() {},
      insertBefore() {},
      listeners,
    };
  }

  const location = { hash: initialHash || "" };
  const history = {
    entries: [],
    pushState(_state, _title, hash) {
      this.entries.push(hash);
      location.hash = hash;
    },
    replaceState(_state, _title, hash) {
      location.hash = hash;
    },
  };
  const windowListeners = Object.create(null);
  const window = {
    history,
    scrollTo() {},
    addEventListener(type, handler) {
      (windowListeners[type] ||= []).push(handler);
    },
    dispatch(type) {
      (windowListeners[type] || []).forEach((handler) => handler({ type }));
    },
  };
  const screens = ["overview", "learning", "practice", "resources", "settings"]
    .map((name) => makeNode({ "data-screen": name }));
  const links = ["overview", "learning", "practice", "resources", "settings"]
    .map((name) => makeNode({ "data-screen-link": name, href: "#" + name }));
  const filter = makeNode();
  filter.options = ["all", "logic", "combinatorics", "probability", "graphs", "dp", "coding"]
    .map((value) => ({ value }));
  const fullRoadmap = makeNode();
  const filterNote = makeNode();
  filter.addEventListener("change", () => {
    filterNote.textContent = "Selected filter: " + filter.value;
  });
  const subjectLinks = ["logic", "probability", "dp"].map((subject) =>
    makeNode({ "data-subject-roadmap": subject })
  );
  const byId = {
    "full-roadmap-details": fullRoadmap,
    "roadmap-subject-filter": filter,
    "roadmap-filter-note": filterNote,
    settings: makeNode(),
  };
  const document = {
    querySelectorAll(selector) {
      if (selector === "[data-screen-link]") return links;
      if (selector === "[data-screen]") return screens;
      if (selector === "[data-subject-roadmap]") return subjectLinks;
      return [];
    },
    getElementById(id) { return byId[id] || null; },
    querySelector() { return null; },
    createElement() { return makeNode(); },
    addEventListener() {},
  };
  const Event = function Event(type, options) {
    this.type = type;
    this.bubbles = Boolean(options && options.bubbles);
  };

  runInNewContext(ui, { document, window, location, history, Event, URLSearchParams });
  return {
    document, window, location, history, screens, links, filter, fullRoadmap, filterNote, subjectLinks,
  };
}

function activeScreen(harness) {
  return harness.screens.find((screen) => screen.hidden === false)?.getAttribute("data-screen");
}

const directLogic = createNavigationHarness("#roadmap?subject=logic");
assert.equal(directLogic.filter.value, "logic", "a direct Logical Reasoning roadmap URL must hydrate its own filter");
assert.equal(directLogic.fullRoadmap.open, true, "a subject URL must reveal the shared roadmap disclosure");
assert.equal(activeScreen(directLogic), "learning", "a direct subject URL must open the Learning path");

const refreshedProbability = createNavigationHarness("#roadmap?subject=probability");
assert.equal(refreshedProbability.filter.value, "probability", "a refreshed Probability roadmap URL must restore Probability");

const legacyRoadmap = createNavigationHarness("#roadmap");
assert.equal(legacyRoadmap.filter.value, "all", "the legacy roadmap URL must continue to show the complete shared syllabus");
assert.equal(legacyRoadmap.fullRoadmap.open, true, "the legacy roadmap URL must continue to open the syllabus");

const unknownSubject = createNavigationHarness("#roadmap?subject=codeforces");
assert.equal(unknownSubject.filter.value, "all", "an unknown subject must not silently resolve to a default subject");
assert.match(unknownSubject.filterNote.textContent, /could not be found/i, "an unknown subject must show an explicit selection message");
assert.equal(activeScreen(unknownSubject), "learning", "an invalid subject URL must remain in a safe roadmap-selection state");

const missingSubject = createNavigationHarness("#roadmap?");
assert.equal(missingSubject.filter.value, "all", "a roadmap URL without a subject must not choose one implicitly");
assert.match(missingSubject.filterNote.textContent, /missing a valid subject/i, "a missing subject ID must show an explicit selection message");

const historyNavigation = createNavigationHarness("#daily-plan");
historyNavigation.filter.value = "probability";
historyNavigation.filter.dispatchEvent(new Event("change", { bubbles: true }));
assert.equal(historyNavigation.location.hash, "#roadmap?subject=probability", "manual filter selection must become a subject-specific URL");
historyNavigation.filter.value = "dp";
historyNavigation.filter.dispatchEvent(new Event("change", { bubbles: true }));
assert.equal(historyNavigation.location.hash, "#roadmap?subject=dp", "a second filter selection must create a distinct history entry");
historyNavigation.location.hash = "#roadmap?subject=probability";
historyNavigation.window.dispatch("popstate");
assert.equal(historyNavigation.filter.value, "probability", "browser Back must restore the previous subject");
historyNavigation.location.hash = "#roadmap?subject=dp";
historyNavigation.window.dispatch("popstate");
assert.equal(historyNavigation.filter.value, "dp", "browser Forward must restore the next subject");
historyNavigation.location.hash = "#daily-plan";
historyNavigation.window.dispatch("popstate");
assert.equal(historyNavigation.filter.value, "all", "Back to the ordinary Learning path must clear the stale subject filter");
assert.equal(historyNavigation.fullRoadmap.open, false, "Back to the ordinary Learning path must restore the collapsed roadmap default");

const cardNavigation = createNavigationHarness("#dashboard");
const logicCard = cardNavigation.subjectLinks.find((link) => link.getAttribute("data-subject-roadmap") === "logic");
logicCard.listeners.click[0]({ preventDefault() {} });
assert.equal(cardNavigation.location.hash, "#roadmap?subject=logic", "a subject card must write its own deep link");
assert.equal(cardNavigation.filter.value, "logic", "a subject card must select its own track");
assert.equal(activeScreen(cardNavigation), "learning", "a subject card must open the shared Learning path roadmap");
const learningNav = cardNavigation.links.find((link) => link.getAttribute("data-screen-link") === "learning");
learningNav.listeners.click[0]({ preventDefault() {} });
assert.equal(cardNavigation.location.hash, "#roadmap?subject=logic", "internal Learning path navigation must preserve the selected subject URL");

// Hash-only navigation (including older anchors) must hydrate the same subject state.
historyNavigation.location.hash = "#roadmap?subject=graphs";
historyNavigation.window.dispatch("hashchange");
assert.equal(historyNavigation.filter.value, "graphs", "hash navigation must hydrate the selected subject");

console.log("Regional Qualification navigation, learning flow and progress-preservation contracts: all assertions passed.");
