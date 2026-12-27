import assert from "node:assert/strict";
import { createStudyUtilityNav } from "./StudyUtilityNav.ts";
import { createChapterNavigation } from "./ChapterNavigation.ts";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

const calls = [];
const h = (type, props, ...children) => {
  const node = { type, props: props ?? {}, children };
  calls.push(node);
  return node;
};
const selected = [];
const nav = createStudyUtilityNav(h, {
  label: "Course utilities",
  className: "course-sidebar",
  items: [
    { id: "bookmarks", label: "Bookmarks", count: 4, active: true },
    { id: "history", label: "Attempt history", description: "Recorded answers" },
    { id: "revision", label: "Revision", tone: "accent" },
  ],
  onSelect: (id) => selected.push(id),
});

assert.equal(nav.type, "nav");
assert.equal(nav.props["aria-label"], "Course utilities");
assert.equal(nav.props["data-study-utility-nav"], "true");
assert.match(nav.props.className, /course-sidebar/);
assert.equal(nav.children.length, 3);
assert.equal(nav.children[0].type, "button");
assert.equal(nav.children[0].props.type, "button");
assert.equal(nav.children[1].props.type, "button");
assert.equal(nav.children[0].props["aria-current"], "page");
assert.equal(nav.children[1].props["aria-current"], undefined);
assert.equal("aria-pressed" in nav.children[0].props, false);
assert.equal(nav.children[0].children[1].children[0], "4");
assert.equal("aria-label" in nav.children[0].children[1].props, false);
assert.equal(nav.children[1].children[0].children[1].children[0], "Recorded answers");
assert.match(nav.children[2].props.className, /is-accent/);
nav.children[1].props.onClick();
assert.deepEqual(selected, ["history"]);

const empty = createStudyUtilityNav(h, { items: [], onSelect: () => {} });
assert.equal(empty.children.length, 0);
// Shared utility panels must use the same header contract in both disciplines.
// In particular, do not reintroduce Metallurgy's legacy .topbar padding here.
for (const panelPath of [
  "metallurgy-source/app/courses/BookmarksPanel.tsx",
  "metallurgy-source/app/courses/ActivityHistoryPanel.tsx",
  "metallurgy-source/app/courses/DailyGoalsPanel.tsx",
  "probability-source/app/components/Practice.tsx",
]) {
  const source = readFileSync(resolve(root, panelPath), "utf8");
  assert.ok(source.includes("study-utility-panel__header"), `${panelPath} must use the shared utility panel header`);
  assert.ok(source.includes("study-utility-panel__title"), `${panelPath} must use the shared utility panel title`);
  assert.ok(!source.includes('study-utility-panel__header topbar'), `${panelPath} must not apply legacy topbar padding to the shared header`);
}
const utilityCss = readFileSync(resolve(root, "shared/studies/study-utility-nav.css"), "utf8");
assert.ok(utilityCss.includes(".study-utility-panel__header {"), "shared utility panel header owns the common layout");
assert.ok(utilityCss.includes(".study-utility-row--question {"), "question lists use the shared utility row spacing contract");
assert.ok(utilityCss.includes("padding: .85rem .3rem;"), "question-list rows share the history row vertical rhythm");
assert.ok(utilityCss.includes(".study-utility-row--history {\n  padding: .85rem .3rem;\n  border-top: 0;"), "history rows share the common row inset and divider direction");
assert.ok(utilityCss.includes(".study-utility-row--item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: .75rem;\n  padding: .85rem .3rem;\n  border-top: 0;"), "bookmark rows share the common row inset without losing their action layout");
const historyPanel = readFileSync(resolve(root, "metallurgy-source/app/courses/ActivityHistoryPanel.tsx"), "utf8");
assert.ok(historyPanel.includes("study-utility-row--history"), "Metallurgy history and mistakes use the shared history row");
const bookmarkPanel = readFileSync(resolve(root, "metallurgy-source/app/courses/BookmarksPanel.tsx"), "utf8");
assert.ok(bookmarkPanel.includes("study-utility-row--item"), "Metallurgy bookmarks use the shared item row");
assert.ok(utilityCss.includes("border-bottom: 1px solid var(--panel-line"), "question-list rows use the shared divider treatment");
assert.ok(utilityCss.includes("@media (forced-colors: active)"), "utility navigation and panel focus support forced-colour mode");
assert.ok(utilityCss.includes("outline-color: Highlight;"), "utility focus uses the system highlight in forced-colour mode");
assert.ok(utilityCss.indexOf("@media (forced-colors: active)") > utilityCss.indexOf(".study-utility-panel :is(button, input, select, textarea):focus-visible"), "forced-colour focus overrides the panel default focus rule");
assert.ok(utilityCss.includes("padding-bottom: 1rem;"), "shared utility panel headers use the common bottom inset");
assert.ok(utilityCss.includes("border-bottom: 1px solid var(--panel-line"), "shared utility panel headers use the common divider");

