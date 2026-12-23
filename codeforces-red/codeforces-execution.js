(function (root) {
  "use strict";

  const DEFAULT_JUDGE0_BASE_URL = "https://ce.judge0.com";
  const JUDGE0_CORS_BLOCKED_ORIGINS = new Set(["https://limitless.beyondthelimits.workers.dev"]);
  function getJudge0Availability() {
    const origin = String(root.location?.origin || "");
    if (JUDGE0_CORS_BLOCKED_ORIGINS.has(origin)) {
      return Object.freeze({
        available: false,
        reason: "Remote Judge0 execution is disabled on this production site because its submission response does not allow browser access (CORS). No source code or test input will be sent to Judge0. A compatible local provider, when available, remains usable."
      });
    }
    return Object.freeze({ available: true, reason: "" });
  }
  const providers = [];

  function judge0SubmissionsUrl(token) {
    const setting = root.document.querySelector('meta[name="limitless-code-execution-base-url"]');
    const configured = setting && typeof setting.content === "string" ? setting.content.trim() : "";
    let base;
    try {
      base = new URL(configured || DEFAULT_JUDGE0_BASE_URL, root.location.origin);
    } catch {
      throw new Error("The code-execution endpoint is not a valid URL.");
    }
    if ((base.protocol !== "https:" && base.origin !== root.location.origin)
      || base.username || base.password || base.search || base.hash) {
      throw new Error("The code-execution endpoint must use HTTPS (or this app origin) and cannot contain credentials or query parameters.");
    }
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

  function createJudge0Provider(options = {}) {
    const fetchImpl = options.fetchImpl || root.fetch.bind(root);
    const pollIntervalMs = Number.isFinite(options.pollIntervalMs) ? options.pollIntervalMs : 800;
    const maxPolls = Number.isFinite(options.maxPolls) ? options.maxPolls : 20;

    return Object.freeze({
      id: "judge0-ce",
      label: "Judge0 CE",
      priority: 100,
      requiresNetwork: true,
      canExecute(context) {
        return context?.language === "cpp17" && getJudge0Availability().available;
      },
      async execute(context) {
        const endpoint = judge0SubmissionsUrl();
        const response = await fetchImpl(endpoint + "?base64_encoded=false&wait=false", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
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
            headers: { Accept: "application/json" },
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
    const existing = providers.findIndex((item) => item.id === normalized.id);
    if (existing >= 0) providers.splice(existing, 1, normalized);
    else providers.push(normalized);
    providers.sort((left, right) => Number(left.priority) - Number(right.priority));
    root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
    return () => {
      const index = providers.findIndex((item) => item === normalized);
      if (index >= 0) {
        providers.splice(index, 1);
        root.dispatchEvent(new root.CustomEvent("limitless:execution-providers-changed"));
      }
    };
  }

  function selectProvider(context) {
    for (const provider of providers) {
      try {
        if (provider.canExecute(context) === true) return provider;
      } catch {
        // A capability probe must not prevent another provider from being considered.
      }
    }
    return null;
  }

  registerProvider(createJudge0Provider());

  root.LimitlessCodeforcesExecution = Object.freeze({
    registerProvider,
    selectProvider,
    getJudge0Endpoint: judge0SubmissionsUrl,
    getJudge0Availability,
    getProviders: () => providers.map(({ id, label, priority }) => ({ id, label, priority }))
  });
})(window);
