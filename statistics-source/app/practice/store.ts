import { useEffect, useSyncExternalStore } from "react";
import { createStorageGuard } from "../../../shared/studies/storage-guard";
import { reportStorageFailure, reportStorageRecovered } from "../../../shared/storage/health";

export const STATISTICS_PRACTICE_STORAGE_KEY = "limitless.statistics.practice.v1";

export interface StatisticsPracticeAttempt {
  id: string;
  questionId: string;
  optionId: string;
  correct: boolean;
  elapsedMs: number;
  submittedAt: number;
}

export interface StatisticsPracticeDraft {
  optionId?: string;
  elapsedMs: number;
}

export interface StatisticsPracticeProgress {
  attempts: StatisticsPracticeAttempt[];
  bookmarks: string[];
  drafts: Record<string, StatisticsPracticeDraft>;
  [extension: string]: unknown;
}

const EMPTY: StatisticsPracticeProgress = { attempts: [], bookmarks: [], drafts: {} };
const storageGuard = createStorageGuard(STATISTICS_PRACTICE_STORAGE_KEY);
let state: StatisticsPracticeProgress = EMPTY;
let loaded = false;
let pendingWrite: StatisticsPracticeProgress | null = null;
const listeners = new Set<() => void>();

function publish() {
  listeners.forEach(listener => listener());
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isAttempt(value: unknown): value is StatisticsPracticeAttempt {
  if (!isRecord(value)) return false;
  return typeof value.id === "string" &&
    typeof value.questionId === "string" &&
    /^[A-D]$/.test(String(value.optionId)) &&
    typeof value.correct === "boolean" &&
    typeof value.elapsedMs === "number" && Number.isFinite(value.elapsedMs) &&
    typeof value.submittedAt === "number" && Number.isFinite(value.submittedAt);
}

function isDraft(value: unknown): value is StatisticsPracticeDraft {
  return isRecord(value) &&
    (value.optionId === undefined || /^[A-D]$/.test(String(value.optionId))) &&
    typeof value.elapsedMs === "number" && Number.isFinite(value.elapsedMs);
}

function rootExtensions(value: Record<string, unknown>) {
  const known = new Set(["attempts", "bookmarks", "drafts"]);
  return Object.fromEntries(Object.entries(value).filter(([key]) => !known.has(key)));
}

function hydrate(): boolean {
  if (loaded) return true;
  let storage: Storage;
  try {
    storage = window.localStorage;
  } catch (error) {
    storageGuard.blockWrites("read");
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation: "read",
      error,
      retry: retryStatisticsPracticeSave,
    });
    return false;
  }

  const result = storageGuard.read(storage);
  if (result.status === "unavailable") {
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation: "read",
      error: new Error("Browser storage is unavailable."),
      retry: retryStatisticsPracticeSave,
    });
    return false;
  }
  if (result.status === "conflict") {
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation: "conflict",
      error: new Error("The Statistics practice record changed in another tab."),
    });
    return false;
  }
  if (result.preserve) {
    loaded = true;
    return true;
  }

  if (result.status === "available") {
    try {
      const parsed: unknown = JSON.parse(result.raw);
      if (!isRecord(parsed) || !Array.isArray(parsed.attempts) ||
          !Array.isArray(parsed.bookmarks) || !isRecord(parsed.drafts)) {
        throw new Error("The saved Statistics practice record has an invalid shape.");
      }
      if (!parsed.attempts.every(isAttempt) ||
          !parsed.bookmarks.every((item: unknown) => typeof item === "string") ||
          !Object.values(parsed.drafts).every(isDraft)) {
        throw new Error("The saved Statistics practice record contains invalid entries.");
      }
      state = {
        ...rootExtensions(parsed),
        attempts: parsed.attempts,
        bookmarks: [...new Set(parsed.bookmarks as string[])],
        drafts: parsed.drafts as Record<string, StatisticsPracticeDraft>,
      };
    } catch (error) {
      storageGuard.blockWrites("read");
      reportStorageFailure({
        owner: "Statistics",
        key: STATISTICS_PRACTICE_STORAGE_KEY,
        operation: "read",
        error,
        retry: retryStatisticsPracticeSave,
      });
      return false;
    }
  } else {
    state = EMPTY;
  }

  loaded = true;
  reportStorageRecovered("Statistics", STATISTICS_PRACTICE_STORAGE_KEY, "read");
  publish();
  return true;
}

