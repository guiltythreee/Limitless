#!/usr/bin/env node
// Locks in the rules of the shared draft store.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-course-drafts.mjs
import assert from "node:assert/strict";

const store = new Map();
let failRead = false;
let failWrite = false;
const storageEvents = [];
globalThis.CustomEvent = class CustomEvent {
  constructor(type, options = {}) { this.type = type; this.detail = options.detail; }
};
globalThis.window = {
  dispatchEvent(event) { storageEvents.push(event); return true; },
  localStorage: {
    getItem(k) { if (failRead) throw new Error("storage read blocked"); return store.has(k) ? store.get(k) : null; },
    setItem(k, v) { if (failWrite) throw new Error("quota exceeded"); store.set(k, String(v)); },
    removeItem(k) { if (failWrite) throw new Error("quota exceeded"); store.delete(k); },
  },
};
const { getStorageHealthIssues } = await import("../../shared/storage/health.ts");
const { createDraftStore, MAX_DRAFTS, MAX_DRAFT_AGE_MS, MIN_RESUMABLE_MS } = await import("../app/platform/course-drafts.ts");

const d = createDraftStore("mm-test-drafts-v1");
const NOW = 1_800_000_000_000;

// 1. an answer is kept and comes back intact
d.save("q1", { answer: "B", ms: 12_345 }, NOW);
assert.deepEqual(d.get("q1"), { answer: "B", ms: 12_345, ts: NOW });

// 2. structured answers survive (MT203-style objects, arrays)
d.save("q2", { answer: { optionIds: ["A", "C"] }, ms: 500 }, NOW);
assert.deepEqual(d.get("q2").answer, { optionIds: ["A", "C"] });

// 3. nothing worth resuming is not kept: no answer and under the minimum time
d.save("q3", { answer: "", ms: MIN_RESUMABLE_MS - 1 }, NOW);
assert.equal(d.get("q3"), undefined);
d.save("q3", { answer: [], ms: 0 }, NOW);
assert.equal(d.get("q3"), undefined);

// 4. a running clock alone IS worth resuming
d.save("q4", { answer: "", ms: MIN_RESUMABLE_MS }, NOW);
assert.equal(d.get("q4").ms, MIN_RESUMABLE_MS);

// 5. clearing an answer with little time left removes an existing draft
d.save("q1", { answer: "", ms: 100 }, NOW + 1);
assert.equal(d.get("q1"), undefined, "emptied draft is removed, not left stale");

// 6. clear(key) removes only that key
d.clear("q4");
assert.equal(d.get("q4"), undefined);
assert.ok(d.get("q2"));

// 7. expiry: drafts older than 30 days are dropped on read
store.set("mm-test-drafts-v1", JSON.stringify({ old: { answer: "A", ms: 9000, ts: Date.now() - MAX_DRAFT_AGE_MS - 1000 }, fresh: { answer: "A", ms: 9000, ts: Date.now() } }));
assert.equal(d.get("old"), undefined);
assert.ok(d.get("fresh"));

// 8. cap: only the newest MAX_DRAFTS survive
d.clearAll();
for (let i = 0; i < MAX_DRAFTS + 25; i++) d.save(`k${i}`, { answer: "A", ms: 5000 }, Date.now() + i);
assert.equal(d.count(), MAX_DRAFTS);
assert.ok(d.get(`k${MAX_DRAFTS + 24}`), "newest kept");
assert.equal(d.get("k0"), undefined, "oldest dropped");

// 9. malformed storage never throws
for (const bad of ["{not json", "[1,2]", "null", "42", JSON.stringify({ q: "string" }), JSON.stringify({ q: { ms: "x", ts: 1 } })]) {
  store.set("mm-test-drafts-v1", bad);
  assert.equal(d.get("q"), undefined);
  assert.equal(d.count(), 0);
}

// 10. failed reads preserve user-authored drafts; failed writes can be retried
{
  const corrupt = "{broken-draft-root";
  store.set("mm-test-drafts-v1", corrupt);
  d.get("q");
  d.save("must-not-overwrite", { answer: "A", ms: 9000 });
  assert.equal(store.get("mm-test-drafts-v1"), corrupt, "failed draft reads must block fallback writes");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === "mm-test-drafts-v1" && issue.operation === "read"));
  store.set("mm-test-drafts-v1", "{}");
  d.get("q");
  failWrite = true;
  d.save("retry-me", { answer: "B", ms: 9000 });
  const issue = getStorageHealthIssues().find((item) => item.key === "mm-test-drafts-v1" && item.operation === "write");
  assert.ok(issue, "draft quota errors must be visible");
  failWrite = false;
  assert.equal(issue.retry(), true, "failed draft writes must be retryable");
  assert.equal(d.get("retry-me")?.answer, "B");
}

