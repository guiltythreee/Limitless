import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/wasm-prototype/", base).toString();
const runtimeRoot = resolve("codeforces-red/wasm-prototype/runtime");
const runtimeManifest = JSON.parse(await readFile(resolve(runtimeRoot, "asset-manifest.json"), "utf8"));
assert.equal(runtimeManifest.upstream.repository, "simfeo/CppPlaygroundSelfHosted");
assert.equal(runtimeManifest.upstream.commit, "0f052b37a5735a2f250e4bf0598331125bb50b1f");
assert.equal(runtimeManifest.upstream.llvm, "23.1.1");
assert.equal(runtimeManifest.upstream.wasiSdk, "33.0");
assert.equal(runtimeManifest.assets.length, 3);
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/clang.wasm.gz"));
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/wasm-ld.wasm.gz"));
assert.ok(runtimeManifest.assets.some((asset) => asset.path === "gen/sysroot.tar.gz"));
const compatibility = JSON.parse(await readFile(resolve("codeforces-red/wasm-compat/fixtures.json"), "utf8"));
assert.ok(compatibility.portableRequired.length >= 17, "The portable GNU++17 corpus is too small.");
assert.ok(compatibility.portableRequired.some((item) => item.id === "map-unordered-map-operations"), "The ordered/hash map compatibility fixture is missing.");
assert.ok(compatibility.portableRequired.some((item) => item.id === "common-cpp17-header-families"), "The common C++17 header-family fixture is missing.");
assert.ok(compatibility.portableRequired.some((item) => item.id === "complete-cpp17-header-inventory"), "The complete C++17 header inventory fixture is missing.");
assert.ok(compatibility.portableRequired.some((item) => item.id === "gnu-int128-and-builtins"), "The GNU integer/builtin extension fixture is missing.");
assert.ok(compatibility.portableRequired.some((item) => item.id === "large-input-sum" && item.stdinGenerator?.count >= 100000), "The generated large-input case is missing.");
assert.ok(compatibility.harness.some((item) => item.id === "runtime-trap"), "The runtime-trap case is missing.");
assert.ok(compatibility.harness.some((item) => item.id === "at-fdcwd-relative-open"), "The relative AT_FDCWD filesystem fixture is missing.");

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
assert.ok(totalRuntimeBytes >= 40 * 1024 * 1024 && totalRuntimeBytes <= 50 * 1024 * 1024,
  "The pinned compiler asset package size drifted outside the expected 40–50 MiB budget.");
assert.ok(runtimeManifest.assets.every((asset) => asset.chunks.length === 1),
  "A compiler asset unexpectedly crossed the 20 MiB single-file static budget.");
console.log(JSON.stringify({
  upstream: runtimeManifest.upstream,
  runtimeBytes: totalRuntimeBytes,
  runtimeMiB: (totalRuntimeBytes / (1024 * 1024)).toFixed(2),
  staticFiles: totalChunkCount + 1,
  assets: runtimeManifest.assets.map((asset) => ({ path: asset.path, size: asset.size, chunks: asset.chunks.length })),
  maxChunkBytes: runtimeManifest.chunkBytes,
  allChunkDigestsVerified: true,
}, null, 2));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
const failedRequests = [];
const externalRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("request", (request) => {
  if (new URL(request.url()).origin !== new URL(base).origin) externalRequests.push(request.url());
});
page.on("requestfailed", (request) => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));