function persist(next: StatisticsPracticeProgress): boolean {
  if (!loaded) return false;
  let serialized: string;
  try {
    serialized = JSON.stringify(next);
    if (typeof serialized !== "string") throw new Error("Statistics practice progress could not be serialized.");
  } catch (error) {
    pendingWrite = next;
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation: "serialize",
      error,
      retry: retryStatisticsPracticeSave,
    });
    return false;
  }

  let storage: Storage;
  try {
    storage = window.localStorage;
  } catch (error) {
    pendingWrite = next;
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation: "write",
      error,
      retry: retryStatisticsPracticeSave,
    });
    return false;
  }
  const result = storageGuard.write(storage, serialized);
  if (result.status !== "saved") {
    pendingWrite = next;
    const operation = result.status === "conflict" ? "conflict" : "write";
    reportStorageFailure({
      owner: "Statistics",
      key: STATISTICS_PRACTICE_STORAGE_KEY,
      operation,
      error: new Error("Statistics practice progress could not be verified in browser storage."),
      retry: retryStatisticsPracticeSave,
    });
    return false;
  }

  pendingWrite = null;
  reportStorageRecovered("Statistics", STATISTICS_PRACTICE_STORAGE_KEY, "write");
  reportStorageRecovered("Statistics", STATISTICS_PRACTICE_STORAGE_KEY, "serialize");
  reportStorageRecovered("Statistics", STATISTICS_PRACTICE_STORAGE_KEY, "conflict");
  return true;
}

function updateProgress(updater: (current: StatisticsPracticeProgress) => StatisticsPracticeProgress): boolean {
  if (!hydrate()) return false;
  const next = updater(state);
  state = next;
  publish();
  return persist(next);
}

export function useStatisticsPracticeProgress(): StatisticsPracticeProgress {
  const snapshot = useSyncExternalStore(
    listener => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => EMPTY,
  );
  useEffect(() => {
    hydrate();
  }, []);
  return snapshot;
}

export function recordStatisticsPracticeAttempt(attempt: StatisticsPracticeAttempt): boolean {
  return updateProgress(current => ({
    ...current,
    attempts: [...current.attempts, attempt],
    drafts: Object.fromEntries(Object.entries(current.drafts).filter(([id]) => id !== attempt.questionId)),
  }));
}

export function toggleStatisticsPracticeBookmark(questionId: string): boolean {
  return updateProgress(current => ({
    ...current,
    bookmarks: current.bookmarks.includes(questionId)
      ? current.bookmarks.filter(id => id !== questionId)
      : [...current.bookmarks, questionId],
  }));
}

export function saveStatisticsPracticeDraft(questionId: string, draft: StatisticsPracticeDraft): boolean {
  return updateProgress(current => ({
    ...current,
    drafts: { ...current.drafts, [questionId]: draft },
  }));
}

export function clearStatisticsPracticeDraft(questionId: string): boolean {
  return updateProgress(current => {
    if (!(questionId in current.drafts)) return current;
    const drafts = { ...current.drafts };
    delete drafts[questionId];
    return { ...current, drafts };
  });
}

export function retryStatisticsPracticeSave(): boolean {
  if (typeof window === "undefined") return false;

  // Re-run the full parser before enabling writes after a failed initial read.
  // In particular, never turn malformed saved JSON into an empty replacement.
  if (!loaded) return hydrate();

  let storage: Storage;
  try {
    storage = window.localStorage;
  } catch {
    return false;
  }

  if (!storageGuard.canWrite()) {
    const read = storageGuard.read(storage);
    if (read.status === "unavailable" || read.status === "conflict") return false;
    // A failed write can be retried only when the guard confirms that the
    // underlying browser record still matches the last verified baseline.
    // A non-preserving read means the baseline was not established safely.
    if (!read.preserve) {
      storageGuard.blockWrites("read");
      return false;
    }
  }

  return persist(pendingWrite ?? state);
}
