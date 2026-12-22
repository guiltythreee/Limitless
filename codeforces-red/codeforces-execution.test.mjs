import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-execution.js", import.meta.url), "utf8");

function loadExecution(origin) {
  const calls = [];
  class CustomEvent {
    constructor(type) { this.type = type; }
  }
  const window = {
    location: { origin },
    document: { querySelector: () => null },
    fetch: async (...args) => { calls.push(args); throw new Error("Unexpected network request"); },
    setTimeout,
    clearTimeout,
    CustomEvent,
    dispatchEvent: () => true
  };
  runInNewContext(source, { window, URL, Set, Object, String, Number, Boolean, Error, TypeError, DOMException, Promise });
  return { execution: window.LimitlessCodeforcesExecution, calls };
}

test("confirmed production CORS failure disables remote provider selection before source submission", () => {
  const { execution, calls } = loadExecution("https://limitless.beyondthelimits.workers.dev");
  const availability = execution.getJudge0Availability();
  assert.equal(availability.available, false);
  assert.match(availability.reason, /CORS/);
  assert.match(availability.reason, /No source code or test input will be sent/);
  assert.equal(execution.selectProvider({ language: "cpp17", sourceCode: "int main(){}" }), null);
  assert.equal(calls.length, 0);
});

test("other origins retain the existing optional Judge0 provider", () => {
  const { execution, calls } = loadExecution("http://127.0.0.1:4173");
  assert.equal(execution.getJudge0Availability().available, true);
  assert.equal(execution.selectProvider({ language: "cpp17" })?.id, "judge0-ce");
  assert.equal(execution.selectProvider({ language: "python" }), null);
  assert.equal(calls.length, 0, "provider discovery must not submit source code");
});
