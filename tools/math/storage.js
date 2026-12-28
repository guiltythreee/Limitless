/* ==================================================================
   Math Trainer — Storage layer (storage.js)

   Isolates all browser storage access behind a clean interface.
   game.js no longer touches localStorage/sessionStorage directly.

   Design goals:
   - Preserve existing storage keys and data formats exactly.
   - Keep the game running when storage fails, but report the failure to
     the UI. Failed writes remain retryable in memory; failed reads block
     writes to that key until its existing value can be read safely.
   - Provide import/export validation helpers.
   - Support an injectable storage adapter so tests (and future cloud
     sync) can provide their own storage without touching window.localStorage.

   Load order: storage.js must be loaded BEFORE game.js.
   ================================================================== */
(function (root) {
  'use strict';

  var STORAGE_PREFIX = 'limitless.math.v1';

  var KEYS = {
    runs:    STORAGE_PREFIX + '.runs',
    att:     STORAGE_PREFIX + '.attempts',
    prefs:   STORAGE_PREFIX + '.prefs',
    meta:    STORAGE_PREFIX + '.meta',
    profile: STORAGE_PREFIX + '.profile',
    assessments: STORAGE_PREFIX + '.assessments',
    assessmentDraft: STORAGE_PREFIX + '.assessmentDraft',
    quant:   STORAGE_PREFIX + '.quant',
    topic:   STORAGE_PREFIX + '.topic'   // sessionStorage only
  };

  var LIMITS = {
    MAX_RUNS:     500,
    MAX_ATTEMPTS: 5000,
    SKILL_WINDOW: 60
  };

  // ---------- storage adapter ----------
  // An adapter is an object with: getItem(key), setItem(key, value),
  // removeItem(key), length, key(index).
  // Default adapter wraps window.localStorage / window.sessionStorage.
  // Tests and future cloud sync can inject a different adapter via setAdapter().
  var _localAdapter = null;
  var _sessionAdapter = null;
  var _pendingWrites = Object.create(null);
  var _blockedReads = Object.create(null);
  var _lastFailure = null;

  function getStatus() {
    var pendingCount = Object.keys(_pendingWrites).length;
    var blockedCount = Object.keys(_blockedReads).length;
    return {
      ok: !_lastFailure && pendingCount === 0 && blockedCount === 0,
      pendingCount: pendingCount,
      blockedCount: blockedCount,
      operation: _lastFailure ? _lastFailure.operation : null,
      message: _lastFailure ? _lastFailure.message : ''
    };
  }

  function emitStatus() {
    if (!root || typeof root.dispatchEvent !== 'function' || typeof root.CustomEvent !== 'function') return;
    root.dispatchEvent(new root.CustomEvent('math-storage-status', { detail: getStatus() }));
  }

  function fail(key, operation, error) {
    _lastFailure = {
      key: key,
      operation: operation,
      message: error && error.message ? error.message : 'Browser storage is unavailable.'
    };
    emitStatus();
  }

  function clearFailureIfHealthy() {
    if (Object.keys(_pendingWrites).length || Object.keys(_blockedReads).length) return;
    if (_lastFailure) {
      _lastFailure = null;
      emitStatus();
    }
  }

  function _defaultLocal() {
    return typeof window !== 'undefined' ? window.localStorage : null;
  }
  function _defaultSession() {
    return typeof window !== 'undefined' ? window.sessionStorage : null;
  }

  function _local() { return _localAdapter || _defaultLocal(); }
  function _session() { return _sessionAdapter || _defaultSession(); }

  /**
   * Inject a custom storage adapter for localStorage operations.
   * Useful for tests and future cloud synchronization.
   * @param {Object} adapter - object with getItem/setItem/removeItem/length/key
   */
  function setLocalAdapter(adapter) {
    _localAdapter = adapter;
  }

  /**
   * Inject a custom storage adapter for sessionStorage operations.
   * @param {Object} adapter - object with getItem/setItem/removeItem/length/key
   */
  function setSessionAdapter(adapter) {
    _sessionAdapter = adapter;
  }

  // ---------- low-level storage access ----------
  function load(key, fallback) {
    try {
      var s = _local().getItem(key);
      var value = s ? JSON.parse(s) : fallback;
      delete _blockedReads[key];
      clearFailureIfHealthy();
      return value;
    } catch (e) {
      /* Never let a fallback produced by a failed read overwrite the
         existing record on the next save. Keep that key write-blocked
         until a later read proves that its current value is readable. */
      _blockedReads[key] = true;
      fail(key, 'read', e);
      return fallback;
    }
  }

  function save(key, val) {
    var serialized;
    try {
      serialized = JSON.stringify(val);
    } catch (e) {
      fail(key, 'serialize', e);
      return false;
    }

    if (_blockedReads[key]) {
      _pendingWrites[key] = serialized;
      fail(key, 'read', new Error('The existing saved record could not be read safely.'));
      return false;
    }

    try {
      _local().setItem(key, serialized);
      delete _pendingWrites[key];
      clearFailureIfHealthy();
      return true;
    } catch (e) {
      /* Retain the newest value in memory so the learner can retry after
         freeing storage. The previous durable value is not removed. */
      _pendingWrites[key] = serialized;
      fail(key, 'write', e);
      return false;
    }
  }

  function retryPending() {
    var saved = 0;
    var blocked = Object.keys(_blockedReads);
    blocked.forEach(function (key) {
      try {
        var current = _local().getItem(key);
        if (current) JSON.parse(current);
        delete _blockedReads[key];
      } catch (e) {
        fail(key, 'read', e);
      }
    });

    Object.keys(_pendingWrites).forEach(function (key) {
      if (_blockedReads[key]) return;
      try {
        _local().setItem(key, _pendingWrites[key]);
        delete _pendingWrites[key];
        saved += 1;
      } catch (e) {
        fail(key, 'write', e);
      }
    });

    clearFailureIfHealthy();
    var status = getStatus();
    status.saved = saved;
    return status;
  }

  function loadTopic() {
    try {
      var s = _session().getItem(KEYS.topic);
      return s || null;
    } catch (e) {
      return null;
    }
  }

  function saveTopic(id) {
    try {
      _session().setItem(KEYS.topic, id || '');
    } catch (e) {}
  }

  // ---------- import / export validation ----------
  function isValidProgressFile(data) {
    return data &&
      data.app === 'limitless-math' &&
      Array.isArray(data.runs) &&
      Array.isArray(data.attempts);
  }

  function isValidProfileFile(data) {
    return data &&
      data.app === 'limitless-math-profile' &&
      typeof data.skills === 'object';
  }

  // ---------- storage health ----------
  function isAvailable() {
    try {
      _local().setItem('__math_storage_test', '1');
      _local().removeItem('__math_storage_test');
      return true;
    } catch (e) {
      return false;
    }
  }

  var api = {
    KEYS: KEYS,
    LIMITS: LIMITS,
    load: load,
    save: save,
    loadTopic: loadTopic,
    saveTopic: saveTopic,
    setLocalAdapter: setLocalAdapter,
    setSessionAdapter: setSessionAdapter,
    isValidProgressFile: isValidProgressFile,
    isValidProfileFile: isValidProfileFile,
    isAvailable: isAvailable,
    getStatus: getStatus,
    retryPending: retryPending
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MathStorage = api;
})(typeof window !== 'undefined' ? window : globalThis);
