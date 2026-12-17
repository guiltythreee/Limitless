#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const html=fs.readFileSync(require.resolve('../index.html'),'utf8');
const game=fs.readFileSync(require.resolve('../game.js'),'utf8');
const runState=fs.readFileSync(require.resolve('../run-state.js'),'utf8');
const learnerScript=html.indexOf('src="learner-model.js"');
const plannerScript=html.indexOf('src="exercise-planner.js"');
const coachScript=html.indexOf('src="math-coach.js"');
assert.ok(learnerScript>=0&&plannerScript>learnerScript&&coachScript>plannerScript,
  'the learner model and planner must load before MathCoach');
assert.match(html,/id="adaptive-entry"/);
assert.match(html,/id="adaptive-plan-summary"/);
assert.match(html,/id="adaptive-plan-preview"/);
assert.match(html,/id="btn-adaptive-start"/);
assert.match(game,/function buildAdaptivePlan\(\)/);
assert.match(game,/function renderAdaptivePlan\(\)/);
assert.match(game,/function startAdaptiveSession\(\)/);
assert.match(game,/adaptiveStrategy:q\.adaptiveStrategy/);
assert.match(game,/adaptivePlanId:r\.adaptivePlan\?r\.adaptivePlan\.id/);
assert.match(runState,/adaptivePlan: adaptivePlan/);
assert.match(runState,/E\.assessmentQuestion\(slot\.skillId/);
assert.match(runState,/slot\.requireUnseenFamily/);
console.log('PASS: adaptive practice UI, module load order, session wiring and persisted evidence metadata');
