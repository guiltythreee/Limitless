import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  STATIC_EXPORT_BUILD_INPUTS,
  deriveStaticExportBuildId,
} from "./derive-static-export-build-id.mjs";

test("all five modules have explicit build-input contracts", () => {
  assert.deepEqual(Object.keys(STATIC_EXPORT_BUILD_INPUTS).sort(), [
    "linear-algebra",
    "logical-reasoning",
    "metallurgy",
    "probability",
    "statistics",
  ]);
  for (const [moduleKey, inputs] of Object.entries(STATIC_EXPORT_BUILD_INPUTS)) {
    assert.ok(inputs.includes(`${moduleKey}-source`) || moduleKey === "statistics" && inputs.includes("statistics-source"));
    assert.ok(inputs.includes("shared"));
    assert.ok(inputs.includes("scripts/derive-static-export-build-id.mjs"));
    assert.ok(inputs.some((path) => path.startsWith(".github/workflows/")));
    assert.equal(new Set(inputs).size, inputs.length, `${moduleKey} inputs must not be duplicated`);
  }
});

test("build IDs are deterministic for identical input tree hashes", () => {
  for (const moduleKey of Object.keys(STATIC_EXPORT_BUILD_INPUTS)) {
    const resolver = (path) => `tree-${path}`;
    assert.equal(
      deriveStaticExportBuildId(moduleKey, resolver),
      deriveStaticExportBuildId(moduleKey, resolver),
    );
  }
});

test("a changed source input changes only the affected module fingerprint", () => {
  const original = (path) => `tree-${path}`;
  const changed = (path) => path === "probability-source" ? "new-probability-tree" : `tree-${path}`;
  assert.notEqual(
    deriveStaticExportBuildId("probability", original),
    deriveStaticExportBuildId("probability", changed),
  );
  for (const moduleKey of ["logical-reasoning", "statistics", "linear-algebra", "metallurgy"]) {
    assert.equal(
      deriveStaticExportBuildId(moduleKey, original),
      deriveStaticExportBuildId(moduleKey, changed),
    );
  }
});

test("build IDs are namespaced by module", () => {
  const resolver = (path) => `tree-${path}`;
  const ids = Object.keys(STATIC_EXPORT_BUILD_INPUTS).map((key) => deriveStaticExportBuildId(key, resolver));
  assert.equal(new Set(ids).size, ids.length);
});

test("unknown modules and missing tree hashes fail closed", () => {
  assert.throws(() => deriveStaticExportBuildId("unknown"), /Unsupported static-export module/);
  assert.throws(
    () => deriveStaticExportBuildId("probability", () => ""),
    /Could not resolve build input tree/,
  );
});


const MODULE_WORKFLOWS = {
  probability: ".github/workflows/build-probability.yml",
  "logical-reasoning": ".github/workflows/build-logical-reasoning.yml",
  statistics: ".github/workflows/build-statistics.yml",
  "linear-algebra": ".github/workflows/build-linear-algebra.yml",
  metallurgy: ".github/workflows/test-metallurgy.yml",
};
const MODULE_LABELS = {
  probability: "Probability",
  "logical-reasoning": "Logical Reasoning",
  statistics: "Statistics",
  "linear-algebra": "Linear Algebra",
  metallurgy: "Metallurgy",
};
const readRepoFile = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("module build, publisher and deployment freshness inputs stay aligned", () => {
  const deploy = readRepoFile(".github/workflows/deploy-cloudflare.yml");
  for (const [moduleKey, inputs] of Object.entries(STATIC_EXPORT_BUILD_INPUTS)) {
    const workflow = readRepoFile(MODULE_WORKFLOWS[moduleKey]);
    const nextConfig = readRepoFile(moduleKey + "-source/next.config.ts");
    assert.match(nextConfig, /deploymentId: process\.env\.LIMITLESS_RSC_GUARD_ENABLED === "1"/,
      moduleKey + " deployment ID must remain opt-in to the isolated prototype stage");
    assert.ok(nextConfig.includes('? process.env.LIMITLESS_BUILD_ID || "' + moduleKey + '-local"'),
      moduleKey + " deployment ID must use the existing deterministic build ID");
    assert.ok(nextConfig.includes(": undefined,"),
      moduleKey + " production/default builds must leave deploymentId disabled");
    assert.ok(
      workflow.includes(`node scripts/derive-static-export-build-id.mjs ${moduleKey}`),
      `${moduleKey} build must derive its deterministic ID`,
    );
    assert.ok(workflow.includes("scripts/derive-static-export-build-id.mjs"));
    assert.ok(workflow.includes("scripts/test-static-export-build-id.mjs"));

    if (moduleKey === "statistics") {
      const match = workflow.match(/source_pathspecs_json: '([^']+)'/);
      assert.ok(match, "Statistics must declare reusable-publisher source inputs");
      const publisherInputs = JSON.parse(match[1]);
      for (const input of inputs) assert.ok(publisherInputs.some((value) => (value.endsWith("/") ? value.slice(0, -1) : value) === input), `Statistics publisher omits ${input}`);
    } else {
      const freshnessLine = workflow.split("\n").find((line) =>
        line.includes('git diff --quiet "$GITHUB_SHA" origin/main --'));
      assert.ok(freshnessLine, `${moduleKey} publisher must check its source inputs`);
      for (const input of inputs) assert.ok(freshnessLine.includes(input), `${moduleKey} publisher omits ${input}`);
    }

    const deployLine = deploy.split("\n").find((line) =>
      line.includes(`check_export "${MODULE_LABELS[moduleKey]}"`));
    assert.ok(deployLine, `${moduleKey} must have a production freshness check`);
    for (const input of inputs) assert.ok(deployLine.includes(input), `${moduleKey} deployment guard omits ${input}`);
  }
  assert.ok(deploy.includes('node scripts/derive-static-export-build-id.mjs "$module_key" --print-only'));
  assert.ok(deploy.includes('$module_dir/_next/static/$expected_build_id'));
  assert.ok(deploy.includes('"scripts/derive-static-export-build-id.mjs"'));
  assert.ok(deploy.includes('"scripts/test-static-export-build-id.mjs"'));
  for (const path of [
    ".github/workflows/test-site-nav.yml",
    ".github/workflows/prototype-static-export-build-stage.yml",
    "scripts/verify-static-assets-production.mjs",
    "scripts/test-static-export-production-routes.mjs",
    "scripts/static-export-asset-closure.mjs",
    "scripts/static-export-asset-closure-allowlist.json",
    "scripts/test-static-export-asset-closure.mjs",
    "scripts/compare-static-export-releases.mjs",
    "scripts/verify-static-export-stage.mjs",
  ]) {
    assert.ok(deploy.includes(`"${path}"`), `deployment should ignore CI-only path ${path}`);
  }
});
