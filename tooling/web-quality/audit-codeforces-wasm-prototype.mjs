import { chromium } from "playwright";
import { execFileSync } from "node:child_process";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/wasm-prototype/", base).toString();
const packageVersion = "22.0.0-git20542-10";
const packOutput = execFileSync("npm", ["pack", "--dry-run", "--json", "@yowasp/clang@" + packageVersion], {
  encoding: "utf8",
  timeout: 180000,
  maxBuffer: 16 * 1024 * 1024,
});
const packageMetadata = JSON.parse(packOutput)[0];
if (packageMetadata.version !== packageVersion || !packageMetadata.integrity || !packageMetadata.files?.length) {
  throw new Error("Pinned YoWASP package metadata is incomplete or does not match the requested version.");
}
const largestPackageFile = packageMetadata.files.reduce((largest, file) => file.size > largest.size ? file : largest, { path: "", size: 0 });
const oversizedAssets = packageMetadata.files.filter((file) => file.size > 25 * 1024 * 1024);
console.log(JSON.stringify({
  package: "@yowasp/clang@" + packageMetadata.version,
  integrity: packageMetadata.integrity,
  tarballBytes: packageMetadata.size,
  unpackedBytes: packageMetadata.unpackedSize,
  largestFile: largestPackageFile,
  filesOverCloudflare25MiB: oversizedAssets,
  cloudflareStaticAssetsFitWithoutChunking: oversizedAssets.length === 0,
}, null, 2));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
const failedRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("requestfailed", (request) => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));

try {
  const response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!response?.ok()) throw new Error("Prototype route failed: HTTP " + (response?.status() ?? "no response"));
  await page.getByRole("button", { name: "Run browser WASM compatibility corpus" }).click();
  await page.waitForFunction(
    () => ["complete", "failed"].includes(document.querySelector("#summary")?.dataset.status),
    null,
    { timeout: 240000 },
  );
  const result = await page.evaluate(() => ({
    summary: document.querySelector("#summary")?.textContent,
    status: document.querySelector("#summary")?.dataset.status,
    output: document.querySelector("#results")?.textContent,
    cache: window.__compilerCacheStats,
  }));
  if (result.status !== "complete" || !result.summary?.startsWith("PASS — 11 compiler prototype checks")) {
    throw new Error("Browser WASM corpus failed: " + JSON.stringify(result));
  }
  if (!result.cache?.controlled || !result.cache.hasCore || !result.cache.hasResources) {
    throw new Error("The service worker did not cache all compiler runtime assets: " + JSON.stringify(result.cache));
  }
  const workerIdentity = await page.evaluate(() => ({
    script: navigator.serviceWorker.controller?.scriptURL,
    version: window.__prototypeWorkerVersion,
    registrations: navigator.serviceWorker.getRegistrations().then((items) => items.map((item) => item.scope)),
  }));
  const scopes = await workerIdentity.registrations;
  if (!workerIdentity.script?.endsWith("/wasm-prototype/wasm-prototype-sw.js") ||
      workerIdentity.version?.scope !== "/codeforces-red/wasm-prototype/" ||
      scopes.some((scope) => new URL(scope).pathname === "/codeforces-red/")) {
    throw new Error("Prototype compiler cache is not isolated to its own service-worker scope: " + JSON.stringify({ ...workerIdentity, registrations: scopes }));
  }
  if (result.cache.cacheName !== "limitless-codeforces-wasm-prototype-compiler-v1" ||
      result.cache.shellCacheName !== "limitless-codeforces-wasm-prototype-shell-v1") {
    throw new Error("Prototype compiler caches do not use their isolated namespace: " + JSON.stringify(result.cache));
  }

  await page.context().setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForFunction(
    () => !document.querySelector("#offline-smoke")?.disabled,
    null,
    { timeout: 30000 },
  );
  await page.getByRole("button", { name: "Run offline smoke test" }).click();
  await page.waitForFunction(
    () => ["complete", "failed"].includes(document.querySelector("#offline-summary")?.dataset.status),
    null,
    { timeout: 150000 },
  );
  const offlineResult = await page.evaluate(() => ({
    summary: document.querySelector("#offline-summary")?.textContent,
    status: document.querySelector("#offline-summary")?.dataset.status,
    online: navigator.onLine,
    cache: window.__compilerCacheStats,
  }));
  await page.context().setOffline(false);
  if (offlineResult.status !== "complete" || offlineResult.online !== false) {
    throw new Error("Offline reload/compile smoke test failed: " + JSON.stringify(offlineResult));
  }
  await page.getByRole("button", { name: /Clear cached compiler/ }).click();
  await page.waitForFunction(() => window.__compilerCacheStats?.count === 0, null, { timeout: 10000 });
  if (!await page.locator("#offline-smoke").isDisabled()) throw new Error("Clearing the compiler cache did not disable offline smoke.");
  const cleanupMessage = await page.locator("#offline-summary").textContent();
  if (!String(cleanupMessage).toLowerCase().includes("downloaded codeforces problems and drafts are unaffected")) {
    throw new Error("Compiler-cache cleanup did not explain that learner problem packages and drafts remain untouched.");
  }
  const shellCachePreserved = await page.evaluate(() => caches.has("limitless-codeforces-wasm-prototype-shell-v1"));
  if (!shellCachePreserved) throw new Error("Clearing the compiler cache also removed the prototype shell cache.");
  if (pageErrors.length) throw new Error("Browser page errors: " + pageErrors.join("; "));
  const runtimeFailures = failedRequests.filter((item) =>
    item.url.includes("cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20542-10")
  );
  if (runtimeFailures.length) throw new Error("Compiler asset requests failed: " + JSON.stringify(runtimeFailures));
  console.log(result.summary);
  console.log(result.output);
  console.log("Compiler cache:", JSON.stringify(result.cache));
  console.log(offlineResult.summary);
} finally {
  await browser.close();
}
