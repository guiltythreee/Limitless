/**
 * Shared date, attempt-summary and goal/streak calculations for study workspaces
 * that still use the legacy local attempt/state model.
 *
 * Question catalogues and persisted state remain owned by each discipline. The
 * factory receives those two dependencies so the calculations have one source
 * without coupling subject data or storage.
 */
export type StudyPeriod = "today" | "week" | "month" | "3m" | "all";
export type StudyScope = { kind: "all" } | { kind: "rank"; rank: number } | { kind: "lesson"; id: string };
export type StudySummary = { attempts: number; questions: number; correct: number; partial: number; incorrect: number; accuracy: number; avgMs: number; totalMs: number };
export type StudyDayBar = { day: string; label: string; total: number; correct: number };

type StudyAttempt = {
  q: string;
  status: "correct" | "partial" | "incorrect";
  score: number;
  ms: number;
  ts: number;
};
type StudyState<A extends StudyAttempt> = {
  attempts: A[];
  goal: number;
  goalByDay: Record<string, number>;
};
type StudyQuestion<Difficulty extends string> = {
  rank: number;
  lessonId: string;
  difficulty: Difficulty;
};

const DAY = 86_400_000;
export const STUDY_PERIODS: { id: StudyPeriod; label: string }[] = [
  { id: "today", label: "Today" },
  { id: "week", label: "This Week" },
  { id: "month", label: "This Month" },
  { id: "3m", label: "Last 3 Months" },
  { id: "all", label: "All time" },
];

export function createStudyStats<
  A extends StudyAttempt,
  S extends StudyState<A>,
  Difficulty extends "easy" | "medium" | "hard"
