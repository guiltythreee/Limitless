#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const events = [];
global.window = {
  CustomEvent: class CustomEvent {
    constructor(type, options) { this.type = type; this.detail = options.detail; }
  },
  dispatchEvent(event) { events.push(event); }
};
const Storage = require('../storage.js');

const values = new Map();
let readFailure = false;
let writeFailure = false;
const adapter = {
  getItem(key) {
    if (readFailure) throw new Error('storage read blocked');
    return values.has(key) ? values.get(key) : null;
  },
  setItem(key, value) {
    if (writeFailure) throw new Error('quota exceeded');
    values.set(key, String(value));
  },
  removeItem(key) { values.delete(key); },
  key(index) { return Array.from(values.keys())[index] || null; },
  get length() { return values.size; }
};
Storage.setLocalAdapter(adapter);

const key = Storage.KEYS.runs;
const original = JSON.stringify([{ id: 'durable-old-run' }]);
values.set(key, original);

// A failed read must not turn its fallback into a destructive overwrite.
readFailure = true;
assert.deepEqual(Storage.load(key, []), []);
assert.equal(Storage.getStatus().operation, 'read');
assert.equal(Storage.save(key, [{ id: 'new-session-run' }]), false);
assert.equal(values.get(key), original, 'a save after a failed read must not overwrite the old durable record');
assert.equal(Storage.getStatus().pendingCount, 1);
assert.ok(events.some(event => event.type === 'math-storage-status' && event.detail.operation === 'read'));

readFailure = false;
const readRecovery = Storage.retryPending();
assert.equal(readRecovery.ok, true);
assert.equal(readRecovery.saved, 1);
assert.deepEqual(JSON.parse(values.get(key)), [{ id: 'new-session-run' }]);

// A quota failure retains the newest write in memory for an explicit retry.
writeFailure = true;
assert.equal(Storage.save(key, [{ id: 'after-quota' }]), false);
assert.equal(Storage.getStatus().operation, 'write');
assert.equal(Storage.getStatus().pendingCount, 1);
writeFailure = false;
const writeRecovery = Storage.retryPending();
assert.equal(writeRecovery.ok, true);
assert.equal(writeRecovery.saved, 1);
assert.deepEqual(JSON.parse(values.get(key)), [{ id: 'after-quota' }]);

// Corrupt existing JSON is never silently replaced by a fallback save.
values.set(key, '{broken-json');
assert.deepEqual(Storage.load(key, []), []);
assert.equal(Storage.save(key, [{ id: 'must-not-clobber-corrupt-data' }]), false);
assert.equal(Storage.retryPending().ok, false);
assert.equal(values.get(key), '{broken-json');
assert.equal(Storage.getStatus().blockedCount, 1);

console.log('PASS: failed reads block destructive fallback writes; failed writes remain retryable; corrupt records are preserved');
