import { useEffect, useState } from "react";
import type { TopicLesson } from "./course-lessons";

/** Loads lessons on first entry and exposes an explicit retry after a failed request. */
export function useCourseLessons(load: () => Promise<TopicLesson[]>, enabled: boolean) {
  const [items, setItems] = useState<TopicLesson[] | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    setError("");
    load()
      .then((result) => { if (!cancelled) setItems(result); })
      .catch(() => { if (!cancelled) { setError("Could not load the course content."); setItems([]); } });
    return () => { cancelled = true; };
  }, [enabled, attempt]);

  const retry = () => {
    setItems(null);
    setError("");
    setAttempt((current) => current + 1);
  };

  return { items, error, retry };
}
