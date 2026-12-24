import assert from "node:assert/strict";
import { createReadStream, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createStudyWorkspaceScreenshotter, setStudyWorkspaceScreenshotTheme } from "./study-workspace-screenshots.mjs";
import { createOfflineQuestionSetHtml } from "../../../logical-reasoning-source/app/lib/offline-export.ts";
import { allQuestions, grade } from "../../../logical-reasoning-source/app/lib/questions.ts";
import { lessons } from "../../../logical-reasoning-source/app/content/index.ts";

const captureScreenshot = createStudyWorkspaceScreenshotter("logical-reasoning");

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

const lessonTitle = (id) => lessons.find((lesson) => lesson.id === id)?.title ?? id;
const firstLesson = lessons[0];
const firstLessonQuestions = allQuestions.filter((question) => question.lessonId === firstLesson.id);
assert.ok(firstLessonQuestions.length >= 2, "Logical Reasoning queue acceptance requires at least two questions in the first chapter");
const single = allQuestions.find((q) => !q.item.numericAnswer && (q.item.answers?.length ?? 0) <= 1);
const multi = allQuestions.find((q) => (q.item.answers?.length ?? 0) > 1);
const numeric = allQuestions.find((q) => Boolean(q.item.numericAnswer));
assert.ok(single, "Logical Reasoning must provide a single-answer question for the offline test.");
const singleWrongIndex = single.item.options.findIndex((_, index) => index !== single.item.answer);
assert.ok(singleWrongIndex >= 0, "single-answer fixture must have at least one incorrect option");
assert.equal(grade(single.item, [singleWrongIndex]).status, "incorrect");
assert.equal(grade(single.item, [single.item.answer]).status, "correct");

const makeQuestion = (q) => ({ ...q, lessonTitle: lessonTitle(q.lessonId) });
const multiQuestion = multi ? makeQuestion(multi) : {
  key: "offline-test-multi", lessonId: "offline-test", rank: 9, difficulty: "medium",
  lessonTitle: "Offline test fixture",
  item: { question: "Select both correct options.", options: ["A", "B", "C"], answer: 0, answers: [0, 1], explanation: "A and B are correct." },
};
const numericQuestion = numeric ? makeQuestion(numeric) : {
  key: "offline-test-numeric", lessonId: "offline-test", rank: 9, difficulty: "easy",
  lessonTitle: "Offline test fixture",
  item: { question: "Enter 42.", options: [], answer: 0, numericAnswer: { value: 42, tolerance: 0.01, unit: "units" }, explanation: "The target is 42." },
};
if (multiQuestion.item.answers?.length > 1) {
  assert.equal(grade(multiQuestion.item, [multiQuestion.item.answers[0]]).status, "partial");
  assert.equal(grade(multiQuestion.item, multiQuestion.item.answers).status, "correct");
}
const numericValue = numericQuestion.item.numericAnswer.value;
const numericTolerance = numericQuestion.item.numericAnswer.tolerance;
assert.equal(grade(numericQuestion.item, [numericValue + numericTolerance * 2]).status, "incorrect");
assert.equal(grade(numericQuestion.item, [numericValue + numericTolerance / 2]).status, "correct");
const selected = [makeQuestion(single), multiQuestion, numericQuestion];
const html = createOfflineQuestionSetHtml(selected, "Logical Reasoning offline acceptance", "2026-12-22T00:00:00.000Z");
assert.doesNotMatch(html, /<script[^>]+src=/i, "the exported file must not reference external scripts");
assert.doesNotMatch(html, /<link[^>]+href=/i, "the exported file must not reference external stylesheets");
assert.doesNotMatch(html, /localStorage|lr-progress-v1|supabase/i, "learner state must not enter the offline file");