// 11. clearAll removes only this course's drafts
store.set("mm-other-drafts-v1", "keep");
store.set("mm-test-v1", "progress");
d.save("x", { answer: "A", ms: 9000 });
d.clearAll();
assert.equal(d.count(), 0);
assert.equal(store.get("mm-other-drafts-v1"), "keep");
assert.equal(store.get("mm-test-v1"), "progress", "progress is never touched");

// 12. two courses never share drafts
const a = createDraftStore("mm-a-drafts-v1"), b = createDraftStore("mm-b-drafts-v1");
a.save("q1", { answer: "A", ms: 9000 });
assert.equal(b.get("q1"), undefined);

// 13. Each course's "Reset progress" clears ITS drafts, and only its own.
const { mt201Drafts, mt202Drafts, mt203Drafts } = await import("../app/lib/course-drafts.ts");
const reset201 = (await import("../app/mt201/progress.ts")).resetProgress;
const reset202 = (await import("../app/lib/progress.ts")).resetProgress;
const reset203 = (await import("../app/lib/mt203-progress.ts")).resetProgress;
const mt201ProgressApi = await import("../app/mt201/progress.ts");
const mt202ProgressApi = await import("../app/lib/progress.ts");
const mt203ProgressApi = await import("../app/lib/mt203-progress.ts");

for (const [key, api] of [
  ["mm-mt201-v1", mt201ProgressApi],
  ["mm-mt202-v1", mt202ProgressApi],
  ["mm-mt203-v1", mt203ProgressApi],
]) {
  const corrupt = "{broken-" + key;
  store.set(key, corrupt);
  const loaded = api.loadProgress();
  api.saveProgress(loaded);
  assert.equal(store.get(key), corrupt, key + " must not be overwritten after a failed read");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === key && issue.operation === "read"));
  store.set(key, "{}");
  api.loadProgress();
}

mt201Drafts.save("preserve-on-read-error", { answer: "C", ms: 9000 });
const corruptMt201 = "{broken-mt201-progress";
store.set("mm-mt201-v1", corruptMt201);
reset201();
assert.equal(store.get("mm-mt201-v1"), corruptMt201);
assert.ok(mt201Drafts.get("preserve-on-read-error"), "reset must not erase drafts when the owning progress record cannot be read");
store.set("mm-mt201-v1", "{}");
mt201ProgressApi.loadProgress();
mt201Drafts.clearAll();
for (const [drafts, reset, others] of [
  [mt201Drafts, reset201, [mt202Drafts, mt203Drafts]],
  [mt202Drafts, reset202, [mt201Drafts, mt203Drafts]],
  [mt203Drafts, reset203, [mt201Drafts, mt202Drafts]],
]) {
  for (const x of [mt201Drafts, mt202Drafts, mt203Drafts]) x.save("q1", { answer: "A", ms: 9000 });
  reset();
  assert.equal(drafts.count(), 0, `${drafts.storageKey} cleared by its own reset`);
  for (const o of others) assert.equal(o.count(), 1, `${o.storageKey} untouched by another course's reset`);
}


{
  store.set("mm-test-drafts-v1", "");
  assert.equal(d.get("q"), undefined);
  d.save("must-not-overwrite-empty", { answer: "A", ms: 9000 });
  assert.equal(store.get("mm-test-drafts-v1"), "", "an existing empty draft record must not be treated as absent or overwritten");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === "mm-test-drafts-v1" && issue.operation === "read"),
    "empty draft records must raise a read warning");
  store.set("mm-test-drafts-v1", "{}");
  d.get("q");
}

for (const [key, api] of [
  ["mm-mt201-v1", mt201ProgressApi],
  ["mm-mt202-v1", mt202ProgressApi],
  ["mm-mt203-v1", mt203ProgressApi],
]) {
  store.set(key, "");
  const loaded = api.loadProgress();
  api.saveProgress(loaded);
  assert.equal(store.get(key), "", key + " empty records must not be treated as missing or overwritten");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === key && issue.operation === "read"));
  store.set(key, "{}");
  api.loadProgress();
}

console.log("course-drafts: all checks passed");
