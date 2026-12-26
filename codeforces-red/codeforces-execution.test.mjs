import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-execution.js", import.meta.url), "utf8");

function loadExecution(available, fetchOverride = null, session = { access_token: "test-access-token" }) {
  const calls = [];
  class CustomEvent { constructor(type) { this.type = type; } }
  const window = {
    location: { origin: "https://limitless.example" },
    document: { querySelector: () => null },
    limitlessSupabase: { auth: {
      getSession: async () => ({ data: { session } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } })
    } },
    fetch: fetchOverride || (async (url, options) => {
      calls.push({ url: String(url), options });
      return { ok: true, json: async () => ({ available }) };
    }),
    setTimeout, clearTimeout, CustomEvent, dispatchEvent: () => true, addEventListener: () => {}
  };
  runInNewContext(source, { window, URL, Set, Object, String, Number, Boolean, Error, TypeError, DOMException, Promise });
  return { execution: window.LimitlessCodeforcesExecution, calls };
}

test("remote execution remains disabled when the Worker has no configured endpoint", async () => {
  const { execution, calls } = loadExecution(false);
  await execution.refreshJudge0Availability();
  assert.equal(execution.getJudge0Availability().available, false);
  assert.equal(execution.getProviders().length, 0);
  assert.equal(execution.selectProvider({ language: "cpp17" }), null);
  assert.ok(calls.length >= 1);
  assert.ok(calls.every(call => call.url === "https://limitless.example/api/code-execution/config"));
  assert.equal(calls.some(call => call.url.includes("/submissions")), false);
});

test("configured online execution is an explicit fallback behind the local provider", async () => {
  const { execution, calls } = loadExecution(true);
  await execution.refreshJudge0Availability();
  assert.equal(execution.getJudge0Availability().available, true);
  assert.equal(execution.getJudge0Endpoint(), "https://limitless.example/api/code-execution/submissions");
  assert.equal(execution.selectProvider({ language: "cpp17" }), null, "the online provider is never selected implicitly");
  assert.equal(execution.selectProvider({ language: "cpp17", providerId: "judge0-compatible" })?.id, "judge0-compatible");
  assert.equal(execution.selectProvider({ language: "python" }), null);
  const unregisterLocal = execution.registerProvider({
    id: "local-test", label: "Local test", priority: 10, requiresNetwork: false,
    canExecute: context => context.language === "cpp17", execute: async () => ({ status: "Accepted" })
  });
  assert.equal(execution.selectProvider({ language: "cpp17" })?.id, "local-test");
  assert.equal(execution.selectProvider({ language: "cpp17", providerId: "judge0-compatible" })?.id, "judge0-compatible");
  unregisterLocal();
  assert.ok(calls.every(call => call.url === "https://limitless.example/api/code-execution/config"));
});


test("signed-out learners do not receive the optional online provider", async () => {
  const { execution } = loadExecution(true, null, null);
  await execution.refreshJudge0Availability();
  assert.equal(execution.getJudge0Availability().available, false);
  assert.match(execution.getJudge0Availability().reason, /Sign in/);
  assert.equal(execution.getProviders().length, 0);
});

test("online submission and polling both carry the signed-in Supabase bearer token", async () => {
  const calls = [];
  const { execution } = loadExecution(true, async (url, options = {}) => {
    calls.push({ url: String(url), options });
    if (String(url).endsWith("/config")) return { ok: true, json: async () => ({ available: true }) };
    if (options.method === "POST") return { ok: true, json: async () => ({ token: "audit-token" }) };
    return {
      ok: true,
      json: async () => ({
        token: "audit-token", status: { id: 3, description: "Accepted" },
        stdout: "3", stderr: "", compile_output: "", exit_code: 0, time: "0.01", memory: 1024
      })
    };
  });
  await execution.refreshJudge0Availability();
  const provider = execution.selectProvider({ language: "cpp17", providerId: "judge0-compatible" });
  const result = await provider.execute({ language: "cpp17", sourceCode: "int main(){}", stdin: "1 2" });
  assert.equal(result.status, "Accepted");
  const remoteCalls = calls.filter(call => call.url.includes("/submissions"));
  assert.equal(remoteCalls.length, 2);
  assert.ok(remoteCalls.every(call => call.options.headers.Authorization === "Bearer test-access-token"));
});

test("a failed Worker configuration lookup fails closed without registering an online provider", async () => {
  const calls = [];
  const { execution } = loadExecution(false, async (url, options) => {
    calls.push({ url: String(url), options });
    throw new Error("simulated Worker config outage");
  });
  await execution.refreshJudge0Availability();
  assert.equal(execution.getJudge0Availability().available, false);
  assert.equal(execution.getProviders().length, 0);
  assert.equal(execution.selectProvider({ language: "cpp17" }), null);
  assert.equal(calls.length, 2, "initial discovery and explicit refresh both fail closed");
  assert.equal(calls[0].url, "https://limitless.example/api/code-execution/config");
});
