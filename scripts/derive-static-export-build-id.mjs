import { appendFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const STATIC_EXPORT_BUILD_INPUTS = Object.freeze({
  probability: [
    "probability-source",
    "tooling/labs/jupyterlite",
    "tooling/labs/manim",
    "supabase",
    "shared",
    "scripts/derive-static-export-build-id.mjs",
    "meta",
    "tools.js",
    ".github/workflows/build-probability.yml",
  ],
  "logical-reasoning": [
    "logical-reasoning-source",
    "supabase",
    "shared",
    "scripts/derive-static-export-build-id.mjs",
    "meta",
    "tools.js",
    ".github/workflows/build-logical-reasoning.yml",
  ],
  statistics: [
    "statistics-source",
    "shared",
    "scripts/derive-static-export-build-id.mjs",
    ".github/workflows/build-statistics.yml",
    ".github/workflows/publish-static-export.yml",
    ".github/scripts/test-static-export-publisher.cjs",
  ],
  "linear-algebra": [
    "linear-algebra-source",
    "shared",
    "scripts/derive-static-export-build-id.mjs",
    ".github/workflows/build-linear-algebra.yml",
  ],
  metallurgy: [
    "metallurgy-source",
    "shared",
    "scripts/derive-static-export-build-id.mjs",
    ".github/workflows/test-metallurgy.yml",
  ],
});

export function deriveStaticExportBuildId(moduleKey, resolveTree = (path) =>
  execFileSync("git", ["rev-parse", `HEAD:${path}`], { encoding: "utf8" }).trim()) {
  const inputs = STATIC_EXPORT_BUILD_INPUTS[moduleKey];
  if (!inputs) {
    throw new Error(`Unsupported static-export module: ${moduleKey}`);
  }
  const fingerprint = inputs
    .map((path) => {
      const treeHash = resolveTree(path);
      if (typeof treeHash !== "string" || !treeHash.trim()) {
        throw new Error(`Could not resolve build input tree: ${path}`);
      }
      return `${path}:${treeHash.trim()}`;
    })
    .join("\n");
  const digest = createHash("sha256").update(fingerprint).digest("hex").slice(0, 20);
  return `${moduleKey}-${digest}`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const moduleKey = process.argv[2];
  const buildId = deriveStaticExportBuildId(moduleKey);
  const printOnly = process.argv.includes("--print-only");
  if (process.env.GITHUB_ENV && !printOnly) {
    appendFileSync(process.env.GITHUB_ENV, `LIMITLESS_BUILD_ID=${buildId}\n`);
  }
  console.log(printOnly ? buildId : `LIMITLESS_BUILD_ID=${buildId}`);
}
