import test from "node:test";
import assert from "node:assert/strict";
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
