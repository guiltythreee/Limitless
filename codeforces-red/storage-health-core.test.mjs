import assert from "node:assert/strict";
import { assertSnapshotUnchanged } from "../shared/browser-acceptance/contracts.mjs";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./storage-health-core.js", import.meta.url), "utf8");
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const contestHtml = readFileSync(new URL("./virtual-contests.html", import.meta.url), "utf8");
const roadmap = readFileSync(new URL("./codeforces-red.js", import.meta.url), "utf8");
const learning = readFileSync(new URL("./cp-learning-centre.js", import.meta.url), "utf8");
const contests = readFileSync(new URL("./codeforces-contests.js", import.meta.url), "utf8");

const values = new Map();
const events = [];
let failRead = false;
let failWrite = false;
let reloads = 0;
globalThis.CustomEvent = class CustomEvent {
  constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
};
const window = {
  localStorage: {
    getItem(key) { if (failRead) throw new Error("storage blocked"); return values.has(key) ? values.get(key) : null; },
    setItem(key, value) { if (failWrite) throw new Error("quota exceeded"); values.set(key, String(value)); },
  },
  location: { reload() { reloads += 1; } },
  dispatchEvent(event) { events.push(event); return true; },
};
vm.runInNewContext(source, { window, CustomEvent: globalThis.CustomEvent });
const api = window.LimitlessStorageHealth;
assert.ok(api && typeof api.createJsonStore === "function", "the CP storage-health core must expose its JSON store adapter");

const store = api.createJsonStore({
  owner: "CP test",
  key: "cp-test-progress",
  fallback: () => ({ checks: {} }),
  normalize: (value) => ({ ...value, checks: value.checks && typeof value.checks === "object" ? value.checks : {} }),
});

const corrupt = "{broken-json";
values.set("cp-test-progress", corrupt);
assert.deepEqual(JSON.parse(JSON.stringify(store.load())), { checks: {} });
assert.equal(store.save({ checks: { item: true } }), false);
assert.equal(values.get("cp-test-progress"), corrupt, "failed reads must block fallback writes");
const readIssue = events.at(-1).detail.find((issue) => issue.key === "cp-test-progress" && issue.operation === "read");
assert.ok(readIssue, "read failures must be published to the banner");
assert.equal(readIssue.retry(), false, "retry must remain blocked while the saved record is corrupt");

values.set("cp-test-progress", "{}");
assert.equal(readIssue.retry(), true, "a repaired record can be re-read and the page reloaded");
assert.equal(reloads, 1);

const durableBeforeQuotaFailure = JSON.parse(values.get("cp-test-progress"));
failWrite = true;
assert.equal(store.save({ checks: { item: true } }), false);
const writeIssue = events.at(-1).detail.find((issue) => issue.key === "cp-test-progress" && issue.operation === "write");
assert.ok(writeIssue, "quota errors must be published");
assert.equal(values.get("cp-test-progress"), "{}", "failed writes leave the last durable record intact");
assertSnapshotUnchanged(durableBeforeQuotaFailure, JSON.parse(values.get("cp-test-progress")), "Codeforces progress after quota rejection");
failWrite = false;
assert.equal(writeIssue.retry(), true, "the latest failed write can be retried");
assert.deepEqual(JSON.parse(values.get("cp-test-progress")), { checks: { item: true } });

const nestedCorrupt = JSON.stringify({ checks: "not-an-object" });
values.set("cp-test-progress", nestedCorrupt);
const strictStore = api.createJsonStore({
  owner: "CP strict test",
  key: "cp-test-progress",
  fallback: () => ({ checks: {} }),
  normalize: (value) => {
    if (value.checks != null && (typeof value.checks !== "object" || Array.isArray(value.checks))) throw new Error("invalid checks");
    return { checks: value.checks || {} };
  },
});
assert.deepEqual(JSON.parse(JSON.stringify(strictStore.load())), { checks: {} });
assert.equal(strictStore.save({ checks: { replaced: true } }), false);
assert.equal(values.get("cp-test-progress"), nestedCorrupt, "invalid nested state must also be protected from fallback overwrite");

assert.ok(html.indexOf("storage-health-core.js") < html.indexOf("./codeforces-red.js"), "storage core must load before Road to Red");
assert.ok(html.indexOf("storage-health-ui.js") < html.indexOf("./cp-learning-centre.js"), "storage UI must load before Learning Centre");
assert.ok(contestHtml.indexOf("storage-health-core.js") >= 0 && contestHtml.indexOf("storage-health-core.js") < contestHtml.indexOf("./codeforces-contests.js"), "storage core must load before Virtual Contests");
assert.match(contests, /contestStore\.load\(\)/, "Virtual Contests must read through the shared storage-health adapter");
assert.match(contests, /contestStore\.save\(state\.saved\)/, "Virtual Contests must report failed writes through the shared adapter");
assert.match(contests, /contestStore\.isReadBlocked\(\)/, "Virtual Contests must pause actions when the saved record cannot be read");
assert.doesNotMatch(contests, /localStorage\.(?:getItem|setItem)\(STORAGE/, "Virtual Contests must not silently fall back to raw localStorage access");
assert.match(roadmap, /roadmapStore\.load\(\)/);
assert.match(roadmap, /roadmapStore\.save\(roadmapState\)/);
assert.match(learning, /checklistStore\.load\(\)/);
assert.match(learning, /checklistStore\.save\(state\)/);

console.log("Codeforces local-storage recovery: all assertions passed.");
