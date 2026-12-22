#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const model=require('../learner-model.js');
let seq=0;
function row(skill,family,correct,band='tier:adept',extra={}){
  seq++;
  return Object.assign({primarySkillId:skill,questionFamilyId:family,questionId:'prompt-'+seq,
    questionInstanceId:'run-'+seq,r:correct?'correct':'wrong',independent:true,hintCount:0,
    t:band.slice(5),time:correct?18:5,target:10,effectiveTarget:10,ts:seq},extra);
}
function state(rows,skill,band='tier:adept'){
  return model.evaluate(rows).skills.find(x=>x.skillId===skill&&x.difficultyBand===band);
}
const skill='math.arithmetic.addition.with-carry';
let rows=[row(skill,'family-a',false)];
assert.equal(state(rows,skill).status,'insufficient-evidence','one unusual failure cannot diagnose a weakness');
rows=Array.from({length:8},(_,i)=>row(skill,i%2?'family-b':'family-a',i!==0));
assert.equal(state(rows,skill).status,'uncertain','one miss among otherwise correct varied prompts is inconclusive, not a weakness');
rows=Array.from({length:8},(_,i)=>row(skill,i%2?'family-b':'family-a',i>=5));
assert.equal(state(rows,skill).status,'provisional-concern','repeated independent failures across two families should surface a provisional concern');
assert.equal(state(rows,skill).questionFamilies,2);
const repeat=row(skill,'family-a',false);
rows=[repeat,...Array.from({length:12},()=>Object.assign({},repeat,{questionInstanceId:'retry-'+(++seq)}))];
assert.equal(state(rows,skill).distinctQuestions,1,'same displayed prompt repeated under new attempt IDs counts once');
assert.equal(state(rows,skill).status,'insufficient-evidence');
rows=Array.from({length:10},(_,i)=>row(skill,i%2?'family-b':'family-a',true,'tier:adept'));
rows.push(...Array.from({length:8},(_,i)=>row(skill,i%2?'family-b':'family-a',false,'tier:abyss')));
assert.equal(state(rows,skill,'tier:adept').status,'demonstrated','hard-tier failures must not erase lower-tier competence');
assert.equal(state(rows,skill,'tier:abyss').status,'provisional-concern','higher-tier evidence remains local to its difficulty band');
rows=Array.from({length:10},(_,i)=>row(skill,i%2?'family-b':'family-a',true,'tier:adept',{time:30,target:10,effectiveTarget:10}));
assert.equal(state(rows,skill).status,'demonstrated','slow accurate work is competence evidence, not conceptual weakness');
assert.ok(state(rows,skill).pace.medianTargetRatio>1,'pace is reported separately from conceptual accuracy');
const sessionRows=[
  row(skill,'family-a',true,'tier:adept',{run:'practice-a',ts:1000}),
  row(skill,'family-b',true,'tier:adept',{run:'practice-a',ts:1100}),
  row(skill,'family-a',true,'tier:adept',{run:'practice-b',ts:2000})
];
const longitudinal=state(sessionRows,skill);
assert.equal(longitudinal.sessionCount,2,'distinct practice runs are counted as separate sessions');
assert.equal(longitudinal.firstSeenAt,1000,'the model retains the first practice timestamp');
assert.equal(longitudinal.lastSeenAt,2000,'the model retains the latest practice timestamp');
const withAssessment=sessionRows.concat([
  row(skill,'family-a',true,'tier:adept',{run:'assessment:baseline',ts:500})
]);
const practiceOnly=state(withAssessment,skill);
assert.equal(practiceOnly.sessionCount,2,'baseline assessments do not inflate practice session count');
assert.equal(practiceOnly.firstSeenAt,1000,'assessment timestamps do not replace the first practice timestamp');
assert.equal(practiceOnly.lastSeenAt,2000,'assessment timestamps do not replace the latest practice timestamp');
rows=Array.from({length:10},(_,i)=>row(skill,i%2?'family-b':'family-a',false,'tier:adept',{independent:false,hintCount:1}));
assert.equal(model.evaluate(rows).evidenceQuestions,0,'assisted answers are excluded');
rows=[...Array.from({length:8},(_,i)=>row(skill,i%2?'family-b':'family-a',i>=5)),
  row('math.arithmetic.subtraction.with-borrow','sub-family-a',true),
  row('math.arithmetic.subtraction.with-borrow','sub-family-b',true)];
assert.equal(state(rows,skill).status,'provisional-concern');
assert.equal(state(rows,'math.arithmetic.subtraction.with-borrow').status,'insufficient-evidence',
  'evidence must not leak into sibling skills');
const skipped=row(skill,'family-a',false);skipped.r='skip';
const timed=row(skill,'family-a',false);timed.r='timeout';
assert.equal(model.evaluate([skipped,timed]).evidenceQuestions,0,'skips and timeouts are not conceptual errors');
assert.ok(model.betaCdf(0.65,2,2)>0&&model.betaCdf(0.65,2,2)<1);
assert.ok(Math.abs(model.betaCdf(0.65,2,2)-(3*Math.pow(0.65,2)-2*Math.pow(0.65,3)))<1e-10,
  'regularized beta CDF should match the closed-form Beta(2,2) result');
assert.ok(Math.abs(model.betaQuantile(0.5,2,2)-0.5)<1e-10,
  'symmetric Beta(2,2) median should be 0.5');

function seeded(seed){let x=seed>>>0;return()=>{x=(1664525*x+1013904223)>>>0;return x/4294967296;};}
function simulatedRate(trueAccuracy,seed,count=1000){
  const random=seeded(seed);let concerns=0;
  for(let learner=0;learner<count;learner++){
    const sample=Array.from({length:12},(_,i)=>row(skill,i%2?'family-b':'family-a',random()<trueAccuracy));
    if(state(sample,skill).status==='provisional-concern')concerns++;
  }
  return concerns/count;
}
const strongFalsePositive=simulatedRate(0.9,7123);
const weakDetection=simulatedRate(0.45,9917);
assert.ok(strongFalsePositive<0.01,'simulation should keep false weakness labels rare for strong learners');
assert.ok(weakDetection>0.15,'simulation should detect a meaningful share of consistently weak learners after 12 varied questions');
console.log('CALIBRATION n=12 strong_false_positive='+strongFalsePositive.toFixed(3)+' weak_detection='+weakDetection.toFixed(3));
console.log('PASS: calibrated learner model evidence, uncertainty, difficulty isolation and safeguards');
