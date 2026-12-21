import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { filterDownloads, formatBytes } from "../shared/offline/downloads-manager.mjs";

test("formats storage sizes without inventing unavailable values", () => {
  assert.equal(formatBytes(0), "0 B");
  assert.equal(formatBytes(1024), "1.0 KB");
  assert.equal(formatBytes(1048576), "1.00 MB");
  assert.equal(formatBytes(null), "Size unavailable");
  assert.equal(formatBytes(-1), "Size unavailable");
});

test("filters package metadata case-insensitively and preserves all matches", () => {
  const items = [
    { title: "A Problem", section: "Codeforces", kind: "Problem package", capabilities: ["Public samples"] },
    { title: "Math Trainer offline pack", section: "Math Trainer", kind: "Static app pack", capabilities: ["Offline practice"] }
  ];
  assert.deepEqual(filterDownloads(items, "codeforces"), [items[0]]);
  assert.deepEqual(filterDownloads(items, "OFFLINE"), [items[1]]);
  assert.equal(filterDownloads(items, "  "), items);
  assert.deepEqual(filterDownloads(items, "missing"), []);
});

test("central manager federates existing stores without registering a global service worker", () => {
  const adapter = readFileSync(new URL("../shared/offline/downloads-manager.mjs", import.meta.url), "utf8");
  const page = readFileSync(new URL("../downloads/index.html", import.meta.url), "utf8");
  const nav = readFileSync(new URL("../shared/site-nav.mjs", import.meta.url), "utf8");
  const manager = readFileSync(new URL("../downloads/downloads.mjs", import.meta.url), "utf8");
  assert.match(adapter, /limitless-codeforces-offline/);
  assert.match(adapter, /CHECK_OFFLINE_PACK/);
  assert.match(adapter, /getStorageEstimate/);
  assert.match(adapter, /REMOVE_OFFLINE_PACK/);
  assert.match(adapter, /removeCodeforcesPackage/);
  assert.doesNotMatch(adapter, /caches\.delete|navigator\.serviceWorker\.register/);
  assert.match(page, /downloads\.mjs/);
  assert.match(page, /cached for offline reopening/i);
  const worker = readFileSync(new URL("../downloads/downloads-sw.js", import.meta.url), "utf8");
  assert.match(worker, /limitless-downloads-shell-v1/);
  assert.match(worker, /shared\/offline\/downloads-manager\.mjs/);
  assert.match(worker, /limitless-downloads-shell-/);
  assert.doesNotMatch(worker, /caches\.keys\(\)[\s\S]*?filter\(name => !name\.startsWith/);
  assert.match(nav, /key: "downloads", label: "Downloads"/);
});
