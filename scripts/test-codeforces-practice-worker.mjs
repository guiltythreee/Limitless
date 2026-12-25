import assert from "node:assert/strict";
import worker from "../worker.js";

const originalFetch = globalThis.fetch;
const originalCaches = globalThis.caches;
const request = (path, method = "GET") => new Request("https://limitless.example" + path, { method });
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
await test("does not follow redirects from Codeforces image hosts", async () => {
  globalThis.fetch = async (_url, options) => {
    assert.equal(options.redirect, "manual");
    return new Response(null, { status: 302, headers: { Location: "https://evil.example/payload.png" } });
  };
  const response = await worker.fetch(request("/api/codeforces-problem-asset?url=" + encodeURIComponent("https://codeforces.com/image.png")), {});
  assert.equal(response.status, 502);
});


await test("proxies bounded GNU++17 submissions through the same-origin Worker without browser CORS", async () => {
  let called = "";
  let init;
  globalThis.fetch = async (url, options) => {
    called = String(url);
    init = options;
    return new Response(JSON.stringify({ token: "abc-123" }), { status: 201, headers: { "Content-Type": "application/json" } });
  };
  const payload = { source_code: "int main(){return 0;}", language_id: 54, compiler_options: "-std=gnu++17", stdin: "42", cpu_time_limit: 99, memory_limit: 999999 };
  const result = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://limitless.example", "Content-Type": "application/json" }, body: JSON.stringify(payload),
  }), {});
  assert.equal(result.status, 201);
  assert.deepEqual(await result.json(), { token: "abc-123" });
  assert.equal(called, "https://ce.judge0.com/submissions?base64_encoded=false&wait=false");
  assert.equal(init.method, "POST");
  assert.deepEqual(JSON.parse(init.body), {
    source_code: payload.source_code, language_id: 54, compiler_options: "-std=gnu++17", stdin: "42",
    cpu_time_limit: 2, cpu_extra_time: 1, memory_limit: 256000,
  }, "the Worker enforces server-owned execution limits rather than trusting browser-supplied limits");
  assert.ok(init.signal instanceof AbortSignal, "upstream execution has a bounded timeout");
});

await test("polls only a validated Judge0 token and returns the bounded result fields", async () => {
  let called = "";
  globalThis.fetch = async (url, options) => {
    called = String(url);
    assert.equal(options.method, undefined);
    return new Response(JSON.stringify({
      token: "abc-123", stdout: "42\\n", stderr: "", compile_output: null,
      status: { id: 3, description: "Accepted" }, exit_code: 0, time: "0.01", memory: 1024,
      source_code: "must not be returned",
    }), { headers: { "Content-Type": "application/json" } });
  };
  const result = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions/abc-123", {
    headers: { "Sec-Fetch-Site": "same-origin" },
  }), {});
  assert.equal(result.status, 200);
  assert.equal(called, "https://ce.judge0.com/submissions/abc-123?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token,exit_code");
  const body = await result.json();
  assert.equal(body.stdout, "42\\n");
  assert.equal(body.status.description, "Accepted");
  assert.equal(Object.hasOwn(body, "source_code"), false, "the proxy never returns submitted source code");
});

await test("rejects requests without a same-origin browser context", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("{}"); };
  const result = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions/abc-123"), {});
  assert.equal(result.status, 403);
  assert.equal(calls, 0);
});

await test("rejects cross-origin execution requests before contacting Judge0", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("{}"); };
  const result = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://attacker.example", "Content-Type": "application/json" },
    body: JSON.stringify({ source_code: "int main(){}", language_id: 54 }),
  }), {});
  assert.equal(result.status, 403);
  assert.equal(calls, 0);
});

await test("rejects unbounded or non-GNU++17 execution payloads before upstream submission", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("{}"); };
  const send = payload => worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://limitless.example", "Content-Type": "application/json" }, body: JSON.stringify(payload),
  }), {});
  for (const payload of [
    { source_code: "int main(){}", language_id: 71 },
    { source_code: "int main(){}", language_id: 54, compiler_options: "-std=c++23" },
    { source_code: "x".repeat(100_001), language_id: 54 },
    { source_code: "int main(){}", language_id: 54, stdin: "x".repeat(1_000_001) },
  ]) {
    const result = await send(payload);
    assert.equal(result.status, 400);
  }
  const wrongType = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://limitless.example", "Content-Type": "text/plain" }, body: "{}",
  }), {});
  assert.equal(wrongType.status, 415);
  assert.equal(calls, 0);
});

await test("rejects invalid poll tokens and unsupported methods without upstream traffic", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response("{}"); };
  const invalid = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions/not%2Fvalid", {
    headers: { "Sec-Fetch-Site": "same-origin" },
  }), {});
  const method = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "GET", headers: { "Sec-Fetch-Site": "same-origin" },
  }), {});
  assert.equal(invalid.status, 404);
  assert.equal(method.status, 405);
  assert.equal(calls, 0);
});

await test("maps Judge0 upstream failures and network errors to safe same-origin responses", async () => {
  globalThis.fetch = async () => new Response("rate limited", { status: 429 });
  const limited = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://limitless.example", "Content-Type": "application/json" },
    body: JSON.stringify({ source_code: "int main(){}", language_id: 54 }),
  }), {});
  assert.equal(limited.status, 429);
  assert.match((await limited.json()).error, /rate-limiting/);
  globalThis.fetch = async () => { throw new Error("upstream network detail"); };
  const unavailable = await worker.fetch(new Request("https://limitless.example/api/code-execution/submissions", {
    method: "POST", headers: { Origin: "https://limitless.example", "Content-Type": "application/json" },
    body: JSON.stringify({ source_code: "int main(){}", language_id: 54 }),
  }), {});
  assert.equal(unavailable.status, 502);
  assert.match((await unavailable.json()).error, /could not be reached/);
});
