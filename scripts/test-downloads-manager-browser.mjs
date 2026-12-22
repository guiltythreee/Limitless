import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat, mkdtemp, rm } from "node:fs/promises";
import { resolve, extname, sep, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";

const require = createRequire(new URL("../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const root = resolve(fileURLToPath(new URL("../", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png"
};
let offlineFixture = null;
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    if (offlineFixture) {
      const send = (type, body, status = 200) => {
        response.writeHead(status, { "content-type": type, "cache-control": "no-store" });
        response.end(body);
      };
      const course = { id: "course-fixture", title: "Offline fixture", href: "/course-fixture/",
        version: offlineFixture.version, sizeBytes: 100, assetCount: 2 };
      if (pathname === "/offline-courses.json") return send("application/json", JSON.stringify({ schemaVersion: 1, courses: [course] }));
      if (pathname === "/offline-course-packs/course-fixture.json") return send("application/json", JSON.stringify({
        schemaVersion: 1, ...course, assets: ["/course-fixture/index.html", "/course-fixture/lesson.js"]
      }));
      if (pathname === "/course-fixture/index.html" || pathname === "/course-fixture/")
        return send("text/html", "<!doctype html><h1>Lesson " + offlineFixture.version + "</h1>");
      if (pathname === "/course-fixture/lesson.js")
        return send("application/javascript", offlineFixture.fail ? "Unavailable" : "void 0;", offlineFixture.fail ? 503 : 200);
    }
    let file = resolve(root, "." + pathname);
    if (file !== root && !file.startsWith(root + sep)) {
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
await new Promise(resolveListen => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
});

test("Downloads page aggregates packages and reopens offline with a /downloads-only worker", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("dialog", dialog => dialog.accept());
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.addInitScript(() => {
    window.__limitlessSeedDone = new Promise((resolve, reject) => {
      const request = indexedDB.open("limitless-codeforces-offline", 2);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("problems")) db.createObjectStore("problems", { keyPath: "id" });
        if (!db.objectStoreNames.contains("customTests")) {
          const store = db.createObjectStore("customTests", { keyPath: "id" });
          store.createIndex("problemId", "problemId", { unique: false });
        }
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const transaction = db.transaction(["problems", "customTests"], "readwrite");
        transaction.objectStore("problems").put({
          id: "123-A",
          version: 1,
          problem: { contestId: 123, index: "A", name: "Offline demo problem" },
          samples: [{ input: "1\\n", output: "1\\n" }],
          statementHtml: '<div class="problem-statement"><div class="header"><div class="title">A. Offline demo problem</div></div></div>',
          assetSummary: { embedded: 0, unavailable: 0 },
          savedAt: "2026-12-22T00:00:00.000Z"
        });
        transaction.objectStore("customTests").put({
          id: "custom:123-A:test1", problemId: "123-A", contestId: 123, index: "A",
          label: "Preserved custom test", input: "1", expectedOutput: "1"
        });
        transaction.oncomplete = () => { db.close(); resolve(); };
        transaction.onerror = () => { db.close(); reject(transaction.error); };
      };
    });

    let mathPackReady = true;
    const mathWorker = {
      postMessage(message, ports) {
        if (!ports || !ports[0]) return;
        if (message && message.type === "CHECK_OFFLINE_PACK") {
          queueMicrotask(() => ports[0].postMessage({
            type: "PACK_STATUS",
            ready: mathPackReady,
            canRemove: true,
            id: "math-pack-test",
            schemaVersion: 1,
            assetCount: 28,
            completedAt: 1760000000000
          }));
        } else if (message && message.type === "REMOVE_OFFLINE_PACK") {
          mathPackReady = false;
          queueMicrotask(() => ports[0].postMessage({ type: "REMOVED", removedCacheCount: 1 }));
        }
      }
    };
    const nativeServiceWorker = navigator.serviceWorker;
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: async scope => scope.endsWith("/tools/math/") ? { active: mathWorker } : nativeServiceWorker.getRegistration(scope),
        register: (script, options) => nativeServiceWorker.register(script, options),
        getRegistrations: () => nativeServiceWorker.getRegistrations()
      }
    });
  });

  try {
    const response = await page.goto(origin + "/downloads/", { waitUntil: "load" });
    assert.equal(response.status(), 200);
    await page.evaluate(() => window.__limitlessSeedDone);
    await page.getByRole("heading", { name: "Downloads" }).waitFor();
    await page.getByRole("heading", { name: "Offline demo problem" }).waitFor();
    await page.getByRole("heading", { name: "Math Trainer offline pack" }).waitFor();
    assert.equal(await page.locator("#downloads-count").textContent(), "2");
    assert.match(await page.locator("#downloads-feedback").textContent(), /saved packages/i);
    assert.match(await page.locator(".downloads-limitations").first().textContent(), /online runtime/i);

    const search = page.getByRole("searchbox", { name: "Search saved downloads" });
    await search.fill("math trainer");
    await page.getByRole("heading", { name: "Math Trainer offline pack" }).waitFor();
    assert.equal(await page.getByRole("heading", { name: "Offline demo problem" }).count(), 0);
    await search.fill("");
    await page.getByRole("button", { name: "Refresh list" }).click();
    assert.equal(await page.locator("#downloads-count").textContent(), "2");
    const registration = await page.evaluate(async () => {
      const scope = new URL("./", location.href).href;
      let current = await navigator.serviceWorker.getRegistration(scope);
      if (!current) throw new Error("Downloads-scoped worker was not registered.");
      if (!current.active) {
        const installing = current.installing || current.waiting;
        if (!installing) throw new Error("Downloads-scoped worker has no installing or active instance.");
        await new Promise((resolve, reject) => {
          const onState = () => {
            if (installing.state === "activated") resolve();
            if (installing.state === "redundant") reject(new Error("Downloads-scoped worker became redundant."));
          };
          installing.addEventListener("statechange", onState);
          onState();
        });
        current = await navigator.serviceWorker.getRegistration(scope);
      }
      return { scope: current.scope, active: !!current.active };
    });
    assert.equal(new URL(registration.scope).pathname, "/downloads/");
    assert.equal(registration.active, true);
    const workerScopes = await page.evaluate(async () =>
      (await navigator.serviceWorker.getRegistrations()).map(item => new URL(item.scope).pathname)
    );
    assert.deepEqual(workerScopes, ["/downloads/"]);

    await context.setOffline(true);
    const offlineResponse = await page.reload({ waitUntil: "load" });
    assert.equal(offlineResponse.status(), 200);
    await page.getByRole("heading", { name: "Downloads" }).waitFor();
    await page.getByRole("heading", { name: "Offline demo problem" }).waitFor();
    await page.getByRole("heading", { name: "Math Trainer offline pack" }).waitFor();
    await page.locator('[data-download-remove="math-trainer:math-pack-test"]').click();
    await page.waitForFunction(() => document.querySelector("#downloads-count")?.textContent === "1");
    assert.equal(await page.getByRole("heading", { name: "Math Trainer offline pack" }).count(), 0);
    await page.locator('[data-download-remove="codeforces:123-A"]').click();
    await page.waitForFunction(() => document.querySelector("#downloads-count")?.textContent === "0");
    const preserved = await page.evaluate(() => new Promise((resolve, reject) => {
      const request = indexedDB.open("limitless-codeforces-offline", 2);
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        const tx = db.transaction(["problems", "customTests"], "readonly");
        const problemCount = tx.objectStore("problems").count();
        const customCount = tx.objectStore("customTests").count();
        tx.oncomplete = () => { db.close(); resolve({ problems: problemCount.result, customTests: customCount.result }); };
        tx.onerror = () => { db.close(); reject(tx.error); };
      };
    }));
    assert.deepEqual(preserved, { problems: 0, customTests: 1 });
    assert.deepEqual(pageErrors, []);
  } finally {
    await context.close();
  }
});


