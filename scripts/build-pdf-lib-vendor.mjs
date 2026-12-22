import assert from "node:assert/strict";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.resolve(process.argv[2] || "");
if (!process.argv[2]) throw new Error("Pass the installed pdf-lib package directory.");
const packageJson = JSON.parse(await readFile(path.join(packageRoot, "package.json"), "utf8"));
assert.equal(packageJson.name, "pdf-lib", "unexpected PDF library package");
assert.equal(packageJson.version, "1.17.1", "pdf-lib version must remain pinned to 1.17.1");

const bundle = path.join(packageRoot, "dist", "pdf-lib.min.js");
const license = path.join(packageRoot, "LICENSE.md");
const bundleInfo = await stat(bundle);
assert.ok(bundleInfo.isFile() && bundleInfo.size > 100_000, "generated browser bundle is missing or unexpectedly small");
const licenseText = await readFile(license, "utf8");
assert.match(licenseText, /MIT License/, "pdf-lib MIT license must accompany the vendored bundle");

const vendor = path.join(repoRoot, "tools", "lectern", "vendor");
await mkdir(vendor, { recursive: true });
await copyFile(bundle, path.join(vendor, "pdf-lib.min.js"));
await copyFile(license, path.join(vendor, "pdf-lib.LICENSE.txt"));
console.log(`Prepared local pdf-lib ${packageJson.version} bundle (${bundleInfo.size} bytes) and MIT license.`);
