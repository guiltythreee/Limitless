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
const EXPECTED_TARBALL_SHA256 = "6230ea1afa9691fa065935cf68c01642ff9b31c183fe8ac64cdfda025df06009";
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
  const tarballSha256 = createHash("sha256").update(await readFile(archive)).digest("hex");
  assert.equal(tarballSha256, EXPECTED_TARBALL_SHA256, "Pinned npm tarball SHA-256 changed.");
  const extracted = join(temp, "extracted");
  await mkdir(extracted);
  execFileSync("tar", ["-xzf", archive, "-C", extracted], { stdio: "inherit" });
  const packageRoot = join(extracted, "package");
  const packageManifest = JSON.parse(await readFile(join(packageRoot, "package.json"), "utf8"));
  const packageReadme = await readFile(join(packageRoot, "README.md"), "utf8");
  assert.equal(packageManifest.license, "ISC", "Pinned package metadata license changed.");
  assert.match(packageReadme, /Apache 2 license/i, "Pinned package README license claim changed.");
  const runtimeVersion = packageManifest.devDependencies?.["@yowasp/runtime"] ??
    packageManifest.dependencies?.["@yowasp/runtime"] ?? null;
  if (runtimeVersion !== null) {
    assert.equal(runtimeVersion, "11.0.67", "Embedded YoWASP runtime version changed.");
  }
  const packageLicenseFiles = metadata.files
    .map((file) => file.path)
    .filter((path) => /(license|licence|notice|copying|copyright)/i.test(path));
  const gen = join(packageRoot, "gen");
  const packageFiles = await readdir(gen);
  assert.ok(packageFiles.includes("bundle.js"), "Pinned package is missing gen/bundle.js.");
  assert.ok(packageFiles.includes("llvm-resources.tar"), "Pinned package is missing the WASI resource archive.");
  assert.ok(packageFiles.includes("llvm.core.wasm"), "Pinned package is missing the core compiler WASM.");

  const licenseInventory = JSON.parse(await readFile(join(HERE, "LICENSE_INVENTORY.json"), "utf8"));
  for (const licenseFile of licenseInventory.licenseFiles) {
    const licenseBytes = await readFile(join(HERE, licenseFile.path));
    if (licenseFile.sha256) {
      assert.equal(createHash("sha256").update(licenseBytes).digest("hex"), licenseFile.sha256,
        "License text SHA-256 mismatch: " + licenseFile.path);
    }
    if (licenseFile.gitBlobSha1) {
      const gitHeader = Buffer.from("blob " + licenseBytes.length + "\0");
      const gitBlobSha1 = createHash("sha1").update(gitHeader).update(licenseBytes).digest("hex");
      assert.equal(gitBlobSha1, licenseFile.gitBlobSha1, "License text Git blob mismatch: " + licenseFile.path);
    }
  }
  for (const component of licenseInventory.components) {
    for (const licensePath of component.licenseFiles || []) {
      assert.ok(licenseInventory.licenseFiles.some((entry) => entry.path === licensePath),
        "Component references an untracked license file: " + component.id + " -> " + licensePath);
    }
  }

  const resourceArchive = join(gen, "llvm-resources.tar");
  const resourceArchiveSha256 = createHash("sha256").update(await readFile(resourceArchive)).digest("hex");

  // Do not infer license presence from filenames: some upstream sysroot
  // archives rename or omit conventional LICENSE/COPYING basenames. The
  // reviewed source inventory pins the exact notice contents by SHA-256.
  const expectedResourceLicenses = new Map();
  for (const component of licenseInventory.components) {
    for (const sha256 of component.archiveLicenseSha256 || []) {
      const owners = expectedResourceLicenses.get(sha256) || [];
      owners.push(component.id);
      expectedResourceLicenses.set(sha256, owners);
    }
  }
  assert.ok(expectedResourceLicenses.size > 0, "License inventory has no pinned WASI archive notice digests.");

  const resourceExtracted = join(temp, "resource-extracted");
  await mkdir(resourceExtracted);
  execFileSync("tar", ["-xf", resourceArchive, "-C", resourceExtracted], {
    stdio: "inherit", timeout: 180000,
  });
  const resourceLicenseFiles = [];
  const matchedResourceLicenses = new Set();
  async function auditResourceFiles(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const absolute = join(directory, entry.name);
      if (entry.isDirectory()) {
        await auditResourceFiles(absolute);
        continue;
      }
      if (!entry.isFile() || matchedResourceLicenses.size === expectedResourceLicenses.size) continue;
      const bytes = await readFile(absolute);
      // License and notice texts are small. Avoid reading compiler archives,
      // libraries or other large sysroot assets into memory during this scan.
      if (bytes.length > 4 * 1024 * 1024) continue;
      const sha256 = createHash("sha256").update(bytes).digest("hex");
      const owners = expectedResourceLicenses.get(sha256);
      if (!owners || matchedResourceLicenses.has(sha256)) continue;
      matchedResourceLicenses.add(sha256);
      resourceLicenseFiles.push({
        path: relative(resourceExtracted, absolute).split(/[\\/]/).join("/"),
        size: bytes.length,
        sha256,
        components: owners,
      });
    }
  }
  await auditResourceFiles(resourceExtracted);
  const missingResourceLicenses = [...expectedResourceLicenses.keys()]
    .filter((sha256) => !matchedResourceLicenses.has(sha256));
  assert.deepEqual(
    missingResourceLicenses,
    [],
    "WASI resource archive is missing inventory-pinned license/notice content: " +
      missingResourceLicenses.join(", "),
  );
  const licenseAudit = {
    schemaVersion: 1,
    npmPackage: {
      name: metadata.name, version: metadata.version, integrity: metadata.integrity,
      tarballSha256, metadataLicense: packageManifest.license,
      readmeClaimsApache2: /Apache 2 license/i.test(packageReadme),
      packageLicenseFiles, embeddedRuntimeVersion: runtimeVersion,
      licenseMetadataDiscrepancy: true,
    },
    resourceArchive: { sha256: resourceArchiveSha256, licenseFiles: resourceLicenseFiles },
    inventory: {
      path: "codeforces-red/wasm-prototype/LICENSE_INVENTORY.json",
      sourceInventoryCommit: licenseInventory.sourceInventory.commit,
      verifiedLicenseFiles: licenseInventory.licenseFiles.length,
    },
  };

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
        chunks.push({
          path: "gen/" + chunkName,
          size: part.byteLength,
          sha256: createHash("sha256").update(part).digest("hex"),
        });
      }
    } else {
      await writeFile(join(OUTPUT, "gen", name), bytes);
      chunks.push({ path: "gen/" + name, size: bytes.byteLength, sha256: digest });
    }
    assets.push({
      path: "gen/" + name,
      size: bytes.byteLength,
      sha256: digest,
      chunks,
      chunked: chunks.length > 1,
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
  await writeFile(join(OUTPUT, "license-audit.json"), JSON.stringify(licenseAudit, null, 2) + "\n");
  const totalChunks = assets.reduce((sum, asset) => sum + asset.chunks.length, 0);
  const fileEntries = await readdir(join(OUTPUT, "gen"));
  assert.ok(fileEntries.length >= packageFiles.length, "Runtime chunk output is incomplete.");
  console.log(JSON.stringify({
    package: PACKAGE,
    integrity: metadata.integrity,
    tarballSha256,
    licenseAudit: {
      metadataLicense: packageManifest.license,
      readmeClaimsApache2: /Apache 2 license/i.test(packageReadme),
      packageLicenseFiles,
      resourceArchiveSha256,
      resourceLicenseFileCount: resourceLicenseFiles.length,
      verifiedLicenseFiles: licenseInventory.licenseFiles.length,
    },
    tarballBytes: metadata.size,
    unpackedBytes: metadata.unpackedSize,
    sourceAssets: assets.map(({ path, size, sha256, chunks }) => ({ path, size, sha256, chunks })),
    chunkCount: totalChunks,
    maxChunkBytes: CHUNK_BYTES,
    generatedFiles: fileEntries.length,
    outputDirectory: relative(process.cwd(), OUTPUT),
  }, null, 2));
} finally {
  await rm(temp, { recursive: true, force: true });
}
