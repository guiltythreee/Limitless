#!/usr/bin/env node
'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Storage=require('../storage.js');

const values=new Map();
const adapter={
  getItem(key){return values.has(key)?values.get(key):null;},
  setItem(key,value){values.set(key,String(value));},
  removeItem(key){values.delete(key);},
  key(index){return Array.from(values.keys())[index]||null;},
  get length(){return values.size;}
};
Storage.setLocalAdapter(adapter);

const review={
  version:1,skillId:'math.arithmetic.addition',difficultyBand:'tier:adept',
  stage:1,dueAt:1767225600000,evidenceAt:1767139200000,
  reviewedAt:1767225700000,completed:true,distinctQuestions:3,questionFamilies:2
};
const run={
  id:'retention-run-1',ts:1767225600000,mode:'drill',tier:'adept',
  retentionReview:review
};
const attempt={
  run:'retention-run-1',i:1,questionId:'fresh-retention-prompt-2',
  questionFamilyId:'family-b',primarySkillId:'math.arithmetic.addition',
  t:'adept',r:'correct',independent:true,hintCount:0,
  adaptiveStrategy:'retention',adaptiveTargetSkillId:'math.arithmetic.addition',
  adaptiveRetentionStage:1,adaptiveRetentionDueAt:review.dueAt,
  adaptiveRetentionEvidenceAt:review.evidenceAt,adaptiveReviewId:'math-retention-review-1',
  adaptiveRetentionCompletedAt:review.reviewedAt
};

assert.equal(Storage.save(Storage.KEYS.runs,[run]),true);
assert.equal(Storage.save(Storage.KEYS.att,[attempt]),true);
const persistedRuns=Storage.load(Storage.KEYS.runs,[]);
const persistedAttempts=Storage.load(Storage.KEYS.att,[]);
assert.deepEqual(persistedRuns[0].retentionReview,review,
  'the storage adapter preserves the completed review summary');
assert.equal(persistedAttempts[0].adaptiveReviewId,attempt.adaptiveReviewId);
assert.equal(persistedAttempts[0].adaptiveRetentionCompletedAt,review.reviewedAt);

const progressFile={
  app:'limitless-math',version:2,runs:persistedRuns,attempts:persistedAttempts,
  assessments:[],assessmentDraft:null,meta:{}
};
const decoded=JSON.parse(JSON.stringify(progressFile));
assert.equal(Storage.isValidProgressFile(decoded),true,
  'the current progress-file validator accepts retention records without a format migration');
assert.deepEqual(decoded.runs[0].retentionReview,review);
assert.deepEqual(decoded.attempts[0],attempt,
  'JSON export/import serialization preserves every additive retention field');

const legacyProgress={app:'limitless-math',version:1,runs:[{id:'legacy-run',ts:1}],attempts:[]};
assert.equal(Storage.isValidProgressFile(legacyProgress),true,
  'older progress files remain valid without retention metadata');
assert.equal(Object.keys(Storage.KEYS).some(key=>/retention/i.test(key)),false,
  'retention does not introduce a separate storage key');
assert.equal(Storage.LIMITS.MAX_RUNS,500,'run summaries retain the existing bounded-history limit');
assert.equal(Storage.LIMITS.MAX_ATTEMPTS,5000,'attempt history retains the existing bounded-history limit');

const game=fs.readFileSync(path.join(__dirname,'..','game.js'),'utf8');
assert.ok(game.includes('runs: load(KEY_RUNS, []), attempts: load(KEY_ATT, [])'),
  'the export path serializes the existing complete run and attempt records');
assert.ok(game.includes('runs.push(x)')&&game.includes('atts.push(x)'),
  'the import path retains complete source records instead of projecting away optional fields');
assert.ok(game.includes('adaptiveRetentionCompletedAt:runRecord.retentionReview'),
  'completed review markers are attached to existing attempts');
assert.ok(game.includes('runRecord.retentionReview={version:1'),
  'completed review summaries are attached to existing run records');

console.log('PASS: retention metadata survives storage, progress JSON round-trip and additive import/export without a new key');
