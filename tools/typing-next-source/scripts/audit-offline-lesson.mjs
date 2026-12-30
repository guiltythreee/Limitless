import assert from "node:assert/strict";
import { createReadStream, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createStudyWorkspaceScreenshotter, setStudyWorkspaceScreenshotTheme } from "./study-workspace-screenshots.mjs";
const moduleName = process.env.OFFLINE_MODULE || "probability";
const moduleConfigs = {
  probability: { sourceDir: "probability-source", storageKey: "hc3-progress-v3", contentModule: "../../../probability-source/app/content/index.ts", questionsModule: "../../../probability-source/app/lib/questions.ts", exportModule: "../../../probability-source/app/lib/offline-export.ts", defaultLessonId: "sample-space", basePath: "/probability/", courseTitle: "Probability", courseHero: ".probability-hero-inner", studiesHero: ".probability-studies-hero" },
  "linear-algebra": { sourceDir: "linear-algebra-source", storageKey: "la-progress-v1", contentModule: "../../../linear-algebra-source/app/content/index.ts", questionsModule: "../../../linear-algebra-source/app/lib/questions.ts", exportModule: "../../../linear-algebra-source/app/lib/offline-export.ts", defaultLessonId: "vectors-linear-combinations", basePath: "/linear-algebra/", courseTitle: "Linear Algebra", courseHero: ".algebra-hero-inner", studiesHero: ".algebra-studies-hero" },
};
const config = moduleConfigs[moduleName];
assert.ok(config, "unsupported offline lesson module: " + moduleName);
const lessonId = process.env.OFFLINE_LESSON_ID || config.defaultLessonId;
const basePath = process.env.OFFLINE_BASE_PATH || config.basePath;
assert.ok(basePath.startsWith("/") && basePath.endsWith("/"), "offline lesson base path must be absolute and slash-terminated");
const [contentModule, questionsModule, exportModule] = await Promise.all([
  import(new URL(config.contentModule, import.meta.url).href),
  import(new URL(config.questionsModule, import.meta.url).href),
  import(new URL(config.exportModule, import.meta.url).href),
]);
const lessons = contentModule.lessons;
const grade = questionsModule.grade;
const createOfflineLessonHtml = exportModule.createOfflineLessonHtml;

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

async function assertCompactIntro(page, selector, label, { maxHeadingPx, maxPaddingPx }) {
  const metrics = await page.locator(selector).evaluate((element) => {
    const style = getComputedStyle(element);
    const heading = element.querySelector("h1");
    return {
      hasHeading: Boolean(heading),
      minHeight: style.minHeight,
      paddingTop: Number.parseFloat(style.paddingTop),
      paddingBottom: Number.parseFloat(style.paddingBottom),
      headingPx: heading ? Number.parseFloat(getComputedStyle(heading).fontSize) : 0,
    };
  });
  assert.ok(metrics.hasHeading, label + " has an introduction heading");
  assert.equal(metrics.minHeight, "0px", label + " does not retain a decorative minimum height");
  assert.ok(metrics.paddingTop <= maxPaddingPx && metrics.paddingBottom <= maxPaddingPx, label + " uses compact vertical padding");
  assert.ok(metrics.headingPx <= maxHeadingPx, label + " uses the compact shared heading scale");
}

async function assertNoHorizontalOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  assert.ok(
    metrics.document <= metrics.viewport + 1 && metrics.body <= metrics.viewport + 1,
    label + " must not create horizontal page overflow (viewport " + metrics.viewport +
      "px, document " + metrics.document + "px, body " + metrics.body + "px)",
  );
}

