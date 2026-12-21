import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/wasm-prototype/", base).toString();
const runtimeRoot = resolve("codeforces-red/wasm-prototype/runtime");
const runtimeManifest = JSON.parse(await readFile(resolve(runtimeRoot, "asset-manifest.json"), "utf8"));
const expectedIntegrity = "sha512-V31/z9GrJECKeACTDUyvg2llbEUiFi3bxtL5HSg7H/6sydSxdI/AoVAD9F5ozrfLjotWl0B9rghR87m+DUM/zg==";
assert.equal(runtimeManifest.package, "@yowasp/clang@22.0.0-git20542-10");
assert.equal(runtimeManifest.integrity, expectedIntegrity, "The local runtime does not match the pinned npm tarball.");
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/bundle.js"));
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/llvm-resources.tar"));
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/llvm.core.wasm"));
let totalRuntimeBytes = 0;
let totalChunkCount = 0;
for (const asset of runtimeManifest.assets) {
  const chunks = await Promise.all(asset.chunks.map((chunk) => readFile(resolve(runtimeRoot, chunk.path))));
  for (let index = 0; index < chunks.length; index += 1) {
    const bytes = chunks[index];
    const metadata = asset.chunks[index];
    assert.equal(bytes.byteLength, metadata.size, metadata.path + " chunk length mismatch.");
    assert.equal(createHash("sha256").update(bytes).digest("hex"), metadata.sha256, metadata.path + " chunk digest mismatch.");
    assert.ok(bytes.byteLength <= 25 * 1024 * 1024, metadata.path + " contains a Cloudflare-oversized chunk.");
  }
  const assembled = Buffer.concat(chunks);
  assert.equal(assembled.byteLength, asset.size, asset.path + " assembled length mismatch.");
  assert.equal(createHash("sha256").update(assembled).digest("hex"), asset.sha256, asset.path + " assembled digest mismatch.");
  totalRuntimeBytes += asset.size;
  totalChunkCount += chunks.length;
}
const chunkedAssets = runtimeManifest.assets.filter((asset) => asset.chunks.length > 1);
assert.ok(chunkedAssets.length >= 2, "The oversized compiler runtime files were not split into static-safe chunks.");
console.log(JSON.stringify({
  package: runtimeManifest.package,
  integrity: runtimeManifest.integrity,
  tarballBytes: runtimeManifest.tarballBytes,
  unpackedBytes: runtimeManifest.unpackedBytes,
  runtimeBytes: totalRuntimeBytes,
  staticFiles: totalChunkCount + 1,
  chunkedAssets: chunkedAssets.map((asset) => ({ path: asset.path, size: asset.size, chunks: asset.chunks.length })),
  maxChunkBytes: runtimeManifest.chunkBytes,
  allChunkDigestsVerified: true,
}, null, 2));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
const failedRequests = [];
const externalCompilerRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("request", (request) => {
  if (new URL(request.url()).hostname === "cdn.jsdelivr.net") externalCompilerRequests.push(request.url());
});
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
  const workerIdentity = await page.evaluate(async () => ({
    script: navigator.serviceWorker.controller?.scriptURL,
    version: window.__prototypeWorkerVersion,
    registrations: (await navigator.serviceWorker.getRegistrations()).map((item) => item.scope),
  }));
  const scopes = workerIdentity.registrations;
  if (!workerIdentity.script?.endsWith("/wasm-prototype/wasm-prototype-sw.js") ||
      workerIdentity.version?.scope !== "/codeforces-red/wasm-prototype/" ||
      scopes.some((scope) => new URL(scope).pathname === "/codeforces-red/")) {
    throw new Error("Prototype compiler cache is not isolated to its own service-worker scope: " + JSON.stringify({ ...workerIdentity, registrations: scopes }));
  }
  if (result.cache.cacheName !== "limitless-codeforces-wasm-prototype-compiler-22.0.0-git20542-10" ||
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
    item.url.includes("/codeforces-red/wasm-prototype/runtime/")
  );
  if (runtimeFailures.length) throw new Error("Limitless-hosted compiler asset requests failed: " + JSON.stringify(runtimeFailures));
  if (externalCompilerRequests.length) throw new Error("The local compiler made third-party CDN requests: " + JSON.stringify(externalCompilerRequests));
  console.log(result.summary);
  console.log(result.output);
  console.log("Compiler cache:", JSON.stringify(result.cache));
  console.log(offlineResult.summary);
} finally {
  await browser.close();
}
