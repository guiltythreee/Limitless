import assert from "node:assert/strict";
import { chromium } from "playwright";
import { assertCacheAssetClosure } from "../../shared/browser-acceptance/contracts.mjs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/", base).toString();
const standardProblem = { contestId: 2000, index: "A", name: "A+B practice audit", rating: 800, tags: ["implementation"] };
const gymProblem = { contestId: 100001, index: "A", name: "Gym A+B practice audit", rating: 800, tags: ["implementation"] };
const mathDelimiter = String.fromCharCode(36).repeat(3);
const statement = `<div class="problem-statement">
  <div class="header"><div class="title">A. A+B</div></div>
  <div class="statement">
    <p>Read two integers and print their sum.</p>
    <p>Equation: ${mathDelimiter}x^2 + 1 = 0${mathDelimiter}.</p>
    <img src="https://codeforces.com/problemset/images/audit.png" alt="Statement diagram">
    <span onclick="window.__cfPracticeXss = true">Safe text</span>
    <script>window.__cfPracticeXss = true</script>
  </div>
  <div class="sample-test">
    <div class="input"><div class="title">Input</div><pre>1 2</pre></div>
    <div class="output"><div class="title">Output</div><pre>3</pre></div>
  </div>
</div>`;

// This audit uses the offline library and an open problem together, so it keeps the
// panel inline. The full-screen split view is covered by audit-codeforces-split-workspace.mjs.
const keepPanelInline = () => window.addEventListener("DOMContentLoaded", () => window.addEventListener("limitless:codeforces-navigation-started",
  () => setTimeout(() => document.getElementById("cf-practice-workspace")?.classList.remove("cf-split"))));

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1365, height: 900 } });
await context.addInitScript(keepPanelInline);
// It types into the textarea, which is also the fallback if the editor fails to load.
// The editor itself is covered by audit-codeforces-code-editor.mjs.
await context.route("**/codeforces-editor.js", route => route.fulfill({ contentType: "text/javascript", body: "" }));
const katexBase = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
const handleKatexFixture = async route => {
  const url = new URL(route.request().url());
  if (url.pathname.endsWith("/katex.min.css")) {
    return route.fulfill({
      status: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      contentType: "text/css",
      body: "@font-face{font-family:KaTeX_Main;src:url(fonts/KaTeX_Main-Regular.woff2) format('woff2')} .katex{font-family:KaTeX_Main,sans-serif}",
    });
  }
  if (url.pathname.endsWith("/katex.min.js")) {
    return route.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*" }, contentType: "application/javascript", body: "window.katex = { version: '0.16.9' };" });
  }
  if (url.pathname.endsWith("/contrib/auto-render.min.js")) {
    return route.fulfill({
      status: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      contentType: "application/javascript",
      body: `window.renderMathInElement = function(root) {
        const delimiter = String.fromCharCode(36).repeat(3);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        const nodes = [];
        while (walker.nextNode()) if (walker.currentNode.nodeValue.includes(delimiter)) nodes.push(walker.currentNode);
        for (const node of nodes) {
          const fragment = document.createDocumentFragment();
          const parts = node.nodeValue.split(delimiter);
          parts.forEach((part, index) => {
            if (index % 2 === 1) {
              const span = document.createElement("span");
              span.className = "katex";
              span.textContent = part;
              fragment.append(span);
            } else if (part) fragment.append(document.createTextNode(part));
          });
          node.replaceWith(fragment);
        }
      };`,
    });
  }
  if (url.pathname.endsWith('.woff2') || url.pathname.endsWith('.woff') || url.pathname.endsWith('.ttf') || url.pathname.endsWith('.otf')) {
    return route.fulfill({ status: 200, headers: { "Access-Control-Allow-Origin": "*" }, contentType: "font/woff2", body: Buffer.from("KaTeX font cache fixture") });
  }
  return route.fulfill({ status: 404, body: "Unknown KaTeX asset" });
};
await context.route(katexBase + "**", handleKatexFixture);
const page = await context.newPage();
const pageErrors = [];
const judgeRequests = [];
const codeforcesWriteRequests = [];
let failNextProblemStatementFetch = false;
let holdNextPoll = false;
let releaseHeldPoll;
let signalHeldPoll;
const heldPollSeen = new Promise((resolve) => { signalHeldPoll = resolve; });
let holdNextPollForDisconnect = false;
let releaseDisconnectPoll;
let signalDisconnectPoll;
const disconnectPollSeen = new Promise((resolve) => { signalDisconnectPoll = resolve; });

function fail(message) {
  throw new Error("[Codeforces practice browser acceptance] " + message);
}

async function confirmOnlineRun(expectedRequestCount) {
  try {
    await page.waitForFunction(() => window.LimitlessCodeforcesExecution?.getJudge0Availability?.().available === true, null, { timeout: 10000 });
  } catch {
    const diagnostics = await page.evaluate(async () => {
      const sessionResult = await window.limitlessSupabase?.auth?.getSession?.().catch(() => null);
      return {
        hasSupabaseClient: Boolean(window.limitlessSupabase?.auth),
        sessionUserId: sessionResult?.data?.session?.user?.id || null,
        sessionAccessToken: Boolean(sessionResult?.data?.session?.access_token),
        storageKeyPresent: Boolean(localStorage.getItem("sb-notieqsfakkrqgusnthb-auth-token")),
        availability: window.LimitlessCodeforcesExecution?.getJudge0Availability?.() || null
      };
    });
    fail("the signed-in online provider did not become available: " + JSON.stringify(diagnostics));
  }
  const implicitProvider = await page.evaluate(() => window.LimitlessCodeforcesExecution?.selectProvider({
    language: "cpp17", sourceCode: document.getElementById("cf-practice-code")?.value || ""
  })?.id || null);
  if (implicitProvider === "judge0-compatible") fail("the configured online provider was selected without explicit learner consent");
  const button = page.locator("#cf-practice-results button").filter({ hasText: "Run with online runner" }).last();
  await button.waitFor({ state: "visible", timeout: 10000 });
  const notices = await page.locator("#cf-practice-results small").allTextContents();
  if (!notices.some(text => text.includes("Do not continue if you do not want to share them"))) {
    fail("the online-run consent action did not disclose source/input transfer");
  }
  if (judgeRequests.length !== expectedRequestCount) {
    fail("the remote runner received source/input before the learner consented");
  }
  await button.click();
}

