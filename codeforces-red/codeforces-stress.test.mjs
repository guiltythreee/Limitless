import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-stress.js", import.meta.url), "utf8");
const window = {
  setTimeout,
  clearTimeout,
  AbortController
};
runInNewContext(source, { window, AbortController, Date, Math, Number, String, TypeError, RangeError, Error, Object, Promise });
const stress = window.LimitlessCodeforcesStress;
assert.ok(stress, "stress engine exports its browser API");

const firstRandom = stress.createSeededRandom(123456);
const secondRandom = stress.createSeededRandom(123456);
assert.deepEqual(
  Array.from({ length: 12 }, () => firstRandom()),
  Array.from({ length: 12 }, () => secondRandom()),
  "the same seed reproduces the same random sequence"
);
assert.ok(stress.createSeededRandom(123456)() !== stress.createSeededRandom(123457)(),
  "different seeds produce different sequences");
assert.equal(stress.createSeededRandom(7).int(4, 4), 4, "random integer helper supports a one-value range");
assert.throws(() => stress.createSeededRandom(7).int(5, 4), RangeError, "invalid random integer ranges are rejected");

assert.equal(stress.compareOutputs("1  2\r\n", "1\n2", "tokens").equal, true,
  "token comparison ignores whitespace differences");
const exactMismatch = stress.compareOutputs("1 2", "1\n2", "exact");
assert.equal(exactMismatch.equal, false, "exact comparison preserves whitespace");
assert.equal(exactMismatch.firstDifferenceIndex, 1, "comparison reports the first differing character");

const executions = [];
const pass = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  seed: 42,
  maxIterations: 8,
  generateInput: ({ randomInt }) => String(randomInt(1, 99)),
  execute: async ({ sourceCode, stdin }) => {
    executions.push({ sourceCode, stdin });
    return { status: "Accepted", stdout: String(Number(stdin) * 2) };
  }
});
assert.equal(pass.status, "passed", "matching candidate and reference complete the bounded run");
assert.equal(pass.iterationsCompleted, 8, "the engine reports completed comparisons");
assert.equal(executions.length, 16, "each iteration runs reference and candidate exactly once");

const mismatch = await stress.runDifferentialStress({
  candidateSource: "wrong",
  referenceSource: "reference",
  seed: 8,
  maxIterations: 5,
  generateInput: ({ iteration }) => "case-" + iteration,
  execute: async ({ sourceCode, stdin }) => ({
    status: "Accepted",
    stdout: sourceCode === "reference" ? "expected " + stdin : "wrong " + stdin
  })
});
assert.equal(mismatch.status, "mismatch", "the first differing output stops the run");
assert.equal(mismatch.iteration, 0, "the first mismatch is reported immediately");
assert.equal(mismatch.input, "case-0", "the exact failing input is preserved for replay");
assert.equal(mismatch.seed, 8, "the replay seed is retained");

const unsupported = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => "1",
  execute: async ({ role }) => role === "reference"
    ? { status: "Accepted", stdout: "1" }
    : { status: "Unsupported language feature" }
});
assert.equal(unsupported.status, "candidate-failed", "unsupported candidate execution is not misreported as a mismatch");
assert.equal(unsupported.failure, "unsupported", "unsupported execution remains distinguishable");

const generatorFailure = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => { throw new Error("bad generator"); },
  execute: async () => ({ status: "Accepted", stdout: "" })
});
assert.equal(generatorFailure.status, "generator-error", "generator failures are surfaced separately");

const inputLimit = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  maxInputChars: 3,
  generateInput: () => "1234",
  execute: async () => ({ status: "Accepted", stdout: "" })
});
assert.equal(inputLimit.status, "input-limit", "oversized generated inputs are rejected before execution");

const outputLimit = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  maxOutputChars: 3,
  generateInput: () => "1",
  execute: async ({ role }) => ({ status: "Accepted", stdout: role === "reference" ? "1234" : "1" })
});
assert.equal(outputLimit.status, "output-limit", "oversized outputs are rejected");

const timeoutSignals = [];
const timeout = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  maxExecutionMs: 5,
  generateInput: () => "1",
  execute: ({ signal }) => new Promise((resolve) => {
    timeoutSignals.push(signal);
    signal.addEventListener("abort", () => resolve({ status: "Cancelled" }), { once: true });
  })
});
assert.equal(timeout.status, "reference-timeout", "a stuck reference run is bounded by the execution timeout");
assert.equal(timeoutSignals[0].aborted, true, "timeout aborts the provider execution signal");

const abortController = new AbortController();
abortController.abort();
const cancelled = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  signal: abortController.signal,
  generateInput: () => "1",
  execute: async () => ({ status: "Accepted", stdout: "" })
});
assert.equal(cancelled.status, "cancelled", "a user cancellation stops before another execution");

const bounded = await stress.runDifferentialStress({
  candidateSource: "candidate",
  referenceSource: "reference",
  maxIterations: 500000,
  maxDurationMs: 500000,
  generateInput: () => "1",
  execute: async () => ({ status: "Accepted", stdout: "" })
});
assert.equal(bounded.maxIterations, 1000, "iteration count is clamped to the hard safety ceiling");
assert.equal(bounded.status, "passed", "the clamped bounded run completes");

console.log("Codeforces differential stress engine contracts passed.");
