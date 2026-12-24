import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createStudyWorkspaceScreenshotter, setStudyWorkspaceScreenshotTheme } from "./study-workspace-screenshots.mjs";

const repoRoot = process.cwd();
const exportRoot = path.resolve(repoRoot, "statistics-source/out");
const sharedRoot = path.resolve(repoRoot, "shared");
const tempRoot = mkdtempSync(path.join(os.tmpdir(), "limitless-statistics-offline-"));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
};

function resolveFile(root, pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(root, relative);
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  if (!existsSync(target) || !statSync(target).isFile()) return null;
  return target;
}

const server = createServer((request, response) => {
  const url = new URL(request.url || "/", "http://127.0.0.1");
  let file = null;
  if (url.pathname.startsWith("/shared/")) {
    file = resolveFile(sharedRoot, url.pathname.slice("/shared/".length));
  } else if (url.pathname.startsWith("/statistics/")) {
    file = resolveFile(exportRoot, url.pathname.slice("/statistics/".length));
  } else {
    // The same isolated server also serves the plain-HTML Mathematics directory
    // so the mobile navigation disclosure can be visually and interactively checked.
    file = resolveFile(repoRoot, url.pathname);
  }
  if (!file) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }
  response.writeHead(200, {
    "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream",
    "cache-control": "no-store",
  });
  if (request.method === "HEAD") response.end();
  else response.end(readFileSync(file));
});

await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const origin = "http://127.0.0.1:" + address.port;

const captureScreenshot = createStudyWorkspaceScreenshotter("statistics");
const captureMathematicsScreenshot = createStudyWorkspaceScreenshotter("mathematics");

function luminance(rgb) {
  const channels = rgb.match(/[0-9.]+/g)?.slice(0, 3).map(Number);
  assert.ok(channels?.length === 3, "computed color must be RGB: " + rgb);
  const linear = channels.map(value => {
    const channel = value / 255;
    return channel <= .04045 ? channel / 12.92 : ((channel + .055) / 1.055) ** 2.4;
  });
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}

function parseCssColor(color) {
  const values = color.match(/[0-9.]+/g)?.map(Number);
  assert.ok(values && values.length >= 3, "computed color must be RGB or RGBA: " + color);
  return {
    channels: values.slice(0, 3),
    alpha: values.length >= 4 ? values[3] : 1,
  };
}

function compositeCssColor(top, underneath) {
  const alpha = top.alpha + underneath.alpha * (1 - top.alpha);
  if (alpha <= 0) return { channels: [255, 255, 255], alpha: 1 };
  return {
    channels: top.channels.map((value, index) =>
      (value * top.alpha + underneath.channels[index] * underneath.alpha * (1 - top.alpha)) / alpha,
    ),
    alpha,
  };
}

