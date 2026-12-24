import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STATIC_EXPORT_BUILD_INPUTS } from "./derive-static-export-build-id.mjs";

const LAB_INPUTS = ["tooling/labs/jupyterlite", "tooling/labs/manim"];
const buildWorkflow = readFileSync(new URL("../.github/workflows/build-probability.yml", import.meta.url), "utf8");
const deployWorkflow = readFileSync(new URL("../.github/workflows/deploy-cloudflare.yml", import.meta.url), "utf8");

test("Probability publisher and deployment freshness guards include both external lab sources", () => {
  const publisherLine = buildWorkflow.split("\n").find((line) =>
    line.includes('git diff --quiet "$GITHUB_SHA" origin/main --'));
  assert.ok(publisherLine, "Probability publisher must check source freshness");
  const deploymentLine = deployWorkflow.split("\n").find((line) =>
    line.includes('check_export "Probability"'));
  assert.ok(deploymentLine, "Cloudflare deployment must check Probability export freshness");
  assert.ok(buildWorkflow.includes('"scripts/test-probability-export-inputs.mjs"'));
  assert.ok(buildWorkflow.includes("node --test scripts/test-probability-export-inputs.mjs"));
  assert.ok(deployWorkflow.includes('"scripts/test-probability-export-inputs.mjs"'));
  for (const path of LAB_INPUTS) {
    assert.ok(publisherLine.includes(path + "/"), `Probability publisher omits ${path}`);
    assert.ok(deploymentLine.includes(path + "/"), `Cloudflare freshness gate omits ${path}`);
  }
});


test("Probability deterministic build ID fingerprints both external lab source trees", () => {
  for (const path of LAB_INPUTS) {
    assert.ok(STATIC_EXPORT_BUILD_INPUTS.probability.includes(path),
      `Probability build ID omits ${path}`);
  }
});

test("both lab sources trigger the Probability publisher and static asset policy", () => {
  for (const path of LAB_INPUTS) {
    assert.ok(buildWorkflow.includes(path + "/**"), `Probability build workflow does not watch ${path}`);
    assert.ok(deployWorkflow.includes(path + "/**"), `Cloudflare static-asset validation does not watch ${path}`);
  }
});


test("production asset validation reruns when a build-ID or production acceptance input changes", () => {
  for (const path of [
    "scripts/derive-static-export-build-id.mjs",
    "tools/typing-next-source/scripts/audit-probability-offline.mjs",
    "tools/typing-next-source/scripts/audit-offline-lesson.mjs",
    "tools/typing-next-source/scripts/audit-jupyterlite.mjs",
  ]) {
    assert.ok(deployWorkflow.includes(`"${path}"`), `Cloudflare validation does not watch ${path}`);
  }
});
