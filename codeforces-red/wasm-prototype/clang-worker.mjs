/*
 * Module-worker adapter for the pinned Simfeo Clang/WASI runtime.
 * Keeps the prototype page's stable message contract while the runtime itself
 * executes in a dedicated classic Worker that can be terminated on timeout.
 */
const CPP_HEADERS = [
  "algorithm",
  "any",
  "array",
  "atomic",
  "bitset",
  "charconv",
  "chrono",
  "codecvt",
  "complex",
  "condition_variable",
  "deque",
  "exception",
  "execution",
  "filesystem",
  "forward_list",
  "fstream",
  "functional",
  "future",
  "initializer_list",
  "iomanip",
  "ios",
  "iosfwd",
  "iostream",
  "istream",
  "iterator",
  "limits",
  "list",
  "locale",
  "map",
  "memory",
  "memory_resource",
  "mutex",
  "new",
  "numeric",
  "optional",
  "ostream",
  "queue",
  "random",
  "ratio",
  "regex",
  "scoped_allocator",
  "set",
  "shared_mutex",
  "sstream",
  "stack",
  "stdexcept",
  "streambuf",
  "string",
  "string_view",
  "strstream",
  "system_error",
  "thread",
  "tuple",
  "typeindex",
  "typeinfo",
  "type_traits",
  "unordered_map",
  "unordered_set",
  "utility",
  "valarray",
  "variant",
  "vector",
  "cassert",
  "ccomplex",
  "cctype",
  "cerrno",
  "cfenv",
  "cfloat",
  "cinttypes",
  "ciso646",
  "cstdalign",
  "cstdbool",
  "climits",
  "clocale",
  "cmath",
  "csetjmp",
  "csignal",
  "cstdarg",
  "cstddef",
  "cstdint",
  "cstdio",
  "cstdlib",
  "cstring",
  "ctgmath",
  "ctime",
  "cuchar",
  "cwchar",
  "cwctype"
].map((header) => `#include <${header}>\n`).join("") +
  // libstdc++ helpers that G++ solutions commonly rely on.
  "namespace std {\n" +
  "template <class T> constexpr int __lg(T n) { return 63 - __builtin_clzll(static_cast<unsigned long long>(n)); }\n" +
  "template <class T> constexpr T __gcd(T a, T b) { while (b) { T t = a % b; a = b; b = t; } return a; }\n" +
  "}\n";

let runtimeWorker = null;
let activeRun = false;
let programReady = false;
let compileTimer = null;
let executionTimer = null;
const COMPILE_TIMEOUT_MS = 120000;
const EXECUTION_TIMEOUT_MS = 10000;

function clearRunTimers() {
  clearTimeout(compileTimer);
  clearTimeout(executionTimer);
  compileTimer = null;
  executionTimer = null;
}

function terminateTimedOutRun(stage) {
  const worker = runtimeWorker;
  runtimeWorker = null;
  worker?.terminate();
  activeRun = false;
  const compiled = programReady;
  programReady = false;
  clearRunTimers();
  self.postMessage({
    type: 'done',
    compileStatus: compiled ? 'success' : 'failed',
    exitCode: 124,
    reason: 'timeout',
    message: stage === 'compile'
      ? 'Local compilation exceeded the 120 second time limit.'
      : 'Program execution exceeded the 10 second time limit.',
  });
}

function spawnRuntimeWorker() {
  const worker = new Worker(new URL("./worker.js", import.meta.url));
  worker.onmessage = ({ data }) => {
    // A cancelled or timed-out worker may already have queued a message. Never
    // let a stale run mutate the state or output of a newer run.
    if (runtimeWorker !== worker || !activeRun) return;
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
      clearTimeout(compileTimer);
      compileTimer = null;
      executionTimer = setTimeout(() => terminateTimedOutRun('execution'), EXECUTION_TIMEOUT_MS);
      self.postMessage({ type: "status", status: "ready" });
      return;
    }
    if (data?.id === "done") {
      clearRunTimers();
      activeRun = false;
      self.postMessage({
        type: "done",
        compileStatus: data.data?.compileFailed || (!programReady && !data.data?.compiledOnly) ? "failed" : "success",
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
    if (runtimeWorker !== worker || !activeRun) return;
    clearRunTimers();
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
    clearRunTimers();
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
  clearRunTimers();
  compileTimer = setTimeout(() => terminateTimedOutRun('compile'), COMPILE_TIMEOUT_MS);
  self.postMessage({ type: "status", status: "compiling" });
  const code = String(data.code || '');
  const stdin = String(data.stdin || '');
  const encoder = new TextEncoder();
  if (encoder.encode(code).byteLength > 256 * 1024) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Source file exceeds the 256 KiB per-file limit.' });
    return;
  }
  if (encoder.encode(stdin).byteLength > 1024 * 1024) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Standard input exceeds the 1 MiB input limit.' });
    return;
  }
  if (Array.isArray(data.files) && (data.files.length === 0 || data.files.length > 32)) {
    clearRunTimers();
    activeRun = false;
    self.postMessage({ type: 'done', compileStatus: 'failed', exitCode: 1,
      message: 'Project must contain between 1 and 32 user files.' });
    return;
  }
  const requestedOutput = Number(data.outputLimitChars);
  const maxOutputBytes = Number.isSafeInteger(requestedOutput)
    ? Math.min(Math.max(requestedOutput, 256), 200000)
    : 200000;

  const worker = runtimeWorker || spawnRuntimeWorker();
  const projectFiles = Array.isArray(data.files)
    ? data.files.slice()
    : [{ path: "main.cpp", content: code }];
  if (!projectFiles.some((file) => file.path === "bits/stdc++.h")) {
    projectFiles.push({ path: "bits/stdc++.h", content: CPP_HEADERS, virtual: true });
  }
  worker.postMessage({
    id: "run",
    data: {
      compileOnly: data.compileOnly === true,
      files: projectFiles,
      stdin,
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
