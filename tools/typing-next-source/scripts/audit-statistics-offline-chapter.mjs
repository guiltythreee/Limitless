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
    await captureScreenshot(screenshotPage, "studies-desktop-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/chapters/chapter-01/");
    await screenshotPage.getByRole("heading", { name: "Descriptive Statistics and Heavy Tails", exact: true }).waitFor();
    await captureScreenshot(screenshotPage, "chapter-desktop-dark", { fullPage: true });
  
    await screenshotPage.setViewportSize({ width: 390, height: 844 });
    await screenshotPage.goto(origin + "/statistics/");
    await captureScreenshot(screenshotPage, "course-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "course-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/studies/");
    await captureScreenshot(screenshotPage, "studies-mobile-dark", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "light");
    await captureScreenshot(screenshotPage, "studies-mobile-light", { fullPage: true });
    await setStudyWorkspaceScreenshotTheme(screenshotPage, "dark");
  
    await screenshotPage.goto(origin + "/statistics/chapters/chapter-01/");
    await captureScreenshot(screenshotPage, "chapter-mobile-dark", { fullPage: true });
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
