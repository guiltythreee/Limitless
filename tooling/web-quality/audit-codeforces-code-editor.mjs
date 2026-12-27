// The CodeMirror editor over the practice textarea: line numbers, brackets, keys, and
// drafts that stay with their own problem. Codeforces and the compiler are stand-ins.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ executablePath: process.env.LIMITLESS_CHROMIUM_PATH || undefined });
try {
  const context = await browser.newContext({ viewport: { width: 1400, height: 800 }, serviceWorkers: "block" });
  await context.route(/codeforces\.com\/api\//, route => {
    const problems = ["B", "C"].map(index => ({ contestId: 2101, index, name: "Problem " + index, rating: 800, tags: ["math"] }));
    const result = route.request().url().includes("problemset.problems")
      ? { problems, problemStatistics: problems.map(p => ({ contestId: p.contestId, index: p.index, solvedCount: 999 })) } : [];
    return route.fulfill({ json: { status: "OK", result } });
  });
  await context.route("**/api/codeforces-problem/**", route => route.fulfill({ contentType: "text/html", body: '<div class="problem-statement"><div class="title">P</div><p>Text.</p><div class="sample-tests"><div class="sample-test"><div class="input"><pre>1</pre></div><div class="output"><pre>1</pre></div></div></div></div>' }));
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  const open = async key => {
    await page.evaluate(() => { document.getElementById("codeforces-problems").open = true; });
    await page.locator(`[data-practice-key="${key}"]`).click();
    await page.locator("#cf-practice-statement").getByText("Text.").waitFor();
    await page.waitForFunction(() => !document.getElementById("cf-practice-code").disabled);
  };
  const source = () => page.locator("#cf-practice-code").inputValue();
  const editor = page.locator("#cf-code-editor .cm-content");
  await page.goto(base + "/codeforces-red/");
  await page.evaluate(() => {
    window.__ran = 0;
    window.LimitlessCodeforcesExecution.registerProvider({ id: "echo", label: "Echo", priority: 1, requiresNetwork: false,
      canExecute: () => true, execute: async c => { window.__ran++; return { status: "Accepted", stdout: c.stdin }; } });
  });
  await open("2101-B");
  assert.equal(await page.locator("#cf-practice-code").isVisible(), false, "the plain box is replaced");
  assert.ok((await page.locator("#cf-code-editor").boundingBox()).height >= 380, "tall editor");

  await editor.click();
  await page.keyboard.type("int main() {");
  await page.keyboard.press("Enter");
  await page.keyboard.type("return 0;");
  assert.equal(await source(), "int main() {\n    return 0;\n}", "auto-indent, auto-closed brace, mirrored to the draft");
  assert.equal(await page.locator("#cf-code-editor .cm-lineNumbers .cm-gutterElement").filter({ hasText: /^3$/ }).count(), 1);

  await page.keyboard.press("Control+Enter");
  await page.waitForFunction(() => window.__ran === 1);
  assert.equal(await source(), "int main() {\n    return 0;\n}", "Ctrl+Enter runs without adding a line");
  await page.locator("#cf-test-close").click();

  await page.waitForFunction(() => /Saved/.test(document.getElementById("cf-practice-save-status")?.textContent || document.querySelector(".cf-practice-editor-panel").textContent));
  await page.locator("#cf-practice-close").click();
  await open("2101-C");
  assert.equal(await source(), "", "another problem starts clean");
  await editor.click();
  await page.keyboard.press("Control+z");
  assert.equal(await source(), "", "undo never brings in the other problem's code");
  await page.locator("#cf-practice-close").click();
  await open("2101-B");
  await page.waitForFunction(() => document.querySelector("#cf-code-editor .cm-content").textContent.includes("return 0;"));

  await page.reload();
  await open("2101-B");
  await page.waitForFunction(() => document.querySelector("#cf-code-editor .cm-content").textContent.includes("return 0;"));
  page.on("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Insert template" }).click();
  await page.waitForFunction(() => document.querySelector("#cf-code-editor .cm-content").textContent.includes("bits/stdc++.h"));
  await page.setViewportSize({ width: 390, height: 800 });
  assert.equal(await page.evaluate(() => { const w = document.getElementById("cf-practice-workspace"); return w.scrollWidth <= w.clientWidth; }), true);
  assert.deepEqual(errors, []);
  console.log("PASS code editor");
} finally {
  await browser.close();
}
