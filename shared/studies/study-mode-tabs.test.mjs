import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createStudyModeTabs } from "./StudyModeTabs.ts";
import { createStudyWorkspaceMenu } from "./StudyWorkspaceMenu.ts";

const h = (type, props, ...children) => ({ type, props: props ?? {}, children });
const selected = [];
const tabs = createStudyModeTabs(h, {
  items: [{ id: "lesson", label: "Lesson" }, { id: "quiz", label: "Quiz" }],
  activeId: "lesson",
  onSelect: (id) => selected.push(id),
});
assert.equal(tabs.type, "div");
assert.equal(tabs.props.role, "tablist");
assert.equal(tabs.props["aria-label"], "Study sections");
assert.equal(tabs.children.length, 2);
assert.equal(tabs.children[0].props.role, "tab");
assert.equal(tabs.children[0].props.type, "button");
assert.equal(tabs.children[0].props["aria-selected"], true);
assert.equal(tabs.children[1].props["aria-selected"], false);
assert.equal(tabs.children[0].props.tabIndex, 0);
assert.equal(tabs.children[1].props.tabIndex, -1);
tabs.children[1].props.onClick();
assert.deepEqual(selected, ["quiz"]);
let focusedIndex = -1;
let prevented = false;
tabs.children[0].props.onKeyDown({
  key: "ArrowRight",
  preventDefault: () => { prevented = true; },
  currentTarget: { parentElement: { querySelectorAll: () => tabs.children.map((_, index) => ({ focus: () => { focusedIndex = index; } })) } },
});
assert.equal(prevented, true);
assert.equal(focusedIndex, 1);
assert.deepEqual(selected, ["quiz", "quiz"]);

const workspaceSelections = [];
const archiveMenu = createStudyWorkspaceMenu(h, {
  activeId: "archive",
  onSelect: (id) => workspaceSelections.push(id),
});
assert.equal(archiveMenu.props.role, "group");
assert.equal(archiveMenu.props["aria-label"], "Study workspace navigation");
assert.equal(archiveMenu.children.length, 2, "the workspace keeps one primary action and one More disclosure");
assert.equal(archiveMenu.children[0].children[0], "Study progress", "Progress is a small explicit action, not a peer tab");
assert.equal(archiveMenu.children[1].type, "details", "secondary destinations are progressively disclosed");
assert.equal(archiveMenu.children[1].children[0].children[0], "More");
assert.equal(archiveMenu.children[1].children[1].children[0].children[0], "Experiments", "Experiments stays available under More");
const primaryDisclosureState = { open: true };
archiveMenu.children[0].props.onClick({
  currentTarget: { parentElement: { querySelector: () => primaryDisclosureState } },
});
assert.equal(primaryDisclosureState.open, false, "the primary workspace action closes an open More disclosure");
assert.deepEqual(workspaceSelections, ["analysis"]);
const moreDisclosureState = { open: true };
archiveMenu.children[1].children[1].children[0].props.onClick({
  currentTarget: { closest: () => moreDisclosureState },
});
assert.equal(moreDisclosureState.open, false, "choosing Experiments closes the More disclosure");
assert.deepEqual(workspaceSelections, ["analysis", "experiment"]);

const progressMenu = createStudyWorkspaceMenu(h, { activeId: "analysis", onSelect: (id) => workspaceSelections.push(id) });
assert.equal(progressMenu.children[0].children[0], "Back to lessons");
assert.equal(progressMenu.children[1].children[1].children[0].children[0], "Experiments");

const experimentMenu = createStudyWorkspaceMenu(h, { activeId: "experiment", onSelect: (id) => workspaceSelections.push(id) });
assert.equal(experimentMenu.children[0].children[0], "Back to lessons");
assert.equal(experimentMenu.children[1].children[1].children[0].children[0], "Study progress");
const disclosureState = { open: true };
experimentMenu.children[1].children[1].children[0].props.onClick({
  currentTarget: { closest: () => disclosureState },
});
assert.equal(disclosureState.open, false, "choosing a secondary destination closes the More disclosure");
assert.deepEqual(workspaceSelections, ["analysis", "experiment", "analysis"]);


