(function (root) {
  "use strict";

  // Keep the workspace preferences alongside the editor's existing browser recovery data.
  // Candidate drafts and saved counterexamples remain owned by their existing stores.
  const SETTINGS_PREFIX = "limitless.codeforces.stress-workspace.v1.";
  const HISTORY_LIMIT = 20;
  const HISTORY_STATUSES = new Set([
    "passed", "mismatch", "cancelled", "error", "unsafe-provider", "unsupported-provider",
    "remote-provider-not-supported", "budget-exhausted", "generator-error", "input-limit",
    "reference-failed", "reference-timeout", "reference-error", "candidate-failed",
    "candidate-timeout", "candidate-error", "output-limit"
  ]);
  const SETTING_FIELDS = Object.freeze({
    "cf-stress-reference": "text",
    "cf-stress-generator-type": "generator",
    "cf-stress-min-size": "number",
    "cf-stress-max-size": "number",
    "cf-stress-min-columns": "number",
    "cf-stress-max-columns": "number",
    "cf-stress-min-value": "number",
    "cf-stress-max-value": "number",
    "cf-stress-alphabet": "text",
    "cf-stress-min-edges": "number",
    "cf-stress-max-edges": "number",
    "cf-stress-directed": "check",
    "cf-stress-weighted": "check",
    "cf-stress-include-length": "check",
    "cf-stress-seed": "number",
    "cf-stress-iterations": "number",
    "cf-stress-duration": "number",
    "cf-stress-execution": "number",
    "cf-stress-comparison": "comparison"
  });
  function settingsKey(problem) {
    const contest = Number(problem?.contestId);
    const index = String(problem?.index || "").trim().toUpperCase();
    if (!Number.isSafeInteger(contest) || contest < 1 || !/^[A-Z0-9]{1,20}$/.test(index)) return null;
    return SETTINGS_PREFIX + contest + "-" + index;
  }
  function cleanSettings(values) {
    const clean = {};
    if (!values || typeof values !== "object" || Array.isArray(values)) return clean;
    for (const [id, type] of Object.entries(SETTING_FIELDS)) {
      const value = values[id];
      if (type === "check") {
        if (typeof value === "boolean") clean[id] = value;
      } else if (typeof value === "string") {
        if (id === "cf-stress-reference") {
          if (value.length <= 200000) clean[id] = value;
        } else if (type === "generator") {
          if (["array", "matrix", "string", "tree", "graph"].includes(value)) clean[id] = value;
        } else if (type === "comparison") {
          if (["tokens", "exact"].includes(value)) clean[id] = value;
        } else if (type === "number") {
          if (value === "" || (value.length <= 24 && Number.isFinite(Number(value)))) clean[id] = value;
        } else if (value.length <= 64) clean[id] = value;
      }
    }
    return clean;
  }
  function readSettings(storage, problem) {
    const key = settingsKey(problem);
    if (!key) return { status: "no-problem" };
    try {
      const raw = storage.getItem(key);
      if (raw === null) return { status: "empty" };
      const record = JSON.parse(raw);
      if (!record || record.version !== 1 || !record.values || typeof record.values !== "object" || Array.isArray(record.values)) {
        return { status: "error" };
      }
      return { status: "loaded", values: cleanSettings(record.values), history: cleanHistory(record.history) };
    } catch { return { status: "error" }; }
  }
  function cleanHistory(entries) {
    if (!Array.isArray(entries)) return [];
    return entries.filter(entry => entry && typeof entry === "object" &&
      typeof entry.timestamp === "string" && Number.isFinite(Date.parse(entry.timestamp)) &&
      HISTORY_STATUSES.has(entry.status) && Number.isSafeInteger(entry.seed) && entry.seed >= 0 && entry.seed <= 0xffffffff &&
      Number.isSafeInteger(entry.iterationsCompleted) && entry.iterationsCompleted >= 0 && entry.iterationsCompleted <= 1000 &&
      Number.isSafeInteger(entry.maxIterations) && entry.maxIterations >= 1 && entry.maxIterations <= 1000 &&
      (entry.elapsedMs == null || (Number.isFinite(entry.elapsedMs) && entry.elapsedMs >= 0 && entry.elapsedMs <= 120000)) &&
      (entry.comparison === "exact" || entry.comparison === "tokens") &&
      entry.settings && typeof entry.settings === "object" && !Array.isArray(entry.settings))
      .slice(-HISTORY_LIMIT).map(entry => {
        const settings = cleanSettings(entry.settings);
        delete settings["cf-stress-reference"];
        return {
          timestamp: entry.timestamp, status: entry.status, seed: entry.seed,
          iterationsCompleted: entry.iterationsCompleted, maxIterations: entry.maxIterations,
          elapsedMs: entry.elapsedMs == null ? null : entry.elapsedMs, comparison: entry.comparison,
          provider: typeof entry.provider === "string" ? entry.provider.slice(0, 80) : "Unknown provider",
          settings
        };
      });
  }
  function readRunHistory(storage, problem) {
    const key = settingsKey(problem);
    if (!key) return { status: "no-problem", history: [] };
    try {
      const raw = storage.getItem(key);
      if (raw === null) return { status: "empty", history: [] };
      const record = JSON.parse(raw);
      if (!record || record.version !== 1) return { status: "error", history: [] };
      return { status: "loaded", history: cleanHistory(record.history) };
    } catch { return { status: "error", history: [] }; }
  }
  function appendRunHistory(storage, problem, entry) {
    const key = settingsKey(problem);
    if (!key) return { status: "no-problem" };
    if (cleanHistory([entry]).length !== 1) return { status: "invalid-entry" };
    try {
      const raw = storage.getItem(key);
      const record = raw === null ? null : JSON.parse(raw);
      if (record !== null && (!record || record.version !== 1 || !record.values
        || typeof record.values !== "object" || Array.isArray(record.values))) {
        return { status: "error" };
      }
      const history = cleanHistory([...(record ? cleanHistory(record.history) : []), entry]);
      storage.setItem(key, JSON.stringify({
        version: 1, values: cleanSettings(record ? record.values : {}), history
      }));
      return { status: "saved", history };
    } catch { return { status: "error" }; }
  }
  function writeSettings(storage, problem, values) {
    const key = settingsKey(problem);
    if (!key) return { status: "no-problem" };
    if (typeof values?.["cf-stress-reference"] === "string" && values["cf-stress-reference"].length > 200000) {
      return { status: "too-large" };
    }
    try {
      const raw = storage.getItem(key);
      const record = raw === null ? null : JSON.parse(raw);
      if (record !== null && (!record || record.version !== 1 || !record.values
        || typeof record.values !== "object" || Array.isArray(record.values))) {
        return { status: "error" };
      }
      const history = cleanHistory(record ? record.history : []);
      storage.setItem(key, JSON.stringify({ version: 1, values: cleanSettings(values), history }));
      return { status: "saved" };
    } catch { return { status: "error" }; }
  }
  if (typeof module === "object" && module.exports) {
    module.exports = { SETTING_FIELDS, settingsKey, cleanSettings, cleanHistory, readSettings, readRunHistory, appendRunHistory, writeSettings };
    return;
  }

  const $ = id => root.document.getElementById(id);
  const escapeHtml = value => String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
  })[character]);
  let controller = null;
  let lastMismatch = null;
  let lastProblemId = "";
  let workspaceProblem = null;
  let workspaceGeneration = 0;
  let activeReplay = null;
  let defaultSettings = {};
  let settingsStatus = null;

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

  function renderDifference(value, index) {
    const parts = root.LimitlessCodeforcesStress.differenceSegments(value, index);
    if (parts.atEnd) {
      return escapeHtml(parts.before) + '<mark class="cf-stress-diff-end" aria-label="end of output">∅ end of output</mark>';
    }
    if (!parts.character) return escapeHtml(parts.before);
    return escapeHtml(parts.before) + "<mark>" + escapeHtml(parts.character) + "</mark>" + escapeHtml(parts.after);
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
    $("cf-stress-history-list")?.querySelectorAll("[data-stress-restore-run]").forEach(button => {
      button.disabled = busy;
    });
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

  function collectSettings() {
    const values = {};
    for (const [id, type] of Object.entries(SETTING_FIELDS)) {
      const field = $(id);
      if (field) values[id] = type === "check" ? field.checked : field.value;
    }
    return values;
  }

  function applySettings(values) {
    for (const [id, type] of Object.entries(SETTING_FIELDS)) {
      const field = $(id);
      if (!field || !(id in values)) continue;
      if (type === "check") field.checked = values[id];
      else field.value = values[id];
    }
    updateGeneratorFields();
  }

  function describeSettings(message) {
    if (settingsStatus) settingsStatus.textContent = message;
  }

  function saveWorkspaceSettings() {
    if (!workspaceProblem) return { status: "no-problem" };
    let result;
    try { result = writeSettings(root.localStorage, workspaceProblem, collectSettings()); }
    catch { result = { status: "error" }; }
    describeSettings(result.status === "saved" ? "Reference and settings saved in this browser."
      : result.status === "too-large" ? "Reference exceeds 200,000 characters. Previous recovery copy is unchanged."
      : "Could not save reference and settings in this browser. Keep a separate copy.");
    return result;
  }

  function openWorkspaceSettings(problem) {
    if (!settingsKey(problem)) return;
    const sameProblem = settingsKey(problem) === settingsKey(workspaceProblem);
    // Every open event begins a new workspace session, even when the same
    // catalogue object is reopened after the learner closes the previous one.
    workspaceGeneration++;
    if (controller) controller.abort();
    if (activeReplay) activeReplay.abort();
    workspaceProblem = problem;
    if (sameProblem) {
      if ($("cf-stress-workbench")?.open) void renderCounterexamples(problem);
      return;
    }
    lastProblemId = "";
    lastMismatch = null;
    $("cf-stress-save-counterexample").hidden = true;
    setResult("");
    setStatus("Configure a reference and generator for this problem.");
    applySettings(defaultSettings);
    let result;
    try { result = readSettings(root.localStorage, problem); }
    catch { result = { status: "error" }; }
    if (result.status === "loaded") applySettings(result.values);
    renderRunHistory(problem);
    describeSettings(result.status === "loaded" ? "Restored reference and settings from this browser."
      : result.status === "empty" ? "Reference and settings are saved locally as you edit."
      : "Saved settings could not be read. Browser recovery may be unavailable.");
    if ($("cf-stress-workbench")?.open) void renderCounterexamples(problem);
  }
  function closeWorkspace() {
    workspaceGeneration++;
    if (controller) controller.abort();
    if (activeReplay) activeReplay.abort();
    lastMismatch = null;
    $("cf-stress-save-counterexample").hidden = true;
    setResult("");
    setStatus("Stress work paused because the problem was closed. Reopen it to continue.");
  }

  function renderRunHistory(problem = workspaceProblem) {
    const host = $("cf-stress-history-list");
    if (!host) return;
    if (!problem) { host.textContent = "Open a problem to view its recent stress runs."; return; }
    const result = readRunHistory(root.localStorage, problem);
    if (result.status === "error") {
      host.innerHTML = '<p class="cf-empty">Stress history could not be read from this browser.</p>';
      return;
    }
    const history = result.history.slice().reverse();
    host.innerHTML = history.length ? history.map((entry, index) => {
      const date = new Date(entry.timestamp);
      const stamp = Number.isNaN(date.getTime()) ? entry.timestamp : date.toLocaleString();
      return `<article class="cf-stress-saved-item" role="listitem"><div><strong>${escapeHtml(entry.status)} · seed ${entry.seed}</strong>
        <small>${escapeHtml(stamp)} · ${entry.iterationsCompleted}/${entry.maxIterations} cases · ${entry.elapsedMs == null ? "time not reported" : Math.round(entry.elapsedMs) + " ms"} · ${escapeHtml(entry.comparison)} · ${escapeHtml(entry.provider)}</small></div>
        <button type="button" data-stress-restore-run="${index}"${controller ? " disabled" : ""}>Restore generator settings</button></article>`;
    }).join("") : '<p class="cf-empty">No stress runs recorded for this problem yet.</p>';
  }
  function restoreRunSettings(index) {
    if (controller) { setStatus("Wait for or cancel the active stress run before restoring settings."); return; }
    const entry = readRunHistory(root.localStorage, workspaceProblem).history.slice().reverse()[index];
    if (!entry) { setStatus("That stress run is no longer available."); return; }
    applySettings(entry.settings);
    const saved = saveWorkspaceSettings();
    setStatus(saved.status === "saved"
      ? "Restored seed " + entry.seed + " and generator settings. Review the current candidate and reference before rerunning."
      : "Restored seed " + entry.seed + " for this session, but the settings could not be saved. Copy or export them before leaving.");
  }
  function recordRun(problem, result, provider, settings) {
    const snapshot = { ...settings };
    delete snapshot["cf-stress-reference"];
    const entry = {
      timestamp: new Date().toISOString(),
      status: HISTORY_STATUSES.has(result?.status) ? result.status : "error",
      seed: Number(settings["cf-stress-seed"]),
      iterationsCompleted: Number(result?.iterationsCompleted || 0),
      maxIterations: Number(result?.maxIterations || settings["cf-stress-iterations"]),
      elapsedMs: Number.isFinite(result?.elapsedMs) ? result.elapsedMs : null,
      comparison: settings["cf-stress-comparison"],
      provider: provider?.label || provider?.id || "Unknown provider",
      settings: snapshot
    };
    const saved = appendRunHistory(root.localStorage, problem, entry);
    if (saved.status === "saved") renderRunHistory(problem);
    else describeSettings("Stress run finished, but its history could not be saved in this browser.");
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
      const differenceIndex = Number(result.firstDifferenceIndex);
      details += "<h4>Failing input</h4><pre>" + escapeHtml(result.input) + "</pre>"
        + "<div class=\"cf-stress-output-grid\"><section><h4>Reference output</h4><pre>" + renderDifference(result.expected, differenceIndex) + "</pre></section>"
        + "<section><h4>Candidate output</h4><pre>" + renderDifference(result.actual, differenceIndex) + "</pre></section></div>"
        + "<p>First differing character: " + differenceIndex + " · Comparison: " + escapeHtml(result.comparison)
        + ". The differing character is highlighted; ∅ marks the end of a shorter output.</p>";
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
    const runSettings = collectSettings();
    const runController = new AbortController();
    controller = runController;
    const generation = workspaceGeneration;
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
        signal: runController.signal,
        onProgress(progress) {
          if (generation !== workspaceGeneration) return;
          if (progress.status === "running") {
            setStatus("Running locally · " + progress.iterationsCompleted + "/" + progress.maxIterations
              + " comparisons · seed " + progress.seed);
          }
        }
      });
      if (generation !== workspaceGeneration) return;
      recordRun(problem, result, provider, runSettings);
      showResult(result, provider);
      if (result.status === "mismatch") setStatus("Stopped at the first mismatch. Save it as a replayable custom test.");
      else if (result.status === "passed") setStatus("Completed without a mismatch. This is not an official Codeforces verdict.");
      else if (result.status === "cancelled") setStatus("Stress run cancelled. The local provider received an abort signal.");
      else setStatus("Stress run ended: " + result.status + ".");
    } catch (error) {
      if (generation !== workspaceGeneration) return;
      setResult("<p>" + escapeHtml(error.message || "Stress execution failed.") + "</p>");
      setStatus("Stress execution failed. Previous saved counterexamples are unchanged.");
    } finally {
      if (controller === runController) {
        controller = null;
        setBusy(false);
        refreshAvailability();
      }
    }
  }

  async function renderCounterexamples(problemOverride) {
    const host = $("cf-stress-saved-list");
    if (!host) return;
    const problem = problemOverride || workspaceProblem || currentProblem();
    if (!problem) {
      host.innerHTML = "<p class=\"cf-empty\">Open a problem to view its saved stress counterexamples.</p>";
      return;
    }
    const problemId = String(problem.contestId) + "-" + String(problem.index).toUpperCase();
    const generation = workspaceGeneration;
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
      if (generation !== workspaceGeneration || lastProblemId !== problemId) return;
      const stressTests = tests.filter(test => String(test.label || "").startsWith("Stress "));
      host.innerHTML = stressTests.length ? stressTests.map(test =>
        "<article class=\"cf-stress-saved-item\"><div><strong>" + escapeHtml(test.label) + "</strong><small>"
        + escapeHtml(test.comparisonMode || "tokens") + " comparison · " + test.input.length + " input characters</small><pre>"
        + escapeHtml(test.input.slice(0, 180)) + "</pre></div><button type=\"button\" data-stress-replay=\"" + escapeHtml(test.id)
        + "\">Replay saved case</button></article>"
      ).join("") : "<p class=\"cf-empty\">No stress counterexamples saved for this problem yet.</p>";
    } catch (error) {
      if (generation !== workspaceGeneration || lastProblemId !== problemId) return;
      host.innerHTML = "<p class=\"cf-empty\">Saved counterexamples could not be read: " + escapeHtml(error.message || "Storage unavailable.") + "</p>";
    }
  }

  async function saveCounterexample() {
    const problem = currentProblem();
    if (!problem || !lastMismatch) return;
    const mismatch = lastMismatch;
    const generation = workspaceGeneration;
    try {
      const saved = await root.LimitlessCodeforcesOffline.saveStressCounterexample(problem, mismatch);
      if (generation !== workspaceGeneration) return saved;
      setStatus("Saved counterexample · seed " + mismatch.seed + " · case " + (mismatch.iteration + 1) + ".");
      await renderCounterexamples();
      return saved;
    } catch (error) {
      if (generation === workspaceGeneration) setStatus(error.message || "The counterexample could not be saved.");
    }
  }

  async function replayCounterexample(id) {
    const problem = currentProblem();
    const store = root.LimitlessCodeforcesOffline;
    if (!problem || !store?.getCustomTest) return;
    const generation = workspaceGeneration;
    if (activeReplay) activeReplay.abort();
    const replayController = new AbortController();
    activeReplay = replayController;
    try {
      const test = await store.getCustomTest(id);
      if (generation !== workspaceGeneration || replayController.signal.aborted) return;
      const invalid = store.validateCustomTest(test, problem);
      if (invalid || !String(test?.label || "").startsWith("Stress ")) throw new Error(invalid || "This is not a saved stress counterexample for the current problem.");
      const sourceCode = $("cf-practice-code").value;
      const provider = providerFor(sourceCode);
      if (!provider) throw new Error("No compatible execution provider is available for this C++17 solution.");
      if (provider.requiresNetwork && !root.navigator.onLine) throw new Error("The selected provider needs an internet connection.");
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
      if (generation !== workspaceGeneration || replayController.signal.aborted) return;
      const actual = String(result?.stdout == null ? "" : result.stdout);
      const hasExpected = typeof test.expectedOutput === "string";
      const comparison = hasExpected
        ? root.LimitlessCodeforcesStress.compareOutputs(test.expectedOutput, actual, test.comparisonMode || "tokens")
        : null;
      const matches = result?.status === "Accepted" && (!comparison || comparison.equal);
      const executionDetails = [
        result?.exitCode != null ? "Exit code: " + escapeHtml(result.exitCode) : "",
        result?.time != null ? "Time: " + escapeHtml(result.time) + " s" : "",
        result?.memory != null ? "Memory: " + escapeHtml(result.memory) + " KB" : ""
      ].filter(Boolean);
      const outputMismatch = Boolean(comparison && !comparison.equal);
      setResult("<p><strong>" + (matches ? "Replay passed" : "Replay result: " + escapeHtml(result?.status || "unknown"))
        + "</strong> · " + escapeHtml(provider.label || provider.id) + "</p>"
        + (executionDetails.length ? "<p>" + executionDetails.join(" · ") + "</p>" : "")
        + (outputMismatch ? "<p>First differing character: " + comparison.firstDifferenceIndex + " · Highlighted below; ∅ marks the end of a shorter output.</p>" : "")
        + (result?.compileOutput || result?.compile_output ? "<h4>Compiler diagnostics</h4><pre>" + escapeHtml(result.compileOutput || result.compile_output) + "</pre>" : "")
        + (result?.stderr ? "<h4>Standard error</h4><pre>" + escapeHtml(result.stderr) + "</pre>" : "")
        + "<h4>Saved input</h4><pre>" + escapeHtml(test.input) + "</pre>"
        + (hasExpected ? "<h4>Reference output" + (outputMismatch ? " (normalized)" : "") + "</h4><pre>"
          + (outputMismatch ? renderDifference(comparison.expected, comparison.firstDifferenceIndex) : escapeHtml(test.expectedOutput)) + "</pre>" : "")
        + "<h4>Received output" + (outputMismatch ? " (normalized)" : "") + "</h4><pre>"
        + (outputMismatch ? renderDifference(comparison.actual, comparison.firstDifferenceIndex) : escapeHtml(actual)) + "</pre>");
      setStatus("Single-case replay finished. Provider: " + (provider.label || provider.id)
        + (provider.requiresNetwork ? " · source and input were sent to the configured remote provider." : " · local execution."));
    } catch (error) {
      if (generation === workspaceGeneration && !replayController.signal.aborted) setStatus(error.message || "The saved counterexample could not be replayed.");
    } finally {
      if (activeReplay === replayController) activeReplay = null;
    }
  }

  function init() {
    const panel = $("cf-stress-workbench");
    if (!panel) return;
    defaultSettings = collectSettings();
    settingsStatus = root.document.createElement("p");
    settingsStatus.className = "cf-stress-note";
    settingsStatus.setAttribute("role", "status");
    $("cf-stress-reference").insertAdjacentElement("afterend", settingsStatus);
    for (const id of Object.keys(SETTING_FIELDS)) {
      const field = $(id);
      if (field) {
        field.addEventListener("input", saveWorkspaceSettings);
        field.addEventListener("change", saveWorkspaceSettings);
      }
    }
    root.addEventListener("limitless:codeforces-problem-opened", event => openWorkspaceSettings(event.detail));
    root.addEventListener("limitless:codeforces-problem-closed", closeWorkspace);
    const initialProblem = currentProblem();
    if (initialProblem) openWorkspaceSettings(initialProblem);
    $("cf-stress-generator-type").addEventListener("change", updateGeneratorFields);
    $("cf-stress-weighted").addEventListener("change", updateGeneratorFields);
    $("cf-stress-generate-seed").addEventListener("click", () => {
      const bytes = new Uint32Array(1);
      if (root.crypto?.getRandomValues) root.crypto.getRandomValues(bytes);
      else bytes[0] = Math.floor(Math.random() * 0x100000000);
      $("cf-stress-seed").value = String(bytes[0]);
      saveWorkspaceSettings();
    });
    $("cf-stress-run").addEventListener("click", runStress);
    $("cf-stress-cancel").addEventListener("click", () => controller?.abort());
    $("cf-stress-save-counterexample").addEventListener("click", saveCounterexample);
    $("cf-stress-saved-list").addEventListener("click", event => {
      const button = event.target.closest("[data-stress-replay]");
      if (button) void replayCounterexample(button.dataset.stressReplay);
    });
    $("cf-stress-history-list")?.addEventListener("click", event => {
      const button = event.target.closest("[data-stress-restore-run]");
      if (button) restoreRunSettings(Number(button.dataset.stressRestoreRun));
    });
    panel.addEventListener("toggle", () => { if (panel.open) void renderCounterexamples(); });
    root.addEventListener("limitless:execution-providers-changed", refreshAvailability);
    root.addEventListener("offline", () => {
      if (activeReplay) {
        activeReplay.abort();
        setStatus("Connection lost. The active counterexample replay was cancelled; reconnect and replay it again.");
      }
      refreshAvailability();
    });
    root.addEventListener("online", refreshAvailability);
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
})(typeof window === "undefined" ? globalThis : window);
