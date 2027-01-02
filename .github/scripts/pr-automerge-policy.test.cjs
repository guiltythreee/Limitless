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

test('documentation-only PRs auto-merge by default except protected operating documents', () => {
  assert.equal(classify(['docs/USAGE.md', 'README.md']).autoMerge, true);
  assert.equal(classify(['docs/USAGE.md'], { body: '' }).autoMerge, true);
  assert.equal(classify(['docs/PROJECT_TRACKER.md']).autoMerge, false);
  assert.equal(classify(['docs/PR_AUTOMATION.md']).autoMerge, false);
});

test('mapped curriculum data changes require their owner validator', () => {
  const result = classify(['probability-source/content/conditional-probability.md']);
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'routine');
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

test('UI and visual changes remain validation-missing until an exact-head browser regression validator is mapped', () => {
  for (const file of [
    'index.html', 'site-search.css', 'site-search.js', 'assets/logo.svg',
    'probability/index.html', 'metallurgy-source/app/page.tsx',
    'probability-source/app/components/card.tsx',
    'codeforces-red/cp-learning-centre.js',
  ]) {
    const result = classify([file]);
    assert.equal(result.autoMerge, false, file);
    if (file === 'metallurgy-source/app/page.tsx' || file === 'probability-source/app/components/card.tsx') {
      assert.match(result.reason, /browser regression validator/);
    }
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

test('low-risk changes are eligible without an opt-in marker; drafts, forks and manual labels remain blocked', () => {
  assert.equal(classify(['docs/USAGE.md'], { draft: true }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { headRepoFullName: 'someone/fork' }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: ['manual-review'] }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { labels: [{ name: 'needs-visual-review' }] }).autoMerge, false);
  assert.equal(classify(['docs/USAGE.md'], { body: '' }).autoMerge, true);
  assert.equal(classify(['tools/math/tests/test-math-engine.cjs'], { body: '' }).autoMerge, true);
});

test('mixed documentation and source work fails closed unless every source path is mapped', () => {
  assert.equal(classify(['docs/USAGE.md', 'probability-source/content/a.md']).autoMerge, false);
  assert.equal(classify(['probability-source/content/a.md', 'src/unknown.mjs']).autoMerge, false);
});


test('Maths Trainer test-only changes require its full regression suite', () => {
  const result = classify(['tools/math/tests/test-math-answer-validation.cjs']);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Maths Trainer Regression Tests']);
  assert.equal(classify(['tools/math/tests/test-math-core-progression.cjs']).autoMerge, false);
  assert.equal(classify(['tools/math/math-ui.js']).autoMerge, false);
});

test('Bookkeys test-only changes require the complete Bookkeys suite', () => {
  const result = classify(['tools/typing/tests/epub-pure.test.mjs']);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Bookkeys Regression Tests']);
  assert.equal(classify(['tools/typing/tests/bookkeys-rewards.test.mjs']).autoMerge, false);
  assert.equal(classify(['tools/typing/tests/helpers.mjs']).autoMerge, false);
});

test('Lectern test-only changes require the existing Lectern regression workflow', () => {
  const result = classify(['tools/lectern/tests/test-detect.mjs']);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Lectern Tests']);
  assert.equal(classify(['tools/lectern/tests/test-backup.mjs']).autoMerge, false);
  assert.equal(classify(['tools/lectern/tests/test-live-chapter-metadata.mjs']).autoMerge, false);
});

test('low-risk learning-player tests require the P6 validator', () => {
  const result = classify(['codeforces-red/featured-contests.test.mjs']);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['P6 Learning Player Contract Types']);
  assert.equal(classify(['competition/codeforces-sync.test.mjs']).autoMerge, false);
  assert.equal(classify(['competition/competition-backup.test.mjs']).autoMerge, false);
});

test('overlapping discipline and P6 test paths require every owning validator', () => {
  const probability = classify(['probability-source/app/lib/learning-intelligence.test.mjs']);
  assert.equal(probability.autoMerge, true);
  assert.deepEqual(probability.requiredValidationWorkflows, ['Build Probability', 'P6 Learning Player Contract Types']);

  const metallurgy = classify(['metallurgy-source/scripts/test-mt203-learning-intelligence.mjs']);
  assert.equal(metallurgy.autoMerge, true);
  assert.deepEqual(metallurgy.requiredValidationWorkflows, ['Metallurgy Regression Tests', 'P6 Learning Player Contract Types']);
});

test('test-shaped but unmapped files and application files remain manual', () => {
  assert.equal(classify(['tools/lectern/tests/test-live-chapter-metadata.mjs']).autoMerge, false);
  assert.equal(classify(['tools/typing/tests/helpers.mjs']).autoMerge, false);
  assert.equal(classify(['tools/math/tests/test-math-new-unmapped.cjs']).autoMerge, false);
  assert.equal(classify(['codeforces-red/featured-contests.js']).autoMerge, false);
});

test('Dependabot dependency-only PRs require tooling and owning module validators', () => {
  const result = policy.classifyPullRequest({
    files: ['probability-source/package.json', 'probability-source/package-lock.json'],
    title: 'chore(deps): bump react',
    author: 'dependabot[bot]',
    body: '',
    labels: [],
    draft: false,
    headRepoFullName: repository,
    repositoryFullName: repository,
  });
  assert.equal(result.autoMerge, true);
  assert.equal(result.kind, 'dependency');
  assert.deepEqual(result.requiredValidationWorkflows, ['Build Probability', 'Open-source tooling validation']);

  const rejected = policy.classifyPullRequest({
    files: ['probability-source/package.json', 'probability-source/app/page.tsx'],
    title: 'chore(deps): bump react',
    author: 'dependabot[bot]',
    body: '',
    labels: [],
    draft: false,
    headRepoFullName: repository,
    repositoryFullName: repository,
  });
  assert.equal(rejected.autoMerge, false);
  assert.match(rejected.reason, /non-dependency files changed/);
});

test('Dependabot GitHub Actions pin updates require the workflow security validator', () => {
  const result = policy.classifyPullRequest({
    files: ['.github/workflows/deploy-cloudflare.yml'],
    title: 'chore(deps): bump actions/checkout',
    author: 'dependabot[bot]',
    body: '',
    labels: [],
    draft: false,
    headRepoFullName: repository,
    repositoryFullName: repository,
  });
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Open-source tooling validation']);
});


test('Dependabot updates with an invalid title remain blocked even when files look like dependencies', () => {
  const result = policy.classifyPullRequest({
    files: ['probability-source/package.json'],
    title: 'update package',
    author: 'dependabot[bot]',
    body: '',
    labels: [],
    draft: false,
    headRepoFullName: repository,
    repositoryFullName: repository,
  });
  assert.equal(result.autoMerge, false);
  assert.match(result.reason, /title must use the chore\(deps\): prefix/);
});

const { readFileSync } = require('node:fs');
const controllerWorkflow = readFileSync('.github/workflows/verified-pr-auto-merge.yml', 'utf8');

test('queue summary emits one Markdown table row per line', () => {
  assert.ok(controllerWorkflow.includes(' | %s |\\n"'), 'each queue row must end with a real newline escape');
  assert.equal(controllerWorkflow.includes(' | %s |\\\\n"'), false, 'do not emit a literal backslash-n into the job summary');
});

test('typed curriculum metadata uses its module validator rather than the browser UI gate', () => {
  const result = classify([
    'probability-source/app/content/coverage.ts',
    'probability-source/app/studies/registration.ts',
  ]);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, [
    'Build Probability',
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);
  const evidenceScript = classify(['probability-source/scripts/curriculum-evidence.mjs']);
  assert.equal(evidenceScript.autoMerge, true);
  assert.deepEqual(evidenceScript.requiredValidationWorkflows, ['Build Probability', 'Content Processing Engine']);
  assert.equal(policy.isUiPath('probability-source/scripts/curriculum-evidence.mjs'), false);
  assert.equal(policy.isUiPath('studies-catalog.js'), false);
  assert.equal(policy.isUiPath('public/scripts/app.js'), true);
  assert.equal(classify(['probability-source/app/client.js']).autoMerge, false);
  assert.equal(classify(['tools/math/game.js']).autoMerge, false);
  assert.equal(classify(['probability-source/app/components/card.tsx']).autoMerge, false);
  assert.equal(classify(['src/unmapped-model.ts']).autoMerge, false);
});

test('Maths Trainer Playwright reload diagnostics use the existing browser regression workflow', () => {
  const result = classify(['tools/typing-next-source/e2e/math-trainer.spec.ts']);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Maths Trainer Regression Tests']);
});

test('pull-request policy tests and trusted-main queue runs use separate concurrency groups', () => {
  assert.match(controllerWorkflow, /group: verified-pr-auto-merge-\$\{\{ github\.event\.pull_request\.number \|\| 'main' \}\}/);
});

test('trusted-main controller retries transient GitHub mergeability nulls', () => {
  assert.ok(controllerWorkflow.includes('fetch_pr_with_mergeability()'));
  assert.ok(controllerWorkflow.includes('for attempt in 1 2 3; do'));
  assert.ok(controllerWorkflow.includes('pr="$(fetch_pr_with_mergeability "$number")"'));
});
const dispatcherWorkflow = readFileSync('.github/workflows/dispatch-verified-pr-auto-merge.yml', 'utf8');

test('trusted-main controller cannot recursively dispatch from its own check_suite', () => {
  assert.equal(controllerWorkflow.includes('check_suite:'), false);
  assert.ok(controllerWorkflow.includes('  schedule:'));
  assert.ok(controllerWorkflow.includes('  workflow_dispatch:'));
  assert.ok(dispatcherWorkflow.includes('  workflow_run:'));
  assert.ok(dispatcherWorkflow.includes("github.event.workflow_run.event == 'pull_request'"));
});


test('trusted-main auto-merge uses deterministic exact-head checks without a model-review dependency', () => {
  assert.match(controllerWorkflow, /Agent PR evidence/);
  assert.match(controllerWorkflow, /requiredValidationWorkflows/);
  assert.match(controllerWorkflow, /select\(\.name != "Independent semantic review"\)/, 'the retired model check must not strand the migration PR');
  assert.equal(controllerWorkflow.includes("copilot-requests"), false);
  assert.equal(controllerWorkflow.includes("npm install --global @github/copilot"), false);
});

test('math-verification authoring code and integration-registry changes require the exact-head tooling validator', () => {
  const math = classify([
    'tooling/math_verification/verify_answer.py',
    'tooling/math_verification/test_verify_answer.py',
    'tooling/math_verification/README.md',
  ]);
  assert.equal(math.autoMerge, true);
  assert.deepEqual(math.requiredValidationWorkflows, ['Open-source tooling validation']);

  const registry = classify(['tooling/integrations/registry.json']);
  assert.equal(registry.autoMerge, true);
  assert.deepEqual(registry.requiredValidationWorkflows, ['Open-source tooling validation']);

  const combined = classify([
    'tooling/math_verification/verify_answer.py',
    'tooling/integrations/registry.json',
  ]);
  assert.equal(combined.autoMerge, true);
  assert.deepEqual(combined.requiredValidationWorkflows, ['Open-source tooling validation']);
});

test('Quant Trading registration and its exact test require Content Processing Engine', () => {
  const registration = classify(['quant-trading/registration.ts']);
  assert.equal(registration.autoMerge, true);
  assert.deepEqual(registration.requiredValidationWorkflows, [
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);

  const profile = classify(['quant-trading/curriculum-quality-profile.ts']);
  assert.equal(profile.autoMerge, true);
  assert.deepEqual(profile.requiredValidationWorkflows, [
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);

  const testFile = classify(['quant-trading/quant-trading.test.mjs']);
  assert.equal(testFile.autoMerge, true);
  assert.deepEqual(testFile.requiredValidationWorkflows, ['Content Processing Engine']);

  const combined = classify([
    'quant-trading/registration.ts',
    'quant-trading/quant-trading.test.mjs',
  ]);
  assert.equal(combined.autoMerge, true);
  assert.deepEqual(combined.requiredValidationWorkflows, [
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);

  assert.equal(classify(['quant-trading/index.html']).autoMerge, false);
  assert.equal(classify(['quant-trading/styles.css']).autoMerge, false);
  assert.equal(classify(['quant-trading/new-unmapped-module.mjs']).autoMerge, false);
});

test('Probability curriculum metadata and generated Studies catalogue require every exact validator', () => {
  const result = classify([
    'docs/PROBABILITY_CURRICULUM_AUDIT_HANDOFF_2026-12-17.md',
    'probability-source/app/content/coverage.ts',
    'probability-source/app/studies/registration.ts',
    'probability-source/scripts/curriculum-evidence.mjs',
    'probability-source/scripts/test-curriculum-evidence.mjs',
    'probability-source/scripts/validate-curriculum.mjs',
    'shared/studies/reference-registrations.test.mjs',
    'studies-catalog.js',
  ]);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, [
    'Build Probability',
    'Content Processing Engine',
    'Development dashboard security and contract tests',
    'Test shared study engine',
  ]);

  assert.equal(classify(['shared/studies/contracts.ts']).autoMerge, false);
  assert.equal(classify(['shared/studies/progress.test.mjs']).autoMerge, false);
  assert.equal(classify(['studies-catalog-copy.js']).autoMerge, false);
  assert.equal(classify(['probability-source/app/components/card.tsx']).autoMerge, false);
  assert.equal(classify(['docs/PROJECT_TRACKER.md']).autoMerge, false);
});

test('Logical Reasoning and Linear Algebra curriculum metadata require source and Content Engine validators', () => {
  const result = classify([
    'logical-reasoning-source/app/content/coverage.ts',
    'logical-reasoning-source/app/studies/registration.ts',
    'logical-reasoning-source/app/studies/curriculum-quality-profile.ts',
    'logical-reasoning-source/scripts/validate-curriculum.mjs',
    'linear-algebra-source/app/content/coverage.ts',
    'linear-algebra-source/app/studies/registration.ts',
    'linear-algebra-source/scripts/validate-curriculum.mjs',
    'studies-catalog.js',
  ]);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, [
    'Build Linear Algebra',
    'Build Logical Reasoning',
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);

  assert.equal(classify(['logical-reasoning-source/scripts/validate-curriculum.mjs']).autoMerge, true);
  assert.equal(classify(['linear-algebra-source/scripts/validate-curriculum.mjs']).autoMerge, true);
  assert.equal(classify(['logical-reasoning-source/app/components/lesson-card.tsx']).autoMerge, false);
  assert.equal(classify(['linear-algebra-source/app/components/lesson-card.tsx']).autoMerge, false);
  assert.equal(classify(['linear-algebra-unregistered-source/new-adapter.ts']).autoMerge, false);
});

test('Combinatorics metadata is validated while its learner-facing page remains manual', () => {
  const result = classify([
    'combinatorics/published-topics.mjs',
    'combinatorics/registration.ts',
    'scripts/test-learner-facing-curriculum-boundary.mjs',
    'studies-catalog.js',
  ]);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, [
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);

  assert.equal(classify(['combinatorics/published-topics.mjs']).autoMerge, true);
  assert.equal(classify(['combinatorics/index.html']).autoMerge, false,
    'the learner-facing Combinatorics page must retain the browser/manual review gate');
  assert.equal(classify(['combinatorics/styles.css']).autoMerge, false);
  assert.equal(classify(['combinatorics/another-page.html']).autoMerge, false);
  assert.equal(classify(['combinatorics/unmapped-module.mjs']).autoMerge, false);
  assert.equal(policy.isUiPath('combinatorics/published-topics.mjs'), false);
  assert.equal(policy.isUiPath('combinatorics/index.html'), true);
});

test('Codeforces browser audit is test infrastructure validated by Open-source tooling', () => {
  const path = 'tooling/web-quality/audit-codeforces-practice.mjs';
  const result = classify([path]);
  assert.equal(result.autoMerge, true);
  assert.deepEqual(result.requiredValidationWorkflows, ['Open-source tooling validation']);
  assert.equal(policy.isUiPath(path), false);
});

test('tooling validator mappings are exact and future files remain fail-closed', () => {
  const publisher = classify(['tooling/integrations/publish_upstream_drift_issue.py']);
  assert.equal(publisher.autoMerge, true);
  assert.deepEqual(publisher.requiredValidationWorkflows, ['Open-source tooling validation']);

  for (const path of [
    'tooling/new-unregistered-module/adapter.py',
    'tooling/integrations/new-unvalidated-action.py',
    'tooling/math_verification/new-verifier.py',
  ]) {
    const result = classify([path]);
    assert.equal(result.autoMerge, false, path);
    assert.match(result.reason, /No explicit exact-head validator/);
  }
});

test('Statistics and Metallurgy registration metadata also require the dashboard validator', () => {
  const statistics = classify([
    'statistics-source/app/studies/registration.ts',
    'statistics-source/app/studies/curriculum-quality-profile.ts',
  ]);
  assert.equal(statistics.autoMerge, true);
  assert.deepEqual(statistics.requiredValidationWorkflows, [
    'Build Statistics',
    'Development dashboard security and contract tests',
  ]);

  const metallurgy = classify([
    'metallurgy-source/app/studies/registration.ts',
    'metallurgy-source/app/studies/curriculum-quality-profiles.ts',
  ]);
  assert.equal(metallurgy.autoMerge, true);
  assert.deepEqual(metallurgy.requiredValidationWorkflows, [
    'Development dashboard security and contract tests',
    'Metallurgy Regression Tests',
  ]);
});

test('generated Studies catalogue data is not mistaken for a learner-facing JavaScript UI', () => {
  assert.equal(policy.isUiPath('studies-catalog.js'), false);
  assert.equal(classify(['studies-catalog.js']).autoMerge, true);
  assert.deepEqual(classify(['studies-catalog.js']).requiredValidationWorkflows, [
    'Content Processing Engine',
    'Development dashboard security and contract tests',
  ]);
});

const contentEngineWorkflow = readFileSync('.github/workflows/test-content-engine.yml', 'utf8');
const dashboardWorkflow = readFileSync('.github/workflows/test-dev-dashboard.yml', 'utf8');

test('mapped curriculum source scripts trigger Content Engine and dashboard validators', () => {
  for (const path of [
    'docs/PROBABILITY_CURRICULUM_AUDIT_HANDOFF_2026-12-17.md',
    'probability-source/scripts/curriculum-evidence.mjs',
    'probability-source/scripts/test-curriculum-evidence.mjs',
    'probability-source/scripts/validate-curriculum.mjs',
    'logical-reasoning-source/scripts/validate-curriculum.mjs',
    'linear-algebra-source/scripts/validate-curriculum.mjs',
    'scripts/test-learner-facing-curriculum-boundary.mjs',
  ]) {
    assert.ok(contentEngineWorkflow.includes(`"${path}"`), path + ' must trigger Content Processing Engine');
  }
  assert.equal(dashboardWorkflow.split('"**/app/content/coverage.ts"').length - 1, 2,
    'both pull_request and push events must validate coverage changes');
  assert.equal(dashboardWorkflow.split('"studies-catalog.js"').length - 1, 2,
    'both pull_request and push events must validate generated catalogue changes');
  assert.ok(dispatcherWorkflow.includes('- Development dashboard security and contract tests'));
});


test('generated exports merge only from their own branch and folder', () => {
  const base = {
    files: ['statistics/index.html', 'statistics/_next/static/x/progress.js'],
    headRef: 'automation/statistics-export',
    author: 'guiltythreee',
    title: 'build(statistics): refresh published static export',
  };
  assert.equal(policy.classifyPullRequest(base).kind, 'export');
  for (const change of [
    { files: [...base.files, 'shared/a.js'] },
    { files: ['probability/index.html'] },
    { headRef: 'feature/statistics-export' },
    { author: 'someone-else' },
    { title: 'fix: hand edit' },
    { draft: true },
    { labels: ['hold'] },
  ]) {
    assert.equal(policy.classifyPullRequest({ ...base, ...change }).autoMerge, false, JSON.stringify(change));
  }
});

test('protected automation policy and workflow changes always require human review', () => {
  for (const file of [
    '.github/scripts/pr-automerge-policy.cjs',
    '.github/scripts/pr-automerge-policy.test.cjs',
    '.github/workflows/dispatch-verified-pr-auto-merge.yml',
    '.github/workflows/test-content-engine.yml',
    '.github/workflows/test-dev-dashboard.yml',
  ]) {
    const result = classify([file]);
    assert.equal(result.autoMerge, false, file);
    assert.match(result.reason, /Infrastructure|protected|manual/i);
  }
});

test('current-main degree-planner UI changes remain manual after validator mapping expansion', () => {
  const result = classify(['metallurgy-source/app/degree-planner/page.tsx']);
  assert.equal(result.autoMerge, false);
  assert.match(result.reason, /manual review|no verified exact-head browser regression validator/i);
});
