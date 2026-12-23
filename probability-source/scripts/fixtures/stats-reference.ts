// Verbatim copy of Probability's pre-consolidation day/period/goal maths (lib/stats.ts at 332134f2).
// Kept only as the oracle for scripts/test-shared-engine-parity.mjs. Do not import from app code.
export type RefPeriod = "today" | "week" | "month" | "3m" | "all";
type RefState = { attempts: { ts: number }[]; goal: number; goalByDay: Record<string, number> };
const DAY = 86_400_000;
export const refDayKey = (ts: number) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
export function refStartOfDay(ts: number) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
export function refPeriodStart(p: RefPeriod, now = Date.now()): number {
  const today = refStartOfDay(now);
  if (p === "today") return today;
  if (p === "week") { const dow = (new Date(now).getDay() + 6) % 7; return today - dow * DAY; }
  if (p === "month") { const d = new Date(now); d.setDate(1); d.setHours(0, 0, 0, 0); return d.getTime(); }
  if (p === "3m") return today - 89 * DAY;
  return 0;
}
function goalMet(state: RefState, day: string, counts: Record<string, number>) {
  return (counts[day] ?? 0) >= (state.goalByDay[day] ?? state.goal);
}
export function refGoalInfo(state: RefState, now = Date.now()) {
  const counts: Record<string, number> = {};
  for (const a of state.attempts) if (a.ts > 0) { const k = refDayKey(a.ts); counts[k] = (counts[k] ?? 0) + 1; }
  const today = refDayKey(now);
  const todayCount = counts[today] ?? 0;
  const goal = state.goalByDay[today] ?? state.goal;
  let streak = 0;
  let ts = refStartOfDay(now);
  if (!goalMet(state, today, counts)) ts -= DAY;
  while (goalMet(state, refDayKey(ts), counts)) { streak++; ts -= DAY; }
  let best = 0, run = 0, prev = 0;
  for (const day of Object.keys(counts).sort()) {
    const t = new Date(day + "T00:00:00").getTime();
    if (goalMet(state, day, counts)) { run = prev && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1; prev = t; best = Math.max(best, run); }
    else { run = 0; prev = 0; }
  }
  const monday = refPeriodStart("week", now);
  const week = Array.from({ length: 7 }, (_, i) => {
    const t = monday + i * DAY;
    const k = refDayKey(t);
    return { day: k, name: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], count: counts[k] ?? 0, met: goalMet(state, k, counts), isToday: k === today, future: t > refStartOfDay(now) };
  });
  const recent = Array.from({ length: 14 }, (_, i) => {
    const t = refStartOfDay(now) - (13 - i) * DAY;
    const k = refDayKey(t);
    return { day: k, met: goalMet(state, k, counts), count: counts[k] ?? 0 };
  });
  return { week, today: todayCount, goal, reached: todayCount >= goal, streak, best: Math.max(best, streak), recent };
}
