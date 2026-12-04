// app/platform/useQuestionDraft.ts
//
// Connects a quiz player to a draft store. The player keeps owning its own answer state and
// stopwatch; this hook only says WHEN to restore, save and clear:
//
//   open a question       -> restore its draft (answer + elapsed time), if any
//   answer changes        -> save
//   leave the question / tab hidden / page closing -> save (so the clock is kept)
//   question submitted    -> clear (a submitted answer is an attempt, not a draft)
//
// IMPORTANT: call this hook AFTER the effect that resets the stopwatch for a new question,
// so a restored elapsed time is not overwritten by that reset (effects run in call order).

import { useEffect, useRef } from "react";
import type { DraftStore } from "./course-drafts";

type Options<T> = {
  store: DraftStore;
  /** Question key, e.g. "ch3-q7". Undefined while nothing is on screen. */
  key: string | undefined;
  /** True once the question has been answered/revealed: nothing left to resume. */
  locked: boolean;
  /** The current unsent answer (JSON-serialisable). */
  answer: T;
  /** The player's own stopwatch reading, in ms. */
  getElapsedMs: () => number;
  /** Put a restored answer and elapsed time back into the player. */
  restore: (draft: { answer: T; ms: number }) => void;
};

export function useQuestionDraft<T>(options: Options<T>) {
  // Always-current values for event handlers.
  const current = useRef(options);
  current.current = options;
  // What was true at the previous commit, for cleanup (which runs after the next render).
  const previous = useRef<{ key: string | undefined; locked: boolean; answer: T } | null>(null);
  const answerSig = JSON.stringify(options.answer ?? null);
  const lastKey = useRef<string | undefined>(undefined);

  // Open / leave a question.
  useEffect(() => {
    const { store, key, locked } = current.current;
    if (!key) return;
    if (locked) {
      store.clear(key);
      return;
    }
    const draft = store.get<T>(key);
    if (draft) current.current.restore({ answer: draft.answer, ms: draft.ms });

    const flush = () => {
      const c = current.current;
      if (c.key !== key || c.locked) return;
      c.store.save(key, { answer: c.answer, ms: c.getElapsedMs() });
    };
    const onHide = () => { if (document.hidden) flush(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
      // Leaving: save what was on screen at the previous commit, unless it was submitted.
      const p = previous.current;
      if (p && p.key === key && !p.locked) store.save(key, { answer: p.answer, ms: current.current.getElapsedMs() });
    };
  }, [options.key, options.locked]);

  // Answer changed while the question is open.
  useEffect(() => {
    const { store, key, locked, answer, getElapsedMs } = current.current;
    // The first run for a question only mirrors what restore() just put back.
    if (lastKey.current !== key) {
      lastKey.current = key;
      return;
    }
    if (!key || locked) return;
    store.save(key, { answer, ms: getElapsedMs() });
  }, [answerSig, options.key]); // re-runs on a question change too, so the 'first run' marker stays correct

  // Remember this commit's values for the next cleanup. Must stay the LAST effect.
  useEffect(() => {
    previous.current = { key: options.key, locked: options.locked, answer: options.answer };
  });
}
