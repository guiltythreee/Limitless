'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const policy = require('./pr-maintenance-policy.cjs');

const marker = '<!-- limitless-automerge: true -->';
const repo = 'guiltythreee/Limitless';

function classify(files, extras = {}) {
  return policy.classifyPullRequest({
    files, body: marker, labels: [], draft: false,
    headRepoFullName: repo, repositoryFullName: repo, ...extras,
  });
}

test('documentation-only changes need the exact-head evidence check', () => {
  const result = classify(['docs/USAGE.md', 'README.md']);
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'documentation');
  assert.deepEqual(result.requiredValidationWorkflows, []);
});

test('routine source changes require a relevant validation workflow', () => {
  const result = classify(['codeforces-red/icpc-regional.test.mjs']);
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'routine');
  assert.deepEqual(result.requiredValidationWorkflows, ['Content Processing Engine']);
});

test('single generated exports require source-run and source-input freshness proof', () => {
  const result = classify(['probability/index.html', 'probability/.source-commit']);
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'generated-export');
  assert.equal(result.export.workflowName, 'Build Probability');
  assert.equal(result.export.key, 'probability');
  assert.deepEqual(policy.requiredValidationWorkflows(['probability-source/app/page.tsx']), ['Build Probability']);
  assert.equal(policy.requiredValidationWorkflows(['unmapped/source.mjs']), null);
  assert.equal(policy.isRelevantExportInputChange('probability', 'probability-source/app/page.tsx'), true);
  assert.equal(policy.isRelevantExportInputChange('probability', 'metallurgy-source/app/data/lesson.ts'), false);
});

test('mixed or multi-module generated exports are not eligible', () => {
  assert.equal(policy.findGeneratedExport(['probability/index.html', 'statistics/index.html']), null);
  assert.equal(classify(['probability/index.html', 'statistics/index.html']).autoMerge, false);
});

test('UI and visual changes remain manual', () => {
  for (const file of ['index.html', 'site-search.css', 'site-search.js', 'codeforces-red/cp-learning-centre.js', 'codeforces-red/icpc-regional.js', 'metallurgy-source/app/page.tsx', 'metallurgy-source/app/client.js', 'assets/logo.svg']) {
    assert.equal(classify([file]).autoMerge, false, file + ' should require visual acceptance');
  }
});

test('protected infrastructure and learner-state changes remain manual', () => {
  for (const file of [
    '.github/workflows/deploy-cloudflare.yml',
    'supabase/migrations/20261215.sql',
    'shared/studies/contracts.ts',
    'codeforces-red/account-history.js',
    'tools/typing/storage-adapter.ts',
    'metallurgy-source/app/data/progress-schema.ts',
    'wrangler.toml',
  ]) {
    assert.equal(classify([file]).autoMerge, false, file + ' should require manual review');
  }
});

test('missing marker, draft, fork, or manual label disables auto-merge', () => {
  assert.equal(classify(['docs/USAGE.md'], { body: '' }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { draft: true }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { headRepoFullName: 'someone/fork' }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: ['manual-review'] }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: ['needs-visual-review'] }).autoMerge, false);
});

test('same-repository branches can be refreshed; generated branches use provenance checks first', () => {
  assert.equal(policy.shouldUpdateBranch({ files: ['src/math.mjs'], headRepoFullName: repo, repositoryFullName: repo }), true);
  assert.equal(policy.shouldUpdateBranch({ files: ['probability/.source-commit'], headRepoFullName: repo, repositoryFullName: repo }), false);
  assert.equal(policy.shouldUpdateBranch({ files: ['src/math.mjs'], headRepoFullName: 'user/fork', repositoryFullName: repo }), false);
});

test('only named test/build workflows count as validation evidence', () => {
  assert.equal(policy.isValidationWorkflowName('Content Processing Engine'), true);
  assert.equal(policy.isValidationWorkflowName('Metallurgy Regression Tests'), true);
  assert.equal(policy.isValidationWorkflowName('Build Probability'), true);
  assert.equal(policy.isValidationWorkflowName('Agent PR evidence gate'), true);
  assert.equal(policy.isValidationWorkflowName('Add issues and pull requests to Engineering Backlog'), false);
  assert.equal(policy.isValidationWorkflowName('Maths Trainer Regression Tests'), false);
});


test('unmapped non-documentation source paths are never auto-merged by a coincidental green workflow', () => {
  const result = classify(['src/unknown.mjs']);
  assert.equal(result.autoMerge, false);
  assert.match(result.reason, /No explicit exact-head validator/);
});
