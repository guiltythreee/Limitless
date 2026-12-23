// app/platform/course-drafts.ts
//
// Drafts: the unsent answer and the running stopwatch of a question the learner left half-way.
// Reopen it and it resumes. One implementation for every course (same behaviour as Probability's
// drafts: { ms, picked } -> here { answer, ms }, answer being whatever the course uses).
//
// Stored under its OWN key (e.g. mm-mt201-drafts-v1), never inside progress, so drafts can never
// corrupt grades, history or rewards, and a draft is never mistaken for an attempt.
//
// Rules (locked by scripts/test-course-drafts.mjs):
//   - nothing worth resuming (no answer and under 3 s on the clock) is not kept
//   - at most 100 drafts, newest kept; drafts older than 30 days are dropped
//   - malformed storage never throws and never blocks the course
//   - clearAll() removes only this course's drafts

import { reportStorageFailure, reportStorageRecovered } from "../../storage/health";

export type Draft<T = unknown> = { answer: T; ms: number; ts: number };

export const MAX_DRAFTS = 100;
export const MAX_DRAFT_AGE_MS = 30 * 86_400_000;
/** Time on the clock below which a question with no answer is not worth resuming. */
export const MIN_RESUMABLE_MS = 3000;

const isEmptyAnswer = (a: unknown) =>
  a === undefined || a === null || a === "" || (Array.isArray(a) && a.length === 0);

export type DraftStore = ReturnType<typeof createDraftStore>;

export function createDraftStore(storageKey: string) {
  const owner = "Metallurgy question drafts";
  let readBlocked = false;
  let pendingWrite: string | null | undefined;

  function retryRead(): boolean {
    read();
    if (readBlocked) return false;
    if (typeof window !== "undefined" && typeof window.location?.reload === "function") window.location.reload();
    return true;
  }

  function reportReadFailure(error: unknown) {
    readBlocked = true;
    reportStorageFailure({ owner, key: storageKey, operation: "read", error, retry: retryRead });
  }

  function read(now = Date.now()): Record<string, Draft> {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw === null) {
        readBlocked = false;
        reportStorageRecovered(owner, storageKey, "read");
        return {};
      }
      const parsed: unknown = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Saved draft record has an invalid root value.");
      }
      const out: Record<string, Draft> = {};
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        const d = value as Partial<Draft> | null;
        if (!d || typeof d !== "object" || typeof d.ms !== "number" || typeof d.ts !== "number") continue;
        if (!Number.isFinite(d.ms) || d.ms < 0 || now - d.ts > MAX_DRAFT_AGE_MS) continue;
        out[key] = { answer: d.answer, ms: d.ms, ts: d.ts };
      }
      readBlocked = false;
      reportStorageRecovered(owner, storageKey, "read");
      return out;
    } catch (error) {
      reportReadFailure(error);
      return {};
    }
  }

  function retryPendingWrite(): boolean {
    if (readBlocked || pendingWrite === undefined || typeof window === "undefined") return false;
    try {
      if (pendingWrite === null) window.localStorage.removeItem(storageKey);
      else window.localStorage.setItem(storageKey, pendingWrite);
      pendingWrite = undefined;
      reportStorageRecovered(owner, storageKey, "write");
      return true;
    } catch (error) {
      reportStorageFailure({ owner, key: storageKey, operation: "write", error, retry: retryPendingWrite });
      return false;
    }
  }

  function write(map: Record<string, Draft>): boolean {
    if (readBlocked || typeof window === "undefined") return false;
    let serialized: string | null;
    try {
      const entries = Object.entries(map).sort(([, a], [, b]) => b.ts - a.ts).slice(0, MAX_DRAFTS);
      serialized = entries.length === 0 ? null : JSON.stringify(Object.fromEntries(entries));
    } catch (error) {
      reportStorageFailure({ owner, key: storageKey, operation: "serialize", error });
      return false;
    }
    try {
      if (serialized === null) window.localStorage.removeItem(storageKey);
      else window.localStorage.setItem(storageKey, serialized);
      pendingWrite = undefined;
      reportStorageRecovered(owner, storageKey, "write");
      return true;
    } catch (error) {
      pendingWrite = serialized;
      reportStorageFailure({ owner, key: storageKey, operation: "write", error, retry: retryPendingWrite });
      return false;
    }
  }

  return {
    storageKey,
    get<T = unknown>(key: string): Draft<T> | undefined {
      return read()[key] as Draft<T> | undefined;
    },
    save<T>(key: string, input: { answer: T; ms: number }, now = Date.now()) {
      const map = read(now);
      if (readBlocked) return false;
      const ms = Math.max(0, Math.round(input.ms));
      if (isEmptyAnswer(input.answer) && ms < MIN_RESUMABLE_MS) delete map[key];
      else map[key] = { answer: input.answer, ms, ts: now };
      return write(map);
    },
    clear(key: string) {
      const map = read();
      if (readBlocked || !(key in map)) return false;
      delete map[key];
      return write(map);
    },
    clearAll() {
      if (readBlocked || typeof window === "undefined") return false;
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
    },
    count: () => Object.keys(read()).length,
  };
}
