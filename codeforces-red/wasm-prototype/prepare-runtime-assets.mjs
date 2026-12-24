import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fetchWithRetry } from "./fetch-with-retry.mjs";

const PROTOTYPE_ROOT = resolve("codeforces-red/wasm-prototype");
const RUNTIME_ROOT = join(PROTOTYPE_ROOT, "runtime");
const GEN_ROOT = join(RUNTIME_ROOT, "gen");
const INVENTORY_PATH = join(PROTOTYPE_ROOT, "LICENSE_INVENTORY.json");
const SOURCE_COMMIT = "0f052b37a5735a2f250e4bf0598331125bb50b1f";
const WASI_LIBC_COMMIT = "161b3195fc2558d2b1ba3eb9ffae3b2b47407623";
const MAX_CHUNK_BYTES = 20 * 1024 * 1024;
const inventory = JSON.parse(await readFile(INVENTORY_PATH, "utf8"));

function gitBlobSha1(bytes) {
  const header = Buffer.from(`blob ${bytes.byteLength}\0`);
  return createHash("sha1").update(header).update(bytes).digest("hex");
}

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

async function fetchPinnedText(repository, ref, path, expectedSha1) {
  const url = `https://raw.githubusercontent.com/${repository}/${ref}/${path}`;
  const response = await fetchWithRetry(url, {
    headers: {
      "User-Agent": "Limitless-WASM-prototype-build",
      "Accept-Encoding": "identity",
    },
  }, { failureLabel: "Pinned source fetch", timeoutMs: 120000 });
  if (!response.ok) throw new Error(`Pinned source fetch failed (${response.status}): ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const actual = gitBlobSha1(bytes);
  assert.equal(actual, expectedSha1, `Pinned source blob mismatch: ${repository}@${ref}:${path}`);
  return bytes;
}

async function fetchPinnedJson(url) {
  const headers = {
    "User-Agent": "Limitless-WASM-prototype-build",
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // The build verifies a small number of immutable Git refs/trees. Use the
  // workflow's read-only token to avoid anonymous API rate limits on shared
  // GitHub-hosted runners; no token is needed for raw pinned asset downloads.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetchWithRetry(url, { headers }, {
    failureLabel: "Pinned metadata fetch",
    timeoutMs: 120000,
  });
  if (!response.ok) throw new Error(`Pinned metadata fetch failed (${response.status}): ${url}`);
  return response.json();
}

// Resolve the annotated release tags to immutable commits and verify the
// wasi-libc submodule pointer used by the wasi-sdk 33 sysroot.
const llvmRef = await fetchPinnedJson("https://api.github.com/repos/llvm/llvm-project/git/ref/tags/llvmorg-23.1.1");
const llvmTag = await fetchPinnedJson(llvmRef.object.url);
assert.equal(llvmTag.object.sha, inventory.toolchain.llvm.commit, "LLVM 23.1.1 tag commit drifted.");
const wasiRef = await fetchPinnedJson("https://api.github.com/repos/WebAssembly/wasi-sdk/git/ref/tags/wasi-sdk-33");
const wasiTag = await fetchPinnedJson(wasiRef.object.url);
assert.equal(wasiTag.object.sha, inventory.toolchain.wasiSdk.commit, "wasi-sdk 33 tag commit drifted.");
const wasiTree = await fetchPinnedJson(`https://api.github.com/repos/WebAssembly/wasi-sdk/git/trees/${inventory.toolchain.wasiSdk.commit}?recursive=1`);
const wasiLibcSubmodule = wasiTree.tree.find((entry) => entry.path === "src/wasi-libc");
assert.equal(wasiLibcSubmodule?.sha, WASI_LIBC_COMMIT, "wasi-sdk 33 wasi-libc submodule pointer drifted.");

// Verify the source code copied from the pinned upstream repository.
const sourceAudit = [];
for (const source of inventory.upstreamRuntime.sourceFiles) {
  const localPath = join(PROTOTYPE_ROOT, source.localPath);
  const bytes = await readFile(localPath);
  if (source.verifyLocalBlobSha1) {
    assert.equal(gitBlobSha1(bytes), source.gitBlobSha1, `Vendored source drifted: ${source.localPath}`);
  }
  sourceAudit.push({
    localPath: source.localPath,
    upstreamPath: source.upstreamPath,
    upstreamGitBlobSha1: source.gitBlobSha1,
    localGitBlobSha1: gitBlobSha1(bytes),
    exactCopy: Boolean(source.verifyLocalBlobSha1),
  });
}
const adaptedWorker = await readFile(join(PROTOTYPE_ROOT, "worker.js"), "utf8");
for (const marker of [
  "0f052b37a5735a2f250e4bf0598331125bb50b1f",
  "const VENDOR = './runtime/gen/';",
  "const SHIM_URL = './throw_shim.cpp';",
  "class OutputLimitError",
  "maxMemoryBytes",
  "COMPILER_MEMORY_LIMIT_BYTES",
  "clampCompilerMemory",
  "validateProjectFiles",
  "pathDepth: 16",
  "directories: 128",
  "objectPathOwners",
  "Source object path hash collision",
  "conflicts with a directory required by another project file",
  "program-ready",
]) {
  assert.ok(adaptedWorker.includes(marker), `Adapted worker is missing required hardening marker: ${marker}`);
}
const adaptedWasi = await readFile(join(PROTOTYPE_ROOT, "wasi.js"), "utf8");
for (const marker of ["stdoutBytes", "restrictGuestFsWrites", "writableRoots", "fsBudget", "chargeFileWrite", "chargeFsEntries", "maxGuestFileWriteBytes", "isGuestWritablePath", "const [parent] = self_.fs.parentOf(path)"]) {
  assert.ok(adaptedWasi.includes(marker), `Adapted WASI host is missing required hardening marker: ${marker}`);
}

const adaptedAdapter = await readFile(join(PROTOTYPE_ROOT, "clang-worker.mjs"), "utf8");
for (const marker of ["COMPILE_TIMEOUT_MS", "EXECUTION_TIMEOUT_MS", "terminateTimedOutRun", "256 * 1024", "1024 * 1024", "32 user files", '"map"', '"unordered_map"', '"list"', '"string_view"', '"any"', '"valarray"', '"charconv"', '"filesystem"', '"execution"', '"future"', '"mutex"', '"shared_mutex"', '"thread"', '"condition_variable"', '"initializer_list"', '"codecvt"', '"strstream"', '"ccomplex"', '"cstdalign"', '"cstdbool"', '"cuchar"', '"cwchar"', '"cwctype"']) {
  assert.ok(adaptedAdapter.includes(marker), `Compiler adapter is missing required resource guard: ${marker}`);
}

// Verify the complete local license texts against their pinned Git blobs.
const licenseAudit = [];
for (const license of inventory.licenseFiles) {
  const bytes = await readFile(join(PROTOTYPE_ROOT, license.path));
  if (license.gitBlobSha1) {
    assert.equal(gitBlobSha1(bytes), license.gitBlobSha1, `License text drifted: ${license.path}`);
  }
  if (license.sourceGitBlobSha1) {
    const notice = bytes.toString("utf8");
    assert.ok(notice.includes(license.sourceGitBlobSha1), `Pinned source hash missing from notice: ${license.path}`);
    assert.ok(notice.includes("creativecommons.org/publicdomain/zero/1.0/"), "dlmalloc CC0 deed URL is missing.");
  }
  licenseAudit.push({
    path: license.path,
    license: license.license,
    gitBlobSha1: gitBlobSha1(bytes),
    expectedGitBlobSha1: license.gitBlobSha1 || null,
    sourceGitBlobSha1: license.sourceGitBlobSha1 || null,
    verified: Boolean(license.gitBlobSha1 || license.sourceGitBlobSha1),
  });
}

// Verify wasi-libc's allocator source headers and the Apache/LLVM exception
// file shared by wasi-sdk 33 and the pinned wasi-libc submodule.
for (const component of inventory.toolchain.wasiLibc.subcomponents) {
  const bytes = await fetchPinnedText(
    "WebAssembly/wasi-libc",
    WASI_LIBC_COMMIT,
    component.sourcePath,
    component.gitBlobSha1,
  );
  const header = bytes.subarray(0, Math.min(bytes.byteLength, 2400)).toString("utf8");
  if (component.name === "dlmalloc") {
    assert.ok(header.includes("released to the public domain"), "dlmalloc CC0 source notice is missing.");
    assert.ok(header.includes("creativecommons.org/publicdomain/zero/1.0/"), "dlmalloc CC0 URL is missing.");
  }
  if (component.name === "emmalloc") {
    assert.ok(header.includes("MIT license") && header.includes("University of Illinois/NCSA"),
      "emmalloc dual MIT/NCSA notice is missing.");
  }
}
const wasiLibcApacheLlvm = await fetchPinnedText(
  "WebAssembly/wasi-libc",
  WASI_LIBC_COMMIT,
  "LICENSE-APACHE-LLVM",
  inventory.toolchain.wasiSdk.gitBlobSha1,
);
assert.equal(
  gitBlobSha1(wasiLibcApacheLlvm),
  inventory.toolchain.wasiSdk.gitBlobSha1,
  "wasi-sdk and wasi-libc Apache/LLVM exception texts no longer match.",
);

// Build the three immutable compiler assets into same-origin static files.
// Each source asset is verified using Git's blob SHA-1 before it is staged;
// the browser service worker later verifies SHA-256 for every chunk.
await rm(RUNTIME_ROOT, { recursive: true, force: true });
await mkdir(GEN_ROOT, { recursive: true });
const stagedAssets = [];
for (const asset of inventory.binaryAssets) {
  const url = `https://raw.githubusercontent.com/${asset.repository}/${asset.commit}/${asset.upstreamPath}`;
  const response = await fetch(url, {
    headers: {
      "User-Agent": "Limitless-WASM-prototype-build",
      "Accept-Encoding": "identity",
    },
    signal: AbortSignal.timeout(180000),
  });
  if (!response.ok) throw new Error(`Pinned compiler asset fetch failed (${response.status}): ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  const actualGitBlobSha1 = gitBlobSha1(bytes);
  assert.equal(actualGitBlobSha1, asset.gitBlobSha1, `Compiler asset blob mismatch: ${asset.name}`);

  const chunks = [];
  for (let offset = 0, index = 0; offset < bytes.byteLength; offset += MAX_CHUNK_BYTES, index += 1) {
    const chunkBytes = bytes.subarray(offset, Math.min(offset + MAX_CHUNK_BYTES, bytes.byteLength));
    const chunkPath = `${asset.path}.chunk-${String(index).padStart(3, "0")}`;
    await writeFile(join(RUNTIME_ROOT, chunkPath), chunkBytes);
    chunks.push({
      path: chunkPath,
      size: chunkBytes.byteLength,
      sha256: sha256(chunkBytes),
    });
  }

  stagedAssets.push({
    path: asset.path,
    size: bytes.byteLength,
    sha256: sha256(bytes),
    gitBlobSha1: actualGitBlobSha1,
    contentType: "application/gzip",
    chunks,
  });
}

const totalBytes = stagedAssets.reduce((sum, asset) => sum + asset.size, 0);
const manifest = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  upstream: {
    repository: inventory.upstreamRuntime.repository,
    commit: SOURCE_COMMIT,
    llvm: inventory.toolchain.llvm.version,
    wasiSdk: inventory.toolchain.wasiSdk.version,
    wasiLibcCommit: WASI_LIBC_COMMIT,
  },
  totalBytes,
  chunkBytes: MAX_CHUNK_BYTES,
  assets: stagedAssets,
};
await writeFile(join(RUNTIME_ROOT, "asset-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

const licenseReport = {
  schemaVersion: 1,
  generatedAt: new Date().toISOString(),
  upstream: manifest.upstream,
  sourceFiles: sourceAudit,
  licenseFiles: licenseAudit,
  binaryAssets: stagedAssets.map(({ path, size, sha256: digest, gitBlobSha1: blob, chunks }) => ({
    path, size, sha256: digest, gitBlobSha1: blob, chunks: chunks.length,
  })),
  totalBytes,
  licenseTextsVerified: licenseAudit.every((item) => item.verified),
};
await writeFile(join(RUNTIME_ROOT, "license-audit.json"), JSON.stringify(licenseReport, null, 2) + "\n");

console.log(JSON.stringify({
  upstream: manifest.upstream,
  totalBytes,
  totalMiB: (totalBytes / (1024 * 1024)).toFixed(2),
  assets: stagedAssets.map((asset) => ({ path: asset.path, size: asset.size, chunks: asset.chunks.length })),
  verifiedLicenseFiles: licenseAudit.length,
  verifiedUnmodifiedSourceFiles: sourceAudit.filter((item) => item.exactCopy).length,
  licenseTextsVerified: licenseReport.licenseTextsVerified,
}, null, 2));
