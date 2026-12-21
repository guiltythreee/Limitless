import { chromium } from "playwright";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/", base).toString();
const standardProblem = { contestId: 2000, index: "A", name: "A+B practice audit", rating: 800, tags: ["implementation"] };
const gymProblem = { contestId: 100001, index: "A", name: "Gym A+B practice audit", rating: 800, tags: ["implementation"] };
const statement = `<div class="problem-statement">
  <div class="header"><div class="title">A. A+B</div></div>
  <div class="statement">
    <p>Read two integers and print their sum.</p>
    <img src="https://codeforces.com/problemset/images/audit.png" alt="Statement diagram">
    <span onclick="window.__cfPracticeXss = true">Safe text</span>
    <script>window.__cfPracticeXss = true</script>
  </div>
  <div class="sample-test">
    <div class="input"><div class="title">Input</div><pre>1 2</pre></div>
    <div class="output"><div class="title">Output</div><pre>3</pre></div>
  </div>
</div>`;

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
const page = await context.newPage();
const pageErrors = [];
const judgeRequests = [];
const codeforcesWriteRequests = [];
let holdNextPoll = false;
let releaseHeldPoll;
let signalHeldPoll;
const heldPollSeen = new Promise((resolve) => { signalHeldPoll = resolve; });

function fail(message) {
  throw new Error("[Codeforces practice browser acceptance] " + message);
}

