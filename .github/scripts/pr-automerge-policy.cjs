'use strict';

const { validateDependabotUpdate } = require('./validate-dependabot-pr.cjs');

const VALIDATION_RULES = Object.freeze([
  // Exact files exercised by the consolidated Open-source tooling validator.
  // Keep these path-scoped: an unlisted future script must remain fail-closed until
  // its exact-head validation is added to the workflow and policy together.
  { paths: new Set([
    'tooling/math_verification/README.md',
    'tooling/math_verification/requirements.txt',
    'tooling/math_verification/fixtures/authoring-regression-cases.json',
    'tooling/math_verification/test_validate_manifest.py',
    'tooling/math_verification/test_validate_probability_bank.py',
    'tooling/math_verification/test_verify_answer.py',
    'tooling/math_verification/validate_manifest.py',
    'tooling/math_verification/validate_probability_bank.py',
    'tooling/math_verification/verify_answer.py',
  ]), workflow: 'Open-source tooling validation' },
  { paths: new Set([
    'tooling/integrations/check_upstream_drift.py',
    'tooling/integrations/publish_upstream_drift_issue.py',
    'tooling/integrations/registry.json',
    'tooling/integrations/test_health_report.py',
    'tooling/integrations/test_registry.py',
    'tooling/integrations/test_upstream_drift.py',
    'tooling/integrations/validate_registry.py',
    'tooling/integrations/write_health_report.py',
  ]), workflow: 'Open-source tooling validation' },
  // Quant Trading registration and its exact contract test are curriculum metadata, not learner UI.
  { paths: new Set(['quant-trading/registration.ts', 'quant-trading/curriculum-quality-profile.ts', 'quant-trading/quant-trading.test.mjs']), workflow: 'Content Processing Engine' },
  // Probability source evidence scripts and curriculum metadata require the Content Engine in addition to the module build.
  { paths: new Set([
    'probability-source/app/content/coverage.ts',
    'probability-source/app/studies/registration.ts',
    'probability-source/scripts/curriculum-evidence.mjs',
    'probability-source/scripts/test-curriculum-evidence.mjs',
    'probability-source/scripts/validate-curriculum.mjs',
  ]), workflow: 'Content Processing Engine' },
  // Shared reference-registration tests have two exact owners; other shared paths remain high risk/manual.
  { paths: new Set(['shared/studies/reference-registrations.test.mjs']), workflow: 'Test shared study engine' },
  { paths: new Set(['shared/studies/reference-registrations.test.mjs']), workflow: 'Content Processing Engine' },
  { paths: new Set(['studies-catalog.js']), workflow: 'Content Processing Engine' },
  { paths: new Set(['studies-catalog.js']), workflow: 'Development dashboard security and contract tests' },
  { paths: new Set(['docs/PROBABILITY_CURRICULUM_AUDIT_HANDOFF_2026-12-17.md']), workflow: 'Content Processing Engine' },
  // Logical Reasoning and Linear Algebra metadata also feed the generated curriculum catalogue.
  { paths: new Set([
    'logical-reasoning-source/app/content/coverage.ts',
    'logical-reasoning-source/app/studies/registration.ts',
    'logical-reasoning-source/app/studies/curriculum-quality-profile.ts',
    'logical-reasoning-source/scripts/validate-curriculum.mjs',
    'linear-algebra-source/app/content/coverage.ts',
    'linear-algebra-source/app/studies/registration.ts',
    'linear-algebra-source/scripts/validate-curriculum.mjs',
  ]), workflow: 'Content Processing Engine' },
  // Combinatorics metadata and its source-list contract are validated by the Content Engine.
  // index.html remains a UI path and therefore still requires manual/browser review.
  { paths: new Set([
    'combinatorics/index.html',
    'combinatorics/published-topics.mjs',
    'combinatorics/registration.ts',
    'scripts/test-learner-facing-curriculum-boundary.mjs',
  ]), workflow: 'Content Processing Engine' },
  // All known Studies registrations/profiles and source coverage files must also pass the dashboard contract.
  { paths: new Set([
    'combinatorics/registration.ts',
    'linear-algebra-source/app/content/coverage.ts',
    'linear-algebra-source/app/studies/registration.ts',
    'logical-reasoning-source/app/content/coverage.ts',
    'logical-reasoning-source/app/studies/curriculum-quality-profile.ts',
    'logical-reasoning-source/app/studies/registration.ts',
    'metallurgy-source/app/studies/curriculum-quality-profiles.ts',
    'metallurgy-source/app/studies/registration.ts',
    'probability-source/app/content/coverage.ts',
    'probability-source/app/studies/registration.ts',
    'quant-trading/curriculum-quality-profile.ts',
    'quant-trading/registration.ts',
    'statistics-source/app/studies/curriculum-quality-profile.ts',
    'statistics-source/app/studies/registration.ts',
  ]), workflow: 'Development dashboard security and contract tests' },
  { prefix: 'probability-source/', workflow: 'Build Probability' },
  { prefix: 'statistics-source/', workflow: 'Build Statistics' },
  { prefix: 'linear-algebra-source/', workflow: 'Build Linear Algebra' },
  { prefix: 'logical-reasoning-source/', workflow: 'Build Logical Reasoning' },
  { prefix: 'metallurgy-source/', workflow: 'Metallurgy Regression Tests' },
  { paths: new Set(['codeforces-red/icpc-regional.test.mjs']), workflow: 'Content Processing Engine' },
  { paths: new Set([
    'scripts/content-engine.mjs',
    'scripts/build-search-index.mjs',
    'scripts/test-search-index.mjs',
    'scripts/test-content-engine.mjs',
    'scripts/test-content-relationships.mjs',
    'scripts/validate-content-registrations.mjs',
  ]), workflow: 'Content Processing Engine' },
  { paths: new Set(['scripts/test-production-search.mjs']), workflow: 'Site-wide Search Validation' },
  { paths: new Set(['tooling/web-quality/audit-codeforces-practice.mjs']), workflow: 'Open-source tooling validation' },
  { paths: new Set(['tools/typing-next-source/e2e/math-trainer.spec.ts']), workflow: 'Maths Trainer Regression Tests' },
  // Test-only changes are eligible only when the existing workflow executes the
  // changed test on the exact PR head. Sensitive progress/reward/backup/sync
  // tests deliberately remain manual through the high-risk path guard below.
  {
    paths: new Set([
      'tools/math/tests/test-math-answer-validation.cjs',
      'tools/math/tests/test-math-coach-targets.cjs',
      'tools/math/tests/test-math-coach-tier-stats.cjs',
      'tools/math/tests/test-math-difficulty-bands.cjs',
      'tools/math/tests/test-math-drill-focus.cjs',
      'tools/math/tests/test-math-drill-tier-coverage.cjs',
      'tools/math/tests/test-math-engine.cjs',
      'tools/math/tests/test-math-estimation-contract.cjs',
      'tools/math/tests/test-math-independent-verification.cjs',
      'tools/math/tests/test-math-input-validation.cjs',
      'tools/math/tests/test-math-skill-tier-coverage.cjs',
      'tools/math/tests/test-math-skill-variety.cjs',
      'tools/math/tests/test-math-trick-chamber.cjs',
      'tools/math/tests/learning-intelligence.test.mjs',
    ]),
    workflow: 'Maths Trainer Regression Tests',
  },
  {
    paths: new Set([
      'tools/typing/tests/app-boot.test.mjs',
      'tools/typing/tests/blocks.test.mjs',
      'tools/typing/tests/epub-jsdom.test.mjs',
      'tools/typing/tests/epub-pure.test.mjs',
      'tools/typing/tests/nav.test.mjs',
      'tools/typing/tests/production-entry.test.mjs',
      'tools/typing/tests/sections.test.mjs',
      'tools/typing/tests/site-theme.test.mjs',
    ]),
    workflow: 'Bookkeys Regression Tests',
  },
  {
    paths: new Set([
      'tools/lectern/tests/test-detect.mjs',
      'tools/lectern/tests/test-lectern-rename.mjs',
      'tools/lectern/tests/test-viewer-math.mjs',
      'tools/lectern/tests/test-pdf-read.mjs',
    ]),
    workflow: 'Lectern Tests',
  },
  {
    paths: new Set([
      'competition/learning-intelligence.test.mjs',
      'competition/codeforces-api.test.mjs',
      'competition/practice-recommendations.test.mjs',
      'competition/today-plan-ui.test.mjs',
      'codeforces-red/cp-scroll-usability.test.mjs',
      'codeforces-red/featured-contests.test.mjs',
      'codeforces-red/catalogue-selection.test.mjs',
      'meta/test-meta.mjs',
      'scripts/test-learning-intelligence-ui-contract.mjs',
    ]),
    workflow: 'P6 Learning Player Contract Types',
  },
  { paths: new Set(['probability-source/app/lib/learning-intelligence.test.mjs']), workflow: 'P6 Learning Player Contract Types' },
  { paths: new Set(['metallurgy-source/scripts/test-mt203-learning-intelligence.mjs']), workflow: 'P6 Learning Player Contract Types' },
]);

