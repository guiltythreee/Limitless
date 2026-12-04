#!/usr/bin/env node
// Locks in the rules of the shared draft store.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-course-drafts.mjs
import assert from "node:assert/strict";

const store = new Map();
globalThis.window = {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
  },
};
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

// 10. clearAll removes only this course's drafts
store.set("mm-other-drafts-v1", "keep");
store.set("mm-test-v1", "progress");
d.save("x", { answer: "A", ms: 9000 });
d.clearAll();
assert.equal(d.count(), 0);
assert.equal(store.get("mm-other-drafts-v1"), "keep");
assert.equal(store.get("mm-test-v1"), "progress", "progress is never touched");

// 11. two courses never share drafts
const a = createDraftStore("mm-a-drafts-v1"), b = createDraftStore("mm-b-drafts-v1");
a.save("q1", { answer: "A", ms: 9000 });
assert.equal(b.get("q1"), undefined);

// 12. Each course's "Reset progress" clears ITS drafts, and only its own.
const { mt201Drafts, mt202Drafts, mt203Drafts } = await import("../app/lib/course-drafts.ts");
const reset201 = (await import("../app/mt201/progress.ts")).resetProgress;
const reset202 = (await import("../app/lib/progress.ts")).resetProgress;
const reset203 = (await import("../app/lib/mt203-progress.ts")).resetProgress;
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

console.log("course-drafts: all checks passed");
