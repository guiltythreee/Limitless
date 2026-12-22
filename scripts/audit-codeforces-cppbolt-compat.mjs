import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { performance } from "node:perf_hooks";

const packageRoot = resolve(process.argv[2] || "");
assert.ok(process.argv[2], "Pass the extracted CPPBolt npm package directory.");
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
assert.equal(manifest.name, "cppbolt", "The candidate package name must match.");
assert.equal(manifest.version, "1.1.0", "The candidate package version must be pinned.");
assert.equal(manifest.license, "Apache-2.0", "The package manifest license must match the inspected release.");
assert.deepEqual(Object.keys(manifest.dependencies || {}), [], "The pinned package should have no runtime npm dependencies.");
const licensePath = ["LICENSE", "LICENSE.txt", "COPYING"].map(name => join(packageRoot, name)).find(existsSync);
const licenseTextPresent = Boolean(licensePath);
if (licenseTextPresent) {
  assert.match(readFileSync(licensePath, "utf8"), /Apache License/i,
    "The packed artifact license text must match its declared Apache license.");
}
const wasmPath = join(packageRoot, "wasm", "cppbolt.wasm");
const wasmBytes = statSync(wasmPath).size;
const require = createRequire(import.meta.url);
const cppbolt = require(packageRoot);
assert.equal(typeof cppbolt.createCompiler, "function");
assert.equal(typeof cppbolt.compileAndRunAsync, "function");

const fixturePath = new URL("../codeforces-red/wasm-compat/fixtures.json", import.meta.url);
const fixtures = JSON.parse(readFileSync(fixturePath, "utf8"));
assert.equal(fixtures.language, "cpp");
assert.equal(fixtures.standard, "gnu++17");

const initStarted = performance.now();
const compiler = await cppbolt.createCompiler();
const compilerInitMs = performance.now() - initStarted;
const outcomes = [];
const headersToProbe = [
  "algorithm", "array", "bitset", "cassert", "cctype", "cmath", "cstdint", "cstdio",
  "cstdlib", "cstring", "deque", "exception", "functional", "iomanip", "iostream",
  "limits", "list", "map", "numeric", "queue", "set", "sstream", "stack", "string",
  "tuple", "type_traits", "unordered_map", "unordered_set", "utility", "vector"
];
const headerSupport = headersToProbe.map(header => {
  const result = compile("#include <" + header + ">\\nint main(){return 0;}", "header-" + header);
  return { header, supported: result.status !== "unsupported",
    ...(result.diagnostic ? { diagnostic: result.diagnostic.slice(0, 180) } : {}) };
});
const bitsShim = headerSupport.filter(item => item.supported)
  .map(item => "#include <" + item.header + ">").join("\\n") + "\\n";

function stdinFor(item) {
  if (!item.stdinGenerator) return item.stdin || "";
  const generator = item.stdinGenerator;
  assert.equal(generator.type, "sequence", item.id + " has an unsupported stdin generator");
  const count = Number(generator.count);
  const start = Number(generator.start ?? 1);
  const step = Number(generator.step ?? 1);
  assert.ok(Number.isSafeInteger(count) && count >= 0 && count <= 200000, item.id + " generator count is invalid");
  assert.ok(Number.isSafeInteger(start) && Number.isSafeInteger(step), item.id + " generator range is invalid");
  return count + "\n" + Array.from({ length: count }, (_, index) => String(start + index * step)).join(" ") + "\n";
}

function compile(source, id) {
  const started = performance.now();
  try {
    const bytes = compiler.compile(source);
    return { bytes, compileMs: performance.now() - started };
  } catch (error) {
    if (error?.name === "CompileError") {
      return { status: "unsupported", diagnostic: String(error.message || error), compileMs: performance.now() - started };
    }
    throw new Error(id + " compiler infrastructure error: " + String(error?.stack || error));
  }
}

async function run(bytes, stdin, options = {}) {
  const controller = new AbortController();
  const maxOutputBytes = Number.isFinite(options.maxOutputBytes) ? options.maxOutputBytes : 1024 * 1024;
  let outputBytes = 0;
  let outputCapped = false;
  const started = performance.now();
  try {
    const result = await cppbolt.compileAndRunAsync(
      { compile: () => bytes },
      "",
      {
        stdin,
        timeoutMs: options.timeoutMs ?? 3000,
        signal: controller.signal,
        onStdout(chunk) {
          outputBytes += Buffer.byteLength(chunk, "utf8");
          if (outputBytes > maxOutputBytes && !outputCapped) {
            outputCapped = true;
            controller.abort();
          }
        }
      }
    );
    return {
      status: "completed",
      stdout: result.stdout,
      exitCode: result.exitCode,
      runMs: result.elapsedMs ?? performance.now() - started,
      outputBytes
    };
  } catch (error) {
    if (outputCapped) return { status: "output-limit", outputBytes, runMs: performance.now() - started };
    if (error?.name === "TimeoutError") return { status: "timeout", outputBytes, runMs: performance.now() - started };
    return { status: "runtime-error", error: String(error?.message || error), outputBytes, runMs: performance.now() - started };
  }
}