const custom = createStudyModeTabs(h, {
  items: [{ id: "archive", label: "Lessons" }, { id: "analysis", label: "Analysis" }],
  activeId: "analysis",
  onSelect: () => {},
  className: "custom-tabs",
  itemClassName: "tab-item",
  activeClassName: "selected",
  inactiveClassName: "idle",
  label: "Archive sections",
});
assert.equal(custom.props.className, "custom-tabs");
assert.equal(custom.props["aria-label"], "Archive sections");
assert.equal(custom.children[0].props.className, "tab-item idle");
assert.equal(custom.children[1].props.className, "tab-item selected");

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
for (const path of [
  "probability-source/app/page.tsx",
  "metallurgy-source/app/mt202/page.tsx",
  "metallurgy-source/app/mt203/page.tsx",
]) {
  const source = readFileSync(resolve(root, path), "utf8");
  assert.ok(source.includes("createStudyModeTabs"), `${path} should use the shared tab component`);
}
const probability = readFileSync(resolve(root, "probability-source/app/page.tsx"), "utf8");
assert.ok(probability.includes('label: "Lesson sections"'), "Probability lesson sections use the shared accessible tablist");
assert.ok(probability.includes("items: SECTIONS.map((sec) => ({"), "Probability lesson sections preserve their discipline-owned labels and counts");
assert.ok(!probability.includes('className="mt-6 flex flex-wrap gap-1 border-b border-gold/15" role="tablist"'), "Probability does not retain a parallel hand-built section tablist");
const keyboardSelections = [];
const keyboardTabs = createStudyModeTabs(h, {
  items: [
    { id: "one", label: "One" },
    { id: "two", label: "Two" },
    { id: "three", label: "Three" },
    { id: "four", label: "Four" },
  ],
  activeId: "one",
  onSelect: (id) => keyboardSelections.push(id),
});
function pressTab(index, key) {
  let focused = -1;
  let defaultPrevented = false;
  keyboardTabs.children[index].props.onKeyDown({
    key,
    preventDefault: () => { defaultPrevented = true; },
    currentTarget: {
      parentElement: {
        querySelectorAll: () => keyboardTabs.children.map((_, i) => ({ focus: () => { focused = i; } })),
      },
    },
  });
  return { focused, defaultPrevented };
}
assert.deepEqual(pressTab(0, "ArrowLeft"), { focused: 3, defaultPrevented: true }, "ArrowLeft wraps from first to last");
assert.deepEqual(pressTab(3, "ArrowRight"), { focused: 0, defaultPrevented: true }, "ArrowRight wraps from last to first");
assert.deepEqual(pressTab(2, "Home"), { focused: 0, defaultPrevented: true }, "Home focuses first tab");
assert.deepEqual(pressTab(0, "End"), { focused: 3, defaultPrevented: true }, "End focuses last tab");
assert.deepEqual(pressTab(1, "Escape"), { focused: -1, defaultPrevented: false }, "unrelated keys are not intercepted");
assert.deepEqual(keyboardSelections, ["four", "one", "one", "four"], "keyboard navigation selects each focused tab");

const learnerCss = readFileSync(resolve(root, "shared/studies/learner-experience.css"), "utf8");
for (const selector of [
  ".learning-player-actions.actionbar", ".actionbar__side", ".actionbar__primary",
  ".learning-player-attempts__item", ".chapter-completion__button",
]) assert.ok(learnerCss.includes(selector), "shared learner styles include " + selector);
assert.ok(learnerCss.includes("grid-template-columns:minmax(0,1fr) minmax(180px,1.2fr) minmax(0,1fr)"), "question navigation keeps Previous, primary action and Next proportionate");
assert.ok(learnerCss.includes("@media (max-width:480px)"), "question navigation has a dedicated narrow-screen layout");

console.log("Shared study mode tabs: 35 assertions passed");

for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const coursePage = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  const heroDescription = coursePage.match(/<p className="mt-6 max-w-xl text-sm leading-7 text-dim md:text-base">([^<]+)<\/p>/);
  assert.ok(heroDescription, `${app} keeps its course introduction in the shared compact paragraph slot`);
  assert.ok(heroDescription[1].trim().length <= 100, `${app} course introduction stays under 100 characters so the Study workspace enters the first screen sooner`);
}

for (const [app, title] of [
  ["probability-source", "Probability"],
  ["linear-algebra-source", "Linear Algebra"],
  ["logical-reasoning-source", "Logical Reasoning"],
]) {
  const page = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  assert.ok(page.includes(`<h1 className="serif max-w-3xl text-4xl leading-[1.1] text-parchment sm:text-5xl md:text-7xl">${title}</h1>`), `${app} uses the discipline name as its course heading`);
  assert.ok(!page.includes("Learn the laws<br/>") && !page.includes("Learn the language<br/>"), `${app} removes the oversized two-line marketing slogan`);
  assert.ok(!page.includes("Study workspace"), `${app} does not add a redundant Study workspace label`);
  const studies = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  const heroStart = studies.indexOf('<section id="overview"');
  const heroEnd = studies.indexOf("</section>", heroStart);
  const hero = studies.slice(heroStart, heroEnd);
  assert.ok(!hero.includes("Active discipline") && !hero.includes("learning route"), `${app} keeps internal route metadata out of the learner introduction`);
  assert.ok(!hero.includes('<div className="eyebrow">Studies &amp; Disciplines</div>'), `${app} does not repeat the Studies breadcrumb inside its hero`);
}

