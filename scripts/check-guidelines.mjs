#!/usr/bin/env node
// Deterministic guideline checks. See docs/GUIDELINES.md.
// Usage: node scripts/check-guidelines.mjs [--base <git-ref>]
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const INDEX = 'docs/GUIDELINES.md';
export const ENTRY_FILES = [
  'CLAUDE.md', 'GEMINI.md', 'CHATGPT.md', '.windsurfrules',
  '.github/copilot-instructions.md', '.roo/rules/limitless.md',
  '.cursor/rules/limitless-core.mdc', '.openhands/microagents/repo.md',
];
const RULE_DOC = /(STANDARD|POLICY|RULEBOOK|CONTRACT|GATE)\.md$/;
const COPILOT = /copilot-requests|@github\/copilot|COPILOT_[A-Z_]*TOKEN|uses:\s*[^\s]*copilot|\bgh\s+copilot\b/i;

const read = (root, path) => readFileSync(join(root, path), 'utf8');

export function checkIndex(root) {
  if (!existsSync(join(root, INDEX))) return [`${INDEX} is missing.`];
  const links = [...read(root, INDEX).matchAll(/\]\(([^)#\s]+)[^)]*\)/g)]
    .map((match) => match[1])
    .filter((link) => !/^[a-z]+:/i.test(link));
  const listed = new Set(links.map((link) => resolve(root, dirname(INDEX), link)));
  const errors = links
    .filter((link) => !existsSync(resolve(root, dirname(INDEX), link)))
    .map((link) => `${INDEX} links to a missing file: ${link}`);
  const ruleDocs = ['.', 'docs'].flatMap((dir) => readdirSync(join(root, dir))
    .filter((name) => RULE_DOC.test(name))
    .map((name) => join(dir, name)));
  for (const doc of ruleDocs) {
    if (!listed.has(resolve(root, doc))) errors.push(`${doc} is a rule document but ${INDEX} does not list it.`);
  }
  return errors;
}

export function checkEntryFiles(root) {
  return ENTRY_FILES
    .filter((path) => existsSync(join(root, path)) && !read(root, path).includes('AGENTS.md'))
    .map((path) => `${path} must send agents to AGENTS.md.`);
}

export function checkNoCopilot(root) {
  const dir = '.github/workflows';
  if (!existsSync(join(root, dir))) return [];
  return readdirSync(join(root, dir))
    .filter((name) => /\.ya?ml$/.test(name) && COPILOT.test(read(root, join(dir, name))))
    .map((name) => `${dir}/${name} depends on GitHub Copilot, which AGENTS.md forbids.`);
}

// Only changed workflows are checked, so older files do not block unrelated PRs.
export function checkTimeouts(root, changed) {
  const errors = [];
  for (const path of changed) {
    if (!/^\.github\/workflows\/[^/]+\.ya?ml$/.test(path) || !existsSync(join(root, path))) continue;
    const [, jobs = ''] = read(root, path).split(/^jobs:\s*$/m);
    for (const block of jobs.split(/^(?=  [\w-]+:\s*$)/m)) {
      const name = block.match(/^  ([\w-]+):/)?.[1];
      // Jobs that call a reusable workflow cannot set timeout-minutes.
      if (name && !/^    uses:/m.test(block) && !/^    timeout-minutes:/m.test(block)) {
        errors.push(`${path}: job "${name}" needs timeout-minutes (docs/CI_WORKFLOW_POLICY.md).`);
      }
    }
  }
  return errors;
}

export function runChecks(root, changed = []) {
  return [...checkIndex(root), ...checkEntryFiles(root), ...checkNoCopilot(root), ...checkTimeouts(root, changed)];
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const at = process.argv.indexOf('--base');
  const changed = at < 0 ? [] : execFileSync(
    'git', ['diff', '--name-only', '--diff-filter=AMR', `${process.argv[at + 1]}...HEAD`],
    { cwd: root, encoding: 'utf8' },
  ).split('\n').filter(Boolean);
  const errors = runChecks(root, changed);
  errors.forEach((error) => console.error(`::error::${error}`));
  if (errors.length) process.exit(1);
  console.log(`Guideline checks passed (${changed.length} changed files examined for timeouts).`);
}
