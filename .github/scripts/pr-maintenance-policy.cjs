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

const PROTECTED_DOCUMENTS = new Set([
  'AGENTS.md', 'CHATGPT.md',
  'docs/ENGINEERING_OPERATING_SYSTEM.md',
  'docs/PRODUCT_EXPERIENCE_STANDARD.md',
  'docs/PROJECT_TRACKER.md',
  'docs/CONTENT_PLACEMENT.md',
]);

const VALIDATION_WORKFLOWS = new Set([
  'Content Processing Engine',
  'Site navigation contract',
  'Site-wide Search Validation',
  'Test shared study engine',
  'Build Probability',
  'Build Statistics',
  'Build Linear Algebra',
  'Build Logical Reasoning',
  'Metallurgy Regression Tests',
  'Bookkeys Regression Tests',
  'P6 Learning Player Contract Types',
  'Maths Trainer Regression Tests',
  'Metallurgy Learning Regression Tests',
  'Metallurgy question-quality test',
  'Shared question-quality engine tests',
]);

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
  if (PROTECTED_DOCUMENTS.has(path)) return true;
  if (/^(wrangler\.|worker\.js$|package\.json$|package-lock\.json$|npm-shrinkwrap\.json$|pnpm-lock\.yaml$|yarn\.lock$|bun\.lockb$)/i.test(basename)) return true;
  if (/\.(sql|prisma)$/i.test(path)) return true;
  if (/(^|\/)(supabase|migrations?|database|db|auth|authentication|security|sessions?|accounts?|billing|payments?|entitlements?|permissions?|secrets?)(\/|$)/i.test(path)) return true;
  if (/(auth|account|session|security|storage|progress|reward|backup|import|sync|schema|migration|billing|payment|entitlement|permission)/i.test(basename)) return true;
  return false;
}

function isUiPath(value) {
  return /\.(css|scss|sass|less|html?|tsx|jsx|svg|png|jpe?g|gif|webp|avif|woff2?|ttf|otf)$/i.test(normalizePath(value));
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
  return {
    autoMerge: true,
    kind: docsOnly ? 'documentation' : 'routine',
    reason: docsOnly
      ? 'Documentation-only change; the exact-head Agent PR evidence check must pass.'
      : 'Routine non-UI change; Agent PR evidence and a relevant validation workflow must pass.',
    requiresValidationRun: !docsOnly,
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

function isValidationWorkflowName(name) {
  return VALIDATION_WORKFLOWS.has(String(name ?? ''));
}

module.exports = {
  EXPORT_CONFIGS, VALIDATION_WORKFLOWS, classifyPullRequest, findGeneratedExport,
  hasAutoMergeOptIn, isDocumentationOnly, isHighRiskPath, isRelevantExportInputChange,
  isUiPath, isValidationWorkflowName, shouldUpdateBranch,
};