for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const practice = readFileSync(resolve(root, app, "app/components/Practice.tsx"), "utf8");
  assert.ok(practice.includes('data-study-review-menu="true"'), `${app} groups secondary review destinations in one disclosure`);
  assert.ok(practice.includes('{view === "topics" && <h3 className="text-sm font-semibold text-body">Questions by chapter</h3>}'), `${app} keeps a heading only when chapter browsing is active`);
  assert.ok(!practice.includes('pool.length} available ·'), `${app} removes the duplicate question count above the question-bank panel`);
  assert.ok(!practice.includes('Filter, sort and reopen questions from this learning set.'), `${app} removes generic helper copy that repeats the question-bank purpose`);

  assert.ok(practice.includes("Browse chapters"), `${app} keeps chapter browsing reachable without a peer navigation row`);
  assert.ok(practice.includes("w-full min-w-0 items-center justify-between") && practice.includes("sm:w-auto sm:shrink-0 sm:justify-start"), `${app} gives the Filter & sort control a full-width mobile anchor and a compact desktop row`);

  assert.ok(!practice.includes('aria-label="What to practise"'), `${app} does not duplicate chapter browsing with a separate scope selector`);
  assert.ok(!practice.includes('aria-label="Topic"'), `${app} does not duplicate chapter browsing with a second Topic dropdown`);
  assert.ok(practice.includes("const queuePool = pool;"), `${app} player queue uses the full selected scope after topic dropdown removal`);
  assert.ok(practice.includes('data-study-filter-menu="true"'), `${app} tucks secondary filters and sorting into one disclosure`);
  assert.ok(practice.includes("Filter &amp; sort"), `${app} exposes one compact filter action`);
  assert.ok(practice.includes('aria-label="Retry question"') && practice.includes('actionbar__primary'), `${app} keeps retry visually concise with an explicit accessible name`);
  assert.ok(practice.includes('className="learning-player-attempts"') && practice.includes('learning-player-attempts__item'), `${app} presents attempt history as compact metadata`);
  assert.ok(practice.includes('actionbar__side') && practice.includes('actionbar__primary'), `${app} separates secondary navigation from the primary action`);
  const chapterPage = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  assert.ok(chapterPage.includes('className="chapter-completion"') && chapterPage.includes('chapter-completion__button'), `${app} renders chapter completion as a compact action`);
  assert.ok(practice.includes('w-72 max-w-[calc(100vw-2rem)]'), `${app} keeps the filter disclosure within narrow viewports`);
  const filterDisclosureStart = practice.indexOf('data-study-filter-menu="true"');
  const filterDisclosureEnd = practice.indexOf("</details>", filterDisclosureStart);
  assert.ok(filterDisclosureStart >= 0 && filterDisclosureEnd > filterDisclosureStart, `${app} keeps filter controls inside the disclosure`);
  const filterDisclosure = practice.slice(filterDisclosureStart, filterDisclosureEnd);
  assert.ok(filterDisclosure.includes('aria-label="Attempt status"') && filterDisclosure.includes('aria-label="Difficulty"') && filterDisclosure.includes('aria-label="Sort"'), `${app} retains accessible labels for every filter`);
  assert.ok(!practice.includes('className="study-utility-toolbar"'), `${app} removes the always-visible filter and sort rows`);
  assert.ok(practice.includes('const activeControlCount = Number(status !== "all") + Number(diff !== "all") + Number(sort !== "order");'), `${app} counts status, difficulty and sorting independently in the disclosure summary`);
  assert.ok(!practice.includes("Hide Attempted"), `${app} does not expose a second control equivalent to Attempt status = Unattempted`);
  assert.ok(practice.includes('view !== "saved" &&') && practice.includes('view !== "mistakes" &&') && practice.includes('view !== "history" &&'), `${app} hides the Review destination for the view already open`);

  assert.ok(practice.includes('view === "topics"'), `${app} renders the chapter-organised question view`);
  assert.ok(practice.includes('open(questions.map((item) => item.key), index, "topics")'), `${app} opens each chapter question in its complete chapter queue`);
  assert.ok(practice.includes("practiceQueue.map((x) => x.key)"), `${app} builds practice queues independently of the filtered display list`);
  assert.ok(!practice.includes("createStudyUtilityNav"), `${app} does not restore the six-item peer navigation`);
  assert.ok(!practice.includes("floating-analysis"), `${app} keeps the floating Analysis control out of the focused question list`);
  assert.ok(!practice.includes("StatsPanel"), `${app} keeps dashboard progress out of the question workspace`);
}