>(dependencies: {
  questionByKey: Record<string, StudyQuestion<Difficulty> | undefined>;
  dayKey: (timestamp: number) => string;
}) {
  const { questionByKey, dayKey } = dependencies;

  function startOfDay(ts: number) {
    const d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function periodStart(period: StudyPeriod, now = Date.now()): number {
    const today = startOfDay(now);
    if (period === "today") return today;
    if (period === "week") {
      const dow = (new Date(now).getDay() + 6) % 7;
      return today - dow * DAY;
    }
    if (period === "month") {
      const d = new Date(now);
      d.setDate(1);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    }
    if (period === "3m") return today - 89 * DAY;
    return 0;
  }

  function inScope(attempt: A, scope: StudyScope): boolean {
    const question = questionByKey[attempt.q];
    if (!question) return false;
    if (scope.kind === "rank") return question.rank === scope.rank;
    if (scope.kind === "lesson") return question.lessonId === scope.id;
    return true;
  }

  function select(attempts: A[], scope: StudyScope, period: StudyPeriod, now = Date.now()): A[] {
    const from = periodStart(period, now);
    // Attempts carried over from older versions have no date, so they only count for "All time".
    return attempts.filter((attempt) => inScope(attempt, scope) && (period === "all" ? true : attempt.ts >= from && attempt.ts > 0));
  }

  function summarize(list: A[]): StudySummary {
    const timed = list.filter((attempt) => attempt.ms > 0);
    const totalMs = timed.reduce((sum, attempt) => sum + attempt.ms, 0);
    return {
      attempts: list.length,
      questions: new Set(list.map((attempt) => attempt.q)).size,
      correct: list.filter((attempt) => attempt.status === "correct").length,
      partial: list.filter((attempt) => attempt.status === "partial").length,
      incorrect: list.filter((attempt) => attempt.status === "incorrect").length,
      accuracy: list.length ? list.reduce((sum, attempt) => sum + attempt.score, 0) / list.length : 0,
      avgMs: timed.length ? totalMs / timed.length : 0,
      totalMs,
    };
  }

  function byDifficulty(list: A[]): Record<Difficulty, StudySummary> {
    const out = {} as Record<Difficulty, StudySummary>;
    for (const difficulty of ["easy", "medium", "hard"] as Difficulty[]) {
      out[difficulty] = summarize(list.filter((attempt) => questionByKey[attempt.q]?.difficulty === difficulty));
    }
    return out;
  }

  function history(list: A[], period: StudyPeriod, now = Date.now()): StudyDayBar[] {
    const dated = list.filter((attempt) => attempt.ts > 0);
    const today = startOfDay(now);
    let from = periodStart(period, now);
    if (period === "all") {
      const first = dated.length ? Math.min(...dated.map((attempt) => attempt.ts)) : now;
      from = Math.max(startOfDay(first), today - 119 * DAY);
      from = Math.min(from, today - 6 * DAY);
    }
    const to = period === "week" ? from + 6 * DAY : today;
    const bars: StudyDayBar[] = [];
    const index: Record<string, StudyDayBar> = {};
    for (let ts = from; ts <= to; ts += DAY) {
      const date = new Date(ts);
      const bar = {
        day: dayKey(ts),
        label: period === "week" ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][bars.length] : `${date.getDate()}/${date.getMonth() + 1}`,
        total: 0,
        correct: 0,
      };
      bars.push(bar);
      index[bar.day] = bar;
    }
    for (const attempt of dated) {
      const bar = index[dayKey(attempt.ts)];
      if (bar) {
        bar.total++;
        if (attempt.status === "correct") bar.correct++;
      }
    }
    return bars;
  }

  function attemptsOnDay(attempts: A[], day: string) {
    return attempts.filter((attempt) => attempt.ts > 0 && dayKey(attempt.ts) === day).length;
  }

  function goalMet(state: S, day: string, counts: Record<string, number>) {
    return (counts[day] ?? 0) >= (state.goalByDay[day] ?? state.goal);
  }

  function goalInfo(state: S, now = Date.now()) {
    const counts: Record<string, number> = {};
    for (const attempt of state.attempts) {
      if (attempt.ts > 0) {
        const key = dayKey(attempt.ts);
        counts[key] = (counts[key] ?? 0) + 1;
      }
    }
    const today = dayKey(now);
    const todayCount = counts[today] ?? 0;
    const goal = state.goalByDay[today] ?? state.goal;
    // Today does not break a streak until the day has passed.
    let streak = 0;
    let ts = startOfDay(now);
    if (!goalMet(state, today, counts)) ts -= DAY;
    while (goalMet(state, dayKey(ts), counts)) {
      streak++;
      ts -= DAY;
    }
    let best = 0;
    let run = 0;
    let previous = 0;
    for (const day of Object.keys(counts).sort()) {
      const timestamp = new Date(day + "T00:00:00").getTime();
      if (goalMet(state, day, counts)) {
        run = previous && Math.round((timestamp - previous) / DAY) === 1 ? run + 1 : 1;
        previous = timestamp;
        best = Math.max(best, run);
      } else {
        run = 0;
        previous = 0;
      }
    }
    const monday = periodStart("week", now);
    const week = Array.from({ length: 7 }, (_, i) => {
      const timestamp = monday + i * DAY;
      const key = dayKey(timestamp);
      return {
        day: key,
        name: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i],
        count: counts[key] ?? 0,
        met: goalMet(state, key, counts),
        isToday: key === today,
        future: timestamp > startOfDay(now),
      };
    });
    const recent = Array.from({ length: 14 }, (_, i) => {
      const timestamp = startOfDay(now) - (13 - i) * DAY;
      const key = dayKey(timestamp);
      return { day: key, met: goalMet(state, key, counts), count: counts[key] ?? 0 };
    });
    return { week, today: todayCount, goal, reached: todayCount >= goal, streak, best: Math.max(best, streak), recent };
  }

  const fmtTime = (ms: number) => {
    const seconds = Math.round(ms / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  };

  return { startOfDay, periodStart, inScope, select, summarize, byDifficulty, history, attemptsOnDay, goalMet, goalInfo, fmtTime };
}