const captureScreenshot = createStudyWorkspaceScreenshotter(moduleName);
const lesson = lessons.find((item) => item.id === lessonId);
assert.ok(lesson && lesson.quiz.length > 0, moduleName + " selected lesson must include a complete theory/example/practice task");
const lessonQuestions = questionsModule.allQuestions.filter((question) => question.lessonId === lessonId);
assert.ok(lessonQuestions.length >= 2, moduleName + " queue acceptance requires at least two questions in the selected chapter");
const allQuestions = lessons.flatMap((current) => current.quiz.map((item) => ({ item, lessonId: current.id })));
const single = allQuestions.find(({ item }) => !item.numericAnswer && (item.answers?.length ?? 0) <= 1)?.item;
const sampleSingle = lesson.quiz.find((item) => !item.numericAnswer && (item.answers?.length ?? 0) <= 1);
assert.ok(sampleSingle, moduleName + " selected lesson must include a single-answer question");
const sampleSingleIndex = lesson.quiz.indexOf(sampleSingle);
const wrongSampleSingle = sampleSingle.options.findIndex((_, index) => index !== sampleSingle.answer);
assert.ok(wrongSampleSingle >= 0, "the selected lesson question needs a distractor");
const multi = allQuestions.find(({ item }) => (item.answers?.length ?? 0) > 1)?.item ?? {
  question: "Select both correct options.", options: ["A", "B", "C"], answer: 0, answers: [0, 2],
  explanation: "Both A and C are correct.",
};
const numeric = allQuestions.find(({ item }) => Boolean(item.numericAnswer))?.item ?? {
  question: "Enter the expected value.", options: [], answer: 0,
  numericAnswer: { value: 42, tolerance: 0.5, unit: "units" },
  explanation: "The target is 42 units.",
};
assert.ok(single, moduleName + " must provide a single-answer practice question");
assert.equal(grade(single, [single.answer]).status, "correct");

const mixedLesson = { ...lesson, quiz: [single, multi, numeric] };
const mixedHtml = createOfflineLessonHtml(mixedLesson, "offline-test", "2026-12-22T00:00:00.000Z");
assert.doesNotMatch(mixedHtml, /<script[^>]+src=/i, "offline HTML must not load an external script");
assert.doesNotMatch(mixedHtml, /<link[^>]+href=/i, "offline HTML must not load an external stylesheet");
assert.doesNotMatch(mixedHtml, /localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket|fetch\s*\(/i);
assert.ok(mixedHtml.length < 200_000, "a lesson pack should remain compact");

const directory = mkdtempSync(path.join(os.tmpdir(), "limitless-" + moduleName + "-offline-"));
const mixedFile = path.join(directory, "mixed-lesson.html");
writeFileSync(mixedFile, mixedHtml, "utf8");
const exportRoot = path.resolve(process.cwd(), config.sourceDir, "out");
const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf",
};
const server = createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname); }
  catch { response.writeHead(400).end("Bad request"); return; }
  const prefix = basePath;
  if (!pathname.startsWith(prefix)) { response.writeHead(404).end("Not found"); return; }
  const relative = pathname.slice(prefix.length) || "index.html";
  let target = path.resolve(exportRoot, relative);
  if (target !== exportRoot && !target.startsWith(exportRoot + path.sep)) {
    response.writeHead(403).end("Forbidden"); return;
  }
  try {
    if (statSync(target).isDirectory()) target = path.join(target, "index.html");
    const stat = statSync(target);
    if (!stat.isFile()) { response.writeHead(404).end("Not found"); return; }
    response.writeHead(200, {
      "content-type": mime[path.extname(target).toLowerCase()] || "application/octet-stream",
      "content-length": stat.size,
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    });
    createReadStream(target).pipe(response);
  } catch { response.writeHead(404).end("Not found"); }
});

