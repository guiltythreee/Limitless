import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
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
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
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

test("Downloads page aggregates Codeforces and Math Trainer packages without a global worker", async () => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const pageErrors = [];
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
        const transaction = db.transaction("problems", "readwrite");
        transaction.objectStore("problems").put({
          id: "123-A",
          version: 1,
          problem: { contestId: 123, index: "A", name: "Offline demo problem" },
          samples: [{ input: "1\\n", output: "1\\n" }],
          statementHtml: '<div class="problem-statement"><div class="header"><div class="title">A. Offline demo problem</div></div></div>',
          assetSummary: { embedded: 0, unavailable: 0 },
          savedAt: "2026-12-22T00:00:00.000Z"
        });
        transaction.oncomplete = () => { db.close(); resolve(); };
        transaction.onerror = () => { db.close(); reject(transaction.error); };
      };
    });

    const worker = {
      postMessage(message, ports) {
        if (message && message.type === "CHECK_OFFLINE_PACK" && ports && ports[0]) {
          queueMicrotask(() => ports[0].postMessage({
            type: "PACK_STATUS",
            ready: true,
            id: "math-pack-test",
            schemaVersion: 1,
            assetCount: 28,
            completedAt: 1760000000000
          }));
        }
      }
    };
    window.__globalWorkerRegistrations = 0;
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: {
        getRegistration: async scope => scope.endsWith("/tools/math/") ? { active: worker } : null,
        getRegistrations: async () => [],
        register: async () => { window.__globalWorkerRegistrations += 1; throw new Error("A global service worker must not be registered."); }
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
    assert.equal(await page.evaluate(() => window.__globalWorkerRegistrations), 0);
    assert.deepEqual(pageErrors, []);
  } finally {
    await context.close();
  }
});
