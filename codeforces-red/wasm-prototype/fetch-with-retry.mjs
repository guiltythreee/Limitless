const RETRYABLE_STATUS = new Set([408, 425, 429, 500, 502, 503, 504]);
const DEFAULT_ATTEMPTS = 3;
const DEFAULT_DELAY_MS = 250;

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Retry immutable upstream reads only for transient HTTP/network failures.
 * Content/hash validation remains the caller's responsibility and is never retried.
 */
export async function fetchWithRetry(url, init = {}, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const wait = options.wait ?? sleep;
  const maxAttempts = options.maxAttempts ?? DEFAULT_ATTEMPTS;
  const baseDelayMs = options.baseDelayMs ?? DEFAULT_DELAY_MS;
  const timeoutMs = options.timeoutMs ?? 120000;
  const failureLabel = options.failureLabel ?? "Upstream fetch";

  if (!Number.isInteger(maxAttempts) || maxAttempts < 1) {
    throw new RangeError("maxAttempts must be a positive integer");
  }

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let response;
    try {
      const requestInit = timeoutMs > 0
        ? { ...init, signal: AbortSignal.timeout(timeoutMs) }
        : init;
      response = await fetchImpl(url, requestInit);
    } catch (error) {
      if (attempt === maxAttempts) {
        throw new Error(`${failureLabel} failed after ${attempt} ${attempt === 1 ? "attempt" : "attempts"}: ${url}`, { cause: error });
      }
      await wait(baseDelayMs * attempt);
      continue;
    }

    if (response.ok) return response;

    if (!RETRYABLE_STATUS.has(response.status) || attempt === maxAttempts) {
      throw new Error(`${failureLabel} failed (${response.status}) after ${attempt} ${attempt === 1 ? "attempt" : "attempts"}: ${url}`);
    }

    const retryAfter = Number(response.headers?.get?.("retry-after"));
    const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
      ? Math.min(5000, retryAfter * 1000)
      : baseDelayMs * attempt;
    await wait(delayMs);
  }

  throw new Error(`${failureLabel} exhausted retries: ${url}`);
}
