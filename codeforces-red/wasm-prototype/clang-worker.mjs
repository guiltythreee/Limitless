/*
 * Isolated local C++17 compiler prototype for Limitless.
 * Compiler package: @yowasp/clang@22.0.0-git20542-10 (npm metadata declares ISC; bundled LLVM components carry Apache-2.0 WITH LLVM-exception).
 * Browser execution uses WASI preview1 with no filesystem or network imports.
 * Based on the MIT-licensed devtoolry/clang-in-browser worker, adapted for GNU++17 fixtures.
 */
import { createWasi } from "./wasi-host.mjs";

const CLANG_BASE = "https://cdn.jsdelivr.net/npm/@yowasp/clang@22.0.0-git20542-10/";
const DEFAULT_OUTPUT_LIMIT = 200000;
const CPP_HEADERS = [
  "algorithm", "array", "bitset", "cassert", "cctype", "chrono", "climits", "cmath",
  "cfloat", "cstdint", "cstdio", "cstdlib", "cstring", "deque", "functional",
  "iomanip", "iostream", "iterator", "limits", "map", "memory", "numeric",
  "optional", "queue", "random", "set", "sstream", "stack", "string", "tuple",
  "type_traits", "unordered_map", "unordered_set", "utility", "variant", "vector"
].map((header) => `#include <${header}>\n`).join("");

class OutputLimitError extends Error {
  constructor(limit) {
    super(`Program output exceeded the ${limit}-character local limit.`);
    this.name = "OutputLimitError";
  }
}

let toolchain = null;
let cppRuntime = null;
let outputWritten = 0;
let outputLimit = DEFAULT_OUTPUT_LIMIT;

function emit(stream, text) {
  if (!text) return;
  if (outputWritten + text.length > outputLimit) {
    const remaining = Math.max(0, outputLimit - outputWritten);
    if (remaining) self.postMessage({ type: "output", stream, text: text.slice(0, remaining) });
    outputWritten += remaining;
    throw new OutputLimitError(outputLimit);
  }
  outputWritten += text.length;
  self.postMessage({ type: "output", stream, text });
}

function lineBuffered(stream) {
  const decoder = new TextDecoder();
  let pending = "";
  const write = (bytes) => {
    if (!bytes) return;
    pending += decoder.decode(bytes, { stream: true });
    const end = pending.lastIndexOf("\n") + 1;
    if (end > 0) {
      emit(stream, pending.slice(0, end));
      pending = pending.slice(end);
    }
  };
  write.end = () => emit(stream, pending + decoder.decode());
  return write;
}

async function clang(driver, args, files) {
  const stdout = lineBuffered("system");
  const stderr = lineBuffered("stderr");
  try {
    if (toolchain.commands?.[driver]) {
      return await toolchain.commands[driver](args, files, {
        stdout,
        stderr,
        decodeASCII: false,
        fetchProgress: ({ totalLength, doneLength }) => {
          if (totalLength > 0) {
            const pct = Math.min(100, Math.floor((100 * doneLength) / totalLength));
            self.postMessage({ type: "download-progress", percent: pct });
          }
        },
      });
    }
    if (typeof toolchain.runClang === "function" && driver === "clang++") {
      return await toolchain.runClang([driver, ...args], files);
    }
    throw new Error("Pinned Clang package exposes neither commands['clang++'] nor runClang().");
  } catch (error) {
    if (toolchain?.Exit && error instanceof toolchain.Exit) return null;
    throw error;
  } finally {
    stdout.end();
    stderr.end();
  }
}

async function loadCppRuntime() {
  if (cppRuntime) return cppRuntime;
  const response = await fetch(new URL("./eh.cpp", import.meta.url));
  if (!response.ok) throw new Error("Could not load the local exception compatibility stub.");
  const ehSource = await response.text();
  const built = await clang("clang++", ["-std=c++20", "-O2", "-c", "eh.cpp", "-o", "eh.o"], { "eh.cpp": ehSource });
  if (!built?.["eh.o"]) throw new Error("Could not prepare the C++ runtime stub.");
  cppRuntime = {
    "eh.o": built["eh.o"],
    include: { bits: { "stdc++.h": CPP_HEADERS } },
  };
  return cppRuntime;
}

async function compileCpp(source) {
  const runtime = await loadCppRuntime();
  const files = { "main.cpp": source, ...runtime };
  const args = [
    "-std=gnu++17",
    "-O2",
    "-Wall",
    "-fno-color-diagnostics",
    "-Wl,--max-memory=268435456",
    "-Wl,-z,stack-size=8388608",
    "-isystem", "/include",
    "main.cpp",
    "eh.o",
    "-o", "main.wasm",
  ];
  const output = await clang("clang++", args, files);
  return output?.["main.wasm"] ?? null;
}

self.onmessage = async ({ data }) => {
  if (!data || data.type !== "run") return;
  outputWritten = 0;
  outputLimit = Math.max(256, Math.min(DEFAULT_OUTPUT_LIMIT, Number(data.outputLimitChars) || DEFAULT_OUTPUT_LIMIT));
  self.postMessage({ type: "status", status: "busy" });
  try {
    if (!toolchain) {
      self.postMessage({ type: "status", status: "loading" });
      toolchain = await import(`${CLANG_BASE}gen/bundle.js`);
      if (!toolchain.commands?.["clang++"]) {
        throw new Error("Pinned Clang package does not expose the expected clang++ command API.");
      }
    }
    self.postMessage({ type: "status", status: "compiling" });
    const binary = await compileCpp(String(data.code || ""));
    if (!binary) {
      self.postMessage({ type: "done", compileStatus: "failed", exitCode: 1 });
      return;
    }
    const module = await WebAssembly.compile(binary);
    const wasi = createWasi({
      args: ["main"],
      stdin: new TextEncoder().encode(String(data.stdin || "")),
      write: (fd, text) => emit(fd === 2 ? "stderr" : "stdout", text),
    });
    const instance = await WebAssembly.instantiate(module, wasi.imports);
    self.postMessage({ type: "status", status: "ready" });
    const exitCode = wasi.start(instance);
    self.postMessage({ type: "done", compileStatus: "success", exitCode });
  } catch (error) {
    if (error instanceof OutputLimitError) {
      self.postMessage({ type: "done", compileStatus: "success", reason: "output-limit", exitCode: 122 });
      return;
    }
    if (error instanceof WebAssembly.RuntimeError) {
      const exitCode = error.message.includes("unreachable") ? 134 : 139;
      self.postMessage({ type: "output", stream: "stderr", text: `Runtime trap: ${error.message}\n` });
      self.postMessage({ type: "done", compileStatus: "success", exitCode });
      return;
    }
    const message = error && error.message ? error.message : String(error);
    self.postMessage({ type: "output", stream: "stderr", text: message + "\n" });
    self.postMessage({ type: "done", compileStatus: "failed", exitCode: 1 });
  }
};
