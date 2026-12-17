#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const R=require('../retention-review.js');
const DAY=24*60*60*1000;
const skill='math.arithmetic.addition';
function attempts(start,count,overrides){
  return Array.from({length:count},(_,i)=>Object.assign({
    primarySkillId:skill,t:'adept',questionId:'q-'+i,questionFamilyId:i%2?'family-b':'family-a',
    independent:true,hintCount:0,r:i===2?'wrong':'correct',ts:start+i*1000
  },overrides&&overrides[i]||{}));
}
function model(status){return{skills:[{skillId:skill,difficultyBand:'tier:adept',status:status||'demonstrated'}]};}
const base=Date.UTC(2026,0,1);
const families={[skill]:['family-a','family-b','family-c']};
let plan=R.buildPlan(model(),attempts(base,5),[],{now:base+4000+DAY-1,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'a retention check is not due before the first spacing interval');
plan=R.buildPlan(model(),attempts(base,5),[],{now:base+4000+DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,3,'the first delayed check becomes due after one day');
assert.equal(plan.slots[0].strategy,'retention');
assert.equal(plan.slots[0].skillId,skill);
assert.equal(plan.slots[1].requireUnseenFamily,true,'the middle question explicitly checks a different family');
assert.equal(plan.slots[0].excludeQuestionFingerprints.length,5);
assert.equal(plan.dueSkills[0].stage,0);
const assessmentOnly=attempts(base,5).map(row=>Object.assign({},row,{run:'assessment:baseline'}));
plan=R.buildPlan(model(),assessmentOnly,[],{now:base+60*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'baseline assessment responses cannot establish delayed-practice retention eligibility');
const mixedEvidence=attempts(base,4).concat([
  Object.assign(attempts(base,1,{0:{questionId:'assessment-only-prompt'}})[0],{run:'assessment:baseline'})
]);
plan=R.buildPlan(model(),mixedEvidence,[],{now:base+60*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'assessment answers cannot top up an otherwise insufficient practice evidence base');
plan=R.buildPlan(model('provisional-concern'),attempts(base,5),[],{now:base+60*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'a provisional concern is not scheduled as retention');
plan=R.buildPlan(model(),attempts(base,5,{2:{r:'skip'}}),[],{now:base+60*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'non-scored rows do not count toward the five distinct scored-question evidence base');
const completed=[{ts:base+DAY,retentionReview:{completed:true,skillId:skill,difficultyBand:'tier:adept',stage:0,reviewedAt:base+DAY}}];
plan=R.buildPlan(model(),attempts(base,5),completed,{now:base+DAY+7*DAY-1,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'second check is spaced seven days after a completed first review');
plan=R.buildPlan(model(),attempts(base,5),completed,{now:base+DAY+7*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,3);
assert.equal(plan.dueSkills[0].stage,1);
const refreshed=attempts(base+2*DAY,5);
plan=R.buildPlan(model(),refreshed,completed,{now:base+3*DAY+4000,familyIdsBySkill:families});
assert.equal(plan.dueSkills[0].stage,0,'fresh independent practice restarts the spacing sequence');
assert.equal(plan.dueSkills[0].dueAt,base+3*DAY+4000);
const incomplete=[{ts:base+DAY,retentionReview:{completed:false,skillId:skill,difficultyBand:'tier:adept',stage:0,reviewedAt:base+DAY}}];
plan=R.buildPlan(model(),attempts(base,5),incomplete,{now:base+4000+DAY,familyIdsBySkill:families});
assert.equal(plan.dueSkills[0].stage,0,'an incomplete review does not consume a spacing interval');
const repeated=attempts(base,5).map(row=>Object.assign({},row,{questionId:'same-prompt'}));
plan=R.buildPlan(model(),repeated,[],{now:base+60*DAY,familyIdsBySkill:families});
assert.equal(plan.slots.length,0,'repeated prompt identities cannot establish the five-question evidence base');
plan=R.buildPlan(model(),attempts(base,5),[],{now:base+60*DAY,familyIdsBySkill:{[skill]:['family-a']}});
assert.equal(plan.slots.length,0,'a retention review requires at least two available families');

const archivedReviewAttempts=Array.from({length:3},(_,i)=>({
  primarySkillId:skill,t:'adept',questionId:'review-'+i,
  questionFamilyId:i===1?'family-b':'family-a',independent:true,hintCount:0,r:'correct',
  ts:base+DAY,adaptiveTargetSkillId:skill,adaptiveReviewId:'archived-review',
  adaptiveRetentionStage:0,adaptiveRetentionCompletedAt:base+DAY+5000
}));
plan=R.buildPlan(model(),attempts(base,5).concat(archivedReviewAttempts),[],{
  now:base+DAY+7*DAY+5000,familyIdsBySkill:families
});
assert.equal(plan.dueSkills[0].stage,1,
  'completed spacing survives after the bounded run-summary window drops the run record');
assert.equal(plan.dueSkills[0].dueAt,base+DAY+7*DAY+5000);

console.log('PASS: delayed retention spacing, exact-skill evidence, family breadth and incomplete-review safeguards');
