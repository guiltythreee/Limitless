import type { Difficulty } from "../content";
import { activeQuestionByKey } from "./questions";
import { dayKey, type Attempt, type State } from "./store";
import { dailyGoalInfo, recentGoalDays } from "../../../shared/studies/engine/goals";
import { PERIODS, periodStart, startOfDay } from "../../../shared/studies/engine/time";
import type { Period } from "../../../shared/studies/engine/types";

// Periods, local-day maths and goal/streak maths are the shared study engine's (one source for every
// discipline); Probability keeps its own attempt model, scopes and chart shapes.
export { PERIODS, periodStart, startOfDay };
export type { Period };
// Probability lets a learner set up to 500 questions a day (the shared default cap is 200).
const MAX_GOAL = 500;
export type Scope = { kind: "all" } | { kind: "rank"; rank: number } | { kind: "lesson"; id: string };

const DAY = 86_400_000;
export function inScope(a: Attempt, scope: Scope): boolean {
  const q = activeQuestionByKey[a.q];
  if (!q) return false;
  if (scope.kind === "rank") return q.rank === scope.rank;
  if (scope.kind === "lesson") return q.lessonId === scope.id;
  return true;
}
export function select(attempts: Attempt[], scope: Scope, period: Period, now = Date.now()): Attempt[] {
  const from = periodStart(period, now);
  // Attempts carried over from older versions have no date, so they only count for "All time".
  return attempts.filter((a) => inScope(a, scope) && (period === "all" ? true : a.ts >= from && a.ts > 0));
}

export type Summary = { attempts: number; questions: number; correct: number; partial: number; incorrect: number; accuracy: number; avgMs: number; totalMs: number };
export function summarize(list: Attempt[]): Summary {
  const timed = list.filter((a) => a.ms > 0);
  const totalMs = timed.reduce((s, a) => s + a.ms, 0);
  return {
    attempts: list.length,
    questions: new Set(list.map((a) => a.q)).size,
    correct: list.filter((a) => a.status === "correct").length,
    partial: list.filter((a) => a.status === "partial").length,
    incorrect: list.filter((a) => a.status === "incorrect").length,
    accuracy: list.length ? list.reduce((s, a) => s + a.score, 0) / list.length : 0,
    avgMs: timed.length ? totalMs / timed.length : 0,
    totalMs,
  };
}
export function byDifficulty(list: Attempt[]): Record<Difficulty, Summary> {
  const out = {} as Record<Difficulty, Summary>;
  for (const d of ["easy", "medium", "hard"] as Difficulty[]) out[d] = summarize(list.filter((a) => activeQuestionByKey[a.q]?.difficulty === d));
  return out;
}

export type DayBar = { day: string; label: string; total: number; correct: number };
export function history(list: Attempt[], period: Period, now = Date.now()): DayBar[] {
  const dated = list.filter((a) => a.ts > 0);
  const today = startOfDay(now);
  let from = periodStart(period, now);
  if (period === "all") {
    const first = dated.length ? Math.min(...dated.map((a) => a.ts)) : now;
    from = Math.max(startOfDay(first), today - 119 * DAY);
    from = Math.min(from, today - 6 * DAY);
  }
  const to = period === "week" ? from + 6 * DAY : today; // a week is shown in full, Monday to Sunday
  const bars: DayBar[] = [];
  const index: Record<string, DayBar> = {};
  for (let ts = from; ts <= to; ts += DAY) {
    const d = new Date(ts);
    const bar = { day: dayKey(ts), label: period === "week" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][bars.length] : `${d.getDate()}/${d.getMonth() + 1}`, total: 0, correct: 0 };
    bars.push(bar);
    index[bar.day] = bar;
  }
  for (const a of dated) {
    const bar = index[dayKey(a.ts)];
    if (bar) { bar.total++; if (a.status === "correct") bar.correct++; }
  }
  return bars;
}

// ---------- daily goal and streak ----------
export function attemptsOnDay(attempts: Attempt[], day: string) {
  return attempts.filter((a) => a.ts > 0 && dayKey(a.ts) === day).length;
}
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export function goalInfo(state: State, now = Date.now()) {
  const info = dailyGoalInfo(state.attempts, state.goal, state.goalByDay, now, { maxGoal: MAX_GOAL });
  const recent = recentGoalDays(state.attempts, state.goal, state.goalByDay, 14, now, { maxGoal: MAX_GOAL })
    .map((d) => ({ day: d.key, met: d.met, count: d.count }));
  const week = info.week.map((d, i) => ({ day: d.key, name: WEEKDAYS[i], count: d.count, met: d.met, isToday: d.today, future: d.future }));
  return { week, today: info.todayCount, goal: info.goal, reached: info.reached, streak: info.streak, best: Math.max(info.bestStreak, info.streak), recent };
}

export const fmtTime = (ms: number) => {
  const s = Math.round(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
