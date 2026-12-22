(function (root) {
  "use strict";

  const $ = id => root.document.getElementById(id);
  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
  let controller = null;
  let lastMismatch = null;
  let lastProblemId = "";

  function currentProblem() {
    try {
      return root.LimitlessCodeforcesPractice.currentPackage().problem;
    } catch {
      return null;
    }
  }

  function providerFor(sourceCode) {
    return root.LimitlessCodeforcesExecution?.selectProvider({
      language: "cpp17",
      compilerOptions: "-std=gnu++17",
      sourceCode
    }) || null;
  }

  function setStatus(message) {
    const status = $("cf-stress-status");
    if (status) status.textContent = message;
  }

  function setResult(html) {
    const result = $("cf-stress-result");
    if (result) result.innerHTML = html;
  }

  function setBusy(busy) {
    $("cf-stress-run").disabled = busy || !hasLocalProvider();
    $("cf-stress-cancel").hidden = !busy;
    $("cf-stress-cancel").disabled = !busy;
  }

  function hasLocalProvider() {
    const source = $("cf-practice-code")?.value || "int main() {}";
    const provider = providerFor(source);
    const capabilities = provider?.stressCapabilities || {};
    return Boolean(provider && provider.requiresNetwork === false &&
      capabilities.dedicatedWorker === true &&
      capabilities.terminatesOnAbort === true &&
      capabilities.enforcesOutputLimit === true &&
      capabilities.enforcesMemoryLimit === true);
  }

  function refreshAvailability() {
    const run = $("cf-stress-run");
    if (!run || controller) return;
    const local = hasLocalProvider();
    run.disabled = !local;
    $("cf-stress-provider-note").textContent = local
      ? "Local provider available. Stress runs stay on this device."
      : "No compatible local C++17 provider with worker, abort, output and memory safeguards is available. Judge0 is deliberately excluded from repeated stress runs.";
  }

  function fieldVisible(types) {
    return types.split(/\s+/).includes($("cf-stress-generator-type").value);
  }

  function updateGeneratorFields() {
    const type = $("cf-stress-generator-type").value;
    const sizeLabel = $("cf-stress-size-label");
    if (sizeLabel) sizeLabel.textContent = type === "matrix" ? "Minimum rows" : type === "tree" || type === "graph" ? "Minimum vertices" : "Minimum length";
    const sizeLabelMax = $("cf-stress-size-label-max");
    if (sizeLabelMax) sizeLabelMax.textContent = type === "matrix" ? "Maximum rows" : type === "tree" || type === "graph" ? "Maximum vertices" : "Maximum length";
    root.document.querySelectorAll("[data-stress-types]").forEach(field => {
      field.hidden = !fieldVisible(field.dataset.stressTypes || "");
    });
    const sizeField = $("cf-stress-size-field");
    if (sizeField) sizeField.hidden = false;
    const minSize = $("cf-stress-min-size");
    const maxSize = $("cf-stress-max-size");
    const sizeLimits = type === "tree" ? [2, 5000] : type === "graph" ? [2, 2000]
      : type === "matrix" ? [1, 1000] : type === "string" ? [1, 100000] : [1, 10000];
    minSize.min = String(sizeLimits[0]);
    minSize.max = String(sizeLimits[1]);
    maxSize.min = String(sizeLimits[0]);
    maxSize.max = String(sizeLimits[1]);
    if (Number(minSize.value) < sizeLimits[0]) minSize.value = String(sizeLimits[0]);
    if (Number(maxSize.value) < Number(minSize.value)) maxSize.value = String(minSize.value);
    if (Number(maxSize.value) > sizeLimits[1]) maxSize.value = String(sizeLimits[1]);
    const minValue = $("cf-stress-min-value-field");
    const maxValue = $("cf-stress-max-value-field");
    if (minValue) {
      $("cf-stress-value-label-min").textContent = type === "graph" ? "Minimum weight" : "Minimum value";
      minValue.hidden = type === "graph" && !$("cf-stress-weighted").checked;
    }
    if (maxValue) {
      $("cf-stress-value-label-max").textContent = type === "graph" ? "Maximum weight" : "Maximum value";
      maxValue.hidden = type === "graph" && !$("cf-stress-weighted").checked;
    }
  }

  function generatorConfig() {
    const type = $("cf-stress-generator-type").value;
    const minSize = Number($("cf-stress-min-size").value);
    const maxSize = Number($("cf-stress-max-size").value);
    const minValue = Number($("cf-stress-min-value").value);
    const maxValue = Number($("cf-stress-max-value").value);
    const includeLength = $("cf-stress-include-length").checked;
    if (type === "array") return { type, minLength: minSize, maxLength: maxSize, minValue, maxValue, includeLength };
    if (type === "matrix") return {
      type, minRows: minSize, maxRows: maxSize,
      minColumns: Number($("cf-stress-min-columns").value),
      maxColumns: Number($("cf-stress-max-columns").value),
      minValue, maxValue
    };
    if (type === "string") return {
      type, minLength: minSize, maxLength: maxSize,
      alphabet: $("cf-stress-alphabet").value, includeLength
    };
    if (type === "tree") return { type, minVertices: minSize, maxVertices: maxSize, shuffleEdges: true };
    return {
      type, minVertices: minSize, maxVertices: maxSize,
      minEdges: Number($("cf-stress-min-edges").value),
      maxEdges: Number($("cf-stress-max-edges").value),
      directed: $("cf-stress-directed").checked,
      weighted: $("cf-stress-weighted").checked,
      minWeight: minValue,
      maxWeight: maxValue
    };
  }

  function showResult(result, provider) {
    lastMismatch = result?.status === "mismatch" ? result : null;
    $("cf-stress-save-counterexample").hidden = !lastMismatch;
    const providerLabel = escapeHtml(provider?.label || provider?.id || result?.providerId || "Unknown provider");
    const elapsed = Number.isFinite(result?.elapsedMs) ? Math.round(result.elapsedMs) + " ms" : "not reported";
    let heading = "";
    if (result.status === "passed") {
      heading = "All " + result.iterationsCompleted + " cases matched.";
    } else if (result.status === "mismatch") {
      heading = "First mismatch · case " + (result.iteration + 1) + " · seed " + result.seed;
    } else if (result.status === "unsafe-provider") {
      heading = "Provider rejected: missing " + (result.missingCapabilities || []).join(", ") + ".";
    } else if (result.status === "remote-provider-not-supported") {
      heading = "Remote stress execution is blocked. Use a local provider; no source or input was sent.";
    } else if (result.status === "unsupported-provider") {
      heading = "The local provider does not support the " + escapeHtml(result.role || "selected") + " source.";
    } else {
      heading = "Stress run stopped: " + escapeHtml(result.status || "unknown result") + ".";
    }
    let details = "<p><strong>" + escapeHtml(heading) + "</strong></p>"
      + "<p>Provider: " + providerLabel + " · Compared: " + Number(result.iterationsCompleted || 0)
      + "/" + Number(result.maxIterations || 0) + " · Elapsed: " + elapsed + "</p>";
    if (result.reason) details += "<p>" + escapeHtml(result.reason) + "</p>";
    if (result.error) details += "<p>Diagnostic: " + escapeHtml(result.error) + "</p>";
    if (result.failure) details += "<p>Failure class: " + escapeHtml(result.failure) + "</p>";
    if (result.result) {
      const execution = result.result;
      details += "<p>Execution status: " + escapeHtml(execution.status || "unknown")
        + (execution.exitCode != null ? " · Exit code: " + escapeHtml(execution.exitCode) : "")
        + (execution.time != null ? " · Time: " + escapeHtml(execution.time) : "")
        + (execution.memory != null ? " · Memory: " + escapeHtml(execution.memory) : "") + "</p>";
      if (execution.compileOutput || execution.compile_output) details += "<h4>Compiler diagnostics</h4><pre>" + escapeHtml(execution.compileOutput || execution.compile_output) + "</pre>";
      if (execution.stderr) details += "<h4>Standard error</h4><pre>" + escapeHtml(execution.stderr) + "</pre>";
      if (execution.stdout != null) details += "<h4>Standard output</h4><pre>" + escapeHtml(execution.stdout) + "</pre>";
    }
    if (result.status === "mismatch") {
      details += "<h4>Failing input</h4><pre>" + escapeHtml(result.input) + "</pre>"
        + "<div class=\"cf-stress-output-grid\"><section><h4>Reference output</h4><pre>" + escapeHtml(result.expected) + "</pre></section>"
        + "<section><h4>Candidate output</h4><pre>" + escapeHtml(result.actual) + "</pre></section></div>"
        + "<p>First differing character: " + Number(result.firstDifferenceIndex) + " · Comparison: " + escapeHtml(result.comparison) + "</p>";
    }
    setResult(details);
  }

  async function runStress() {
    if (controller) return;
    const problem = currentProblem();
    const candidateSource = $("cf-practice-code")?.value || "";
    const referenceSource = $("cf-stress-reference").value;
    if (!problem) { setStatus("Open a Codeforces problem before starting a stress run."); return; }
    if (!candidateSource.trim()) { setStatus("Write the candidate solution in the main editor first."); return; }
    if (!referenceSource.trim()) { setStatus("Add a brute-force/reference solution before starting."); return; }
    const provider = providerFor(candidateSource);
    if (!provider) { setStatus("No compatible C++17 execution provider is registered."); return; }
    if (provider.requiresNetwork !== false) {
      setStatus("Stress runs require a local provider. Judge0 is not used for repeated candidate/reference execution; no code or input was sent.");
      return;
    }
    let generateInput;
    try {
      generateInput = root.LimitlessCodeforcesStressGenerators.createInputGenerator(generatorConfig());
    } catch (error) {
      setStatus(error.message || "The generator configuration is invalid.");
      return;
    }
    const seed = Number($("cf-stress-seed").value);
    if (!Number.isSafeInteger(seed) || seed < 0 || seed > 0xffffffff) {
      setStatus("Seed must be an integer from 0 to 4294967295.");
      return;
    }
    controller = new AbortController();
    lastMismatch = null;
    $("cf-stress-save-counterexample").hidden = true;
    setBusy(true);
    setStatus("Starting bounded local differential stress run…");
    setResult("");
    try {
      const result = await root.LimitlessCodeforcesStress.runDifferentialStress({
        provider,
        candidateSource,
        referenceSource,
        generateInput,
        seed,
        maxIterations: Number($("cf-stress-iterations").value),
        maxDurationMs: Number($("cf-stress-duration").value),
        maxExecutionMs: Number($("cf-stress-execution").value),
        comparison: $("cf-stress-comparison").value,
        signal: controller.signal,
        onProgress(progress) {
          if (progress.status === "running") {
            setStatus("Running locally · " + progress.iterationsCompleted + "/" + progress.maxIterations
              + " comparisons · seed " + progress.seed);
          }
        }
      });
      showResult(result, provider);
      if (result.status === "mismatch") setStatus("Stopped at the first mismatch. Save it as a replayable custom test.");
      else if (result.status === "passed") setStatus("Completed without a mismatch. This is not an official Codeforces verdict.");
      else if (result.status === "cancelled") setStatus("Stress run cancelled. The local provider received an abort signal.");
      else setStatus("Stress run ended: " + result.status + ".");
    } catch (error) {
      setResult("<p>" + escapeHtml(error.message || "Stress execution failed.") + "</p>");
      setStatus("Stress execution failed. Previous saved counterexamples are unchanged.");
    } finally {
      controller = null;
      setBusy(false);
      refreshAvailability();
    }
  }

  async function renderCounterexamples() {
    const host = $("cf-stress-saved-list");
    if (!host) return;
    const problem = currentProblem();
    if (!problem) {
      host.innerHTML = "<p class=\"cf-empty\">Open a problem to view its saved stress counterexamples.</p>";
      return;
    }
    const problemId = String(problem.contestId) + "-" + String(problem.index).toUpperCase();
    if (lastProblemId !== problemId) {
      lastProblemId = problemId;
      lastMismatch = null;
      $("cf-stress-save-counterexample").hidden = true;
    }
    const store = root.LimitlessCodeforcesOffline;
    if (!store?.listCustomTests) {
      host.innerHTML = "<p class=\"cf-empty\">Saved counterexamples are unavailable because local test storage is not ready.</p>";
      return;
    }
    try {
      const tests = await store.listCustomTests(problem);
      const stressTests = tests.filter(test => String(test.label || "").startsWith("Stress "));
      host.innerHTML = stressTests.length ? stressTests.map(test =>
        "<article class=\"cf-stress-saved-item\"><div><strong>" + escapeHtml(test.label) + "</strong><small>"
        + escapeHtml(test.comparisonMode || "tokens") + " comparison · " + test.input.length + " input characters</small><pre>"
        + escapeHtml(test.input.slice(0, 180)) + "</pre></div><button type=\"button\" data-stress-replay=\"" + escapeHtml(test.id)
        + "\">Replay saved case</button></article>"
      ).join("") : "<p class=\"cf-empty\">No stress counterexamples saved for this problem yet.</p>";
    } catch (error) {
      host.innerHTML = "<p class=\"cf-empty\">Saved counterexamples could not be read: " + escapeHtml(error.message || "Storage unavailable.") + "</p>";
    }
  }

  async function saveCounterexample() {
    const problem = currentProblem();
    if (!problem || !lastMismatch) return;
    try {
      const saved = await root.LimitlessCodeforcesOffline.saveStressCounterexample(problem, lastMismatch);
      setStatus("Saved counterexample · seed " + lastMismatch.seed + " · case " + (lastMismatch.iteration + 1) + ".");
      await renderCounterexamples();
      return saved;
    } catch (error) {
      setStatus(error.message || "The counterexample could not be saved.");
    }
  }

  async function replayCounterexample(id) {
    const problem = currentProblem();
    const store = root.LimitlessCodeforcesOffline;
    if (!problem || !store?.getCustomTest) return;
    try {
      const test = await store.getCustomTest(id);
      const invalid = store.validateCustomTest(test, problem);
      if (invalid || !String(test?.label || "").startsWith("Stress ")) throw new Error(invalid || "This is not a saved stress counterexample for the current problem.");
      const sourceCode = $("cf-practice-code").value;
      const provider = providerFor(sourceCode);
      if (!provider) throw new Error("No compatible execution provider is available for this C++17 solution.");
      if (provider.requiresNetwork && !root.navigator.onLine) throw new Error("The selected provider needs an internet connection.");
      const replayController = new AbortController();
      setStatus("Replaying one saved counterexample with " + (provider.label || provider.id) + "…");
      const result = await provider.execute({
        problem,
        sourceCode,
        language: "cpp17",
        compilerOptions: "-std=gnu++17",
        stdin: test.input,
        expectedOutput: test.expectedOutput,
        signal: replayController.signal
      });
      const actual = String(result?.stdout == null ? "" : result.stdout);
      const hasExpected = typeof test.expectedOutput === "string";
      const comparison = hasExpected
        ? root.LimitlessCodeforcesStress.compareOutputs(test.expectedOutput, actual, test.comparisonMode || "tokens")
        : null;
      const matches = result?.status === "Accepted" && (!comparison || comparison.equal);
      setResult("<p><strong>" + (matches ? "Replay passed" : "Replay result: " + escapeHtml(result?.status || "unknown"))
        + "</strong> · " + escapeHtml(provider.label || provider.id) + "</p>"
        + (comparison && !comparison.equal ? "<p>Output mismatch at character " + comparison.firstDifferenceIndex + ".</p>" : "")
        + (result?.compileOutput || result?.compile_output ? "<h4>Compiler diagnostics</h4><pre>" + escapeHtml(result.compileOutput || result.compile_output) + "</pre>" : "")
        + (result?.stderr ? "<h4>Standard error</h4><pre>" + escapeHtml(result.stderr) + "</pre>" : "")
        + "<h4>Saved input</h4><pre>" + escapeHtml(test.input) + "</pre>"
        + (hasExpected ? "<h4>Reference output</h4><pre>" + escapeHtml(test.expectedOutput) + "</pre>" : "")
        + "<h4>Received output</h4><pre>" + escapeHtml(actual) + "</pre>");
      setStatus("Single-case replay finished. Provider: " + (provider.label || provider.id)
        + (provider.requiresNetwork ? " · source and input were sent to the configured remote provider." : " · local execution."));
    } catch (error) {
      setStatus(error.message || "The saved counterexample could not be replayed.");
    }
  }

  function init() {
    const panel = $("cf-stress-workbench");
    if (!panel) return;
    $("cf-stress-generator-type").addEventListener("change", updateGeneratorFields);
    $("cf-stress-weighted").addEventListener("change", updateGeneratorFields);
    $("cf-stress-generate-seed").addEventListener("click", () => {
      const bytes = new Uint32Array(1);
      if (root.crypto?.getRandomValues) root.crypto.getRandomValues(bytes);
      else bytes[0] = Math.floor(Math.random() * 0x100000000);
      $("cf-stress-seed").value = String(bytes[0]);
    });
    $("cf-stress-run").addEventListener("click", runStress);
    $("cf-stress-cancel").addEventListener("click", () => controller?.abort());
    $("cf-stress-save-counterexample").addEventListener("click", saveCounterexample);
    $("cf-stress-saved-list").addEventListener("click", event => {
      const button = event.target.closest("[data-stress-replay]");
      if (button) void replayCounterexample(button.dataset.stressReplay);
    });
    panel.addEventListener("toggle", () => { if (panel.open) void renderCounterexamples(); });
    root.addEventListener("limitless:execution-providers-changed", refreshAvailability);
    $("cf-practice-code").addEventListener("input", refreshAvailability);
    updateGeneratorFields();
    refreshAvailability();
  }

  root.LimitlessCodeforcesStressWorkbench = Object.freeze({
    refresh: renderCounterexamples,
    run: runStress
  });
  if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
