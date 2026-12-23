import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  STATIC_EXPORT_BUILD_INPUTS,
  deriveStaticExportBuildId,
} from "./derive-static-export-build-id.mjs";

test("changes to JupyterLite and Manim invalidate only the Probability export fingerprint", () => {
  const original = (path) => `tree-${path}`;
  for (const changedPath of ["tooling/labs/jupyterlite", "tooling/labs/manim"]) {
    const changed = (path) => path === changedPath ? `changed-${path}` : `tree-${path}`;
    assert.notEqual(
      deriveStaticExportBuildId("probability", original),
      deriveStaticExportBuildId("probability", changed),
      `changing ${changedPath} must invalidate the Probability export`,
    );
    for (const moduleKey of ["logical-reasoning", "statistics", "linear-algebra", "metallurgy"]) {
      assert.equal(
        deriveStaticExportBuildId(moduleKey, original),
        deriveStaticExportBuildId(moduleKey, changed),
        `${changedPath} must not invalidate ${moduleKey}`,
      );
    }
  }
});

test("Probability export fingerprints its generated JupyterLite and Manim assets", () => {
  for (const input of ["tooling/labs/jupyterlite", "tooling/labs/manim"]) {
    assert.ok(
      STATIC_EXPORT_BUILD_INPUTS.probability.includes(input),
      `Probability build fingerprint omits ${input}`,
    );
  }
});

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
  assert.doesNotMatch(deploy, /^\s*push:/m, "production release must not trigger automatically on main pushes");
  assert.match(deploy, /^\s*workflow_dispatch:/m, "production release must remain manually dispatchable");
});
