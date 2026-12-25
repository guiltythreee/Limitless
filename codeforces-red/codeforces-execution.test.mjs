import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-execution.js", import.meta.url), "utf8");
function loadExecution(origin) {
  const calls = [];
  class CustomEvent { constructor(type) { this.type = type; } }
  const window = {
    location: { origin }, document: { querySelector: () => null },
    fetch: async (...args) => { calls.push(args); throw new Error("Unexpected network request"); },
    setTimeout, clearTimeout, CustomEvent, dispatchEvent: () => true
  };
  runInNewContext(source, { window, URL, Set, Object, String, Number, Boolean, Error, TypeError, DOMException, Promise });
  return { execution: window.LimitlessCodeforcesExecution, calls };
}
test("Judge0 uses the same-origin execution proxy on production and preview origins", () => {
  for (const origin of ["https://limitless.beyondthelimits.workers.dev", "https://limitless.example", "http://127.0.0.1:4173"]) {
    const { execution, calls } = loadExecution(origin);
    assert.equal(execution.getJudge0Availability().available, true);
    assert.equal(execution.getJudge0Endpoint(), origin + "/api/code-execution/submissions");
    assert.equal(execution.selectProvider({ language: "cpp17" })?.id, "judge0-ce");
    assert.equal(execution.selectProvider({ language: "python" }), null);
    assert.equal(calls.length, 0, "provider discovery must not submit source code");
  }
});
