import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(new URL("../../..", import.meta.url).pathname);
const manifest = JSON.parse(await readFile(resolve(root, "tools/lectern/offline-manifest.json"), "utf8"));
const worker = await readFile(resolve(root, "tools/lectern/offline-sw.js"), "utf8");
const client = await readFile(resolve(root, "tools/lectern/offline.js"), "utf8");
const html = await readFile(resolve(root, "tools/lectern/index.html"), "utf8");
assert.equal(manifest.schemaVersion, 1);
assert.ok(Array.isArray(manifest.assets) && manifest.assets.length >= 35);
assert.equal(new Set(manifest.assets).size, manifest.assets.length, "manifest paths must be unique");
for (const asset of manifest.assets) {
  assert.ok(asset.startsWith("/"), "manifest entries must be absolute same-origin paths: " + asset);
  assert.ok(!/\\.(?:pdf|epub|md|csv)$/i.test(asset), "academic/user document content must not be cached: " + asset);
  assert.ok(!/(?:^|\\/)(?:api|supabase|auth|uploads|private|user-data)(?:\\/|$)/i.test(asset), "private/API data must not be cached: " + asset);
  await stat(resolve(root, asset.slice(1)));
}
const included = new Set(manifest.assets);
for (const source of ["tools/lectern/tracker.js", "tools/lectern/viewer.js", "tools/lectern/overlay.js", "shared/pdf/chapter-splitter.mjs"]) {
  assert.ok(included.has("/" + source), "runtime entry missing from app manifest: " + source);
}
assert.ok(included.has("/tools/lectern/vendor/pdf.worker.min.mjs"), "local PDF.js worker must be cached");
assert.ok(included.has("/tools/lectern/vendor/pdf-lib.min.js"), "local PDF splitting/export library must be cached");
assert.match(html, /lectern-offline-status/);
assert.match(html, /offline\\.js/);
assert.match(worker, /await self\\.skipWaiting\\(\\)/);
assert.match(worker, /await caches\\.delete\\(CACHE_NAME\\)/, "failed app installation must remove its incomplete cache");
assert.match(worker, /request\\.mode === "navigate"/);
assert.match(client, /Lectern app ready offline/);
console.log("lectern-offline-shell: manifest closure, content boundary and worker rollback contracts passed");
