import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve, posix } from "node:path";

const root = resolve(fileURLToPath(new URL("../../..", import.meta.url)));
const manifest = JSON.parse(await readFile(resolve(root, "tools/lectern/offline-manifest.json"), "utf8"));
const worker = await readFile(resolve(root, "tools/lectern/offline-sw.js"), "utf8");
const client = await readFile(resolve(root, "tools/lectern/offline.js"), "utf8");
const html = await readFile(resolve(root, "tools/lectern/index.html"), "utf8");
assert.equal(manifest.schemaVersion, 1);
assert.ok(Array.isArray(manifest.assets) && manifest.assets.length >= 45);
assert.equal(new Set(manifest.assets).size, manifest.assets.length, "manifest paths must be unique");
const included = new Set(manifest.assets);
for (const asset of manifest.assets) {
  assert.ok(asset.startsWith("/"), "manifest entries must be absolute same-origin paths: " + asset);
  assert.ok(!/\.(?:pdf|epub|md|csv)$/i.test(asset), "document/content assets must not be cached: " + asset);
  assert.ok(!/(?:^|\/)(?:api|supabase|auth|uploads|private|user-data)(?:\/|$)/i.test(asset), "private/API paths must not be cached: " + asset);
  await stat(resolve(root, asset.slice(1)));
}
for (const source of manifest.assets.filter(path => /\.(?:mjs|js)$/.test(path) && !path.includes("/vendor/"))) {
  const content = await readFile(resolve(root, source.slice(1)), "utf8");
  for (const match of content.matchAll(/(?:from\s*|import\s*\()\s*["']([^"']+)["']/g)) {
    const specifier = match[1];
    if (!specifier.startsWith(".")) continue;
    const target = posix.normalize(posix.join(posix.dirname(source), specifier));
    assert.ok(included.has(target), "local runtime import missing from offline manifest: " + source + " -> " + target);
  }
}
for (const stylesheet of ["/theme.css", "/theme-backgrounds.css", "/site-header.css", "/tools/lectern/lectern.css", "/tools/lectern/vendor/pdf_viewer.css"]) {
  const content = await readFile(resolve(root, stylesheet.slice(1)), "utf8");
  for (const match of content.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g)) {
    const value = match[1].trim();
    if (!value || /^(?:data:|https?:|\/\/|#)/i.test(value)) continue;
    const target = posix.normalize(posix.join(posix.dirname(stylesheet), value));
    assert.ok(included.has(target), "local stylesheet resource missing from offline manifest: " + target);
  }
}
assert.ok(included.has("/site-theme.js"), "shared site theme runtime must remain available offline");
assert.ok(included.has("/tools/lectern/vendor/pdf.worker.min.mjs"));
assert.ok(included.has("/tools/lectern/vendor/pdf-lib.min.js"));
for (const asset of [
  "/tools/lectern/contents-active.mjs",
  "/tools/lectern/vendor/jszip.min.js",
  "/tools/lectern/vendor/epub.min.js",
  "/tools/lectern/epub-reader.mjs",
  "/tools/lectern/epub-viewer.mjs",
  "/shared/epub/epub-reader.mjs",
  "/shared/epub/normalize.mjs"
]) assert.ok(included.has(asset), "EPUB runtime asset missing from offline cache manifest: " + asset);
assert.ok(worker.includes("/shared/epub/"), "offline worker must cache the shared EPUB parser modules");
assert.equal((worker.match(/"\/site-theme\.js"/g) || []).length, 2, "offline worker must allowlist and serve the shared theme runtime");
assert.match(worker, /limitless-lectern-app-v7/, "the expanded runtime asset set must use a new cache version");
assert.match(client, /limitless-lectern-app-v7/, "offline client and worker cache versions must match");
assert.ok(included.has("/shared/visual/foundation.css"), "shared visual foundation must be part of the offline app shell");
assert.equal((worker.match(/"\/shared\/visual\/foundation\.css"/g) || []).length, 2, "offline worker must allowlist and serve the shared visual foundation");
assert.ok(included.has("/tools/lectern/offline.js"));
for (const match of html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
  const value = match[1];
  if (/^https?:/i.test(value)) continue;
  const target = new URL(value, "https://limitless.test/tools/lectern/index.html");
  assert.ok(included.has(target.pathname), "HTML runtime resource missing from offline manifest: " + target.pathname);
}
assert.match(html, /lectern-offline-status/);
assert.match(html, /offline\.js/);
assert.ok(worker.includes("await self.skipWaiting()"));
assert.ok(worker.includes("await caches.delete(CACHE_NAME)"), "failed install must remove its incomplete cache");
assert.match(worker, /const CACHE_NAME = "limitless-lectern-app-v\d+"/, "each app-shell release must use a versioned cache name so a failed install cannot delete the previous release");
assert.match(worker, /keys\.filter\(key => key\.startsWith\(CACHE_PREFIX\) && key !== CACHE_NAME\)/, "old app-shell caches are retired only after the new worker activates");
assert.ok(worker.includes("cache.match(MANIFEST_URL)"), "fetch handling must reload its allowlist after worker restart");
assert.ok(client.includes("Lectern app ready offline"));
console.log("lectern-offline-shell: manifest closure, content boundary and worker rollback contracts passed");
