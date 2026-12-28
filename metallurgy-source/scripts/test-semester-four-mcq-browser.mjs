import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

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

test("Semester 4 Practice selects and grades MCQs without touching legacy written drafts", async () => {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  const legacyDraft = JSON.stringify({ "l1:q1": "pre-existing written draft" });
  await page.addInitScript((value) => {
    localStorage.setItem("mm-mt251-practice-v1", value);
  }, legacyDraft);

  await page.goto(origin + "/metallurgy/semester-four/mt251/", { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Transport Phenomena", exact: true }).waitFor();
  const practiceButton = page.getByRole("button", { name: /Practice 36/ });
  await practiceButton.waitFor();
  await practiceButton.click();
  await page.getByRole("heading", { name: "Check your understanding", exact: true }).waitFor();

  assert.equal(await page.getByRole("radio").count(), 4, "each exercise must expose four answer choices");
  const checkButton = page.getByRole("button", { name: "Check answer", exact: true });
  assert.equal(await checkButton.isDisabled(), true, "checking must remain disabled until an answer is selected");
  await page.getByRole("radio").first().check();
  assert.equal(await checkButton.isDisabled(), false, "selecting an option must enable grading");
  await checkButton.click();
  await page.getByRole("heading", { name: /^(Correct|Not quite)$/ }).waitFor();
  await page.getByRole("heading", { name: "Explanation", exact: true }).waitFor();
  await page.waitForFunction(() => Boolean(localStorage.getItem("mm-mt251-mcq-practice-v1")));

  const storage = await page.evaluate(() => ({
    legacy: localStorage.getItem("mm-mt251-practice-v1"),
    mcq: localStorage.getItem("mm-mt251-mcq-practice-v1"),
  }));
  assert.equal(storage.legacy, legacyDraft, "the previous written draft must remain untouched");
  assert.ok(storage.mcq, "the MCQ selection/result must be saved under the new key");
  const saved = JSON.parse(storage.mcq);
  assert.equal(typeof saved["mt251-l1-1"]?.submitted, "boolean", "the checked result must be persisted");

  const firstPrompt = await page.locator(".course-practice-prompt").innerText();
  await page.getByRole("button", { name: /Next question/ }).click();
  const nextPrompt = await page.locator(".course-practice-prompt").innerText();
  assert.notEqual(nextPrompt, firstPrompt, "Next must move to the next authored exercise");
  assert.equal(await page.getByRole("radio").count(), 4, "the next exercise must also be an MCQ");

  assert.deepEqual(pageErrors, [], "Semester 4 MCQ practice should not introduce browser page errors");
  await page.close();
});
