// Loads the real extension, clicks Submit on the real practice page and checks
// what arrives on a stand-in Codeforces form (the real site is never contacted).
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";

const local = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const site = "https://limitless.beyondthelimits.workers.dev";
const extension = resolve("extensions/codeforces-paste");
const profile = await mkdtemp(join(tmpdir(), "cf-paste-"));
const context = await chromium.launchPersistentContext(profile, {
  channel: "chromium",
  executablePath: process.env.LIMITLESS_CHROMIUM_PATH || undefined,
  serviceWorkers: "block",
  args: [`--disable-extensions-except=${extension}`, `--load-extension=${extension}`],
});
try {
  await context.route(site + "/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/api/codeforces-problem/")) {
      return route.fulfill({ contentType: "text/html", body: '<div class="problem-statement"><div class="title">B. Taxi</div><p>Count taxis.</p><div class="sample-tests"><div class="input"><pre>1\n4</pre></div><div class="output"><pre>1</pre></div></div></div>' });
    }
    const response = await fetch(local + url.pathname + url.search);
    await route.fulfill({ status: response.status, contentType: response.headers.get("content-type") || "text/plain", body: Buffer.from(await response.arrayBuffer()) });
  });
  await context.route(/codeforces\.com\/api\//, route => {
    const result = route.request().url().includes("problemset.problems")
      ? { problems: [{ contestId: 2101, index: "B", name: "Taxi", rating: 800, tags: ["greedy"] }], problemStatistics: [{ contestId: 2101, index: "B", solvedCount: 999 }] }
      : [];
    return route.fulfill({ json: { status: "OK", result } });
  });
  await context.route(/codeforces\.com\/problemset\/submit/, route => route.fulfill({ contentType: "text/html", body: `
    <select name="programTypeId"><option value="54">G++17</option><option value="91" selected>G++23</option><option value="89">G++20</option></select>
    <textarea id="sourceCodeTextarea" style="display:none"></textarea>
    <input type="checkbox" id="toggleEditorCheckbox" onchange="sourceCodeTextarea.style.display='block';sourceCodeTextarea.value=''">
    <button class="submit" onclick="window.submitted=true">Submit</button>` }));

  const page = await context.newPage();
  await page.goto(site + "/codeforces-red/");
  await page.waitForFunction(() => document.documentElement.dataset.limitlessPaste === "ready");
  await page.evaluate(() => { document.getElementById("codeforces-problems").open = true; });
  await page.locator('[data-practice-key="2101-B"]').click();
  await page.locator("#cf-paste-extension > summary").click();
  assert.equal(await page.locator('#cf-paste-extension a[download]').getAttribute("href"), "./limitless-codeforces-paste.zip");
  const code = "#include <bits/stdc++.h>\nint main() { return 0; } // paste me";
  await page.locator("#cf-code-editor .cm-content").fill(code);
  const before = context.pages().length;
  const opened = context.waitForEvent("page", { timeout: 15000 });
  await page.locator("#cf-practice-submit").click();
  const tab = await opened;
  await tab.waitForFunction(() => document.getElementById("sourceCodeTextarea")?.value.includes("paste me"), null, { timeout: 15000 });
  assert.equal(await tab.locator("#sourceCodeTextarea").inputValue(), code);
  assert.equal(await tab.locator("select").inputValue(), "89");
  assert.equal(await tab.evaluate(() => Boolean(window.submitted)), false, "the extension never presses Submit");
  await page.waitForTimeout(2000);
  assert.equal(context.pages().length, before + 1, "exactly one Codeforces tab opens");
  assert.match(await page.locator("#cf-practice-run-status").textContent(), /pasted/i);
  console.log("PASS Codeforces paste extension: one tab, code and language filled, not submitted.");
} finally {
  await context.close();
  await rm(profile, { recursive: true, force: true });
}
