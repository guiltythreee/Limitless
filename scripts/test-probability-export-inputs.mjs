import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  STATIC_EXPORT_BUILD_INPUTS,
  deriveStaticExportBuildId,
} from "./derive-static-export-build-id.mjs";

const LAB_INPUTS = ["tooling/labs/jupyterlite", "tooling/labs/manim"];
const buildWorkflow = readFileSync(new URL("../.github/workflows/build-probability.yml", import.meta.url), "utf8");
const deployWorkflow = readFileSync(new URL("../.github/workflows/deploy-cloudflare.yml", import.meta.url), "utf8");

test("JupyterLite and Manim are Probability export inputs and invalidate only that export", () => {
  for (const changedPath of LAB_INPUTS) {
    assert.ok(
      STATIC_EXPORT_BUILD_INPUTS.probability.includes(changedPath),
      `Probability build fingerprint omits ${changedPath}`,
    );
    const original = (path) => `tree-${path}`;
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

test("Probability build and deployment freshness guards include both external lab sources", () => {
  const publisherLine = buildWorkflow.split("\n").find((line) =>
    line.includes('git diff --quiet "$GITHUB_SHA" origin/main --'));
  assert.ok(publisherLine, "Probability publisher must check source freshness");
  const deploymentLine = deployWorkflow.split("\n").find((line) =>
    line.includes('check_export "Probability"'));
  assert.ok(deploymentLine, "Cloudflare deployment must check Probability export freshness");
  for (const path of LAB_INPUTS) {
    assert.ok(publisherLine.includes(path + "/"), `Probability publisher omits ${path}`);
    assert.ok(deploymentLine.includes(path + "/"), `Cloudflare freshness gate omits ${path}`);
  }
});
