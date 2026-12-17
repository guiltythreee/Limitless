import test from 'node:test';
import assert from 'node:assert/strict';
import {
  estimateStorage,
  formatStorageBytes,
  getStorageFailures,
  isQuotaExceededError,
  reportStorageFailure,
  reportStorageRecovered,
  requestPersistentStorage,
  retryStorageFailure,
} from './storage-health.mjs';

test('quota errors are identified across browser implementations', () => {
  assert.equal(isQuotaExceededError({ name: 'QuotaExceededError' }), true);
  assert.equal(isQuotaExceededError({ name: 'NS_ERROR_DOM_QUOTA_REACHED' }), true);
  assert.equal(isQuotaExceededError({ code: 22 }), true);
  assert.equal(isQuotaExceededError({ code: 1014 }), true);
  assert.equal(isQuotaExceededError(new Error('ordinary failure')), false);
});

test('storage estimates report usage, quota, remaining space and persistence state', async () => {
  const result = await estimateStorage({
    estimate: async () => ({ usage: 25 * 1024, quota: 100 * 1024 }),
    persisted: async () => false,
  });
  assert.deepEqual(result, {
    supported: true,
    usage: 25 * 1024,
    quota: 100 * 1024,
    available: 75 * 1024,
    percentUsed: 25,
    persisted: false,
  });
});

test('storage estimates remain useful when persistence status is unavailable', async () => {
  const result = await estimateStorage({
    estimate: async () => ({ usage: 10, quota: 20 }),
    persisted: async () => { throw new Error('not exposed'); },
  });
  assert.equal(result.supported, true);
  assert.equal(result.usage, 10);
  assert.equal(result.quota, 20);
  assert.equal(result.persisted, null);
});

test('unsupported storage estimates are explicit', async () => {
  assert.deepEqual(await estimateStorage(null), {
    supported: false,
    usage: null,
    quota: null,
    available: null,
    percentUsed: null,
    persisted: null,
  });
});

test('persistent storage is requested only when explicitly called and not already granted', async () => {
  let persistCalls = 0;
  const already = await requestPersistentStorage({
    persisted: async () => true,
    persist: async () => { persistCalls += 1; return false; },
  });
  assert.deepEqual(already, { supported: true, granted: true, alreadyPersisted: true });
  assert.equal(persistCalls, 0);

  const granted = await requestPersistentStorage({
    persisted: async () => false,
    persist: async () => { persistCalls += 1; return true; },
  });
  assert.deepEqual(granted, { supported: true, granted: true, alreadyPersisted: false });
  assert.equal(persistCalls, 1);

  const denied = await requestPersistentStorage({
    persisted: async () => false,
    persist: async () => false,
  });
  assert.deepEqual(denied, { supported: true, granted: false, alreadyPersisted: false });
});

test('persistence requests report unsupported browsers and failures without claiming success', async () => {
  assert.deepEqual(await requestPersistentStorage(null), {
    supported: false,
    granted: false,
    alreadyPersisted: false,
  });
  const failed = await requestPersistentStorage({
    persisted: async () => false,
    persist: async () => { throw Object.assign(new Error('denied'), { name: 'NotAllowedError' }); },
  });
  assert.equal(failed.granted, false);
  assert.equal(failed.errorName, 'NotAllowedError');
});

test('storage failures are exposed and cleared only after recovery', () => {
  reportStorageFailure('Probability', 'save progress', { name: 'QuotaExceededError' });
  assert.equal(getStorageFailures().length, 1);
  assert.equal(getStorageFailures()[0].owner, 'Probability');
  assert.equal(getStorageFailures()[0].quotaExceeded, true);
  assert.equal(getStorageFailures()[0].retryAvailable, false);
  assert.equal(reportStorageRecovered('Probability'), true);
  assert.equal(getStorageFailures().length, 0);
});

test('a retry callback clears the matching failure only after a successful write', async () => {
  let attempts = 0;
  reportStorageFailure('Metallurgy', 'save course progress', new Error('quota'), async () => {
    attempts += 1;
    return attempts > 1;
  });
  assert.equal(await retryStorageFailure('Metallurgy'), false);
  assert.equal(getStorageFailures().length, 1);
  assert.equal(await retryStorageFailure('Metallurgy'), true);
  assert.equal(getStorageFailures().length, 0);
});

test('retry failure remains visible and an unknown owner cannot be retried', async () => {
  reportStorageFailure('CP', 'save checklist', new Error('blocked'), async () => {
    throw Object.assign(new Error('quota'), { name: 'QuotaExceededError' });
  });
  assert.equal(await retryStorageFailure('missing'), false);
  assert.equal(await retryStorageFailure('CP'), false);
  assert.equal(getStorageFailures()[0].owner, 'CP');
  assert.equal(getStorageFailures()[0].quotaExceeded, true);
  reportStorageRecovered('CP');
});

test('storage byte formatting uses binary units', () => {
  assert.equal(formatStorageBytes(512), '512 B');
  assert.equal(formatStorageBytes(1024), '1.0 KB');
  assert.equal(formatStorageBytes(1024 * 1024), '1.0 MB');
  assert.equal(formatStorageBytes(null), 'Unknown');
});
