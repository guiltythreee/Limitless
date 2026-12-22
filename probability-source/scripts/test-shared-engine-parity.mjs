// Proves Probability's goal/streak/period maths is unchanged now that it runs on the shared engine.
// Old implementation (fixtures/stats-reference.ts) vs new (app/lib/stats.ts -> shared/studies/engine).
import assert from "node:assert/strict";
import { goalInfo, periodStart, startOfDay } from "../app/lib/stats.ts";
import { dayKey } from "../app/lib/store.ts";
import { refGoalInfo, refPeriodStart, refStartOfDay, refDayKey } from "./fixtures/stats-reference.ts";
let seed = 20261203;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const NOWS = [new Date(2026, 0, 15, 9, 30), new Date(2026, 6, 15, 23, 59), new Date(2026, 6, 15, 0, 1), new Date(2026, 4, 20, 12, 0)].map((d) => d.getTime());
const DAY = 86_400_000;
let histories = 0, dstShifts = 0;
for (const now of NOWS) {
  for (const p of ["today", "week", "month", "3m", "all"]) {
    const next = periodStart(p, now), old = refPeriodStart(p, now);
    if (next === old) continue;
    assert.ok(p === "week" || p === "3m", `${p} must match exactly`);
    assert.ok(Math.abs(next - old) <= 3600_000, `${p}: shared differs by more than a DST hour`);
    const d = new Date(next);
    assert.equal(d.getHours() * 60 + d.getMinutes(), 0, `${p}: shared period start is local midnight`);
    dstShifts++;
  }
  assert.equal(startOfDay(now), refStartOfDay(now));
  assert.equal(dayKey(now), refDayKey(now));
  for (let h = 0; h < 300; h++) {
    const attempts = [];
    const days = int(0, 60);
    for (let d = 0; d < days; d++) {
      if (rnd() < 0.35) continue;
      const n = int(1, 14);
      for (let i = 0; i < n; i++) attempts.push({ ts: refStartOfDay(now) - d * DAY + int(0, 86_399) * 1000 * (rnd() < 0.97 ? 1 : 0) + 3600_000 });
    }
    if (rnd() < 0.2) attempts.push({ ts: 0 });
    const goal = [1, 3, 5, 10, 25, 300, 500][int(0, 6)];
    const goalByDay = {};
    for (let k = 0; k < int(0, 5); k++) goalByDay[refDayKey(refStartOfDay(now) - int(0, 30) * DAY)] = [1, 2, 5, 10, 400][int(0, 4)];
    const state = { attempts, goal, goalByDay };
    assert.deepEqual(goalInfo(state, now), refGoalInfo(state, now), `goalInfo mismatch (history ${h}, now ${new Date(now).toISOString()})`);
    histories++;
  }
}
assert.equal(goalInfo({ attempts: [], goal: 400, goalByDay: {} }, NOWS[0]).goal, 400);
console.log(`probability shared-engine parity: ${histories} random histories identical (TZ=${process.env.TZ ?? "system"}); DST-hour corrections: ${dstShifts}`);