const directory = mkdtempSync(path.join(os.tmpdir(), "limitless-logical-reasoning-offline-"));
const file = path.join(directory, "practice.html");
writeFileSync(file, html, "utf8");
const exportRoot = path.resolve(process.cwd(), "logical-reasoning-source/out");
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
  if (pathname === "/logical-reasoning") {
    response.writeHead(308, { location: "/logical-reasoning/" }).end();
    return;
  }
  const prefix = "/logical-reasoning/";
  if (!pathname.startsWith(prefix)) { response.writeHead(404).end("Not found"); return; }
  const relative = pathname.slice(prefix.length) || "index.html";
  let target = path.resolve(exportRoot, relative);
  if (target !== exportRoot && !target.startsWith(exportRoot + path.sep)) {
    response.writeHead(403).end("Forbidden");
    return;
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
  await uiPage.addInitScript((questionKey) => {
    localStorage.setItem("lr-progress-v1", JSON.stringify({
      completed: [], tests: [],
      attempts: [{ id: "queue-filter-fixture", q: questionKey, picked: [], score: 1, status: "correct", ms: 0, ts: 1 }],
      rewardLedger: [], bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
    }));
  }, firstLessonQuestions[0].key);
  await uiPage.setViewportSize({ width: 1280, height: 900 });
  await uiPage.goto(origin + "/logical-reasoning/");
  await uiPage.getByRole("heading", { name: lessons[0].title, exact: true }).waitFor();
  await assertCompactIntro(uiPage, ".reasoning-hero-inner", "Logical Reasoning desktop course intro", { maxHeadingPx: 56, maxPaddingPx: 30 });
  await captureScreenshot(uiPage, "course-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "course-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.goto(origin + "/logical-reasoning/studies/");
  await uiPage.getByRole("heading", { name: "Logical Reasoning", exact: true }).waitFor();
  await assertCompactIntro(uiPage, ".reasoning-studies-hero", "Logical Reasoning desktop Studies intro", { maxHeadingPx: 48, maxPaddingPx: 26 });
  await captureScreenshot(uiPage, "studies-desktop-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "studies-desktop-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.setViewportSize({ width: 390, height: 844 });
  await uiPage.goto(origin + "/logical-reasoning/");
  await uiPage.getByRole("heading", { name: lessons[0].title, exact: true }).waitFor();
  await assertCompactIntro(uiPage, ".reasoning-hero-inner", "Logical Reasoning mobile course intro", { maxHeadingPx: 42, maxPaddingPx: 18 });
  await captureScreenshot(uiPage, "course-mobile-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "course-mobile-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.goto(origin + "/logical-reasoning/studies/");
  await uiPage.getByRole("heading", { name: "Logical Reasoning", exact: true }).waitFor();
  await assertCompactIntro(uiPage, ".reasoning-studies-hero", "Logical Reasoning mobile Studies intro", { maxHeadingPx: 40, maxPaddingPx: 18 });
  await captureScreenshot(uiPage, "studies-mobile-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "studies-mobile-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await uiPage.setViewportSize({ width: 1280, height: 900 });
  await uiPage.goto(origin + "/logical-reasoning/");
  await uiPage.getByRole("heading", { name: lessons[0].title, exact: true }).waitFor();
  const other = lessons.find((item) => item.rank !== lessons[0].rank);
  assert.ok(other, "the course must have another chapter to navigate to");
  const courseNavigation = uiPage.locator('nav[data-study-topic-tree="true"]:visible');
  const otherSequence = courseNavigation.getByRole("button", {
    name: new RegExp("Sequence\\s+" + String(other.rank).padStart(2, "0")),
  });
  await otherSequence.click();
  await courseNavigation.getByRole("button", { name: other.title }).click();
  await uiPage.getByRole("heading", { name: other.title, exact: true }).waitFor();
  await uiPage.goto(origin + "/logical-reasoning/");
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
  assert.equal(await initialRows.count(), firstLessonQuestions.length, "the first chapter starts with its complete question list");
  await attemptFilter.selectOption("unattempted");
  await difficultyFilter.selectOption("medium");
  await sortFilter.selectOption("last-first");
  assert.match(await filterMenu.locator("summary").textContent(), /3/, "the disclosure counts active status, difficulty and sort independently");
  await difficultyFilter.selectOption("all");
  assert.match(await filterMenu.locator("summary").textContent(), /2/, "clearing difficulty removes exactly one active-control count");
  const filteredRows = uiPage.locator(".study-utility-list .study-utility-row--question");
  assert.equal(await filteredRows.count(), firstLessonQuestions.length - 1, "the attempted question is hidden while all unattempted chapter questions remain visible");
  await filterMenu.locator("summary").click();
  assert.equal(await attemptFilter.isVisible(), false, "closing the disclosure hides its controls");

  await filteredRows.first().click();
  const filteredQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await filteredQueue.count(), firstLessonQuestions.length, "opening a filtered row keeps the complete selected chapter queue");
  let activeQueueItem = uiPage.locator('[data-learning-player-palette] button[aria-current="step"]');
  assert.equal(await activeQueueItem.getAttribute("aria-label"), "Question 2, unattempted", "the first visible row opens at its position in the full sorted queue");
  await captureScreenshot(uiPage, "practice-question-desktop-dark");
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-question-desktop-light");
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await filteredQueue.last().click();
  assert.equal(await activeQueueItem.getAttribute("aria-label"), `Question ${firstLessonQuestions.length}, unattempted`, "the final chapter question remains directly reachable from the player palette");
  const playerPosition = await uiPage.locator(".learning-player-meta > div").first().innerText();
  assert.match(playerPosition, new RegExp("^Q\\s+" + firstLessonQuestions.length + "\\b"), "the player reaches the final question in the complete queue");

  await uiPage.getByRole("button", { name: "Back to the list" }).click();
  await uiPage.getByRole("button", { name: "Browse chapters" }).click();
  const chapterSummary = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: firstLesson.title }).first();
  await chapterSummary.click();
  await captureScreenshot(uiPage, "practice-chapters-desktop-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-chapters-desktop-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  const chapterRows = chapterSummary.locator("xpath=..").locator("ol button");
  assert.equal(await chapterRows.count(), firstLessonQuestions.length, "the chapter list exposes every question in the selected chapter");
  await chapterRows.first().click();
  const topicQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await topicQueue.count(), firstLessonQuestions.length, "opening a topic-wise question loads the entire chapter queue");
  await topicQueue.last().click();
  activeQueueItem = uiPage.locator('[data-learning-player-palette] button[aria-current="step"]');
  assert.equal(await activeQueueItem.getAttribute("aria-label"), `Question ${firstLessonQuestions.length}, unattempted`, "topic-wise practice can reach the last question without losing the chapter queue");

  // Check the practice list, chapter browser, filter overlay and player at phone width.
  await uiPage.setViewportSize({ width: 390, height: 844 });
  await assertNoHorizontalOverflow(uiPage, "Logical Reasoning mobile question player");
  const mobileActionBar = uiPage.locator(".learning-player-actions.actionbar");
  assert.equal(await mobileActionBar.evaluate(element => getComputedStyle(element).position), "static",
    "the mobile player action bar remains in document flow");
  await mobileActionBar.scrollIntoViewIfNeeded();
  const mobileActionBounds = await mobileActionBar.boundingBox();
  const mobilePromptBounds = await uiPage.locator('[data-learning-player-content="true"] .qtext').first().boundingBox();
  assert.ok(mobileActionBounds && mobilePromptBounds && mobileActionBounds.y >= mobilePromptBounds.y + mobilePromptBounds.height,
    "the mobile action bar must sit below the question prompt rather than cover it");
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
  const mobileChapterSummary = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: firstLesson.title }).first();
  if (!(await mobileChapterSummary.evaluate((summary) => summary.parentElement?.hasAttribute("open")))) {
    await mobileChapterSummary.click();
  }
  const mobileChapterRows = mobileChapterSummary.locator("xpath=..").locator("ol button");
  assert.equal(await mobileChapterRows.count(), firstLessonQuestions.length, "mobile chapter browsing exposes every Logical Reasoning question");
  await assertNoHorizontalOverflow(uiPage, "Logical Reasoning mobile chapter list");
  await captureScreenshot(uiPage, "practice-chapters-mobile-dark", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "light");
  await captureScreenshot(uiPage, "practice-chapters-mobile-light", { fullPage: true });
  await setStudyWorkspaceScreenshotTheme(uiPage, "dark");
  await mobileChapterRows.last().click();
  const mobileTopicQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await mobileTopicQueue.count(), firstLessonQuestions.length, "mobile topic practice keeps the complete chapter queue");
  await mobileTopicQueue.last().click();
  assert.equal(await uiPage.locator('[data-learning-player-palette] button[aria-current="step"]').getAttribute("aria-label"),
    `Question ${firstLessonQuestions.length}, unattempted`, "the final Logical Reasoning question remains reachable on mobile");
  await assertNoHorizontalOverflow(uiPage, "Logical Reasoning mobile topic player");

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
  await assertNoHorizontalOverflow(uiPage, "Logical Reasoning mobile open filter menu");
  await mobileFilterMenu.locator("summary").click();
  await uiPage.getByRole("button", { name: "Browse chapters" }).click();
  const mobileChapterSummaryAgain = uiPage.locator('[aria-label="Questions by chapter"] summary').filter({ hasText: firstLesson.title }).first();
  if (!(await mobileChapterSummaryAgain.evaluate((summary) => summary.parentElement?.hasAttribute("open")))) {
    await mobileChapterSummaryAgain.click();
  }
  const mobileChapterRowsAgain = mobileChapterSummaryAgain.locator("xpath=..").locator("ol button");
  await mobileChapterRowsAgain.first().click();
  const mobileFinalQueue = uiPage.locator('[data-learning-player-palette] button[aria-label^="Question "]');
  assert.equal(await mobileFinalQueue.count(), firstLessonQuestions.length);
  await mobileFinalQueue.last().click();
  assert.equal(await uiPage.locator('[data-learning-player-palette] button[aria-current="step"]').getAttribute("aria-label"),
    `Question ${firstLessonQuestions.length}, unattempted`);
  await assertNoHorizontalOverflow(uiPage, "Logical Reasoning mobile question player after filtering");
  await uiPage.setViewportSize({ width: 1280, height: 900 });

  await uiPage.getByRole("button", { name: "Back to the list" }).click();
  await uiPage.getByRole("button", { name: "All questions" }).click();

  const downloadButton = uiPage.getByRole("button", { name: "Download current question set for offline practice" });
  await downloadButton.waitFor();
  const [download] = await Promise.all([uiPage.waitForEvent("download"), downloadButton.click()]);
  const downloadedFile = path.join(directory, "from-practice-ui.html");
  await download.saveAs(downloadedFile);
  const downloadedHtml = readFileSync(downloadedFile, "utf8");
  assert.doesNotMatch(downloadedHtml, /<script[^>]+src=/i);
  assert.doesNotMatch(downloadedHtml, /<link[^>]+href=/i);
  assert.doesNotMatch(downloadedHtml, /localStorage|lr-progress-v1|supabase/i);
  const downloadedPayload = downloadedHtml.match(/<script type="application\/json" id="offline-question-data">([\s\S]*?)<\/script>/);
  assert.ok(downloadedPayload);
  const downloadedData = JSON.parse(downloadedPayload[1]);
  assert.ok(downloadedData.questions.length > 0, "the Practice button must export the selected question pool");
  assert.ok(downloadedHtml.length < 1_000_000, "the full question set should remain a small standalone file");

  await uiPage.getByRole("button", { name: "Browse chapters" }).click();
  await uiPage.getByRole("button", { name: "All questions" }).click();
  const [archiveDownload] = await Promise.all([uiPage.waitForEvent("download"), downloadButton.click()]);
  const archivePath = path.join(directory, "all-questions.html");
  await archiveDownload.saveAs(archivePath);
  const archiveHtml = readFileSync(archivePath, "utf8");
  assert.ok(archiveHtml.length < 1_000_000, "the full Logical Reasoning archive should remain a small standalone file");
  const archivePayload = archiveHtml.match(/<script type="application\/json" id="offline-question-data">([\s\S]*?)<\/script>/);
  assert.ok(archivePayload);
  const archiveData = JSON.parse(archivePayload[1]);
  assert.equal(archiveData.questions.length, allQuestions.length, "the archive option must export every stable question key");
  assert.equal(new Set(archiveData.questions.map((question) => question.key)).size, allQuestions.length, "the archive must not duplicate question keys");

  const uiOfflineContext = await browser.newContext();
  const uiOfflinePage = await uiOfflineContext.newPage();
  const uiExternalRequests = [];
  uiOfflinePage.on("request", (request) => {
    if (/^https?:/i.test(request.url())) uiExternalRequests.push(request.url());
  });
  await uiOfflinePage.goto(pathToFileURL(downloadedFile).href);
  await uiOfflineContext.setOffline(true);
  await uiOfflinePage.reload();
  assert.equal(await uiOfflinePage.evaluate(() => navigator.onLine), false);
  const firstItem = downloadedData.questions[0].item;
  if (firstItem.numericAnswer) {
    await uiOfflinePage.getByLabel("Numeric answer").fill(String(firstItem.numericAnswer.value));
  } else if ((firstItem.answers?.length ?? 0) > 1) {
    for (const correctIndex of firstItem.answers) await uiOfflinePage.locator("#options input").nth(correctIndex).check();
  } else {
    await uiOfflinePage.locator("#options input").nth(firstItem.answer).check();
  }
  await uiOfflinePage.getByRole("button", { name: "Check answer" }).click();
  assert.match(await uiOfflinePage.locator("#feedback").textContent(), /Correct/);
  assert.equal(uiExternalRequests.length, 0, "the file downloaded from the actual Practice UI must work without network requests");

  const context = await browser.newContext();
  const page = await context.newPage();
  const externalRequests = [];
  page.on("request", (request) => {
    if (/^https?:/i.test(request.url())) externalRequests.push(request.url());
  });
  await page.goto(pathToFileURL(file).href);
  assert.equal(await page.locator("#title").textContent(), "Logical Reasoning offline acceptance");

  await context.setOffline(true);
  await page.reload();
  assert.equal(await page.evaluate(() => navigator.onLine), false, "the browser must remain offline after reload");

  const singleCorrect = single.item.answer;
  const singleWrong = singleWrongIndex;
  await page.locator("#options input").nth(singleWrong).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  assert.match(await page.locator("#feedback").textContent(), /Not correct/);
  await page.getByRole("button", { name: "Try again" }).click();
  await page.locator("#options input").nth(singleCorrect).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  assert.match(await page.locator("#feedback").textContent(), /Correct/);
  assert.equal(await page.locator("#explanation").textContent(), single.item.explanation);

  await page.getByRole("button", { name: "Next" }).click();
  const multiCorrect = multiQuestion.item.answers?.length > 1 ? multiQuestion.item.answers : [multiQuestion.item.answer];
  await page.locator("#options input").nth(multiCorrect[0]).check();
  await page.getByRole("button", { name: "Check answer" }).click();
  if (multiQuestion.item.answers?.length > 1) {
    assert.match(await page.locator("#feedback").textContent(), /Partially correct/);
    await page.getByRole("button", { name: "Try again" }).click();
    for (const correctIndex of multiQuestion.item.answers) await page.locator("#options input").nth(correctIndex).check();
    await page.getByRole("button", { name: "Check answer" }).click();
    assert.match(await page.locator("#feedback").textContent(), /Correct/);
  } else {
    assert.match(await page.locator("#feedback").textContent(), /Correct/);
  }

  await page.getByRole("button", { name: "Next" }).click();
  await page.getByLabel("Numeric answer").fill(String(numericValue + numericTolerance * 2));
  await page.getByRole("button", { name: "Check answer" }).click();
  assert.match(await page.locator("#feedback").textContent(), /Not correct/);
  await page.getByRole("button", { name: "Try again" }).click();
  await page.getByLabel("Numeric answer").fill(String(numericValue + numericTolerance / 2));
  await page.getByRole("button", { name: "Check answer" }).click();
  assert.match(await page.locator("#feedback").textContent(), /Correct/);
  assert.equal(externalRequests.length, 0, "offline practice must not request external resources");
  console.log("PASS — Practice UI downloaded a real question set; the file reopened offline; single, multi-select and numeric grading passed.");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
  rmSync(directory, { recursive: true, force: true });
}
