#!/usr/bin/env node
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

export const STATIC_EXPORT_BUILD_INPUTS = Object.freeze({
  probability: [
    "probability-source",
    "supabase",
    "shared",
    "meta",
    "tools.js",
    ".github/workflows/build-probability.yml",
    ".github/scripts/merge-static-export-assets.cjs",
    "scripts/derive-static-export-build-id.mjs",
  ],
  "logical-reasoning": [
    "logical-reasoning-source",
    "supabase",
    "shared",
    "meta",
    "tools.js",
    ".github/workflows/build-logical-reasoning.yml",
    ".github/scripts/merge-static-export-assets.cjs",
    "scripts/derive-static-export-build-id.mjs",
  ],
  statistics: [
    "statistics-source",
    "shared",
    ".github/workflows/build-statistics.yml",
    ".github/workflows/publish-static-export.yml",
    ".github/scripts/merge-static-export-assets.cjs",
    "scripts/derive-static-export-build-id.mjs",
  ],
  "linear-algebra": [
    "linear-algebra-source",
    "shared",
    ".github/workflows/build-linear-algebra.yml",
    ".github/scripts/merge-static-export-assets.cjs",
    "scripts/derive-static-export-build-id.mjs",
  ],
  metallurgy: [
    "metallurgy-source",
    "shared",
    ".github/workflows/test-metallurgy.yml",
    ".github/scripts/merge-static-export-assets.cjs",
    "scripts/derive-static-export-build-id.mjs",
  ],
});

export const STATIC_EXPORT_FRESHNESS_EXCLUSIONS = Object.freeze([
  ":(exclude,glob)**/*.test.*",
  ":(exclude,glob)**/*.spec.*",
  ":(exclude,glob)**/*.type-test.*",
  ":(exclude,glob)**/__tests__/**",
  ":(exclude,glob)**/test/**",
  ":(exclude,glob)**/tests/**",
  ":(exclude,glob)**/fixtures/**",
  ":(exclude,glob)**/__pycache__/**",
  ":(exclude,glob)**/*.pyc",
  ":(exclude,glob)**/scripts/test-*",
  ":(exclude,glob)**/scripts/validate-*",
  ":(exclude,glob)**/scripts/*.md",
  ":(exclude,glob)**/ts-resolve-hook.mjs",
]);

export function isExcludedStaticExportBuildInput(filePath) {
  const normalized = String(filePath);
  const segments = normalized.split("/");
  const lowerSegments = segments.map((segment) => segment.toLowerCase());
  const scriptIndex = lowerSegments.lastIndexOf("scripts");
  const scriptName = scriptIndex >= 0 ? lowerSegments[scriptIndex + 1] || "" : "";

  if (
    lowerSegments.some((segment) =>
      ["__tests__", "test", "tests", "fixtures", "__pycache__"].includes(segment),
    )
  ) {
    return true;
  }

  const fileName = lowerSegments.at(-1) || "";
  if (
    fileName.includes(".test.") ||
    fileName.includes(".spec.") ||
    fileName.includes(".type-test.")
  ) {
    return true;
  }

  if (
    scriptName.startsWith("test-") ||
    scriptName.startsWith("validate-") ||
    scriptName.endsWith(".md")
  ) {
    return true;
  }

  return (
    lowerSegments.includes("ts-resolve-hook.mjs") ||
    fileName.endsWith(".pyc")
  );
}

export function fingerprintTreeEntries(entries) {
  const included = entries
    .filter((entry) => entry.type === undefined || entry.type === "blob")
    .filter((entry) => !isExcludedStaticExportBuildInput(entry.path))
    .sort((left, right) => left.path.localeCompare(right.path));

  const payload = included
    .map((entry) => [
      entry.mode || "100644",
      entry.type || "blob",
      entry.sha,
      entry.path,
    ].join(" "))
    .join("\n");

  return createHash("sha256").update(payload).digest("hex");
}

export function resolveStaticExportInputFingerprint(inputPath, ref = "HEAD") {
  const output = execFileSync(
    "git",
    ["ls-tree", "-r", "-z", ref, "--", inputPath],
    { encoding: "utf8" },
  );

  const entries = output
    .split("\0")
    .filter(Boolean)
    .map((record) => {
      const tabIndex = record.indexOf("\t");
      if (tabIndex < 0) return null;
      const [mode, type, sha] = record.slice(0, tabIndex).split(" ");
      return {
        mode,
        type,
        sha,
        path: record.slice(tabIndex + 1),
      };
    })
    .filter(Boolean);

  if (entries.length === 0) {
    return execFileSync("git", ["rev-parse", ref + ":" + inputPath], {
      encoding: "utf8",
    }).trim();
  }

  const included = entries.filter(
    (entry) =>
      entry.type === "blob" &&
      !isExcludedStaticExportBuildInput(entry.path),
  );

  if (included.length === 1 && included[0].path === inputPath) {
    return included[0].sha;
  }

  return fingerprintTreeEntries(included);
}

export function deriveStaticExportBuildId(
  moduleKey,
  resolveTree = (inputPath) => resolveStaticExportInputFingerprint(inputPath),
) {
  const inputs = STATIC_EXPORT_BUILD_INPUTS[moduleKey];
  if (!inputs) {
    throw new Error("Unsupported static-export module: " + moduleKey);
  }

  const resolved = inputs
    .map((inputPath) => {
      const treeHash = resolveTree(inputPath);
      if (!treeHash) {
        throw new Error("Could not resolve build input tree: " + inputPath);
      }
      return inputPath + ":" + treeHash;
    })
    .join("\n");

  return createHash("sha256")
    .update(moduleKey + "\n" + resolved)
    .digest("hex")
    .slice(0, 12);
}

const moduleKey = process.argv[2];
if (moduleKey) {
  const buildId = deriveStaticExportBuildId(moduleKey);
  if (process.argv.includes("--print-only")) {
    process.stdout.write(buildId + "\n");
  } else {
    process.stdout.write(buildId + "\n");
  }
}