const MANUAL_LABELS = new Set([
  'hold', 'do-not-merge', 'manual-review', 'needs-human-review',
  'blocked', 'requires-user-acceptance', 'needs-visual-review',
]);

const MANUAL_REVIEW_FILES = new Set([
  'site-search.js',
  'codeforces-red/cp-learning-centre.js',
  'codeforces-red/icpc-regional.js',
]);

const PROTECTED_DOCUMENTS = new Set([
  'AGENTS.md',
  'CHATGPT.md',
  'docs/ENGINEERING_OPERATING_SYSTEM.md',
  'docs/PRODUCT_EXPERIENCE_STANDARD.md',
  'docs/PROJECT_TRACKER.md',
  'docs/CONTENT_PLACEMENT.md',
  'docs/PR_AUTOMATION.md',
]);

// Only the five publisher-owned export branches; anything else stays manual.
const EXPORT_BRANCH = /^automation\/(probability|logical-reasoning|statistics|linear-algebra|metallurgy)-export$/;

function isGeneratedExport({ paths, headRef, author, title }) {
  const module = EXPORT_BRANCH.exec(headRef ?? '')?.[1];
  return Boolean(module)
    && author === 'guiltythreee'
    && title === `build(${module}): refresh published static export`
    && paths.length > 0
    && paths.every(path => path.startsWith(`${module}/`) && !path.split('/').includes('..'));
}

