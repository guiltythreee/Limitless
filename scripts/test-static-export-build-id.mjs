import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import {
  STATIC_EXPORT_BUILD_INPUTS,
  STATIC_EXPORT_FRESHNESS_EXCLUSIONS,
  deriveStaticExportBuildId,
  fingerprintTreeEntries,
  isExcludedStaticExportBuildInput,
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
    assert.ok(inputs.includes(".github/scripts/merge-static-export-assets.cjs"));
    assert.ok(inputs.includes("scripts/derive-static-export-build-id.mjs"));
    assert.ok(inputs.some((path) => path.startsWith(".github/workflows/")));
    assert.equal(new Set(inputs).size, inputs.length, `${moduleKey} inputs must not be duplicated`);
  }
  assert.equal(
    STATIC_EXPORT_BUILD_INPUTS.statistics.includes(".github/scripts/test-static-export-publisher.cjs"),
    false,
    "publisher test harness must not invalidate the Statistics export",
  );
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

test("test-only files do not change the static-export runtime fingerprint", () => {
  const base = [
    { path: "shared/studies/registry.ts", sha: "runtime-a" },
    { path: "shared/studies/reference-registrations.test.mjs", sha: "test-a" },
    { path: "shared/learning-player/contracts.type-test.ts", sha: "type-test-a" },
    { path: "metallurgy-source/scripts/ts-resolve-hook.mjs", sha: "loader-a" },
    { path: "metallurgy-source/scripts/sync-mt201.mjs", sha: "generator-a" },
  ];
  const testOnlyChanged = base.map((entry) =>
    isExcludedStaticExportBuildInput(entry.path)
      ? { ...entry, sha: entry.sha + "-changed" }
      : entry,
  );

  assert.equal(
    fingerprintTreeEntries(base),
    fingerprintTreeEntries(testOnlyChanged),
    "test, type-test and test-loader changes must not invalidate runtime exports",
  );
  assert.notEqual(
    fingerprintTreeEntries(base),
    fingerprintTreeEntries(base.map((entry) =>
      entry.path === "shared/studies/registry.ts"
        ? { ...entry, sha: "runtime-b" }
        : entry,
    )),
    "runtime shared code changes must invalidate exports",
  );
  assert.notEqual(
    fingerprintTreeEntries(base),
    fingerprintTreeEntries(base.map((entry) =>
      entry.path === "metallurgy-source/scripts/sync-mt201.mjs"
        ? { ...entry, sha: "generator-b" }
        : entry,
    )),
    "content-generation scripts remain build inputs",
  );
});