test("a failing section adapter does not hide packages from a healthy adapter", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, "indexedDB", {
      configurable: true,
      value: {
        open() {
          throw new Error("simulated IndexedDB unavailable");
        }
      }
    });

    const mathWorker = {
      postMessage(message, ports) {
        if (message?.type !== "CHECK_OFFLINE_PACK" || !ports?.[0]) return;
        queueMicrotask(() => ports[0].postMessage({
          type: "PACK_STATUS",
          ready: true,
          canRemove: false,
          id: "healthy-math-pack",
          schemaVersion: 1,
          assetCount: 28,
          completedAt: 1760000000000
        }));
      }
    };
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: async scope => scope.endsWith("/tools/math/") ? { active: mathWorker } : undefined,
        register: async () => ({ scope: new URL("./", location.href).href, active: null }),
        getRegistrations: async () => []
      }
    });
  });

  try {
    const response = await page.goto(origin + "/downloads/", { waitUntil: "load" });
    assert.equal(response.status(), 200);
    await page.getByRole("heading", { name: "Math Trainer offline pack" }).waitFor();
    assert.equal(await page.locator("#downloads-count").textContent(), "1");
    assert.match(await page.locator("#downloads-feedback").textContent(), /Codeforces.*simulated IndexedDB unavailable/i);
    assert.equal(await page.locator(".downloads-card").count(), 1);
    assert.deepEqual(pageErrors, []);
  } finally {
    await context.close();
  }
});


