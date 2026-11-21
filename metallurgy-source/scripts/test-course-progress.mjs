#!/usr/bin/env node
// Locks in the shared course-progress engine's rules (the same rules MT201/MT202 follow).
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-course-progress.mjs
import assert from "node:assert/strict";

// Minimal localStorage double that records every write.
const store = new Map();
let writes = 0;
globalThis.window = {
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { writes++; store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
  },
};

const { createCourseProgress } = await import("../app/platform/course-progress.ts");
const { mt200Progress, mt200TopicOf, mt200QuestionKey } = await import("../app/lib/mt200-progress.ts");

// 1. load never writes
let p = mt200Progress.load();
assert.equal(writes, 0, "load must not write");
assert.deepEqual(p.answered, {});
assert.equal(p.goal, 10);

// 2. topic mapping: only ids the course owns
assert.equal(mt200TopicOf("I:A1"), "paper-i");
assert.equal(mt200TopicOf("IV:B12"), "paper-iv");
assert.equal(mt200TopicOf("V:A1"), undefined);
assert.equal(mt200TopicOf("A1"), undefined);
assert.equal(mt200TopicOf("I:"), undefined);

// 3. record: one activity per submission, answered updated, ONE write
const key = mt200QuestionKey("I", "A1");
p = mt200Progress.record(p, { q: key, picked: "partial", correct: false });
assert.equal(writes, 1, "a submission persists exactly once");
assert.equal(p.answered[key].correct, false);
const log = mt200Progress.activityLog.load();
assert.equal(log.length, 1);
assert.equal(log[0].q, key);
assert.equal(log[0].topicId, "paper-i");
assert.equal(log[0].picked, "partial");
assert.equal(log[0].correct, false, "partial counts as not fully correct, so it appears under mistakes");
assert.equal(log[0].courseId, "mt200");
assert.equal(log[0].source, "recorded");

// 4. a re-submission adds another activity (history), current state is the latest
p = mt200Progress.record(p, { q: key, picked: "correct", correct: true });
assert.equal(mt200Progress.activityLog.load().length, 2);
assert.equal(p.answered[key].correct, true);

// 5. an id the course does not own is kept as state but never logged
const before = mt200Progress.activityLog.load().length;
p = mt200Progress.record(p, { q: "ZZ:1", picked: "correct", correct: true });
assert.equal(mt200Progress.activityLog.load().length, before, "unowned ids are not logged");

// 6. bookmarks toggle on and off, and persist
p = mt200Progress.toggleBookmark(p, key);
assert.deepEqual(mt200Progress.load().bookmarks, [key]);
p = mt200Progress.toggleBookmark(p, key);
assert.deepEqual(mt200Progress.load().bookmarks, []);

// 7. daily goal is clamped and snapshotted for today
p = mt200Progress.setDailyGoal(p, 99999);
assert.equal(mt200Progress.load().goal, 200);
p = mt200Progress.setDailyGoal(p, 15);
assert.equal(mt200Progress.load().goal, 15);
assert.ok(Object.keys(mt200Progress.load().goalByDay).length >= 1);

// 8. unknown fields survive a load -> save round trip
store.set("mm-mt200-v1", JSON.stringify({ ...mt200Progress.load(), futureField: { keep: "me" } }));
mt200Progress.save(mt200Progress.load());
assert.deepEqual(JSON.parse(store.get("mm-mt200-v1")).futureField, { keep: "me" });

// 9. malformed storage falls back to defaults and never throws
store.set("mm-mt200-v1", "{not json");
assert.deepEqual(mt200Progress.load().answered, {});
store.set("mm-mt200-v1", "[1,2]");
assert.deepEqual(mt200Progress.load().answered, {});

// 10. reset removes only its own key
store.set("mm-mt201-v1", "keep");
store.set("mm-mt200-practice-v1", "{\"I:A1\":\"my draft\"}");
mt200Progress.reset();
assert.equal(store.has("mm-mt200-v1"), false);
assert.equal(store.get("mm-mt201-v1"), "keep");
assert.equal(store.get("mm-mt200-practice-v1"), "{\"I:A1\":\"my draft\"}", "written drafts are never touched by progress reset");

// 11. two courses on the engine never tangle
const other = createCourseProgress({ courseId: "x1", storageKey: "mm-x1-v1", topicOf: (q) => (q.startsWith("t") ? "t1" : undefined) });
other.record(other.load(), { q: "t-1", picked: "a", correct: true });
assert.equal(mt200Progress.load().answered["t-1"], undefined);
assert.equal(other.activityLog.load().length, 1);

console.log("course-progress: all checks passed");
