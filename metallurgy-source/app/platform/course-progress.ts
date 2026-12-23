// app/platform/course-progress.ts
//
// One progress engine for any course. A course supplies only its identity:
//   courseId, storageKey, and topicOf (question id -> topic id).
// Everything else - bookmarks, daily goal, attempt history / mistakes - is the same
// for every course and is built on the shared activity log (platform/learning).
//
// Rules inherited from the existing courses (so migrating them later is safe):
//   - load() never writes; unknown fields on the stored root survive a save
//   - a question id the course does not own (topicOf -> undefined) is never logged
//   - history is capped at MAX_ACTIVITIES
//
// MT200 is the first user. MT201/MT202 keep their own copies until each is migrated
// and proven equal by its regression suite.

import { reportStorageFailure, reportStorageRecovered } from "../../../shared/storage/health";
import {
  DEFAULT_DAILY_GOAL,
  MAX_ACTIVITIES,
  clampDailyGoal,
  createActivityLog,
  dayKey,
  sanitiseGoalByDay,
} from "./learning";
import type { Activity, ActivityLog, AttemptMode } from "./learning";
import type { TopicId } from "../courses/types";

export type AnsweredState = { choice: string; correct: boolean; at: number };

export type CourseProgressRoot = {
  /** Current state per question id. */
  answered: Record<string, AnsweredState>;
  /** Oldest first. Written only through the activity log. */
  activities?: Activity[];
  bookmarks?: string[];
  goal?: number;
  /** Historical daily targets, local YYYY-MM-DD keys. */
  goalByDay?: Record<string, number>;
  /** Finished exams, oldest first (capped). */
  exams?: ExamRecord[];
  /** Best exam so far, by score ratio. */
  examBest?: { score: number; total: number; at: number } | null;
  /** Any other field survives load -> save untouched. */
  [extra: string]: unknown;
};

/** One finished exam. `score` may be fractional (partly right = half). */
export type ExamRecord = { ts: number; scope: string; total: number; score: number; answered: number; ms: number };
export const MAX_EXAMS = 50;

export type CourseProgressConfig = {
  courseId: string;
  storageKey: string;
  /** Course-owned mapping; the engine never parses question ids itself. */
  topicOf: (questionId: string) => TopicId | undefined;
};

export type RecordInput = {
  q: string;
  /** What the learner submitted, as a label (an option, or a self-grade for written work). */
  picked: string;
  correct: boolean;
  mode?: AttemptMode;
  ms?: number;
};

export type CourseProgress = ReturnType<typeof createCourseProgress>;

const empty = (): CourseProgressRoot => ({ answered: {}, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} });

