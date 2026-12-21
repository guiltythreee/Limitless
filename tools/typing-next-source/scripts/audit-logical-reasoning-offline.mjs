import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";
import { createOfflineQuestionSetHtml } from "../../../logical-reasoning-source/app/lib/offline-export.ts";
import { allQuestions } from "../../../logical-reasoning-source/app/lib/questions.ts";
import { lessons } from "../../../logical-reasoning-source/app/content/index.ts";

const lessonTitle = (id) => lessons.find((lesson) => lesson.id === id)?.title ?? id;
const single = allQuestions.find((q) => !q.item.numericAnswer && (q.item.answers?.length ?? 0) <= 1);
const multi = allQuestions.find((q) => (q.item.answers?.length ?? 0) > 1);
const numeric = allQuestions.find((q) => Boolean(q.item.numericAnswer));
assert.ok(single, "Logical Reasoning must provide a single-answer question for the offline test.");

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
const selected = [makeQuestion(single), multiQuestion, numericQuestion];
const html = createOfflineQuestionSetHtml(selected, "Logical Reasoning offline acceptance", "2026-12-22T00:00:00.000Z");
assert.doesNotMatch(html, /<script[^>]+src=/i, "the exported file must not reference external scripts");
assert.doesNotMatch(html, /<link[^>]+href=/i, "the exported file must not reference external stylesheets");
assert.doesNotMatch(html, /localStorage|lr-progress-v1|supabase/i, "learner state must not enter the offline file");

const directory = mkdtempSync(path.join(os.tmpdir(), "limitless-logical-reasoning-offline-"));
const file = path.join(directory, "practice.html");
writeFileSync(file, html, "utf8");
const browser = await chromium.launch({ headless: true });
try {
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
  } else {
    assert.match(await page.locator("#feedback").textContent(), /Correct/);
  }

  await page.getByRole("button", { name: "Next" }).click();
  const numericValue = numericQuestion.item.numericAnswer.value;
  await page.getByLabel("Numeric answer").fill(String(numericValue));
  await page.getByRole("button", { name: "Check answer" }).click();
  assert.match(await page.locator("#feedback").textContent(), /Correct/);
  assert.equal(externalRequests.length, 0, "offline practice must not request external resources");
  console.log("PASS — standalone Logical Reasoning question set reopened offline and passed single, multi-select and numeric answer checks.");
} finally {
  await browser.close();
  rmSync(directory, { recursive: true, force: true });
}