const probabilityPage = readFileSync(resolve(root, "probability-source/app/page.tsx"), "utf8");
assert.ok(probabilityPage.includes('label: "Lesson sections"'), "Probability retains its four accessible in-chapter modes");
assert.ok(probabilityPage.includes("items: SECTIONS.map((sec) => ({"), "Probability keeps discipline-owned lesson mode labels");
assert.ok(!probabilityPage.includes('aria-label="Probability page navigation"'), "Probability removes the duplicated Learn / Practice / Progress shortcut row");
assert.ok(!probabilityPage.includes(">The Archive</button>"), "Probability does not expose the old competing Archive navigation");
assert.ok(!probabilityPage.includes(">Experiment</button>"), "Simulations remain a secondary destination rather than primary navigation");
const probabilityPractice = readFileSync(resolve(root, "probability-source/app/components/Practice.tsx"), "utf8");
assert.ok(probabilityPractice.includes('data-study-review-menu="true"'), "Probability groups secondary review destinations in one disclosure");
assert.ok(probabilityPractice.includes("Review"), "Probability exposes the compact Review action");
assert.ok(!probabilityPractice.includes("createStudyUtilityNav"), "Probability practice does not render the six peer utility destinations");

for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const page = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  assert.ok(!page.includes("page navigation"), `${app} does not repeat Learn / Practice / Progress in a second header row`);
for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const practicePage = readFileSync(resolve(root, app, "app/practice/page.tsx"), "utf8");
  assert.ok(!practicePage.includes('aria-label="Breadcrumb"'), `${app} does not repeat its Studies route beneath the dedicated Question Bank header`);
}
  assert.ok(!page.includes('label: "Topic map"'), `${app} keeps one chapter-navigation surface instead of a duplicate Topic map`);
  assert.ok(!page.includes("Browse course outline"), `${app} does not repeat the chapter outline action at the page bottom`);
  assert.equal((page.match(/createStudyWorkspaceMenu\(/g) ?? []).length, 1, `${app} exposes one compact primary/More workspace navigation`);
  assert.ok(page.includes('<div className="mb-3 flex justify-end">'), `${app} keeps only the compact workspace controls above the lesson`);
  assert.ok(!page.includes('<div className="eyebrow mb-3">Study workspace</div>'), `${app} does not repeat the Study workspace heading below the course title`);
  assert.ok(!page.includes('<h2 className="serif text-3xl md:text-4xl">Study</h2>'), `${app} does not spend a second heading on the already-selected course`);
  assert.ok(!page.includes('id: "archive", label: "Lessons"') && !page.includes('id: "analysis", label: "Progress"') && !page.includes('id: "experiment", label: "Experiments"'), `${app} does not render three equally prominent top-level workspace tabs`);
  assert.ok(!page.includes("Explore a simulation") && !page.includes("Explore a 2×2 matrix") && !page.includes("Explore a truth table"), `${app} does not repeat the Experiments destination in its hero`);
}