/** Resolve translucent hover/selected fills over the actual ancestor surfaces. */
function effectiveBackgroundColor(background, ancestorBackgrounds) {
  let composite = { channels: [255, 255, 255], alpha: 1 };
  for (const layer of [...ancestorBackgrounds].reverse()) {
    composite = compositeCssColor(parseCssColor(layer), composite);
  }
  composite = compositeCssColor(parseCssColor(background), composite);
  const channels = composite.channels.map(value => Math.round(value));
  return `rgb(${channels[0]}, ${channels[1]}, ${channels[2]})`;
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

async function assertStatisticsLightHeroContrast(page, label) {
  const styles = await page.locator(".statistics-studies-page .studies-landing__hero").evaluate(hero => {
    const title = hero.querySelector("h1");
    const description = hero.querySelector("p");
    const action = hero.querySelector("a");
    return {
      background: getComputedStyle(hero).backgroundColor,
      title: getComputedStyle(title).color,
      description: getComputedStyle(description).color,
      action: getComputedStyle(action).color,
      actionBackground: getComputedStyle(action).backgroundColor,
    };
  });
  assert.equal(styles.background, "rgb(241, 246, 251)", label + " uses the explicit light hero surface");
  assert.ok(contrastRatio(styles.title, "rgb(242, 247, 252)") >= 7,
    label + " title contrast remains comfortably readable");
  assert.ok(contrastRatio(styles.description, "rgb(242, 247, 252)") >= 4.5,
    label + " description meets normal-text contrast");
  assert.ok(contrastRatio(styles.action, styles.actionBackground) >= 4.5,
    label + " primary action meets normal-text contrast");
}

const browser = await chromium.launch({ headless: true });

async function downloadChapter(chapterId) {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(origin + "/statistics/chapters/" + chapterId + "/", { waitUntil: "networkidle" });
  await page.getByText("Study offline", { exact: true }).click();
  await page.getByRole("link", { name: /Prepare a complete offline chapter/ }).click();
  await page.getByRole("heading", { name: chapterId === "chapter-01" ? "Descriptive Statistics and Heavy Tails" : "Maximum Likelihood Estimation", exact: true }).waitFor();
  const button = page.getByRole("button", { name: "Download complete chapter" });
  await button.waitFor();
  await page.waitForFunction(() => {
    const script = document.querySelector('script[data-offline-export-helper]');
    return Boolean(script && script.src.endsWith("/shared/offline/standalone-export.js"));
  });
  const [download] = await Promise.all([
    page.waitForEvent("download", { timeout: 30_000 }),
    button.click(),
  ]);
  const filePath = path.join(tempRoot, download.suggestedFilename());
  await download.saveAs(filePath);
  const html = readFileSync(filePath, "utf8");
  assert.deepEqual(errors, [], "Statistics offline chapter page must not throw");
  await context.close();
  return { filePath, html, filename: download.suggestedFilename() };
}

try {
  if (process.env.STUDY_WORKSPACE_SCREENSHOT_DIR) {
  // Preserve representative rendered Study and reading screens for visual review.
    const screenshotContext = await browser.newContext();
    const screenshotPage = await screenshotContext.newPage();
    await screenshotPage.setViewportSize({ width: 1280, height: 900 });
    await screenshotPage.goto(origin + "/statistics/");
    await screenshotPage.getByRole("heading", { name: "Statistics", exact: true }).first().waitFor();
    await captureScreenshot(screenshotPage, "course-desktop-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "course-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/studies/");
    await screenshotPage.getByRole("heading", { name: "Statistics", exact: true }).waitFor();
    await captureScreenshot(screenshotPage, "studies-desktop-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await assertStatisticsLightHeroContrast(screenshotPage, "Statistics Studies desktop light theme");
    await captureScreenshot(screenshotPage, "studies-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/chapters/chapter-01/");
    await screenshotPage.getByRole("heading", { name: "Descriptive Statistics and Heavy Tails", exact: true }).waitFor();
    await captureScreenshot(screenshotPage, "chapter-desktop-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "chapter-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.setViewportSize({ width: 390, height: 844 });
    await screenshotPage.goto(origin + "/statistics/");
    await captureScreenshot(screenshotPage, "course-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "course-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/studies/");
    await captureScreenshot(screenshotPage, "studies-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await assertStatisticsLightHeroContrast(screenshotPage, "Statistics Studies mobile light theme");
    await captureScreenshot(screenshotPage, "studies-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/chapters/chapter-01/");
    await captureScreenshot(screenshotPage, "chapter-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "chapter-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");

    // Inspect the standalone Mathematics directory at both widths. The desktop
    // row and native mobile disclosure must use the exact same generated links.
    await screenshotPage.setViewportSize({ width: 1280, height: 900 });
    await screenshotPage.goto(origin + "/mathematics/", { waitUntil: "networkidle" });
    await screenshotPage.getByRole("heading", { name: "Mathematics", exact: true }).waitFor();
    const desktopMathNav = screenshotPage.locator('header nav[aria-label="Global navigation"]');
    assert.equal(await desktopMathNav.locator("a").count(), 8, "Mathematics desktop navigation exposes all canonical destinations");
    assert.equal(await screenshotPage.locator(".mathematics-mobile-nav > summary").isVisible(), false,
      "the mobile disclosure summary stays hidden on desktop");
    await captureMathematicsScreenshot(screenshotPage, "directory-desktop-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureMathematicsScreenshot(screenshotPage, "directory-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");

    await screenshotPage.setViewportSize({ width: 390, height: 844 });
    await screenshotPage.goto(origin + "/mathematics/", { waitUntil: "networkidle" });
    const mobileMathDetails = screenshotPage.locator("details.mathematics-mobile-nav");
    const mobileMathSummary = mobileMathDetails.locator("summary");
    const mobileMathNav = mobileMathDetails.locator("nav[aria-label='Global navigation']");
    assert.equal(await mobileMathSummary.isVisible(), true, "the mobile site-links summary is visible");
    assert.equal(await mobileMathDetails.evaluate(element => element.open), false, "mobile global navigation starts collapsed");
    assert.equal(await mobileMathNav.isVisible(), false, "mobile global links are hidden until requested");
    await captureMathematicsScreenshot(screenshotPage, "directory-mobile-closed-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureMathematicsScreenshot(screenshotPage, "directory-mobile-closed-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");

    // Exercise the real Statistics question player built from the authored MCQ
    // Markdown, not a synthetic fixture. The original bank and offline export
    // remain intact while this route adds browser-local attempts/bookmarks.
    await screenshotPage.setViewportSize({ width: 1280, height: 900 });
    const practiceRoute = origin + "/statistics/chapters/chapter-01/practice/";
    const practiceResponse = await screenshotPage.goto(practiceRoute, { waitUntil: "networkidle" });
    assert.equal(practiceResponse?.status(), 200, "Statistics chapter 1 interactive practice route is published");
    await screenshotPage.getByRole("heading", { name: "Practice", exact: true }).waitFor();
    const practiceQuestions = screenshotPage.locator("[data-statistics-question]");
    assert.equal(await practiceQuestions.count(), 165, "the chapter list exposes all 165 authored MCQs");
    await captureScreenshot(screenshotPage, "practice-list-desktop-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "practice-list-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");

    const firstMcq = screenshotPage.locator('[data-statistics-question="chapter-01:E001"]');
    await firstMcq.click();
    const playerPalette = screenshotPage.locator('[data-learning-player-palette] .statistics-practice-palette__item');
    assert.equal(await playerPalette.count(), 165, "the player queue contains the full chapter, not the visible topic subset");
    await screenshotPage.keyboard.press("ArrowRight");
    assert.equal(await playerPalette.nth(1).getAttribute("aria-current"), "step",
      "the shared Right Arrow shortcut moves to the next question");
    await screenshotPage.keyboard.press("ArrowLeft");
    assert.equal(await playerPalette.first().getAttribute("aria-current"), "step",
      "the shared Left Arrow shortcut returns to the previous question");
    const optionButtons = screenshotPage.locator(".statistics-practice-option");
    assert.equal(await optionButtons.count(), 4, "each authored question retains its four labelled options");
    await optionButtons.first().click(); // E001 is keyed to C; A is the authored distractor.
    await screenshotPage.getByRole("button", { name: "Check Answer" }).click();
    await screenshotPage.getByText("Incorrect", { exact: true }).waitFor();
    await screenshotPage.getByText("Why the others are wrong.", { exact: true }).waitFor();
    await captureScreenshot(screenshotPage, "practice-question-incorrect-desktop-dark", { fullPage: true });
    await screenshotPage.getByRole("button", { name: "Retry question" }).click();
    await screenshotPage.keyboard.press("3");
    assert.equal(await screenshotPage.locator(".statistics-practice-option").nth(2).getAttribute("aria-pressed"), "true",
      "number shortcuts select the corresponding authored option");
    await screenshotPage.keyboard.press("Enter");
    await screenshotPage.getByText("Correct", { exact: true }).waitFor();
    await screenshotPage.getByRole("button", { name: "Bookmark question" }).click();
    assert.equal(await screenshotPage.getByRole("button", { name: "Remove bookmark" }).getAttribute("aria-pressed"), "true",
      "question bookmarks are interactive");
    await captureScreenshot(screenshotPage, "practice-question-correct-desktop-dark", { fullPage: true });

    await playerPalette.last().click();
    assert.equal(await playerPalette.last().getAttribute("aria-current"), "step",
      "the final authored question remains reachable through the full queue");
    await screenshotPage.getByRole("button", { name: "← Questions" }).click();

    const filterDetails = screenshotPage.locator("details[data-statistics-filters]");
    await filterDetails.locator("summary").click();
    await filterDetails.getByLabel("Attempt status").selectOption("unattempted");
    await captureScreenshot(screenshotPage, "practice-filter-desktop-dark", { fullPage: true });
    const filteredCount = await screenshotPage.locator("[data-statistics-question]").count();
    assert.equal(filteredCount, 164, "attempt filters change the visible rows but do not delete authored questions");
    const secondMcq = screenshotPage.locator('[data-statistics-question="chapter-01:E002"]');
    await secondMcq.evaluate(element => {
      const topicGroup = element.closest("details");
      if (topicGroup) topicGroup.open = true;
    });
    await secondMcq.click();
    assert.equal(await playerPalette.count(), 165, "a filtered row still opens the complete unfiltered chapter queue");
    // E002's keyed answer is A; choose B so the question becomes a review item.
    await screenshotPage.locator(".statistics-practice-option").nth(1).click();
    await screenshotPage.getByRole("button", { name: "Check Answer" }).click();
    await screenshotPage.getByText("Incorrect", { exact: true }).waitFor();
    await screenshotPage.getByRole("button", { name: "← Questions" }).click();

    const review = screenshotPage.locator("details.statistics-practice-review");
    await review.locator("summary").click();
    await review.getByRole("button", { name: /My mistakes/ }).click();
    assert.equal(await review.evaluate(element => element.open), false,
      "selecting a Review destination closes the disclosure instead of leaving a stale menu open");
    assert.equal(await screenshotPage.locator("details[data-statistics-filters]").count(), 0,
      "catalogue filtering is removed from the Review view instead of competing with saved-attempt navigation");
    assert.equal(await screenshotPage.locator("[data-statistics-question]").count(), 1,
      "the latest incorrect question is surfaced in Review > My mistakes");
    await screenshotPage.locator("[data-statistics-question]").click();
    await screenshotPage.getByText("Incorrect", { exact: true }).waitFor();
    assert.equal(await screenshotPage.locator(".statistics-practice-option").nth(1).getAttribute("aria-pressed"), "true",
      "opening a mistake restores the submitted option and explanation rather than an empty question");
    await screenshotPage.getByRole("button", { name: "← Questions" }).click();

    await review.locator("summary").click();
    await review.getByRole("button", { name: "All questions" }).click();
    assert.equal(await filterDetails.getByLabel("Attempt status").inputValue(), "all",
      "returning to All questions clears the previous unattempted filter");
    assert.equal(await screenshotPage.locator("[data-statistics-question]").count(), 165,
      "All questions restores the full chapter list after leaving Review");

    await review.locator("summary").click();
    await review.getByRole("button", { name: /Attempt history/ }).click();
    assert.equal(await review.evaluate(element => element.open), false,
      "selecting Attempt history also closes the Review disclosure");
    const historyRows = screenshotPage.locator(".statistics-practice-history .statistics-practice-row");
    assert.equal(await historyRows.count(), 3,
      "all three submitted attempts remain in the local attempt history");
    await historyRows.last().click();
    await screenshotPage.getByText("Incorrect", { exact: true }).waitFor();
    assert.equal(await screenshotPage.locator(".statistics-practice-option").first().getAttribute("aria-pressed"), "true",
      "opening an older history row restores that exact historical answer");
    await captureScreenshot(screenshotPage, "practice-history-review-desktop-dark", { fullPage: true });
    await screenshotPage.getByRole("button", { name: "← Questions" }).click();
    assert.equal(await screenshotPage.locator(".statistics-practice-history .statistics-practice-row").count(), 3,
      "back from an attempt review returns to the same history list");
    await review.locator("summary").click();
    await review.getByRole("button", { name: "All questions" }).click();
    const resetFilterDetails = screenshotPage.locator("details[data-statistics-filters]");
    await resetFilterDetails.locator("summary").click();
    assert.equal(await resetFilterDetails.getByLabel("Attempt status").inputValue(), "all",
      "returning from Review restores the question catalogue with its stale status filter cleared");

    // Reload proves bookmarks and attempt history survive route lifetimes.
    await screenshotPage.reload({ waitUntil: "networkidle" });
    await screenshotPage.locator("details.statistics-practice-review summary").click();
    await screenshotPage.locator("details.statistics-practice-review").getByRole("button", { name: /Attempt history/ }).click();
    assert.equal(await screenshotPage.locator(".statistics-practice-history .statistics-practice-row").count(), 3,
      "all attempts remain in the browser after reload");
    await screenshotPage.locator("details.statistics-practice-review summary").click();
    await screenshotPage.locator("details.statistics-practice-review").getByRole("button", { name: /Bookmarked questions/ }).click();
    assert.equal(await screenshotPage.locator("[data-statistics-question]").count(), 1,
      "the bookmark survives a page reload and remains scoped to this chapter");
    assert.equal(await screenshotPage.locator(".statistics-practice-storage-note").count(), 1,
      "browser-local progress is explicitly disclosed to the learner");

    // Both themes need readable answer controls; the route uses shared learner
    // tokens, with the source-owned Statistics text left untouched.
    await screenshotPage.goto(practiceRoute, { waitUntil: "networkidle" });
    await screenshotPage.locator('[data-statistics-question="chapter-01:E001"]').click();
    const optionContrast = await screenshotPage.locator(".statistics-practice-option").first().evaluate(element => ({
      color: getComputedStyle(element).color,
      background: getComputedStyle(element).backgroundColor,
    }));
    assert.ok(contrastRatio(optionContrast.color, optionContrast.background) >= 4.5,
      "Statistics option labels meet normal-text contrast in dark mode");
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    const lightOptionContrast = await screenshotPage.locator(".statistics-practice-option").first().evaluate(element => ({
      color: getComputedStyle(element).color,
      background: getComputedStyle(element).backgroundColor,
    }));
    assert.ok(contrastRatio(lightOptionContrast.color, lightOptionContrast.background) >= 4.5,
      "Statistics option labels meet normal-text contrast in light mode");
    await captureScreenshot(screenshotPage, "practice-question-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");

    // Touch layout: full question palette remains horizontally scrollable,
    // action buttons remain below the stem, and no page-wide overflow occurs.
    await screenshotPage.setViewportSize({ width: 390, height: 844 });
    await screenshotPage.goto(practiceRoute, { waitUntil: "networkidle" });
    await screenshotPage.locator('[data-statistics-question="chapter-01:E001"]').click();
    const mobileStatisticsOptions = screenshotPage.locator(".statistics-practice-option");
    const mobileStatisticsBar = screenshotPage.locator(".statistics-practice-actions");
    assert.equal(await mobileStatisticsBar.evaluate(element => getComputedStyle(element).position), "static",
      "the mobile Statistics answer bar stays in normal document flow");
    await mobileStatisticsBar.scrollIntoViewIfNeeded();
    const mobileStemBounds = await screenshotPage.locator(".statistics-practice-prompt").boundingBox();
    const mobileBarBounds = await mobileStatisticsBar.boundingBox();
    assert.ok(mobileStemBounds && mobileBarBounds && mobileBarBounds.y >= mobileStemBounds.y + mobileStemBounds.height,
      "the mobile action bar must not cover the question prompt");
    await captureScreenshot(screenshotPage, "practice-question-mobile-pre-overflow-fix-dark", { fullPage: true });
    const mobileOuterPalette = await screenshotPage.locator(".statistics-practice-palette").boundingBox();
    assert.ok(mobileOuterPalette && mobileOuterPalette.x >= 0 && mobileOuterPalette.x + mobileOuterPalette.width <= 390,
      "the outer Statistics player palette remains inside the phone viewport: " + JSON.stringify(mobileOuterPalette));
    const mobilePaletteMetrics = await screenshotPage.locator(".statistics-practice-palette__items").evaluate(element => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        left: rect.left,
        right: rect.right,
        width: rect.width,
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        flex: style.flex,
      };
    });
    assert.ok(mobilePaletteMetrics.left >= 0 && mobilePaletteMetrics.right <= 391 &&
      mobilePaletteMetrics.clientWidth <= 390 && mobilePaletteMetrics.scrollWidth > mobilePaletteMetrics.clientWidth,
      "the inner question palette owns a bounded horizontal scroller: " + JSON.stringify(mobilePaletteMetrics));
    const mobileMetrics = await screenshotPage.evaluate(() => {
      const viewport = document.documentElement.clientWidth;
      const offenders = Array.from(document.body.querySelectorAll("*")).map(element => {
        const rect = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === "string" ? element.className : "",
          id: element.id,
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
          width: Math.round(rect.width * 10) / 10,
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          overflowX: style.overflowX,
        };
      }).filter(item => item.right > viewport + 1 || item.left < -1)
        .sort((a, b) => b.right - a.right)
        .slice(0, 15);
      return {
        viewport,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        offenders,
      };
    });
    console.log("Statistics mobile overflow metrics:", JSON.stringify(mobileMetrics));
    assert.ok(mobileMetrics.document <= 391 && mobileMetrics.body <= 391,
      "Statistics mobile question player must not cause horizontal page overflow: " + JSON.stringify(mobileMetrics));
    await captureScreenshot(screenshotPage, "practice-question-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    const mobileLightOptionContrast = await mobileStatisticsOptions.first().evaluate(element => {
      const style = getComputedStyle(element);
      const label = element.querySelector(".statistics-practice-option__letter");
      const ancestorBackgrounds = [];
      for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
        const background = getComputedStyle(ancestor).backgroundColor;
        ancestorBackgrounds.push(background);
        const values = background.match(/[0-9.]+/g)?.map(Number);
        if (values && values.length >= 4 && values[3] >= .999) break;
      }
      return {
        theme: document.documentElement.dataset.theme,
        color: style.color,
        background: style.backgroundColor,
        ancestorBackgrounds,
        labelColor: label ? getComputedStyle(label).color : null,
        optionSurface: style.getPropertyValue("--le-surface").trim(),
      };
    });
    const effectiveMobileBackground = effectiveBackgroundColor(
      mobileLightOptionContrast.background,
      mobileLightOptionContrast.ancestorBackgrounds,
    );
    const mobileLightContrastRatio = contrastRatio(mobileLightOptionContrast.color, effectiveMobileBackground);
    const mobileLetterContrastRatio = contrastRatio(mobileLightOptionContrast.labelColor, effectiveMobileBackground);
    console.log("Statistics mobile light-theme option contrast:", JSON.stringify({
      ...mobileLightOptionContrast,
      effectiveBackground: effectiveMobileBackground,
      textRatio: mobileLightContrastRatio,
      letterRatio: mobileLetterContrastRatio,
    }));
    assert.ok(mobileLightContrastRatio >= 4.5 && mobileLetterContrastRatio >= 4.5,
      "mobile Statistics option text and A–D labels remain readable against the composited light surface: " +
        JSON.stringify({ ...mobileLightOptionContrast, effectiveBackground: effectiveMobileBackground }));
    await captureScreenshot(screenshotPage, "practice-question-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
    await mobileStatisticsOptions.first().click();
    await screenshotPage.getByRole("button", { name: "Check Answer" }).click();
    await screenshotPage.getByText("Incorrect", { exact: true }).waitFor();
    await screenshotPage.getByRole("button", { name: "Retry question" }).click();
    await captureScreenshot(screenshotPage, "practice-retry-mobile-dark", { fullPage: true });
    await screenshotPage.getByRole("button", { name: "← Questions" }).click();
    const mobileStatisticsFilters = screenshotPage.locator("details[data-statistics-filters]");
    await mobileStatisticsFilters.locator("summary").click();
    await screenshotPage.setViewportSize({ width: 320, height: 740 });
    await assertNoHorizontalOverflow(screenshotPage, "Statistics 320px filter panel");
    await captureScreenshot(screenshotPage, "practice-filter-mobile-320-dark", { fullPage: true });

    // Revisit the Mathematics directory after Statistics practice so the
    // keyboard interaction is exercised on its actual rendered disclosure.
    await screenshotPage.setViewportSize({ width: 390, height: 844 });
    await screenshotPage.goto(origin + "/mathematics/", { waitUntil: "networkidle" });
    const finalMobileMathDetails = screenshotPage.locator("details.mathematics-mobile-nav");
    const finalMobileMathSummary = finalMobileMathDetails.locator("summary");
    const finalMobileMathNav = finalMobileMathDetails.locator("nav[aria-label='Global navigation']");
    assert.equal(await finalMobileMathDetails.evaluate(element => element.open), false,
      "Mathematics mobile site links return collapsed after navigation");
    await finalMobileMathSummary.press("Enter");
    assert.equal(await finalMobileMathNav.locator("a").count(), 8, "mobile navigation preserves every canonical destination");
    assert.equal(await finalMobileMathNav.isVisible(), true, "keyboard activation opens Site links");
    const mobileNavBounds = await finalMobileMathNav.boundingBox();
    assert.ok(mobileNavBounds && mobileNavBounds.x >= 0 && mobileNavBounds.x + mobileNavBounds.width <= 390,
      "the Mathematics mobile navigation menu stays inside the viewport: " + JSON.stringify(mobileNavBounds));
    const mobileOverflow = await screenshotPage.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    assert.ok(mobileOverflow.document <= 391 && mobileOverflow.body <= 391,
      "Mathematics mobile navigation must not create page-wide horizontal scrolling");
    await captureMathematicsScreenshot(screenshotPage, "directory-mobile-open-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureMathematicsScreenshot(screenshotPage, "directory-mobile-open-light", { fullPage: true });
    await finalMobileMathSummary.press("Enter");
    assert.equal(await finalMobileMathNav.isVisible(), false, "the native summary closes the mobile menu again");
    await screenshotContext.close();
  
  }

  for (const chapterId of ["chapter-01", "chapter-02", "chapter-03", "chapter-04", "chapter-05"]) {
    const response = await fetch(origin + "/statistics/chapters/" + chapterId + "/offline/");
    assert.equal(response.status, 200, chapterId + " offline chapter route must be statically published");
    const pageHtml = await response.text();
    assert.match(pageHtml, /Download complete chapter/);
    assert.match(pageHtml, /data-offline-export-skip-scripts="true"/);
  }

  const chapterOne = await downloadChapter("chapter-01");
  assert.equal(chapterOne.filename, "Limitless-Statistics-chapter-01-Offline.html");
  assert.ok(chapterOne.html.length < 1_000_000, "chapter one standalone HTML should remain below 1 MB");
  assert.match(chapterOne.html, /Descriptive Statistics and Heavy Tails/);
  for (const section of ["Theory", "Easy MCQs", "Medium and hard MCQs", "Long problems", "Problem solutions"]) {
    assert.ok(chapterOne.html.includes(section), "chapter one export must include " + section);
  }
  assert.equal((chapterOne.html.match(/<details\b/g) || []).length, 165,
    "all 165 easy/medium-hard MCQ answers must remain expandable");
  assert.doesNotMatch(chapterOne.html, /<script\b/i, "server-rendered export must not carry the Next.js runtime");
  assert.doesNotMatch(chapterOne.html, /<link\b[^>]*rel=["']stylesheet/i, "all CSS must be embedded");
  assert.doesNotMatch(chapterOne.html, /<link\b[^>]*rel=["'](?:preload|modulepreload)/i, "external preload hints must be removed");
  assert.doesNotMatch(chapterOne.html, /(?:src|href)=["']https?:\/\//i, "export must not retain external runtime URLs");
  assert.match(chapterOne.html, /offline-export-notice/);

  const offlineContext = await browser.newContext({ offline: true });
  const offlinePage = await offlineContext.newPage();
  const externalRequests = [];
  offlinePage.on("request", request => {
    if (/^https?:\/\//i.test(request.url())) externalRequests.push(request.url());
  });
  await offlinePage.goto(pathToFileURL(chapterOne.filePath).href);
  await offlinePage.getByRole("heading", { name: "Descriptive Statistics and Heavy Tails", exact: true }).waitFor();
  for (const section of ["Theory", "Easy MCQs", "Medium and hard MCQs", "Long problems", "Problem solutions"]) {
    await offlinePage.getByRole("heading", { name: section, exact: true }).waitFor();
  }
  const details = offlinePage.locator("details");
  assert.equal(await details.count(), 165);
  const firstDetails = details.first();
  await firstDetails.locator("summary").click();
  assert.equal(await firstDetails.evaluate(element => element.open), true,
    "native answer reveal must work in the downloaded file");
  await offlinePage.getByRole("link", { name: "Problem solutions" }).click();
  assert.equal(await offlinePage.evaluate(() => window.location.hash), "#problem-solutions");
  assert.deepEqual(externalRequests, [], "downloaded chapter must open and work without network requests");
  await offlineContext.close();

  const chapterFive = await downloadChapter("chapter-05");
  assert.equal(chapterFive.filename, "Limitless-Statistics-chapter-05-Offline.html");
  assert.match(chapterFive.html, /Maximum Likelihood Estimation/);
  assert.match(chapterFive.html, /Theory/);
  assert.match(chapterFive.html, /Long problems/);
  assert.match(chapterFive.html, /Problem solutions/);
  assert.doesNotMatch(chapterFive.html, /Easy MCQs|Medium and hard MCQs/);
  assert.equal((chapterFive.html.match(/<details\b/g) || []).length, 0,
    "chapter five must not invent practice questions or answer reveals");

  console.log("PASS — Statistics chapters 1–5 publish complete offline routes; Chapter 1 preserves 165 expandable MCQ answers and all five sections, Chapter 5 preserves its three available sections, and the saved file works with networking disabled.");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(tempRoot, { recursive: true, force: true });
}
