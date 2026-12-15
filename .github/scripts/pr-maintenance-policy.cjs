'use strict';

const EXPORT_CONFIGS = Object.freeze({
  probability: {
    key: 'probability', directory: 'probability', marker: 'probability/.source-commit',
    workflowName: 'Build Probability',
    inputs: ['probability-source/', 'supabase/', 'shared/', 'meta/', 'tools.js', '.github/workflows/build-probability.yml'],
  },
  statistics: {
    key: 'statistics', directory: 'statistics', marker: 'statistics/.source-commit',
    workflowName: 'Build Statistics',
    inputs: ['statistics-source/', 'shared/', '.github/workflows/build-statistics.yml'],
  },
  'linear-algebra': {
    key: 'linear-algebra', directory: 'linear-algebra', marker: 'linear-algebra/.source-commit',
    workflowName: 'Build Linear Algebra',
    inputs: ['linear-algebra-source/', 'shared/', '.github/workflows/build-linear-algebra.yml'],
  },
  'logical-reasoning': {
    key: 'logical-reasoning', directory: 'logical-reasoning', marker: 'logical-reasoning/.source-commit',
    workflowName: 'Build Logical Reasoning',
    inputs: ['logical-reasoning-source/', 'supabase/', 'shared/', 'meta/', 'tools.js', '.github/workflows/build-logical-reasoning.yml'],
  },
  metallurgy: {
    key: 'metallurgy', directory: 'metallurgy', marker: 'metallurgy/.source-commit',
    workflowName: 'Metallurgy Regression Tests',
    inputs: ['metallurgy-source/', 'shared/', '.github/workflows/test-metallurgy.yml'],
  },
});

const MANUAL_LABELS = new Set([
  'hold', 'do-not-merge', 'manual-review', 'needs-human-review', 'blocked',
  'requires-user-acceptance', 'needs-visual-review',
]);

const MANUAL_REVIEW_FILES = new Set([
  'site-search.js',
  'codeforces-red/cp-learning-centre.js',
  'codeforces-red/icpc-regional.js',
]);

const PROTECTED_DOCUMENTS = new Set([
  'AGENTS.md', 'CHATGPT.md',
  'docs/ENGINEERING_OPERATING_SYSTEM.md',
  'docs/PRODUCT_EXPERIENCE_STANDARD.md',
  'docs/PROJECT_TRACKER.md',
  'docs/CONTENT_PLACEMENT.md',
]);

const VALIDATION_WORKFLOW_FILES = Object.freeze({
  'Agent PR evidence gate': 'agent-pr-evidence.yml',
  'Content Processing Engine': 'test-content-engine.yml',
  'Site-wide Search Validation': 'test-site-search.yml',
  'Build Probability': 'build-probability.yml',
  'Build Statistics': 'build-statistics.yml',
  'Build Linear Algebra': 'build-linear-algebra.yml',
  'Build Logical Reasoning': 'build-logical-reasoning.yml',
  'Metallurgy Regression Tests': 'test-metallurgy.yml',
});

const VALIDATION_RULES = Object.freeze([
  { prefix: 'probability-source/', workflow: 'Build Probability' },
  { prefix: 'statistics-source/', workflow: 'Build Statistics' },
  { prefix: 'linear-algebra-source/', workflow: 'Build Linear Algebra' },
  { prefix: 'logical-reasoning-source/', workflow: 'Build Logical Reasoning' },
  { prefix: 'metallurgy-source/', workflow: 'Metallurgy Regression Tests' },
  { paths: new Set(['codeforces-red/icpc-regional.test.mjs']), workflow: 'Content Processing Engine' },
  { paths: new Set(['scripts/content-engine.mjs', 'scripts/build-search-index.mjs', 'scripts/test-search-index.mjs', 'scripts/test-content-engine.mjs', 'scripts/test-content-relationships.mjs', 'scripts/validate-content-registrations.mjs']), workflow: 'Content Processing Engine' },
  { paths: new Set(['scripts/test-production-search.mjs']), workflow: 'Site-wide Search Validation' },
]);

const VALIDATION_WORKFLOWS = new Set(Object.keys(VALIDATION_WORKFLOW_FILES));

