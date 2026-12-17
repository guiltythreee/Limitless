'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const evidence = require('./generated-export-evidence.cjs');

const sourceCommit = '4605de4d359b6a78956ac14ae0efb1033ae254fa';
const publisherSha = '69072c31c7a220b799a933a264ec3db07ba5e8d2';
const metadata = {
  schemaVersion: 1,
  module: 'statistics',
  exportTarget: 'statistics',
  sourceCommit,
  sourceRunId: 50120967169,
  sourceWorkflow: '.github/workflows/build-statistics.yml',
  publisherWorkflow: '.github/workflows/publish-static-export.yml',
  publisherWorkflowSha: publisherSha,
  artifactName: 'statistics-export-' + sourceCommit,
  sourcePathspecs: [
    'statistics-source/',
    'shared/',
    '.github/workflows/build-statistics.yml',
    '.github/workflows/publish-static-export.yml',
    '.github/scripts/test-static-export-publisher.cjs',
  ],
};
const body = 'Generated export PR.\n\n<!-- limitless-generated-export:v1\n' + JSON.stringify(metadata) + '\n-->';
const files = ['statistics/.source-commit', 'statistics/index.html', 'statistics/_next/static/chunks/app.js'];
const base = {
  files,
  body,
  title: 'build(statistics): refresh published static export',
  headRefName: 'automation/statistics-export',
  sourceMarker: sourceCommit,
  repositoryFullName: 'guiltythreee/Limitless',
  sourceCommitIsAncestor: true,
  mainDiffFiles: [],
  sourceRun: {
    path: '.github/workflows/build-statistics.yml',
    head_sha: sourceCommit,
    head_branch: 'main',
    event: 'push',
    status: 'completed',
    conclusion: 'success',
    repository: { full_name: 'guiltythreee/Limitless' },
    referenced_workflows: [{
      path: 'guiltythreee/Limitless/.github/workflows/publish-static-export.yml@' + publisherSha,
      sha: publisherSha,
    }],
  },
  sourceJobs: [
    { name: 'build', status: 'completed', conclusion: 'success' },
    { name: 'Publish Statistics export / publish', status: 'completed', conclusion: 'success' },
  ],
};

test('trusted Statistics export provenance and source freshness make a generated PR eligible', () => {
  const inspected = evidence.inspectGeneratedExport(base);
  assert.equal(inspected.candidate, true);
  assert.equal(inspected.metadataValid, true);
  assert.deepEqual(inspected.sourcePathspecs, metadata.sourcePathspecs);
  const result = evidence.validateGeneratedExport(base);
  assert.equal(result.valid, true);
  assert.match(result.reason, /source inputs are unchanged/);
  assert.deepEqual(result.requiredValidationWorkflows, ['Content Processing Engine', 'Site navigation contract']);
});

test('ordinary PRs are not classified as generated exports', () => {
  const result = evidence.inspectGeneratedExport({
    files: ['tools/math/game.js'], headRefName: 'fix/math', title: 'fix: math', body: '',
  });
  assert.equal(result.candidate, false);
});

test('generated export without provenance marker fails closed with an explicit reason', () => {
  const result = evidence.inspectGeneratedExport({ ...base, body: '' });
  assert.equal(result.candidate, true);
  assert.equal(result.valid, false);
  assert.match(result.reason, /missing its trusted source-run provenance marker/);
});

test('extra files outside the generated export directory fail closed', () => {
  const result = evidence.inspectGeneratedExport({ ...base, files: [...files, 'statistics-source/app/page.tsx'] });
  assert.equal(result.valid, false);
  assert.match(result.reason, /outside its single generated asset directory/);
});

test('unknown module and altered metadata fail closed', () => {
  const unknown = { ...metadata, module: 'unknown', exportTarget: 'unknown' };
  const result = evidence.inspectGeneratedExport({ ...base, body: '<!-- limitless-generated-export:v1\n' + JSON.stringify(unknown) + '\n-->' });
  assert.equal(result.valid, false);
  assert.match(result.reason, /No source-provenance validator/);
  const wrongPaths = { ...metadata, sourcePathspecs: ['statistics-source/'] };
  const wrong = evidence.inspectGeneratedExport({ ...base, body: '<!-- limitless-generated-export:v1\n' + JSON.stringify(wrongPaths) + '\n-->' });
  assert.equal(wrong.valid, false);
  assert.match(wrong.reason, /metadata does not match/);
});

test('source marker, source workflow and publisher jobs must all match', () => {
  assert.match(evidence.validateGeneratedExport({ ...base, sourceMarker: '0000000000000000000000000000000000000000' }).reason, /source-commit does not match/);
  assert.match(evidence.validateGeneratedExport({ ...base, sourceRun: { ...base.sourceRun, conclusion: 'failure' } }).reason, /workflow run is missing, stale or unsuccessful/);
  assert.match(evidence.validateGeneratedExport({ ...base, sourceRun: { ...base.sourceRun, referenced_workflows: [] } }).reason, /does not reference the trusted static-export publisher/);
  assert.match(evidence.validateGeneratedExport({ ...base, sourceJobs: [base.sourceJobs[0]] }).reason, /did not complete both/);
});

test('source changes or a non-ancestor source commit block generated export merging', () => {
  assert.match(evidence.validateGeneratedExport({ ...base, mainDiffFiles: ['statistics-source/app/page.tsx'] }).reason, /source inputs changed/);
  assert.match(evidence.validateGeneratedExport({ ...base, sourceCommitIsAncestor: false }).reason, /not an ancestor of current main/);
});

test('wrong generated branch or title cannot impersonate the publisher', () => {
  assert.match(evidence.inspectGeneratedExport({ ...base, headRefName: 'automation/other-export' }).reason, /does not match the trusted module contract/);
  assert.match(evidence.inspectGeneratedExport({ ...base, title: 'build(statistics): other change' }).reason, /does not match the trusted module contract/);
});
