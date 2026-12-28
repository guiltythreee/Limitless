import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { getSemesterFourMCQ } from "../app/semester-four-assessments.ts";

const require = createRequire(new URL("../../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const outRoot = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    pathname = pathname.replace(/^\/metallurgy(?=\/|$)/, "") || "/";
    let file = resolve(outRoot, "." + pathname);
    if (file !== outRoot && !file.startsWith(outRoot + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
});

test("all six Semester 4 courses expose and grade all 216 MCQs in Chromium", async () => {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  let correctResults = 0;
  let incorrectResults = 0;
  const legacyDraft = JSON.stringify({ "l1:q1": "pre-existing written draft" });
  await page.addInitScript((value) => {
    localStorage.setItem("mm-mt251-practice-v1", value);
  }, legacyDraft);

  for (const courseCode of ["mt251", "mt252", "mt253", "mt254", "mt255", "mt256"]) {
    await page.goto(origin + "/metallurgy/semester-four/" + courseCode + "/", { waitUntil: "domcontentloaded" });
    const practiceButton = page.getByRole("button", { name: /Practice 36/ });
    await practiceButton.waitFor();
    await practiceButton.click();
    await page.getByRole("heading", { name: "Check your understanding", exact: true }).waitFor();

    for (let question = 0; question < 36; question += 1) {
      assert.equal(await page.getByRole("radio").count(), 4, courseCode + " question " + (question + 1) + " must expose four options");
      const checkButton = page.getByRole("button", { name: "Check answer", exact: true });
      assert.equal(await checkButton.isDisabled(), true, courseCode + " question " + (question + 1) + " must wait for a selection");
      const mcq = getSemesterFourMCQ(courseCode + "-l" + (Math.floor(question / 6) + 1) + "-" + (question % 6 + 1));
      assert.ok(mcq, courseCode + " question " + (question + 1) + " must have a keyed answer");
      const expectCorrect = question % 2 === 0;
      if (expectCorrect) correctResults += 1;
      else incorrectResults += 1;
      const selectedIndex = expectCorrect ? mcq.correctIndex : (mcq.correctIndex + 1) % 4;
      await page.getByRole("radio").nth(selectedIndex).check();
      assert.equal(await checkButton.isDisabled(), false, courseCode + " question " + (question + 1) + " must enable grading after selection");
      await checkButton.click();
      await page.getByRole("heading", { name: expectCorrect ? "Correct" : "Not quite", exact: true }).waitFor();
      await page.getByRole("heading", { name: "Explanation", exact: true }).waitFor();

      if (question < 35) {
        await page.getByRole("button", { name: /Next question/ }).click();
      } else {
        assert.equal(await page.getByRole("button", { name: /Next question/ }).isDisabled(), true, courseCode + " must stop after question 36");
      }
    }

    const key = "mm-" + courseCode + "-mcq-practice-v1";
    await page.waitForFunction((storageKey) => {
      const raw = localStorage.getItem(storageKey);
      return raw && Object.keys(JSON.parse(raw)).length === 36 &&
        Object.values(JSON.parse(raw)).every((answer) => answer.submitted === true && Number.isInteger(answer.selectedIndex));
    }, key);
    const savedAnswers = await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)), key);
    assert.equal(Object.keys(savedAnswers).length, 36, courseCode + " must persist all 36 graded answers");
    for (let question = 0; question < 36; question += 1) {
      const mcq = getSemesterFourMCQ(courseCode + "-l" + (Math.floor(question / 6) + 1) + "-" + (question % 6 + 1));
      const expectedIndex = question % 2 === 0 ? mcq.correctIndex : (mcq.correctIndex + 1) % 4;
      const questionId = courseCode + "-l" + (Math.floor(question / 6) + 1) + "-" + (question % 6 + 1);
      assert.deepEqual(savedAnswers[questionId], { selectedIndex: expectedIndex, submitted: true }, questionId + " must persist the exact submitted selection");
    }
  }

  assert.equal(correctResults, 108, "half of all 216 keyed answers must be selected correctly");
  assert.equal(incorrectResults, 108, "half of all 216 keyed answers must be selected incorrectly");
  const preservedDraft = await page.evaluate(() => localStorage.getItem("mm-mt251-practice-v1"));
  assert.equal(preservedDraft, legacyDraft, "the previous written draft must remain untouched");
  assert.deepEqual(pageErrors, [], "Semester 4 MCQ routes should not introduce browser page errors");
  await page.close();
});
