import { useEffect, useRef, useState } from "react";
import type { TopicLesson } from "./course-lessons";

/** Loads lessons once, the first time a content screen is opened. `null` while loading. */
export function useCourseLessons(load: () => Promise<TopicLesson[]>, enabled: boolean) {
  const [items, setItems] = useState<TopicLesson[] | null>(null);
  const [error, setError] = useState("");
  const started = useRef(false);
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    if (!enabled || started.current) return;
    started.current = true;
    let cancelled = false;
    loadRef.current()
      .then((result) => { if (!cancelled) setItems(result); })
      .catch(() => { if (!cancelled) { setError("Could not load the course content."); setItems([]); } });
    return () => { cancelled = true; };
  }, [enabled]);

  return { items, error };
}