for (const [app, label] of [
  ["probability-source", "Probability"],
  ["linear-algebra-source", "Linear Algebra"],
  ["logical-reasoning-source", "Logical Reasoning"],
]) {
  const page = readFileSync(resolve(root, app, "app/page.tsx"), "utf8");
  assert.equal((page.match(/>Continue learning/g) ?? []).length, 1, `${label} has one continue-learning action`);
  assert.ok(!page.includes("learner-record"), `${label} uses the canonical Progress tab instead of a second progress panel in the hero`);
  assert.ok(page.includes("md:grid-cols-1") && !page.includes("md:grid-cols-[1.3fr_.7fr]"), `${label} uses the full compact hero width after the duplicate progress panel is removed`);
  assert.ok(!page.includes("Previous</button>") && !page.includes("Next chapter →"), `${label} keeps chapter selection in one navigator instead of repeating it at the bottom of every lesson`);

  const studies = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  const heroStart = studies.indexOf('<section id="overview"');
  const heroEnd = studies.indexOf("</section>", heroStart);
  assert.ok(heroStart >= 0 && heroEnd > heroStart, `${label} has a bounded course introduction`);
  const hero = studies.slice(heroStart, heroEnd);
  assert.ok(!hero.includes("<Link") && !hero.includes("<a "), `${label} introduction contains no shortcut buttons duplicating the navigation cards below`);
  assert.ok(!studies.includes('href="/">← Limitless</a>'), `${label} does not repeat the Limitless destination in both header and breadcrumb`);
  const practiceCardStart = studies.indexOf('<article id="practice"');
  const practiceCardEnd = studies.indexOf("</article>", practiceCardStart);
  const practiceCard = studies.slice(practiceCardStart, practiceCardEnd);
  assert.equal(practiceCard.split('href="/practice/').length - 1, 1, `${label} has one question-bank action on its Studies landing page`);
  assert.ok(!practiceCard.includes("Topic-wise questions") && !practiceCard.includes("Bookmarked questions") && !practiceCard.includes("My mistakes") && !practiceCard.includes("Test history"), `${label} does not duplicate internal Practice/Review navigation on the Studies landing page`);
  assert.ok(practiceCard.includes("Browse chapters") || practiceCard.includes("Open question bank"), `${label} presents one clear entry point to the full question workspace`);

}


const calculusPage = readFileSync(resolve(root, "calculus/index.html"), "utf8");
assert.ok(!calculusPage.includes('id="calculus-previous"'), "Calculus renders one previous/next lesson control pair");
assert.ok(!calculusPage.includes('id="calculus-next"'), "Calculus removes the duplicate controls above the lesson");
assert.equal((calculusPage.match(/id="calculus-previous-bottom"/g) ?? []).length, 1, "Calculus keeps one previous-lesson action after the content");
assert.equal((calculusPage.match(/id="calculus-next-bottom"/g) ?? []).length, 1, "Calculus keeps one next-lesson action after the content");

const gameTheoryPage = readFileSync(resolve(root, "game-theory/index.html"), "utf8");
assert.ok(gameTheoryPage.includes('id="topic-nav"'), "Game Theory retains its searchable topic navigator");
assert.ok(!gameTheoryPage.includes('id="previous-topic"') && !gameTheoryPage.includes('id="next-topic"'), "Game Theory does not duplicate topic selection with a second previous/next control pair");


const statisticsPage = readFileSync(resolve(root, "statistics-source/app/page.tsx"), "utf8");
assert.ok(!statisticsPage.includes("Start with chapter 1"), "Statistics does not duplicate the first chapter link above its chapter list");
assert.ok(statisticsPage.includes('aria-labelledby="statistics-chapters-title"'), "the Statistics course root owns the canonical chapter navigator");
assert.equal(statisticsPage.split("statisticsChapters.map(").length - 1, 1, "Statistics renders its chapter list once");
assert.ok(!statisticsPage.includes('href="/studies/">Statistics overview</Link>'), "the Statistics course root does not link back to a second page with a duplicate chapter list");
const statisticsStudiesPage = readFileSync(resolve(root, "statistics-source/app/studies/page.tsx"), "utf8");
assert.ok(!statisticsStudiesPage.includes('aria-labelledby="statistics-chapters-title"'), "Statistics Studies does not render a second chapter list");
assert.ok(!statisticsStudiesPage.includes("statisticsChapters.map"), "chapter selection remains on the course root only");
assert.equal((statisticsStudiesPage.match(/className="statistics-studies-open"/g) ?? []).length, 1, "Statistics Studies exposes one entry into the course workspace");
assert.ok(statisticsStudiesPage.includes('href="/#continue-learning"'), "Statistics Studies provides one route back to the global Studies directory");
assert.equal((statisticsStudiesPage.match(/href="\/#continue-learning"/g) ?? []).length, 1, "Statistics Studies keeps its global return route once");
assert.ok(statisticsStudiesPage.includes('href="/"'), "the Statistics entry point opens its canonical course workspace");
const statisticsStyles = readFileSync(resolve(root, "statistics-source/app/statistics-reader.css"), "utf8");
assert.ok(statisticsStyles.includes(".statistics-studies-open"), "the Statistics workspace entry uses a dedicated compact action style");


