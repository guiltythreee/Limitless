import assert from "node:assert/strict";
import { createReadStream, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { lessons } from "../../../probability-source/app/content/index.ts";
import { grade } from "../../../probability-source/app/lib/questions.ts";
import { createOfflineLessonHtml } from "../../../probability-source/app/lib/offline-export.ts";

const lesson = lessons.find((item) => item.id === "sample-space");
assert.ok(lesson && lesson.quiz.length > 0, "the first Probability lesson must include a complete theory/example/practice task");
const allQuestions = lessons.flatMap((current) => current.quiz.map((item) => ({ item, lessonId: current.id })));
const single = allQuestions.find(({ item }) => !item.numericAnswer && (item.answers?.length ?? 0) <= 1)?.item;
const sampleSingle = lesson.quiz.find((item) => !item.numericAnswer && (item.answers?.length ?? 0) <= 1);
assert.ok(sampleSingle, "the sample-space lesson must include a single-answer question");
const sampleSingleIndex = lesson.quiz.indexOf(sampleSingle);
const wrongSampleSingle = sampleSingle.options.findIndex((_, index) => index !== sampleSingle.answer);
assert.ok(wrongSampleSingle >= 0, "the sample-space question needs a distractor");
const multi = allQuestions.find(({ item }) => (item.answers?.length ?? 0) > 1)?.item ?? {
  question: "Select both correct options.", options: ["A", "B", "C"], answer: 0, answers: [0, 2],
  explanation: "Both A and C are correct.",
};
const numeric = allQuestions.find(({ item }) => Boolean(item.numericAnswer))?.item ?? {
  question: "Enter the expected value.", options: [], answer: 0,
  numericAnswer: { value: 42, tolerance: 0.5, unit: "units" },
  explanation: "The target is 42 units.",
};
assert.ok(single, "Probability must provide a single-answer practice question");
assert.equal(grade(single, [single.answer]).status, "correct");
const wrongSingle = single.options.findIndex((_, index) => index !== single.answer);
assert.ok(wrongSingle >= 0, "the single-answer question needs a distractor");

const mixedLesson = { ...lesson, quiz: [single, multi, numeric] };
const mixedHtml = createOfflineLessonHtml(mixedLesson, "09.1", "2026-12-22T00:00:00.000Z");
assert.doesNotMatch(mixedHtml, /<script[^>]+src=/i, "offline HTML must not load an external script");
assert.doesNotMatch(mixedHtml, /<link[^>]+href=/i, "offline HTML must not load an external stylesheet");
assert.doesNotMatch(mixedHtml, /localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket|fetch\s*\(/i);
assert.ok(mixedHtml.length < 200_000, "a lesson pack should remain compact");

const directory = mkdtempSync(path.join(os.tmpdir(), "limitless-probability-offline-"));
const mixedFile = path.join(directory, "mixed-lesson.html");
writeFileSync(mixedFile, mixedHtml, "utf8");
const exportRoot = path.resolve(process.cwd(), "probability-source/out");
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
  const prefix = "/probability/";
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
  await uiPage.goto(origin + "/probability/?lesson=sample-space");
  await uiPage.getByRole("heading", { name: "Sample Spaces & Events" }).waitFor();
  const downloadButton = uiPage.getByRole("button", { name: "Download current lesson for offline study" });
  await downloadButton.waitFor();
  const [download] = await Promise.all([uiPage.waitForEvent("download"), downloadButton.click()]);
  const downloadedFile = path.join(directory, "from-probability-ui.html");
  await download.saveAs(downloadedFile);
  const downloadedHtml = readFileSync(downloadedFile, "utf8");
  assert.doesNotMatch(downloadedHtml, /<script[^>]+src=/i);
  assert.doesNotMatch(downloadedHtml, /<link[^>]+href=/i);
  assert.doesNotMatch(downloadedHtml, /localStorage|sessionStorage|supabase|XMLHttpRequest|WebSocket|fetch\s*\(/i);
  assert.ok(downloadedHtml.length < 200_000);
  assert.match(downloadedHtml, /Two dice/);
  assert.match(downloadedHtml, /A ⊆ Ω/);
  assert.doesNotMatch(downloadedHtml, /"completed"|"attempts"|"bookmarks"|"userId"/i);
  const payloadMatch = downloadedHtml.match(/<script type="application\/json" id="offline-lesson-data">([\s\S]*?)<\/script>/);
  assert.ok(payloadMatch);
  const payload = JSON.parse(payloadMatch[1]);
  assert.equal(payload.lessonId, "sample-space");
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
  await offlinePage.getByText("The sample space", { exact: false }).first().waitFor();
  await offlinePage.locator("#lesson-formulas").getByText("A ⊆ Ω").waitFor();
  await offlinePage.locator("#lesson-examples").getByText("Two dice").waitFor();

  const firstQuestion = offlinePage.locator('[data-question-index="0"]');
  const sampleQuestion = offlinePage.locator('[data-question-index="' + sampleSingleIndex + '"]');
  await sampleQuestion.locator("input").nth(wrongSampleSingle).check();
  await sampleQuestion.getByRole("button", { name: "Check answer" }).click();
  assert.match(await sampleQuestion.locator(".feedback").textContent(), /Not correct/);
  await sampleQuestion.getByRole("button", { name: "Try again" }).click();
  await sampleQuestion.locator("input").nth(sampleSingle.answer).check();
  await sampleQuestion.getByRole("button", { name: "Check answer" }).click();
  assert.match(await sampleQuestion.locator(".feedback").textContent(), /Correct/);
  assert.equal(await sampleQuestion.locator(".explanation").textContent(), sampleSingle.explanation);
  assert.equal(externalRequests.length, 0, "the actual file downloaded from the Probability UI must work offline without network requests");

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
  await numericBox.getByLabel("Numeric answer").fill(String(numeric.numericAnswer.value + numeric.numericAnswer.tolerance * 2));
  await numericBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await numericBox.locator(".feedback").textContent(), /Not correct/);
  await numericBox.getByRole("button", { name: "Try again" }).click();
  await numericBox.getByLabel("Numeric answer").fill(String(numeric.numericAnswer.value));
  await numericBox.getByRole("button", { name: "Check answer" }).click();
  assert.match(await numericBox.locator(".feedback").textContent(), /Correct/);
  assert.equal(mixedExternalRequests.length, 0, "all grading modes must work without network requests");
  assert.deepEqual(pageErrors, [], "the live Probability lesson page must not throw during download");

  console.log("PASS — Probability Practice UI downloaded a complete lesson; theory, formulas, worked examples and single/multi/numeric grading work with networking disabled.");
} finally {
  await browser.close();
  await new Promise((resolve) => server.close(resolve));
  rmSync(directory, { recursive: true, force: true });
}