try {
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.addInitScript(() => {
    window.__openedUrls = [];
    window.open = (url) => {
      window.__openedUrls.push(String(url));
      return null;
    };
  });

  await page.route("https://codeforces.com/api/**", async (route) => {
    const url = new URL(route.request().url());
    if (route.request().method() !== "GET") codeforcesWriteRequests.push(route.request().method() + " " + url.pathname);
    if (url.pathname.endsWith("/problemset.problems")) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({
          status: "OK",
          result: {
            problems: [standardProblem],
            problemStatistics: [{ contestId: 2000, index: "A", solvedCount: 0 }],
          },
        }),
      });
    }
    return route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ status: "OK", result: [] }),
    });
  });

  await page.route("**/contests.json", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({
      bands: [{
        id: "practice-audit",
        label: "Practice audit",
        durationMinutes: 60,
        ratings: [800],
        contests: [{
          id: "practice-audit-contest",
          title: "Practice audit contest",
          problems: [{ contestId: 2000, index: "A", name: "A+B practice audit", rating: 800, topic: "Implementation" }],
        }],
      }],
    }),
  }));

  await page.route("**/api/codeforces-problem-asset?*", (route) => route.fulfill({
    status: 200,
    contentType: "image/png",
    body: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/lS8AAAAASUVORK5CYII=", "base64"),
  }));

  await page.route("**/api/codeforces-problem/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path.endsWith("/2000/A") || path.endsWith("/100001/A")) {
      return route.fulfill({ status: 200, contentType: "text/html", body: statement });
    }
    return route.fulfill({ status: 404, contentType: "application/json", body: JSON.stringify({ error: "Unknown audit problem" }) });
  });

  const corsHeaders = {
    "Access-Control-Allow-Origin": new URL(base).origin,
    "Access-Control-Allow-Headers": "content-type,accept",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Max-Age": "600",
  };
  await page.route("https://ce.judge0.com/**", async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      return route.fulfill({ status: 204, headers: corsHeaders });
    }
    if (request.method() === "POST") {
      judgeRequests.push(JSON.parse(request.postData() || "{}"));
      return route.fulfill({
        status: 201,
        contentType: "application/json",
        headers: corsHeaders,
        body: JSON.stringify({ token: "practice-audit-token" }),
      });
    }
    if (request.method() === "GET") {
      if (holdNextPoll) {
        holdNextPoll = false;
        signalHeldPoll();
        await new Promise((resolve) => { releaseHeldPoll = resolve; });
      }
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        headers: corsHeaders,
        body: JSON.stringify({
          token: "practice-audit-token",
          status: { id: 3, description: "Accepted" },
          stdout: "  3   \n",
          stderr: "",
          compile_output: "",
          time: "0.01",
          memory: 1024,
        }),
      });
    }
    return route.fulfill({ status: 405, headers: corsHeaders, body: "Method not allowed" });
  });

  const response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForFunction(() => {
    const library = document.querySelector("#cf-offline-library");
    const workspace = document.querySelector("#cf-practice-workspace");
    return Boolean(library && workspace && !workspace.checkVisibility() && library.checkVisibility());
  }, null, { timeout: 15000 });
  if (!response?.ok()) fail("Codeforces route failed: HTTP " + (response?.status() ?? "no response"));

  const problemButton = page.locator('#cf-problem-list [data-practice-key="2000-A"]');
  await problemButton.waitFor({ state: "visible", timeout: 30000 });
  await problemButton.click();
  await page.waitForFunction(
    () => document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );

  if (!(await page.locator("#cf-practice-statement").textContent()).includes("Read two integers")) {
    fail("the bounded Worker statement response was not rendered");
  }
  if (await page.locator("#cf-practice-statement script, #cf-practice-statement [onclick]").count()) {
    fail("untrusted statement scripts or event-handler attributes survived sanitization");
  }
  if (await page.evaluate(() => window.__cfPracticeXss === true)) fail("untrusted statement markup executed");
  if (!(await page.locator("#cf-practice-sample-list").textContent()).includes("1 2")) {
    fail("the published sample input was not parsed");
  }

  const code = "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ int a,b; cin >> a >> b; cout << a+b << '\\n'; }\n";
  await page.locator("#cf-practice-code").fill(code);
  await page.waitForFunction(
    () => localStorage.getItem("limitless.codeforces.practice-draft.v1.2000-A")?.includes("int main"),
    null,
    { timeout: 10000 },
  );

  await page.locator("#cf-practice-run").click();
  await page.waitForFunction(
    () => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 sample tests passed"),
    null,
    { timeout: 25000 },
  );
  if (judgeRequests.length !== 1) fail("the sample runner did not create exactly one Judge0 submission");
  if (judgeRequests[0].language_id !== 54 || judgeRequests[0].compiler_options !== "-std=gnu++17") {
    fail("the sample runner did not request the configured C++17 Judge0 runtime");
  }
  if (judgeRequests[0].stdin !== "1 2") fail("the parsed sample input was not sent to the execution request");

  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').waitFor({ state: "visible", timeout: 30000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
  await page.waitForFunction(
    () => document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );
  if (await page.locator("#cf-practice-code").inputValue() !== code) {
    fail("the local solution draft was not restored after reloading the page");
  }

  await page.locator("#cf-practice-submit").click();
  const standardSubmitUrl = await page.evaluate(() => window.__openedUrls.at(-1));
  if (standardSubmitUrl !== "https://codeforces.com/problemset/submit?contestId=2000&problemIndex=A") {
    fail("standard Codeforces submission handoff opened the wrong destination: " + standardSubmitUrl);
  }

  holdNextPoll = true;
  await page.locator("#cf-practice-run").click();
  await Promise.race([
    heldPollSeen,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Judge0 poll was not reached")), 15000)),
  ]);

  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), gymProblem);
  await page.waitForFunction(
    () => document.getElementById("cf-practice-title")?.textContent === "Gym A+B practice audit"
      && document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );
  if (typeof releaseHeldPoll !== "function") fail("the delayed Judge0 poll was not held for the problem-switch test");
  releaseHeldPoll();
  await page.waitForFunction(() => document.getElementById("cf-practice-run")?.disabled === false, null, { timeout: 15000 });
  if (await page.locator("#cf-practice-results .cf-practice-result").count()) {
    fail("a result from the previous problem was written into the newly selected Gym problem");
  }
  if (!(await page.locator("#cf-practice-run-status").textContent()).includes("Statement loaded")) {
    fail("a stale sample-run completion overwrote the new problem's status");
  }

  await page.locator("#cf-practice-code").fill(code);
  await page.locator("#cf-practice-submit").click();
  const openedUrls = await page.evaluate(() => window.__openedUrls);
  if (openedUrls.at(-1) !== "https://codeforces.com/gym/100001/submit?problemIndex=A") {
    fail("Gym submission handoff opened the wrong destination: " + openedUrls.at(-1));
  }
  if (codeforcesWriteRequests.length) fail("the workspace attempted an automatic Codeforces submission");
  if (judgeRequests.length !== 2) fail("the problem-switch test did not issue exactly one additional sample execution");
  if (pageErrors.length) fail("uncaught browser errors: " + pageErrors.join("; "));

  // Offline library: package the loaded problem, then reopen it with network access disabled.
  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-sample-count")?.textContent?.includes("1 sample"), null, { timeout: 20000 });
  await page.locator("#cf-practice-code").fill(code);
  await page.locator('#cf-problem-list [data-offline-select="2000-A"]').check();
  await page.locator("#cf-offline-download-selected").click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 1);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(record?.assetSummary?.embedded === 1);
  }, null, { timeout: 15000 });
  await page.locator('[data-offline-remove="2000-A"]').click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 1);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return !record;
  }, null, { timeout: 10000 });
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) { prototype.put = original; throw new DOMException("simulated quota exhaustion", "QuotaExceededError"); };
  });
  await page.locator("#cf-offline-download").click();
  await page.locator(".cf-storage-health").waitFor({ state: "visible", timeout: 10000 });
  if (!(await page.locator("#cf-offline-status").textContent()).includes("Download failed")) fail("a simulated IndexedDB quota failure was not surfaced");
  await page.locator(".cf-storage-health__item .cf-storage-health__button").click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 1);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(record && record.version === 1 && record.statementHtml.includes("Read two integers")
      && record.statementHtml.includes("data:image/png;base64,") && record.assetSummary?.embedded === 1
      && record.samples.length === 1);
  }, null, { timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });
  if (!(await page.locator("#cf-offline-status").textContent()).includes("after browser storage recovered")) fail("successful storage retry did not update the download status");
  await page.locator("#cf-offline-refresh").click();
  if (!(await page.locator('[data-offline-id="2000-A"]').textContent()).includes("Statement images checked")) fail("a complete package was not identified as having its detected statement images stored");
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller), null, { timeout: 15000 });
  const shellCacheReady = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration("/codeforces-red/");
    const keys = await caches.keys();
    const cache = await caches.open("limitless-codeforces-shell-v1");
    const required = [
      "/codeforces-red/", "/codeforces-red/index.html",
      "/codeforces-red/codeforces-red.css", "/codeforces-red/codeforces-problems.css",
      "/codeforces-red/codeforces-contests.css", "/codeforces-red/cp-learning-centre.css",
      "/codeforces-red/storage-health.css", "/codeforces-red/codeforces-red.js",
      "/codeforces-red/codeforces-problems.js", "/codeforces-red/codeforces-practice.js",
      "/codeforces-red/codeforces-offline.js", "/codeforces-red/codeforces-contests.js",
      "/codeforces-red/cp-learning-centre.js", "/codeforces-red/icpc-regional.js",
      "/codeforces-red/storage-health-core.js", "/codeforces-red/storage-health-ui.js",
      "/theme.css", "/hub-theme.css", "/site-theme.js", "/hub-theme.js",
      "/supabase/config.js", "/supabase/client.js", "/supabase/cloud-sync.js",
      "/supabase/auth.js", "/favicon.svg"
    ];
    const missing = [];
    for (const path of required) if (!(await cache.match(path))) missing.push(path);
    return { active: Boolean(registration?.active && keys.includes("limitless-codeforces-shell-v1")), missing };
  });
  if (!shellCacheReady.active || shellCacheReady.missing.length) fail("the service worker app shell is incomplete: " + shellCacheReady.missing.join(", "));
  await page.context().setOffline(true);
  const offlinePage = await page.context().newPage();
  offlinePage.on("pageerror", (error) => pageErrors.push(error.message));
  const offlineResponse = await offlinePage.goto(target, { waitUntil: "domcontentloaded", timeout: 30000 });
  if (!offlineResponse?.ok()) fail("cold offline navigation did not return the cached Codeforces app shell");
  if (!(await offlinePage.evaluate(() => Boolean(navigator.serviceWorker?.controller)))) fail("cold offline tab was not controlled by the installed service worker");
  await offlinePage.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
  await offlinePage.locator('[data-offline-open="2000-A"]').click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit" && document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"), null, { timeout: 10000 });
  if (!(await offlinePage.locator("#cf-practice-statement").textContent()).includes("Read two integers")) fail("downloaded statement did not open offline");
  if (await offlinePage.locator("#cf-practice-code").inputValue() !== code) fail("the offline workspace did not restore its local draft");
  if (!(await offlinePage.locator("#cf-practice-run-status").textContent()).includes("requires an execution runtime")) fail("offline execution limitation was not communicated");
  const offlineImage = await offlinePage.locator("#cf-practice-statement img").evaluate((img) => ({ src: img.getAttribute("src"), complete: img.complete, width: img.naturalWidth }));
  if (!offlineImage.src?.startsWith("data:image/png;base64,") || !offlineImage.complete || offlineImage.width < 1) fail("the embedded statement image did not render in the cold offline tab");
  await page.context().setOffline(false);
  if (pageErrors.length) fail("uncaught browser errors: " + pageErrors.join("; "));

  console.log("PASS Codeforces practice: catalogue launch, sanitized statement, sample parsing, mocked C++17 Judge0 execution, local draft restore, standard/Gym handoff, stale-run isolation, IndexedDB download and offline reopen.");
} finally {
  await browser.close();
}