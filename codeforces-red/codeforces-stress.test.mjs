import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./codeforces-stress.js", import.meta.url), "utf8");
const window = { setTimeout, clearTimeout, AbortController };
runInNewContext(source, { window, AbortController, Date, Math, Number, String, TypeError, RangeError, Error, Object, Promise });
const stress = window.LimitlessCodeforcesStress;
assert.ok(stress, "stress engine exports its browser API");

function localProvider(execute, extra = {}) {
  return {
    id: "test-local",
    label: "Test local",
    requiresNetwork: false,
    stressCapabilities: {
      dedicatedWorker: true,
      terminatesOnAbort: true,
      enforcesOutputLimit: true,
      enforcesMemoryLimit: true
    },
    execute,
    ...extra
  };
}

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
  provider: localProvider(async ({ sourceCode, stdin, limits }) => {
    executions.push({ sourceCode, stdin, limits });
    return { status: "Accepted", stdout: String(Number(stdin) * 2) };
  }),
  candidateSource: "candidate",
  referenceSource: "reference",
  seed: 42,
  maxIterations: 8,
  generateInput: ({ randomInt }) => String(randomInt(1, 99))
});
assert.equal(pass.status, "passed", "matching candidate and reference complete the bounded run");
assert.equal(pass.providerId, "test-local", "result provenance identifies the selected provider");
assert.equal(pass.iterationsCompleted, 8, "the engine reports completed comparisons");
assert.equal(executions.length, 16, "each iteration runs reference and candidate exactly once");
assert.equal(executions[0].limits.maxMemoryBytes, 256 * 1024 * 1024, "the provider receives the default hard memory budget");
assert.equal(executions[0].limits.maxOutputChars, 100000, "the provider receives the default output cap");
assert.ok(executions[0].limits.maxExecutionMs <= 1500, "the provider receives the per-execution time budget");

const mismatch = await stress.runDifferentialStress({
  provider: localProvider(async ({ sourceCode, stdin }) => ({
    status: "Accepted",
    stdout: sourceCode === "reference" ? "expected " + stdin : "wrong " + stdin
  })),
  candidateSource: "wrong",
  referenceSource: "reference",
  seed: 8,
  maxIterations: 5,
  generateInput: ({ iteration }) => "case-" + iteration
});
assert.equal(mismatch.status, "mismatch", "the first differing output stops the run");
assert.equal(mismatch.iteration, 0, "the first mismatch is reported immediately");
assert.equal(mismatch.input, "case-0", "the exact failing input is preserved for replay");
assert.equal(mismatch.seed, 8, "the replay seed is retained");

const unsafeCalls = [];
const unsafeProvider = {
  id: "unbounded-local",
  label: "Unbounded local",
  requiresNetwork: false,
  execute: async () => { unsafeCalls.push(true); return { status: "Accepted", stdout: "" }; }
};
const unsafe = await stress.runDifferentialStress({
  provider: unsafeProvider,
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => "1"
});
assert.equal(unsafe.status, "unsafe-provider", "local providers without hard resource guarantees are rejected");
assert.deepEqual(Array.from(unsafe.missingCapabilities), [
  "dedicatedWorker", "terminatesOnAbort", "enforcesOutputLimit", "enforcesMemoryLimit"
], "the missing isolation and resource guarantees are explicit");
assert.equal(unsafeCalls.length, 0, "an unbounded local provider is rejected before execution");

const unsupported = await stress.runDifferentialStress({
  provider: localProvider(async ({ role }) => role === "reference"
    ? { status: "Accepted", stdout: "1" }
    : { status: "Unsupported language feature" }),
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => "1"
});
assert.equal(unsupported.status, "candidate-failed", "unsupported candidate execution is not misreported as a mismatch");
assert.equal(unsupported.failure, "unsupported", "unsupported execution remains distinguishable");