test("Downloads manager survives a browser restart and reopens its saved package with networking disabled", async () => {
  const userDataDir = await mkdtemp(join(tmpdir(), "limitless-downloads-restart-"));
  let context;
  try {
    context = await chromium.launchPersistentContext(userDataDir, {
      headless: true,
      viewport: { width: 390, height: 844 }
    });
    let page = await context.newPage();
    await page.addInitScript(() => {
      window.__seedDownloads = new Promise((resolve, reject) => {
        const request = indexedDB.open("limitless-codeforces-offline", 2);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains("problems")) db.createObjectStore("problems", { keyPath: "id" });
          if (!db.objectStoreNames.contains("customTests")) {
            const store = db.createObjectStore("customTests", { keyPath: "id" });
            store.createIndex("problemId", "problemId", { unique: false });
          }
        };
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const tx = db.transaction("problems", "readwrite");
          tx.objectStore("problems").put({
            id: "restart-1",
            version: 1,
            problem: { contestId: 456, index: "B", name: "Persistent offline problem" },
            samples: [{ input: "2", output: "2" }],
            statementHtml: '<div class="problem-statement"><div class="title">B. Persistent offline problem</div></div>',
            assetSummary: { embedded: 0, unavailable: 0 },
            savedAt: "2026-12-22T00:00:00.000Z"
          });
          tx.oncomplete = () => { db.close(); resolve(); };
          tx.onerror = () => { db.close(); reject(tx.error); };
        };
      });
    });

    await page.goto(origin + "/downloads/", { waitUntil: "load" });
    await page.evaluate(() => window.__seedDownloads);
    await page.getByRole("heading", { name: "Persistent offline problem" }).waitFor();

    // Wait for installation before reloading into a controlled page.
    await page.waitForFunction(async () => {
      const registration = await navigator.serviceWorker.getRegistration(new URL("./", location.href).href);
      return !!registration?.active;
    });
    await page.reload({ waitUntil: "load" });
    await page.getByRole("heading", { name: "Persistent offline problem" }).waitFor();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    assert.equal(await page.evaluate(() => !!navigator.serviceWorker.controller), true);
    const shellCaches = await page.evaluate(() => caches.keys());
    assert.ok(shellCaches.includes("limitless-downloads-shell-v4"));

    await context.close();
    context = null;

    // Reopen the same persistent browser profile, not a new isolated context.
    context = await chromium.launchPersistentContext(userDataDir, {
      headless: true,
      viewport: { width: 390, height: 844 }
    });
    await context.setOffline(true);
    page = await context.newPage();
    const response = await page.goto(origin + "/downloads/", { waitUntil: "load" });
    assert.equal(response.status(), 200);
    await page.getByRole("heading", { name: "Downloads" }).waitFor();
    await page.getByRole("heading", { name: "Persistent offline problem" }).waitFor();
    assert.equal(await page.locator("#downloads-count").textContent(), "1");
    assert.deepEqual(await page.evaluate(() => caches.keys()), ["limitless-downloads-shell-v4"]);
  } finally {
    if (context) await context.close();
    await rm(userDataDir, { recursive: true, force: true });
  }
});


