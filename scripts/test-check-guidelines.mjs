import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { runChecks } from './check-guidelines.mjs';

function repo(t, files) {
  const root = mkdtempSync(join(tmpdir(), 'guidelines-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const [path, text] of Object.entries({ 'docs/GUIDELINES.md': '[a](../AGENTS.md)', 'AGENTS.md': 'rules', ...files })) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  }
  return root;
}
const workflow = (job) => `name: x\non: push\njobs:\n  build:\n${job}`;

test('a tidy repository passes', (t) => {
  const path = '.github/workflows/x.yml';
  const root = repo(t, { 'CLAUDE.md': 'Read AGENTS.md', [path]: workflow('    timeout-minutes: 5\n') });
  assert.deepEqual(runChecks(root, [path]), []);
});

test('unlisted rule documents and broken links fail', (t) => {
  const root = repo(t, { 'docs/GUIDELINES.md': '[gone](MISSING.md)', 'docs/NEW_POLICY.md': 'x' });
  const errors = runChecks(root).join('\n');
  assert.match(errors, /missing file: MISSING\.md/);
  assert.match(errors, /NEW_POLICY\.md/);
});

test('entry files must point to AGENTS.md', (t) => {
  assert.match(runChecks(repo(t, { 'GEMINI.md': 'own rules' })).join(), /GEMINI\.md/);
});

test('Copilot dependencies fail, prose about the ban does not', (t) => {
  const bad = repo(t, { '.github/workflows/x.yml': 'permissions:\n  copilot-requests: write\n' });
  assert.match(runChecks(bad).join(), /Copilot/);
  const fine = repo(t, { '.github/workflows/x.yml': '# Never use Copilot here\n' });
  assert.deepEqual(runChecks(fine), []);
});

test('only changed workflows need timeouts', (t) => {
  const path = '.github/workflows/x.yml';
  const root = repo(t, { [path]: workflow('    runs-on: ubuntu-latest\n') });
  assert.deepEqual(runChecks(root), []);
  assert.match(runChecks(root, [path]).join(), /job "build" needs timeout-minutes/);
});
