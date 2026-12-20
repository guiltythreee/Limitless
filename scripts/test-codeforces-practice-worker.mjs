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
