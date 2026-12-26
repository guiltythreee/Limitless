(function () {
  'use strict';
  const DB_NAME = 'limitless-codeforces-offline';
  const DB_VERSION = 3;
  const STORE = 'problems';
  const CUSTOM_TEST_STORE = 'customTests';
  const DRAFT_STORE = 'drafts';
  const DRAFT_HISTORY_LIMIT = 25;
  const DRAFT_CONFLICT_LIMIT = 10;
  const DRAFT_MAX_SOURCE_CHARS = 200000;
  const $ = id => document.getElementById(id);
  const STORAGE_OWNER = 'Codeforces offline library and drafts';
  let dbPromise;
  let dbConnection;
  const closedDatabases = new WeakSet();
  let offlineListRenderGeneration = 0;
  let offlineOpenGeneration = 0;
  const packageMutationChains = new Map();
  const packageMutationGenerations = new Map();
  function packageMutationGeneration(problemId) { return packageMutationGenerations.get(String(problemId)) || 0; }
  function invalidatePackageMutations(problemId) {
    const id = String(problemId);
    const next = packageMutationGeneration(id) + 1;
    packageMutationGenerations.set(id, next);
    return next;
  }
  function serializePackageMutation(problemId, operation) {
    const id = String(problemId);
    const previous = packageMutationChains.get(id) || Promise.resolve();
    const current = previous.catch(() => {}).then(operation);
    packageMutationChains.set(id, current);
    return current.finally(() => {
      if (packageMutationChains.get(id) === current) packageMutationChains.delete(id);
    });
  }
  function reportStorageFailure(operation, error, retry, message) {
    const detail = error?.name
      ? error.name + (error.message ? ': ' + error.message : '')
      : '';
    const diagnostic = message || (operation === 'read' && detail
      ? 'Saved progress could not be read safely. The existing record will not be replaced with defaults. Browser detail: ' + detail
      : undefined);
    window.LimitlessStorageHealth?.reportFailure({ owner: STORAGE_OWNER, key: DB_NAME, operation, error, retry, message: diagnostic });
  }
  function reportStorageRecovered(operation) {
    window.LimitlessStorageHealth?.reportRecovered(STORAGE_OWNER, DB_NAME, operation);
  }
  async function retryOpenDb() {
    try { await openDb(); reportStorageRecovered('read'); return true; }
    catch { return false; }
  }
  function openDb() {
    if (dbPromise) return dbPromise;
    let connectionPromise;
    const pending = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('This browser does not support offline problem storage.'));
      let settled = false;
      const fail = error => {
        if (settled) return;
        settled = true;
        reject(error);
      };
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        const transaction = request.transaction;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
        const customTests = db.objectStoreNames.contains(CUSTOM_TEST_STORE)
          ? transaction.objectStore(CUSTOM_TEST_STORE)
          : db.createObjectStore(CUSTOM_TEST_STORE, { keyPath: 'id' });
        if (!customTests.indexNames.contains('problemId')) customTests.createIndex('problemId', 'problemId', { unique: false });
        const drafts = db.objectStoreNames.contains(DRAFT_STORE)
          ? transaction.objectStore(DRAFT_STORE)
          : db.createObjectStore(DRAFT_STORE, { keyPath: 'id' });
        if (!drafts.indexNames.contains('draftId')) drafts.createIndex('draftId', 'draftId', { unique: false });
        if (!drafts.indexNames.contains('problemId')) drafts.createIndex('problemId', 'problemId', { unique: false });
      };
      request.onsuccess = () => {
        const db = request.result;
        if (settled) { db.close(); return; }
        settled = true;
        dbConnection = db;
        db.onversionchange = () => {
          db.close();
          if (dbConnection === db) {
            dbConnection = null;
            if (dbPromise === connectionPromise) dbPromise = null;
          }
        };
        db.onclose = () => {
          closedDatabases.add(db);
          if (dbConnection === db) {
            dbConnection = null;
            if (dbPromise === connectionPromise) dbPromise = null;
          }
        };
        resolve(db);
      };
      request.onerror = () => fail(request.error || new Error('Could not open offline storage.'));
      request.onblocked = () => fail(new Error('Offline storage upgrade is blocked by another open Limitless tab. Close older tabs and retry.'));
    });
    connectionPromise = pending.then(db => { reportStorageRecovered('read'); return db; }).catch(error => {
      if (dbPromise === connectionPromise) {
        dbPromise = null;
        dbConnection = null;
      }
      reportStorageFailure('read', error, retryOpenDb);
      throw error;
    });
    dbPromise = connectionPromise;
    return connectionPromise;
  }
  function idFor(problem) { return String(problem.contestId) + '-' + String(problem.index).toUpperCase(); }
  function validatePackage(pack) {
    if (!pack || typeof pack !== 'object' || Array.isArray(pack)) return 'Saved package data is missing.';
    if (pack.version !== 1) return 'This saved package version is not supported. Download the problem again.';
    const problem = pack.problem;
    if (!problem || typeof problem !== 'object' || Array.isArray(problem)) return 'Problem metadata is missing.';
    const contestId = Number(problem.contestId);
    if (!Number.isSafeInteger(contestId) || contestId < 1) return 'Problem contest ID is invalid.';
    if (typeof problem.index !== 'string' || !problem.index.trim() || problem.index.length > 24
      || problem.index.includes('/') || problem.index.includes(String.fromCharCode(92))) return 'Problem index is invalid.';
    if (typeof problem.name !== 'string' || !problem.name.trim() || problem.name.length > 300) return 'Problem name is invalid.';
    if (!Array.isArray(pack.samples) || pack.samples.length > 1000) return 'The saved public sample list is invalid.';
    if (pack.samples.some(sample => !sample || typeof sample.input !== 'string' || typeof sample.output !== 'string')) return 'A saved public sample is incomplete.';
    if (typeof pack.statementHtml !== 'string' || !pack.statementHtml.trim()) return 'The saved problem statement is missing.';
    let statement;
    try { statement = new DOMParser().parseFromString(pack.statementHtml, 'text/html'); }
    catch { return 'The saved problem statement could not be read.'; }
    if (!statement.querySelector('.problem-statement')) return 'Problem statement wrapper is missing.';
    if (pack.id != null && String(pack.id) !== idFor(problem)) return 'Saved problem ID does not match its metadata.';
    if (pack.assetSummary != null) {
      const summary = pack.assetSummary;
      if (!summary || typeof summary !== 'object'
        || !Number.isInteger(summary.embedded) || summary.embedded < 0
        || !Number.isInteger(summary.unavailable) || summary.unavailable < 0) {
        return 'Saved statement image coverage data is invalid.';
      }
    }
    return null;
  }
  async function transactStore(storeName, mode, operation, guard, retryClosedRead = true) {
    const db = await openDb();
    if (guard && !guard()) return undefined;
    return new Promise((resolve, reject) => {
      const retryReadAfterClose = error => {
        if (mode !== 'readonly' || !retryClosedRead) {
          reject(error);
          return;
        }
        if (dbConnection === db) {
          dbConnection = null;
          dbPromise = null;
        }
        openDb()
          .then(() => transactStore(storeName, mode, operation, guard, false))
          .then(resolve, reject);
      };
      let tx;
      try {
        tx = db.transaction(storeName, mode);
      } catch (error) {
        if (mode === 'readonly' && retryClosedRead && error?.name === 'InvalidStateError') {
          retryReadAfterClose(error);
          return;
        }
        reject(error);
        return;
      }
      const store = tx.objectStore(storeName);
      let result;
      tx.oncomplete = () => resolve(result && result.result !== undefined ? result.result : result);
      tx.onerror = () => reject(tx.error || new Error('Offline storage transaction failed.'));
      tx.onabort = () => {
        const error = tx.error || new Error('Offline storage transaction was interrupted.');
        if (closedDatabases.has(db)) retryReadAfterClose(error);
        else reject(error);
      };
      try { result = operation(store); }
      catch (error) {
        try { tx.abort(); } catch { /* transaction may already be inactive */ }
        reject(error);
      }
    });
  }
  async function transact(mode, operation, guard) { return transactStore(STORE, mode, operation, guard); }
  async function list() {
    try {
      const records = await transact('readonly', store => store.getAll());
      const sorted = Array.isArray(records) ? records : [];
      sorted.sort((a, b) => String(b?.savedAt || b?.downloadedAt || '').localeCompare(String(a?.savedAt || a?.downloadedAt || '')));
      reportStorageRecovered('read');
      return sorted;
    } catch (error) { reportStorageFailure('read', error, () => list()); throw error; }
  }
  // Embed statement images in the package so the saved statement does not
  // depend on Codeforces image hosts after download. Keep strict byte limits.
  async function embedStatementAssets(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const images = Array.from(doc.querySelectorAll('img[src]'));
    let embeddedBytes = 0;
    let embeddedAssets = 0;
    let unavailableAssets = 0;
    for (const image of images) {
      const raw = image.getAttribute('src') || '';
      if (/^data:/i.test(raw)) {
        const match = raw.match(/^data:image\/(png|jpeg|gif|webp|svg\+xml);base64,([a-z0-9+/=]+)$/i);
        if (!match) {
          image.removeAttribute('src');
          unavailableAssets++;
          continue;
        }
        const bytes = Math.max(0, Math.floor(match[2].length * 3 / 4) - (match[2].endsWith('==') ? 2 : match[2].endsWith('=') ? 1 : 0));
        if (bytes > 1024 * 1024 || embeddedBytes + bytes > 4 * 1024 * 1024) {
          image.removeAttribute('src');
          unavailableAssets++;
          continue;
        }
        embeddedBytes += bytes;
        embeddedAssets++;
        continue;
      }
      if (!raw || /^blob:/i.test(raw)) {
        image.removeAttribute('src');
        unavailableAssets++;
        continue;
      }
      let url;
      try { url = new URL(raw, 'https://codeforces.com/'); }
      catch { unavailableAssets++; continue; }
      if (url.protocol !== 'https:' || !/(^|\.)codeforces\.com$/i.test(url.hostname)) {
        unavailableAssets++;
        continue;
      }
      try {
        const assetEndpoint = new URL('/api/codeforces-problem-asset', window.location.origin);
        assetEndpoint.searchParams.set('url', url.href);
        const response = await fetch(assetEndpoint.href, { credentials: 'same-origin', cache: 'force-cache', signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const blob = await response.blob();
        if (!/^image\/(png|jpeg|gif|webp|svg\+xml)$/i.test(blob.type) || blob.size > 1024 * 1024 || embeddedBytes + blob.size > 4 * 1024 * 1024) throw new Error('Unsupported or oversized image');
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not encode image'));
          reader.readAsDataURL(blob);
        });
        image.setAttribute('src', dataUrl);
        image.removeAttribute('srcset');
        embeddedBytes += blob.size;
        embeddedAssets++;
      } catch { unavailableAssets++; }
    }
    return { html: doc.body.innerHTML, embeddedAssets, unavailableAssets, totalAssets: images.length };
  }
  async function retrySave(pack) {
    const record = await save(pack);
    status('Saved ' + pack.problem.name + ' after browser storage recovered.');
    await render();
    return record;
  }
  async function retryRemove(id) {
    await remove(id);
    status('Removed the downloaded problem after browser storage recovered.');
    await render();
  }

  async function saveNow(pack, guard) {
    const invalidReason = validatePackage(pack);
    if (invalidReason) throw new Error('Problem package is invalid: ' + invalidReason);
    const record = { ...pack, id: idFor(pack.problem), savedAt: new Date().toISOString() };
    try {
      const saved = await transact('readwrite', store => store.put(record), guard);
      if (guard && !guard()) return null;
      if (saved === undefined && guard) return null;
      reportStorageRecovered('write');
      return record;
    }
    catch (error) { reportStorageFailure('write', error, () => retrySave(pack)); throw error; }
  }
  async function save(pack) {
    const invalidReason = validatePackage(pack);
    if (invalidReason) throw new Error('Problem package is invalid: ' + invalidReason);
    return serializePackageMutation(idFor(pack.problem), () => saveNow(pack));
  }
  async function get(id) {
    try {
      const record = await transact('readonly', store => store.get(id));
      reportStorageRecovered('read');
      return record || null;
    } catch (error) { reportStorageFailure('read', error, () => get(id)); throw error; }
  }
  function customProblemId(problem) { return typeof problem === 'string' ? problem : idFor(problem); }
  function validateCustomTest(test, problem) {
    const problemId = customProblemId(problem);
    if (!test || typeof test !== 'object' || Array.isArray(test)) return 'Saved custom test data is missing.';
    if (typeof test.id !== 'string' || !test.id) return 'Custom test ID is missing.';
    if (test.problemId !== problemId) return 'Custom test belongs to a different problem.';
    if (typeof test.input !== 'string' || test.input.length > 1024 * 1024) return 'Custom test input is invalid or exceeds 1 MiB.';
    if (test.expectedOutput !== null && typeof test.expectedOutput !== 'string') return 'Custom expected output is invalid.';
    if (typeof test.expectedOutput === 'string' && test.expectedOutput.length > 1024 * 1024) return 'Custom expected output exceeds 1 MiB.';
    if (test.comparisonMode != null && test.comparisonMode !== 'exact' && test.comparisonMode !== 'tokens') return 'Custom output comparison mode is invalid.';
    if (test.label != null && (typeof test.label !== 'string' || test.label.length > 80)) return 'Custom test label is invalid.';
    return null;
  }
  async function listCustomTests(problem) {
    const problemId = customProblemId(problem);
    try {
      const records = await transactStore(CUSTOM_TEST_STORE, 'readonly', store => store.index('problemId').getAll(problemId));
      const sorted = Array.isArray(records) ? records : [];
      sorted.sort((a, b) => String(a?.createdAt || '').localeCompare(String(b?.createdAt || '')));
      reportStorageRecovered('read');
      return sorted;
    } catch (error) { reportStorageFailure('read', error, () => listCustomTests(problem)); throw error; }
  }
  async function getCustomTest(id) {
    try {
      const record = await transactStore(CUSTOM_TEST_STORE, 'readonly', store => store.get(id));
      reportStorageRecovered('read');
      return record || null;
    } catch (error) { reportStorageFailure('read', error, () => getCustomTest(id)); throw error; }
  }
  async function saveCustomTest(problem, test) {
    if (!problem || !Number.isSafeInteger(Number(problem.contestId)) || !String(problem.index || '').trim()) {
      throw new Error('Open a Codeforces problem before saving a custom test.');
    }
    if (!test || typeof test.input !== 'string') throw new Error('Custom test input must be text.');
    const problemId = idFor(problem);
    if (test.id) {
      const existing = await getCustomTest(test.id);
      if (existing && existing.problemId !== problemId) throw new Error('This custom test belongs to a different problem.');
    }
    const now = new Date().toISOString();
    const expectedOutput = typeof test.expectedOutput === 'string' ? test.expectedOutput : null;
    const record = {
      id: test.id || ('custom:' + problemId + ':' + (window.crypto?.randomUUID?.() || (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)))),
      problemId,
      contestId: Number(problem.contestId),
      index: String(problem.index).toUpperCase(),
      label: String(test.label || '').trim().slice(0, 80),
      input: test.input,
      expectedOutput,
      comparisonMode: test.comparisonMode === 'exact' ? 'exact' : 'tokens',
      createdAt: test.createdAt || now,
      updatedAt: now,
    };
    const invalidReason = validateCustomTest(record, problemId);
    if (invalidReason) throw new Error(invalidReason);
    try {
      await transactStore(CUSTOM_TEST_STORE, 'readwrite', store => store.put(record));
      reportStorageRecovered('write');
      return record;
    } catch (error) { reportStorageFailure('write', error, () => saveCustomTest(problem, record)); throw error; }
  }
  async function saveStressCounterexample(problem, result) {
    if (!result || result.status !== 'mismatch') {
      throw new Error('Only a confirmed differential mismatch can be saved as a counterexample.');
    }
    if (!Number.isSafeInteger(result.seed) || result.seed < 0 || result.seed > 0xffffffff
      || !Number.isSafeInteger(result.iteration) || result.iteration < 0 || result.iteration >= 1000) {
      throw new Error('The stress counterexample seed or iteration is outside the supported bounds.');
    }
    if (result.comparison !== 'exact' && result.comparison !== 'tokens') {
      throw new Error('The stress counterexample comparison mode is invalid.');
    }
    if (typeof result.input !== 'string' || typeof result.expected !== 'string' || typeof result.actual !== 'string'
      || result.expected === result.actual) {
      throw new Error('The stress counterexample must contain a distinct expected and actual output plus its exact input.');
    }
    const label = 'Stress ' + (result.comparison === 'exact' ? 'exact' : 'tokens')
      + ' · seed ' + result.seed + ' · case ' + (result.iteration + 1);
    return saveCustomTest(problem, { label, input: result.input, expectedOutput: result.expected, comparisonMode: result.comparison });
  }
  function draftIdentity(problem, language = 'cpp17') {
    if (!problem || !Number.isSafeInteger(Number(problem.contestId)) || !String(problem.index || '').trim()) {
      throw new Error('Open a Codeforces problem before saving its draft.');
    }
    if (language !== 'cpp17') throw new Error('This draft language is not supported.');
    const problemId = idFor(problem);
    return { problemId, language, id: 'current:' + problemId + ':' + language };
  }
  function validateDraftSource(sourceCode) {
    if (typeof sourceCode !== 'string') throw new Error('Draft source must be text.');
    if (sourceCode.length > DRAFT_MAX_SOURCE_CHARS) throw new Error('Draft exceeds the 200,000-character safety limit.');
  }
  function draftRecordTime(record) {
    const time = Date.parse(record?.updatedAt || record?.createdAt || '');
    return Number.isFinite(time) ? time : 0;
  }
  async function pruneDraftHistory(draftId) {
    const records = await transactStore(DRAFT_STORE, 'readonly', store => store.index('draftId').getAll(draftId));
    const versions = (Array.isArray(records) ? records : []).filter(record => record?.kind === 'version')
      .sort((a, b) => draftRecordTime(b) - draftRecordTime(a) || Number(b.revision) - Number(a.revision));
    const removeIds = versions.slice(DRAFT_HISTORY_LIMIT).map(record => record.id);
    if (!removeIds.length) return;
    await transactStore(DRAFT_STORE, 'readwrite', store => {
      for (const id of removeIds) store.delete(id);
    });
  }
  async function pruneDraftConflicts(draftId) {
    const records = await transactStore(DRAFT_STORE, 'readonly', store => store.index('draftId').getAll(draftId));
    const conflicts = (Array.isArray(records) ? records : []).filter(record => record?.kind === 'conflict')
      .sort((a, b) => draftRecordTime(b) - draftRecordTime(a));
    const removeIds = conflicts.slice(DRAFT_CONFLICT_LIMIT).map(record => record.id);
    if (!removeIds.length) return;
    await transactStore(DRAFT_STORE, 'readwrite', store => {
      for (const id of removeIds) store.delete(id);
    });
  }
  async function getDraft(problem, language = 'cpp17') {
    const identity = draftIdentity(problem, language);
    try {
      const record = await transactStore(DRAFT_STORE, 'readonly', store => store.get(identity.id));
      reportStorageRecovered('read');
      return record?.kind === 'current' ? record : null;
    } catch (error) {
      reportStorageFailure('read', error, () => getDraft(problem, language));
      throw error;
    }
  }
  async function saveDraft(problem, draft) {
    const identity = draftIdentity(problem, draft?.language || 'cpp17');
    validateDraftSource(draft?.sourceCode);
    const baseRevision = Number.isSafeInteger(draft?.baseRevision) && draft.baseRevision >= 0 ? draft.baseRevision : 0;
    const writerId = typeof draft?.writerId === 'string' && draft.writerId.length <= 100 ? draft.writerId : 'unknown-writer';
    const recoveryCopyAvailable = draft?.recoveryCopyAvailable === true;
    const now = new Date().toISOString();
    try {
      const db = await openDb();
      const outcome = await new Promise((resolve, reject) => {
        const tx = db.transaction(DRAFT_STORE, 'readwrite');
        const store = tx.objectStore(DRAFT_STORE);
        let result = null;
        const request = store.get(identity.id);
        request.onsuccess = () => {
          try {
            const current = request.result?.kind === 'current' ? request.result : null;
            const currentRevision = current?.revision || 0;
            if (currentRevision !== baseRevision) {
              const conflict = {
                id: 'conflict:' + identity.id + ':' + Date.now() + ':' + writerId + ':' + Math.random().toString(36).slice(2),
                kind: 'conflict', draftId: identity.id, problemId: identity.problemId, language: identity.language,
                sourceCode: draft.sourceCode, baseRevision, currentRevision, writerId, createdAt: now, updatedAt: now
              };
              store.put(conflict);
              result = { status: 'conflict', current, conflict };
              return;
            }
            if (current && current.sourceCode !== draft.sourceCode) {
              store.put({
                id: 'version:auto:' + identity.id + ':' + current.revision,
                kind: 'version', draftId: identity.id, problemId: identity.problemId, language: identity.language,
                sourceCode: current.sourceCode, revision: current.revision, writerId: current.writerId || '',
                label: 'Automatic checkpoint', reason: 'auto',
                createdAt: current.createdAt || current.updatedAt, updatedAt: current.updatedAt
              });
            }
            const record = {
              id: identity.id, kind: 'current', draftId: identity.id, problemId: identity.problemId,
              language: identity.language, sourceCode: draft.sourceCode, revision: currentRevision + 1,
              writerId, createdAt: current?.createdAt || now, updatedAt: now
            };
            store.put(record);
            result = { status: 'saved', record };
          } catch (error) {
            try { tx.abort(); } catch {}
            reject(error);
          }
        };
        request.onerror = () => { try { tx.abort(); } catch {} };
        tx.oncomplete = () => resolve(result);
        tx.onerror = () => reject(tx.error || new Error('Draft save transaction failed.'));
        tx.onabort = () => reject(tx.error || new Error('Draft save transaction was interrupted.'));
      });
      if (outcome?.status === 'saved') {
        reportStorageRecovered('write');
        try { await pruneDraftHistory(identity.id); }
        catch (error) { reportStorageFailure('write', error, () => pruneDraftHistory(identity.id), 'The draft was saved, but old-version cleanup did not finish. Your current draft is safe.'); }
      } else if (outcome?.status === 'conflict') {
        try { await pruneDraftConflicts(identity.id); }
        catch (error) { reportStorageFailure('write', error, () => pruneDraftConflicts(identity.id), 'The conflicting draft was preserved, but old conflict-copy cleanup did not finish.'); }
      }
      return outcome;
    } catch (error) {
      reportStorageFailure('write', error, () => saveDraft(problem, draft), recoveryCopyAvailable
        ? 'The durable draft write failed, but a browser recovery copy is available. Retry to restore durable saving and version history.'
        : undefined);
      throw error;
    }
  }
  async function createDraftVersion(problem, draft) {
    const identity = draftIdentity(problem, draft?.language || 'cpp17');
    validateDraftSource(draft?.sourceCode);
    const label = String(draft?.label || '').trim().slice(0, 80) || 'Manual checkpoint';
    const writerId = typeof draft?.writerId === 'string' && draft.writerId.length <= 100 ? draft.writerId : 'unknown-writer';
    const revision = Number.isSafeInteger(draft?.revision) && draft.revision >= 0 ? draft.revision : 0;
    const recoveryCopyAvailable = draft?.recoveryCopyAvailable === true;
    const now = new Date().toISOString();
    const record = {
      id: 'version:manual:' + identity.id + ':' + Date.now() + ':' + Math.random().toString(36).slice(2),
      kind: 'version', draftId: identity.id, problemId: identity.problemId, language: identity.language,
      sourceCode: draft.sourceCode, revision, writerId, label, reason: 'manual', createdAt: now, updatedAt: now
    };
    try {
      await transactStore(DRAFT_STORE, 'readwrite', store => {
        store.put(record);
        return record;
      });
      reportStorageRecovered('write');
      try { await pruneDraftHistory(identity.id); }
      catch (error) { reportStorageFailure('write', error, () => pruneDraftHistory(identity.id), 'The named version was saved, but old-version cleanup did not finish.'); }
      return { status: 'saved', record };
    } catch (error) {
      reportStorageFailure('write', error, () => createDraftVersion(problem, draft), recoveryCopyAvailable
        ? 'The named version could not be stored in IndexedDB, but the current draft has a browser recovery copy.'
        : undefined);
      throw error;
    }
  }
  async function listDraftVersions(problem, language = 'cpp17') {
    const identity = draftIdentity(problem, language);
    try {
      const records = await transactStore(DRAFT_STORE, 'readonly', store => store.index('draftId').getAll(identity.id));
      return (Array.isArray(records) ? records : []).filter(record => record?.kind === 'version')
        .sort((a, b) => draftRecordTime(b) - draftRecordTime(a) || Number(b.revision) - Number(a.revision))
        .slice(0, DRAFT_HISTORY_LIMIT);
    } catch (error) { reportStorageFailure('read', error, () => listDraftVersions(problem, language)); throw error; }
  }
  async function getDraftVersion(problem, versionId, language = 'cpp17') {
    const identity = draftIdentity(problem, language);
    try {
      const record = await transactStore(DRAFT_STORE, 'readonly', store => store.get(versionId));
      if (!record || record.kind !== 'version' || record.draftId !== identity.id) return null;
      return record;
    } catch (error) { reportStorageFailure('read', error, () => getDraftVersion(problem, versionId, language)); throw error; }
  }
  async function listDraftConflicts(problem, language = 'cpp17') {
    const identity = draftIdentity(problem, language);
    try {
      const records = await transactStore(DRAFT_STORE, 'readonly', store => store.index('draftId').getAll(identity.id));
      return (Array.isArray(records) ? records : []).filter(record => record?.kind === 'conflict')
        .sort((a, b) => draftRecordTime(b) - draftRecordTime(a))
        .slice(0, DRAFT_CONFLICT_LIMIT);
    } catch (error) { reportStorageFailure('read', error, () => listDraftConflicts(problem, language)); throw error; }
  }
  async function getDraftConflict(problem, conflictId, language = 'cpp17') {
    const identity = draftIdentity(problem, language);
    try {
      const record = await transactStore(DRAFT_STORE, 'readonly', store => store.get(conflictId));
      return record?.kind === 'conflict' && record.draftId === identity.id ? record : null;
    } catch (error) { reportStorageFailure('read', error, () => getDraftConflict(problem, conflictId, language)); throw error; }
  }
  async function removeDraftConflict(problem, conflictId, language = 'cpp17') {
    const conflict = await getDraftConflict(problem, conflictId, language);
    if (!conflict) return false;
    try {
      await transactStore(DRAFT_STORE, 'readwrite', store => store.delete(conflictId));
      reportStorageRecovered('write');
      return true;
    } catch (error) { reportStorageFailure('write', error, () => removeDraftConflict(problem, conflictId, language)); throw error; }
  }
  async function removeCustomTest(id) {
    try {
      await transactStore(CUSTOM_TEST_STORE, 'readwrite', store => store.delete(id));
      reportStorageRecovered('write');
    } catch (error) { reportStorageFailure('write', error, () => removeCustomTest(id)); throw error; }
  }
  async function removeNow(id) {
    try { await transact('readwrite', store => store.delete(id)); reportStorageRecovered('write'); }
    catch (error) { reportStorageFailure('write', error, () => retryRemove(id)); throw error; }
  }
  async function remove(id) {
    invalidatePackageMutations(id);
    return serializePackageMutation(id, () => removeNow(id));
  }
  function status(message) { if ($('cf-offline-status')) $('cf-offline-status').textContent = message; }
  function escape(value) { return String(value || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  async function render() {
    const host = $('cf-offline-list');
    if (!host) return;
    const generation = ++offlineListRenderGeneration;
    try {
      const records = await list();
      if (generation !== offlineListRenderGeneration || !host.isConnected) return;
      host.innerHTML = records.length ? records.map(pack => {
        const id = escape(pack?.id || 'unknown');
        const invalidReason = validatePackage(pack);
        if (invalidReason) {
          const name = escape(pack?.problem?.name || 'Saved problem needs repair');
          return '<article class="cf-offline-item cf-offline-item-invalid" role="listitem" data-offline-id="' + id + '"><div><strong>' + name + '</strong><span>Codeforces ' + id + '</span><small>' + escape(invalidReason) + ' Remove this damaged copy and download the problem again.</small></div><div><button type="button" data-offline-remove="' + id + '">Remove</button></div></article>';
        }
        const missing = Number(pack.assetSummary?.unavailable) || 0;
        const imageState = pack.assetSummary
          ? (missing ? '<small class="cf-offline-asset-warning">Partial copy · ' + missing + ' statement image(s) may need internet</small>' : '<small class="cf-offline-asset-ok">Statement images checked · ' + (Number(pack.assetSummary.embedded) || 0) + ' embedded</small>')
          : '<small class="cf-offline-asset-warning">Image coverage unknown · download again online to verify</small>';
        const timestamp = new Date(pack.savedAt || pack.downloadedAt);
        const savedLabel = Number.isNaN(timestamp.getTime()) ? 'Saved date unavailable' : 'Saved ' + timestamp.toLocaleString();
        const refreshDisabled = navigator.onLine ? '' : ' disabled title="Connect to the internet to refresh this copy"';
        return '<article class="cf-offline-item" role="listitem" data-offline-id="' + id + '"><div><strong>' + escape(pack.problem.name) + '</strong><span>Codeforces ' + id + ' · ' + pack.samples.length + ' public sample(s)</span>' + imageState + '<small>' + escape(savedLabel) + '</small></div><div><button type="button" data-offline-open="' + id + '">Open offline</button><button type="button" data-offline-refresh="' + id + '"' + refreshDisabled + '>Refresh copy</button><button type="button" data-offline-remove="' + id + '">Remove</button></div></article>';
      }).join('') : '<p role="listitem" class="cf-empty">No problems downloaded yet. Open a problem and choose Download for offline.</p>';
    } catch (error) {
      if (generation !== offlineListRenderGeneration || !host.isConnected) return;
      host.innerHTML = '<p role="listitem" class="cf-empty">Offline library unavailable: ' + escape(error.message) + '</p>';
    }
  }
  async function downloadNow(problem, guard) {
    status('Preparing ' + problem.name + ' for offline use…');
    try {
      const pack = await window.LimitlessCodeforcesPractice.preparePackage(problem);
      const assets = await embedStatementAssets(pack.statementHtml);
      pack.statementHtml = assets.html;
      pack.assetSummary = { embedded: assets.embeddedAssets, unavailable: assets.unavailableAssets };
      const saved = await saveNow(pack, guard);
      if (!saved) return false;
      status('Saved ' + pack.problem.name + ' with its statement and public samples. ' + (assets.unavailableAssets ? 'Partial copy: ' + assets.unavailableAssets + ' statement image(s) could not be stored and may be missing offline. ' : assets.totalAssets ? assets.embeddedAssets + ' statement image(s) embedded. ' : 'No statement images were found. ') + 'Code execution still needs an internet-connected runtime.');
      await render();
      return true;
    } catch (error) {
      status('Download failed: ' + (error.message || 'Could not save this problem.'));
      return false;
    }
  }
  async function download(problem) {
    if (!problem || !Number.isSafeInteger(Number(problem.contestId)) || !String(problem.index || '').trim()) {
      status('Open a valid Codeforces problem before downloading it.');
      return false;
    }
    return serializePackageMutation(idFor(problem), () => downloadNow(problem));
  }
  async function refreshNow(id, generation) {
    if (!navigator.onLine) {
      status('Connect to the internet to refresh this copy. Your existing offline problem is unchanged.');
      return false;
    }
    try {
      const pack = await get(id);
      if (!pack) throw new Error('This saved problem is no longer available.');
      const invalidReason = validatePackage(pack);
      if (invalidReason) throw new Error('This saved copy is damaged. Remove it and download the problem again. ' + invalidReason);
      const refreshed = await downloadNow(pack.problem, () => packageMutationGeneration(id) === generation);
      if (!refreshed) {
        status('Refresh failed; your previous offline copy was kept. Check the connection and retry.');
        return false;
      }
      status('Refreshed ' + pack.problem.name + '. The updated copy is ready offline.');
      await render();
      return true;
    } catch (error) {
      status('Refresh failed; your previous offline copy was kept. ' + (error.message || 'Could not refresh this problem.'));
      return false;
    }
  }
  async function refresh(id) {
    const generation = packageMutationGeneration(id);
    return serializePackageMutation(id, () => refreshNow(id, generation));
  }
  function init() {
    window.addEventListener('limitless:codeforces-navigation-started', event => {
      if (event.detail?.source !== 'offline-library') offlineOpenGeneration++;
    });
    window.addEventListener('limitless:codeforces-problem-closed', () => { offlineOpenGeneration++; });
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.addEventListener('message', event => {
        if (event.data?.type === 'limitless-codeforces-offline-install-error') {
          status('Offline page caching could not finish: ' + String(event.data.message || 'unknown installation error'));
        }
      });
      navigator.serviceWorker.register('./codeforces-offline-sw.js', { scope: './' })
        .then(() => status('Offline app shell is being prepared on this device. Open this page once while online before relying on offline access.'))
        .catch(() => status('Problem downloads work, but this browser could not enable offline page caching.'));
    }
    $('cf-offline-refresh')?.addEventListener('click', render);
    $('cf-offline-download')?.addEventListener('click', async () => {
      try {
        const pack = window.LimitlessCodeforcesPractice.currentPackage();
        await download(pack.problem);
      } catch (error) { status(error.message || 'Open a problem before downloading it.'); }
    });
    document.addEventListener('click', async event => {
      const open = event.target.closest('[data-offline-open]');
      if (open) {
        const openGeneration = ++offlineOpenGeneration;
        const requestedId = open.dataset.offlineOpen;
        try {
          const pack = await window.LimitlessCodeforcesOffline.get(requestedId);
          if (openGeneration !== offlineOpenGeneration || !open.isConnected || open.dataset.offlineOpen !== requestedId) return;
          if (!pack) throw new Error('This saved problem is no longer available.');
          const invalidReason = validatePackage(pack);
          if (invalidReason) throw new Error('This saved problem cannot be opened: ' + invalidReason);
          const opened = await window.LimitlessCodeforcesPractice.openOffline(pack, 'offline-library');
          if (openGeneration !== offlineOpenGeneration) return;
          if (opened === false) throw new Error('Resolve the current draft conflict before opening another problem.');
        } catch (error) {
          if (openGeneration === offlineOpenGeneration) status(error.message || 'Could not open saved problem.');
        }
      }
      const protectButton = event.target.closest('#cf-offline-protect-storage');
      if (protectButton) {
        protectButton.disabled = true;
        try {
          const result = await window.LimitlessStorageHealthUI?.requestStorageProtection?.();
          if (result?.granted) status('Browser approved persistent storage for this origin. Manually cleared site data or device loss can still remove downloads.');
          else status('Browser storage remains best-effort and may be evicted. Keep a separate backup of important work.');
        } catch {
          status('Could not request browser storage protection. Offline downloads remain best-effort.');
        } finally {
          if (protectButton.isConnected) protectButton.disabled = false;
        }
      }
      const refreshButton = event.target.closest('[data-offline-refresh]');
      if (refreshButton) {
        refreshButton.disabled = true;
        try { await refresh(refreshButton.dataset.offlineRefresh); }
        finally { if (refreshButton.isConnected) refreshButton.disabled = !navigator.onLine; }
      }
      const removeButton = event.target.closest('[data-offline-remove]');
      if (removeButton) {
        offlineOpenGeneration++;
        const id = removeButton.dataset.offlineRemove;
        try { await remove(id); status('Removed the downloaded problem. Your editor draft is kept separately.'); await render(); }
        catch (error) { status(error.message || 'Could not remove the download.'); }
      }
      const downloadButton = event.target.closest('[data-offline-download-key]');
      if (downloadButton) {
        const key = downloadButton.dataset.offlineDownloadKey;
        const problem = window.LimitlessCodeforcesCatalogue?.getProblem?.(key);
        if (problem) await download(problem);
      }
    });
    render();
  }
  window.LimitlessCodeforcesOffline = { save, list, get, remove, render, download, refresh, validatePackage, listCustomTests, getCustomTest, saveCustomTest, saveStressCounterexample, removeCustomTest, validateCustomTest, getDraft, saveDraft, createDraftVersion, listDraftVersions, getDraftVersion, listDraftConflicts, getDraftConflict, removeDraftConflict };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();