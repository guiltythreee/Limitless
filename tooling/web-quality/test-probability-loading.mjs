import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, resolve, sep, join } from "node:path";
import { chromium } from "playwright";

const exportRoot = resolve(process.env.LIMITLESS_PROBABILITY_EXPORT_DIR || "probability-source/out");
assert.ok(existsSync(join(exportRoot, "book-01", "index.html")), "Probability Book 01 export must exist before browser acceptance.");
assert.ok(existsSync(join(exportRoot, "probability-books", "chapter-2-questions.txt")), "Chapter 2 question source must be present in the static export.");

const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

const server = createServer((request, response) => {
  try {
    const requestPath = decodeURIComponent(new URL(request.url || "/", "http://localhost").pathname);
    const relativePath = requestPath === "/probability" || requestPath === "/probability/"
      ? "/"
      : requestPath.startsWith("/probability/")
        ? requestPath.slice("/probability".length)
        : requestPath;
    let file = resolve(exportRoot, "." + relativePath);
    if (file !== exportRoot && !file.startsWith(exportRoot + sep)) {
      response.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": mime[extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(readFileSync(file));
  } catch {
    response.writeHead(400).end("Bad request");
  }
});

await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
assert.ok(address && typeof address === "object");
const origin = `http://127.0.0.1:${address.port}`;
const browser = await chromium.launch({ headless: true });

const QUESTIONS = [
  "PROBLEMS",
  "1. A fair coin is tossed. Find the probability of heads.",
  "THEORETICAL EXERCISES",
].join("\n");
const SOLUTIONS = [
  "A. Problems",
  "1. Fair coin toss",
  "P(H) = 1/2.",
  "B. Theoretical Exercises",
  "C. Self-Test Problems and Exercises",
].join("\n");

const openBookOne = async () => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const response = await page.goto(`${origin}/probability/book-01/`, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200, "Book 01 route must load from the built static export.");
  await page.getByText("Book Number 1", { exact: true }).first().waitFor({ state: "visible" });
  return { context, page };
};