await new Promise((resolve, reject) => {
  server.once("error", reject);
  server.listen(0, "127.0.0.1", resolve);
});
const address = server.address();
assert.ok(address && typeof address !== "string");
const origin = "http://127.0.0.1:" + address.port;
const browser = await chromium.launch({ headless: true });
try {
  const uiContext = await browser.newContext({ acceptDownloads: true });
  const uiPage = await uiContext.newPage();
  const pageErrors = [];
  uiPage.on("pageerror", (error) => pageErrors.push(error.message));
  await uiPage.addInitScript(({ storageKey, questionKey }) => {
    localStorage.setItem(storageKey, JSON.stringify({
      completed: [], tests: [],
      attempts: [{ id: "queue-filter-fixture", q: questionKey, picked: [], score: 1, status: "correct", ms: 0, ts: 1 }],
      rewardLedger: [], bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
    }));
  }, { storageKey: config.storageKey, questionKey: lessonQuestions[0].key });
  await uiPage.setViewportSize({ width: 1280, height: 900 });
  await uiPage.goto(origin + basePath + "?lesson=" + encodeURIComponent(lessonId));
  await uiPage.getByRole("heading", { name: lesson.title }).waitFor();
  if (moduleName === "probability") {
    await uiPage.setViewportSize({ width: 1440, height: 900 });
    const readingMetrics = await uiPage.locator(".probability-lesson-panel .measure").first().evaluate((element) => {
      const paragraph = element.querySelector(".theory p");
      return {
        measureWidth: element.getBoundingClientRect().width,
        paragraphWidth: paragraph?.getBoundingClientRect().width ?? 0,
      };
    });
    assert.ok(readingMetrics.measureWidth >= 900, "Probability theory uses the expanded 920px reading measure on desktop");
    assert.ok(readingMetrics.paragraphWidth >= 750, "Probability theory prose is allowed to use the wider reading measure");
    await uiPage.setViewportSize({ width: 1280, height: 900 });
  }
  await assertCompactIntro(uiPage, config.courseHero, moduleName + " desktop course intro", { maxHeadingPx: 56, maxPaddingPx: 30 });
  await captureScreenshot(uiPage, "course-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "course-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.goto(origin + basePath + "studies/");
  await uiPage.getByRole("heading", { name: config.courseTitle, exact: true }).waitFor();
  await assertCompactIntro(uiPage, config.studiesHero, moduleName + " desktop Studies intro", { maxHeadingPx: 48, maxPaddingPx: 26 });
  await captureScreenshot(uiPage, "studies-desktop-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "studies-desktop-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.setViewportSize({ width: 390, height: 844 });
  await uiPage.goto(origin + basePath + "?lesson=" + encodeURIComponent(lessonId));
  await uiPage.getByRole("heading", { name: lesson.title }).waitFor();
  await assertCompactIntro(uiPage, config.courseHero, moduleName + " mobile course intro", { maxHeadingPx: 42, maxPaddingPx: 18 });
  await captureScreenshot(uiPage, "course-mobile-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "course-mobile-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.goto(origin + basePath + "studies/");
  await uiPage.getByRole("heading", { name: config.courseTitle, exact: true }).waitFor();
  await assertCompactIntro(uiPage, config.studiesHero, moduleName + " mobile Studies intro", { maxHeadingPx: 40, maxPaddingPx: 18 });
  await captureScreenshot(uiPage, "studies-mobile-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "studies-mobile-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.setViewportSize({ width: 1280, height: 900 });
  await uiPage.goto(origin + basePath + "?lesson=" + encodeURIComponent(lessonId));
  await uiPage.getByRole("heading", { name: lesson.title }).waitFor();
  // The chapter navigator must open a published lesson in another sequence.
  const other = lessons.find((item) => item.rank !== lesson.rank);
  assert.ok(other, "the course must have another stage to navigate to");
  const courseNavigation = uiPage.locator('nav[data-study-topic-tree="true"]:visible');
  const otherSequence = courseNavigation.getByRole("button", {
    name: new RegExp("Sequence\\s+" + String(other.rank).padStart(2, "0")),
  });
  await otherSequence.click();
  await courseNavigation.getByRole("button", { name: other.title }).click();
  await uiPage.getByRole("heading", { name: other.title, exact: true }).waitFor();
  await uiPage.goto(origin + basePath + "?lesson=" + encodeURIComponent(lessonId));
  await uiPage.getByRole("heading", { name: lesson.title }).waitFor();
  await uiPage.getByRole("tab", { name: /^Practice/ }).click();
  const filterMenu = uiPage.locator('[data-study-filter-menu="true"]');
  await filterMenu.waitFor({ state: "visible" });
  const attemptFilter = filterMenu.getByLabel("Attempt status");
  const difficultyFilter = filterMenu.getByLabel("Difficulty");
  const sortFilter = filterMenu.getByLabel("Sort");
  await captureScreenshot(uiPage, "practice-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  assert.equal(await attemptFilter.isVisible(), false, "practice filters must be collapsed on entry");
  assert.equal(await difficultyFilter.isVisible(), false, "difficulty starts inside the collapsed disclosure");
  assert.equal(await sortFilter.isVisible(), false, "sorting starts inside the collapsed disclosure");
  await filterMenu.locator("summary").click();
  await captureScreenshot(uiPage, "practice-filter-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-filter-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  assert.equal(await filterMenu.locator("select").count(), 3, "status, difficulty and sorting stay available in one disclosure");
  const initialRows = uiPage.locator(".study-utility-list .study-utility-row--question");
  assert.equal(await initialRows.count(), lessonQuestions.length, "the selected chapter starts with its complete question list");
  await attemptFilter.selectOption("unattempted");
  await difficultyFilter.selectOption("medium");
  await sortFilter.selectOption("last-first");
  assert.match(await filterMenu.locator("summary").textContent(), /3/, "the disclosure counts active status, difficulty and sort independently");
  await difficultyFilter.selectOption("all");
  assert.match(await filterMenu.locator("summary").textContent(), /2/, "clearing difficulty removes exactly one active-control count");
  const filteredRows = uiPage.locator(".study-utility-list .study-utility-row--question");
  assert.equal(await filteredRows.count(), lessonQuestions.length - 1, "the attempted question is hidden while all unattempted chapter questions remain visible");
  await filterMenu.locator("summary").click();
  assert.equal(await attemptFilter.isVisible(), false, "closing the disclosure hides its controls");

  await filteredRows.first().click();
  const filteredQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await filteredQueue.count(), lessonQuestions.length, "opening a filtered row keeps the complete selected chapter queue");
  let activeQueueItem = uiPage.locator('[data-learning-player-palette] button[aria-current="step"]');
  assert.equal(await activeQueueItem.getAttribute("aria-label"), "Question 2, unattempted", "the first visible row opens at its position in the full sorted queue");
  await captureScreenshot(uiPage, "practice-question-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-question-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  if (moduleName === "probability") {
    const desktopActionBar = uiPage.locator(".learning-player-actions.actionbar");
    const desktopDock = await desktopActionBar.evaluate((element) => {
      const dock = element.getBoundingClientRect();
      const panel = element.closest(".probability-lesson-panel").getBoundingClientRect();
      return {
        position: getComputedStyle(element).position,
        bottom: dock.bottom,
        left: dock.left,
        right: dock.right,
        viewportHeight: window.innerHeight,
        panelLeft: panel.left,
        panelRight: panel.right,
        panelBackdropFilter: getComputedStyle(element.closest(".probability-lesson-panel")).backdropFilter,
      };
    });
    assert.equal(desktopDock.position, "fixed", "Probability question navigation is fixed to the desktop viewport");
    assert.ok(Math.abs(desktopDock.bottom - desktopDock.viewportHeight) <= 5,
      "Probability question navigation is already visible at the viewport bottom without scrolling to it: " + JSON.stringify(desktopDock));
    assert.ok(desktopDock.left >= desktopDock.panelLeft - 5 && desktopDock.right <= desktopDock.panelRight + 5,
      "Probability question navigation stays within the lesson column instead of covering the chapter rail: " + JSON.stringify(desktopDock));
    await filteredQueue.first().click();
    await uiPage.locator(".learning-player-feedback").waitFor();
    const nextAfterReview = desktopActionBar.getByRole("button", { name: "Next" });
    assert.equal(await nextAfterReview.isVisible(), true, "Next remains visible alongside the submitted answer and explanation");
    await nextAfterReview.click();
    assert.equal(await activeQueueItem.getAttribute("aria-label"), "Question 2, unattempted",
      "the persistent Next action advances directly from a submitted review");
  }
  await filteredQueue.last().click();
  assert.equal(await activeQueueItem.getAttribute("aria-label"), `Question ${lessonQuestions.length}, unattempted`, "the final chapter question remains directly reachable from the player palette");
  let playerPosition = await uiPage.locator(".learning-player-meta > div").first().innerText();
  assert.match(playerPosition, new RegExp("^Q\\s+" + lessonQuestions.length + "\\b"), "the player reaches the final question in the complete queue");

  await uiPage.getByRole("button", { name: "Back to the list" }).click();
  await uiPage.getByRole("button", { name: "Browse chapters" }).click();
  const chapterSummary = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: lesson.title }).first();
  await chapterSummary.click();
  await captureScreenshot(uiPage, "practice-chapters-desktop-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-chapters-desktop-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  const chapterRows = chapterSummary.locator("xpath=..").locator("ol button");
  assert.equal(await chapterRows.count(), lessonQuestions.length, "the chapter list exposes every question in the selected chapter");
  await chapterRows.first().click();
  const topicQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await topicQueue.count(), lessonQuestions.length, "opening a topic-wise question loads the entire chapter queue");
  await topicQueue.last().click();
  activeQueueItem = uiPage.locator('[data-learning-player-palette] button[aria-current="step"]');
  assert.equal(await activeQueueItem.getAttribute("aria-label"), `Question ${lessonQuestions.length}, unattempted`, "topic-wise practice can reach the last question without losing the chapter queue");

  // Exercise the real practice workspace at a narrow viewport, not only the landing hero.
  await uiPage.setViewportSize({ width: 390, height: 844 });
  await assertNoHorizontalOverflow(uiPage, moduleName + " mobile question player");
  const mobileActionBar = uiPage.locator(".learning-player-actions.actionbar");
  const mobileActionPosition = await mobileActionBar.evaluate(element => getComputedStyle(element).position);
  if (moduleName === "probability") {
    assert.equal(mobileActionPosition, "fixed", "Probability question navigation remains fixed to the mobile viewport");
    const contentPaddingBottom = await uiPage.locator('[data-learning-player-content="true"]').evaluate(element => Number.parseFloat(getComputedStyle(element).paddingBottom));
    assert.ok(contentPaddingBottom >= 100, "Probability question content reserves space below the explanation for the fixed navigation dock");
    const viewportHeight = await uiPage.evaluate(() => window.innerHeight);
    const beforeScrollDock = await mobileActionBar.boundingBox();
    assert.ok(beforeScrollDock && Math.abs(beforeScrollDock.y + beforeScrollDock.height - viewportHeight) <= 5,
      "Probability Previous / Next actions are visible at the mobile viewport bottom without scrolling to them");
    await uiPage.evaluate(() => window.scrollBy(0, 120));
    await uiPage.waitForTimeout(50);
    const afterScrollDock = await mobileActionBar.boundingBox();
    assert.ok(afterScrollDock && Math.abs(afterScrollDock.y + afterScrollDock.height - viewportHeight) <= 5,
      "Probability question navigation stays fixed while the learner scrolls through the explanation");
  } else {
    assert.equal(mobileActionPosition, "static", "the mobile player action bar remains in document flow");
    await mobileActionBar.scrollIntoViewIfNeeded();
  }
  const mobileQuestionPrompt = uiPage.locator('[data-learning-player-content="true"] .qtext').first();
  await mobileQuestionPrompt.evaluate(element => element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" }));
  const mobileActionBounds = await mobileActionBar.boundingBox();
  const mobilePromptBounds = await mobileQuestionPrompt.boundingBox();
  assert.ok(mobileActionBounds && mobilePromptBounds
      && mobilePromptBounds.y >= 0
      && mobilePromptBounds.y + mobilePromptBounds.height <= mobileActionBounds.y,
    moduleName + " mobile action bar must remain below the visible question prompt rather than cover it: "
      + JSON.stringify({ mobileActionBounds, mobilePromptBounds }));
  const disabledCheckAnswer = mobileActionBar.getByRole("button", { name: "Check Answer" });
  assert.equal(await disabledCheckAnswer.evaluate(element => getComputedStyle(element).opacity), "0.82",
    "the disabled mobile Check Answer control retains readable opacity before an answer is selected");
  await captureScreenshot(uiPage, "practice-question-mobile-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  assert.equal(await disabledCheckAnswer.evaluate(element => getComputedStyle(element).opacity), "0.82",
    "light theme keeps the same readable disabled-action opacity");
  await captureScreenshot(uiPage, "practice-question-mobile-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.getByRole("button", { name: "Back to the list" }).click();
  const mobileChapterSummary = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: lesson.title }).first();
  if (!(await mobileChapterSummary.evaluate((summary) => summary.parentElement?.hasAttribute("open")))) {
    await mobileChapterSummary.click();
  }
  const mobileChapterRows = mobileChapterSummary.locator("xpath=..").locator("ol button");
  assert.equal(await mobileChapterRows.count(), lessonQuestions.length, "mobile chapter browsing exposes every question");
  await assertNoHorizontalOverflow(uiPage, moduleName + " mobile chapter list");
  await captureScreenshot(uiPage, "practice-chapters-mobile-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-chapters-mobile-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await mobileChapterRows.last().click();
  const mobileTopicQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await mobileTopicQueue.count(), lessonQuestions.length, "mobile topic practice keeps the complete chapter queue");
  await mobileTopicQueue.last().click();
  const mobileActiveQueueItem = uiPage.locator('[data-learning-player-palette] button[aria-current="step"]');
  assert.equal(await mobileActiveQueueItem.getAttribute("aria-label"), `Question ${lessonQuestions.length}, unattempted`, "the final chapter question remains reachable on mobile");
  await assertNoHorizontalOverflow(uiPage, moduleName + " mobile topic player");

  await uiPage.getByRole("button", { name: "Back to the list" }).click();
  await uiPage.getByRole("button", { name: "All questions" }).click();
  const mobileFilterMenu = uiPage.locator('[data-study-filter-menu="true"]');
  await mobileFilterMenu.locator("summary").click();
  assert.equal(await mobileFilterMenu.locator("select").count(), 3, "mobile filter disclosure retains all three controls");
  await captureScreenshot(uiPage, "practice-filter-mobile-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-filter-mobile-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  const mobileFilterBounds = await mobileFilterMenu.locator(":scope > div").boundingBox();
  assert.ok(mobileFilterBounds, "mobile filter disclosure panel is rendered");
  assert.ok(mobileFilterBounds.x >= 0 && mobileFilterBounds.x + mobileFilterBounds.width <= 390,
    "mobile filter disclosure stays within the viewport: " + JSON.stringify(mobileFilterBounds));
  await assertNoHorizontalOverflow(uiPage, moduleName + " mobile open filter menu");
  await mobileFilterMenu.locator("summary").click();
  await uiPage.getByRole("button", { name: "Browse chapters" }).click();
  const mobileChapterSummaryAgain = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: lesson.title }).first();
  if (!(await mobileChapterSummaryAgain.evaluate((summary) => summary.parentElement?.hasAttribute("open")))) {
    await mobileChapterSummaryAgain.click();
  }
  const mobileChapterRowsAgain = mobileChapterSummaryAgain.locator("xpath=..").locator("ol button");
  await mobileChapterRowsAgain.first().click();
  const mobileFinalQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await mobileFinalQueue.count(), lessonQuestions.length);
  await mobileFinalQueue.last().click();
  assert.equal(await uiPage.locator('[data-learning-player-palette] button[aria-current="step"]').getAttribute("aria-label"),
    `Question ${lessonQuestions.length}, unattempted`);
  await assertNoHorizontalOverflow(uiPage, moduleName + " mobile question player after filtering");
  await uiPage.setViewportSize({ width: 1280, height: 900 });

  await uiPage.getByRole("tab", { name: /^Learn/ }).click();
  const downloadButton = uiPage.getByRole("button", { name: "Download offline lesson for the current chapter" });
  await downloadButton.waitFor();
  const [download] = await Promise.all([uiPage.waitForEvent("download"), downloadButton.click()]);
  const downloadedFile = path.join(directory, "from-" + moduleName + "-ui.html");
  await download.saveAs(downloadedFile);
  const downloadedHtml = readFileSync(downloadedFile, "utf8");
  assert.doesNotMatch(downloadedHtml, /<script[^>]+src=/i);
  assert.doesNotMatch(downloadedHtml, /<link[^>]+href=/i);
  assert.doesNotMatch(downloadedHtml, /localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket|fetch\s*\(/i);
  assert.ok(downloadedHtml.length < 200_000);
  assert.ok(downloadedHtml.includes(escapeHtml(lesson.body[0])), "download must include the selected lesson theory");
  if (lesson.formulas.length) assert.ok(downloadedHtml.includes(escapeHtml(lesson.formulas[0].text)), "download must include the selected lesson formulas");
  if (lesson.examples.length) assert.ok(downloadedHtml.includes(escapeHtml(lesson.examples[0].title)), "download must include the selected lesson worked examples");
  if (moduleName === "linear-algebra") assert.match(downloadedHtml, /Matrix Lab/);
  assert.doesNotMatch(downloadedHtml, /"completed"|"attempts"|"bookmarks"|"userId"/i);
  const payloadMatch = downloadedHtml.match(/<script type="application\/json" id="offline-lesson-data">([\s\S]*?)<\/script>/);
  assert.ok(payloadMatch);
  const payload = JSON.parse(payloadMatch[1]);
  assert.equal(payload.lessonId, lessonId);
  assert.equal(payload.quiz.length, lesson.quiz.length);

  const offlineContext = await browser.newContext();
  await offlineContext.setOffline(true);
  const offlinePage = await offlineContext.newPage();
  const externalRequests = [];
  offlinePage.on("request", (request) => {
    if (/^https?:/i.test(request.url())) externalRequests.push(request.url());
  });
  await offlinePage.goto(pathToFileURL(downloadedFile).href);
  assert.equal(await offlinePage.evaluate(() => navigator.onLine), false);
  await offlinePage.locator("#lesson-theory").getByText(lesson.body[0], { exact: false }).waitFor();
  if (lesson.formulas.length) await offlinePage.locator("#lesson-formulas").getByText(lesson.formulas[0].text, { exact: false }).waitFor();
  if (lesson.examples.length) await offlinePage.locator("#lesson-examples").getByText(lesson.examples[0].title, { exact: false }).waitFor();

  const sampleQuestion = offlinePage.locator('[data-question-index="' + sampleSingleIndex + '"]');
  await sampleQuestion.locator("input").nth(wrongSampleSingle).check();
  await sampleQuestion.getByRole("button", { name: "Check answer" }).click();
  assert.match(await sampleQuestion.locator(".feedback").textContent(), /Not correct/);
  await sampleQuestion.getByRole("button", { name: "Try again" }).click();
  await sampleQuestion.locator("input").nth(sampleSingle.answer).check();
  await sampleQuestion.getByRole("button", { name: "Check answer" }).click();
  assert.match(await sampleQuestion.locator(".feedback").textContent(), /Correct/);
  assert.equal(await sampleQuestion.locator(".explanation").textContent(), sampleSingle.explanation);
  assert.equal(externalRequests.length, 0, "the actual file downloaded from the " + moduleName + " UI must work offline without network requests");

  const mixedContext = await browser.newContext();
  await mixedContext.setOffline(true);
  const mixedPage = await mixedContext.newPage();
  const mixedExternalRequests = [];
  mixedPage.on("request", (request) => {
    if (/^https?:/i.test(request.url())) mixedExternalRequests.push(request.url());
  });
  await mixedPage.goto(pathToFileURL(mixedFile).href);

  const multiBox = mixedPage.locator('[data-question-index="1"]');
  await multiBox.locator('input[type="checkbox"]').nth(multi.answers[0]).check();
  await multiBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await multiBox.locator(".feedback").textContent(), /Partially correct/);
  await multiBox.getByRole("button", { name: "Try again" }).click();
  for (const correctIndex of multi.answers) await multiBox.locator('input[type="checkbox"]').nth(correctIndex).check();
  await multiBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await multiBox.locator(".feedback").textContent(), /Correct/);

  const numericBox = mixedPage.locator('[data-question-index="2"]');
  await numericBox.getByLabel("Numeric answer").fill(String(numeric.numericAnswer.value + numeric.numericAnswer.tolerance + 1));
  await numericBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await numericBox.locator(".feedback").textContent(), /Not correct/);
  await numericBox.getByRole("button", { name: "Try again" }).click();
  await numericBox.getByLabel("Numeric answer").fill(String(numeric.numericAnswer.value));
  await numericBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await numericBox.locator(".feedback").textContent(), /Correct/);
  assert.equal(mixedExternalRequests.length, 0, "all grading modes must work without network requests");
  assert.deepEqual(pageErrors, [], "the live " + moduleName + " lesson page must not throw during download");

  console.log("PASS — " + moduleName + " Practice UI downloaded a complete lesson; theory, formulas, worked examples and single/multi/numeric grading work with networking disabled.");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
  rmSync(directory, { recursive: true, force: true });
}
