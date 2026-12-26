// Offline C++17 compiler: explicit one-time download, then a local execution
// provider behind the existing LimitlessCodeforcesExecution registry.
(function (root) {
  "use strict";

  const BASE = "/codeforces-red/wasm-prototype/";
  const CACHE = "limitless-codeforces-compiler-v1";
  const MARKER = BASE + "installed.json";
  const MANIFEST = BASE + "runtime/asset-manifest.json";
  const FILES = ["clang-worker.mjs", "worker.js", "wasi.js", "tar.js", "stdin-channel.js",
    "debuginfo.js", "dbgrewrite.js", "dbgsession.js", "dwarfinfo.js", "throw_shim.cpp", "cwd_shim.cpp"];

  let worker = null;
  let queue = Promise.resolve();
  let unregister = null;

  async function sha256(buffer) {
    const digest = await root.crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
  }

  async function fetchFresh(url) {
    const response = await root.fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("Compiler file unavailable (HTTP " + response.status + "): " + url);
    return response;
  }

  async function readWithProgress(response, onBytes) {
    if (!response.body) return response.arrayBuffer();
    const reader = response.body.getReader();
    const parts = [];
    let size = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return new Blob(parts).arrayBuffer();
      parts.push(value);
      size += value.byteLength;
      onBytes(size);
    }
  }

  // The small compiler scripts are cached with the 42 MB download. Refresh them
  // while online so that fixes reach browsers that already downloaded it.
  async function refreshScripts() {
    try {
      const cache = await root.caches.open(CACHE);
      for (const name of FILES) await cache.put(BASE + name, await fetchFresh(BASE + name));
    } catch { /* Offline: keep the saved copies. */ }
  }

  async function isInstalled() {
    try {
      if (!(await root.caches.has(CACHE))) return false;
      const cache = await root.caches.open(CACHE);
      const marker = await cache.match(MARKER);
      if (!marker) return false;
      for (const url of (await marker.json()).urls) {
        if (!(await cache.match(url))) return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  async function remove() {
    stopWorker();
    unregister?.();
    unregister = null;
    await root.caches.delete(CACHE);
  }

  async function download(onProgress = () => {}) {
    await remove();
    try {
      const manifestResponse = await fetchFresh(MANIFEST);
      const manifest = await manifestResponse.clone().json();
      const cache = await root.caches.open(CACHE);
      const urls = [];
      let received = 0;
      for (const asset of manifest.assets) {
        const parts = [];
        for (const chunk of asset.chunks) {
          const bytes = await readWithProgress(await fetchFresh(BASE + "runtime/" + chunk.path),
            done => onProgress(received + done, manifest.totalBytes));
          if (bytes.byteLength !== chunk.size || (await sha256(bytes)) !== chunk.sha256) {
            throw new Error("Downloaded compiler file failed its integrity check. Retry the download.");
          }
          parts.push(bytes);
          received += bytes.byteLength;
        }
        const url = BASE + "runtime/" + asset.path;
        await cache.put(url, new Response(new Blob(parts), { headers: { "Content-Type": "application/gzip" } }));
        urls.push(url);
      }
      for (const name of FILES) {
        await cache.put(BASE + name, await fetchFresh(BASE + name));
        urls.push(BASE + name);
      }
      await cache.put(MARKER, new Response(JSON.stringify({ urls })));
      try { await root.navigator.storage?.persist?.(); } catch { /* best effort */ }
      register();
    } catch (error) {
      await root.caches.delete(CACHE);
      throw error;
    }
  }

  function stopWorker() {
    worker?.terminate();
    worker = null;
  }

  // One compile or run at a time. The worker is kept alive between calls so a
  // stress loop reuses the already compiled programs.
  function send(context, compileOnly) {
    const task = queue.then(() => new Promise((resolve, reject) => {
      const signal = context.signal;
      const aborted = () => new DOMException("Execution was cancelled.", "AbortError");
      if (signal?.aborted) { reject(aborted()); return; }
      if (!worker) worker = new Worker(BASE + "clang-worker.mjs", { type: "module" });
      const active = worker;
      let log = "";
      let startedAt = null;

      function finish(callback, value) {
        signal?.removeEventListener("abort", abort);
        active.onmessage = active.onerror = null;
        callback(value);
      }
      function abort() {
        stopWorker();
        finish(reject, aborted());
      }
      signal?.addEventListener("abort", abort, { once: true });
      active.onerror = event => {
        stopWorker();
        finish(reject, new Error(event.message || "The local compiler could not start."));
      };
      active.onmessage = ({ data }) => {
        if (data.type === "output" && data.stream === "system") {
          if (log.length < 20000) log += data.text;
        } else if (data.type === "status" && data.status === "ready") {
          startedAt = Date.now();
        } else if (data.type === "done") {
          if (data.reason === "timeout") stopWorker();
          let status = "Accepted";
          if (data.compileStatus !== "success") status = "Compilation Error";
          else if (data.reason === "timeout") status = "Time Limit Exceeded";
          else if (data.reason === "output-limit") status = "Output Limit Exceeded";
          else if (data.exitCode !== 0) status = "Runtime Error";
          const plainLog = log.replace(/\u001b\[[0-9;]*m/g, "");
          let compileOutput = "";
          let stderr = data.stderr || "";
          if (status === "Compilation Error") {
            compileOutput = (plainLog + (data.message || "")).trim();
            // The log echoes the compiler command, whose -I/work/ext/pb_ds path
            // would match on every failure, so look only at the error lines.
            const errors = compileOutput.split("\n").filter(line => line.includes("error:")).join("\n");
            if (/ext\/|extc\+\+|_Find_(first|next)|__gnu_(pbds|cxx)/.test(errors)) {
              compileOutput += "\n\nThis uses a GCC-only library (rope, _Find_first, PBDS hash tables and similar; ordered_set does work). The offline compiler cannot build it, but Codeforces G++ can.";
            }
          } else if (status === "Runtime Error") {
            const trap = plainLog.match(/Runtime trap: [^\n]*/)?.[0];
            if (trap) stderr = (stderr + "\n" + trap).trim();
            if (trap && /call stack/i.test(trap)) {
              stderr += "\nRecursion went deeper than this browser allows. Codeforces allows much deeper recursion, so this is not proof your solution is wrong. Test with a smaller input or use an explicit stack.";
            }
          }
          finish(resolve, {
            ok: status === "Accepted",
            status,
            exitCode: data.exitCode,
            stdout: data.stdout || "",
            stderr,
            compileOutput,
            time: startedAt ? Number(((Date.now() - startedAt) / 1000).toFixed(3)) : undefined
          });
        }
      };
      active.postMessage({
        type: "run",
        code: String(context.sourceCode || ""),
        stdin: String(context.stdin == null ? "" : context.stdin),
        outputLimitChars: context.limits?.maxOutputChars,
        compileOnly
      });
    }));
    queue = task.catch(() => {});
    return task;
  }

  function register() {
    if (unregister || !root.LimitlessCodeforcesExecution) return;
    unregister = root.LimitlessCodeforcesExecution.registerProvider({
      id: "local-clang",
      label: "Local C++17 (on this device)",
      priority: 10,
      requiresNetwork: false,
      stressCapabilities: Object.freeze({
        dedicatedWorker: true,
        terminatesOnAbort: true,
        enforcesOutputLimit: true,
        enforcesMemoryLimit: true
      }),
      canExecute: context => context?.language === "cpp17",
      prepare: context => send(context, true),
      execute: context => send(context, false)
    });
  }

  function mountPanel(document) {
    const anchor = document.getElementById("cf-practice-run-help");
    if (!anchor || !root.caches || !root.navigator.serviceWorker) return;
    const panel = document.createElement("div");
    panel.id = "cf-local-compiler";
    panel.className = "cf-practice-run-note";
    const text = document.createElement("span");
    text.id = "cf-local-compiler-status";
    text.setAttribute("role", "status");
    const button = document.createElement("button");
    button.type = "button";
    button.id = "cf-local-compiler-button";
    button.className = "cf-practice-close";
    panel.append(text, " ", button);
    anchor.before(panel);

    let installed = false;
    function show(message, label) {
      text.textContent = message;
      button.textContent = label;
      button.disabled = false;
    }
    async function refresh() {
      installed = await isInstalled();
      if (installed) {
        await refreshScripts();
        register();
        show(root.navigator.serviceWorker.controller
          ? "Offline C++ compiler is ready. Code runs on this device, with or without internet."
          : "Offline C++ compiler is ready. Reload this page once before using it without internet.", "Remove compiler");
      } else {
        show("Offline C++ compiler is not downloaded (about 42 MB, one time).", "Download compiler");
      }
    }
    async function waitForControl() {
      const workers = root.navigator.serviceWorker;
      if (workers.controller) return;
      text.textContent = "Downloaded. Finishing setup…";
      let timer;
      await new Promise(resolve => {
        workers.addEventListener("controllerchange", resolve, { once: true });
        timer = root.setTimeout(resolve, 60000);
      });
      root.clearTimeout(timer);
    }
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        if (installed) await remove();
        else {
          button.textContent = "Downloading…";
          text.textContent = "Starting compiler download…";
          await download((done, total) => {
            text.textContent = "Downloading compiler… " + Math.min(100, Math.floor((done / total) * 100)) + "% of " + Math.round(total / 1048576) + " MB";
          });
          button.textContent = "Setting up…";
          await waitForControl();
        }
        await refresh();
      } catch (error) {
        installed = false;
        show("Compiler download failed: " + error.message, "Retry download");
      }
    });
    void refresh();
  }

  root.LimitlessCodeforcesLocalCompiler = Object.freeze({ isInstalled, download, remove });
  if (root.document) mountPanel(root.document);
})(window);
