// app/platform/useViewHistory.ts
//
// Makes the browser's Back / Forward buttons walk through a page's in-app views.
// Call it right after the page's view state:
//
//   const [view, setView] = useState<View>({ kind: "overview" });
//   useViewHistory(view, setView, { kind: "overview" });
//
// The rules live in shared/studies/view-history.ts (shared with other apps). Views must be small
// plain objects. A page that changes its view with setView needs nothing else.

import { useEffect, useRef } from "react";
import { createViewHistory } from "../../../shared/studies/view-history";

const KEY = "__limitlessView";

export function useViewHistory<V>(view: V, setView: (view: V) => void, initial: V) {
  const history = useRef<ReturnType<typeof createViewHistory<V>> | null>(null);

  // Listen for Back / Forward for as long as the page is open.
  useEffect(() => {
    const created = createViewHistory<V>({ key: KEY, initial, onRestore: setView });
    history.current = created;
    const detach = created.attach();
    return () => {
      detach();
      history.current = null;
    };
    // initial and setView are fixed for the life of the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Record each new view. Must come after the effect above, which creates `history`.
  useEffect(() => {
    history.current?.sync(view);
  }, [view]);
}
