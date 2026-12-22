import assert from "node:assert/strict";
import { closeSync, mkdtempSync, openSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync } from "node:zlib";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const packageRoot = process.env.YOWASP_CLANG_PACKAGE;
assert.ok(packageRoot, "YOWASP_CLANG_PACKAGE must point to the exact installed @yowasp/clang package");
const packageJson = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
const expectedVersion = process.env.YOWASP_CLANG_VERSION ?? "21.1.4-3";
assert.equal(packageJson.version, expectedVersion, "installed compiler package must match the selected exact version");
process.stdout.write("Testing exact @yowasp/clang version " + expectedVersion + "\\n");
const { runClang, Exit } = await import(pathToFileURL(join(packageRoot, "gen", "bundle.js")).href);

function readLeb(bytes, cursor) {
  let value = 0;
  let shift = 0;
  while (cursor.offset < bytes.length && shift <= 35) {
    const byte = bytes[cursor.offset++];
    value |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return value >>> 0;
    shift += 7;
  }
  throw new Error("Invalid or truncated WebAssembly LEB128 integer");
}

function readLebBig(bytes, cursor) {
  let value = 0n;
  let shift = 0n;
  while (cursor.offset < bytes.length && shift <= 70n) {
    const byte = bytes[cursor.offset++];
    value |= BigInt(byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return value;
    shift += 7n;
  }
  throw new Error("Invalid or truncated WebAssembly 64-bit LEB128 integer");
}

function readLimits(bytes, cursor) {
  const flags = readLeb(bytes, cursor);
  const memory64 = (flags & 0x04) !== 0;
  const readValue = memory64 ? readLebBig : readLeb;
  const minimum = readValue(bytes, cursor);
  const maximum = (flags & 0x01) !== 0 ? readValue(bytes, cursor) : null;
  return { minimum, maximum, shared: (flags & 0x02) !== 0, memory64 };
}

function skipName(bytes, cursor) {
  const length = readLeb(bytes, cursor);
  cursor.offset += length;
  if (cursor.offset > bytes.length) throw new Error("Truncated WebAssembly name");
}

function parseCoreWasmMemories(bytes) {
  if (bytes.length < 8 || bytes[0] !== 0 || bytes[1] !== 0x61 || bytes[2] !== 0x73 || bytes[3] !== 0x6d) return null;
  if (bytes[4] !== 1 || bytes[5] !== 0 || bytes[6] !== 0 || bytes[7] !== 0) return null;
  const cursor = { offset: 8 };
  const memories = [];
  while (cursor.offset < bytes.length) {
    const sectionId = bytes[cursor.offset++];
    const sectionLength = readLeb(bytes, cursor);
    const sectionEnd = cursor.offset + sectionLength;
    if (sectionEnd > bytes.length) throw new Error("Truncated WebAssembly section");
    if (sectionId === 2) {
      const count = readLeb(bytes, cursor);
      for (let index = 0; index < count; index += 1) {
        skipName(bytes, cursor);
        skipName(bytes, cursor);
        const kind = bytes[cursor.offset++];
        if (kind === 0) readLeb(bytes, cursor);
        else if (kind === 1) { cursor.offset += 1; readLimits(bytes, cursor); }
        else if (kind === 2) memories.push({ ...readLimits(bytes, cursor), imported: true });
        else if (kind === 3) cursor.offset += 2;
        else if (kind === 4) { cursor.offset += 1; readLeb(bytes, cursor); }
        else throw new Error("Unknown WebAssembly import kind " + kind);
      }
    } else if (sectionId === 5) {
      const count = readLeb(bytes, cursor);
      for (let index = 0; index < count; index += 1) memories.push({ ...readLimits(bytes, cursor), imported: false });
    }
    cursor.offset = sectionEnd;
  }
  return memories;
}

const generatedDirectory = join(packageRoot, "gen");
const wasmFiles = readdirSync(generatedDirectory).filter((name) => name.endsWith(".wasm"));
const pinnedAssets = readdirSync(generatedDirectory).filter((name) => /\.(wasm|tar|js)$/.test(name)).sort();
const staticAssetLimitBytes = 25 * 1024 * 1024;
const assetMeasurements = [];
for (const name of pinnedAssets) {
  const path = join(generatedDirectory, name);
  const bytes = readFileSync(path);
  const compressed = gzipSync(bytes, { level: 9 });
  const measurement = {
    name,
    bytes: statSync(path).size,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    gzipBytes: compressed.length,
    gzipSha256: createHash("sha256").update(compressed).digest("hex"),
    underCloudflare25MiBLimit: compressed.length <= staticAssetLimitBytes,
  };
  assetMeasurements.push(measurement);
  process.stdout.write("TOOLCHAIN_ASSET " + name
    + " bytes=" + measurement.bytes
    + " sha256=" + measurement.sha256
    + " gzipBytes=" + measurement.gzipBytes
    + " gzipSha256=" + measurement.gzipSha256
    + " underCloudflare25MiBLimit=" + measurement.underCloudflare25MiBLimit + "\\n");
}
process.stdout.write("TOOLCHAIN_ASSET_TOTAL rawBytes="
  + assetMeasurements.reduce((sum, asset) => sum + asset.bytes, 0)
  + " gzipBytes=" + assetMeasurements.reduce((sum, asset) => sum + asset.gzipBytes, 0)
  + " assetCount=" + assetMeasurements.length + "\\n");
assert.ok(wasmFiles.length > 0, "YoWASP package must contain its generated WebAssembly toolchain");
const compilerModules = [];
for (const name of wasmFiles) {
  const bytes = readFileSync(join(generatedDirectory, name));
  const memories = parseCoreWasmMemories(bytes);
  if (memories?.length) {
    const module = await WebAssembly.compile(bytes);
    compilerModules.push({
      name,
      memories,
      imports: WebAssembly.Module.imports(module).map((item) => `${item.module}.${item.name}:${item.kind}`),
      exports: WebAssembly.Module.exports(module).map((item) => `${item.name}:${item.kind}`)
    });
  }
}
assert.ok(compilerModules.length > 0, "could not find a core Clang/LLVM WASM module with a memory section");
const primaryCompiler = compilerModules.find((module) => module.name === "llvm.core.wasm");
assert.ok(primaryCompiler, "could not identify the primary llvm.core.wasm compiler module");
assert.ok(primaryCompiler.memories.length > 0, "primary compiler module must declare or import memory");
for (const module of compilerModules) {
  for (const memory of module.memories) {
    if (memory.maximum === null) {
      assert.ok(memory.imported, module.name + " defines an unbounded WebAssembly memory");
      process.stdout.write(`INFO imported memory contract in ${module.name}: the supplying module must enforce the actual maximum\\n`);
      continue;
    }
    const maxBytes = Number(memory.maximum) * 65536;
    assert.ok(Number.isFinite(maxBytes) && maxBytes <= 4 * 1024 ** 3,
      module.name + " exceeds the 4 GiB maximum declared by the upstream build recipe");
    process.stdout.write(`PASS WASM memory maximum: ${module.name} <= ${maxBytes} bytes\\n`);
  }
}
assert.ok(primaryCompiler.memories.some((memory) => !memory.imported && memory.maximum !== null),
  "primary Clang/LLVM compiler module must define a memory with a declared maximum");
assert.ok(primaryCompiler.exports.includes("memory:memory"),
  "primary compiler module must export its bounded memory to the WASI adapter");
const adapterModule = compilerModules.find((module) => module.name === "llvm.core2.wasm");
assert.ok(adapterModule?.imports.includes("env.memory:memory"),
  "WASI adapter must import the primary compiler module's bounded memory");
process.stdout.write("Compiler WASM module inventory: " + compilerModules.map((module) =>
  module.name + " [imports=" + module.imports.length + ", exports=" + module.exports.join(",") + "]"
).join("; ") + "\\n");

const headerNames = [
  "algorithm", "array", "bit", "bitset", "cassert", "cctype", "cfloat", "chrono", "climits", "cmath", "complex",
  "cstdint", "cstdio", "cstdlib", "cstring", "ctime", "deque", "functional", "iomanip", "iostream", "iterator",
  "limits", "list", "map", "memory", "numbers", "numeric", "optional", "queue", "random", "set", "sstream",
  "stack", "string", "string_view", "tuple", "unordered_map", "unordered_set", "utility", "vector"
];
const bitsHeader = headerNames.map((name) => `#include <${name}>\n`).join("");
const source = `#include <bits/stdc++.h>
#include <variant>
using namespace std;
int main() {
  int stdinValue = 0;
  cin >> stdinValue;
  vector<int> values{3, 4, 5};
  unordered_set<int> uniqueValues{1, 2, 3};
  optional<int> maybe = 7;
  variant<int, string> choice = 9;
  stringstream input("17");
  int parsed = 0;
  input >> parsed;
  __int128 wide = static_cast<__int128>(1) << 100;
  cout << stdinValue << ' ' << accumulate(values.begin(), values.end(), 0) << ' '
       << gcd(18, 12) << ' ' << uniqueValues.size() << ' '
       << *maybe << ' ' << get<int>(choice) << ' ' << parsed << ' '
       << (wide > 0) << ' ' << __builtin_popcountll(7) << '\\n';
}
`;
// MIT test fixture adapted from cpp·forge public/assets/eh.cpp at d06d569694fec9360d97eef6f95c1f57b0f27023.
// The WASI libc++abi has no exception runtime; this stub links thrown exceptions to an explicit abort.
const exceptionStub = `#include <cstdio>
#include <cstdlib>
#include <typeinfo>
extern "C" {
char *__cxa_demangle(const char *, char *, std::size_t *, int *);
void *__cxa_allocate_exception(std::size_t size) noexcept { return std::calloc(1, size); }
void __cxa_free_exception(void *object) noexcept { std::free(object); }
void __cxa_throw(void *, std::type_info *type, void (*)(void *)) {
  int status = 0;
  const char *raw = type ? type->name() : "unknown";
  char *name = __cxa_demangle(raw, nullptr, nullptr, &status);
  std::fflush(stdout);
  std::fprintf(stderr, "terminate called after throwing an instance of '%s'\\n", name ? name : raw);
  std::abort();
}
}
`;
const compileOptions = {
  stdout: () => {},
  stderr: (bytes) => { if (bytes) process.stderr.write(new TextDecoder().decode(bytes)); }
};
const compiled = await runClang([
  "clang++", "-std=gnu++17", "-O2", "-Wall", "-isystem", "/include",
  "-Wl,--max-memory=268435456", "main.cpp", "eh.cpp", "-o", "main.wasm"
], {
  "main.cpp": source,
  "eh.cpp": exceptionStub,
  include: { bits: { "stdc++.h": bitsHeader } }
}, compileOptions);
assert.ok(compiled["main.wasm"] instanceof Uint8Array, "GNU++17 STL compatibility fixture must compile");
const runtimeDirectory = mkdtempSync(join(tmpdir(), "limitless-yowasp-run-"));
const stdinPath = join(runtimeDirectory, "stdin.txt");
const stdoutPath = join(runtimeDirectory, "stdout.txt");
const stderrPath = join(runtimeDirectory, "stderr.txt");
writeFileSync(stdinPath, "23\n");
const stdinFd = openSync(stdinPath, "r");
const stdoutFd = openSync(stdoutPath, "w+");
const stderrFd = openSync(stderrPath, "w+");
try {
  const { WASI } = await import("node:wasi");
  const wasi = new WASI({
    version: "preview1",
    args: ["main"],
    env: {},
    preopens: {},
    stdin: stdinFd,
    stdout: stdoutFd,
    stderr: stderrFd,
    returnOnExit: true
  });
  const { instance: runnable } = await WebAssembly.instantiate(compiled["main.wasm"], {
    wasi_snapshot_preview1: wasi.wasiImport
  });
  assert.equal(wasi.start(runnable), 0, "GNU++17 fixture should exit successfully");
} finally {
  closeSync(stdinFd);
  closeSync(stdoutFd);
  closeSync(stderrFd);
}
const actualOutput = readFileSync(stdoutPath, "utf8").trim();
assert.equal(actualOutput, "23 12 6 3 7 9 17 1 3", "GNU++17 fixture should run with deterministic stdin/stdout");
rmSync(runtimeDirectory, { recursive: true, force: true });
process.stdout.write("PASS GNU++17 compile/run: stdin, bits/stdc++.h, accumulate, gcd, unordered_set, optional, variant, stringstream, __int128, builtin popcount\n");

const memorySource = `__attribute__((export_name("grow"))) int grow(unsigned pages) {
  return __builtin_wasm_memory_grow(0, pages);
}
`;
const memoryBuild = await runClang([
  "clang", "-nostdlib", "-Wl,--no-entry", "-Wl,--export=grow", "-Wl,--export-memory",
  "-Wl,--initial-memory=131072", "-Wl,--max-memory=1048576", "memory.c", "-o", "memory.wasm"
], { "memory.c": memorySource }, compileOptions);
assert.ok(memoryBuild["memory.wasm"] instanceof Uint8Array, "guest memory-limit fixture must link");
const { instance } = await WebAssembly.instantiate(memoryBuild["memory.wasm"], {});
const memory = instance.exports.memory;
assert.equal(memory.buffer.byteLength, 131072, "guest memory starts at 128 KiB");
assert.equal(instance.exports.grow(14), 2, "guest memory grows to the declared 1 MiB ceiling");
assert.equal(memory.buffer.byteLength, 1048576, "guest memory reaches exactly 1 MiB");
assert.equal(instance.exports.grow(1), -1, "guest memory growth beyond the declared maximum fails");
assert.equal(memory.buffer.byteLength, 1048576, "guest memory remains bounded at 1 MiB");
process.stdout.write("PASS exact YoWASP guest memory cap: 1 MiB hard maximum\n");

let pbdsSupported = false;
try {
  await runClang([
    "clang++", "-std=gnu++17", "-c", "pbds.cpp", "-o", "pbds.o"
  ], {
    "pbds.cpp": `#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
int main() { __gnu_pbds::tree<int, __gnu_pbds::null_type> values; return values.size(); }
`
  }, compileOptions);
  pbdsSupported = true;
} catch (error) {
  if (!(error instanceof Exit)) throw error;
}
process.stdout.write(`PBDS compatibility result: ${pbdsSupported ? "supported" : "unsupported (expected for libc++ WASI profile)"}\n`);

process.stdout.write("YOWASP_CLANG_TOOLCHAIN_SPIKE=PASS\n");
