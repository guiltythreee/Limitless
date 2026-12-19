import { useEffect, useRef, useState } from "react";
import type { TopicLesson } from "./course-lessons";
import { CourseLessonsLoadError } from "./course-lessons";

/** Loads on first entry, preserves partial results, and retries on demand/reconnect. */
export function useCourseLessons(load: () => Promise<TopicLesson[]>, enabled: boolean) {
  const [items, setItems] = useState<TopicLesson[] | null>(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const loadRef = useRef(load);
  loadRef.current = load;

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    loadRef.current()
      .then((result) => { if (!cancelled) { setItems(result); setError(""); } })
      .catch((reason: unknown) => {
        if (cancelled) return;
        if (reason instanceof CourseLessonsLoadError) {
          setItems(reason.items);
          setError(reason.message);
        } else {
          setItems([]);
          setError("Could not load the course content. Check your connection and retry.");
        }
      });
    return () => { cancelled = true; };
  }, [enabled, attempt]);

  useEffect(() => {
    if (!enabled || !error || typeof window === "undefined") return;
    const retryOnReconnect = () => setAttempt((current) => current + 1);
    window.addEventListener("online", retryOnReconnect);
    return () => window.removeEventListener("online", retryOnReconnect);
  }, [enabled, error]);

  const retry = () => setAttempt((current) => current + 1);
  return { items, error, retry };
}
