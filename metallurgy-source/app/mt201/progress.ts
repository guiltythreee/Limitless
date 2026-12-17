import { reportStorageFailure, reportStorageRecovered } from "../../../shared/storage/health";
// Browser-local progress for the MT201 archive. Same shape as the shared
// MT202 store, but its own key so the two courses never tangle.
// Progress: mm-mt201-v1. Theme stays shared: mm-theme-v1.
//
// PHASE 5.1 — attempt history. The root gains ONE optional additive field,
// `activities`, read and written through the shared learning core:
//   - the storage key and the `answered` / `examBest` / reset semantics are
//     unchanged; unknown root fields now survive a load → save round trip
//   - `loadProgress` still never writes: legacy activities are derived on read
//     only and are materialised by the first real append, never by a load
//   - history is capped at MAX_ACTIVITIES (4,000) newest entries
// The shared history UI reads this additive field. Existing answer-state,
// exam and reward behavior is preserved; new capabilities are enabled only
// alongside their user-facing implementations.

import { mt201Drafts } from "../lib/course-drafts";
import {
  MAX_ACTIVITIES,
  DEFAULT_DAILY_GOAL,
  clampDailyGoal,
  createActivityLog,
  dayKey,
  deriveLegacyActivities,
  sanitiseGoalByDay,
} from "../platform/learning";
import type { Activity, ActivityLog, NewActivity } from "../platform/learning";
import type { TopicId } from "../courses/types";
import { CHAPTER_IDS } from "./types";
import { sanitiseRewardRecords, type RewardRecord } from "../../../shared/rewards.mjs";
import { appendLsrActivity, announceLsrRewardWrite, assessmentActivity, questionActivity, type AssessmentInput } from "../lib/lsr1-rewards";

export type QState = { choice: string; correct: boolean; at: number };

export type Progress = {
  answered: Record<string, QState>; // key: "ch01-q12"
  examBest: { score: number; total: number; at: number } | null;
  /** PHASE 5.1: optional, oldest first. Absent on pre-5.1 payloads. */
  activities?: Activity[];
  /** Additive saved-question list; absent on legacy payloads. */
  bookmarks?: string[];
  /** Daily target; absent on legacy payloads. */
  goal?: number;
  /** Historical daily targets, local YYYY-MM-DD keys. */
  goalByDay?: Record<string, number>;
  rewardLedger?: RewardRecord[];
};

const KEY = "mm-mt201-v1";
const THEME_KEY = "mm-theme-v1";
const COURSE_ID = "mt201";

const CHAPTER_SET: ReadonlySet<string> = new Set(CHAPTER_IDS);

export function qid(chapterId: string, n: number) {
  return `${chapterId}-q${n}`;
}

/**
 * PHASE 5.1 — the course-provided question-id → topic mapping. The shared core
 * never parses ids; it is handed this. MT201 ids are `<chapterId>-q<n>` and
 * only a real chapter maps, so an unexpected key returns undefined and is
 * skipped rather than given a fabricated topic.
 */
export function topicOf(q: string): TopicId | undefined {
  const at = q.lastIndexOf("-q");
  if (at <= 0) return undefined;
  const chapterId = q.slice(0, at);
  if (!CHAPTER_SET.has(chapterId)) return undefined;
  return /^\d+$/.test(q.slice(at + 2)) ? chapterId : undefined;
}

let progressReadBlocked = false;
let pendingProgressWrite: Progress | null = null;

function retryProgressRead(): boolean {
  loadProgress();
  if (progressReadBlocked) return false;
  if (typeof window !== "undefined" && typeof window.location?.reload === "function") window.location.reload();
  return true;
}

function retryPendingProgressWrite(): boolean {
  if (progressReadBlocked || pendingProgressWrite === null) return false;
  return saveProgress(pendingProgressWrite);
}

export function loadProgress(): Progress {
  if (typeof window === "undefined") return { answered: {}, examBest: null, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} };
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) {
      progressReadBlocked = false;
      reportStorageRecovered("Metallurgy MT201", KEY, "read");
      return { answered: {}, examBest: null, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} };
    }
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Saved course progress has an invalid root value.");
    }
    progressReadBlocked = false;
    reportStorageRecovered("Metallurgy MT201", KEY, "read");
    const p = parsed as Progress;
    return {
      ...p,
      answered: p.answered ?? {},
      examBest: p.examBest ?? null,
      bookmarks: Array.isArray(p.bookmarks) ? [...new Set(p.bookmarks.filter((q) => typeof q === "string" && q.length > 0))] : [],
      goal: clampDailyGoal(p.goal ?? DEFAULT_DAILY_GOAL),
      goalByDay: sanitiseGoalByDay(p.goalByDay),
      rewardLedger: sanitiseRewardRecords(p.rewardLedger),
    };
  } catch (error) {
    progressReadBlocked = true;
    reportStorageFailure({ owner: "Metallurgy MT201", key: KEY, operation: "read", error, retry: retryProgressRead });
    return { answered: {}, examBest: null, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} };
  }
}

export function saveProgress(p: Progress): boolean {
  if (progressReadBlocked || typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
    pendingProgressWrite = null;
    reportStorageRecovered("Metallurgy MT201", KEY, "write");
    
    return true;
  } catch (error) {
    pendingProgressWrite = p;
    reportStorageFailure({ owner: "Metallurgy MT201", key: KEY, operation: "write", error, retry: retryPendingProgressWrite });
    return false;
  }
}

export function resetProgress() {
  const saved = loadProgress();
  if (progressReadBlocked) return;
  mt201Drafts.clearAll();
  saveProgress({ answered: {}, examBest: null, rewardLedger: saved.rewardLedger });
}

export function loadTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark";
  try {
    return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function saveTheme(t: "dark" | "light") {
  try {
    window.localStorage.setItem(THEME_KEY, t);
  } catch {
    /* ignore */
  }
}
