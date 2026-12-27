"use client";

import { useEffect, useState } from "react";

type FetchOptions = {
  signal?: AbortSignal;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
};

/** Fetch explicitly selected public text assets with a bounded request/body-read lifetime. */
export async function fetchPublicTextFiles(
  urls: readonly string[],
  labels: readonly string[],
  options: FetchOptions = {},
): Promise<string[]> {
  if (!Array.isArray(urls) || urls.length === 0 || urls.some((url) => typeof url !== "string" || !url)) {
    throw new TypeError("At least one public text URL is required.");
  }
  if (!Array.isArray(labels) || labels.length !== urls.length || labels.some((label) => typeof label !== "string" || !label.trim())) {
    throw new TypeError("Every public text URL needs a descriptive label.");
  }
  const timeoutMs = options.timeoutMs ?? 15_000;
  if (!Number.isInteger(timeoutMs) || timeoutMs <= 0) {
    throw new TypeError("The public text request timeout must be a positive integer.");
  }
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required.");

  const controller = new AbortController();
  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  const abortFromCaller = () => controller.abort();
  if (options.signal?.aborted) controller.abort();
  else options.signal?.addEventListener("abort", abortFromCaller, { once: true });

  try {
    return await Promise.all(urls.map(async (url, index) => {
      const label = labels[index];
      let response: Response;
      try {
        response = await fetchImpl(url, { signal: controller.signal });
      } catch (reason) {
        if (timedOut) throw new Error("The selected paper sources timed out. Check your connection and retry.");
        throw reason;
      }
      if (!response.ok) {
        try { await response.body?.cancel(); } catch { /* The status is sufficient to report the failed source. */ }
        throw new Error("The " + label + " could not be loaded (HTTP " + response.status + ").");
      }
      try {
        return await response.text();
      } catch (reason) {
        if (timedOut) throw new Error("The selected paper sources timed out while reading. Check your connection and retry.");
        throw new Error("The " + label + " response could not be read.");
      }
    }));
  } catch (reason) {
    controller.abort();
    if (timedOut) throw new Error("The selected paper sources timed out. Check your connection and retry.");
    throw reason;
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abortFromCaller);
  }
}

/**
 * Loads a small set of public course files. A failed request can be retried
 * explicitly or after the browser reports that connectivity has returned.
 * The online event is only a retry hint; the request remains authoritative.
 */
export function useRetryableTextFiles(
  urls: readonly string[],
  labels: readonly string[],
  enabled = true,
) {
  const key = JSON.stringify([urls, labels]);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<{
    key: string;
    texts: string[];
    loading: boolean;
    error: string;
  }>({ key: "", texts: [], loading: true, error: "" });

  useEffect(() => {
    if (!enabled) {
      setState({ key, texts: [], loading: false, error: "" });
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    const [requestUrls, requestLabels] = JSON.parse(key) as [string[], string[]];
    setState({ key, texts: [], loading: true, error: "" });
    fetchPublicTextFiles(requestUrls, requestLabels, { signal: controller.signal })
      .then((texts) => {
        if (!cancelled) setState({ key, texts, loading: false, error: "" });
      })
      .catch((reason: unknown) => {
        if (cancelled) return;
        setState({
          key,
          texts: [],
          loading: false,
          error: reason instanceof Error ? reason.message : "The selected paper sources could not be loaded. Retry.",
        });
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [key, enabled, attempt]);

  const error = state.key === key ? state.error : "";
  useEffect(() => {
    if (!enabled || !error || typeof window === "undefined") return;
    const retryOnReconnect = () => setAttempt((current) => current + 1);
    window.addEventListener("online", retryOnReconnect);
    return () => window.removeEventListener("online", retryOnReconnect);
  }, [enabled, error]);

  return {
    texts: state.key === key ? state.texts : [],
    loading: enabled && (state.key !== key || state.loading),
    error,
    retry: () => setAttempt((current) => current + 1),
  };
}