const providerUnsupported = await stress.runDifferentialStress({
  provider: localProvider(async () => ({ status: "Accepted", stdout: "1" }), {
    canExecute: ({ role }) => role !== "candidate"
  }),
  candidateSource: "unsupported candidate",
  referenceSource: "reference",
  generateInput: () => "1"
});
assert.equal(providerUnsupported.status, "unsupported-provider", "provider capability rejection is distinct from wrong output");
assert.equal(providerUnsupported.role, "candidate", "the unsupported source role is identified");

const generatorFailure = await stress.runDifferentialStress({
  provider: localProvider(async () => ({ status: "Accepted", stdout: "" })),
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => { throw new Error("bad generator"); }
});
assert.equal(generatorFailure.status, "generator-error", "generator failures are surfaced separately");

const inputLimit = await stress.runDifferentialStress({
  provider: localProvider(async () => ({ status: "Accepted", stdout: "" })),
  candidateSource: "candidate",
  referenceSource: "reference",
  maxInputChars: 3,
  generateInput: () => "1234"
});
assert.equal(inputLimit.status, "input-limit", "oversized generated inputs are rejected before execution");

const outputLimit = await stress.runDifferentialStress({
  provider: localProvider(async ({ role }) => ({
    status: "Accepted",
    stdout: role === "reference" ? "1234" : "1"
  })),
  candidateSource: "candidate",
  referenceSource: "reference",
  maxOutputChars: 3,
  generateInput: () => "1"
});
assert.equal(outputLimit.status, "output-limit", "oversized outputs are rejected");

const timeoutSignals = [];
const timeout = await stress.runDifferentialStress({
  provider: localProvider(({ signal }) => new Promise((resolve) => {
    timeoutSignals.push(signal);
    signal.addEventListener("abort", () => resolve({ status: "Cancelled" }), { once: true });
  })),
  candidateSource: "candidate",
  referenceSource: "reference",
  maxExecutionMs: 5,
  generateInput: () => "1"
});
assert.equal(timeout.status, "reference-timeout", "a stuck reference run is bounded by the execution timeout");
assert.equal(timeoutSignals[0].aborted, true, "timeout aborts the provider execution signal");

const abortController = new AbortController();
abortController.abort();
const cancelled = await stress.runDifferentialStress({
  provider: localProvider(async () => ({ status: "Accepted", stdout: "" })),
  candidateSource: "candidate",
  referenceSource: "reference",
  signal: abortController.signal,
  generateInput: () => "1"
});
assert.equal(cancelled.status, "cancelled", "a user cancellation stops before another execution");

const bounded = await stress.runDifferentialStress({
  provider: localProvider(async () => ({ status: "Accepted", stdout: "" })),
  candidateSource: "candidate",
  referenceSource: "reference",
  maxIterations: 500000,
  maxDurationMs: 500000,
  generateInput: () => "1"
});
assert.equal(bounded.maxIterations, 1000, "local iteration count is clamped to the hard safety ceiling");
assert.equal(bounded.status, "passed", "the clamped bounded run completes");

let remoteCalls = 0;
const remoteProvider = {
  id: "judge0-ce",
  label: "Judge0 CE",
  requiresNetwork: true,
  canExecute: () => true,
  async execute() {
    remoteCalls += 1;
    return { status: "Accepted", stdout: "same" };
  }
};
const remoteBlocked = await stress.runDifferentialStress({
  provider: remoteProvider,
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => "1"
});
assert.equal(remoteBlocked.status, "remote-provider-not-supported",
  "network providers are not used for repeated differential stress runs");
assert.equal(remoteCalls, 0, "the engine never sends code or input to a network provider");

const remoteConsentCannotOverride = await stress.runDifferentialStress({
  provider: remoteProvider,
  remoteConsent: true,
  candidateSource: "candidate",
  referenceSource: "reference",
  generateInput: () => "1"
});
assert.equal(remoteConsentCannotOverride.status, "remote-provider-not-supported",
  "consent does not turn a single-submission service into a bulk stress backend");
assert.equal(remoteCalls, 0, "even an explicit consent flag cannot dispatch bulk remote runs");

console.log("Codeforces differential stress engine contracts passed.");