async function testPartialQuestionContentRendersBeforeSolutions() {
  const { context, page } = await openBookOne();
  let releaseSolution;
  let markSolutionStarted;
  const solutionGate = new Promise((resolveGate) => { releaseSolution = resolveGate; });
  const solutionStarted = new Promise((resolveStarted) => { markSolutionStarted = resolveStarted; });

  await page.route("**/probability-books/chapter-1-questions.txt", (route) => route.fulfill({
    status: 200, contentType: "text/plain; charset=utf-8", body: QUESTIONS,
  }));
  await page.route("**/probability-books/chapter-1-solutions.txt", async (route) => {
    markSolutionStarted();
    await solutionGate;
    await route.fulfill({ status: 200, contentType: "text/plain; charset=utf-8", body: SOLUTIONS });
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await solutionStarted;
  const question = page.locator("article pre").first();
  await question.waitFor({ state: "visible" });
  assert.match((await question.textContent()) || "", /A fair coin is tossed/,
    "the successful question response must render before the solution response completes");
  const reveal = page.getByRole("button", { name: "Reveal solution" });
  await reveal.waitFor({ state: "visible" });
  assert.equal(await reveal.isDisabled(), true, "a pending solution must not be exposed as available");
  assert.match((await page.getByRole("status").textContent()) || "", /Refreshing available chapter content/,
    "the learner should see that the separate solution source is still loading");

  releaseSolution();
  await page.waitForFunction(() => {
    const button = [...document.querySelectorAll("button")].find((item) => item.textContent?.trim() === "Reveal solution");
    return Boolean(button && !button.disabled);
  }, null, { timeout: 10000 });
  await reveal.click();
  await page.getByText("P(H) = 1/2.", { exact: false }).waitFor({ state: "visible" });
  await context.close();
}

async function testFailedSolutionCanBeRetriedWithoutLosingQuestions() {
  const { context, page } = await openBookOne();
  let solutionAttempts = 0;
  await page.route("**/probability-books/chapter-1-questions.txt", (route) => route.fulfill({
    status: 200, contentType: "text/plain; charset=utf-8", body: QUESTIONS,
  }));
  await page.route("**/probability-books/chapter-1-solutions.txt", (route) => {
    solutionAttempts += 1;
    return route.fulfill(solutionAttempts === 1
      ? { status: 503, contentType: "text/plain; charset=utf-8", body: "Temporary failure" }
      : { status: 200, contentType: "text/plain; charset=utf-8", body: SOLUTIONS });
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  const solutionFailure = page.locator(".panel[role=\"alert\"]");
  await solutionFailure.waitFor({ state: "visible" });
  assert.match((await solutionFailure.textContent()) || "", /chapter solution source could not be loaded \(HTTP 503\)/i);
  assert.match((await page.locator("article pre").first().textContent()) || "", /A fair coin is tossed/,
    "the question must remain available after the solution source fails");
  const reveal = page.getByRole("button", { name: "Reveal solution" });
  assert.equal(await reveal.isDisabled(), true);
  await page.getByRole("button", { name: "Retry chapter sources" }).click();
  await page.waitForFunction(() => {
    const button = [...document.querySelectorAll("button")].find((item) => item.textContent?.trim() === "Reveal solution");
    return Boolean(button && !button.disabled);
  }, null, { timeout: 10000 });
  assert.equal(solutionAttempts, 2, "manual retry must request the failed solution source again");
  assert.equal(await page.locator(".panel[role=\"alert\"]").count(), 0, "the application failure alert must clear after recovery");
  await reveal.click();
  await page.getByText("P(H) = 1/2.", { exact: false }).waitFor({ state: "visible" });
  await context.close();
}

async function testOfflineToOnlineReconnectReloadsTheSelectedChapter() {
  const { context, page } = await openBookOne();
  const failedRequests = [];
  page.on("requestfailed", (request) => {
    if (request.url().includes("chapter-2-")) failedRequests.push(request.url());
  });
  await page.waitForFunction(() => {
    const button = [...document.querySelectorAll("button")].find((item) => item.textContent?.trim() === "Reveal solution");
    return Boolean(button && !button.disabled);
  }, null, { timeout: 15000 });

  await context.setOffline(true);
  await page.locator("button").filter({ hasText: "Chapter 2" }).filter({ hasText: "Axioms of Probability" }).click();
  const chapterFailure = page.locator(".panel[role=\"alert\"]");
  await chapterFailure.waitFor({ state: "visible", timeout: 10000 });
  assert.ok(failedRequests.some((url) => url.includes("chapter-2")),
    "offline navigation must produce a real browser network failure for the selected chapter");
  await page.waitForTimeout(100);
  await context.setOffline(false);
  await chapterFailure.waitFor({ state: "detached", timeout: 20000 });
  await page.getByText("Chapter 2 · Problems", { exact: true }).waitFor({ state: "visible", timeout: 20000 });
  const recoveredQuestion = await page.locator("article pre").first().textContent();
  assert.ok(recoveredQuestion && recoveredQuestion.trim().length > 10,
    "the selected chapter must render after the browser reports that connectivity returned");
  await context.close();
}

async function testSlowSolutionRequestUsesTheRealBrowserDeadline() {
  const { context, page } = await openBookOne();
  let releaseSlowRequest;
  const slowGate = new Promise((resolveGate) => { releaseSlowRequest = resolveGate; });
  await page.route("**/probability-books/chapter-1-questions.txt", (route) => route.fulfill({
    status: 200, contentType: "text/plain; charset=utf-8", body: QUESTIONS,
  }));
  await page.route("**/probability-books/chapter-1-solutions.txt", async (route) => {
    await slowGate;
    try {
      await route.fulfill({ status: 200, contentType: "text/plain; charset=utf-8", body: SOLUTIONS });
    } catch {
      // The component's AbortController should have cancelled this request at its 15-second deadline.
    }
  });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".panel[role=\"alert\"]").filter({ hasText: "timed out" }).waitFor({ state: "visible", timeout: 20000 });
  assert.match((await page.locator("article pre").first().textContent()) || "", /A fair coin is tossed/,
    "the successful question source must remain visible when the other request times out");
  releaseSlowRequest();
  await context.close();
}

try {
  await testPartialQuestionContentRendersBeforeSolutions();
  console.log("PASS: partial questions render while solutions are pending.");
  await testFailedSolutionCanBeRetriedWithoutLosingQuestions();
  console.log("PASS: a failed solution can be retried without losing questions.");
  await testOfflineToOnlineReconnectReloadsTheSelectedChapter();
  console.log("PASS: browser offline/online transition retries the selected chapter.");
  await testSlowSolutionRequestUsesTheRealBrowserDeadline();
  console.log("PASS: the real browser request deadline preserves partial content.");
  console.log("Probability Book 01 browser resilience: all Chromium acceptance checks passed.");
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
