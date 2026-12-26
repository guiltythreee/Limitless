(function (root) {
  "use strict";

  const DEFAULT_JUDGE0_BASE_URL = "/api/code-execution";
  let judge0Availability = Object.freeze({ available: false, reason: "No online execution endpoint is configured." });
  let unregisterJudge0Provider = null;
  const providerRegistryKey = "__limitlessCodeforcesExecutionProviders";
  if (!Array.isArray(root[providerRegistryKey])) root[providerRegistryKey] = [];

  function getJudge0Availability() { return judge0Availability; }

  function judge0SubmissionsUrl(token) {
    const base = new URL(DEFAULT_JUDGE0_BASE_URL, root.location.origin);
    const path = base.pathname.replace(/\/+$/, "") + "/submissions"
      + (token == null ? "" : "/" + encodeURIComponent(String(token)));
    base.pathname = path;
    return base.href;
  }

  function wait(milliseconds, signal) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException("Execution was cancelled.", "AbortError"));
        return;
      }
      const timer = root.setTimeout(() => {
        signal?.removeEventListener("abort", abort);
        resolve();
      }, milliseconds);
      function abort() {
        root.clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        reject(new DOMException("Execution was cancelled.", "AbortError"));
      }
      signal?.addEventListener("abort", abort, { once: true });
    });
  }

  async function getSupabaseAccessToken() {
    const auth = root.limitlessSupabase?.auth;
    if (typeof auth?.getSession !== "function") return "";
    try {
      const result = await auth.getSession();
      return String(result?.data?.session?.access_token || "").trim();
    } catch {
      return "";
    }
  }

  function createJudge0Provider(options = {}) {
    const fetchImpl = options.fetchImpl || root.fetch.bind(root);
    const pollIntervalMs = Number.isFinite(options.pollIntervalMs) ? options.pollIntervalMs : 800;
    const maxPolls = Number.isFinite(options.maxPolls) ? options.maxPolls : 20;

    return Object.freeze({
      id: "judge0-compatible",
      label: "Configured online runner",
      priority: 100,
      requiresNetwork: true,
      canExecute(context) {
        return context?.language === "cpp17" && getJudge0Availability().available;
      },
      async execute(context) {
        const accessToken = await getSupabaseAccessToken();
        if (!accessToken) throw new Error("Sign in to use the configured online runner.");
        const authorization = "Bearer " + accessToken;
        const endpoint = judge0SubmissionsUrl();
        const response = await fetchImpl(endpoint + "?base64_encoded=false&wait=false", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: authorization },
          body: JSON.stringify({
            source_code: String(context.sourceCode || ""),
            language_id: 54,
            compiler_options: String(context.compilerOptions || "-std=gnu++17"),
            stdin: String(context.stdin == null ? "" : context.stdin),
            cpu_time_limit: 2,
            cpu_extra_time: 1,
            memory_limit: 256000
          }),
          signal: context.signal
        });
        if (!response.ok) throw new Error("Judge0 returned HTTP " + response.status + ". It may be rate-limited; retry shortly.");
        const created = await response.json();
        if (!created || !created.token) throw new Error("Judge0 did not return a submission token.");

        let result = null;
        for (let attempt = 0; attempt < maxPolls; attempt++) {
          await wait(pollIntervalMs, context.signal);
          const poll = await fetchImpl(judge0SubmissionsUrl(created.token)
            + "?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token", {
            headers: { Accept: "application/json", Authorization: authorization },
            signal: context.signal
          });
          if (!poll.ok) throw new Error("Judge0 status request failed (HTTP " + poll.status + ").");
          result = await poll.json();
          if (result?.status && Number(result.status.id) > 2) break;
        }
        if (!result?.status || Number(result.status.id) <= 2) {
          throw new Error("Judge0 execution is still queued. Retry the test in a moment.");
        }
        return {
          status: result.status.description || "Unknown status",
          exitCode: result.exit_code,
          stdout: result.stdout,
          stderr: result.stderr,
          compileOutput: result.compile_output,
          time: result.time,
          memory: result.memory,
          token: created.token
        };
      }
    });
  }

  function registerProvider(provider) {
    if (!provider || typeof provider.id !== "string" || !provider.id.trim()
      || typeof provider.canExecute !== "function" || typeof provider.execute !== "function") {
      throw new TypeError("An execution provider requires a stable id, canExecute(context), and execute(context).");
    }
    const normalized = Object.freeze({
      ...provider,
      label: typeof provider.label === "string" && provider.label.trim() ? provider.label : provider.id,
      priority: Number.isFinite(provider.priority) ? provider.priority : 50,
      requiresNetwork: provider.requiresNetwork !== false
    });
    const existing = root[providerRegistryKey].findIndex((item) => item.id === normalized.id);
    if (existing >= 0) root[providerRegistryKey].splice(existing, 1, normalized);
    else root[providerRegistryKey].push(normalized);
    root[providerRegistryKey].sort((left, right) => Number(left.priority) - Number(right.priority));
    root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
    return () => {
      const index = root[providerRegistryKey].findIndex((item) => item === normalized);
      if (index >= 0) {
        root[providerRegistryKey].splice(index, 1);
        root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
      }
    };
  }

  function selectProvider(context) {
    const candidates = context?.providerId
      ? root[providerRegistryKey].filter(provider => provider.id === context.providerId)
      : root[providerRegistryKey].filter(provider => provider.requiresNetwork === false);
    for (const provider of candidates) {
      try {
        if (provider.canExecute(context) === true) return provider;
      } catch {
        // A capability probe must not prevent another provider from being considered.
      }
    }
    return null;
  }

  async function refreshJudge0Availability() {
    let configured = false;
    let available = false;
    try {
      const response = await root.fetch(new URL("/api/code-execution/config", root.location.origin).href, {
        headers: { Accept: "application/json" }, credentials: "same-origin"
      });
      if (response.ok) configured = (await response.json())?.available === true;
    } catch { /* The remote provider is optional; local execution remains usable. */ }
    let reason = configured ? "Sign in to use the configured online runner." : "No online execution endpoint is configured.";
    if (configured) available = Boolean(await getSupabaseAccessToken());
    if (available) reason = "";
    judge0Availability = Object.freeze({ available, reason });
    if (available && !unregisterJudge0Provider) unregisterJudge0Provider = registerProvider(createJudge0Provider());
    else if (!available && unregisterJudge0Provider) { unregisterJudge0Provider(); unregisterJudge0Provider = null; }
    return judge0Availability;
  }

  root.LimitlessCodeforcesExecution = Object.freeze({
    registerProvider,
    selectProvider,
    getJudge0Endpoint: judge0SubmissionsUrl,
    getJudge0Availability,
    refreshJudge0Availability,
    getProviders: () => root[providerRegistryKey].map(({ id, label, priority }) => ({ id, label, priority }))
  });
  if (typeof root.addEventListener === "function") root.addEventListener("online", refreshJudge0Availability);
  const auth = root.limitlessSupabase?.auth;
  if (typeof auth?.onAuthStateChange === "function") {
    auth.onAuthStateChange((event) => {
      if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "TOKEN_REFRESHED") {
        root.setTimeout(() => refreshJudge0Availability(), 0);
      }
    });
  }
  refreshJudge0Availability();
})(window);