try {
  // Seed obsolete cache generations before the prototype worker installs. Its
  // activation must remove these without touching unrelated application data.
  const staleCacheNames = [
    "limitless-codeforces-wasm-prototype-shell-v1",
    "limitless-codeforces-wasm-prototype-compiler-22.0.0-git20542-10-v1",
    "limitless-codeforces-wasm-prototype-compiler-22.0.0-git20542-10-v2",
  ];
  const fixturesUrl = new URL("/codeforces-red/wasm-compat/fixtures.json", base).toString();
  const fixturesResponse = await page.goto(fixturesUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!fixturesResponse?.ok()) throw new Error("Unable to open the same-origin cache-upgrade test origin.");
  await page.evaluate(async (names) => {
    await Promise.all(names.map((name) => caches.open(name)));
  }, staleCacheNames);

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
  if (result.status !== "complete" || !result.summary?.startsWith("PASS — 28 compiler prototype checks")) {
    throw new Error("Browser WASM corpus failed: " + JSON.stringify(result));
  }
  if (!result.cache?.controlled || !result.cache.hasCore || !result.cache.hasLinker || !result.cache.hasResources || !result.cache.complete) {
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
  if (result.cache.cacheName !== "limitless-codeforces-wasm-prototype-compiler-simfeo-0f052b37-v1" ||
      result.cache.shellCacheName !== "limitless-codeforces-wasm-prototype-shell-simfeo-v1") {
    throw new Error("Prototype compiler caches do not use their isolated namespace: " + JSON.stringify(result.cache));
  }
  const staleCacheSurvivors = await page.evaluate(async (names) => {
    const keys = await caches.keys();
    return names.filter((name) => keys.includes(name));
  }, staleCacheNames);
  if (staleCacheSurvivors.length) {
    throw new Error("Service-worker activation retained obsolete compiler cache generations: " + staleCacheSurvivors.join(", "));
  }
  console.log("PASS — service-worker activation removes obsolete compiler/shell cache generations");

  const corruption = await page.evaluate(async () => {
    const cache = await caches.open(window.__compilerCacheStats.cacheName);
    const keys = await cache.keys();
    const core = keys.find((request) => request.url.includes("clang.wasm.gz.chunk-000"));
    const resources = keys.find((request) => request.url.includes("sysroot.tar.gz.chunk-000"));
    if (!core || !resources) throw new Error("The compiler cache does not contain the expected chunked runtime assets.");
    const eventOffset = window.__compilerCacheEvents.length;
    await cache.put(core, new Response("deliberately corrupted compiler chunk"));
    await cache.delete(resources);
    return { core: core.url, resources: resources.url, eventOffset };
  });
  await page.getByRole("button", { name: "Run browser WASM compatibility corpus" }).click();
  await page.waitForFunction(
    () => ["complete", "failed"].includes(document.querySelector("#summary")?.dataset.status),
    null,
    { timeout: 240000 },
  );
  const recovery = await page.evaluate((eventOffset) => ({
    summary: document.querySelector("#summary")?.textContent,
    status: document.querySelector("#summary")?.dataset.status,
    cache: window.__compilerCacheStats,
    events: window.__compilerCacheEvents.slice(eventOffset),
  }), corruption.eventOffset);
  if (recovery.status !== "complete" || !recovery.cache?.complete) {
    throw new Error("Corrupt/partial compiler cache recovery failed: " + JSON.stringify(recovery));
  }
  if (!recovery.events.some((event) => event.action === "recovered" && event.url.includes("clang.wasm.gz"))) {
    throw new Error("The service worker did not report and repair the deliberately corrupted compiler chunk.");
  }
  if (!recovery.events.some((event) => event.action === "stored" && event.url.includes("sysroot.tar.gz"))) {
    throw new Error("The service worker did not restore the deliberately missing compiler chunk.");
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

  // Simulate browser storage eviction while offline. The page must detect the
  // missing compiler chunk and disable offline execution instead of claiming
  // the package is complete; reconnecting must repair the chunk and restore
  // offline compilation.
  const evictedChunk = await page.evaluate(async () => {
    const cache = await caches.open(window.__compilerCacheStats.cacheName);
    const keys = await cache.keys();
    const victim = keys.find((request) => request.url.includes("sysroot.tar.gz.chunk-000"));
    if (!victim) throw new Error("No cached resource-archive chunk was available to simulate eviction.");
    await cache.delete(victim);
    return victim.url;
  });
  await page.context().setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForFunction(
    () => navigator.onLine === false &&
      window.__compilerCacheStats?.complete === false &&
      document.querySelector("#offline-smoke")?.disabled === true,
    null,
    { timeout: 30000 },
  );
  const evictedState = await page.evaluate(() => ({
    online: navigator.onLine,
    cache: window.__compilerCacheStats,
    offlineDisabled: document.querySelector("#offline-smoke")?.disabled,
  }));
  if (evictedState.online !== false || evictedState.cache?.complete ||
      !evictedState.offlineDisabled || evictedState.cache?.count !== result.cache.count - 1) {
    throw new Error("An evicted compiler chunk was incorrectly treated as offline-ready: " + JSON.stringify(evictedState));
  }

  await page.context().setOffline(false);
  const restoredResource = await page.evaluate(async () => {
    const response = await fetch("/codeforces-red/wasm-prototype/runtime/gen/sysroot.tar.gz");
    const bytes = await response.arrayBuffer();
    return {
      status: response.status,
      bytes: bytes.byteLength,
      expectedBytes: Number(response.headers.get("Content-Length")),
    };
  });
  await page.waitForFunction(
    () => window.__compilerCacheStats?.complete === true &&
      !document.querySelector("#offline-smoke")?.disabled,
    null,
    { timeout: 30000 },
  );
  const restoredState = await page.evaluate(() => ({
    cache: window.__compilerCacheStats,
    events: window.__compilerCacheEvents,
  }));
  if (restoredResource.status !== 200 || restoredResource.bytes !== restoredResource.expectedBytes ||
      !restoredState.cache?.complete ||
      !restoredState.events.some((event) => event.action === "stored" && event.url.includes("sysroot.tar.gz"))) {
    throw new Error("The service worker did not restore the evicted compiler chunk after reconnection: " +
      JSON.stringify({ evictedChunk, restoredResource, restoredState }));
  }

  await page.context().setOffline(true);
  await page.getByRole("button", { name: "Run offline smoke test" }).click();
  await page.waitForFunction(
    () => ["complete", "failed"].includes(document.querySelector("#offline-summary")?.dataset.status),
    null,
    { timeout: 150000 },
  );
  const evictionOfflineResult = await page.evaluate(() => ({
    summary: document.querySelector("#offline-summary")?.textContent,
    status: document.querySelector("#offline-summary")?.dataset.status,
    online: navigator.onLine,
    cache: window.__compilerCacheStats,
  }));
  await page.context().setOffline(false);
  if (evictionOfflineResult.status !== "complete" || evictionOfflineResult.online !== false) {
    throw new Error("Offline compile did not recover after storage eviction and online re-download: " +
      JSON.stringify(evictionOfflineResult));
  }
  console.log("PASS — evicted compiler chunks disable offline mode and recover before offline execution resumes");

  await page.getByRole("button", { name: /Clear cached compiler/ }).click();
  await page.waitForFunction(() => window.__compilerCacheStats?.count === 0, null, { timeout: 10000 });
  if (!await page.locator("#offline-smoke").isDisabled()) throw new Error("Clearing the compiler cache did not disable offline smoke.");
  const cleanupMessage = await page.locator("#offline-summary").textContent();
  if (!String(cleanupMessage).toLowerCase().includes("downloaded codeforces problems and drafts are unaffected")) {
    throw new Error("Compiler-cache cleanup did not explain that learner problem packages and drafts remain untouched.");
  }
  const shellCachePreserved = await page.evaluate(() => caches.has("limitless-codeforces-wasm-prototype-shell-simfeo-v1"));
  if (!shellCachePreserved) throw new Error("Clearing the compiler cache also removed the prototype shell cache.");

  // Force a real CacheStorage quota failure in a separate browser profile. The
  // service worker must still return verified bytes for online use, report the
  // persistence failure, and keep offline mode disabled.
  const quotaContext = await browser.newContext({ viewport: { width: 1365, height: 900 } });
  try {
    const quotaPage = await quotaContext.newPage();
    const quotaResponse = await quotaPage.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
    if (!quotaResponse?.ok()) throw new Error("Quota-test prototype route failed to load.");
    await quotaPage.waitForFunction(() => !document.querySelector("#run")?.disabled, null, { timeout: 30000 });
    const quotaSession = await quotaContext.newCDPSession(quotaPage);
    const origin = new URL(base).origin;
    const quotaBytes = 2 * 1024 * 1024;
    await quotaSession.send("Storage.overrideQuotaForOrigin", { origin, quotaSize: quotaBytes });
    const quotaInfo = await quotaSession.send("Storage.getUsageAndQuota", { origin });
    if (quotaInfo.quota > quotaBytes) {
      throw new Error("Chromium did not apply the requested storage quota override: " + JSON.stringify(quotaInfo));
    }
    const coreAsset = runtimeManifest.assets.find((asset) => asset.path === "gen/clang.wasm.gz");
    if (!coreAsset || coreAsset.size <= quotaBytes) {
      throw new Error("The pinned compiler core asset is not large enough to exercise the quota boundary.");
    }
    const quotaFetch = await quotaPage.evaluate(async (assetPath) => {
      const response = await fetch("/codeforces-red/wasm-prototype/runtime/" + assetPath);
      const bytes = await response.arrayBuffer();
      return {
        status: response.status,
        bytes: bytes.byteLength,
        expectedBytes: Number(response.headers.get("Content-Length")),
      };
    }, coreAsset.path);
    if (quotaFetch.status !== 200 || quotaFetch.bytes !== coreAsset.size || quotaFetch.expectedBytes !== coreAsset.size) {
      throw new Error("Verified compiler bytes were not served under quota pressure: " + JSON.stringify(quotaFetch));
    }
    await quotaPage.waitForFunction(
      () => window.__compilerCacheEvents?.some((event) => event.action === "storage-failed"),
      null,
      { timeout: 30000 },
    );
    await quotaPage.waitForFunction(() => window.__compilerCacheStats?.complete === false, null, { timeout: 10000 });
    const quotaState = await quotaPage.evaluate(() => ({
      cache: window.__compilerCacheStats,
      offlineDisabled: document.querySelector("#offline-smoke")?.disabled,
      storageFailure: window.__compilerCacheEvents.find((event) => event.action === "storage-failed"),
    }));
    if (quotaState.cache?.complete || !quotaState.offlineDisabled || !quotaState.storageFailure) {
      throw new Error("Quota failure falsely enabled offline mode or was not reported: " + JSON.stringify(quotaState));
    }
    console.log("PASS — quota rejection preserves verified online asset delivery and keeps offline mode disabled");
  } finally {
    await quotaContext.close();
  }

  if (pageErrors.length) throw new Error("Browser page errors: " + pageErrors.join("; "));
  const runtimeFailures = failedRequests.filter((item) =>
    item.url.includes("/codeforces-red/wasm-prototype/runtime/")
  );
  if (runtimeFailures.length) throw new Error("Limitless-hosted compiler asset requests failed: " + JSON.stringify(runtimeFailures));
  if (externalRequests.length) throw new Error("The local compiler made external network requests: " + JSON.stringify(externalRequests));
  const memorySamples = await page.evaluate(() => window.__compilerMemorySamples || []);
  const memoryPeaks = memorySamples.reduce((peak, sample) => ({
    compilerBytes: Math.max(peak.compilerBytes, sample.compilerPeakBytes || 0),
    guestBytes: Math.max(peak.guestBytes, sample.guestPeakBytes || 0),
  }), { compilerBytes: 0, guestBytes: 0 });
  if (!memorySamples.length || memoryPeaks.compilerBytes <= 0 || memoryPeaks.guestBytes <= 0) {
    throw new Error("Compiler/guest WASM memory telemetry was not captured.");
  }
  if (memoryPeaks.compilerBytes > 1024 * 1024 * 1024) {
    throw new Error("Compiler/linker linear memory exceeded the 1 GiB hard ceiling: " + memoryPeaks.compilerBytes);
  }
  if (memoryPeaks.guestBytes > 256 * 1024 * 1024) {
    throw new Error("Guest linear memory exceeded the 256 MiB hard ceiling: " + memoryPeaks.guestBytes);
  }
  console.log(result.summary);
  console.log(result.output);
  console.log("WASM linear-memory benchmark:", JSON.stringify({
    runs: memorySamples.length,
    peakCompilerLinearMemoryBytes: memoryPeaks.compilerBytes,
    peakGuestLinearMemoryBytes: memoryPeaks.guestBytes,
    samples: memorySamples,
  }));
  console.log("Compiler cache:", JSON.stringify(result.cache));
  console.log(offlineResult.summary);
} finally {
  await browser.close();
}