console.log("Shared study utility navigation: assertions passed");

for (const app of ["probability-source", "metallurgy-source"]) {
  const layout = readFileSync(resolve(root, app, "app/layout.tsx"), "utf8");
  assert.ok(layout.includes("shared/studies/study-utility-nav.css"), `${app} must load shared utility navigation styles`);
}
for (const appPath of [
  "metallurgy-source/app/mt201/page.tsx",
  "metallurgy-source/app/mt202/page.tsx",
  "metallurgy-source/app/mt203/page.tsx",
]) {
  const source = readFileSync(resolve(root, appPath), "utf8");
  assert.ok(source.includes("createStudyUtilityNav"), `${appPath} must use shared utility navigation`);
}
const probabilityPractice = readFileSync(resolve(root, "probability-source/app/components/Practice.tsx"), "utf8");
assert.ok(probabilityPractice.includes("study-utility-row--question"), "Probability question lists opt into shared row spacing");
assert.ok(probabilityPractice.includes('data-study-review-menu="true"'), "Probability practice keeps secondary review actions in a disclosure");
assert.ok(!probabilityPractice.includes("createStudyUtilityNav"), "Probability practice avoids presenting secondary review destinations as peer tabs");

for (const [appPath, marker] of [
  ["metallurgy-source/app/mt201/page.tsx", 'aria-current={activeCh === t.id ? "location" : undefined}'],
  ["metallurgy-source/app/mt202/page.tsx", 'aria-current={activeCh === t.id ? "location" : undefined}'],
  ["metallurgy-source/app/mt203/page.tsx", 'aria-current={activeTopic === t.id ? "location" : undefined}'],
]) {
  const source = readFileSync(resolve(root, appPath), "utf8");
  assert.ok(source.includes(marker), `${appPath} must expose its active topic as the current location`);
}

for (const [appPath, label] of [
  ["metallurgy-source/app/mt201/page.tsx", "MT201 course navigation"],
  ["metallurgy-source/app/mt202/page.tsx", "MT202 course navigation"],
  ["metallurgy-source/app/mt203/page.tsx", "MT203 course navigation"],
]) {
  const source = readFileSync(resolve(root, appPath), "utf8");
  assert.ok(source.includes(`aria-label="${label}"`), `${appPath} must label its course navigation landmark`);
}
const probabilityTree = readFileSync(resolve(root, "probability-source/app/components/TopicTree.tsx"), "utf8");
const chapterNavigationSource = readFileSync(resolve(root, "shared/studies/ChapterNavigation.ts"), "utf8");
assert.ok(probabilityTree.includes("createChapterNavigation"), "Probability delegates chapter presentation to the shared renderer");
assert.ok(chapterNavigationSource.includes('"aria-label": navLabel'), "the shared chapter tree exposes its labelled navigation landmark");
assert.ok(chapterNavigationSource.includes('"aria-current": activeId === lesson.id ? "location" : undefined'), "the shared chapter tree exposes the active lesson as the current location");
assert.ok(chapterNavigationSource.includes('"aria-controls": topicsId'), "chapter disclosure identifies its topic panel");
assert.ok(chapterNavigationSource.includes('"aria-expanded": isOpen'), "chapter disclosure exposes expanded state");
assert.ok(chapterNavigationSource.includes('type: "button"'), "chapter navigation controls cannot submit an enclosing form");
assert.ok(chapterNavigationSource.includes('hidden: !isOpen'), "chapter disclosure target remains mounted and hidden when collapsed");

const chapterNav = createChapterNavigation(h, {
  navLabel: "Probability course navigation",
  pathwayInputId: "probability-pathway",
  idPrefix: "probability",
  pathwayId: "all",
  pathways: [],
  lessons: [{ id: "sample", rank: 9, title: "Sample spaces", minutes: 12 }],
  chapters: [{ num: 9 }],
  activeId: "sample",
  completed: [],
  unitOf: { sample: "1.1" },
  open: [9],
  onSave: () => {},
  onChoose: () => {},
  onPathwayChange: () => {},
});
assert.equal(chapterNav.type, "nav");
assert.equal(chapterNav.props["aria-label"], "Probability course navigation");
assert.equal(chapterNav.children[2].children[0].children[1].children[0].props["aria-current"], "location",
  "the rendered shared chapter navigation marks the active lesson as the current location");