for (const [app, progressClass] of [
  ["probability-source", "probability-studies-progress"],
  ["linear-algebra-source", "algebra-studies-progress"],
  ["logical-reasoning-source", "reasoning-studies-progress"],
]) {
  const studies = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  const disclosureStart = studies.indexOf('<details className="study-progress-disclosure');
  const panelStart = studies.indexOf(`<section className="${progressClass}`, disclosureStart);
  const disclosureEnd = studies.indexOf("</details>", panelStart);
  assert.ok(disclosureStart >= 0 && panelStart > disclosureStart && disclosureEnd > panelStart, `${app} keeps detailed progress available inside a collapsed disclosure`);
  assert.ok(studies.slice(disclosureStart, disclosureEnd).includes("Study progress"), `${app} labels the progressive disclosure clearly`);
  assert.ok(!studies.slice(studies.indexOf("</section>", disclosureEnd), studies.length).includes(`<section className="${progressClass}`), `${app} does not render a second always-open progress panel`);
}


for (const path of ["calculus/index.html", "game-theory/index.html", "combinatorics/index.html", "guesstimation/index.html"]) {
  const source = readFileSync(resolve(root, path), "utf8");
  assert.ok(!source.includes("← All studies"), `${path} uses the global Study navigation instead of a duplicate sidebar back button`);
  assert.ok(!source.includes('<a href="../">Limitless</a>'), `${path} does not duplicate the Limitless brand link in its breadcrumb`);
  assert.ok(!source.includes('<a href="../#continue-learning">Studies &amp; Disciplines</a>'), `${path} does not repeat the Study destination in its breadcrumb`);
}
for (const path of ["combinatorics/index.html", "guesstimation/index.html"]) {
  const source = readFileSync(resolve(root, path), "utf8");
  assert.match(source, /<a href="\.\.\/tools\/lectern\/">Lectern<\/a>/, `${path} retains the canonical Lectern link in global navigation`);
}


for (const app of ["linear-algebra-source", "logical-reasoning-source"]) {
  const studies = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  const header = studies.slice(studies.indexOf("<header"), studies.indexOf("</header>") + "</header>".length);
  assert.equal((header.match(/href="\/"/g) ?? []).length, 1, `${app} has only one global-home destination in its header`);
  assert.ok(!header.includes('aria-label="Course navigation"'), `${app} does not repeat the global-home destination as a Course link`);
}


const probabilitySiteHeader = readFileSync(resolve(root, "probability-source/app/components/SiteHeader.tsx"), "utf8");
assert.ok(probabilitySiteHeader.includes('current === "practice" ? LOCAL_LINKS : []'), "Probability Studies removes its redundant local self-link destination");
assert.ok(probabilitySiteHeader.includes("(localNav.length > 0 || children) &&"), "the Probability section row renders only when useful local destinations or page controls exist");
assert.ok(probabilitySiteHeader.includes('{ id: "practice", label: "Question bank", href: "/practice/" }'), "Probability Question Bank retains its current-page local navigation on the Question Bank route");

assert.ok(!probabilitySiteHeader.includes('{ id: "course", label: "Course", href: "/" }'), "Probability does not repeat the course root as both a local Course link and the brand destination");
for (const app of ["probability-source", "linear-algebra-source", "logical-reasoning-source"]) {
  const studies = readFileSync(resolve(root, app, "app/studies/page.tsx"), "utf8");
  assert.ok(!studies.includes("Open full ") && !studies.includes(" archive →"), `${app} does not repeat the course-home action in a footer`);
}
const logicalOfflineAudit = readFileSync(resolve(root, "tools/typing-next-source/scripts/audit-logical-reasoning-offline.mjs"), "utf8");
assert.ok(logicalOfflineAudit.includes('getByRole("button", { name: "Browse chapters" })'), "Logical Reasoning offline audit enters the chapter navigator");
assert.ok(logicalOfflineAudit.includes('getByRole("button", { name: "All questions" })'), "Logical Reasoning offline audit opens the full question pool through chapter navigation");
assert.ok(!logicalOfflineAudit.includes('getByLabel("What to practise")'), "Logical Reasoning offline audit does not depend on the removed scope dropdown");

const offlineIntroAudit = readFileSync(resolve(root, "tools/typing-next-source/scripts/audit-offline-lesson.mjs"), "utf8");
assert.ok(offlineIntroAudit.includes("async function assertCompactIntro"), "Probability and Linear Algebra offline acceptance measures compact intro layout");
assert.ok(offlineIntroAudit.includes('width: 1280, height: 900') && offlineIntroAudit.includes('width: 390, height: 844'), "Probability and Linear Algebra compact intro checks run at desktop and mobile widths");
assert.ok(offlineIntroAudit.includes("desktop Studies intro") && offlineIntroAudit.includes("mobile Studies intro"), "both course-root and Studies landing intros are checked on desktop and mobile");
const reasoningIntroAudit = readFileSync(resolve(root, "tools/typing-next-source/scripts/audit-logical-reasoning-offline.mjs"), "utf8");
assert.ok(reasoningIntroAudit.includes("async function assertCompactIntro"), "Logical Reasoning offline acceptance measures compact intro layout");
assert.ok(reasoningIntroAudit.includes('width: 1280, height: 900') && reasoningIntroAudit.includes('width: 390, height: 844'), "Logical Reasoning compact intro checks run at desktop and mobile widths");
assert.ok(reasoningIntroAudit.includes("desktop Studies intro") && reasoningIntroAudit.includes("mobile Studies intro"), "Logical Reasoning course-root and Studies landing intros are checked on desktop and mobile");