test("Codeforces problem IDs open, save and reopen in the independent workspace", async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await context.route("**/api/codeforces-problem/**", route => route.fulfill({
    status: 200,
    contentType: "text/html",
    body: '<div class="problem-statement"><div class="header"><div class="title">A. Example sum</div></div>' +
      '<p>Read two numbers.</p><div class="sample-test"><div class="input"><pre>1 2</pre></div>' +
      '<div class="output"><pre>3</pre></div></div></div>'
  }));
  await context.route("https://cdnjs.cloudflare.com/**", route => {
    const url = route.request().url();
    return route.fulfill({
      status: 200,
      headers: { "Access-Control-Allow-Origin": "*" },
      contentType: url.endsWith(".css") ? "text/css" : "application/javascript",
      body: ""
    });
  });
  try {
    await page.goto(origin + "/codeforces-red/workspace.html?problem=1900A", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.getElementById("cf-practice-title")?.textContent === "Example sum");
    assert.match(await page.locator("#cf-practice-sample-list").textContent(), /1 2/);
    await page.locator("#cf-practice-code").fill("int main() { return 0; }");
    await page.locator("#workspace-save").click();
    await page.waitForFunction(() => document.getElementById("workspace-feedback")?.textContent?.includes("1 of 1 problems saved"));
    await page.locator(".cf-workspace-saved summary").click();
    const saved = page.locator("#workspace-saved-list a").first();
    await saved.waitFor();
    await saved.click();
    await page.waitForFunction(() => document.getElementById("cf-practice-meta")?.textContent?.includes("Offline copy"));
    assert.equal(await page.locator("#cf-practice-code").inputValue(), "int main() { return 0; }");
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
});


test("study sections save, update and retain the last complete offline copy", async () => {
  offlineFixture = { version: "one", fail: false };
  const context = await browser.newContext();
  const page = await context.newPage();
  try {
    await page.goto(origin + "/downloads/");
    const card = page.locator(".downloads-course-card").filter({ hasText: "Offline fixture" });
    await card.getByRole("button", { name: "Save offline" }).click();
    await card.getByRole("button", { name: "Refresh offline copy" }).waitFor();
    const lesson = await context.newPage();
    await lesson.goto(origin + "/course-fixture/");
    assert.match(await lesson.locator("h1").textContent(), /Lesson one/);
    await context.setOffline(true);
    await lesson.reload();
    assert.match(await lesson.locator("h1").textContent(), /Lesson one/);
    await context.setOffline(false);

    offlineFixture.version = "two";
    await page.reload();
    await card.getByText("Offline copy updated").waitFor();
    await context.setOffline(true);
    await lesson.reload();
    assert.match(await lesson.locator("h1").textContent(), /Lesson two/);
    await context.setOffline(false);

    offlineFixture.version = "three";
    offlineFixture.fail = true;
    await card.getByRole("button", { name: "Refresh offline copy" }).click();
    await page.waitForFunction(() => !document.querySelector(".downloads-course-card button").disabled);
    await context.setOffline(true);
    await lesson.reload();
    assert.match(await lesson.locator("h1").textContent(), /Lesson two/);
  } finally {
    await context.close();
    offlineFixture = null;
  }
});