export function createCourseProgress(cfg: CourseProgressConfig) {
  const { courseId, storageKey, topicOf } = cfg;

  const owner = `Metallurgy ${courseId}`;
  let readBlocked = false;
  let pendingWrite: CourseProgressRoot | null | undefined;

  function retryRead(): boolean {
    load();
    if (readBlocked) return false;
    if (typeof window !== "undefined" && typeof window.location?.reload === "function") window.location.reload();
    return true;
  }

  function load(): CourseProgressRoot {
    if (typeof window === "undefined") return empty();
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) {
        readBlocked = false;
        reportStorageRecovered(owner, storageKey, "read");
        return empty();
      }
      const parsed: unknown = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Saved course progress has an invalid root value.");
      }
      const p = parsed as CourseProgressRoot;
      readBlocked = false;
      reportStorageRecovered(owner, storageKey, "read");
      return {
        ...p,
        answered: p.answered && typeof p.answered === "object" ? p.answered : {},
        bookmarks: Array.isArray(p.bookmarks)
          ? [...new Set(p.bookmarks.filter((q) => typeof q === "string" && q.length > 0))]
          : [],
        goal: clampDailyGoal(p.goal ?? DEFAULT_DAILY_GOAL),
        goalByDay: sanitiseGoalByDay(p.goalByDay),
      };
    } catch (error) {
      readBlocked = true;
      reportStorageFailure({ owner, key: storageKey, operation: "read", error, retry: retryRead });
      return empty();
    }
  }

  function retryPendingWrite(): boolean {
    if (readBlocked || pendingWrite === undefined || typeof window === "undefined") return false;
    if (pendingWrite === null) {
      try {
        window.localStorage.removeItem(storageKey);
        pendingWrite = undefined;
        reportStorageRecovered(owner, storageKey, "write");
        return true;
      } catch (error) {
        reportStorageFailure({ owner, key: storageKey, operation: "write", error, retry: retryPendingWrite });
        return false;
      }
    }
    return save(pendingWrite);
  }

  function save(p: CourseProgressRoot): boolean {
    if (readBlocked || typeof window === "undefined") return false;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(p));
      pendingWrite = undefined;
      reportStorageRecovered(owner, storageKey, "write");
      return true;
    } catch (error) {
      pendingWrite = p;
      reportStorageFailure({ owner, key: storageKey, operation: "write", error, retry: retryPendingWrite });
      return false;
    }
  }

  const bind = (read: () => CourseProgressRoot): ActivityLog =>
    createActivityLog<CourseProgressRoot>({
      courseId,
      storageKey,
      read,
      write: save,
      getStored: (r) => r.activities,
      setStored: (r, activities) => ({ ...r, activities: [...activities] }),
      cap: MAX_ACTIVITIES,
    });

  /** Storage-bound, read-only view for the history / mistakes UI. */
  const activityLog: ActivityLog = bind(load);

  function toggleBookmark(p: CourseProgressRoot, questionId: string): CourseProgressRoot {
    const set = new Set(p.bookmarks ?? []);
    if (set.has(questionId)) set.delete(questionId);
    else set.add(questionId);
    const next = { ...p, bookmarks: [...set] };
    save(next);
    return next;
  }

  function setDailyGoal(p: CourseProgressRoot, value: number): CourseProgressRoot {
    const goal = clampDailyGoal(value);
    const goalByDay = sanitiseGoalByDay(p.goalByDay);
    const today = dayKey(Date.now());
    if (today) goalByDay[today] = goal;
    const next = { ...p, goal, goalByDay };
    save(next);
    return next;
  }

  /** One submission = one activity plus the current-state entry. Persists once. */
  function record(p: CourseProgressRoot, input: RecordInput): CourseProgressRoot {
    const now = Date.now();
    const answered = { ...p.answered, [input.q]: { choice: input.picked, correct: input.correct, at: now } };
    const topicId = topicOf(input.q);
    if (!topicId) {
      const next = { ...p, answered };
      save(next);
      return next;
    }
    const goal = clampDailyGoal(p.goal ?? DEFAULT_DAILY_GOAL);
    const goalByDay = sanitiseGoalByDay(p.goalByDay);
    const today = dayKey(now);
    if (today && goalByDay[today] === undefined) goalByDay[today] = goal;
    const root: CourseProgressRoot = { ...p, answered, goal, goalByDay, activities: bind(() => p).load() };
    const activities = bind(() => root).append([
      { q: input.q, topicId, picked: input.picked, correct: input.correct, mode: input.mode ?? "practice", ms: input.ms ?? 0, ts: now },
    ]);
    return { ...root, activities };
  }


  /**
   * A finished exam = one batch of "exam" activities + the answers + the exam record + the best
   * score, persisted in ONE write. `answers` are only the questions actually worked: a blank
   * question leaves no answer and no activity (it still counts in `exam.total`).
   */
  function recordExam(p: CourseProgressRoot, input: { answers: readonly RecordInput[]; exam: ExamRecord }): CourseProgressRoot {
    const { exam } = input;
    const answered = { ...p.answered };
    for (const a of input.answers) answered[a.q] = { choice: a.picked, correct: a.correct, at: exam.ts };

    const prevRatio = p.examBest && p.examBest.total ? p.examBest.score / p.examBest.total : -1;
    const examBest = exam.total && exam.score / exam.total >= prevRatio ? { score: exam.score, total: exam.total, at: exam.ts } : p.examBest ?? null;
    const exams = [...(p.exams ?? []), exam].slice(-MAX_EXAMS);

    const goal = clampDailyGoal(p.goal ?? DEFAULT_DAILY_GOAL);
    const goalByDay = sanitiseGoalByDay(p.goalByDay);
    const today = dayKey(exam.ts);
    if (today && goalByDay[today] === undefined) goalByDay[today] = goal;

    const root: CourseProgressRoot = { ...p, answered, exams, examBest, goal, goalByDay, activities: bind(() => p).load() };
    const batch = input.answers.flatMap((a) => {
      const topicId = topicOf(a.q);
      return topicId ? [{ q: a.q, topicId, picked: a.picked, correct: a.correct, mode: "exam" as AttemptMode, ms: 0, ts: exam.ts }] : [];
    });
    if (batch.length === 0) {
      save(root);
      return root;
    }
    const activities = bind(() => root).append(batch);
    return { ...root, activities };
  }

  function reset() {
    if (readBlocked) return false;
    try {
      window.localStorage.removeItem(storageKey);
      pendingWrite = undefined;
      reportStorageRecovered(owner, storageKey, "write");
      return true;
    } catch (error) {
      pendingWrite = null;
      reportStorageFailure({ owner, key: storageKey, operation: "write", error, retry: retryPendingWrite });
      return false;
    }
  }

  return { courseId, storageKey, load, save, activityLog, toggleBookmark, setDailyGoal, record, recordExam, reset };
}
