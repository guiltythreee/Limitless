'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { judge } = require('./merge-gate.cjs');

const run = (over) => ({ event: 'pull_request', name: 'Tests', workflow_id: 1, run_number: 1, status: 'completed', conclusion: 'success', ...over });

test('passes successful and skipped runs', () => {
  const result = judge([run(), run({ workflow_id: 2, conclusion: 'skipped' })]);
  assert.deepEqual(result, { total: 2, pending: [], failed: [] });
});

test('reports failed, cancelled and running workflows', () => {
  const result = judge([
    run({ conclusion: 'failure' }),
    run({ workflow_id: 2, name: 'B', conclusion: 'cancelled' }),
    run({ workflow_id: 3, name: 'C', status: 'in_progress', conclusion: null }),
  ]);
  assert.deepEqual(result.failed, ['B (cancelled)', 'Tests (failure)']);
  assert.deepEqual(result.pending, ['C']);
});

test('uses only the newest run of each workflow', () => {
  const result = judge([run({ conclusion: 'cancelled' }), run({ run_number: 2 })]);
  assert.deepEqual(result, { total: 1, pending: [], failed: [] });
});

test('ignores itself, bookkeeping and non-PR events', () => {
  const result = judge([
    run({ name: 'Merge gate (advisory)', status: 'in_progress', conclusion: null }),
    run({ name: 'Agent PR evidence gate', workflow_id: 2, conclusion: 'failure' }),
    run({ event: 'push', workflow_id: 3, conclusion: 'failure' }),
  ]);
  assert.equal(result.total, 0);
});
