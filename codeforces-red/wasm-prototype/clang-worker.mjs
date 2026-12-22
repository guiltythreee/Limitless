/*
 * Module-worker adapter for the pinned Simfeo Clang/WASI runtime.
 * Keeps the prototype page's stable message contract while the runtime itself
 * executes in a dedicated classic Worker that can be terminated on timeout.
 */
const CPP_HEADERS = [
  "algorithm", "array", "bitset", "cassert", "cctype", "chrono", "climits", "cmath",
  "cfloat", "cstdint", "cstdio", "cstdlib", "cstring", "deque", "functional",
  "iomanip", "iostream", "iterator", "limits", "map", "memory", "numeric",
  "optional", "queue", "random", "set", "sstream", "stack", "string", "tuple",
  "type_traits", "unordered_map", "unordered_set", "utility", "variant", "vector"
].map((header) => `#include <${header}>\n`).join("");

let runtimeWorker = null;
let activeRun = false;
let programReady = false;

function spawnRuntimeWorker() {
  const worker = new Worker(new URL("./worker.js", import.meta.url));
  worker.onmessage = ({ data }) => {
    if (data?.id === "write") {
      self.postMessage({ type: "output", stream: "system", text: String(data.data || "") });
      return;
    }
    if (data?.id === "program-output") {
      self.postMessage({
        type: "output",
        stream: data.data?.stream === "stderr" ? "stderr" : "stdout",
        text: String(data.data?.text || ""),
      });
      return;
    }
    if (data?.id === "program-ready") {
      programReady = true;
      self.postMessage({ type: "status", status: "ready" });
      return;
    }
    if (data?.id === "done") {
      activeRun = false;
      self.postMessage({
        type: "done",
        compileStatus: data.data?.compileFailed || !programReady ? "failed" : "success",
        exitCode: Number.isInteger(data.data?.code) ? data.data.code : 1,
        reason: data.data?.reason || null,
        message: data.data?.message || "",
        stdout: data.data?.stdout || "",
        stderr: data.data?.stderr || "",
        memory: data.data?.memory || null,
      });
      return;
    }
    if (data?.id === "stdin-request") self.postMessage({ type: "stdin-request" });
  };
  worker.onerror = (event) => {
    activeRun = false;
    self.postMessage({
      type: "done",
      compileStatus: "failed",
      exitCode: 1,
      message: event.message || "WASI runtime worker failed.",
    });
    worker.terminate();
    if (runtimeWorker === worker) runtimeWorker = null;
  };
  runtimeWorker = worker;
  return worker;
}

self.onmessage = ({ data }) => {
  if (data?.type === "cancel") {
    runtimeWorker?.terminate();
    runtimeWorker = null;
    activeRun = false;
    programReady = false;
    self.postMessage({ type: "cancelled" });
    return;
  }
  if (data?.type !== "run") return;
  if (activeRun) {
    self.postMessage({
      type: "done",
      compileStatus: "failed",
      exitCode: 1,
      message: "A local compiler run is already active.",
    });
    return;
  }

  activeRun = true;
  programReady = false;
  self.postMessage({ type: "status", status: "compiling" });
  const requestedOutput = Number(data.outputLimitChars);
  const maxOutputBytes = Number.isSafeInteger(requestedOutput)
    ? Math.min(Math.max(requestedOutput, 256), 200000)
    : 200000;

  const worker = runtimeWorker || spawnRuntimeWorker();
  worker.postMessage({
    id: "run",
    data: {
      files: [
        { path: "main.cpp", content: String(data.code || "") },
        { path: "bits/stdc++.h", content: CPP_HEADERS },
      ],
      stdin: String(data.stdin || ""),
      args: "",
      options: {
        std: "gnu++17",
        opt: 2,
        flags: "",
        threads: false,
        debug: false,
        maxMemoryBytes: 256 * 1024 * 1024,
        maxOutputBytes,
      },
    },
  });
};