try {
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.context().addInitScript(() => {
    const now = Math.floor(Date.now() / 1000);
    localStorage.setItem("sb-notieqsfakkrqgusnthb-auth-token", JSON.stringify({
      access_token: "audit-access-token",
      token_type: "bearer",
      expires_in: 3600,
      expires_at: now + 3600,
      refresh_token: "audit-refresh-token",
      user: {
        id: "00000000-0000-4000-8000-000000000123",
        aud: "authenticated",
        role: "authenticated",
        email: "practice-audit@limitless.test"
      }
    }));
    window.__openedUrls = [];
    window.open = (url) => {
      window.__openedUrls.push(String(url));
      return null;
    };
    window.__storagePersistCalls = 0;
    window.__storagePersistGranted = false;
    window.__draftAuditTrace = [];
    window.__draftAuditInsideEditorInput = false;
    const NativeBroadcastChannel = window.BroadcastChannel;
    if (NativeBroadcastChannel) {
      window.BroadcastChannel = class extends NativeBroadcastChannel {
        constructor(name) {
          super(name);
          const originalPostMessage = this.postMessage.bind(this);
          this.postMessage = data => {
            window.__draftAuditTrace.push({ op: "broadcast-post", name, data });
            return originalPostMessage(data);
          };
          this.addEventListener("message", event => {
            window.__draftAuditTrace.push({ op: "broadcast-receive", name, data: event.data });
          });
        }
      };
    }
    const originalSetTimeout = window.setTimeout.bind(window);
    const originalClearTimeout = window.clearTimeout.bind(window);
    window.setTimeout = (callback, delay, ...args) => {
      if (window.__draftAuditInsideEditorInput) {
        let timerId;
        timerId = originalSetTimeout((...callbackArgs) => {
          window.__draftAuditTrace.push({ op: "timer-fired", delay, timerId });
          return callback(...callbackArgs);
        }, delay, ...args);
        window.__draftAuditTrace.push({ op: "timer-scheduled", delay, timerId });
        return timerId;
      }
      return originalSetTimeout(callback, delay, ...args);
    };
    window.clearTimeout = timerId => {
      window.__draftAuditTrace.push({ op: "timer-cleared", timerId, insideInput: window.__draftAuditInsideEditorInput });
      return originalClearTimeout(timerId);
    };
    document.addEventListener("visibilitychange", () => {
      window.__draftAuditTrace.push({ op: "visibilitychange", state: document.visibilityState });
    });
    const originalAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, listener, options) {
      if (this?.id === "cf-practice-code" && type === "input" && typeof listener === "function") {
        window.__draftAuditTrace.push({ op: "listener-registered", name: listener.name || "anonymous" });
        const wrapped = function (event) {
          let activeProblem = false;
          try { activeProblem = Boolean(window.LimitlessCodeforcesPractice?.currentPackage?.()); } catch {}
          window.__draftAuditTrace.push({
            op: "listener-enter", name: listener.name || "anonymous", activeProblem,
            disabled: this.disabled, status: document.getElementById("cf-practice-save-status")?.textContent || ""
          });
          window.__draftAuditInsideEditorInput = true;
          const result = listener.call(this, event);
          window.__draftAuditInsideEditorInput = false;
          window.__draftAuditTrace.push({
            op: "listener-exit", name: listener.name || "anonymous",
            status: document.getElementById("cf-practice-save-status")?.textContent || ""
          });
          return result;
        };
        return originalAddEventListener.call(this, type, wrapped, options);
      }
      return originalAddEventListener.call(this, type, listener, options);
    };
    Object.defineProperty(navigator, "storage", {
      configurable: true,
      value: {
        persist: async () => {
          window.__storagePersistCalls += 1;
          return window.__storagePersistGranted;
        },
        estimate: async () => ({ usage: 1024, quota: 1048576 }),
      },
    });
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
            problems: [
              standardProblem,
              ...Array.from({ length: 60 }, (_, index) => ({
                contestId: 2001 + index,
                index: "A",
                name: "Bulk selection fixture " + (index + 1),
                rating: 800,
                tags: ["implementation"],
              })),
            ],
            problemStatistics: [
              { contestId: 2000, index: "A", solvedCount: 1000000 },
              ...Array.from({ length: 60 }, (_, index) => ({
                contestId: 2001 + index,
                index: "A",
                solvedCount: 60 - index,
              })),
            ],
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
      if (failNextProblemStatementFetch) {
        failNextProblemStatementFetch = false;
        return route.fulfill({ status: 503, contentType: "text/plain", body: "simulated refresh failure" });
      }
      return route.fulfill({ status: 200, contentType: "text/html", body: statement });
    }
    return route.fulfill({ status: 404, contentType: "application/json", body: JSON.stringify({ error: "Unknown audit problem" }) });
  });

  // Simulate an owner-configured endpoint. The UI must still require a separate
  // learner action before any source code or test input is sent.
  await page.route("**/api/code-execution/config", async (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ available: true }),
  }));

  await page.route("**/api/code-execution/submissions**", async (route) => {
    const request = route.request();
    if (request.headers()["authorization"] !== "Bearer audit-access-token") {
      fail("the online runner did not send the signed-in learner's Supabase access token");
    }
    if (request.method() === "POST") {
      judgeRequests.push(JSON.parse(request.postData() || "{}"));
      return route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ token: "practice-audit-token" }),
      });
    }
    if (request.method() === "GET") {
      if (holdNextPollForDisconnect) {
        holdNextPollForDisconnect = false;
        signalDisconnectPoll();
        await new Promise((resolve) => { releaseDisconnectPoll = resolve; });
      }
      if (holdNextPoll) {
        holdNextPoll = false;
        signalHeldPoll();
        await new Promise((resolve) => { releaseHeldPoll = resolve; });
      }
      const submittedInput = String(judgeRequests[judgeRequests.length - 1]?.stdin || "1 2").trim().split(/\s+/).map(Number);
      const output = submittedInput.length >= 2 && submittedInput.slice(0, 2).every(Number.isFinite)
        ? String(submittedInput[0] + submittedInput[1]) + "\n"
        : "3\n";
      try {
        return await route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            token: "practice-audit-token",
            status: { id: 3, description: "Accepted" },
            stdout: output,
            stderr: "",
            compile_output: "",
            time: "0.01",
            memory: 1024,
          }),
        });
      } catch (error) {
        if (request.failure()) return;
        throw error;
      }
    }
    return route.fulfill({ status: 405, body: "Method not allowed" });
  });

  await page.route("**/__offline-migration-seed__", (route) => route.fulfill({
    status: 200,
    contentType: "text/html",
    body: "<!doctype html><html><body>IndexedDB migration seed</body></html>",
  }));
  await page.goto(new URL("/codeforces-red/__offline-migration-seed__", base).toString(), { waitUntil: "domcontentloaded" });
  await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 2);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore("problems", { keyPath: "id" });
      const customTests = db.createObjectStore("customTests", { keyPath: "id" });
      customTests.createIndex("problemId", "problemId", { unique: false });
    };
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const tx = db.transaction(["problems", "customTests"], "readwrite");
    tx.objectStore("problems").put({
      id: "1999-A",
      version: 1,
      problem: { contestId: 1999, index: "A", name: "V2 migration fixture", rating: 800, tags: [], type: "standard" },
      statementHtml: '<div class="problem-statement"><p>Preserved by the v3 upgrade.</p></div>',
      samples: [],
      downloadedAt: new Date().toISOString(),
    });
    tx.objectStore("customTests").put({
      id: "1999-A:migration",
      problemId: "1999-A",
      label: "Preserved migration test",
      input: "3 4",
      expectedOutput: "7",
      comparisonMode: "tokens",
      createdAt: new Date().toISOString(),
    });
    await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error); });
    db.close();
  });

  const response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
  const explorer = page.locator("#codeforces-problems");
  if (await explorer.getAttribute("open") !== null) fail("the problem explorer should start collapsed");
  await explorer.locator(".cf-explorer-summary").click();
  await page.waitForFunction(() => typeof window.LimitlessCodeforcesOffline?.createDraftVersion === "function"
    && typeof window.LimitlessCodeforcesPractice?.openOffline === "function", null, { timeout: 15000 });
  await page.evaluate(() => {
    window.__draftAuditTrace = window.__draftAuditTrace || [];
    const store = window.LimitlessCodeforcesOffline;
    const originalGetDraft = store.getDraft.bind(store);
    const originalSaveDraft = store.saveDraft.bind(store);
    store.getDraft = async (...args) => {
      const record = await originalGetDraft(...args);
      window.__draftAuditTrace.push({ op: "get", source: String(record?.sourceCode || "").slice(0, 80), revision: record?.revision || 0 });
      return record;
    };
    store.saveDraft = async (...args) => {
      const result = await originalSaveDraft(...args);
      window.__draftAuditTrace.push({
        op: "save", source: String(args[1]?.sourceCode || "").slice(0, 80),
        baseRevision: args[1]?.baseRevision, status: result?.status,
        revision: result?.record?.revision, currentRevision: result?.current?.revision
      });
      return result;
    };
  });
  await page.waitForFunction(() => {
    const library = document.querySelector("#cf-offline-library");
    const workspace = document.querySelector("#cf-practice-workspace");
    return Boolean(library && workspace && !workspace.checkVisibility() && library.checkVisibility());
  }, null, { timeout: 15000 });
  if (!response?.ok()) fail("Codeforces route failed: HTTP " + (response?.status() ?? "no response"));
  await page.locator('[data-offline-id="1999-A"]').waitFor({ state: "visible", timeout: 15000 });
  const migration = await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const hasCustomTests = db.objectStoreNames.contains("customTests");
    const indexPresent = hasCustomTests && db.transaction("customTests", "readonly").objectStore("customTests").indexNames.contains("problemId");
    const hasDrafts = db.objectStoreNames.contains("drafts");
    const draftIndexPresent = hasDrafts && db.transaction("drafts", "readonly").objectStore("drafts").indexNames.contains("draftId");
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("1999-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    const customTest = await new Promise((resolve, reject) => { const get = db.transaction("customTests", "readonly").objectStore("customTests").get("1999-A:migration"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return { hasCustomTests, indexPresent, hasDrafts, draftIndexPresent, preserved: Boolean(record?.statementHtml?.includes("Preserved by the v3 upgrade")), customTestPreserved: customTest?.input === "3 4" && customTest?.expectedOutput === "7" };
  });
  if (!migration.hasCustomTests || !migration.indexPresent || !migration.hasDrafts || !migration.draftIndexPresent || !migration.preserved || !migration.customTestPreserved) fail("the v2-to-v3 IndexedDB migration did not create the draft store while preserving existing offline packages and custom tests");
  await page.evaluate(async () => { await window.LimitlessCodeforcesOffline.remove("1999-A"); await window.LimitlessCodeforcesOffline.removeCustomTest("1999-A:migration"); });

  const closedConnectionRecovery = await page.evaluate(async () => {
    const nativeTransaction = IDBDatabase.prototype.transaction;
    let forcedClose = 0;
    IDBDatabase.prototype.transaction = function (storeName, mode) {
      if (!forcedClose && storeName === "problems" && mode === "readonly") {
        forcedClose += 1;
        this.close();
        throw new DOMException("simulated closed Codeforces database connection", "InvalidStateError");
      }
      return nativeTransaction.apply(this, arguments);
    };
    try {
      const records = await window.LimitlessCodeforcesOffline.list();
      return { forcedClose, recordsReadable: Array.isArray(records) };
    } finally {
      IDBDatabase.prototype.transaction = nativeTransaction;
    }
  });
  if (closedConnectionRecovery.forcedClose !== 1 || !closedConnectionRecovery.recordsReadable) {
    fail("the offline library did not recover a read after its cached IndexedDB connection closed");
  }

  const legacyDraft = "// legacy localStorage draft\nint main(){ return 0; }\n";
  await page.evaluate((source) => localStorage.setItem("limitless.codeforces.practice-draft.v1.2000-A", source), legacyDraft);
  const problemButton = page.locator('#cf-problem-list [data-practice-key="2000-A"]');
  await problemButton.waitFor({ state: "visible", timeout: 30000 });
  if (await page.locator("#cf-learning-analytics").getAttribute("open") !== null) fail("learning analytics should be collapsed by default");
  await page.locator("#cf-learning-analytics summary").click();
  await page.waitForFunction(
    () => document.getElementById("cf-learning-analytics-content")?.textContent?.includes("Solve duration is not reported"),
    null,
    { timeout: 15000 }
  );
  const analyticsText = await page.locator("#cf-learning-analytics-content").textContent();
  if (!analyticsText.includes("Local and remote practice-test results are not included")
    || !analyticsText.includes("Official submission history")) {
    fail("learning analytics did not disclose its official-history source and denominator");
  }
  await problemButton.click();
  await page.waitForFunction(
    () => document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );
  await page.waitForFunction(async (expected) => {
    const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
    const editor = document.getElementById("cf-practice-code");
    return editor?.value === expected && !editor.disabled && draft?.sourceCode === expected;
  }, legacyDraft, { timeout: 10000 });

  if (!(await page.locator("#cf-practice-statement").textContent()).includes("Read two integers")) {
    fail("the bounded Worker statement response was not rendered");
  }
  await page.locator("#cf-practice-statement .katex").waitFor({ state: "visible", timeout: 10000 });
  if (!(await page.locator("#cf-practice-statement .katex").textContent()).includes("x^2 + 1 = 0")) {
    fail("the online statement math was not rendered through the KaTeX auto-render boundary");
  }
  if (await page.locator("#cf-practice-statement script, #cf-practice-statement [onclick]").count()) {
    fail("untrusted statement scripts or event-handler attributes survived sanitization");
  }
  if (await page.evaluate(() => window.__cfPracticeXss === true)) fail("untrusted statement markup executed");
  if (!(await page.locator("#cf-practice-sample-list").textContent()).includes("1 2")) {
    fail("the published sample input was not parsed");
  }

  const code = "#include <bits/stdc++.h>\nusing namespace std;\nint main(){ int a,b; cin >> a >> b; cout << a+b << '\\n'; }\n";
  const normalizeSource = value => String(value || "").replace(/\r\n/g, "\n").trimEnd();
  await page.locator("#cf-practice-code").fill(code);
  // The editor debounces durable writes for 450 ms. Wait from the test
  // process rather than using the page's instrumented setTimeout wrapper.
  await page.waitForTimeout(600);
  let initialDraft = null;
  let initialDraftStatus = "";
  const draftSaveDeadline = Date.now() + 10000;
  while (Date.now() < draftSaveDeadline) {
    const observed = await page.evaluate(async () => ({
      draft: await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }),
      status: document.getElementById("cf-practice-save-status")?.textContent || ""
    }));
    initialDraft = observed.draft;
    initialDraftStatus = observed.status;
    if (normalizeSource(initialDraft?.sourceCode) === normalizeSource(code) && initialDraftStatus.includes("Saved locally · revision")) break;
    await page.waitForTimeout(100);
  }
  if (normalizeSource(initialDraft?.sourceCode) !== normalizeSource(code)) {
    const trace = await page.evaluate(() => window.__draftAuditTrace || []);
    fail("the first editor draft was not durably saved before the version test: " + JSON.stringify({
      expected: code.slice(0, 120), actual: String(initialDraft?.sourceCode || "").slice(0, 120),
      revision: initialDraft?.revision, status: initialDraftStatus, pageErrors, trace
    }));
  }
  const unchangedInputRevision = initialDraft.revision;
  await page.locator("#cf-practice-code").evaluate(editor => editor.dispatchEvent(new Event("input", { bubbles: true })));
  await page.waitForTimeout(600);
  const unchangedInputDraft = await page.evaluate(async () => ({
    draft: await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }),
    status: document.getElementById("cf-practice-save-status")?.textContent || ""
  }));
  if (unchangedInputDraft.draft?.revision !== unchangedInputRevision
    || normalizeSource(unchangedInputDraft.draft?.sourceCode) !== normalizeSource(code)
    || !unchangedInputDraft.status.includes("Saved locally · revision")) {
    fail("an unchanged editor input created a new draft revision or lost the saved status: " + JSON.stringify({
      beforeRevision: unchangedInputRevision, afterRevision: unchangedInputDraft.draft?.revision,
      status: unchangedInputDraft.status
    }));
  }
  await page.locator("#cf-practice-draft-history summary").click();
  await page.locator("#cf-practice-draft-version-name").fill("Known-good addition");
  await page.locator("#cf-practice-draft-save-version").click();
  await page.waitForFunction(async () => {
    const versions = await window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" });
    return versions.some(version => version.label === "Known-good addition");
  }, null, { timeout: 10000 });
  const editorSourceBeforeCheckpoint = await page.locator("#cf-practice-code").inputValue();
  const namedVersion = await page.evaluate(async () => (await window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" })).find(version => version.label === "Known-good addition"));
  if (!namedVersion || normalizeSource(namedVersion.sourceCode) !== normalizeSource(editorSourceBeforeCheckpoint)) {
    fail("the named checkpoint did not capture the visible editor source: " + JSON.stringify({
      editor: editorSourceBeforeCheckpoint.slice(0, 120),
      named: String(namedVersion?.sourceCode || "").slice(0, 120),
      revision: namedVersion?.revision,
      id: namedVersion?.id
    }));
  }
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) {
      if (this.name !== "drafts") return original.apply(this, args);
      prototype.put = original;
      throw new DOMException("simulated checkpoint quota exhaustion", "QuotaExceededError");
    };
  });
  await page.locator("#cf-practice-draft-version-name").fill("Quota-failed checkpoint");
  await page.locator("#cf-practice-draft-save-version").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-save-status")?.textContent?.includes("Browser storage is full")
    && document.getElementById("cf-practice-save-status")?.textContent?.includes("browser recovery copy"), null, { timeout: 10000 });
  const versionsAfterQuotaFailure = await page.evaluate(() => window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" }));
  if (versionsAfterQuotaFailure.some(version => version.label === "Quota-failed checkpoint")
    || !versionsAfterQuotaFailure.some(version => version.label === "Known-good addition")) {
    fail("a quota-failed named checkpoint replaced or removed an existing saved version");
  }
  await page.locator("#cf-practice-draft-version-name").fill("");
  const changedCode = code.replace("cout << a+b", "cout << a-b");
  await page.locator("#cf-practice-code").fill(changedCode);
  await page.waitForFunction(async () => {
    const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
    const versions = await window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" });
    return draft?.sourceCode?.includes("a-b") && versions.some(version => version.sourceCode?.includes("a+b"))
      && document.getElementById("cf-practice-save-status")?.textContent?.includes("Saved locally · revision");
  }, null, { timeout: 10000 });
  const savedVersions = await page.evaluate(() => window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" }));
  if (!savedVersions.some(version => version.sourceCode.includes("a+b"))) fail("the previous editor source was not retained in draft history: " + JSON.stringify(savedVersions.map(version => ({ label: version.label, revision: version.revision, sourceCode: String(version.sourceCode || "").slice(0, 120) }))));
  await page.locator('[data-draft-restore="' + namedVersion.id + '"]').click();
  await page.waitForFunction((expected) => document.getElementById("cf-practice-code")?.value === expected, code, { timeout: 10000 });
  const pendingRestoreCode = code.replace("a+b", "a-b") + "\n// saved before restoring a checkpoint";
  await page.locator("#cf-practice-code").fill(pendingRestoreCode);
  await page.locator('[data-draft-restore="' + namedVersion.id + '"]').click();
  await page.waitForFunction(async ({ expected, restored }) => {
    const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
    const versions = await window.LimitlessCodeforcesOffline.listDraftVersions({ contestId: 2000, index: "A" });
    return draft?.sourceCode === restored && versions.some(version => version.sourceCode === expected);
  }, { expected: pendingRestoreCode, restored: code }, { timeout: 15000 });
  const conflictCheck = await page.evaluate(async () => {
    const problem = { contestId: 2000, index: "A" };
    const current = await window.LimitlessCodeforcesOffline.getDraft(problem);
    const result = await window.LimitlessCodeforcesOffline.saveDraft(problem, {
      sourceCode: "// conflicting tab copy\\n", baseRevision: Math.max(0, current.revision - 1), writerId: "browser-audit-second-tab"
    });
    const preserved = await window.LimitlessCodeforcesOffline.getDraft(problem);
    const conflicts = await window.LimitlessCodeforcesOffline.listDraftConflicts(problem);
    return { status: result?.status, currentSource: preserved?.sourceCode, conflictSource: conflicts[0]?.sourceCode, conflictId: conflicts[0]?.id };
  });
  if (conflictCheck.status !== "conflict" || !conflictCheck.currentSource.includes("a+b") || !conflictCheck.conflictSource.includes("conflicting tab")) fail("a stale concurrent edit overwrote the current draft instead of preserving both copies");
  const revisionBeforeConflictReload = await page.evaluate(async () => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.revision);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  const explorerAfterReload = page.locator("#codeforces-problems");
  if (await explorerAfterReload.getAttribute("open") !== null) fail("the problem explorer should remain collapsed after a fresh navigation");
  await explorerAfterReload.locator(".cf-explorer-summary").click();
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').waitFor({ state: "visible", timeout: 30000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
  await page.waitForFunction(() => !document.getElementById("cf-practice-draft-conflict")?.hidden, null, { timeout: 15000 });
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => !document.getElementById("cf-practice-workspace")?.hidden && document.getElementById("cf-practice-code")?.disabled, null, { timeout: 5000 });
  await page.locator('#cf-practice-draft-conflict [data-draft-conflict-choice="current"]').click();
  await page.waitForFunction(async (expected) => {
    const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
    return document.getElementById("cf-practice-draft-conflict")?.hidden && draft?.sourceCode === expected;
  }, code, { timeout: 10000 });
  const revisionAfterReload = await page.evaluate(async () => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.revision);
  if (revisionAfterReload !== revisionBeforeConflictReload) fail("opening an unchanged draft after reload created a spurious new revision");

  const interruptedCode = code.replace("cout << a+b", "cout << a-b") + "\n// recovered after interrupted write";
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) {
      if (this.name !== "drafts" || !window.__draftWriteFailure) return original.apply(this, args);
      const mode = window.__draftWriteFailure;
      window.__draftWriteFailure = null;
      prototype.put = original;
      if (mode === "abort") {
        this.transaction.abort();
        throw new DOMException("simulated interrupted draft transaction", "AbortError");
      }
      throw new DOMException("simulated draft quota exhaustion", "QuotaExceededError");
    };
    window.__draftWriteFailure = "abort";
  });
  await page.locator("#cf-practice-code").fill(interruptedCode);
  await page.waitForFunction(() => document.getElementById("cf-practice-save-status")?.textContent?.includes("browser recovery copy"), null, { timeout: 10000 });
  await page.waitForFunction(() => document.querySelector(".cf-storage-health")?.textContent?.includes("browser recovery copy is available"), null, { timeout: 10000 });
  const interruptedState = await page.evaluate(async () => ({
    current: await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }),
    mirror: JSON.parse(localStorage.getItem("limitless.codeforces.practice-draft-meta.v1.2000-A") || "null")
  }));
  if (interruptedState.current?.sourceCode !== code || interruptedState.mirror?.sourceCode !== interruptedCode) fail("an interrupted draft transaction replaced the last good record or lost its browser recovery copy");
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  if (await page.locator("#codeforces-problems").getAttribute("open") !== null) fail("the explorer should be collapsed after a fresh page load");
  await page.locator("#codeforces-problems .cf-explorer-summary").click();
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').waitFor({ state: "visible", timeout: 30000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
  await page.waitForFunction(async (expected) => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.sourceCode === expected, interruptedCode, { timeout: 15000 });

  const quotaCode = interruptedCode.replace("a-b", "a+b") + "\n// recovered after quota failure";
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) {
      if (this.name !== "drafts" || !window.__draftWriteFailure) return original.apply(this, args);
      window.__draftWriteFailure = null;
      prototype.put = original;
      throw new DOMException("simulated draft quota exhaustion", "QuotaExceededError");
    };
    window.__draftWriteFailure = "quota";
  });
  await page.locator("#cf-practice-code").fill(quotaCode);
  await page.waitForFunction(() => document.getElementById("cf-practice-save-status")?.textContent?.includes("browser recovery copy"), null, { timeout: 10000 });
  const quotaState = await page.evaluate(async () => ({
    current: await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }),
    mirror: JSON.parse(localStorage.getItem("limitless.codeforces.practice-draft-meta.v1.2000-A") || "null")
  }));
  if (quotaState.current?.sourceCode !== interruptedCode || quotaState.mirror?.sourceCode !== quotaCode) fail("a quota failure replaced the last good draft or lost its recovery copy");
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  if (await page.locator("#codeforces-problems").getAttribute("open") !== null) fail("the explorer should be collapsed after a fresh page load");
  await page.locator("#codeforces-problems .cf-explorer-summary").click();
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').waitFor({ state: "visible", timeout: 30000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
  await page.waitForFunction(async (expected) => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.sourceCode === expected, quotaCode, { timeout: 15000 });

  await page.locator("#cf-practice-run").click();
  await confirmOnlineRun(0);
  try {
    await page.waitForFunction(
      () => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 sample tests passed"),
      null,
      { timeout: 25000 },
    );
  } catch (error) {
    const diagnostics = await page.evaluate(() => ({
      status: document.getElementById("cf-practice-run-status")?.textContent,
      results: document.getElementById("cf-practice-results")?.innerText,
    }));
    throw new Error("Codeforces sample execution did not complete: " + JSON.stringify({ diagnostics, judgeRequests }) + "; " + error.message);
  }
  if (judgeRequests.length !== 1) fail("the sample runner did not create exactly one remote-provider submission");
  if (judgeRequests[0].stdin !== "1 2") fail("the parsed sample input was not sent to the execution request");

  await page.locator("#cf-practice-custom-tests summary").click();
  await page.locator("#cf-practice-custom-label").fill("Ten plus twenty");
  await page.locator("#cf-practice-custom-input").fill("10 20");
  await page.locator("#cf-practice-custom-expected").fill("30");
  await page.locator("#cf-practice-custom-save").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("1 saved"), null, { timeout: 10000 });
  const savedCustomTests = await page.evaluate(() => window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" }));
  if (savedCustomTests.length !== 1 || savedCustomTests[0].input !== "10 20" || savedCustomTests[0].expectedOutput !== "30") fail("custom test was not persisted in its per-problem IndexedDB store");
  const draftBeforeCustomQuota = await page.evaluate(async () => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.sourceCode);
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) {
      if (this.name !== "customTests") return original.apply(this, args);
      prototype.put = original;
      throw new DOMException("simulated custom-test quota exhaustion", "QuotaExceededError");
    };
  });
  await page.locator("#cf-practice-custom-label").fill("Quota-failed test");
  await page.locator("#cf-practice-custom-input").fill("99 1");
  await page.locator("#cf-practice-custom-expected").fill("100");
  await page.locator("#cf-practice-custom-save").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-status")?.textContent?.includes("Browser storage is full")
    && document.getElementById("cf-practice-custom-status")?.textContent?.includes("existing saved tests are unchanged"), null, { timeout: 10000 });
  const customStateAfterQuota = await page.evaluate(async () => ({
    tests: await window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" }),
    draft: (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.sourceCode
  }));
  if (customStateAfterQuota.tests.length !== 1 || customStateAfterQuota.tests[0].id !== savedCustomTests[0].id
    || customStateAfterQuota.draft !== draftBeforeCustomQuota) {
    fail("a custom-test quota failure changed an existing saved test or the editor draft");
  }
  await page.locator("#cf-practice-custom-label").fill("");
  await page.locator("#cf-practice-custom-input").fill("");
  await page.locator("#cf-practice-custom-expected").fill("");
  await page.locator('[data-custom-edit="' + savedCustomTests[0].id + '"]').click();
  // editCustomTest awaits IndexedDB; wait for the original record to hydrate
  // the form before submitting, or a fast browser can save incomplete values.
  await page.waitForFunction((id) => {
    return document.getElementById("cf-practice-custom-edit-id")?.value === id
      && document.getElementById("cf-practice-custom-input")?.value === "10 20"
      && document.getElementById("cf-practice-custom-expected")?.value === "30";
  }, savedCustomTests[0].id, { timeout: 10000 });
  await page.locator("#cf-practice-custom-label").fill("Ten plus twenty edited");
  await page.locator("#cf-practice-custom-save").click();
  await page.waitForFunction(async () => {
    const tests = await window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" });
    return tests.length === 1 && tests[0].label === "Ten plus twenty edited"
      && tests[0].input === "10 20" && tests[0].expectedOutput === "30";
  }, null, { timeout: 10000 });
  await page.locator("#cf-practice-custom-run").click();
  await confirmOnlineRun(1);
  try {
    await page.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 custom tests executed"), null, { timeout: 25000 });
  } catch (error) {
    const state = await page.evaluate(() => ({
      runStatus: document.getElementById("cf-practice-run-status")?.textContent,
      customStatus: document.getElementById("cf-practice-custom-status")?.textContent,
      customRunDisabled: document.getElementById("cf-practice-custom-run")?.disabled,
      online: navigator.onLine,
      provider: window.LimitlessCodeforcesExecution?.selectProvider({ language: "cpp17", sourceCode: document.getElementById("cf-practice-code")?.value })?.id,
      resultCount: document.querySelectorAll("#cf-practice-results .cf-practice-result").length,
      lastResultText: document.querySelector("#cf-practice-results")?.innerText || ""
    }));
    state.judgeRequestCount = judgeRequests.length;
    state.judgeRequests = judgeRequests.map(({stdin, language_id}) => ({stdin, language_id}));
    fail("custom test execution did not finish: " + JSON.stringify(state) + "; " + error.message);
  }
  if (judgeRequests.length !== 2 || judgeRequests[1].stdin !== "10 20") fail("custom test input was not sent through the existing remote-provider execution path");
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-status")?.textContent?.includes("Custom test run finished"), null, { timeout: 10000 });

  if (!(await page.locator("#cf-stress-run").isDisabled())) fail("stress execution was enabled without a compatible local provider");
  await page.evaluate(() => {
    window.__stressTestProviderCalls = [];
    window.__unregisterStressTestProvider = window.LimitlessCodeforcesExecution.registerProvider({
      id: "browser-stress-contract-test",
      label: "Deterministic browser test provider",
      priority: 1,
      requiresNetwork: false,
      stressCapabilities: {
        dedicatedWorker: true,
        terminatesOnAbort: true,
        enforcesOutputLimit: true,
        enforcesMemoryLimit: true
      },
      canExecute: context => context.language === "cpp17",
      async execute(context) {
        window.__stressTestProviderCalls.push({
          role: context.role || "single-case-replay",
          stdin: context.stdin,
          seed: context.seed,
          iteration: context.iteration
        });
        return {
          status: "Accepted",
          stdout: context.role === "candidate" ? "candidate-output" : "reference-output"
        };
      }
    });
  });
  await page.locator("#cf-stress-workbench > summary").click();
  if (await page.locator("#cf-stress-run").isDisabled()) fail("the safety-capable test-only local provider did not enable stress execution");
  await page.locator("#cf-stress-reference").fill("int main(){ /* brute force reference */ }");
  await page.locator("#cf-stress-workbench .cf-stress-settings > summary").first().click();
  await page.locator("#cf-stress-generator-type").selectOption("array");
  await page.locator("#cf-stress-min-size").fill("1");
  await page.locator("#cf-stress-max-size").fill("3");
  await page.locator("#cf-stress-seed").fill("17");
  await page.locator("#cf-stress-iterations").fill("3");
  await page.locator("#cf-stress-run").click();
  await page.waitForFunction(
    () => document.getElementById("cf-stress-result")?.textContent?.includes("First mismatch")
      && !document.getElementById("cf-stress-save-counterexample")?.hidden,
    null,
    { timeout: 10000 }
  );
  const stressUiRun = await page.evaluate(() => ({
    calls: window.__stressTestProviderCalls,
    result: document.getElementById("cf-stress-result")?.textContent || "",
    provider: window.LimitlessCodeforcesExecution.selectProvider({
      language: "cpp17", sourceCode: document.getElementById("cf-practice-code")?.value || ""
    })?.id
  }));
  if (stressUiRun.provider !== "browser-stress-contract-test" || stressUiRun.calls.length !== 2
    || stressUiRun.calls[0].role !== "reference" || stressUiRun.calls[1].role !== "candidate"
    || stressUiRun.calls.some(call => !call.stdin || call.seed !== 17 || call.iteration !== 0)
    || !stressUiRun.result.includes("candidate-output") || !stressUiRun.result.includes("reference-output")) {
    fail("learner-facing stress UI did not run one deterministic reference/candidate pair with the configured seed: " + JSON.stringify(stressUiRun));
  }
  if (judgeRequests.length !== 2) fail("the stress loop unexpectedly used the remote remote-provider provider");
  await page.locator("#cf-stress-save-counterexample").click();
  await page.waitForFunction(
    () => document.getElementById("cf-stress-saved-list")?.textContent?.includes("Stress tokens · seed 17 · case 1"),
    null,
    { timeout: 10000 }
  );
  const savedStressCase = await page.evaluate(async () => {
    const tests = await window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" });
    return tests.find(test => String(test.label || "").startsWith("Stress tokens · seed 17"));
  });
  if (!savedStressCase || savedStressCase.expectedOutput !== "reference-output") {
    fail("the workbench did not persist the first mismatch through the existing custom-test store");
  }
  await page.locator("#cf-stress-workbench .cf-stress-settings > summary").nth(1).click();
  await page.locator('[data-stress-replay="' + savedStressCase.id + '"]').click();
  await page.waitForFunction(
    () => document.getElementById("cf-stress-status")?.textContent?.includes("Single-case replay finished"),
    null,
    { timeout: 10000 }
  );
  const replayText = await page.locator("#cf-stress-result").textContent();
  if (!replayText.includes("Replay passed") || !replayText.includes("reference-output")) {
    fail("saved stress counterexample did not replay through the selected single-case provider: " + replayText);
  }
  await page.evaluate(async id => {
    await window.LimitlessCodeforcesOffline.removeCustomTest(id);
    window.__unregisterStressTestProvider?.();
  }, savedStressCase.id);
  await page.evaluate(() => window.LimitlessCodeforcesStressWorkbench.refresh());

  const stressCounterexample = await page.evaluate(async () => {
    const problem = { contestId: 2000, index: 'A' };
    const saved = await window.LimitlessCodeforcesOffline.saveStressCounterexample(problem, {
      status: 'mismatch', seed: 4294967295, iteration: 6, comparison: 'exact',
      input: '', expected: '', actual: 'unexpected output',
    });
    const records = await window.LimitlessCodeforcesOffline.listCustomTests(problem);
    const persisted = records.find((record) => record.id === saved.id);
    let rejectedNonMismatch = false;
    try {
      await window.LimitlessCodeforcesOffline.saveStressCounterexample(problem, {
        status: 'passed', seed: 1, iteration: 0, input: '1', expected: '1', actual: '1',
      });
    } catch { rejectedNonMismatch = true; }
    let rejectedOutOfRangeIteration = false;
    try {
      await window.LimitlessCodeforcesOffline.saveStressCounterexample(problem, {
        status: 'mismatch', seed: 1, iteration: 1000, comparison: 'tokens',
        input: '1', expected: '1', actual: '2',
      });
    } catch { rejectedOutOfRangeIteration = true; }
    const remaining = await window.LimitlessCodeforcesOffline.listCustomTests(problem);
    return {
      id: saved.id,
      label: saved.label,
      persisted: Boolean(persisted && persisted.input === '' && persisted.expectedOutput === '' && persisted.comparisonMode === 'exact'),
      rejectedNonMismatch,
      rejectedOutOfRangeIteration,
      remainingCount: remaining.length,
    };
  });
  if (!stressCounterexample.persisted || !stressCounterexample.label.includes('seed 4294967295')
    || !stressCounterexample.rejectedNonMismatch || !stressCounterexample.rejectedOutOfRangeIteration
    || stressCounterexample.remainingCount !== 2) {
    fail('stress counterexample was not safely persisted/rejected through the existing custom-test store: ' + JSON.stringify(stressCounterexample));
  }
  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("2 saved"), null, { timeout: 10000 });
  await page.locator("#cf-practice-custom-tests").evaluate((element) => { element.open = true; });
  await page.locator('#cf-practice-custom-list [data-custom-edit="' + stressCounterexample.id + '"]').click();
  await page.locator("#cf-practice-custom-save").click();
  await page.waitForFunction(async (id) => {
    const saved = await window.LimitlessCodeforcesOffline.getCustomTest(id);
    return saved?.expectedOutput === '' && saved?.comparisonMode === 'exact';
  }, stressCounterexample.id, { timeout: 10000 });
  await page.evaluate((id) => window.LimitlessCodeforcesOffline.removeCustomTest(id), stressCounterexample.id);

  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  if (await page.locator("#codeforces-problems").getAttribute("open") !== null) fail("the explorer should be collapsed after a fresh page load");
  await page.locator("#codeforces-problems .cf-explorer-summary").click();
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').waitFor({ state: "visible", timeout: 30000 });
  await page.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
  await page.waitForFunction(
    () => document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );
  let reloadDraftState = null;
  const reloadDraftDeadline = Date.now() + 15000;
  while (Date.now() < reloadDraftDeadline) {
    reloadDraftState = await page.evaluate(async () => {
      const editor = document.getElementById("cf-practice-code");
      const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
      return { editorValue: editor?.value || "", editorDisabled: Boolean(editor?.disabled), sourceCode: draft?.sourceCode || "", revision: draft?.revision || 0 };
    });
    if (!reloadDraftState.editorDisabled
      && normalizeSource(reloadDraftState.editorValue) === normalizeSource(quotaCode)
      && normalizeSource(reloadDraftState.sourceCode) === normalizeSource(quotaCode)) break;
    await page.waitForTimeout(100);
  }
  if (reloadDraftState?.editorDisabled
    || normalizeSource(reloadDraftState?.editorValue) !== normalizeSource(quotaCode)
    || normalizeSource(reloadDraftState?.sourceCode) !== normalizeSource(quotaCode)) {
    const trace = await page.evaluate(() => window.__draftAuditTrace || []);
    fail("the local solution draft was not restored after reloading the page: " + JSON.stringify({ ...reloadDraftState, trace }));
  }
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("1 saved"), null, { timeout: 10000 });

  await page.locator("#cf-practice-submit").click();
  const standardSubmitUrl = await page.evaluate(() => window.__openedUrls.at(-1));
  if (standardSubmitUrl !== "https://codeforces.com/problemset/submit?contestId=2000&problemIndex=A") {
    fail("standard Codeforces submission handoff opened the wrong destination: " + standardSubmitUrl);
  }

  holdNextPoll = true;
  await page.locator("#cf-practice-run").click();
  await confirmOnlineRun(2);
  await Promise.race([
    heldPollSeen,
    new Promise((_, reject) => setTimeout(() => reject(new Error("remote-provider poll was not reached")), 15000)),
  ]);

  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), gymProblem);
  // Opening a different problem restores that problem’s own draft (blank in this fixture).
  // Supply source before asserting that the run control becomes available.
  await page.locator("#cf-practice-code").fill(code);
  await page.waitForFunction(
    () => document.getElementById("cf-practice-title")?.textContent === "Gym A+B practice audit"
      && document.getElementById("cf-practice-sample-count")?.textContent?.replace("saved ", "").includes("1 sample"),
    null,
    { timeout: 20000 },
  );
  if (typeof releaseHeldPoll !== "function") fail("the delayed remote-provider poll was not held for the problem-switch test");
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
  if (judgeRequests.length !== 3) fail("the problem-switch test did not issue exactly one additional sample execution after the custom test run");

  // Provider contract: a registered local provider wins when it supports the source;
  // unsupported source syntax requires an explicit online-run consent action.
  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-sample-count")?.textContent?.includes("1 sample"), null, { timeout: 15000 });
  await page.evaluate(() => {
    window.__localProviderCalls = [];
    window.LimitlessCodeforcesExecution.registerProvider({
      id: "audit-local-provider",
      label: "Browser-local test provider",
      priority: 10,
      requiresNetwork: false,
      stressCapabilities: {
        dedicatedWorker: true,
        terminatesOnAbort: true,
        enforcesOutputLimit: true,
        enforcesMemoryLimit: true
      },
      canExecute: (context) => context.language === "cpp17" && !context.sourceCode.includes("__force_remote__"),
      execute: async (context) => {
        window.__localProviderCalls.push({ problemId: context.problem?.id || null, stdin: context.stdin });
        if (window.__holdLocalExecution) {
          window.__localExecutionStarted = true;
          await new Promise(resolve => { window.__releaseLocalExecution = resolve; });
        }
        if (window.__holdLocalStressExecution) {
          window.__localStressExecutionStarted = true;
          await new Promise(resolve => { window.__releaseLocalStressExecution = resolve; });
        }
        const stdout = context.stdin === "exact-mode" ? "x " : context.stdin === "10 20" ? "30\n" : "3\n";
        return { status: "Accepted", stdout, stderr: "", compileOutput: "", time: "0.00", memory: 0 };
      }
    });
  });
  await page.waitForFunction(() => {
    const editor = document.getElementById("cf-practice-code");
    const run = document.getElementById("cf-practice-run");
    return editor && !editor.disabled && editor.value.trim() && run && !run.disabled;
  }, null, { timeout: 15000 });
  await page.evaluate(() => { window.__holdLocalExecution = true; window.__localExecutionStarted = false; });
  await page.locator("#cf-practice-run").click();
  await page.waitForFunction(() => window.__localExecutionStarted === true, null, { timeout: 10000 });
  await page.context().setOffline(true);
  await page.waitForFunction(() => navigator.onLine === false, null, { timeout: 10000 });
  const localExecutionAcrossDisconnect = await page.evaluate(() => ({
    running: document.getElementById("cf-practice-run")?.disabled,
    status: document.getElementById("cf-practice-run-status")?.textContent || ""
  }));
  if (!localExecutionAcrossDisconnect.running || /cancelled/i.test(localExecutionAcrossDisconnect.status)) {
    fail("an in-progress local execution was incorrectly cancelled by a network disconnect");
  }
  await page.evaluate(() => { window.__holdLocalExecution = false; window.__releaseLocalExecution?.(); });
  await page.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 sample tests passed"), null, { timeout: 10000 });
  await page.evaluate(() => { window.__localProviderCalls.length = 0; });
  await page.waitForFunction(() => navigator.onLine === false && document.getElementById("cf-practice-run")?.disabled === false, null, { timeout: 10000 });
  await page.locator("#cf-practice-code").fill(code);
  await page.locator("#cf-practice-run").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 sample tests passed"), null, { timeout: 10000 });
  const localProviderState = await page.evaluate(() => ({
    calls: window.__localProviderCalls.length,
    provider: window.LimitlessCodeforcesExecution.getProviders().find((item) => item.id === "audit-local-provider")
  }));
  if (localProviderState.calls !== 1 || localProviderState.provider?.priority !== 10) fail("the registered local provider was not selected for a supported source");

  const exactCounterexample = await page.evaluate(async () => window.LimitlessCodeforcesOffline.saveStressCounterexample(
    { contestId: 2000, index: 'A' },
    { status: 'mismatch', seed: 91, iteration: 0, comparison: 'exact', input: 'exact-mode', expected: 'x\n', actual: 'x ' },
  ));
  await page.locator('#cf-practice-custom-tests').evaluate((element) => { element.open = true; });
  await page.locator('#cf-practice-custom-run').click();
  await page.waitForFunction(() => {
    const failures = [...document.querySelectorAll('#cf-practice-results .cf-practice-result.fail')];
    return failures.some((card) => card.textContent.includes('Stress exact') && card.textContent.includes('Output mismatch'));
  }, null, { timeout: 15000 });
  const exactReplayCalls = await page.evaluate(() => window.__localProviderCalls.filter((call) => call.stdin === 'exact-mode').length);
  if (exactReplayCalls !== 1) fail('the saved exact-mode counterexample was not replayed by the local provider');
  await page.evaluate((id) => window.LimitlessCodeforcesOffline.removeCustomTest(id), exactCounterexample.id);
  if (judgeRequests.length !== 3) fail("the local provider path unexpectedly contacted remote-provider");
  await page.context().setOffline(false);
  await page.waitForFunction(() => navigator.onLine === true && document.getElementById("cf-practice-run")?.disabled === false, null, { timeout: 10000 });

  await page.evaluate(() => { window.__localProviderCalls.length = 0; });
  await page.locator("#cf-practice-code").fill(code + "\n// __force_remote__");
  await page.locator("#cf-practice-run").click();
  await confirmOnlineRun(3);
  await page.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("All 1 sample tests passed"), null, { timeout: 10000 });
  if (judgeRequests.length !== 4) fail("an unsupported local source did not run after explicit online consent");
  const localCallsAfterFallback = await page.evaluate(() => window.__localProviderCalls.length);
  if (localCallsAfterFallback !== 0) fail("the local provider was invoked for a source it declared unsupported");

  // A remote execution is cancelled on disconnect; it must not publish a late result.
  holdNextPollForDisconnect = true;
  await page.locator("#cf-practice-run").click();
  await confirmOnlineRun(4);
  await Promise.race([
    disconnectPollSeen,
    new Promise((_, reject) => setTimeout(() => reject(new Error("remote disconnect poll was not reached")), 15000)),
  ]);
  await page.context().setOffline(true);
  await page.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("active online execution was cancelled"), null, { timeout: 10000 });
  const remoteDisconnectState = await page.evaluate(() => ({
    runDisabled: document.getElementById("cf-practice-run")?.disabled === true,
    interrupted: Boolean(document.querySelector("#cf-practice-results .cf-practice-result.interrupted")),
    status: document.getElementById("cf-practice-run-status")?.textContent || ""
  }));
  if (!remoteDisconnectState.interrupted) {
    fail("an active remote execution did not cancel cleanly: " + JSON.stringify(remoteDisconnectState));
  }
  releaseDisconnectPoll?.();
  await page.waitForTimeout(100);
  const remoteAfterLateResponse = await page.evaluate(() => ({
    interrupted: Boolean(document.querySelector("#cf-practice-results .cf-practice-result.interrupted")),
    accepted: Boolean(document.querySelector("#cf-practice-results .cf-practice-result.pass")),
    status: document.getElementById("cf-practice-run-status")?.textContent || ""
  }));
  if (!remoteAfterLateResponse.interrupted || remoteAfterLateResponse.accepted
    || !remoteAfterLateResponse.status.includes("active online execution was cancelled")) {
    fail("the released remote response published a late verdict after disconnect: " + JSON.stringify(remoteAfterLateResponse));
  }
  await page.context().setOffline(false);
  await page.waitForFunction(() => navigator.onLine === true && document.getElementById("cf-practice-run")?.disabled === false, null, { timeout: 10000 });

  // Closing a problem invalidates a live differential-stress session. A late
  // provider completion must not record a run or overwrite the paused status.
  await page.locator("#cf-practice-code").fill(code);
  await page.locator("#cf-stress-workbench").evaluate(element => { element.open = true; });
  await page.locator("#cf-stress-reference").fill(code);
  await page.locator("#cf-stress-workbench .cf-stress-settings > summary").first().click();
  await page.locator("#cf-stress-iterations").fill("1");
  await page.waitForFunction(() => !document.getElementById("cf-stress-run")?.disabled, null, { timeout: 10000 });
  const stressHistoryBeforeClose = await page.locator("#cf-stress-history-list").textContent();
  await page.evaluate(() => {
    window.__holdLocalStressExecution = true;
    window.__localStressExecutionStarted = false;
  });
  await page.locator("#cf-stress-run").click();
  try {
    await page.waitForFunction(() => window.__localStressExecutionStarted === true, null, { timeout: 10000 });
  } catch (error) {
    const stressDebug = await page.evaluate(() => {
      const editor = document.getElementById("cf-practice-code");
      const provider = window.LimitlessCodeforcesExecution?.selectProvider?.({
        language: "cpp17", sourceCode: editor?.value || ""
      });
      return {
        status: document.getElementById("cf-stress-status")?.textContent || "",
        providerNote: document.getElementById("cf-stress-provider-note")?.textContent || "",
        runDisabled: document.getElementById("cf-stress-run")?.disabled,
        candidateLength: editor?.value?.length || 0,
        referenceLength: document.getElementById("cf-stress-reference")?.value?.length || 0,
        generatorType: document.getElementById("cf-stress-generator-type")?.value || "",
        iterations: document.getElementById("cf-stress-iterations")?.value || "",
        providerId: provider?.id || null,
        providerRequiresNetwork: provider?.requiresNetwork,
        stressCapabilities: provider?.stressCapabilities || null
      };
    });
    fail("stress provider did not start: " + JSON.stringify(stressDebug) + "; " + error.message);
  }
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true
    && document.getElementById("cf-stress-status")?.textContent?.includes("Stress work paused because the problem was closed"), null, { timeout: 10000 });
  await page.waitForFunction(() => document.getElementById("cf-stress-run")?.disabled === false, null, { timeout: 10000 });
  await page.evaluate(problem => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 15000 });
  await page.evaluate(() => {
    window.__holdLocalStressExecution = false;
    window.__releaseLocalStressExecution?.();
  });
  await page.waitForTimeout(100);
  const stressAfterReopen = await page.evaluate(() => ({
    status: document.getElementById("cf-stress-status")?.textContent || "",
    history: document.getElementById("cf-stress-history-list")?.textContent || ""
  }));
  if (!stressAfterReopen.status.includes("Stress work paused because the problem was closed")
    || stressAfterReopen.history !== stressHistoryBeforeClose) {
    fail("a late stress-provider completion published into a reopened problem session: " + JSON.stringify(stressAfterReopen));
  }

  // Reopen the exact same problem object while earlier IndexedDB reads are pending.
  // Object identity alone is insufficient; the workspace-session generation must win.
  await page.evaluate(() => {
    const store = window.LimitlessCodeforcesOffline;
    const originalCustomRead = store.listCustomTests.bind(store);
    const originalVersionRead = store.listDraftVersions.bind(store);
    window.__originalListCustomTests = originalCustomRead;
    window.__originalListDraftVersions = originalVersionRead;
    window.__releaseStaleCustomRead = null;
    window.__releaseStaleVersionRead = null;
    window.__staleCustomReadStarted = false;
    window.__staleVersionReadStarted = false;
    let holdCustom = true;
    let holdVersions = true;
    store.listCustomTests = async (...args) => {
      if (holdCustom) {
        holdCustom = false;
        window.__staleCustomReadStarted = true;
        await new Promise(resolve => { window.__releaseStaleCustomRead = resolve; });
        throw new Error("stale same-problem custom-test read");
      }
      return originalCustomRead(...args);
    };
    store.listDraftVersions = async (...args) => {
      if (holdVersions) {
        holdVersions = false;
        window.__staleVersionReadStarted = true;
        await new Promise(resolve => { window.__releaseStaleVersionRead = resolve; });
        throw new Error("stale same-problem draft-history read");
      }
      return originalVersionRead(...args);
    };
  });
  await page.evaluate(problem => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => window.__staleCustomReadStarted && window.__staleVersionReadStarted, null, { timeout: 10000 });
  await page.evaluate(problem => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit"
    && document.getElementById("cf-practice-custom-count")?.textContent?.includes("1 saved")
    && document.getElementById("cf-practice-draft-history-list")?.textContent?.includes("Known-good addition"), null, { timeout: 15000 });
  await page.evaluate(() => {
    window.__releaseStaleCustomRead?.();
    window.__releaseStaleVersionRead?.();
  });
  await page.waitForTimeout(100);
  const sameProblemReopenState = await page.evaluate(() => ({
    customList: document.getElementById("cf-practice-custom-list")?.textContent || "",
    history: document.getElementById("cf-practice-draft-history-list")?.textContent || ""
  }));
  if (sameProblemReopenState.customList.includes("stale same-problem")
    || sameProblemReopenState.history.includes("stale same-problem")) {
    fail("an older IndexedDB read overwrote the newly reopened session for the same problem");
  }
  await page.evaluate(() => {
    const store = window.LimitlessCodeforcesOffline;
    store.listCustomTests = window.__originalListCustomTests;
    store.listDraftVersions = window.__originalListDraftVersions;
    delete window.__originalListCustomTests;
    delete window.__originalListDraftVersions;
  });

  // A delayed cross-tab read must not update a workspace after it has been closed,
  // even when the same problem object is reopened before the old read completes.
  await page.evaluate(() => {
    const store = window.LimitlessCodeforcesOffline;
    window.__originalGetDraftForStaleTab = store.getDraft.bind(store);
    window.__staleTabReadStarted = false;
    window.__releaseStaleTabRead = null;
    let hold = true;
    store.getDraft = async (...args) => {
      if (hold) {
        hold = false;
        window.__staleTabReadStarted = true;
        await new Promise(resolve => { window.__releaseStaleTabRead = resolve; });
        return { revision: 999999, sourceCode: "// stale cross-tab read after close", updatedAt: new Date().toISOString() };
      }
      return window.__originalGetDraftForStaleTab(...args);
    };
    const channel = new BroadcastChannel("limitless-codeforces-drafts-v1");
    channel.postMessage({ problemId: "2000-A", revision: 999999, writerId: "browser-audit-stale-tab" });
    channel.close();
  });
  await page.waitForFunction(() => window.__staleTabReadStarted === true, null, { timeout: 10000 });
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true, null, { timeout: 10000 });
  await page.evaluate(problem => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit"
    && document.getElementById("cf-practice-code")?.value.includes("cout << a+b"), null, { timeout: 15000 });
  await page.evaluate(() => window.__releaseStaleTabRead?.());
  await page.waitForTimeout(100);
  const staleTabState = await page.evaluate(() => ({
    code: document.getElementById("cf-practice-code")?.value || "",
    status: document.getElementById("cf-practice-save-status")?.textContent || ""
  }));
  if (staleTabState.code.includes("stale cross-tab")
    || staleTabState.status.includes("Updated from another tab")) {
    fail("a delayed cross-tab read overwrote the reopened workspace after close");
  }
  await page.evaluate(() => {
    const store = window.LimitlessCodeforcesOffline;
    store.getDraft = window.__originalGetDraftForStaleTab;
    delete window.__originalGetDraftForStaleTab;
  });

  // Clipboard completion belongs to the workspace that initiated submission.
  // Closing and reopening the same problem must suppress the old completion status.
  await page.evaluate(() => {
    window.__clipboardWriteStarted = false;
    window.__releaseClipboardWrite = null;
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {
          window.__clipboardWriteStarted = true;
          await new Promise(resolve => { window.__releaseClipboardWrite = resolve; });
        }
      }
    });
    window.open = () => null;
  });
  await page.locator("#cf-practice-submit").click();
  await page.waitForFunction(() => window.__clipboardWriteStarted === true, null, { timeout: 10000 });
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true, null, { timeout: 10000 });
  await page.evaluate(problem => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit"
    && document.getElementById("cf-practice-sample-count")?.textContent?.includes("1 sample"), null, { timeout: 15000 });
  await page.evaluate(() => window.__releaseClipboardWrite?.());
  await page.waitForTimeout(100);
  const clipboardState = await page.locator("#cf-practice-run-status").textContent();
  if (clipboardState.includes("Solution copied") || clipboardState.includes("Could not access the clipboard")) {
    fail("a clipboard completion from the previous workspace replaced the reopened problem status");
  }

  // The embedded workspace close action must remain keyboard-operable.
  await page.locator("#cf-practice-close").focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true, null, { timeout: 10000 });
  if (!(await page.locator("#cf-practice-save-status").textContent()).includes("Saved locally")) {
    fail("keyboard activation of the embedded close control did not preserve the draft status");
  }
  const embeddedCloseFocus = await page.evaluate(() => document.activeElement?.matches?.('#cf-problem-list [data-practice-key]') === true);
  if (!embeddedCloseFocus) fail("closing the embedded workspace did not return keyboard focus to the problem catalogue");
  if (pageErrors.length) fail("uncaught browser errors: " + pageErrors.join("; "));

  // Offline library: package the loaded problem, then reopen it with network access disabled.
  await page.evaluate((problem) => window.LimitlessCodeforcesPractice.open(problem), standardProblem);
  await page.waitForFunction(() => document.getElementById("cf-practice-sample-count")?.textContent?.includes("1 sample"), null, { timeout: 20000 });
  await page.locator("#cf-practice-code").fill(code);
  // Bulk download is a catalogue action. Close the practice workspace first so
  // the test exercises the same visible path a learner uses from the problem list.
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true, null, { timeout: 10000 });
  // Select all on this page: ticks every row, keeps the count honest, and clears again.
  const selectPage = page.locator("#cf-offline-select-page");
  const rowBoxes = page.locator("#cf-problem-list [data-offline-select]");
  const rowCount = await rowBoxes.count();
  assert.ok(rowCount > 1, "select-all needs more than one visible problem");
  await selectPage.check();
  assert.equal(await page.locator("#cf-problem-list [data-offline-select]:checked").count(), rowCount);
  assert.match(await page.locator("#cf-offline-download-selected").textContent(), new RegExp("Download " + rowCount + " selected"));
  await selectPage.uncheck();
  assert.equal(await page.locator("#cf-problem-list [data-offline-select]:checked").count(), 0);
  assert.equal(await page.locator("#cf-offline-download-selected").isVisible(), false);
  await page.locator('#cf-problem-list [data-problem-menu="2000-A"] > summary').click();
  await page.locator('#cf-problem-list [data-offline-select="2000-A"]').check();
  assert.equal(await selectPage.evaluate(box => box.indeterminate), true);
  await page.locator("#cf-next-page").click();
  await page.waitForFunction(() => {
    const toolbar = document.getElementById("cf-offline-bulk-toolbar");
    const button = document.getElementById("cf-offline-download-selected");
    return toolbar && !toolbar.hidden && button?.textContent?.includes("1 selected");
  }, null, { timeout: 10000 });
  await page.locator("#cf-offline-download-selected").click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(record?.assetSummary?.embedded === 1);
  }, null, { timeout: 15000 });
  await page.locator("#cf-offline-refresh").click();
  await page.locator('[data-offline-remove="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
  await page.locator('[data-offline-remove="2000-A"]').click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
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
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(record && record.version === 1 && record.statementHtml.includes("Read two integers")
      && record.statementHtml.includes("data:image/png;base64,") && record.assetSummary?.embedded === 1
      && record.samples.length === 1);
  }, null, { timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });
  if (!(await page.locator("#cf-offline-status").textContent()).includes("after browser storage recovered")) fail("successful storage retry did not update the download status");

  await page.evaluate(() => {
    window.LimitlessStorageHealth.reportFailure({
      owner: "Codeforces offline library diagnostic test",
      key: "diagnostic-display-test",
      operation: "read",
      error: new DOMException('simulated IndexedDB failure <img src=x onerror="alert(1)">', "InvalidStateError")
    });
  });
  const diagnosticDisclosure = page.locator(".cf-storage-health__technical");
  await diagnosticDisclosure.waitFor({ state: "visible", timeout: 10000 });
  if (!(await diagnosticDisclosure.evaluate(element => element.open))) {
    fail("technical browser diagnostics were hidden behind a collapsed disclosure");
  }
  const diagnosticText = await diagnosticDisclosure.locator("pre").textContent();
  if (!diagnosticText.includes("InvalidStateError") || !diagnosticText.includes("simulated IndexedDB failure")) {
    fail("the storage-health banner did not expose the original browser error name and message");
  }
  if (await diagnosticDisclosure.locator("img").count()) {
    fail("browser error diagnostics were interpreted as HTML instead of rendered as text");
  }
  await page.evaluate(() => window.LimitlessStorageHealth.reportRecovered(
    "Codeforces offline library diagnostic test", "diagnostic-display-test", "read"
  ));
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });
  await page.locator("#cf-offline-refresh").click();
  if (!(await page.locator('[data-offline-id="2000-A"]').textContent()).includes("Statement images checked")) fail("a complete package was not identified as having its detected statement images stored");

  const abortedListRead = await page.evaluate(async () => {
    const original = IDBObjectStore.prototype.getAll;
    let aborted = false;
    IDBObjectStore.prototype.getAll = function (...args) {
      const request = original.apply(this, args);
      if (!aborted) {
        aborted = true;
        request.addEventListener("success", () => { try { this.transaction.abort(); } catch { /* already inactive */ } }, { once: true });
      }
      return request;
    };
    try { await window.LimitlessCodeforcesOffline.list(); return { rejected: false, aborted }; }
    catch { return { rejected: true, aborted }; }
    finally { IDBObjectStore.prototype.getAll = original; }
  });
  if (!abortedListRead.rejected || !abortedListRead.aborted) fail("offline library read treated request success as transaction success after the transaction aborted");
  await page.evaluate(() => window.LimitlessCodeforcesOffline.list());
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });

  const abortedGetRead = await page.evaluate(async () => {
    const original = IDBObjectStore.prototype.get;
    let aborted = false;
    IDBObjectStore.prototype.get = function (...args) {
      const request = original.apply(this, args);
      if (!aborted) {
        aborted = true;
        request.addEventListener("success", () => { try { this.transaction.abort(); } catch { /* already inactive */ } }, { once: true });
      }
      return request;
    };
    try { await window.LimitlessCodeforcesOffline.get("2000-A"); return { rejected: false, aborted }; }
    catch { return { rejected: true, aborted }; }
    finally { IDBObjectStore.prototype.get = original; }
  });
  if (!abortedGetRead.rejected || !abortedGetRead.aborted) fail("saved problem read treated request success as transaction success after the transaction aborted");
  await page.evaluate(() => window.LimitlessCodeforcesOffline.get("2000-A"));
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });

  await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const tx = db.transaction("problems", "readwrite");
    tx.objectStore("problems").put({
      id: "9999-Z",
      version: 1,
      problem: { contestId: 9999, index: "Z", name: "Corrupt package fixture" },
      statementHtml: "<p>broken package</p>",
      samples: [],
    });
    await new Promise((resolve, reject) => { tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error); });
    db.close();
  });
  await page.locator("#cf-offline-refresh").click();
  const corruptCard = page.locator('[data-offline-id="9999-Z"]');
  await corruptCard.waitFor({ state: "visible", timeout: 10000 });
  if (!(await corruptCard.textContent()).includes("Problem statement wrapper is missing")) fail("a corrupt saved package was not identified in the offline library");
  if (await corruptCard.locator("[data-offline-open]").count()) fail("the offline library offered to open a corrupt saved package");
  await corruptCard.locator('[data-offline-remove="9999-Z"]').click();
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("9999-Z"); get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return !record;
  }, null, { timeout: 10000 });

  const savedAtBeforeRefresh = await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const savedAt = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result?.savedAt); get.onerror = () => reject(get.error); });
    db.close();
    return savedAt;
  });
  failNextProblemStatementFetch = true;
  await page.locator('[data-offline-refresh="2000-A"]').click();
  await page.waitForFunction(() => document.getElementById("cf-offline-status")?.textContent?.includes("previous offline copy was kept"), null, { timeout: 15000 });
  const savedAtAfterFailedRefresh = await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const savedAt = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result?.savedAt); get.onerror = () => reject(get.error); });
    db.close();
    return savedAt;
  });
  if (savedAtAfterFailedRefresh !== savedAtBeforeRefresh) fail("a failed refresh replaced the previous good offline package");

  const previousPackageAfterFetchFailure = await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const tx = db.transaction(["problems", "customTests"], "readonly");
    const packageRequest = tx.objectStore("problems").get("2000-A");
    const customRequest = tx.objectStore("customTests").getAll();
    const result = await new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve({ pack: packageRequest.result, customTests: customRequest.result });
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
    db.close();
    return {
      savedAt: result.pack?.savedAt,
      statementHtml: result.pack?.statementHtml || "",
      embedded: result.pack?.assetSummary?.embedded,
      customTests: result.customTests.filter(item => item.problemId === "2000-A").length,
      draft: localStorage.getItem("limitless.codeforces.practice-draft.v1.2000-A")
    };
  });
  if (previousPackageAfterFetchFailure.savedAt !== savedAtBeforeRefresh
    || !previousPackageAfterFetchFailure.statementHtml.includes("Read two integers")
    || previousPackageAfterFetchFailure.embedded !== 1) {
    fail("a failed network refresh did not leave the previous complete statement package intact");
  }
  if (previousPackageAfterFetchFailure.customTests !== 1 || !previousPackageAfterFetchFailure.draft?.includes("int main")) {
    fail("a failed network refresh changed the separate custom-test or local-draft data");
  }
  await page.locator('[data-offline-open="2000-A"]').click();
  await page.waitForFunction(() => document.getElementById("cf-practice-statement")?.textContent?.includes("Read two integers"), null, { timeout: 10000 });
  await page.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("1 saved"), null, { timeout: 10000 });
  if (await page.locator("#cf-practice-code").inputValue() !== code) {
    fail("the previous saved package could not be continued with its existing local draft after refresh failure");
  }

  // A quota error during replacement must preserve the old package too. The
  // storage-health Retry save action should then commit the staged replacement.
  const savedAtBeforeQuotaRefresh = previousPackageAfterFetchFailure.savedAt;
  await page.evaluate(() => {
    const prototype = IDBObjectStore.prototype;
    const original = prototype.put;
    prototype.put = function (...args) {
      if (this.name !== "problems") return original.apply(this, args);
      prototype.put = original;
      throw new DOMException("simulated quota exhaustion during offline refresh", "QuotaExceededError");
    };
  });
  await page.locator('[data-offline-refresh="2000-A"]').click();
  await page.waitForFunction(() => document.getElementById("cf-offline-status")?.textContent?.includes("previous offline copy was kept"), null, { timeout: 15000 });
  await page.getByRole("button", { name: "Retry save" }).waitFor({ state: "visible", timeout: 10000 });
  const packageAfterQuotaFailure = await page.evaluate(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const tx = db.transaction("problems", "readonly");
    const get = tx.objectStore("problems").get("2000-A");
    const record = await new Promise((resolve, reject) => { tx.oncomplete = () => resolve(get.result); tx.onerror = () => reject(tx.error); });
    db.close();
    return record;
  });
  if (packageAfterQuotaFailure?.savedAt !== savedAtBeforeQuotaRefresh
    || !packageAfterQuotaFailure?.statementHtml?.includes("Read two integers")) {
    fail("a quota failure during package refresh replaced or damaged the previous offline copy");
  }
  await page.getByRole("button", { name: "Retry save" }).click();
  await page.waitForFunction(async (previousSavedAt) => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A");
    const record = await new Promise((resolve, reject) => { get.onsuccess = () => resolve(get.result); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(record?.savedAt && record.savedAt !== previousSavedAt && record.statementHtml.includes("Read two integers"));
  }, savedAtBeforeQuotaRefresh, { timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 10000 });
  const stateAfterQuotaRetry = await page.evaluate(async () => ({
    customTests: (await window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" })).length,
    draft: localStorage.getItem("limitless.codeforces.practice-draft.v1.2000-A")
  }));
  if (stateAfterQuotaRetry.customTests !== 1 || !stateAfterQuotaRetry.draft?.includes("int main")) {
    fail("retrying a quota-failed refresh changed the separate custom-test or local-draft data");
  }

  await page.waitForTimeout(10);
  await page.locator('[data-offline-refresh="2000-A"]').click();
  await page.waitForFunction(async (previousSavedAt) => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const savedAt = await new Promise((resolve, reject) => { const get = db.transaction("problems", "readonly").objectStore("problems").get("2000-A"); get.onsuccess = () => resolve(get.result?.savedAt); get.onerror = () => reject(get.error); });
    db.close();
    return Boolean(savedAt && savedAt !== previousSavedAt);
  }, savedAtBeforeRefresh, { timeout: 15000 });

  // Removing a package while its refresh is in flight must win the final
  // serialized mutation order; the refresh cannot resurrect a deleted copy.
  await page.evaluate(async () => {
    const source = await window.LimitlessCodeforcesOffline.get("2000-A");
    window.__refreshRemoveRacePack = {
      ...source,
      id: "9999-Z",
      problem: { ...source.problem, contestId: 9999, index: "Z", name: "Refresh/remove race fixture" },
      sourceUrl: "https://codeforces.com/problemset/problem/9999/Z"
    };
    await window.LimitlessCodeforcesOffline.save(window.__refreshRemoveRacePack);
    await window.LimitlessCodeforcesOffline.render();
    const practice = window.LimitlessCodeforcesPractice;
    window.__originalPreparePackageForRace = practice.preparePackage.bind(practice);
    window.__racePrepareStarted = false;
    window.__releaseRacePrepare = null;
    practice.preparePackage = async problem => {
      if (Number(problem.contestId) !== 9999 || String(problem.index) !== "Z") {
        return window.__originalPreparePackageForRace(problem);
      }
      window.__racePrepareStarted = true;
      await new Promise(resolve => { window.__releaseRacePrepare = resolve; });
      return { ...window.__refreshRemoveRacePack, problem: { ...window.__refreshRemoveRacePack.problem } };
    };
  });
  await page.locator('[data-offline-refresh="9999-Z"]').click();
  await page.waitForFunction(() => window.__racePrepareStarted === true, null, { timeout: 10000 });
  await page.locator('[data-offline-remove="9999-Z"]').click();
  await page.evaluate(() => window.__releaseRacePrepare?.());
  await page.waitForFunction(async () => {
    const request = indexedDB.open("limitless-codeforces-offline", 3);
    const db = await new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
    const record = await new Promise((resolve, reject) => {
      const get = db.transaction("problems", "readonly").objectStore("problems").get("9999-Z");
      get.onsuccess = () => resolve(get.result);
      get.onerror = () => reject(get.error);
    });
    db.close();
    return !record;
  }, null, { timeout: 15000 });
  await page.waitForFunction(() => !document.querySelector('[data-offline-id="9999-Z"]'), null, { timeout: 10000 });
  if (await page.locator('[data-offline-id="9999-Z"]').count()) {
    fail("the offline list did not remove a package after the serialized delete completed");
  }
  await page.evaluate(() => {
    window.LimitlessCodeforcesPractice.preparePackage = window.__originalPreparePackageForRace;
    delete window.__originalPreparePackageForRace;
    delete window.__refreshRemoveRacePack;
  });

  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
  await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller), null, { timeout: 15000 });
  const shellCacheReady = await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration("/codeforces-red/");
    const keys = await caches.keys();
    const cache = await caches.open("limitless-codeforces-shell-v22");
    const required = [
      "/codeforces-red/", "/codeforces-red/index.html",
      "/codeforces-red/codeforces-red.css", "/codeforces-red/codeforces-problems.css",
      "/codeforces-red/codeforces-contests.css", "/codeforces-red/cp-learning-centre.css",
      "/codeforces-red/storage-health.css", "/codeforces-red/codeforces-red.js",
      "/codeforces-red/codeforces-problems.js", "/codeforces-red/codeforces-submission-state.mjs", "/codeforces-red/codeforces-practice.js", "/codeforces-red/codeforces-execution.js",
      "/codeforces-red/codeforces-stress.js", "/codeforces-red/codeforces-stress-generators.js", "/codeforces-red/codeforces-stress-workbench.js",
      "/codeforces-red/codeforces-offline.js", "/codeforces-red/codeforces-contests.js",
      "/codeforces-red/cp-learning-centre.js", "/codeforces-red/icpc-regional.js",
      "/codeforces-red/storage-health-core.js", "/codeforces-red/storage-health-ui.js",
      "/theme.css", "/hub-theme.css", "/site-theme.js", "/hub-theme.js",
      "/supabase/config.js", "/supabase/client.js", "/supabase/cloud-sync.js",
      "/supabase/auth.js", "/favicon.svg"
    ];
    const katexBase = "https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/";
    const requiredExternal = [
      katexBase + "katex.min.css",
      katexBase + "katex.min.js",
      katexBase + "contrib/auto-render.min.js",
      katexBase + "fonts/KaTeX_Main-Regular.woff2",
    ];
    const cachedPaths = [];
    const missingExternal = [];
    for (const path of required) if (await cache.match(path)) cachedPaths.push(path);
    for (const path of requiredExternal) if (!(await cache.match(path))) missingExternal.push(path);
    return {
      active: Boolean(registration?.active && keys.includes("limitless-codeforces-shell-v22")),
      cachedPaths,
      requiredPaths: required,
      missingExternal,
    };
  });
  if (!shellCacheReady.active) fail("the Codeforces service worker is not active with its versioned shell cache");
  await assertCacheAssetClosure({
    async match(path) { return shellCacheReady.cachedPaths.includes(path) ? true : null; },
  }, shellCacheReady.requiredPaths, "Codeforces practice offline shell");
  if (shellCacheReady.missingExternal.length) fail("the Codeforces KaTeX offline dependency closure is incomplete: " + shellCacheReady.missingExternal.join(", "));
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
  await offlinePage.locator("#cf-practice-statement .katex").waitFor({ state: "visible", timeout: 10000 });
  if ((await offlinePage.locator("#cf-practice-statement").textContent()).includes(String.fromCharCode(36).repeat(3))) fail("cold offline statement reopen lost its rendered math");
  const offlineMathStyle = await offlinePage.locator("#cf-practice-statement .katex").evaluate(element => getComputedStyle(element).fontFamily);
  if (!offlineMathStyle.includes("KaTeX_Main")) fail("the cold offline statement did not load the cached KaTeX stylesheet");
  if (await offlinePage.locator("#cf-practice-code").inputValue() !== code) fail("the offline workspace did not restore its local draft");
  if (!(await offlinePage.locator("#cf-practice-run-status").textContent()).includes("requires the offline compiler")
    || !(await offlinePage.locator("#cf-practice-run-help").textContent()).includes("Download the offline compiler")) {
    fail("offline execution limitation was not communicated in the status and editor help");
  }

  // A saved-package read must not open an old copy after another navigation begins.
  await offlinePage.evaluate(() => {
    const offline = window.LimitlessCodeforcesOffline;
    window.__originalOfflineGet = offline.get.bind(offline);
    window.__offlineGetStarted = false;
    window.__releaseOfflineGet = null;
    offline.get = async (...args) => {
      window.__offlineGetStarted = true;
      await new Promise(resolve => { window.__releaseOfflineGet = resolve; });
      const pack = await window.__originalOfflineGet(...args);
      return pack ? { ...pack, problem: { ...pack.problem, name: "Stale offline package" } } : pack;
    };
  });
  await offlinePage.locator('[data-offline-open="2000-A"]').click();
  await offlinePage.waitForFunction(() => window.__offlineGetStarted === true, null, { timeout: 10000 });
  await offlinePage.evaluate(() => {
    window.__navigationStarted = false;
    window.addEventListener("limitless:codeforces-navigation-started", () => { window.__navigationStarted = true; }, { once: true });
    window.__currentNavigationPromise = window.LimitlessCodeforcesPractice.open({
      contestId: 2000, index: "A", name: "Current navigation", tags: []
    });
  });
  await offlinePage.waitForFunction(() => window.__navigationStarted === true, null, { timeout: 5000 });
  await offlinePage.evaluate(() => window.__releaseOfflineGet?.());
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "Current navigation", null, { timeout: 15000 });
  await offlinePage.waitForTimeout(100);
  if (await offlinePage.locator("#cf-practice-title").textContent() !== "Current navigation") {
    fail("a delayed saved-package read replaced a newer problem navigation");
  }
  await offlinePage.evaluate(() => {
    window.LimitlessCodeforcesOffline.get = window.__originalOfflineGet;
    delete window.__originalOfflineGet;
  });
  await offlinePage.locator('[data-offline-open="2000-A"]').click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 10000 });

  await offlinePage.locator("#cf-practice-custom-tests summary").click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("1 saved"), null, { timeout: 10000 });
  // Run stays clickable without a compiler, so the click explains what to do instead of running.
  await offlinePage.locator("#cf-practice-custom-run").click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-run-status")?.textContent?.includes("offline compiler"), null, { timeout: 10000 });
  await offlinePage.locator("#cf-practice-custom-label").fill("Offline-created test");
  await offlinePage.locator("#cf-practice-custom-input").fill("5 7");
  await offlinePage.locator("#cf-practice-custom-save").click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("2 saved"), null, { timeout: 10000 });
  const offlineCustomTests = await offlinePage.evaluate(() => window.LimitlessCodeforcesOffline.listCustomTests({ contestId: 2000, index: "A" }));
  if (offlineCustomTests.length !== 2 || !offlineCustomTests.some(test => test.input === "5 7")) fail("custom tests could not be created and persisted while offline");
  await offlinePage.reload({ waitUntil: "domcontentloaded", timeout: 30000 });
  await offlinePage.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 10000 });
  await offlinePage.locator('[data-offline-open="2000-A"]').click();
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-custom-count")?.textContent?.includes("2 saved"), null, { timeout: 10000 });
  if (!(await offlinePage.locator('[data-offline-refresh="2000-A"]').isDisabled())) fail("the offline library allowed a refresh without an internet connection");

  await offlinePage.locator("#cf-offline-protect-storage").click();
  await offlinePage.waitForFunction(() => window.__storagePersistCalls === 1, null, { timeout: 10000 });
  if (!(await offlinePage.locator("#cf-offline-status").textContent()).includes("best-effort")) fail("a denied persistent-storage request was not explained to the learner");
  if (await offlinePage.locator(".cf-storage-health").getAttribute("role") !== "status") fail("storage-protection information without an active failure was presented as an alert");
  await offlinePage.evaluate(() => { window.__storagePersistGranted = true; });
  await offlinePage.locator("#cf-offline-protect-storage").click();
  await offlinePage.waitForFunction(() => window.__storagePersistCalls === 2, null, { timeout: 10000 });
  if (!(await offlinePage.locator("#cf-offline-status").textContent()).includes("Browser approved persistent storage")) fail("a granted persistent-storage request was not confirmed to the learner");
  const offlineImage = await offlinePage.locator("#cf-practice-statement img").evaluate((img) => ({ src: img.getAttribute("src"), complete: img.complete, width: img.naturalWidth }));
  if (!offlineImage.src?.startsWith("data:image/png;base64,") || !offlineImage.complete || offlineImage.width < 1) fail("the embedded statement image did not render in the cold offline tab");

  await page.locator('[data-offline-open="2000-A"]').click();
  await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 10000 });
  const closeFlushCode = code + "\n// close flush checkpoint";
  await page.locator("#cf-practice-code").fill(closeFlushCode);
  await page.locator("#cf-practice-close").click();
  await page.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden, null, { timeout: 10000 });
  const closeFlushState = await page.evaluate(async () => window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }));
  if (closeFlushState?.sourceCode !== closeFlushCode) fail("closing the practice workspace discarded a pending debounced draft write");
  await page.locator('[data-offline-open="2000-A"]').click();
  try {
    await page.waitForFunction((expected) => {
      const workspace = document.getElementById("cf-practice-workspace");
      if (!workspace || workspace.hidden || document.getElementById("cf-practice-code")?.value !== expected) return false;
      try {
        const pack = window.LimitlessCodeforcesPractice.currentPackage();
        return pack?.problem?.contestId === 2000 && pack?.problem?.index === "A";
      } catch {
        return false;
      }
    }, closeFlushCode, { timeout: 10000 });
  } catch (error) {
    const diagnostic = await page.evaluate(() => {
      let activeProblem = null;
      let currentPackageError = null;
      try { activeProblem = window.LimitlessCodeforcesPractice.currentPackage()?.problem || null; }
      catch (reason) { currentPackageError = reason?.message || String(reason); }
      return {
        workspaceHidden: document.getElementById("cf-practice-workspace")?.hidden,
        editor: document.getElementById("cf-practice-code")?.value,
        editorDisabled: document.getElementById("cf-practice-code")?.disabled,
        draftStatus: document.getElementById("cf-practice-save-status")?.textContent,
        offlineStatus: document.getElementById("cf-offline-status")?.textContent,
        conflictHidden: document.getElementById("cf-practice-draft-conflict")?.hidden,
        activeProblem,
        currentPackageError,
      };
    });
    fail("The offline workspace did not reopen with an active problem: " + JSON.stringify(diagnostic) + "; " + error.message);
  }

  // Exercise a real second tab: its durable write broadcasts to this tab,
  // whose unsaved editor text must become a persisted, recoverable conflict.
  const localUnsavedCopy = code + "\n// local tab copy";
  const remoteSavedCopy = code + "\n// second tab copy";
  // Keep the tab with the unsaved edit visible. A hidden tab intentionally
  // flushes on visibilitychange, which would turn this into a sequential save
  // rather than a genuine concurrent-edit conflict.
  await page.bringToFront();
  await page.locator("#cf-practice-code").evaluate((editor, source) => {
    // Simulate a real unsaved edit, then cancel only its pending debounce so
    // the other tab can commit before this tab attempts its own write.
    const traceStart = window.__draftAuditTrace.length;
    window.__draftAuditInsideEditorInput = true;
    editor.value = source;
    editor.dispatchEvent(new Event("input", { bubbles: true }));
    window.__draftAuditInsideEditorInput = false;
    const scheduled = window.__draftAuditTrace.slice(traceStart)
      .filter(entry => entry.op === "timer-scheduled" && entry.delay === 450).at(-1);
    if (!scheduled) throw new Error("The first tab did not schedule its draft debounce: " + JSON.stringify(window.__draftAuditTrace.slice(traceStart)));
    window.clearTimeout(scheduled.timerId);
    window.__draftAuditTrace.push({ op: "test-held-draft-debounce", timerId: scheduled.timerId });
  }, localUnsavedCopy);
  // Simulate the second tab's input without focusing it, so the first tab stays
  // visible with its unsaved copy while the durable write and BroadcastChannel
  // notification happen in the other tab.
  await offlinePage.evaluate((source) => {
    const editor = document.getElementById("cf-practice-code");
    editor.value = source;
    editor.dispatchEvent(new Event("input", { bubbles: true }));
  }, remoteSavedCopy);
  await offlinePage.waitForFunction(async (expected) => (await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" }))?.sourceCode === expected, remoteSavedCopy, { timeout: 10000 });
  try {
    await page.waitForFunction(() => !document.getElementById("cf-practice-draft-conflict")?.hidden, null, { timeout: 10000 });
  } catch (error) {
    const traces = await Promise.all([
      page.evaluate(() => ({ trace: window.__draftAuditTrace, status: document.getElementById("cf-practice-draft-status")?.textContent, editor: document.getElementById("cf-practice-code")?.value })),
      offlinePage.evaluate(() => ({ trace: window.__draftAuditTrace, status: document.getElementById("cf-practice-draft-status")?.textContent, editor: document.getElementById("cf-practice-code")?.value })),
    ]);
    fail("Concurrent-tab conflict was not surfaced. Broadcast diagnostics: " + JSON.stringify(traces) + "; " + error.message);
  }
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
  await page.locator('[data-offline-open="2000-A"]').click();
  await page.waitForFunction(() => !document.getElementById("cf-practice-draft-conflict")?.hidden, null, { timeout: 15000 });
  await page.locator('#cf-practice-draft-conflict [data-draft-conflict-choice="mine"]').click();
  await page.waitForFunction(async (expected) => {
    const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
    const conflicts = await window.LimitlessCodeforcesOffline.listDraftConflicts({ contestId: 2000, index: "A" });
    return draft?.sourceCode === expected && conflicts.length === 0;
  }, localUnsavedCopy, { timeout: 10000 });

  // Verify a real browser-process restart using a persistent profile, then
  // reopen the saved problem and draft with networking disabled.
  const restartProfile = await mkdtemp(join(tmpdir(), "limitless-cf-draft-restart-"));
  let restartContext = null;
  try {
    restartContext = await chromium.launchPersistentContext(restartProfile, { headless: true, viewport: { width: 1365, height: 900 } });
    await restartContext.route(katexBase + "**", handleKatexFixture);
    await restartContext.addInitScript(keepPanelInline);
    await restartContext.route("**/codeforces-editor.js", route => route.fulfill({ contentType: "text/javascript", body: "" }));
    await restartContext.route("https://codeforces.com/api/**", async route => {
      const url = new URL(route.request().url());
      if (url.pathname.endsWith("/problemset.problems")) {
        return route.fulfill({
          status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" },
          body: JSON.stringify({ status: "OK", result: { problems: [standardProblem], problemStatistics: [] } })
        });
      }
      return route.fulfill({
        status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" },
        body: JSON.stringify({ status: "OK", result: [] })
      });
    });
    await restartContext.route("**/contests.json", route => route.fulfill({
      status: 200, contentType: "application/json",
      body: JSON.stringify({ bands: [{ id: "restart-audit", label: "Restart audit", durationMinutes: 60, ratings: [800], contests: [{ id: "restart-audit-contest", title: "Restart audit", problems: [{ contestId: 2000, index: "A", name: "A+B practice audit", rating: 800, topic: "Implementation" }] }] }] })
    }));
    const restartStatement = '<div class="problem-statement"><div class="header"><div class="title">A. A+B</div></div><div class="statement"><p>Read two integers and print their sum.</p></div><div class="sample-test"><div class="input"><div class="title">Input</div><pre>1 2</pre></div><div class="output"><div class="title">Output</div><pre>3</pre></div></div></div>';
    await restartContext.route("**/api/codeforces-problem/**", route => route.fulfill({ status: 200, contentType: "text/html", body: restartStatement }));
    let restartPage = restartContext.pages()[0] || await restartContext.newPage();
    await restartPage.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
    await restartPage.waitForFunction(() => document.querySelector('#cf-problem-list [data-practice-key="2000-A"]'), null, { timeout: 20000 });
    await restartPage.waitForFunction(async () => { await navigator.serviceWorker?.ready; return Boolean(navigator.serviceWorker?.controller); }, null, { timeout: 20000 });
    await restartPage.waitForFunction(async () => (await caches.keys()).includes("limitless-codeforces-shell-v22"), null, { timeout: 15000 });
    const restartExplorer = restartPage.locator("#codeforces-problems");
    if (await restartExplorer.getAttribute("open") !== null) fail("the problem explorer should start collapsed after a browser-process restart");
    await restartExplorer.locator(".cf-explorer-summary").click();
    await restartPage.locator('#cf-problem-list [data-practice-key="2000-A"]').click();
    await restartPage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 15000 });
    const restartDraft = code + "\n// restored after browser process restart";
    await restartPage.locator("#cf-practice-code").fill(restartDraft);
    await restartPage.waitForFunction(async expected => {
      const draft = await window.LimitlessCodeforcesOffline.getDraft({ contestId: 2000, index: "A" });
      return draft?.sourceCode === expected && document.getElementById("cf-practice-save-status")?.textContent?.includes("Saved locally · revision");
    }, restartDraft, { timeout: 15000 });
    const packageSaved = await restartPage.evaluate(async () => {
      const pack = await window.LimitlessCodeforcesPractice.preparePackage({ contestId: 2000, index: "A" });
      return Boolean(await window.LimitlessCodeforcesOffline.save(pack));
    });
    if (!packageSaved) fail("the persistent-profile restart fixture could not save its offline problem package");
    await restartPage.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
    await restartPage.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 15000 });
    await restartContext.close();
    restartContext = null;

    restartContext = await chromium.launchPersistentContext(restartProfile, { headless: true, viewport: { width: 1365, height: 900 } });
    await restartContext.setOffline(true);
    restartPage = restartContext.pages()[0] || await restartContext.newPage();
    await restartPage.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
    await restartPage.locator('[data-offline-open="2000-A"]').waitFor({ state: "visible", timeout: 20000 });
    await restartPage.locator('[data-offline-open="2000-A"]').click();
    await restartPage.waitForFunction(expected => document.getElementById("cf-practice-code")?.value === expected, restartDraft, { timeout: 15000 });
    if (await restartPage.evaluate(() => navigator.onLine)) fail("the restarted browser profile unexpectedly had network access during offline draft recovery");
  } finally {
    if (restartContext) await restartContext.close();
    await rm(restartProfile, { recursive: true, force: true });
  }

  // The standalone workspace shell and close control must work offline by keyboard.
  const standaloneOfflineUrl = new URL("/codeforces-red/workspace.html?problem=2000A&offline=1", base).toString();
  const standaloneResponse = await offlinePage.goto(standaloneOfflineUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
  if (!standaloneResponse?.ok()) fail("standalone workspace did not load from the offline app shell");
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 15000 });

  // Browser back must use the same draft-preserving close path as the close button.
  await offlinePage.evaluate(() => {
    const path = location.pathname;
    history.replaceState({}, "", path);
    history.pushState({}, "", path + "?problem=2000A&offline=1");
    history.back();
  });
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true
    && document.getElementById("workspace-feedback")?.textContent?.includes("Choose another problem"), null, { timeout: 15000 });
  if (await offlinePage.evaluate(() => document.activeElement?.id) !== "workspace-problem-id") {
    fail("browser back did not close the standalone workspace through the draft-safe path or restore focus");
  }

  const reopenedStandalone = await offlinePage.goto(standaloneOfflineUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
  if (!reopenedStandalone?.ok()) fail("standalone workspace did not reopen after browser-back acceptance");
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "A+B practice audit", null, { timeout: 15000 });

  // If the draft cannot be flushed, browser back must not strand the learner
  // on a URL that no longer identifies the still-open problem.
  await offlinePage.evaluate(() => {
    const store = window.LimitlessCodeforcesOffline;
    window.__originalSaveDraftForBack = store.saveDraft.bind(store);
    window.__originalStorageSetItemForBack = Storage.prototype.setItem;
    store.saveDraft = async () => { throw new DOMException("simulated quota exhaustion", "QuotaExceededError"); };
    Object.defineProperty(Storage.prototype, "setItem", {
      configurable: true,
      writable: true,
      value() { throw new DOMException("simulated quota exhaustion", "QuotaExceededError"); }
    });
    const editor = document.getElementById("cf-practice-code");
    editor.value += "\n// unsaved browser-back recovery fixture";
    editor.dispatchEvent(new Event("input", { bubbles: true }));
    const path = location.pathname;
    history.replaceState({}, "", path);
    history.pushState({}, "", path + "?problem=2000A&offline=1");
    history.back();
  });
  await offlinePage.waitForFunction(() => location.search.includes("problem=2000A")
    && document.getElementById("cf-practice-workspace")?.hidden === false
    && document.getElementById("workspace-feedback")?.textContent?.includes("Draft could not be saved"), null, { timeout: 15000 });
  await offlinePage.evaluate(() => {
    window.LimitlessCodeforcesOffline.saveDraft = window.__originalSaveDraftForBack;
    Object.defineProperty(Storage.prototype, "setItem", {
      configurable: true,
      writable: true,
      value: window.__originalStorageSetItemForBack
    });
    delete window.__originalSaveDraftForBack;
    delete window.__originalStorageSetItemForBack;
  });
  await offlinePage.locator("#cf-practice-close").focus();
  await offlinePage.keyboard.press("Enter");
  await offlinePage.waitForFunction(() => document.getElementById("cf-practice-workspace")?.hidden === true, null, { timeout: 10000 });
  if (!(await offlinePage.locator("#workspace-feedback").textContent()).includes("Choose another problem")) {
    fail("keyboard activation of the standalone close control did not return focus to the problem picker");
  }
  if (await offlinePage.evaluate(() => document.activeElement?.id) !== "workspace-problem-id") {
    fail("closing the standalone workspace did not restore focus to the problem ID field");
  }

  await page.context().setOffline(false);
  if (pageErrors.length) fail("uncaught browser errors: " + pageErrors.join("; "));

  console.log("PASS Codeforces practice: catalogue launch, sanitized statement, mocked C++17 remote-provider execution, draft/custom-test preservation, IndexedDB quota recovery, failed-refresh rollback, successful retry and cold offline reopen.");
} finally {
  await browser.close();
}

