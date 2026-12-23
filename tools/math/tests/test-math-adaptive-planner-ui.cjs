#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require.resolve('../index.html'),'utf8');
const game=fs.readFileSync(require.resolve('../game.js'),'utf8');
const coach=fs.readFileSync(require.resolve('../math-coach.js'),'utf8');
const runState=fs.readFileSync(require.resolve('../run-state.js'),'utf8');
const assessment=fs.readFileSync(require.resolve('../assessment.js'),'utf8');
const storage=fs.readFileSync(require.resolve('../storage.js'),'utf8');
assert.ok(html.includes('id="adaptive-plan-panel"'));
assert.ok(html.includes('id="adaptive-plan-summary"'));
assert.ok(html.includes('id="adaptive-plan-slots"'));
assert.ok(html.includes('id="btn-adaptive-plan"'));
assert.ok(html.includes('<details class="adaptive-plan-details">'),
  'the full skill breakdown must be progressively disclosed');
assert.ok(html.indexOf('id="btn-adaptive-plan"') < html.indexOf('id="adaptive-plan-slots"'),
  'the primary practice action must appear before secondary detail');
assert.ok(html.includes('id="retention-review-panel"'));
assert.ok(html.includes('id="retention-review-summary"'));
assert.ok(html.includes('id="btn-retention-review"'));
assert.ok(html.indexOf('retention-review.js')<html.indexOf('math-coach.js'));
assert.ok(html.indexOf('exercise-planner.js')<html.indexOf('math-coach.js'));
assert.ok(html.indexOf('math-coach.js')<html.indexOf('game.js'));
assert.ok(game.includes('function renderAdaptivePlan()'));
assert.ok(game.includes('function startAdaptivePlan()'));
assert.ok(game.includes("addEventListener('click',startAdaptivePlan)"));
assert.ok(game.includes('function renderRetentionReview()'));
assert.ok(game.includes('function startRetentionReview()'));
assert.ok(game.includes("addEventListener('click',startRetentionReview)"));
assert.ok(game.includes('runRecord.retentionReview'));
assert.ok(game.includes('adaptiveRetentionStage:a.adaptiveRetentionStage'));
assert.ok(!game.includes('detail.reason') && !game.includes('detail.evidenceToChange') &&
  !game.includes('Evidence that changes this decision'),
  'internal planner rationale and evidence thresholds must not be exposed in the learner UI');
assert.match(game, /Your answers will guide what you practise next/,
  'the learner-facing summary should explain the immediate benefit in plain language');
assert.ok(game.includes('plan.slots.filter(function(slot){return slot.skillId===row.skillId;}).length'),
  'the optional breakdown should show actual question counts per skill');
assert.ok(game.includes('adaptivePlan: adaptivePlan'));
assert.ok(game.includes('adaptiveStrategy:a.adaptiveStrategy'));
assert.ok(game.includes('adaptiveSourceDifficultyBand:a.adaptiveSourceDifficultyBand'));
assert.ok(game.includes('adaptiveSourceStatus:a.adaptiveSourceStatus'));
assert.ok(game.includes('adaptiveSlotPosition:a.adaptiveSlotPosition'));
assert.ok(game.includes('renderAdaptivePlan();'));
assert.ok(coach.includes('function learningEvidenceRows()'));
assert.ok(coach.includes('session.confirmationResults'));
assert.ok(coach.includes('summary.responses'));
assert.ok(coach.includes('function buildAdaptivePlan(options)'));
assert.ok(coach.includes('function buildRetentionPlan(options)'));
assert.ok(coach.includes('var trainingRows=rows.filter'));
assert.ok(coach.includes('R.buildPlan(planningModel,trainingRows,runs'));
assert.ok(runState.includes('E.assessmentQuestion(slot.skillId,slot.tierId'));
assert.ok(runState.includes('slot.requireUnseenFamily'));
assert.ok(runState.includes('adaptiveStrategy=strategy'));
assert.ok(runState.includes('q.adaptiveReviewId=targeted&&newPrompt'));
assert.ok(assessment.includes('responses:responses'));
assert.ok(!storage.includes('adaptivePlan:'),
  'adaptive plans must reuse existing attempt/run records, not add a competing persistence key');
console.log('PASS: adaptive plan UI, evidence wiring, generator execution and additive persistence contract');
