import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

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
assert.match(ui, /var fullRoadmap = document.getElementById\('full-roadmap-details'\)/,
  "the screen controller must use the existing syllabus disclosure");
assert.match(ui, /location\.hash === '#roadmap'\) fullRoadmap\.open = true/,
  "legacy direct links to #roadmap should still reveal the requested syllabus");
assert.match(ui, /if \(fullRoadmap\) fullRoadmap\.open = true/,
  "subject-specific roadmap links should reveal the matching syllabus filter");

// Legacy URLs must continue to open their new parent screen.
assert.match(ui, /location\.hash === '#daily-plan' \|\| location\.hash === '#roadmap'\) \? 'learning'/);
assert.match(ui, /location\.hash === '#codeforces-problems'[\s\S]*?\? 'practice'/);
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

console.log("Regional Qualification human learning flow and progress-preservation contracts: all assertions passed.");
