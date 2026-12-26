import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../worker.js";

const wranglerConfig = JSON.parse(readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8"));
const codeExecutionLimiter = wranglerConfig.ratelimits?.find(binding => binding.name === "CODE_EXECUTION_RATE_LIMITER");
assert.deepEqual(codeExecutionLimiter?.simple, { limit: 60, period: 60 }, "Wrangler config declares the bounded native code-execution rate limiter");
const originalFetch = globalThis.fetch;
const originalCaches = globalThis.caches;
const request = (path, method = "GET") => new Request("https://limitless.example" + path, { method });
const TEST_USER_ID = "00000000-0000-4000-8000-000000000123";
const executionRequest = (path, method = "GET", body = null, origin = "https://limitless.example", token = "test-access-token") => {
  const headers = { Origin: origin, "Sec-Fetch-Site": origin === "https://limitless.example" ? "same-origin" : "cross-site", Authorization: token ? "Bearer " + token : "" };
  if (body != null) headers["Content-Type"] = "application/json";
  return new Request("https://limitless.example" + path, { method, headers, ...(body == null ? {} : { body }) });
}
const executionEnv = (base, limiter = { limit: async () => ({ success: true }) }) => ({
  JUDGE0_BASE_URL: base,
  SUPABASE_URL: "https://project.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test",
  CODE_EXECUTION_RATE_LIMITER: limiter
});
function setAuthenticatedFetch(upstream, authStatus = 200) {
  globalThis.fetch = async (url, options = {}) => {
    if (String(url) === "https://project.supabase.co/auth/v1/user") {
      assert.equal(options.headers?.apikey, "sb_publishable_test");
      assert.match(options.headers?.Authorization || "", /^Bearer /);
      return new Response(authStatus === 200 ? JSON.stringify({ id: TEST_USER_ID }) : "invalid session", {
        status: authStatus,
        headers: { "Content-Type": "application/json" }
      });
    }
    return upstream(url, options);
  };
}
async function test(name, fn) {
  try { await fn(); process.stdout.write("PASS " + name + "\n"); }
  catch (error) { process.stderr.write("FAIL " + name + "\n" + (error.stack || error) + "\n"); process.exitCode = 1; }
  finally { globalThis.fetch = originalFetch; if (originalCaches === undefined) delete globalThis.caches; else globalThis.caches = originalCaches; }
}
await test("fetches a standard Codeforces statement through the bounded same-origin route", async () => {
  let called = "";
  globalThis.fetch = async (url, options) => { called = String(url); assert.ok(options.signal); return new Response("<div class='problem-statement'>statement</div>", { headers: { "Content-Length": "50" } }); };
  const response = await worker.fetch(request("/api/codeforces-problem/4/A"), {});
  assert.equal(response.status, 200);
  assert.match(called, /codeforces\.com\/problemset\/problem\/4\/A$/);
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.match(await response.text(), /problem-statement/);
});
await test("does not follow redirects from Codeforces problem pages", async () => {
  let options;
  globalThis.fetch = async (_url, requestOptions) => {
    options = requestOptions;
    return new Response(null, { status: 302, headers: { Location: "https://evil.example/payload" } });
  };
  const response = await worker.fetch(request("/api/codeforces-problem/4/A"), {});
  assert.equal(options.redirect, "manual");
  assert.equal(response.status, 502);
});
await test("routes gym problems to the gym statement URL", async () => {
  let called = "";
  globalThis.fetch = async url => { called = String(url); return new Response("<div class='problem-statement'>gym</div>"); };
  const response = await worker.fetch(request("/api/codeforces-problem/100001/A1"), {});
  assert.equal(response.status, 200);
  assert.match(called, /codeforces\.com\/gym\/100001\/problem\/A1$/);
});
await test("rejects invalid problem identifiers without an upstream request", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("unexpected"); };
  const response = await worker.fetch(request("/api/codeforces-problem/not-an-id/A"), {});
  assert.equal(response.status, 404);
  assert.equal(calls, 0);
});
await test("allows only GET for statement retrieval", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("unexpected"); };
  const response = await worker.fetch(request("/api/codeforces-problem/4/A", "POST"), {});
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
  assert.equal(calls, 0);
});
await test("maps upstream missing problems to 404", async () => {
  globalThis.fetch = async () => new Response("not found", { status: 404 });
  const response = await worker.fetch(request("/api/codeforces-problem/4/Z"), {});
  assert.equal(response.status, 404);
});
await test("rejects oversized and malformed upstream statement bodies", async () => {
  globalThis.fetch = async () => new Response("x".repeat(1_500_001), { headers: { "Content-Length": "1500001" } });
  const oversized = await worker.fetch(request("/api/codeforces-problem/4/A"), {});
  assert.equal(oversized.status, 502);
  globalThis.fetch = async () => new Response("<html>not a statement</html>");
  const malformed = await worker.fetch(request("/api/codeforces-problem/4/A"), {});
  assert.equal(malformed.status, 502);
});
await test("statement cache failures do not break a successful fetch", async () => {
  globalThis.caches = { default: { async match() { throw new Error("cache unavailable"); }, async put() { throw new Error("cache unavailable"); } } };
  globalThis.fetch = async () => new Response("<div class='problem-statement'>statement</div>");
  const response = await worker.fetch(request("/api/codeforces-problem/4/A"), {});
  assert.equal(response.status, 200);
});

