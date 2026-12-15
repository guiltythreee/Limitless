'use strict';

const VALIDATION_RULES = Object.freeze([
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

function normalizePath(value) {
  return String(value ?? '').replace(/\\/g, '/').replace(/^\.\//, '');
}

function hasAutoMergeOptIn(body) {
  return /<!--\\s*limitless-automerge:\\s*true\\s*-->/i.test(String(body ?? ''));
}

function isHighRiskPath(value) {
  const path = normalizePath(value);
  const lower = path.toLowerCase();
  const basename = lower.split('/').at(-1) ?? lower;
  if (path.startsWith('.github/') || path.startsWith('shared/')) return true;
  if (PROTECTED_DOCUMENTS.has(path) || MANUAL_REVIEW_FILES.has(path)) return true;
  if (/^(wrangler\\.|worker\\.js$|package\\.json$|package-lock\\.json$|npm-shrinkwrap\\.json$|pnpm-lock\\.yaml$|yarn\\.lock$|bun\\.lockb$)/i.test(basename)) return true;
  if (/\\.(sql|prisma)$/i.test(path)) return true;
  if (/(^|\\/)(supabase|migrations?|database|db|auth|authentication|security|sessions?|accounts?|billing|payments?|entitlements?|permissions?|secrets?)(\\/|$)/i.test(path)) return true;
  if (/(auth|account|session|security|storage|progress|reward|backup|import|sync|schema|migration|billing|payment|entitlement|permission)/i.test(basename)) return true;
  return false;
}

function isUiPath(value) {
  const path = normalizePath(value);
  if (path.startsWith('scripts/') || /\\.test\\.(c?js|mjs|ts)$/i.test(path)) return false;
  return /\\.(css|scss|sass|less|html?|js|mjs|ts|tsx|jsx|svg|png|jpe?g|gif|webp|avif|woff2?|ttf|otf)$/i.test(path);
}

function isDocumentationOnly(files) {
  return files.length > 0 && files.every(value => {
    const path = normalizePath(value);
    if (PROTECTED_DOCUMENTS.has(path)) return false;
    return path.startsWith('docs/') || (!path.includes('/') && /\\.(md|mdx|txt)$/i.test(path));
  });
}

function requiredValidationWorkflows(files) {
  const paths = (files ?? []).map(normalizePath);
  const required = new Set();
  for (const path of paths) {
    const rule = VALIDATION_RULES.find(candidate =>
      (candidate.prefix && path.startsWith(candidate.prefix)) ||
      (candidate.paths && candidate.paths.has(path))
    );
    if (!rule) return null;
    required.add(rule.workflow);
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
  if (!hasAutoMergeOptIn(body)) {
    return { autoMerge: false, kind: null, reason: 'The PR has no explicit automatic-merge opt-in marker.' };
  }
  if (!paths.length) return { autoMerge: false, kind: null, reason: 'Changed-file evidence is unavailable.' };
  if (paths.some(isHighRiskPath)) {
    return { autoMerge: false, kind: null, reason: 'Infrastructure, shared contracts, security, persistence, learner-state, or protected documents require manual review.' };
  }
  if (paths.some(isUiPath)) {
    return { autoMerge: false, kind: null, reason: 'UI and visual changes require direct desktop/mobile acceptance.' };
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
      process.stderr.write(`Invalid PR policy input: ${error.message}\\n`);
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
