import test from "node:test";
import assert from "node:assert/strict";
import { fetchWithRetry } from "../fetch-with-retry.mjs";

test("retries a transient 503 and returns the successful response", async () => {
  let attempts = 0;
  const delays = [];
  const response = await fetchWithRetry("https://example.test/pinned-source", {}, {
    fetchImpl: async () => {
      attempts += 1;
      return attempts === 1
        ? new Response("temporarily unavailable", { status: 503 })
        : new Response("pinned bytes", { status: 200 });
    },
    wait: async (milliseconds) => delays.push(milliseconds),
    timeoutMs: 0,
      failureLabel: "Pinned source fetch",
  });
  assert.equal(attempts, 2);
  assert.deepEqual(delays, [250]);
  assert.equal(await response.text(), "pinned bytes");
});

test("retries transient network errors with bounded backoff", async () => {
  let attempts = 0;
  const delays = [];
  const response = await fetchWithRetry("https://example.test/network", {}, {
    fetchImpl: async () => {
      attempts += 1;
      if (attempts < 3) throw new TypeError("temporary socket failure");
      return new Response("ok", { status: 200 });
    },
    wait: async (milliseconds) => delays.push(milliseconds),
    timeoutMs: 0,
      failureLabel: "Pinned source fetch",
  });
  assert.equal(response.status, 200);
  assert.equal(attempts, 3);
  assert.deepEqual(delays, [250, 500]);
});

test("does not retry permanent HTTP failures", async () => {
  let attempts = 0;
  await assert.rejects(
    fetchWithRetry("https://example.test/missing", {}, {
      fetchImpl: async () => {
        attempts += 1;
        return new Response("not found", { status: 404 });
      },
      wait: async () => {},
      timeoutMs: 0,
      failureLabel: "Pinned source fetch",
    }),
    /Pinned source fetch failed \(404\) after 1 attempt/,
  );
  assert.equal(attempts, 1);
});

test("caps retries for persistent upstream 503 responses", async () => {
  let attempts = 0;
  const delays = [];
  await assert.rejects(
    fetchWithRetry("https://example.test/unavailable", {}, {
      fetchImpl: async () => {
        attempts += 1;
        return new Response("unavailable", { status: 503 });
      },
      wait: async (milliseconds) => delays.push(milliseconds),
      timeoutMs: 0,
      failureLabel: "Pinned source fetch",
    }),
    /Pinned source fetch failed \(503\) after 3 attempts/,
  );
  assert.equal(attempts, 3);
  assert.deepEqual(delays, [250, 500]);
});

test("respects Retry-After while capping the delay", async () => {
  let attempts = 0;
  const delays = [];
  await fetchWithRetry("https://example.test/rate-limited", {}, {
    fetchImpl: async () => {
      attempts += 1;
      return attempts === 1
        ? new Response("slow down", { status: 429, headers: { "retry-after": "30" } })
        : new Response("ok", { status: 200 });
    },
    wait: async (milliseconds) => delays.push(milliseconds),
    timeoutMs: 0,
      failureLabel: "Pinned source fetch",
  });
  assert.deepEqual(delays, [5000]);
});
