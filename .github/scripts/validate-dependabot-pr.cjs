"use strict";

const DEPENDENCY_FILE = /(^|\/)(?:package\.json|package-lock\.json|npm-shrinkwrap\.json|yarn\.lock|pnpm-lock\.yaml|requirements[^/]*\.txt|pyproject\.toml|poetry\.lock|uv\.lock|Pipfile|Pipfile\.lock)$/;
const WORKFLOW_FILE = /^\.github\/workflows\/[^/]+\.(?:yml|yaml)$/;
const REGISTRY_FILE = /^tooling\/integrations\/registry\.json$/;

function validateDependabotUpdate({ title, files }) {
  if (typeof title !== "string" || !title.startsWith("chore(deps):")) return { valid: false, reason: "title must use the chore(deps): prefix" };
  if (!Array.isArray(files) || files.length === 0) return { valid: false, reason: "the pull request has no changed files" };
  const unsupported = files.filter((file) => typeof file !== "string" || !(DEPENDENCY_FILE.test(file) || WORKFLOW_FILE.test(file) || REGISTRY_FILE.test(file)));
  if (unsupported.length > 0) return { valid: false, reason: "non-dependency files changed: " + unsupported.join(", ") };
  return { valid: true, reason: "" };
}

module.exports = { validateDependabotUpdate };
