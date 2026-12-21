import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const VERSION = "22.0.0-git20542-10";
const PACKAGE = "@yowasp/clang@" + VERSION;
const EXPECTED_INTEGRITY = "sha512-V31/z9GrJECKeACTDUyvg2llbEUiFi3bxtL5HSg7H/6sydSxdI/AoVAD9F5ozrfLjotWl0B9rghR87m+DUM/zg==";
const CHUNK_BYTES = 20 * 1024 * 1024;
const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUTPUT = resolve(HERE, "runtime");

const temp = await mkdtemp(join(tmpdir(), "limitless-yowasp-"));
try {
  const packed = execFileSync("npm", [
    "pack", "--json", "--pack-destination", temp, PACKAGE,
  ], { encoding: "utf8", timeout: 180000, maxBuffer: 16 * 1024 * 1024 });
  const metadata = JSON.parse(packed)[0];
  assert.equal(metadata.name, "@yowasp/clang");
  assert.equal(metadata.version, VERSION);
  assert.equal(metadata.integrity, EXPECTED_INTEGRITY, "Pinned npm tarball integrity changed.");
  assert.ok(metadata.files?.length, "npm pack did not report package files.");

  const archive = join(temp, metadata.filename);
  const extracted = join(temp, "extracted");
  await mkdir(extracted);
  execFileSync("tar", ["-xzf", archive, "-C", extracted], { stdio: "inherit" });
  const packageRoot = join(extracted, "package");
  const gen = join(packageRoot, "gen");
  const packageFiles = await readdir(gen);
  assert.ok(packageFiles.includes("bundle.js"), "Pinned package is missing gen/bundle.js.");
  assert.ok(packageFiles.includes("llvm-resources.tar"), "Pinned package is missing the WASI resource archive.");
  assert.ok(packageFiles.includes("llvm.core.wasm"), "Pinned package is missing the core compiler WASM.");

  await rm(OUTPUT, { recursive: true, force: true });
  await mkdir(join(OUTPUT, "gen"), { recursive: true });
  const assets = [];
  for (const name of packageFiles.sort()) {
    const source = join(gen, name);
    const bytes = await readFile(source);
    const digest = createHash("sha256").update(bytes).digest("hex");
    const chunks = [];
    if (bytes.byteLength > CHUNK_BYTES) {
      for (let offset = 0, index = 0; offset < bytes.byteLength; offset += CHUNK_BYTES, index += 1) {
        const part = bytes.subarray(offset, Math.min(bytes.byteLength, offset + CHUNK_BYTES));
        const chunkName = name + ".part-" + String(index).padStart(3, "0");
        await writeFile(join(OUTPUT, "gen", chunkName), part);
        chunks.push("gen/" + chunkName);
      }
    } else {
      await writeFile(join(OUTPUT, "gen", name), bytes);
      chunks.push("gen/" + name);
    }
    assets.push({
      path: "gen/" + name,
      size: bytes.byteLength,
      sha256: digest,
      chunks,
      chunked: chunks.length > 1 || chunks[0] !== "gen/" + name,
      contentType: name.endsWith(".js") ? "text/javascript; charset=utf-8" :
        name.endsWith(".wasm") ? "application/wasm" :
          name.endsWith(".tar") ? "application/x-tar" : "application/octet-stream",
    });
  }
  const manifest = {
    schemaVersion: 1,
    package: PACKAGE,
    integrity: metadata.integrity,
    tarballBytes: metadata.size,
    unpackedBytes: metadata.unpackedSize,
    chunkBytes: CHUNK_BYTES,
    assets,
  };
  await writeFile(join(OUTPUT, "asset-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  const totalChunks = assets.reduce((sum, asset) => sum + asset.chunks.length, 0);
  const maxChunkBytes = Math.max(...assets.flatMap(asset => asset.chunks.map(chunk =>
    Number(chunk.match(/part-(\d+)/)?.[1] ?? 0) === -1 ? 0 : 0
  )));
  const fileEntries = await readdir(join(OUTPUT, "gen"));
  assert.ok(fileEntries.length >= packageFiles.length, "Runtime chunk output is incomplete.");
  console.log(JSON.stringify({
    package: PACKAGE,
    integrity: metadata.integrity,
    tarballBytes: metadata.size,
    unpackedBytes: metadata.unpackedSize,
    sourceAssets: assets.map(({ path, size, sha256, chunks }) => ({ path, size, sha256, chunks })),
    chunkCount: totalChunks,
    maxChunkBytes: Math.min(CHUNK_BYTES, Math.max(...assets.map(asset => asset.size))),
    generatedFiles: fileEntries.length,
    outputDirectory: relative(process.cwd(), OUTPUT),
  }, null, 2));
} finally {
  await rm(temp, { recursive: true, force: true });
}
