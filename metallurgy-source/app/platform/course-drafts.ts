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

export type Draft<T = unknown> = { answer: T; ms: number; ts: number };

export const MAX_DRAFTS = 100;
export const MAX_DRAFT_AGE_MS = 30 * 86_400_000;
/** Time on the clock below which a question with no answer is not worth resuming. */
export const MIN_RESUMABLE_MS = 3000;

const isEmptyAnswer = (a: unknown) =>
  a === undefined || a === null || a === "" || (Array.isArray(a) && a.length === 0);

export type DraftStore = ReturnType<typeof createDraftStore>;

export function createDraftStore(storageKey: string) {
  function read(now = Date.now()): Record<string, Draft> {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return {};
      const parsed: unknown = JSON.parse(raw);
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const out: Record<string, Draft> = {};
      for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
        const d = value as Partial<Draft> | null;
        if (!d || typeof d !== "object" || typeof d.ms !== "number" || typeof d.ts !== "number") continue;
        if (!Number.isFinite(d.ms) || d.ms < 0 || now - d.ts > MAX_DRAFT_AGE_MS) continue;
        out[key] = { answer: d.answer, ms: d.ms, ts: d.ts };
      }
      return out;
    } catch {
      return {};
    }
  }

  function write(map: Record<string, Draft>) {
    try {
      const entries = Object.entries(map).sort(([, a], [, b]) => b.ts - a.ts).slice(0, MAX_DRAFTS);
      if (entries.length === 0) window.localStorage.removeItem(storageKey);
      else window.localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(entries)));
    } catch {
      /* storage unavailable: drafts simply do not persist */
    }
  }

  return {
    storageKey,

    get<T = unknown>(key: string): Draft<T> | undefined {
      return read()[key] as Draft<T> | undefined;
    },

    /** Saves a draft, or removes it when there is nothing worth resuming. */
    save<T>(key: string, input: { answer: T; ms: number }, now = Date.now()) {
      const map = read(now);
      const ms = Math.max(0, Math.round(input.ms));
      if (isEmptyAnswer(input.answer) && ms < MIN_RESUMABLE_MS) delete map[key];
      else map[key] = { answer: input.answer, ms, ts: now };
      write(map);
    },

    clear(key: string) {
      const map = read();
      if (!(key in map)) return;
      delete map[key];
      write(map);
    },

    clearAll() {
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
    },

    count: () => Object.keys(read()).length,
  };
}