const calculusReader = readFileSync(resolve(root, "calculus/index.html"), "utf8");
assert.ok(!calculusReader.includes('id="calculus-next"') && !calculusReader.includes('id="calculus-previous"'), "Calculus has no duplicate lesson-navigation row above its content");
assert.equal((calculusReader.match(/id="calculus-next-bottom"/g) ?? []).length, 1, "Calculus exposes one next-lesson action");
assert.equal((calculusReader.match(/id="calculus-previous-bottom"/g) ?? []).length, 1, "Calculus exposes one previous-lesson action");
const calculusAudit = readFileSync(resolve(root, "tooling/web-quality/audit-calculus.mjs"), "utf8");
assert.ok(calculusAudit.includes('#calculus-next-bottom') && calculusAudit.includes('#calculus-previous-bottom'), "Calculus browser audit targets the single remaining navigation row");
assert.ok(!calculusAudit.includes('page.locator("#calculus-next")') && !calculusAudit.includes('page.locator("#calculus-previous")'), "Calculus browser audit does not depend on removed duplicate controls");


const screenshotHelper = readFileSync(resolve(root, "tools/typing-next-source/scripts/study-workspace-screenshots.mjs"), "utf8");
assert.ok(screenshotHelper.includes("STUDY_WORKSPACE_SCREENSHOT_DIR"), "workspace screenshots are opt-in and do not create normal local-run output");
assert.ok(screenshotHelper.includes("page.screenshot"), "the existing Playwright acceptance suites preserve rendered screenshots");
assert.ok(screenshotHelper.includes("setStudyWorkspaceScreenshotTheme"), "screenshot capture exercises both persisted site themes");
const visualReviewAudits = [
  ["probability-source", "tools/typing-next-source/scripts/audit-offline-lesson.mjs"],
  ["linear-algebra-source", "tools/typing-next-source/scripts/audit-offline-lesson.mjs"],
  ["logical-reasoning-source", "tools/typing-next-source/scripts/audit-logical-reasoning-offline.mjs"],
  ["statistics-source", "tools/typing-next-source/scripts/audit-statistics-offline-chapter.mjs"],
];
for (const [app, auditPath] of visualReviewAudits) {
  const audit = readFileSync(resolve(root, auditPath), "utf8");
  assert.ok(audit.includes("createStudyWorkspaceScreenshotter"), `${app} browser acceptance preserves visual-review screenshots`);
  assert.ok(audit.includes('"studies-desktop-dark"') && audit.includes('"studies-mobile-dark"'), `${app} captures the Studies page at desktop and mobile widths`);
  assert.ok(audit.includes('"studies-desktop-light"') && audit.includes('"studies-mobile-light"'), `${app} captures the Studies page in both themes`);
  assert.ok(audit.includes('"course-desktop-dark"') && audit.includes('"course-mobile-dark"'), `${app} captures its main learning page at desktop and mobile widths`);
  if (app === "statistics-source") {
    assert.ok(audit.includes('"chapter-desktop-dark"') && audit.includes('"chapter-mobile-dark"'), "Statistics includes rendered chapter-reader screenshots");
  } else {
    assert.ok(audit.includes('"practice-desktop-dark"') && audit.includes('"practice-question-mobile-dark"'), `${app} includes the actual Practice workspace and mobile question player`);
    assert.ok(audit.includes('"practice-filter-desktop-light"') && audit.includes('"practice-filter-mobile-light"'), `${app} captures Filter & sort in the light theme at both viewport sizes`);
  }
}
for (const [app, workflowPath] of [
  ["probability", ".github/workflows/build-probability.yml"],
  ["linear algebra", ".github/workflows/build-linear-algebra.yml"],
  ["logical reasoning", ".github/workflows/build-logical-reasoning.yml"],
  ["statistics", ".github/workflows/build-statistics.yml"],
]) {
  const workflow = readFileSync(resolve(root, workflowPath), "utf8");
  assert.ok(workflow.includes("STUDY_WORKSPACE_SCREENSHOT_DIR"), `${app} build opts into visual-review screenshot capture`);
  assert.ok(workflow.includes("Upload " + (app === "linear algebra" ? "Linear Algebra" : app === "logical reasoning" ? "Logical Reasoning" : app[0].toUpperCase() + app.slice(1)) + " workspace screenshots"), `${app} build uploads screenshots as a review artifact`);
}

