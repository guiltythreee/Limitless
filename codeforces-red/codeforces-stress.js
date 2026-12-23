(function (root) {
  "use strict";

  const DEFAULTS = Object.freeze({
    maxIterations: 100,
    maxDurationMs: 10000,
    maxExecutionMs: 1500,
    maxInputChars: 20000,
    maxOutputChars: 100000,
    maxMemoryBytes: 256 * 1024 * 1024,
    comparison: "tokens"
  });
  const HARD_LIMITS = Object.freeze({
    maxIterations: 1000,
    maxDurationMs: 60000,
    maxExecutionMs: 10000,
    maxInputChars: 200000,
    maxOutputChars: 1000000,
    maxMemoryBytes: 512 * 1024 * 1024
  });

  function boundedInteger(value, fallback, maximum, minimum = 1) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(maximum, Math.max(minimum, Math.floor(number)));
  }

  function createSeededRandom(seed) {
    let state = Number(seed) >>> 0;
    if (state === 0) state = 0x6d2b79f5;
    function random() {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    }
    random.int = (minimum, maximum) => {
      const min = Math.ceil(Number(minimum));
      const max = Math.floor(Number(maximum));
      if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) {
        throw new RangeError("random.int requires a valid inclusive integer range.");
      }
      return min + Math.floor(random() * (max - min + 1));
    };
    return random;
  }

  function normalizeOutput(value, mode) {
    const text = String(value == null ? "" : value).replace(/\r\n?/g, "\n");
    if (mode === "exact") return text;
    if (mode === "tokens") return text.trim().split(/\s+/).filter(Boolean).join(" ");
    throw new TypeError("Output comparison must be 'exact' or 'tokens'.");
  }

  function compareOutputs(expected, actual, mode = "tokens") {
    const left = normalizeOutput(expected, mode);
    const right = normalizeOutput(actual, mode);
    let firstDifferenceIndex = -1;
    const length = Math.min(left.length, right.length);
    for (let index = 0; index < length; index += 1) {
      if (left[index] !== right[index]) {
        firstDifferenceIndex = index;
        break;
      }
    }
    if (firstDifferenceIndex < 0 && left.length !== right.length) firstDifferenceIndex = length;
    return Object.freeze({
      equal: left === right,
      mode,
      expected: left,
      actual: right,
      firstDifferenceIndex
    });
  }

  function differenceSegments(value, index) {
    const text = String(value == null ? "" : value);
    if (!Number.isSafeInteger(index) || index < 0) {
      return { before: text, character: "", after: "", atEnd: false };
    }
    let start = Math.min(index, text.length);
    if (start > 0 && start < text.length) {
      const current = text.charCodeAt(start);
      const previous = text.charCodeAt(start - 1);
      if (current >= 0xdc00 && current <= 0xdfff && previous >= 0xd800 && previous <= 0xdbff) start -= 1;
    }
    let end = start;
    if (start < text.length) {
      const codePoint = text.codePointAt(start);
      end = start + (codePoint > 0xffff ? 2 : 1);
    }
    return {
      before: text.slice(0, start),
      character: text.slice(start, end),
      after: text.slice(end),
      atEnd: start >= text.length
    };
  }

  function createAbortError() {
    const error = new Error("Stress test cancelled.");
    error.name = "AbortError";
    return error;
  }

  function isAbort(error) {
    return error && error.name === "AbortError";
  }

  function successful(result) {
    if (result?.ok === true) return true;
    return String(result?.status || "").trim().toLowerCase() === "accepted";
  }

  function failureKind(result) {
    const status = String(result?.status || "").toLowerCase();
    if (status.includes("unsupported")) return "unsupported";
    if (status.includes("time limit") || status.includes("timeout")) return "timeout";
    if (status.includes("memory limit")) return "memory-limit";
    if (status.includes("output limit")) return "output-limit";
    if (status.includes("compilation") || status.includes("compile error")) return "compile-error";
    return "execution-failed";
  }

  async function executeWithBudget(execute, request, timeoutMs, outerSignal) {
    if (outerSignal?.aborted) throw createAbortError();
    const controller = new AbortController();
    let timer;
    let abortListener;
    const execution = Promise.resolve().then(() => execute({
      ...request,
      signal: controller.signal
    }));
    const timeout = new Promise((resolve, reject) => {
      timer = root.setTimeout(() => {
        const error = new Error("Execution exceeded the per-run time budget.");
        error.name = "TimeoutError";
        reject(error);
        controller.abort();
      }, timeoutMs);
      if (outerSignal) {
        abortListener = () => {
          reject(createAbortError());
          controller.abort();
        };
        outerSignal.addEventListener("abort", abortListener, { once: true });
      }
    });
    try {
      return await Promise.race([execution, timeout]);
    } finally {
      root.clearTimeout(timer);
      if (outerSignal && abortListener) outerSignal.removeEventListener("abort", abortListener);
      controller.abort();
    }
  }

  async function runDifferentialStress(options) {
    const config = options || {};
    const provider = config.provider;
    if (!provider || typeof provider.execute !== "function" || typeof provider.id !== "string" || !provider.id.trim()) {
      throw new TypeError("A registered execution provider is required.");
    }
    if (typeof config.generateInput !== "function") throw new TypeError("A bounded input generator is required.");
    if (typeof config.candidateSource !== "string" || !config.candidateSource.trim()) {
      throw new TypeError("Candidate source code is required.");
    }
    if (typeof config.referenceSource !== "string" || !config.referenceSource.trim()) {
      throw new TypeError("Reference source code is required.");
    }

    const seed = Number(config.seed) >>> 0;
    const remote = provider.requiresNetwork !== false;
    const limits = {
      maxIterations: boundedInteger(config.maxIterations, DEFAULTS.maxIterations, HARD_LIMITS.maxIterations),
      maxDurationMs: boundedInteger(config.maxDurationMs, DEFAULTS.maxDurationMs, HARD_LIMITS.maxDurationMs),
      maxExecutionMs: boundedInteger(config.maxExecutionMs, DEFAULTS.maxExecutionMs, HARD_LIMITS.maxExecutionMs),
      maxInputChars: boundedInteger(config.maxInputChars, DEFAULTS.maxInputChars, HARD_LIMITS.maxInputChars),
      maxOutputChars: boundedInteger(config.maxOutputChars, DEFAULTS.maxOutputChars, HARD_LIMITS.maxOutputChars),
      maxMemoryBytes: boundedInteger(config.maxMemoryBytes, DEFAULTS.maxMemoryBytes, HARD_LIMITS.maxMemoryBytes)
    };
    const comparison = config.comparison || DEFAULTS.comparison;
    normalizeOutput("", comparison);
    const random = createSeededRandom(seed);
    let startedAt = Date.now();
    let completed = 0;

    function progress(status, extra = {}) {
      const snapshot = Object.freeze({
        status,
        seed,
        providerId: provider.id,
        iterationsCompleted: completed,
        maxIterations: limits.maxIterations,
        elapsedMs: Date.now() - startedAt,
        ...extra
      });
      if (typeof config.onProgress === "function") config.onProgress(snapshot);
      return snapshot;
    }

    if (remote) {
      return progress("remote-provider-not-supported", {
        providerLabel: provider.label || provider.id,
        reason: "Differential stress testing requires a local provider. Use network providers for individual tests only."
      });
    }

    const stressCapabilities = provider.stressCapabilities || {};
    const requiredStressCapabilities = [
      "dedicatedWorker",
      "terminatesOnAbort",
      "enforcesOutputLimit",
      "enforcesMemoryLimit"
    ];
    const missingStressCapabilities = requiredStressCapabilities.filter(name => stressCapabilities[name] !== true);
    if (missingStressCapabilities.length) {
      return progress("unsafe-provider", {
        providerLabel: provider.label || provider.id,
        missingCapabilities: missingStressCapabilities,
        reason: "Stress testing requires an isolated worker that can be terminated and enforces hard output and memory limits."
      });
    }

    for (const [role, sourceCode] of [["reference", config.referenceSource], ["candidate", config.candidateSource]]) {
      if (typeof provider.canExecute === "function") {
        let supported = false;
        try {
          supported = provider.canExecute({
            language: "cpp17",
            compilerOptions: "-std=gnu++17",
            sourceCode,
            role
          }) === true;
        } catch {
          supported = false;
        }
        if (!supported) return progress("unsupported-provider", { role, providerLabel: provider.label || provider.id });
      }
    }

    // A local compiler needs seconds to build each program. Do that once, before
    // the per-run and total time budgets start.
    if (typeof provider.prepare === "function") {
      for (const [role, sourceCode] of [["reference", config.referenceSource], ["candidate", config.candidateSource]]) {
        let built;
        try {
          built = await provider.prepare({ sourceCode, language: "cpp17", compilerOptions: "-std=gnu++17", signal: config.signal });
        } catch (error) {
          if (isAbort(error)) return progress("cancelled");
          return progress(`${role}-error`, { error: String(error?.message || error) });
        }
        if (!successful(built)) {
          return progress(`${role}-failed`, { failure: failureKind(built), result: built });
        }
      }
      startedAt = Date.now();
    }

    function nextExecutionBudget() {
      const remaining = limits.maxDurationMs - (Date.now() - startedAt);
      return remaining > 0 ? Math.min(limits.maxExecutionMs, remaining) : 0;
    }

    for (let iteration = 0; iteration < limits.maxIterations; iteration += 1) {
      if (config.signal?.aborted) return progress("cancelled");
      if (nextExecutionBudget() <= 0) return progress("budget-exhausted", { reason: "duration" });

      let input;
      try {
        input = config.generateInput({
          random,
          randomInt: random.int,
          iteration,
          seed
        });
      } catch (error) {
        return progress("generator-error", { error: String(error?.message || error) });
      }
      if (typeof input !== "string") {
        return progress("generator-error", { error: "The input generator must return a string." });
      }
      if (input.length > limits.maxInputChars) {
        return progress("input-limit", { iteration, inputLength: input.length, maxInputChars: limits.maxInputChars });
      }

      const referenceBudget = nextExecutionBudget();
      if (referenceBudget <= 0) return progress("budget-exhausted", { reason: "duration", iteration, input });

      let reference;
      try {
        reference = await executeWithBudget(provider.execute.bind(provider), {
          sourceCode: config.referenceSource,
          stdin: input,
          language: "cpp17",
          compilerOptions: "-std=gnu++17",
          limits: { maxExecutionMs: referenceBudget, maxOutputChars: limits.maxOutputChars, maxMemoryBytes: limits.maxMemoryBytes },
          role: "reference",
          iteration,
          seed
        }, referenceBudget, config.signal);
      } catch (error) {
        if (isAbort(error)) return progress(config.signal?.aborted ? "cancelled" : "reference-timeout", { iteration, input });
        return progress(error?.name === "TimeoutError" ? "reference-timeout" : "reference-error", {
          iteration, input, error: String(error?.message || error)
        });
      }
      if (!successful(reference)) {
        return progress("reference-failed", { iteration, input, failure: failureKind(reference), result: reference });
      }
      const referenceOutput = String(reference.stdout == null ? "" : reference.stdout);
      if (referenceOutput.length > limits.maxOutputChars) {
        return progress("output-limit", { iteration, input, role: "reference", outputLength: referenceOutput.length });
      }

      const candidateBudget = nextExecutionBudget();
      if (candidateBudget <= 0) return progress("budget-exhausted", { reason: "duration", iteration, input });

      let candidate;
      try {
        candidate = await executeWithBudget(provider.execute.bind(provider), {
          sourceCode: config.candidateSource,
          stdin: input,
          language: "cpp17",
          compilerOptions: "-std=gnu++17",
          limits: { maxExecutionMs: candidateBudget, maxOutputChars: limits.maxOutputChars, maxMemoryBytes: limits.maxMemoryBytes },
          role: "candidate",
          iteration,
          seed
        }, candidateBudget, config.signal);
      } catch (error) {
        if (isAbort(error)) return progress(config.signal?.aborted ? "cancelled" : "candidate-timeout", { iteration, input });
        return progress(error?.name === "TimeoutError" ? "candidate-timeout" : "candidate-error", {
          iteration, input, error: String(error?.message || error)
        });
      }
      if (!successful(candidate)) {
        return progress("candidate-failed", { iteration, input, failure: failureKind(candidate), result: candidate });
      }
      const candidateOutput = String(candidate.stdout == null ? "" : candidate.stdout);
      if (candidateOutput.length > limits.maxOutputChars) {
        return progress("output-limit", { iteration, input, role: "candidate", outputLength: candidateOutput.length });
      }

      const comparisonResult = compareOutputs(referenceOutput, candidateOutput, comparison);
      completed += 1;
      if (!comparisonResult.equal) {
        return progress("mismatch", {
          iteration,
          input,
          expected: comparisonResult.expected,
          actual: comparisonResult.actual,
          firstDifferenceIndex: comparisonResult.firstDifferenceIndex,
          comparison
        });
      }
      progress("running", { iteration: iteration + 1 });
    }

    return progress("passed");
  }

  root.LimitlessCodeforcesStress = Object.freeze({
    createSeededRandom,
    compareOutputs,
    differenceSegments,
    runDifferentialStress,
    limits: DEFAULTS
  });
})(window);
