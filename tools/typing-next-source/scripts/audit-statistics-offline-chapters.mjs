import assert from "node:assert/strict";
import { createReadStream, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const basePath = "/statistics/";
const exportRoot = path.resolve(process.cwd(), "statistics-source/out");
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
  if (!pathname.startsWith(basePath)) { response.writeHead(404).end("Not found"); return; }
  const relative = pathname.slice(basePath.length) || "index.html";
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
const temp = mkdtempSync(path.join(os.tmpdir(), "limitless-statistics-offline-"));

async function downloadChapter(chapterId, expectedSections) {
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(origin + basePath + "chapters/" + chapterId + "/");
  await page.getByRole("heading", { level: 1 }).waitFor();
  const storageBefore = await page.evaluate(() => JSON.stringify(
    Array.from({ length: localStorage.length }, (_, index) => {
      const key = localStorage.key(index);
      return [key, key === null ? null : localStorage.getItem(key)];
    }),
  ));
  const button = page.getByRole("button", { name: "Download chapter for offline study" });
  await button.waitFor();
  const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
  const file = path.join(temp, chapterId + ".html");
  await download.saveAs(file);
  const html = readFileSync(file, "utf8");
  assert.ok(html.length < 1_500_000, chapterId + " export should remain under the size cap.");
  assert.match(html, /Content-Security-Policy/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /script-src 'none'/);
  assert.doesNotMatch(html, /<script\b|<iframe\b|<img\b|<link\b|localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket/i);
  for (const title of expectedSections) assert.ok(html.includes(title), chapterId + " must include " + title);
  const storageAfter = await page.evaluate(() => JSON.stringify(
    Array.from({ length: localStorage.length }, (_, index) => {
      const key = localStorage.key(index);
      return [key, key === null ? null : localStorage.getItem(key)];
    }),
  ));
  assert.equal(storageAfter, storageBefore, "downloading must not read/write learner progress storage");
  assert.match(await page.locator('[role="status"]').textContent(), /Chapter downloaded/);
  assert.deepEqual(errors, [], "the chapter download UI must not throw");
  await context.close();
  return { file, html };
}

try {
  const chapter1 = await downloadChapter("chapter-01", [
    "Theory", "Easy MCQs", "Medium and hard MCQs", "Long problems", "Problem solutions",
  ]);
  const chapter5 = await downloadChapter("chapter-05", [
    "Theory", "Long problems", "Problem solutions",
  ]);
  assert.doesNotMatch(chapter5.html, /Easy MCQs|Medium and hard MCQs/, "chapter 5 must not advertise MCQ sections when practice is disabled");

  const offline = await browser.newContext();
  await offline.setOffline(true);
  const page = await offline.newPage();
  const networkRequests = [];
  page.on("request", request => {
    if (/^https?:/i.test(request.url())) networkRequests.push(request.url());
  });
  await page.goto(pathToFileURL(chapter1.file).href);
  assert.equal(await page.evaluate(() => navigator.onLine), false);
  await page.getByRole("heading", { level: 1, name: "Descriptive Statistics and Heavy Tails" }).waitFor();
  for (const title of ["Theory", "Easy MCQs", "Medium and hard MCQs", "Long problems", "Problem solutions"]) {
    await page.getByRole("heading", { level: 2, name: title }).waitFor();
  }
  const answer = page.locator("details").first();
  await answer.waitFor();
  assert.equal(await answer.evaluate(element => element.open), false, "answers must remain collapsed until requested");
  await answer.locator("summary").click();
  assert.equal(await answer.evaluate(element => element.open), true, "native answer disclosure must work offline");
  assert.ok(await page.locator("table").count() > 0, "the downloaded chapter should retain its tables");
  assert.deepEqual(networkRequests, [], "the local chapter file must not make network requests");
  await offline.close();
  console.log("PASS — Statistics chapter 01 and chapter 05 downloaded from the static reader; all sections, answer disclosure, tables, CSP, storage isolation and cold-offline reopen passed.");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
  rmSync(temp, { recursive: true, force: true });
}
