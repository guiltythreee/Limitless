// shared/studies/view-history.ts
//
// Makes the browser's Back / Forward buttons walk through a page's in-app views (a course's
// Bookmarks, Attempt history, a chapter, the exam...) instead of leaving the page.
//
// Many pages keep their current view in memory only. Changing it never touches the browser history,
// so Back jumps straight out to whatever page came before. The Metallurgy hub and Bookkeys fixed
// this for themselves with the same idea used here: record each new view as a history entry (same
// URL, the view stored in the entry's state), and restore the view when the entry is revisited.
//
// Pure logic, no React and no framework: every app wires it with a few lines (see each app's
// useViewHistory hook). Views must be small plain objects (they are stored with structured clone).

export type ViewHistoryOptions<V> = {
  /** Key inside history.state that holds the view, e.g. "__limitlessView". */
  key: string;
  /** The view a page starts on, and the one shown when Back reaches an entry we did not create. */
  initial: V;
  /** Called when Back / Forward lands on an entry: show this view. */
  onRestore: (view: V) => void;
  /** Tests pass a jsdom window. */
  win?: Window;
};

export function createViewHistory<V>(options: ViewHistoryOptions<V>) {
  const { key, initial, onRestore } = options;
  const win = () => options.win ?? window;
  const signature = (view: V) => JSON.stringify(view);

  // Signature of the view the current history entry stands for.
  let current = signature(initial);

  const onPop = (event: PopStateEvent) => {
    const saved = (event.state as Record<string, unknown> | null)?.[key];
    const next = (saved === undefined ? initial : saved) as V;
    current = signature(next);
    onRestore(next);
  };

  return {
    /** Start listening for Back / Forward. Returns the function that stops it. */
    attach(): () => void {
      const w = win();
      w.addEventListener("popstate", onPop);
      return () => w.removeEventListener("popstate", onPop);
    },

    /**
     * Tell it which view is showing now. A new view adds one history entry; repeating the current
     * view, or showing a view that was just restored, adds none. Keeps everything else on the entry
     * (the Next.js router stores its own state there).
     */
    sync(view: V): void {
      const next = signature(view);
      if (next === current) return;
      try {
        const w = win();
        w.history.pushState({ ...(w.history.state ?? {}), [key]: view }, "", w.location.href);
        current = next;
      } catch {
        /* a view that cannot be stored just is not recorded; the page keeps working */
      }
    },
  };
}