for (const item of fixtures.portableRequired) {
  const directBuild = compile(item.source, item.id);
  const usedBitsShim = directBuild.status === "unsupported"
    && /#include\\s*<bits\\/stdc\\+\\+\\.h>/.test(item.source);
  const built = usedBitsShim
    ? compile(item.source.replace(/#include\\s*<bits\\/stdc\\+\\+\\.h>/g, bitsShim), item.id + "-bits-shim")
    : directBuild;
  if (built.status === "unsupported") {
    outcomes.push({
      id: item.id,
      group: "portable-required",
      status: "unsupported",
      usedBitsShim,
      directDiagnostic: directBuild.diagnostic,
      ...(usedBitsShim ? { shimDiagnostic: built.diagnostic } : {}),
      compileMs: built.compileMs
    });
    continue;
  }
  const result = await run(built.bytes, stdinFor(item));
  const status = result.status !== "completed"
    ? result.status
    : result.exitCode !== 0
      ? "runtime-failure"
      : result.stdout === item.stdout
        ? "pass"
        : "output-mismatch";
  outcomes.push({
    id: item.id,
    group: "portable-required",
    status,
    usedBitsShim,
    compileMs: built.compileMs,
    runMs: result.runMs,
    outputBytes: result.outputBytes,
    ...(status === "output-mismatch" ? { expected: item.stdout, actual: result.stdout } : {}),
    ...(result.error ? { error: result.error } : {})
  });
}

for (const item of fixtures.remoteOnly || []) {
  const built = compile(item.source, item.id);
  if (built.status === "unsupported") {
    outcomes.push({ id: item.id, group: "remote-only", status: "expected-unsupported", diagnostic: built.diagnostic, compileMs: built.compileMs });
    continue;
  }
  const result = await run(built.bytes, stdinFor(item));
  const status = result.status === "completed" && result.exitCode === 0 && result.stdout === item.stdout
    ? "unexpectedly-supported"
    : "remote-only-runtime-failure";
  outcomes.push({ id: item.id, group: "remote-only", status, compileMs: built.compileMs, runMs: result.runMs });
}

const harnessSources = {
  timeout: "int main(){while(true){}}",
  "output-cap": "#include <cstdio>\nint main(){for(int i=0;i<100000;++i)std::printf(\"0123456789abcdef\");}",
  "compile-error": "int main( { return 0; }"
};
for (const item of fixtures.harness || []) {
  const source = harnessSources[item.id] || item.source;
  const built = compile(source, item.id);
  if (item.id === "compile-error") {
    outcomes.push({
      id: item.id,
      group: "harness",
      status: built.status === "unsupported" ? "pass-compile-rejected" : "fail-invalid-source-compiled",
      compileMs: built.compileMs,
      ...(built.diagnostic ? { diagnostic: built.diagnostic } : {})
    });
    continue;
  }
  if (built.status === "unsupported") {
    outcomes.push({ id: item.id, group: "harness", status: "unsupported-harness", diagnostic: built.diagnostic });
    continue;
  }
  const result = await run(built.bytes, item.stdin || "", {
    timeoutMs: item.timeoutMs ?? 3000,
    maxOutputBytes: item.maxOutputBytes ?? 1024 * 1024
  });
  const expected = item.id === "timeout" ? "timeout" : item.id === "output-cap" ? "output-limit" : "completed";
  outcomes.push({
    id: item.id,
    group: "harness",
    status: result.status === expected ? "pass-" + expected : "fail-expected-" + expected + "-got-" + result.status,
    compileMs: built.compileMs,
    runMs: result.runMs,
    outputBytes: result.outputBytes,
    ...(result.error ? { error: result.error } : {})
  });
}

const portable = outcomes.filter(item => item.group === "portable-required");
const passed = portable.filter(item => item.status === "pass").length;
const directPassed = portable.filter(item => item.status === "pass" && !item.usedBitsShim).length;
const shimPassed = portable.filter(item => item.status === "pass" && item.usedBitsShim).length;
const unsupported = portable.filter(item => item.status === "unsupported").length;
const mismatches = portable.filter(item => item.status === "output-mismatch").length;
const runtimeFailures = portable.filter(item => !["pass", "unsupported", "output-mismatch"].includes(item.status)).length;
const report = {
  artifact: "cppbolt@1.1.0",
  upstreamSourceReference: {
    tag: "v1.1.0",
    commit: "8757c60d31fff83e5de4284e35338100e93a1b87",
    npmArtifactLinkage: "not established; the npm tarball is measured and tested independently"
  },
  packageLicense: manifest.license,
  packageLicenseTextPresent: licenseTextPresent,
  compilerWasmBytes: wasmBytes,
  compilerInitMs: Math.round(compilerInitMs * 100) / 100,
  headerSupport,
  portableRequired: { total: portable.length, passed, directPassed, shimPassed, unsupported, mismatches, runtimeFailures },
  outcomes
};
console.log(JSON.stringify(report, null, 2));
const harnessFailures = outcomes.filter(item =>
  item.group === "harness" && !item.status.startsWith("pass-")
);
assert.equal(harnessFailures.length, 0,
  "CPPBolt worker timeout/output-cap/compile-error harness must pass: " + JSON.stringify(harnessFailures));
console.log("CPPBolt compatibility report complete. This is an informational candidate audit, not production approval.");
