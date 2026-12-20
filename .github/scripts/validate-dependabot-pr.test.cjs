"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { validateDependabotUpdate } = require("./validate-dependabot-pr.cjs");

test("accepts npm manifests and lockfiles", () => {
  assert.equal(validateDependabotUpdate({ title: "chore(deps): bump react", files: ["probability-source/package.json", "probability-source/package-lock.json"] }).valid, true);
});

test("accepts pip requirements and GitHub Actions workflow pins", () => {
  assert.equal(validateDependabotUpdate({ title: "chore(deps): bump tooling", files: ["tooling/document_ingestion/requirements-docling.txt", ".github/workflows/deploy-cloudflare.yml"] }).valid, true);
});

test("rejects learner source or application code changes", () => {
  const result = validateDependabotUpdate({ title: "chore(deps): bump package", files: ["probability-source/package.json", "probability-source/src/app/page.tsx"] });
  assert.equal(result.valid, false);
  assert.match(result.reason, /non-dependency files changed/);
});

test("rejects non-dependency titles and empty diffs", () => {
  assert.equal(validateDependabotUpdate({ title: "fix: update package", files: ["package.json"] }).valid, false);
  assert.equal(validateDependabotUpdate({ title: "chore(deps): update", files: [] }).valid, false);
});

test("rejects arbitrary workflow-like files outside the workflow owner directory", () => {
  const result = validateDependabotUpdate({
    title: "chore(deps): update tooling",
    files: ["tooling/scripts/build.yml"]
  });
  assert.equal(result.valid, false);
  assert.match(result.reason, /non-dependency files changed/);
});

test("accepts the canonical integration registry when a direct pin is synchronized", () => {
  assert.equal(validateDependabotUpdate({
    title: "chore(deps): bump tooling",
    files: ["tooling/web-quality/package.json", "tooling/web-quality/package-lock.json", "tooling/integrations/registry.json"]
  }).valid, true);
});

test("reuse-evidence checks are skipped by pull-request author, not by the actor who edited the PR", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const workflow = fs.readFileSync(path.join(__dirname, "../workflows/agent-pr-evidence.yml"), "utf8");
  const authorGuard = "if: github.event.pull_request.user.login != 'dependabot[bot]'";
  assert.equal(workflow.split(authorGuard).length - 1, 2, "both reuse-evidence steps must key off the PR author");
  assert.doesNotMatch(workflow, /if: github\\.actor != 'dependabot\\[bot\\]'/, "a human editing a Dependabot PR must not enable reuse-evidence parsing");
});