// Mathematics surfaces share the learner typography and compact entry treatment.
for (const [pagePath, stylesheetPath] of [
  ["calculus/index.html", "../shared/studies/learner-experience.css"],
  ["combinatorics/index.html", "../shared/studies/learner-experience.css"],
  ["guesstimation/index.html", "../shared/studies/learner-experience.css"],
  ["game-theory/index.html", "../shared/studies/learner-experience.css"],
  ["quant-trading/index.html", "../shared/studies/learner-experience.css"],
  ["mathematics/index.html", "../shared/studies/learner-experience.css"],
  ["statistics-source/app/layout.tsx", "../../shared/studies/learner-experience.css"],
  ["probability-source/app/layout.tsx", "../../shared/studies/learner-experience.css"],
  ["linear-algebra-source/app/layout.tsx", "../../shared/studies/learner-experience.css"],
  ["logical-reasoning-source/app/layout.tsx", "../../shared/studies/learner-experience.css"],
]) {
  const source = readFileSync(resolve(root, pagePath), "utf8");
  assert.ok(source.includes(stylesheetPath), `${pagePath} must consume the shared learner experience styles`);
}
for (const [pagePath, sidebarClass] of [
  ["combinatorics/index.html", "combinatorics-sidebar-heading"],
  ["guesstimation/index.html", "guesstimation-sidebar-heading"],
]) {
  const source = readFileSync(resolve(root, pagePath), "utf8");
  assert.ok(source.includes('summary>Browse lessons</summary>'), `${pagePath} retains its lesson browser`);
  const duplicateSidebarMarkup = new RegExp(`<[^>]+class="[^"]*\\b${sidebarClass}\\b`);
  assert.ok(!duplicateSidebarMarkup.test(source), `${pagePath} removes the duplicate Studies sidebar group`);
  assert.ok(!source.includes('aria-label="Study links"'), `${pagePath} avoids duplicating global destinations in the course sidebar`);
  if (pagePath === "guesstimation/index.html") {
    assert.ok(!source.includes('href="../#continue-learning">← All studies</a>'), `${pagePath} uses shared global navigation instead of a duplicate local back button`);
    assert.ok(source.includes('<nav class="study-nav" aria-label="Global navigation">'), `${pagePath} retains the shared global navigation`);
  }
}
const learnerExperienceCss = readFileSync(resolve(root, "shared/studies/learner-experience.css"), "utf8");
assert.ok(learnerExperienceCss.includes(":is(.combinatorics-page, .guesstimation-page) .study-hero"), "Combinatorics and Guesstimation use the shared compact hero treatment");
assert.ok(learnerExperienceCss.includes(".gt .hero {\n  min-height: 0;"), "Game Theory uses the shared compact hero treatment");
assert.ok(learnerExperienceCss.includes("max-width: 72ch;"), "shared study reading text stays within a readable measure");



// Quant Trading shares framework-neutral disclosure/focus presentation but keeps
// its career sequence, diagnostic and topic library as the actual learner task.
const quantPage = readFileSync(resolve(root, "quant-trading/index.html"), "utf8");
const quantCss = readFileSync(resolve(root, "quant-trading/quant-trading.css"), "utf8");
assert.ok(quantPage.includes('class="quant-career-focus"'), "Quant Trading retains its dedicated career pathway");
assert.ok(quantPage.includes('id="career-diagnostic"'), "Quant Trading retains its optional baseline diagnostic");
assert.ok(quantPage.includes('id="career-stage-list"'), "Quant Trading retains its progressive career-stage route");
assert.ok(quantPage.includes('class="learner-disclosure"'), "Quant Trading route disclosure receives the shared treatment");
assert.ok(!quantPage.includes("data-study-mode-tabs"), "Quant Trading is not forced into the generic lesson/player tab interface");
assert.match(quantCss, /\.quant-career-heading h2\s*\{[^}]*font-size:\s*clamp\(1\.9rem,/s, "Quant Trading keeps its career introduction compact");
assert.match(quantCss, /\.quant-career-start\s*\{[^}]*padding:\s*16px 18px/s, "Quant Trading brings the next action closer to the introduction");
