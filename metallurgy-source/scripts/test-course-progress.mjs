#!/usr/bin/env node
// Locks in the shared course-progress engine's rules (the same rules MT201/MT202 follow).
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-course-progress.mjs
import assert from "node:assert/strict";

// Minimal localStorage double that records every write.
const store = new Map();
let writes = 0;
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
    setItem(k, v) { writes++; if (failWrite) throw new Error("quota exceeded"); store.set(k, String(v)); },
    removeItem(k) { store.delete(k); },
  },
};

const { getStorageHealthIssues } = await import("../../shared/storage/health.ts");
const { createCourseProgress } = await import("../app/platform/course-progress.ts");
const { mt200Progress, mt200TopicOf, mt200QuestionKey, mt200ExamRecord } = await import("../app/lib/mt200-progress.ts");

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
store.set("mm-mt200-v1", "{}");
mt200Progress.load(); // explicit successful read clears the safety block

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

// 12. exams: ONE write carries answers + activities + exam record + best; blanks leave no activity
{
  mt200Progress.reset();
  writes = 0;
  let q = mt200Progress.load();
  const E1 = { ts: 1_800_000_000_000, scope: "I", total: 8, score: 5.5, answered: 3, ms: 600_000 };
  q = mt200Progress.recordExam(q, {
    answers: [
      { q: "I:A1", picked: "correct", correct: true },
      { q: "I:A2", picked: "partial", correct: false },
      { q: "ZZ:9", picked: "correct", correct: true }, // not owned: kept as state, never logged
    ],
    exam: E1,
  });
  assert.equal(writes, 1, "an exam persists exactly once");
  const stored = JSON.parse(store.get("mm-mt200-v1"));
  assert.equal(stored.exams.length, 1);
  assert.deepEqual(stored.examBest, { score: 5.5, total: 8, at: E1.ts });
  assert.equal(stored.activities.length, 2, "only owned, worked questions are logged");
  assert.ok(stored.activities.every((a) => a.mode === "exam" && a.ts === E1.ts));
  assert.equal(q.answered["I:A1"].correct, true);

  // a worse exam keeps the earlier best; an equal-or-better one replaces it
  q = mt200Progress.recordExam(q, { answers: [], exam: { ...E1, ts: E1.ts + 1, score: 2, answered: 0 } });
  assert.equal(mt200Progress.load().examBest.score, 5.5, "a worse exam never replaces the best");
  assert.equal(mt200Progress.load().exams.length, 2);
  q = mt200Progress.recordExam(q, { answers: [], exam: { ...E1, ts: E1.ts + 2, score: 6, answered: 0 } });
  assert.equal(mt200Progress.load().examBest.score, 6, "a better exam becomes the best");

  // a fully blank exam still records the attempt and writes nothing to history
  const before = mt200Progress.activityLog.load().length;
  q = mt200Progress.recordExam(q, { answers: [], exam: { ...E1, ts: E1.ts + 3, score: 0, answered: 0 } });
  assert.equal(mt200Progress.activityLog.load().length, before);

  // the exam log is capped
  for (let i = 0; i < 60; i++) q = mt200Progress.recordExam(q, { answers: [], exam: { ...E1, ts: E1.ts + 10 + i, score: 1, answered: 0 } });
  assert.equal(mt200Progress.load().exams.length, 50);
}

// 13. exam result -> progress: only marked questions, partly right is NOT correct
{
  mt200Progress.reset();
  const rec = mt200ExamRecord({
    ts: 1_800_000_100_000, scope: "II", total: 4, score: 1.5, answered: 2, ms: 1000,
    items: [
      { key: "II:A1", grade: "correct" },
      { key: "II:A2", grade: "partial" },
      { key: "II:B1", grade: null },
      { key: "II:B2", grade: "incorrect" },
    ],
  });
  assert.deepEqual(rec.answers.map((a) => [a.q, a.correct]), [["II:A1", true], ["II:A2", false], ["II:B2", false]]);
  assert.equal(rec.exam.total, 4, "blank questions still count in the total");
  const after = mt200Progress.recordExam(mt200Progress.load(), rec);
  assert.equal(after.answered["II:B1"], undefined, "an unmarked question leaves no answer");
  const mistakes = mt200Progress.activityLog.load().filter((a) => !a.correct).map((a) => a.q).sort();
  assert.deepEqual(mistakes, ["II:A2", "II:B2"], "partly right shows up as a mistake to revise");
}

{
  const key = "mm-x1-v1";
  const corrupt = "{broken-course-progress";
  store.set(key, corrupt);
  const loaded = other.load();
  assert.deepEqual(loaded.answered, {});
  other.save({ ...loaded, answered: { "t-1": { choice: "A", correct: true, at: 1 } } });
  assert.equal(store.get(key), corrupt, "failed reads must prevent empty defaults from replacing the saved course record");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === key && issue.operation === "read"));
}

{
  const key = "mm-x1-v1";
  store.set(key, JSON.stringify({ answered: {}, bookmarks: [], goal: 10, goalByDay: {} }));
  other.load(); // a successful read clears the prior read block
  failWrite = true;
  other.save({ ...other.load(), goal: 31 });
  const issue = getStorageHealthIssues().find((item) => item.key === key && item.operation === "write");
  assert.ok(issue, "quota errors must be surfaced to the storage-health UI");
  assert.equal(JSON.parse(store.get(key)).goal, 10, "the last durable value must remain intact after a failed write");
  failWrite = false;
  assert.equal(issue.retry(), true, "the newest in-memory course state must be retryable");
  assert.equal(JSON.parse(store.get(key)).goal, 31);
  assert.ok(!getStorageHealthIssues().some((item) => item.key === key && item.operation === "write"));
}


{
  const key = "mm-x1-v1";
  store.set(key, "");
  const loaded = other.load();
  other.save({ ...loaded, answered: { "t-1": { choice: "A", correct: true, at: 1 } } });
  assert.equal(store.get(key), "", "an existing empty course-progress record must not be treated as absent or overwritten");
  assert.ok(getStorageHealthIssues().some((issue) => issue.key === key && issue.operation === "read"),
    "empty course-progress records must raise a read warning");
  store.set(key, "{}");
  other.load();
}

console.log("course-progress: all checks passed");