test("Git freshness pathspecs ignore test-only changes but detect runtime changes", () => {
  const cwd = mkdtempSync(join(tmpdir(), "limitless-static-export-freshness-"));
  const git = (args) => execFileSync("git", args, { cwd, stdio: "ignore" });
  const diffStatus = (base) => spawnSync(
    "git",
    ["diff", "--quiet", base, "HEAD", "--", "shared/", ...STATIC_EXPORT_FRESHNESS_EXCLUSIONS],
    { cwd },
  ).status;

  try {
    git(["init", "-q"]);
    git(["config", "user.name", "Limitless Test"]);
    git(["config", "user.email", "limitless-test@example.invalid"]);
    mkdirSync(join(cwd, "shared/studies"), { recursive: true });
    writeFileSync(join(cwd, "shared/studies/registry.ts"), "export const registry = 1;\\n");
    writeFileSync(join(cwd, "shared/studies/reference-registrations.test.mjs"), "assert.equal(1, 1);\\n");
    git(["add", "-A"]);
    git(["commit", "-m", "base"]);
    const base = execFileSync("git", ["rev-parse", "HEAD"], { cwd, encoding: "utf8" }).trim();

    writeFileSync(join(cwd, "shared/studies/reference-registrations.test.mjs"), "assert.equal(2, 2);\\n");
    git(["add", "-A"]);
    git(["commit", "-m", "test-only change"]);
    assert.equal(diffStatus(base), 0, "test-only changes must not stale static exports");

    writeFileSync(join(cwd, "shared/studies/registry.ts"), "export const registry = 2;\\n");
    git(["add", "-A"]);
    git(["commit", "-m", "runtime change"]);
    assert.equal(diffStatus(base), 1, "runtime shared changes must stale static exports");
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test("known test and validation paths are excluded while runtime files remain included", () => {
  for (const path of [
    "shared/studies/reference-registrations.test.mjs",
    "shared/learning-player/contracts.type-test.ts",
    "shared/pdf/__tests__/chapter-splitter.mjs",
    "probability-source/scripts/fixtures/stats-reference.ts",
    "linear-algebra-source/scripts/test-reward-store.mjs",
    "logical-reasoning-source/scripts/validate-curriculum.mjs",
    "metallurgy-source/scripts/ts-resolve-hook.mjs",
    "metallurgy-source/scripts/README-question-quality-runner.md",
  ]) {
    assert.equal(isExcludedStaticExportBuildInput(path), true, path);
  }
  for (const path of [
    "shared/studies/registry.ts",
    "shared/learning-player/runtime.ts",
    "metallurgy-source/scripts/sync-mt201.mjs",
    "metallurgy-source/scripts/wo200-bank/build.py",
    "probability-source/app/page.tsx",
  ]) {
    assert.equal(isExcludedStaticExportBuildInput(path), false, path);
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
      for (const input of inputs) {
        assert.ok(
          publisherInputs.some((value) => (value.endsWith("/") ? value.slice(0, -1) : value) === input),
          `Statistics publisher omits ${input}`,
        );
      }
      for (const exclusion of STATIC_EXPORT_FRESHNESS_EXCLUSIONS) {
        assert.ok(publisherInputs.includes(exclusion), `Statistics publisher omits ${exclusion}`);
      }
    } else {
      const freshnessLine = workflow.split("\n").find((line) =>
        line.includes('git diff --quiet "$GITHUB_SHA" origin/main --'));
      assert.ok(freshnessLine, `${moduleKey} publisher must check its source inputs`);
      for (const input of inputs) assert.ok(freshnessLine.includes(input), `${moduleKey} publisher omits ${input}`);
      for (const exclusion of STATIC_EXPORT_FRESHNESS_EXCLUSIONS) {
        assert.ok(freshnessLine.includes(exclusion), `${moduleKey} freshness check omits ${exclusion}`);
      }
    }

    const deployLine = deploy.split("\n").find((line) =>
      line.includes(`check_export "${MODULE_LABELS[moduleKey]}"`));
    assert.ok(deployLine, `${moduleKey} must have a production freshness check`);
    for (const input of inputs) assert.ok(deployLine.includes(input), `${moduleKey} deployment guard omits ${input}`);
    for (const exclusion of STATIC_EXPORT_FRESHNESS_EXCLUSIONS) {
      assert.ok(deployLine.includes(exclusion), `${moduleKey} deployment guard omits ${exclusion}`);
    }
  }
  assert.ok(deploy.includes('node scripts/derive-static-export-build-id.mjs "$module_key" --print-only'));
  assert.ok(deploy.includes('$module_dir/_next/static/$expected_build_id'));
  assert.ok(deploy.includes(".github/production-release-hold.json"));
  assert.ok(deploy.includes('if [[ "$AUTO_RELEASE" == "true"'));
  assert.ok(deploy.includes("ready=false"));
  assert.doesNotMatch(deploy, /^\s*push:/m, "production release must not trigger automatically on main pushes");
  assert.match(deploy, /^\s*workflow_dispatch:/m, "production release must remain manually dispatchable");

  const hold = JSON.parse(readRepoFile(".github/production-release-hold.json"));
  assert.equal(hold.automaticReleaseHold, true);
  assert.match(hold.reason, /Judge0.*live-origin/i);
  assert.match(hold.reason, /explicit owner approval/i);
});