await test("fetches an allowlisted Codeforces statement image through the same-origin asset route", async () => {
  let called = "";
  globalThis.fetch = async (url, options) => {
    called = String(url);
    assert.equal(options.redirect, "manual");
    return new Response(Uint8Array.from([137, 80, 78, 71]), { headers: { "Content-Type": "image/png", "Content-Length": "4" } });
  };
  const asset = "https://espresso.codeforces.com/example.png";
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent(asset)), {});
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /image\/png/);
  assert.equal((await response.arrayBuffer()).byteLength, 4);
  assert.equal(called, asset);
});
await test("rejects credential-bearing and oversized Codeforces image URLs", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("unexpected"); };
  for (const value of ["https://user:pass@codeforces.com/image.png", "https://codeforces.com/" + "a".repeat(2050)]) {
    const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent(value)), {});
    assert.equal(response.status, 400);
  }
  assert.equal(calls, 0);
});

await test("rejects non-Codeforces image hosts without making an upstream request", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("unexpected"); };
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent("https://evil.example/image.png")), {});
  assert.equal(response.status, 400);
  assert.equal(calls, 0);
});
await test("rejects non-image content from an otherwise allowed host", async () => {
  globalThis.fetch = async () => new Response("not an image", { headers: { "Content-Type": "text/html" } });
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent("https://codeforces.com/image")), {});
  assert.equal(response.status, 415);
});
await test("rejects image downloads larger than one MiB", async () => {
  globalThis.fetch = async () => new Response("x", { headers: { "Content-Type": "image/png", "Content-Length": String(1024 * 1024 + 1) } });
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent("https://codeforces.com/image.png")), {});
  assert.equal(response.status, 502);
});


await test("online execution reports disabled until an owner-configured HTTPS endpoint exists", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("unexpected"); };
  const config = await worker.fetch(executionRequest("/api/code-execution/config"), {});
  assert.deepEqual(await config.json(), { available: false });
  const payload = JSON.stringify({ source_code: "int main(){}", language_id: 54, compiler_options: "-std=gnu++17", stdin: "" });
  const submission = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), {});
  assert.equal(submission.status, 503);
  assert.equal(calls, 0);
});

await test("online execution accepts only valid owner-configured HTTPS endpoint bases", async () => {
  for (const invalid of ["http://judge0.example", "https://user:pass@judge0.example", "https://judge0.example/api?token=secret", "https://judge0.example/api#fragment"]) {
    const response = await worker.fetch(executionRequest("/api/code-execution/config"), { JUDGE0_BASE_URL: invalid });
    assert.deepEqual(await response.json(), { available: false }, invalid);
  }
  const valid = await worker.fetch(executionRequest("/api/code-execution/config"), { JUDGE0_BASE_URL: "https://judge0.example/api/v1/" });
  assert.deepEqual(await valid.json(), { available: true });
});

await test("online execution rejects missing or invalid Supabase sessions before rate limiting", async () => {
  let upstreamCalls = 0;
  const limiterCalls = [];
  const env = executionEnv("https://judge0.example", { async limit(input) { limiterCalls.push(input); return { success: true }; } });
  setAuthenticatedFetch(async () => { upstreamCalls++; return new Response("unexpected"); }, 200);
  const payload = JSON.stringify({ source_code: "int main(){}", language_id: 54, stdin: "" });
  const missing = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload, "https://limitless.example", ""), env);
  assert.equal(missing.status, 401);
  setAuthenticatedFetch(async () => { upstreamCalls++; return new Response("unexpected"); }, 401);
  const invalid = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), env);
  assert.equal(invalid.status, 401);
  assert.equal(limiterCalls.length, 0);
  assert.equal(upstreamCalls, 0);
});

await test("configured online execution proxies bounded GNU++17 source to the configured base URL", async () => {
  let called = "";
  let init;
  setAuthenticatedFetch(async (url, options) => {
    called = String(url); init = options;
    return new Response(JSON.stringify({ token: "abc-123" }), { status: 201, headers: { "Content-Type": "application/json" } });
  });
  const payload = { source_code: "int main(){return 0;}", language_id: 54, compiler_options: "-std=gnu++17", stdin: "42", cpu_time_limit: 99, memory_limit: 999999 };
  const response = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", JSON.stringify(payload)), executionEnv("https://judge0.example/api/v1"));
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { token: "abc-123" });
  assert.equal(called, "https://judge0.example/api/v1/submissions?base64_encoded=false&wait=false");
  assert.equal(init.method, "POST");
  assert.equal(init.redirect, "error");
  assert.deepEqual(JSON.parse(init.body), {
    source_code: payload.source_code, language_id: 54, compiler_options: "-std=gnu++17", stdin: "42",
    cpu_time_limit: 2, cpu_extra_time: 1, memory_limit: 256000
  });
});

