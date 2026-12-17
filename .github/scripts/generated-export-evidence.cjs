'use strict';

const RULES = Object.freeze({
  statistics: Object.freeze({
    exportTarget: 'statistics',
    headRefName: 'automation/statistics-export',
    title: 'build(statistics): refresh published static export',
    sourceWorkflow: '.github/workflows/build-statistics.yml',
    publisherWorkflow: '.github/workflows/publish-static-export.yml',
    sourcePathspecs: Object.freeze([
      'statistics-source/',
      'shared/',
      '.github/workflows/build-statistics.yml',
      '.github/workflows/publish-static-export.yml',
      '.github/scripts/test-static-export-publisher.cjs',
    ]),
    artifactPrefix: 'statistics-export-',
    buildJobName: 'build',
    publishJobName: 'Publish Statistics export / publish',
    requiredValidationWorkflows: Object.freeze([
      'Content Processing Engine',
      'Site navigation contract',
    ]),
  }),
});

const GENERATED_TARGETS = Object.freeze([
  'probability',
  'logical-reasoning',
  'statistics',
  'linear-algebra',
  'metallurgy',
]);

function normalizePath(value) {
  return String(value ?? '').replace(/\\/g, '/').replace(/^\.\//, '');
}

function parseMarker(body) {
  const match = String(body ?? '').match(/<!--\s*limitless-generated-export:v1\s*([\s\S]*?)\s*-->/i);
  if (!match) return null;
  try {
    const value = JSON.parse(match[1]);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
}

function candidateTarget(files) {
  for (const file of files ?? []) {
    const path = normalizePath(file);
    for (const target of GENERATED_TARGETS) {
      if (path === target || path.startsWith(target + '/')) return target;
    }
  }
  return null;
}

function inspectGeneratedExport({ files = [], body = '', title = '', headRefName = '' } = {}) {
  const target = candidateTarget(files);
  const candidate = Boolean(target && String(headRefName).startsWith('automation/'));
  if (!candidate) return { candidate: false, valid: false, reason: 'This is not a generated-export PR.' };

  const metadata = parseMarker(body);
  if (!metadata) {
    return {
      candidate: true,
      metadataValid: false,
      valid: false,
      reason: 'Generated export PR is missing its trusted source-run provenance marker; regenerate it through the protected publisher.',
    };
  }

  const rule = RULES[metadata.module];
  if (!rule) {
    return { candidate: true, metadataValid: false, valid: false, reason: 'No source-provenance validator is mapped for this generated export module.' };
  }
  if (target !== rule.exportTarget || headRefName !== rule.headRefName || title !== rule.title) {
    return { candidate: true, metadataValid: false, valid: false, reason: 'Generated export target, branch or title does not match the trusted module contract.' };
  }

  const normalizedFiles = files.map(normalizePath);
  if (!normalizedFiles.length ||
      !normalizedFiles.includes(rule.exportTarget + '/.source-commit') ||
      normalizedFiles.some(file => !(file === rule.exportTarget || file.startsWith(rule.exportTarget + '/')))) {
    return { candidate: true, metadataValid: false, valid: false, reason: 'Generated export PR changes files outside its single generated asset directory or omits the source marker.' };
  }

  const sourceCommit = String(metadata.sourceCommit ?? '');
  const sourceRunId = Number(metadata.sourceRunId);
  const publisherWorkflowSha = String(metadata.publisherWorkflowSha ?? '');
  if (metadata.schemaVersion !== 1 ||
      metadata.exportTarget !== rule.exportTarget ||
      metadata.sourceWorkflow !== rule.sourceWorkflow ||
      metadata.publisherWorkflow !== rule.publisherWorkflow ||
      metadata.artifactName !== rule.artifactPrefix + sourceCommit ||
      !/^[a-f0-9]{40}$/i.test(sourceCommit) ||
      !Number.isSafeInteger(sourceRunId) || sourceRunId <= 0 ||
      !/^[a-f0-9]{40}$/i.test(publisherWorkflowSha) ||
      !Array.isArray(metadata.sourcePathspecs) ||
      JSON.stringify(metadata.sourcePathspecs) !== JSON.stringify(rule.sourcePathspecs)) {
    return { candidate: true, metadataValid: false, valid: false, reason: 'Generated export provenance metadata does not match the module allowlist or exact source artifact.' };
  }

  return {
    candidate: true,
    metadataValid: true,
    valid: false,
    reason: 'Generated export provenance is parsed; source run, source marker and main-branch freshness have not yet been verified.',
    module: metadata.module,
    metadata,
    sourcePathspecs: [...rule.sourcePathspecs],
    requiredValidationWorkflows: [...rule.requiredValidationWorkflows],
  };
}

function validateGeneratedExport(input = {}) {
  const inspected = inspectGeneratedExport(input);
  if (!inspected.candidate || !inspected.metadataValid) return inspected;

  const { metadata } = inspected;
  const sourceRun = input.sourceRun ?? {};
  const jobs = Array.isArray(input.sourceJobs) ? input.sourceJobs : (input.sourceJobs?.jobs ?? []);
  const referenced = Array.isArray(sourceRun.referenced_workflows) ? sourceRun.referenced_workflows : [];
  const publisherRef = referenced.find(item =>
    typeof item?.path === 'string' &&
    item.path.endsWith('/' + metadata.publisherWorkflow + '@' + metadata.publisherWorkflowSha)
  );

  if (String(input.sourceMarker ?? '').trim() !== metadata.sourceCommit) {
    return { ...inspected, valid: false, reason: 'The generated export .source-commit does not match its declared source commit.' };
  }
  if (input.sourceCommitIsAncestor !== true) {
    return { ...inspected, valid: false, reason: 'The export source commit is not an ancestor of current main; regenerate from current main.' };
  }
  if (!Array.isArray(input.mainDiffFiles) || input.mainDiffFiles.length > 0) {
    return { ...inspected, valid: false, reason: 'One or more declared Statistics source inputs changed after this export was built; regenerate the export.' };
  }
  if ((input.repositoryFullName && sourceRun.repository?.full_name !== input.repositoryFullName) ||
      sourceRun.path !== inspected.metadata.sourceWorkflow ||
      sourceRun.head_sha !== metadata.sourceCommit ||
      sourceRun.head_branch !== 'main' ||
      !['push', 'workflow_dispatch'].includes(sourceRun.event) ||
      sourceRun.status !== 'completed' ||
      sourceRun.conclusion !== 'success') {
    return { ...inspected, valid: false, reason: 'The referenced Statistics source workflow run is missing, stale or unsuccessful.' };
  }
  if (!publisherRef || publisherRef.sha !== metadata.publisherWorkflowSha) {
    return { ...inspected, valid: false, reason: 'The source run does not reference the trusted static-export publisher revision recorded in the provenance marker.' };
  }

  const buildJob = jobs.find(job => job.name === 'build');
  const publishJob = jobs.find(job => job.name === 'Publish Statistics export / publish');
  if (!buildJob || buildJob.status !== 'completed' || buildJob.conclusion !== 'success' ||
      !publishJob || publishJob.status !== 'completed' || publishJob.conclusion !== 'success') {
    return { ...inspected, valid: false, reason: 'The exact source run did not complete both the module build and protected publisher jobs successfully.' };
  }

  return {
    ...inspected,
    valid: true,
    reason: 'Trusted Statistics build and publisher succeeded; source marker matches; declared source inputs are unchanged on main; PR changes only the generated Statistics export. Exact-head PR validators and Agent PR evidence must also pass.',
  };
}

function fromStdin(mode) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    try {
      const value = JSON.parse(input);
      const result = mode === 'inspect' ? inspectGeneratedExport(value) : validateGeneratedExport(value);
      process.stdout.write(JSON.stringify(result));
    } catch (error) {
      process.stderr.write('Invalid generated-export evidence input: ' + error.message + '\n');
      process.exitCode = 2;
    }
  });
}

if (require.main === module) fromStdin(process.argv[2] || 'validate');

module.exports = {
  GENERATED_TARGETS,
  RULES,
  inspectGeneratedExport,
  parseMarker,
  validateGeneratedExport,
};