const learnerExperienceCss = readFileSync(resolve(root, "shared/studies/learner-experience.css"), "utf8");
assert.match(learnerExperienceCss, /:is\(\.probability-hero, \.algebra-hero, \.reasoning-hero\)\s*:is\(\.probability-hero-inner, \.algebra-hero-inner, \.reasoning-hero-inner\)\s*\{[^}]*min-height:\s*0\s*!important/s, "shared course-intro styles override the legacy 430px hero minimum");
assert.match(learnerExperienceCss, /:is\(\.probability-hero, \.algebra-hero, \.reasoning-hero\)[\s\S]*?font-size:\s*clamp\(1\.9rem, 3\.2vw, 2\.65rem\)\s*!important/s, "shared course-intro typography uses the tighter title scale");
assert.match(learnerExperienceCss, /:is\(\.probability-studies-page, \.algebra-studies-page, \.reasoning-studies-page\)[\s\S]*?font-size:\s*clamp\(1\.9rem, 2\.8vw, 2\.4rem\)\s*!important/s, "discipline landing intros use the tighter shared heading scale");

assert.ok(learnerExperienceCss.includes(".learning-player-actions.actionbar") && learnerExperienceCss.includes("grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr) minmax(0, 1fr)"), "the shared mobile player action bar reserves enough room for the answer action");
assert.ok(learnerExperienceCss.includes("position: static !important") && learnerExperienceCss.includes("inset: auto !important"), "the mobile answer bar stays in normal flow instead of covering the question");
assert.ok(learnerExperienceCss.includes("opacity: .82 !important"), "the disabled Check Answer action keeps readable contrast on mobile");
assert.ok(learnerExperienceCss.includes(".study-workspace-menu__primary"), "the primary Progress action has compact shared styling");
assert.ok(learnerExperienceCss.includes(".study-workspace-menu__options"), "secondary workspace views use the shared disclosure menu");
assert.ok(learnerExperienceCss.includes(".study-workspace-menu__more > summary"), "the More disclosure has a dedicated accessible control style");

assert.ok(statisticsStudiesPage.includes('className="studies-landing__hero"'), "Statistics keeps its dedicated Studies introduction");
assert.match(learnerExperienceCss, /main\.studies-landing \.studies-landing__hero\s*\{[^}]*min-height:\s*0\s*!important/s, "Statistics Studies overrides its old 270px hero minimum");
assert.match(learnerExperienceCss, /main\.studies-landing \.studies-landing__hero-mark\s*\{[^}]*width:\s*136px\s*!important/s, "Statistics Studies keeps the desktop decorative mark compact");
assert.match(learnerExperienceCss, /main\.studies-landing \.studies-landing__hero-mark\s*\{[^}]*display:\s*none\s*!important/s, "Statistics Studies hides its non-essential decorative mark on mobile");
assert.match(learnerExperienceCss, /html body\.mathematics-page \.mathematics-main \.mathematics-hero\s*\{[^}]*min-height:\s*0\s*!important/s, "Mathematics hub uses the same compact hero treatment");
assert.match(learnerExperienceCss, /html body\.mathematics-page \.mathematics-main \.mathematics-hero h1[\s\S]*?font-size:\s*clamp\(2rem, 3vw, 2\.6rem\)\s*!important/s, "Mathematics hub uses the compact shared heading scale");

const mathematicsHub = readFileSync(resolve(root, "mathematics/index.html"), "utf8");
assert.ok(mathematicsHub.includes("<!-- academic-breadcrumb:start -->") && mathematicsHub.includes("<!-- academic-breadcrumb:end -->"), "Mathematics preserves its generated academic-navigation contract");
const learnerExperience = readFileSync(resolve(root, "shared/studies/learner-experience.css"), "utf8");
assert.match(learnerExperience, /\.mathematics-page \.mathematics-breadcrumb\s*\{\s*display:\s*none/s, "Mathematics suppresses the redundant breadcrumb visually while preserving the generated route contract");
assert.ok(!mathematicsHub.includes('href="../#continue-learning">← Back to Studies &amp; Disciplines</a>'), "Mathematics does not repeat the global Study destination in its footer");