function normalizePath(value) {
  return String(value ?? '').replace(/\\/g, '/').replace(/^\.\//, '');
}

function hasAutoMergeOptIn(body) {
  return /<!--\s*limitless-automerge:\s*true\s*-->/i.test(String(body ?? ''));
}

function isHighRiskPath(value) {
  const path = normalizePath(value);
  const lower = path.toLowerCase();
  const basename = lower.split('/').at(-1) ?? lower;
  if (path.startsWith('.github/')) return true;
  if (path.startsWith('shared/') && path !== 'shared/studies/reference-registrations.test.mjs') return true;
  if (PROTECTED_DOCUMENTS.has(path) || MANUAL_REVIEW_FILES.has(path)) return true;
  if (/^(wrangler\.|worker\.js$|package\.json$|package-lock\.json$|npm-shrinkwrap\.json$|pnpm-lock\.yaml$|yarn\.lock$|bun\.lockb$)/i.test(basename)) return true;
  if (/\.(sql|prisma)$/i.test(path)) return true;
  if (/(^|\/)(supabase|migrations?|database|db|auth|authentication|security|sessions?|accounts?|billing|payments?|entitlements?|permissions?|secrets?)(\/|$)/i.test(path)) return true;
  if (/(auth|account|session|security|storage|progress|reward|backup|import|sync|schema|migration|billing|payment|entitlement|permission)/i.test(basename)) return true;
  return false;
}

function isTestPath(value) {
  const path = normalizePath(value);
  const basename = path.split('/').at(-1) ?? path;
  return /(^|\/)(?:tests?|__tests__)\/[^/]+\.(?:cjs|mjs|js|ts|tsx)$/i.test(path)
    || /^(?:test|spec)-[^/]+\.(?:cjs|mjs|js|ts|tsx)$/i.test(basename)
    || /\.(?:test|spec)\.(?:cjs|mjs|js|ts|tsx)$/i.test(basename)
    || path === 'tooling/web-quality/audit-codeforces-practice.mjs';
}

function isUiPath(value) {
  const path = normalizePath(value);
  if (path === 'studies-catalog.js' || path === 'combinatorics/published-topics.mjs') return false;
  const isPublicAssetPath = /(^|\/)(?:public|assets)\//i.test(path);
  if ((!isPublicAssetPath && /(^|\/)scripts\//i.test(path)) || isTestPath(path)) return false;
  return /\.(css|scss|sass|less|html?|js|mjs|tsx|jsx|svg|png|jpe?g|gif|webp|avif|woff2?|ttf|otf)$/i.test(path);
}

function isDocumentationOnly(files) {
  return files.length > 0 && files.every(value => {
    const path = normalizePath(value);
    if (PROTECTED_DOCUMENTS.has(path)) return false;
    return path.startsWith('docs/') || (!path.includes('/') && /\.(md|mdx|txt)$/i.test(path));
  });
}

function requiredValidationWorkflows(files) {
  const paths = (files ?? []).map(normalizePath);
  const required = new Set();
  for (const path of paths) {
    const matchingRules = VALIDATION_RULES.filter(candidate =>
      (candidate.prefix && path.startsWith(candidate.prefix)) ||
      (candidate.paths && candidate.paths.has(path))
    );
    if (!matchingRules.length) return null;
    for (const rule of matchingRules) required.add(rule.workflow);
  }
  return paths.length ? Array.from(required).sort() : null;
}

function classifyPullRequest({
  files,
  body,
  labels = [],
  draft = false,
  headRepoFullName,
  repositoryFullName,
  author,
  title,
  headRef,
}) {
  const paths = (files ?? []).map(normalizePath);
  const labelNames = new Set(labels.map(label => String(typeof label === 'string' ? label : label?.name ?? '').toLowerCase()));
  if (draft) return { autoMerge: false, kind: null, reason: 'Draft pull requests are never auto-merged.' };
  if (headRepoFullName && repositoryFullName && headRepoFullName !== repositoryFullName) {
    return { autoMerge: false, kind: null, reason: 'Fork pull requests are never auto-merged.' };
  }
  if ([...MANUAL_LABELS].some(label => labelNames.has(label))) {
    return { autoMerge: false, kind: null, reason: 'A manual-review or hold label is present.' };
  }
  if (isGeneratedExport({ paths, headRef, author, title })) {
    return {
      autoMerge: true,
      kind: 'export',
      reason: 'Publisher-generated static export confined to its own folder; Agent PR evidence and all other exact-head checks must pass.',
      requiredValidationWorkflows: [],
    };
  }
  // Dependabot uses its existing narrow file-scope validator plus exact-head
  // tooling/security checks. It does not inherit the owner-source path allowlist.
  if (author === 'dependabot[bot]') {
    const dependency = validateDependabotUpdate({ title, files: paths });
    if (!dependency.valid) {
      return { autoMerge: false, kind: null, reason: 'Dependabot scope rejected: ' + dependency.reason };
    }
    const required = new Set(['Open-source tooling validation']);
    for (const path of paths) {
      for (const rule of VALIDATION_RULES) {
        if (rule.prefix && path.startsWith(rule.prefix)) required.add(rule.workflow);
      }
    }
    return {
      autoMerge: true,
      kind: 'dependency',
      reason: 'Dependency-only change passed the scoped Dependabot file validator; Open-source tooling validation, OSV differential scan, Agent PR evidence and all other exact-head checks must pass.',
      requiredValidationWorkflows: Array.from(required).sort(),
    };
  }

  // Low-risk, fully mapped owner changes are eligible by default. Manual labels,
  // drafts, forks, protected paths and missing validators remain fail-closed.
  if (!paths.length) return { autoMerge: false, kind: null, reason: 'Changed-file evidence is unavailable.' };
  if (paths.some(isHighRiskPath)) {
    return { autoMerge: false, kind: null, reason: 'Infrastructure, shared contracts, security, persistence, learner-state, or protected documents require manual review.' };
  }
  if (paths.some(isUiPath)) {
    return { autoMerge: false, kind: null, reason: 'No verified exact-head browser regression validator is mapped for UI/visual changes; add the owning browser acceptance check before enabling automatic merge.' };
  }
  if (isDocumentationOnly(paths)) {
    return {
      autoMerge: true,
      kind: 'documentation',
      reason: 'Documentation-only change; all exact-head checks and Agent PR evidence must pass.',
      requiredValidationWorkflows: [],
    };
  }
  const required = requiredValidationWorkflows(paths);
  if (!required) {
    return { autoMerge: false, kind: null, reason: 'No explicit exact-head validator is mapped to every changed source path; manual review is required.' };
  }
  return {
    autoMerge: true,
    kind: 'routine',
    reason: 'All changed source paths have an explicit exact-head validator; every mapped workflow and Agent PR evidence must pass.',
    requiredValidationWorkflows: required,
  };
}

function classifyFromStdin() {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    try {
      const result = classifyPullRequest(JSON.parse(input));
      process.stdout.write(JSON.stringify(result));
    } catch (error) {
      process.stderr.write(`Invalid PR policy input: ${error.message}\n`);
      process.exitCode = 2;
    }
  });
}

if (require.main === module) classifyFromStdin();

module.exports = {
  classifyPullRequest,
  hasAutoMergeOptIn,
  isDocumentationOnly,
  isHighRiskPath,
  isUiPath,
  requiredValidationWorkflows,
};
