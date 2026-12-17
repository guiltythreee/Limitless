import { reportStorageFailure, reportStorageRecovered } from "../../../shared/storage/health";
// Browser-local progress for the MT202 archive (mirrors the Probability
// Archive's hc3-progress pattern). Key: mm-mt202-v1.
//
// PHASE 5.1 — an optional `activities` history rides on this same payload and
// is written only through the shared learning core (createActivityLog). The
// storage key, `answered` and `examBest` semantics are unchanged, and loading
// never writes or backfills.
//
// P5.1 REMEDIATION — single-write mutations: every log binds to the caller's
// in-memory root (logFor), so ONE append persists `answered` (+ the exam's
// `examBest`) together with the merged history instead of saving twice.

import { mt202Drafts } from "./course-drafts";
import {
  MAX_ACTIVITIES,
  DEFAULT_DAILY_GOAL,
  clampDailyGoal,
  createActivityLog,
  dayKey,
  deriveLegacyActivities,
  sanitiseGoalByDay,
} from "../platform/learning";
import type {
  Activity,
  ActivityLog,
  ActivityLogConfig,
  AttemptMode,
  NewActivity,
} from "../platform/learning";
import type { TopicId } from "../courses/types";
import { MT202_MANIFEST } from "../courses/manifests/mt202";
import { sanitiseRewardRecords, type RewardRecord } from "../../../shared/rewards.mjs";
import { appendLsrActivity, announceLsrRewardWrite, assessmentActivity, questionActivity, type AssessmentInput } from "./lsr1-rewards";

export type QState = { choice: string; correct: boolean; at: number };

export type Progress = {
  answered: Record<string, QState>; // key: "ch01-q12"
  examBest: { score: number; total: number; at: number } | null;
  /** Additive since P5.1; absent on legacy payloads. Written by the log only. */
  activities?: Activity[];
  /** Additive saved-question list; absent on legacy payloads. */
  bookmarks?: string[];
  /** Daily target; absent on legacy payloads. */
  goal?: number;
  /** Historical daily targets, local YYYY-MM-DD keys. */
  goalByDay?: Record<string, number>;
  /** Additive LSR-1 lifetime ledger; legacy payloads omit it. */
  rewardLedger?: RewardRecord[];
};

const KEY = "mm-mt202-v1";
const THEME_KEY = "limitless.site.theme";

export function qid(chapterId: string, n: number) {
  return `${chapterId}-q${n}`;
}

// Course-owned topic mapping handed to the shared core. The core never
// parses question ids; MT202's own "chNN-qN" scheme resolves to the "chNN"
// chapter (ch09 revision-mix entries included). Unknown ids return
// undefined and are skipped rather than guessed.
function topicOf(q: string): string | undefined {
  return /^(ch\d+)-q\d+$/.exec(q)?.[1];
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
      reportStorageRecovered("Metallurgy MT202", KEY, "read");
      return { answered: {}, examBest: null, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} };
    }
    const parsed: unknown = JSON.parse(raw);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Saved course progress has an invalid root value.");
    }
    progressReadBlocked = false;
    reportStorageRecovered("Metallurgy MT202", KEY, "read");
    const p = parsed as Progress;
    return {
      ...p,
      answered: p.answered ?? {},
      examBest: p.examBest ?? null,
      bookmarks: Array.isArray(p.bookmarks) ? [...new Set(p.bookmarks.filter((q) => typeof q === "string" && q.length > 0))] : [],
      goal: clampDailyGoal(p.goal ?? DEFAULT_DAILY_GOAL),
      goalByDay: sanitiseGoalByDay(p.goalByDay),
      rewardLedger: sanitiseRewardRecords(p.rewardLedger),
    }
  } catch (error) {
    progressReadBlocked = true;
    reportStorageFailure({ owner: "Metallurgy MT202", key: KEY, operation: "read", error, retry: retryProgressRead });
    return { answered: {}, examBest: null, bookmarks: [], goal: DEFAULT_DAILY_GOAL, goalByDay: {} };
  }
}

export function saveProgress(p: Progress): boolean {
  if (progressReadBlocked || typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(p));
    pendingProgressWrite = null;
    reportStorageRecovered("Metallurgy MT202", KEY, "write");
    
    return true;
  } catch (error) {
    pendingProgressWrite = p;
    reportStorageFailure({ owner: "Metallurgy MT202", key: KEY, operation: "write", error, retry: retryPendingProgressWrite });
    return false;
  }
}

export function resetProgress() {
  const saved = loadProgress();
  if (progressReadBlocked) return;
  mt202Drafts.clearAll();
  saveProgress({ answered: {}, examBest: null, rewardLedger: saved.rewardLedger });
}

export function loadTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark";
  try {
    return window.sessionStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function saveTheme(t: "dark" | "light") {
  try {
    window.sessionStorage.setItem(THEME_KEY, t);
  } catch {
    /* ignore */
  }
}