function normalizePath(value) {
  return String(value ?? '').replace(/\\/g, '/').replace(/^\.\//, '');
}

function findGeneratedExport(files) {
  const paths = (files ?? []).map(normalizePath);
  if (!paths.length) return null;
  for (const [key, config] of Object.entries(EXPORT_CONFIGS)) {
    const prefix = config.directory + '/';
    if (paths.every(path => path.startsWith(prefix)) && paths.includes(config.marker)) {
      return { ...config, key };
    }
  }
  return null;
}

function isHighRiskPath(value) {
  const path = normalizePath(value);
  const lower = path.toLowerCase();
  const basename = lower.split('/').at(-1) ?? lower;
  if (path.startsWith('.github/') || path.startsWith('shared/')) return true;
  if (PROTECTED_DOCUMENTS.has(path) || MANUAL_REVIEW_FILES.has(path)) return true;
  if (/^(wrangler\.|worker\.js$|package\.json$|package-lock\.json$|npm-shrinkwrap\.json$|pnpm-lock\.yaml$|yarn\.lock$|bun\.lockb$)/i.test(basename)) return true;
  if (/\.(sql|prisma)$/i.test(path)) return true;
  if (/(^|\/)(supabase|migrations?|database|db|auth|authentication|security|sessions?|accounts?|billing|payments?|entitlements?|permissions?|secrets?)(\/|$)/i.test(path)) return true;
  if (/(auth|account|session|security|storage|progress|reward|backup|import|sync|schema|migration|billing|payment|entitlement|permission)/i.test(basename)) return true;
  return false;
}

function isUiPath(value) {
  const path = normalizePath(value);
  if (path.startsWith('scripts/') || /\.test\.(js|mjs|ts)$/i.test(path)) return false;
  return /\.(css|scss|sass|less|html?|js|mjs|ts|tsx|jsx|svg|png|jpe?g|gif|webp|avif|woff2?|ttf|otf)$/i.test(path);
}

function isDocumentationOnly(files) {
  return files.length > 0 && files.every(value => {
    const path = normalizePath(value);
    if (PROTECTED_DOCUMENTS.has(path)) return false;
    return path.startsWith('docs/') || (!path.includes('/') && /\.(md|mdx|txt)$/i.test(path));
  });
}

function hasAutoMergeOptIn(body) {
  return /<!--\s*limitless-automerge:\s*true\s*-->/i.test(String(body ?? ''));
}

function classifyPullRequest({ files, body, labels = [], draft = false, headRepoFullName, repositoryFullName }) {
  const paths = (files ?? []).map(normalizePath);
  const labelNames = new Set(labels.map(label => String(typeof label === 'string' ? label : label?.name ?? '').toLowerCase()));
  if (draft) return { autoMerge: false, kind: null, reason: 'Draft pull requests are never auto-merged.' };
  if (headRepoFullName && repositoryFullName && headRepoFullName !== repositoryFullName) {
    return { autoMerge: false, kind: null, reason: 'Fork pull requests are not modified or auto-merged.' };
  }
  if ([...MANUAL_LABELS].some(label => labelNames.has(label))) {
    return { autoMerge: false, kind: null, reason: 'A manual-review or hold label is present.' };
  }
  if (!hasAutoMergeOptIn(body)) {
    return { autoMerge: false, kind: null, reason: 'The pull request has no automatic-merge opt-in marker.' };
  }
  if (!paths.length) return { autoMerge: false, kind: null, reason: 'Changed-file evidence is unavailable.' };

  const generatedExport = findGeneratedExport(paths);
  if (generatedExport) {
    return {
      autoMerge: true, kind: 'generated-export',
      reason: 'Generated export: source-run provenance and source-input freshness are mandatory.',
      export: generatedExport, requiresValidationRun: false,
    };
  }
  if (paths.some(isHighRiskPath)) {
    return { autoMerge: false, kind: null, reason: 'Protected infrastructure, shared contracts, security, identity, persistence, or learner-state paths require manual review.' };
  }
  if (paths.some(isUiPath)) {
    return { autoMerge: false, kind: null, reason: 'UI and visual changes require direct desktop/mobile acceptance.' };
  }

  const docsOnly = isDocumentationOnly(paths);
  if (docsOnly) {
    return {
      autoMerge: true,
      kind: 'documentation',
      reason: 'Documentation-only change; the exact-head Agent PR evidence check must pass.',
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
    reason: 'All changed source paths have an explicit validation workflow; every mapped workflow and Agent PR evidence must pass on the exact head.',
    requiredValidationWorkflows: required,
  };
}

function shouldUpdateBranch({ files, headRepoFullName, repositoryFullName }) {
  if (headRepoFullName && repositoryFullName && headRepoFullName !== repositoryFullName) return false;
  const paths = (files ?? []).map(normalizePath);
  if (!paths.length || findGeneratedExport(paths)) return false;
  return true;
}

function isRelevantExportInputChange(exportKey, filename) {
  const config = EXPORT_CONFIGS[exportKey];
  if (!config) return true;
  const path = normalizePath(filename);
  return config.inputs.some(input => input.endsWith('/') ? path.startsWith(input) : path === input);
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

function isValidationWorkflowName(name) {
  return VALIDATION_WORKFLOWS.has(String(name ?? ''));
}

module.exports = {
  EXPORT_CONFIGS,
  VALIDATION_WORKFLOWS,
  VALIDATION_WORKFLOW_FILES,
  classifyPullRequest,
  findGeneratedExport,
  hasAutoMergeOptIn,
  isDocumentationOnly,
  isHighRiskPath,
  isRelevantExportInputChange,
  isUiPath,
  isValidationWorkflowName,
  requiredValidationWorkflows,
  shouldUpdateBranch,
};
