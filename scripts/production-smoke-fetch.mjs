export const PRODUCTION_SMOKE_REQUEST_TIMEOUT_MS = 15_000;

export function createFetchWithTimeout(fetchImpl = fetch, timeoutMs = PRODUCTION_SMOKE_REQUEST_TIMEOUT_MS) {
  if (typeof fetchImpl !== "function") throw new TypeError("A fetch implementation is required.");
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1) throw new RangeError("The request timeout must be a positive integer.");
  return (url, options = {}) => fetchImpl(url, {
    ...options,
    signal: AbortSignal.timeout(timeoutMs),
  });
}