await test("configured online execution polls only the token path and returns bounded result fields", async () => {
  let called = "";
  let init;
  let limitInput;
  setAuthenticatedFetch(async (url, options) => {
    called = String(url); init = options;
    return new Response(JSON.stringify({ token: "abc-123", stdout: "42", stderr: "", compile_output: null, status: { id: 3, description: "Accepted" }, exit_code: 0, time: "0.01", memory: 1024 }), { headers: { "Content-Type": "application/json" } });
  });
  const limiter = { async limit(input) { limitInput = input; return { success: true }; } };
  const response = await worker.fetch(executionRequest("/api/code-execution/submissions/abc-123"), executionEnv("https://judge0.example/api/v1", limiter));
  assert.equal(response.status, 200);
  assert.equal(called, "https://judge0.example/api/v1/submissions/abc-123?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token,exit_code");
  assert.equal(init.redirect, "error");
  assert.deepEqual(limitInput, { key: TEST_USER_ID, delta: 1 }, "polls consume one unit against the authenticated learner's allowance");
  assert.deepEqual(await response.json(), { token: "abc-123", stdout: "42", stderr: "", compile_output: null, status: { id: 3, description: "Accepted" }, exit_code: 0, time: "0.01", memory: 1024 });
});

await test("online execution rate-limits by authenticated learner and fails closed when protection is missing", async () => {
  let upstreamCalls = 0;
  const attempts = [];
  setAuthenticatedFetch(async () => {
    upstreamCalls++;
    return new Response(JSON.stringify({ token: "abc-123" }), { status: 201, headers: { "Content-Type": "application/json" } });
  });
  const limiter = { async limit(input) { attempts.push(input); return { success: attempts.length <= 2 }; } };
  const env = executionEnv("https://judge0.example", limiter);
  const payload = JSON.stringify({ source_code: "int main(){}", language_id: 54, stdin: "" });
  const first = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), env);
  assert.equal(first.status, 201);
  assert.deepEqual(attempts[0], { key: TEST_USER_ID, delta: 10 });
  const poll = await worker.fetch(executionRequest("/api/code-execution/submissions/abc-123"), env);
  assert.equal(poll.status, 200);
  assert.deepEqual(attempts[1], { key: TEST_USER_ID, delta: 1 });
  const limited = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), env);
  assert.equal(limited.status, 429);
  assert.equal(upstreamCalls, 2, "a rate-limited request never reaches the upstream execution service");

  const noBinding = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), {
    JUDGE0_BASE_URL: "https://judge0.example",
    SUPABASE_URL: "https://project.supabase.co",
    SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test"
  });
  assert.equal(noBinding.status, 503);
  assert.equal(upstreamCalls, 2);
});

await test("online execution bounds streaming request bodies before buffering them", async () => {
  let calls = 0;
  let cancelled = false;
  let secondChunkPulled = false;
  setAuthenticatedFetch(async () => { calls++; return new Response("unexpected"); });
  const limit = 100_000 + 1_000_000 + 4096;
  let chunks = 0;
  const body = new ReadableStream({
    pull(controller) {
      if (chunks++ === 0) controller.enqueue(new Uint8Array(limit + 1));
      else {
        secondChunkPulled = true;
        controller.enqueue(new Uint8Array(1));
        controller.close();
      }
    },
    cancel() { cancelled = true; },
  }, { highWaterMark: 0 });
  const streamingRequest = new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST",
    headers: {
      Origin: "https://limitless.example",
      "Sec-Fetch-Site": "same-origin",
      Authorization: "Bearer test-access-token",
      "Content-Type": "application/json",
    },
    body,
    duplex: "half",
  });
  const response = await worker.fetch(streamingRequest, executionEnv("https://judge0.example"));
  assert.equal(response.status, 413);
  assert.equal(calls, 0);
  assert.equal(cancelled, true);
  assert.equal(secondChunkPulled, false, "the oversized stream is cancelled before another chunk is read");
});

await test("online execution rejects cross-origin requests and unsupported languages before upstream access", async () => {
  let calls = 0;
  setAuthenticatedFetch(async () => { calls++; return new Response("unexpected"); });
  const env = executionEnv("https://judge0.example");
  const payload = JSON.stringify({ source_code: "print(1)", language_id: 71, stdin: "" });
  const crossOrigin = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload, "https://evil.example"), env);
  assert.equal(crossOrigin.status, 403);
  const unsupported = await worker.fetch(executionRequest("/api/code-execution/submissions", "POST", payload), env);
  assert.equal(unsupported.status, 400);
  assert.equal(calls, 0);
});
await test("does not follow redirects from Codeforces image hosts", async () => {
  globalThis.fetch = async (_url, options) => {
    assert.equal(options.redirect, "manual");
    return new Response(null, { status: 302, headers: { Location: "https://evil.example/payload.png" } });
  };
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent("https://codeforces.com/image.png")), {});
  assert.equal(response.status, 502);
});
