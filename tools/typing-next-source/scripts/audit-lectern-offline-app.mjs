import assert from "node:assert/strict";
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { assertCacheAssetClosure } from "../../../shared/browser-acceptance/contracts.mjs";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "../../..");
const offlineClient = readFileSync(path.join(root, "tools/lectern/offline.js"), "utf8");
const offlineWorker = readFileSync(path.join(root, "tools/lectern/offline-sw.js"), "utf8");
const clientCache = offlineClient.match(/const CACHE_NAME = "([^"]+)"/)?.[1];
const workerCache = offlineWorker.match(/const CACHE_NAME = "([^"]+)"/)?.[1];
assert.ok(clientCache, "Lectern offline client must declare its active cache version");
assert.equal(clientCache, workerCache, "Lectern offline UI and service worker must use the same cache version");
assert.match(offlineWorker, /"\/shared\/visual\/foundation\.css"/, "Lectern offline worker must intercept its shared visual CSS dependency");
const mime = { ".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".mjs":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".gif":"image/gif",".woff2":"font/woff2" };
function resolveFile(pathname) {
  let relative = decodeURIComponent(pathname).replace(/^\/+/, "");
  if (!relative || relative.endsWith("/")) relative += "index.html";
  const target = path.resolve(root, relative);
  if (target !== root && !target.startsWith(root + path.sep)) return null;
  return existsSync(target) && statSync(target).isFile() ? target : null;
}
const server = createServer((req,res) => {
  const file = resolveFile(new URL(req.url || "/", "http://localhost").pathname);
  if (!file) { res.writeHead(404); res.end("Not found"); return; }
  res.writeHead(200, { "content-type": mime[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control":"no-store", "x-content-type-options":"nosniff" });
  if (req.method === "HEAD") res.end(); else res.end(readFileSync(file));
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless:true });
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(origin + "/tools/lectern/", { waitUntil:"domcontentloaded" });
  try {
    await page.getByRole("heading", { name:"Lectern", exact:true }).waitFor({ timeout:15000 });
  } catch (error) {
    throw new Error("Lectern did not mount. Browser errors: " + (errors.join(" | ") || error.message));
  }
  assert.deepEqual(errors, [], "Lectern application modules must load without browser errors.");
  try {
    await page.waitForFunction(() => document.getElementById("lectern-offline-status")?.textContent.includes("Lectern app ready offline"), null, { timeout:30000 });
  } catch (error) {
    const statusText = await page.locator("#lectern-offline-status").textContent().catch(() => null);
    throw new Error("Lectern offline cache did not become ready. Status: " + (statusText || "(empty)") + ". " + error.message);
  }
  const cacheState = await page.evaluate(async () => {
    const cacheNames = (await caches.keys()).filter(name => name.startsWith("limitless-lectern-app-"));
    if (cacheNames.length !== 1) throw new Error("Expected exactly one active Lectern app cache, found " + cacheNames.length);
    const cache = await caches.open(cacheNames[0]);
    const manifest = await (await cache.match("/tools/lectern/offline-manifest.json")).json();
    const cachedPaths = [];
    for (const path of manifest.assets) if (await cache.match(path)) cachedPaths.push(path);
    return { cachedPaths, expectedPaths:manifest.assets, count:manifest.assets.length };
  });
  await assertCacheAssetClosure({
    async match(path) { return cacheState.cachedPaths.includes(path) ? true : null; },
  }, cacheState.expectedPaths, "Lectern offline app cache");
  await context.setOffline(true);
  const coldPage = await context.newPage();
  coldPage.on("pageerror", error => errors.push(error.message));
  const response = await coldPage.goto(origin + "/tools/lectern/", { waitUntil:"domcontentloaded", timeout:20000 });
  assert.equal(response?.status(), 200, "cold offline navigation must reopen Lectern");
  await coldPage.getByRole("heading", { name:"Lectern", exact:true }).waitFor();
  await coldPage.getByRole("button", { name:"Type an outline instead" }).click();
  await coldPage.locator(".bt-outline").fill("# Offline draft book\n## Chapter 1\n1-2");
  await coldPage.getByRole("button", { name:"Add book", exact:true }).click();
  const saved = await coldPage.evaluate(() => JSON.parse(localStorage.getItem("limitless.bookTracker.v1") || "{}"));
  assert.equal(saved.books?.[0]?.outline, "# Offline draft book\n## Chapter 1\n1-2", "Lectern must complete a local write while offline");
  assert.deepEqual(errors, [], "offline Lectern reopen must not produce uncaught page errors");
  await context.close();
  console.log("PASS Lectern app cache: cold offline reopen and local outline creation");
} finally {
  await browser.close();
  await new Promise(resolve => server.close(resolve));
}
