// app/platform/learning/revision.ts
//
// Revision, weak-area and mastery rules, computed from the shared activity log so ANY course
// (MT200-MT203, future courses) gets them. Pure functions: no storage, no React.
//
// These are a direct port of MT203's own rules (mt203-progress.ts questionStats / dueInDays /
// selectRevision / topicAggregate). scripts/test-revision-parity.mjs proves the two agree on
// randomised histories, so MT203 stays the reference.

import type { Activity } from "./types";

/** Consecutive correct answers needed to master a question. */
export const MASTERY_STREAK = 2;
export const MASTERY_MIN_ATTEMPTS = 2;
/** Interval (days) after each clean run of 1, 2, 3... correct answers. */
export const REVISION_STEPS_DAYS = [1, 3, 7, 14, 30, 60] as const;
/** A topic is "weak" only with enough evidence: this many questions tried, and poor accuracy. */
export const WEAK_MIN_DONE = 4;
export const WEAK_MAX_ACCURACY = 0.6;

type Attemptish = Pick<Activity, "q" | "correct" | "ts">;

export type QuestionStat = {
  id: string;
  attempts: number;
  /** Current run of consecutive correct answers (reset by a wrong one). */
  run: number;
  totalCorrect: number;
  lastTs: number;
  /** Whether the most recent attempt was correct. */
  lastCorrect: boolean;
  seen: boolean;
  mastered: boolean;
};

/** Per-question statistics. Activities must be oldest first (the log's own order). */
export function questionStats(
  activities: readonly Attemptish[],
  ids?: readonly string[],
): Record<string, QuestionStat> {
  const out: Record<string, QuestionStat> = {};
  const blank = (id: string): QuestionStat => ({
    id, attempts: 0, run: 0, totalCorrect: 0, lastTs: 0, lastCorrect: false, seen: false, mastered: false,
  });
  if (ids) for (const id of ids) out[id] = blank(id);
  for (const a of activities) {
    let s = out[a.q];
    if (!s) {
      if (ids) continue; // a fixed universe ignores everything outside it
      s = out[a.q] = blank(a.q);
    }
    s.attempts++;
    s.seen = true;
    s.lastTs = Math.max(s.lastTs, a.ts);
    s.lastCorrect = a.correct;
    if (a.correct) {
      s.totalCorrect++;
      s.run++;
    } else {
      s.run = 0;
    }
  }
  for (const s of Object.values(out)) {
    s.mastered = s.attempts >= MASTERY_MIN_ATTEMPTS && s.run >= MASTERY_STREAK;
  }
  return out;
}

/** Days until a question is due again: 0 = due now, negative = overdue. */
export function dueInDays(s: QuestionStat, now = Date.now()): number {
  if (!s.seen) return 0;
  if (s.run === 0) return 0; // just got one wrong: due immediately
  const step = REVISION_STEPS_DAYS[Math.min(s.run, REVISION_STEPS_DAYS.length) - 1];
  const due = new Date(s.lastTs + step * 86_400_000);
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  return Math.round((due.getTime() - today.getTime()) / 86_400_000);
}

/** Seen questions in revision order: due or just-missed first, then least recently seen. */
export function selectRevision(
  activities: readonly Attemptish[],
  ids: readonly string[],
  limit: number,
  now = Date.now(),
): string[] {
  const stats = questionStats(activities, ids);
  return ids
    .filter((id) => stats[id].attempts > 0)
    .map((id) => {
      const due = dueInDays(stats[id], now);
      return { id, priority: due <= 0 ? 0 : 1000 + due, lastTs: stats[id].lastTs };
    })
    .sort((a, b) => a.priority - b.priority || a.lastTs - b.lastTs)
    .slice(0, limit)
    .map((x) => x.id);
}

export type TopicAggregate = {
  done: number;
  total: number;
  right: number;
  pct: number;
  /** 0..1 over attempted questions (by latest attempt). */
  acc: number;
  mastered: number;
  weak: boolean;
  untried: boolean;
};

/**
 * Per-topic performance. `topicOf` maps a question id to its topic; `ids` is the course's
 * question universe (its length per topic is the topic's total).
 */
export function topicAggregate(
  activities: readonly Attemptish[],
  topicOf: (questionId: string) => string | undefined,
  ids: readonly string[],
): Record<string, TopicAggregate> {
  const stats = questionStats(activities, ids);
  const agg: Record<string, TopicAggregate> = {};
  for (const id of ids) {
    const t = topicOf(id);
    if (!t) continue;
    const a = agg[t] ?? (agg[t] = { done: 0, total: 0, right: 0, pct: 0, acc: 0, mastered: 0, weak: false, untried: false });
    a.total++;
    const s = stats[id];
    if (s.seen) {
      a.done++;
      if (s.lastCorrect) a.right++;
      if (s.mastered) a.mastered++;
    }
  }
  for (const a of Object.values(agg)) {
    a.pct = a.total ? Math.round((a.done / a.total) * 100) : 0;
    a.acc = a.done ? a.right / a.done : 0;
    a.untried = a.done === 0;
    a.weak = a.done >= WEAK_MIN_DONE && a.acc < WEAK_MAX_ACCURACY;
  }
  return agg;
}

/**
 * Same result as topicAggregate, for courses that know each topic's question COUNT but not every
 * question id (MT201/MT202 index chapters by count). Only attempted questions are examined, so no
 * id universe is needed; `total` comes from the manifest.
 */
export function topicAggregateFromCounts(
  activities: readonly Attemptish[],
  topicOf: (questionId: string) => string | undefined,
  totals: Readonly<Record<string, number>>,
): Record<string, TopicAggregate> {
  const stats = questionStats(activities);
  const agg: Record<string, TopicAggregate> = {};
  for (const [topic, total] of Object.entries(totals)) {
    agg[topic] = { done: 0, total, right: 0, pct: 0, acc: 0, mastered: 0, weak: false, untried: false };
  }
  for (const s of Object.values(stats)) {
    const t = topicOf(s.id);
    const a = t ? agg[t] : undefined;
    if (!a || !s.seen) continue;
    a.done++;
    if (s.lastCorrect) a.right++;
    if (s.mastered) a.mastered++;
  }
  for (const a of Object.values(agg)) {
    a.pct = a.total ? Math.round((a.done / a.total) * 100) : 0;
    a.acc = a.done ? a.right / a.done : 0;
    a.untried = a.done === 0;
    a.weak = a.done >= WEAK_MIN_DONE && a.acc < WEAK_MAX_ACCURACY;
  }
  return agg;
}

/** Topics to focus on: the weak ones, worst first; if none are weak, the three lowest-accuracy tried topics. */
export function focusTopics(agg: Readonly<Record<string, TopicAggregate>>): string[] {
  const ranked = Object.entries(agg)
    .filter(([, a]) => a.done > 0)
    .sort(([, x], [, y]) => x.acc - y.acc || x.pct - y.pct);
  const weak = ranked.filter(([, a]) => a.weak).map(([id]) => id);
  return weak.length ? weak : ranked.slice(0, 3).map(([id]) => id);
}
