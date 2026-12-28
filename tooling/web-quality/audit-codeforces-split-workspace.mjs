// Split-screen practice workspace: two halves, right-hand test drawer, single and
// all-test runs, draggable divider, Ctrl+Enter. Codeforces and the compiler are stand-ins.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ executablePath: process.env.LIMITLESS_CHROMIUM_PATH || undefined });
try {
  const context = await browser.newContext({ viewport: { width: 1400, height: 800 }, serviceWorkers: "block" });
  await context.route(/codeforces\.com\/api\//, route => {
    const result = route.request().url().includes("problemset.problems")
      ? { problems: [{ contestId: 2101, index: "B", name: "Taxi", rating: 800, tags: ["greedy"] }], problemStatistics: [{ contestId: 2101, index: "B", solvedCount: 999 }] }
      : [];
    return route.fulfill({ json: { status: "OK", result } });
  });
  const sample = (i, o) => `<div class="input"><pre>${i}</pre></div><div class="output"><pre>${o}</pre></div>`;
  await context.route("**/api/codeforces-problem/**", route => route.fulfill({ contentType: "text/html", body: `<div class="problem-statement"><div class="title">B. Taxi</div>${"<p>A long statement line.</p>".repeat(80)}<div class="sample-tests"><div class="sample-test">${sample("1", "1")}</div><div class="sample-test">${sample("2", "2")}</div></div></div>` }));
  const page = await context.newPage();
  await page.goto(base + "/codeforces-red/");
  await page.evaluate(() => {
    window.__ran = [];
    window.LimitlessCodeforcesExecution.registerProvider({ id: "echo", label: "Echo", priority: 1, requiresNetwork: false,
      canExecute: () => true, execute: async c => { window.__ran.push(c.stdin.trim()); return { status: "Accepted", stdout: c.stdin }; } });
    document.getElementById("codeforces-problems").open = true;
  });
  await page.locator('[data-practice-key="2101-B"]').click();
  await page.locator("#cf-test-list button").nth(1).waitFor({ state: "attached" });

  const box = selector => page.locator(selector).boundingBox();
  const workspace = await box("#cf-practice-workspace");
  assert.deepEqual([workspace.x, workspace.y, workspace.width, workspace.height], [0, 0, 1400, 800], "fills the window");
  const statement = await box(".cf-practice-statement-panel");
  const editor = await box(".cf-practice-editor-panel");
  assert.ok(Math.abs(statement.width - editor.width) < 80, "two halves");
  assert.ok((await box("#cf-code-editor")).height >= 380, "tall editor");
  assert.equal(await page.locator("#cf-test-drawer").isVisible(), false, "drawer starts closed");

  await page.locator("#cf-code-editor .cm-content").fill("int main(){}");
  await page.locator("#cf-test-tab").click();
  assert.equal(await page.locator("#cf-test-drawer").isVisible(), true);
  await page.locator("#cf-test-list button").nth(1).click();
  await page.locator(".cf-practice-result.pass").waitFor();
  assert.deepEqual(await page.evaluate(() => window.__ran), ["2"], "runs only the chosen test");
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#cf-test-drawer").isVisible(), false, "Escape closes the drawer first");
  assert.equal(await page.locator("#cf-practice-workspace").isVisible(), true);

  await page.locator("#cf-code-editor .cm-content").press("Control+Enter");
  await page.waitForFunction(() => window.__ran.length === 3);
  assert.equal(await page.locator("#cf-test-drawer").isVisible(), true, "running opens the drawer");

  await page.locator("#cf-test-close").click();
  await page.locator("#cf-practice-custom-tests > summary").click();
  await page.locator("#cf-practice-custom-input").fill("7");
  await page.locator("#cf-practice-custom-expected").fill("7");
  await page.locator("#cf-practice-custom-save").click();
  await page.waitForFunction(() => document.querySelectorAll("#cf-test-list button").length === 3);
  await page.locator("#cf-test-tab").click();
  await page.locator("#cf-run-all").click();
  await page.waitForFunction(() => window.__ran.length === 6);
  await page.waitForFunction(() => /3 of 3/.test(document.getElementById("cf-test-summary").textContent));

  await page.locator("#cf-test-close").click();
  const before = (await box(".cf-practice-statement-panel")).width;
  const grip = await box("#cf-split-divider");
  await page.mouse.move(grip.x + grip.width / 2, grip.y + 200);
  await page.mouse.down();
  await page.mouse.move(grip.x + 220, grip.y + 200);
  await page.mouse.up();
  assert.ok((await box(".cf-practice-statement-panel")).width > before + 150, "divider drags");
  assert.ok(Number(await page.evaluate(() => localStorage.getItem("limitless-cf-split"))) > 55, "width is remembered");

  await page.setViewportSize({ width: 390, height: 800 });
  assert.equal(await page.evaluate(() => { const w = document.getElementById("cf-practice-workspace"); return w.scrollWidth <= w.clientWidth; }), true, "no sideways scroll on phones");
  await page.locator("#cf-practice-close").click();
  await page.locator("#cf-practice-workspace").waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).overflow !== "hidden"), true, "page scrolls again");
  console.log("PASS split workspace");
} finally {
  await browser.close();
}
