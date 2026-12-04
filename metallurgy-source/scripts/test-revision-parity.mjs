#!/usr/bin/env node
// The shared revision / weak-area / mastery rules must agree EXACTLY with MT203's own
// implementation (the reference), on randomised histories.
// Run: node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --import ./scripts/ts-resolve-hook.mjs scripts/test-revision-parity.mjs
import assert from "node:assert/strict";

globalThis.window = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} } };

const ref = await import("../app/lib/mt203-progress.ts");
const shared = await import("../app/platform/learning/revision.ts");

// Small seeded PRNG so a failure is reproducible.
let seed = 20261121;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (n) => Math.floor(rnd() * n);

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 10, 21, 12, 0, 0);
const TOPICS = ["t1", "t2", "t3", "t4", "t5"];

let scenarios = 0;
for (let run = 0; run < 300; run++) {
  const nIds = 5 + pick(40);
  const ids = Array.from({ length: nIds }, (_, i) => `q${i}`);
  const topicOfMap = Object.fromEntries(ids.map((id, i) => [id, TOPICS[i % TOPICS.length]]));
  const nAttempts = pick(120);
  let ts = NOW - 90 * DAY;
  const attempts = [];
  // a per-question skill so streaks and weak topics actually occur
  const skill = Object.fromEntries(ids.map((id) => [id, rnd()]));
  for (let i = 0; i < nAttempts; i++) {
    ts += pick(3 * DAY);
    const q = ids[pick(nIds)];
    attempts.push({ q, picked: "a", correct: rnd() < skill[q], mode: "practice", ms: 0, ts: Math.min(ts, NOW) });
  }
  const progress = { attempts }; // the reference only reads `.attempts`
  const topicOf = (q) => topicOfMap[q];

  // 1. per-question stats
  const a = ref.questionStats(progress, ids);
  const b = shared.questionStats(attempts, ids);
  for (const id of ids) {
    assert.equal(b[id].attempts, a[id].attempts, `attempts ${id}`);
    assert.equal(b[id].run, a[id].correct, `run ${id}`);
    assert.equal(b[id].totalCorrect, a[id].totalCorrect, `totalCorrect ${id}`);
    assert.equal(b[id].lastTs, a[id].lastTs, `lastTs ${id}`);
    assert.equal(b[id].seen, a[id].seen, `seen ${id}`);
    assert.equal(b[id].mastered, a[id].mastered, `mastered ${id}`);
    // 2. due date
    assert.equal(shared.dueInDays(b[id], NOW), ref.dueInDays(a[id], NOW), `due ${id}`);
  }

  // 3. revision order, several limits
  for (const limit of [1, 5, 20, 1000]) {
    assert.deepEqual(shared.selectRevision(attempts, ids, limit, NOW), ref.selectRevision(progress, ids, limit, NOW), `revision limit ${limit}`);
  }

  // 4. topic aggregates (both shared entry points)
  const ra = ref.topicAggregate(progress, topicOfMap, ids);
  const sa = shared.topicAggregate(attempts, topicOf, ids);
  assert.deepEqual(Object.keys(sa).sort(), Object.keys(ra).sort());
  for (const t of Object.keys(ra)) assert.deepEqual(sa[t], ra[t], `aggregate ${t}`);

  const totals = {};
  for (const id of ids) totals[topicOfMap[id]] = (totals[topicOfMap[id]] ?? 0) + 1;
  const ca = shared.topicAggregateFromCounts(attempts, topicOf, totals);
  for (const t of Object.keys(ra)) assert.deepEqual(ca[t], ra[t], `from-counts ${t}`);
  scenarios++;
}

// focusTopics: weak topics worst-first, else the three lowest-accuracy tried topics.
const agg = (o) => ({ done: 0, total: 10, right: 0, pct: 0, acc: 0, mastered: 0, weak: false, untried: true, ...o });
assert.deepEqual(
  shared.focusTopics({ a: agg({ done: 5, acc: 0.2, pct: 50, weak: true }), b: agg({ done: 5, acc: 0.1, pct: 50, weak: true }), c: agg({ done: 5, acc: 0.9, pct: 50 }) }),
  ["b", "a"],
);
assert.deepEqual(
  shared.focusTopics({ a: agg({ done: 2, acc: 0.9 }), b: agg({ done: 2, acc: 0.5 }), c: agg({ done: 2, acc: 0.7 }), d: agg({ done: 2, acc: 0.8 }), e: agg({ done: 0 }) }),
  ["b", "c", "d"],
);
assert.deepEqual(shared.focusTopics({}), []);

// An unseen universe is always eligible but never served by revision.
assert.deepEqual(shared.selectRevision([], ["q1", "q2"], 10, NOW), []);

console.log(`revision parity: ${scenarios} randomised histories match MT203's own rules`);
