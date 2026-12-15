'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const policy = require('./pr-automerge-policy.cjs');

const marker = '<!-- limitless-automerge: true -->';
const repository = 'guiltythreee/Limitless';

function classify(files, extras = {}) {
  return policy.classifyPullRequest({
    files, body: marker, labels: [], draft: false,
    headRepoFullName: repository, repositoryFullName: repository, ...extras,
  });
}

test('documentation-only PRs auto-merge only with explicit opt-in', () => {
  assert.equal(classify(['docs/USAGE.md', 'README.md']).autoMerge, true);
  assert.equal(classify(['docs/USAGE.md'], { body: '' }).autoMerge, false);
  assert.equal(classify(['docs/PROJECT_TRACKER.md']).autoMerge, false);
  assert.equal(classify(['docs/PR_AUTOMATION.md']).autoMerge, false);
});

test('mapped curriculum data changes require their owner validator', () => {
  const result = classify(['probability-source/content/conditional-probability.md']);
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'routine');
  assert.deepEqual(result.requiredValidationWorkflows, ['Build Probability']);
  assert.deepEqual(policy.requiredValidationWorkflows([
    'probability-source/content/a.md',
    'statistics-source/content/b.json',
  ]), ['Build Probability', 'Build Statistics']);
});

test('mapped test-only changes require their exact validator', () => {
  assert.deepEqual(policy.requiredValidationWorkflows(['codeforces-red/icpc-regional.test.mjs']), ['Content Processing Engine']);
  assert.deepEqual(policy.requiredValidationWorkflows(['scripts/test-production-search.mjs']), ['Site-wide Search Validation']);
});

test('unknown non-UI source paths fail closed even when unrelated checks are green', () => {
  const result = classify(['src/unknown.yaml']);
  assert.equal(result.autoMerge, false);
  assert.match(result.reason, /No explicit exact-head validator/);
});

test('UI, generated exports and application code remain manual', () => {
  for (const file of [
    'index.html', 'site-search.css', 'site-search.js', 'assets/logo.svg',
    'probability/index.html', 'metallurgy-source/app/page.tsx',
    'probability-source/app/components/card.tsx',
    'codeforces-red/cp-learning-centre.js',
  ]) {
    assert.equal(classify([file]).autoMerge, false, file);
  }
});

test('infrastructure, shared contracts, security and learner-state files remain manual', () => {
  for (const file of [
    '.github/workflows/deploy-cloudflare.yml',
    'shared/studies/contracts.ts',
    'supabase/migrations/20261215.sql',
    'codeforces-red/account-history.js',
    'tools/typing/storage-adapter.ts',
    'metallurgy-source/app/data/progress-schema.ts',
    'wrangler.toml',
    'worker.js',
    'package-lock.json',
  ]) {
    assert.equal(classify([file]).autoMerge, false, file);
  }
});

test('drafts, forks and manual labels can never opt into automatic merging', () => {
  assert.equal(classify(['docs/USAGE.md'], { draft: true }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { headRepoFullName: 'someone/fork' }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: ['manual-review'] }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: [{ name: 'needs-visual-review' }] }).autoMerge, false);
});

test('mixed documentation and source work fails closed unless every source path is mapped', () => {
  assert.equal(classify(['docs/USAGE.md', 'probability-source/content/a.md']).autoMerge, false);
  assert.equal(classify(['probability-source/content/a.md', 'src/unknown.mjs']).autoMerge, false);
});
