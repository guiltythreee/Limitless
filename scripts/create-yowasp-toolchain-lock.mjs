import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [metadataPath, destinationPath, expectedVersion] = process.argv.slice(2);
assert.ok(metadataPath && destinationPath && expectedVersion, "usage: node create-yowasp-toolchain-lock.mjs metadata.json destination version");
const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
assert.equal(metadata.version, expectedVersion, "npm metadata version must match the pinned matrix version");
assert.deepEqual(metadata.dependencies ?? {}, {}, "the pinned YoWASP package must remain dependency-free");
assert.deepEqual(metadata.optionalDependencies ?? {}, {}, "the pinned YoWASP package must not add optional dependencies");
assert.ok(metadata.dist?.tarball?.startsWith("https://registry.npmjs.org/"), "package tarball must come from the official npm registry");
assert.match(metadata.dist?.integrity ?? "", /^sha512-/, "npm SHA-512 integrity metadata is required");

const name = "limitless-yowasp-toolchain-spike";
const packageJson = {
  name,
  version: "1.0.0",
  private: true,
  devDependencies: { "@yowasp/clang": expectedVersion }
};
const packageLock = {
  name,
  version: "1.0.0",
  lockfileVersion: 3,
  requires: true,
  packages: {
    "": {
      name,
      version: "1.0.0",
      devDependencies: { "@yowasp/clang": expectedVersion }
    },
    "node_modules/@yowasp/clang": {
      version: expectedVersion,
      resolved: metadata.dist.tarball,
      integrity: metadata.dist.integrity,
      license: metadata.license,
      dev: true
    }
  }
};
writeFileSync(join(resolve(destinationPath), "package.json"), JSON.stringify(packageJson, null, 2) + "\n");
writeFileSync(join(resolve(destinationPath), "package-lock.json"), JSON.stringify(packageLock, null, 2) + "\n");
process.stdout.write("Created integrity-locked temporary package manifest for @yowasp/clang@" + expectedVersion + "\n");
