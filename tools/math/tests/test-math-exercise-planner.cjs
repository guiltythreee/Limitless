#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const planner=require('../exercise-planner.js');
const tiers=['acolyte','scribe','adept','sage','archmage'];
function record(skillId,band,status,overrides={}){
  return Object.assign({skillId,difficultyBand:'tier:'+band,status,distinctQuestions:8,
    distinctIncorrectQuestions:0,questionFamilies:2,accuracy:0.9,
    posterior:{mean:0.85,probabilityBelowWeaknessThreshold:0.05,credibleInterval90:[0.7,0.96]}},overrides);
}
function attempt(skill,family,prompt,ts=1){
  return{primarySkillId:skill,questionFamilyId:family,questionId:prompt,r:'correct',result:'correct',independent:true,ts};
}
const weak='math.arithmetic.addition.with-carry';
const strong='math.number.fractions';
const uncertain='math.probability.events';
const familyMap={
  [weak]:['f1','f2','f3'],
  [strong]:['s1','s2','s3'],
  [uncertain]:['u1','u2','u3']
};
let plan=planner.buildPlan({skills:[record(weak,'adept','insufficient-evidence',{
  distinctQuestions:1,distinctIncorrectQuestions:1,questionFamilies:1,accuracy:0,
  posterior:{mean:0.4,probabilityBelowWeaknessThreshold:0.7,credibleInterval90:[0.1,0.8]}
})]},[
  {primarySkillId:weak,questionFamilyId:'f1',questionId:'only-miss',r:'wrong',result:'wrong',independent:true,ts:10}
],{tiers,availableSkills:[weak],familyIdsBySkill:familyMap,defaultTier:'adept',now:1000});
assert.ok(plan.slots.every(slot=>slot.strategy!=='remediation'),
  'one miss and one prompt must never create a remediation prescription');
assert.ok(plan.slots.some(slot=>slot.strategy==='evidence'),
  'sparse evidence should create a neutral evidence-building exercise');

const concern=record(weak,'adept','provisional-concern',{
  distinctQuestions:8,distinctIncorrectQuestions:5,questionFamilies:2,accuracy:0.375,
  posterior:{mean:0.4375,probabilityBelowWeaknessThreshold:0.96,credibleInterval90:[0.2,0.7]}
});
const uncertainRecord=record(uncertain,'scribe','uncertain',{
  distinctQuestions:7,distinctIncorrectQuestions:3,questionFamilies:2,accuracy:0.57,
  posterior:{mean:0.5,probabilityBelowWeaknessThreshold:0.6,credibleInterval90:[0.2,0.8]}
});
const demonstrated=record(strong,'scribe','demonstrated',{
  distinctQuestions:10,distinctIncorrectQuestions:0,questionFamilies:3,accuracy:1,
  posterior:{mean:0.9,probabilityBelowWeaknessThreshold:0.01,credibleInterval90:[0.78,0.99]}
});
const history=[
  attempt(weak,'f1','old-1',1),attempt(weak,'f2','old-2',2),
  attempt(uncertain,'u1','old-3',3),attempt(uncertain,'u2','old-4',4),
  attempt(strong,'s1','old-5',5),attempt(strong,'s2','old-6',6)
];
plan=planner.buildPlan({skills:[concern,uncertainRecord,demonstrated]},history,{
  tiers,availableSkills:[weak,strong,uncertain,'math.arithmetic.addition','math.arithmetic.subtraction','math.arithmetic.multiplication','math.arithmetic.division','math.number.decimals','math.number.fractions'],familyIdsBySkill:familyMap,defaultTier:'adept',now:1000,sessionLength:12
});
assert.equal(plan.slots.length,12,'a full session should fill its requested slot count');
assert.equal(plan.slots[0].strategy,'transfer',
  'transfer slots are scheduled before other strategies consume unused families');
assert.ok(plan.slots.some(slot=>slot.strategy==='remediation'&&slot.skillId===weak),
  'only a calibrated provisional concern receives remediation');
assert.ok(plan.slots.some(slot=>slot.strategy==='transfer'&&slot.skillId===weak&&slot.requireUnseenFamily),
  'a concern also receives a transfer check when a new family exists');
assert.ok(plan.slots.some(slot=>slot.strategy==='transfer'&&slot.skillId===uncertain),
  'mixed evidence is tested with transfer rather than diagnosed as weakness');
assert.ok(plan.slots.some(slot=>slot.strategy==='maintenance'&&slot.skillId===strong),
  'demonstrated competence receives maintenance');
assert.ok(plan.slots.some(slot=>slot.strategy==='progression'&&slot.skillId===strong&&slot.tierId==='adept'),
  'demonstrated lower-tier competence may sample the adjacent higher tier');
const progressionSlot=plan.slots.find(slot=>slot.strategy==='progression'&&slot.skillId===strong);
assert.equal(progressionSlot.sourceDifficultyBand,'tier:scribe');
assert.equal(progressionSlot.difficultyBand,'tier:adept',
  'progression slot must distinguish the demonstrated source tier from the target tier');
assert.ok(plan.skillPlans.every(skillPlan=>Array.isArray(skillPlan.details)&&skillPlan.details.length>0),
  'grouped skill explanations must retain the rationale for each selected strategy');
assert.ok(plan.slots.every(slot=>slot.reason&&slot.evidenceToChange),
  'every selected exercise explains why it was selected and what evidence changes the decision');
assert.ok(plan.slots.every(slot=>(plan.slots.filter(other=>other.skillId===slot.skillId).length)<=3),
  'one skill cannot dominate the session');
const weakTransfer=plan.slots.find(slot=>slot.strategy==='transfer'&&slot.skillId===weak);
assert.deepEqual(weakTransfer.excludeFamilyIds.slice().sort(),['f1','f2'],
  'transfer slots exclude recently used families for that skill');
const weakRemediation=plan.slots.find(slot=>slot.strategy==='remediation'&&slot.skillId===weak);
assert.deepEqual(weakRemediation.excludeFamilyIds.slice().sort(),['f1','f2'],
  'remediation also prefers fresh families without claiming a transfer check');
assert.ok(plan.summary.message.includes('tests transfer'),
  'the summary names transfer only when transfer slots are actually present');

const higherConcern=record(strong,'adept','provisional-concern',{
  distinctQuestions:8,distinctIncorrectQuestions:5,questionFamilies:2,accuracy:0.375,
  posterior:{mean:0.4375,probabilityBelowWeaknessThreshold:0.96,credibleInterval90:[0.2,0.7]}
});
plan=planner.buildPlan({skills:[demonstrated,higherConcern]},history,{
  tiers,availableSkills:[strong],familyIdsBySkill:familyMap,defaultTier:'adept',now:1000
});
assert.ok(!plan.slots.some(slot=>slot.strategy==='progression'&&slot.tierId==='adept'),
  'a concern already present at the next tier must not trigger further progression');

plan=planner.buildPlan({skills:[]},[],{
  tiers,availableSkills:['math.arithmetic.addition','math.number.fractions','math.probability.events'],
  familyIdsBySkill:familyMap,defaultTier:'adept',now:1000,sessionLength:6
});
assert.equal(plan.slots.length,6);
assert.ok(plan.slots.every(slot=>slot.strategy==='evidence'),
  'a learner with no history receives neutral sampling, never invented weakness labels');

const first=planner.buildPlan({skills:[concern,uncertainRecord,demonstrated]},history,{
  tiers,availableSkills:[weak,strong,uncertain],familyIdsBySkill:familyMap,defaultTier:'adept',now:1000,sessionLength:12
});
const second=planner.buildPlan({skills:[concern,uncertainRecord,demonstrated]},history,{
  tiers,availableSkills:[weak,strong,uncertain],familyIdsBySkill:familyMap,defaultTier:'adept',now:1000,sessionLength:12
});
assert.deepEqual(first.slots.map(x=>[x.strategy,x.skillId,x.tierId]),second.slots.map(x=>[x.strategy,x.skillId,x.tierId]),
  'same evidence and options must produce the same plan');


const learner=require('../learner-model.js');
const scoredRows=[];
for(let i=0;i<10;i++){
  scoredRows.push({
    primarySkillId:weak,questionFamilyId:i%2?'f2':'f1',questionId:'recent-'+i,
    r:i<4?'wrong':'correct',result:i<4?'wrong':'correct',independent:true,hintCount:0,
    t:'adept',ts:100+i
  });
}
const calibratedModel=learner.evaluate(scoredRows);
assert.equal(calibratedModel.skills[0].status,'uncertain',
  'mixed independent evidence should remain uncertain rather than become a weakness label');
const recentOptions={tiers,availableSkills:[weak],familyIdsBySkill:{[weak]:['f1','f2','f3']},
  defaultTier:'adept',now:1000,sessionLength:8};
const mixedPlan=planner.buildPlan(calibratedModel,scoredRows,recentOptions);
assert.ok(mixedPlan.slots.some(slot=>slot.strategy==='transfer'),
  'an unused mapped family should be available for transfer');
const assistedRows=scoredRows.concat([{
  primarySkillId:weak,questionFamilyId:'f3',questionId:'assisted-family-c',
  r:'wrong',result:'wrong',independent:false,hintCount:1,t:'adept',ts:120
},{
  primarySkillId:weak,questionFamilyId:'f3',questionId:'skipped-family-c',
  r:'skip',result:'skip',independent:true,hintCount:0,t:'adept',ts:121
},{
  primarySkillId:weak,questionFamilyId:'f3',questionId:'timeout-family-c',
  r:'timeout',result:'timeout',independent:true,hintCount:0,t:'adept',ts:122
}]);
const assistedPlan=planner.buildPlan(learner.evaluate(assistedRows),assistedRows,recentOptions);
assert.ok(assistedPlan.slots.some(slot=>slot.strategy==='transfer'),
  'assisted answers, skips and timeouts must not consume an unseen family');
const independentRows=scoredRows.concat([{
  primarySkillId:weak,questionFamilyId:'f3',questionId:'independent-family-c',
  r:'wrong',result:'wrong',independent:true,hintCount:0,t:'adept',ts:123
}]);
const independentPlan=planner.buildPlan(learner.evaluate(independentRows),independentRows,recentOptions);
assert.equal(independentPlan.summary.counts.transfer,0,
  'a family with independent scored evidence is no longer unseen');

// Delayed retrieval is scheduled from existing run history, never from an
// assessment-only profile or a single unvaried question.
const DAY=24*60*60*1000,base=100*DAY;
const retentionHistory=Array.from({length:8},(_,i)=>({
  run:i<4?'learning-session-a':'learning-session-b',ts:base+i*1000,
  primarySkillId:strong,questionFamilyId:i%2?'s2':'s1',questionId:'learn-'+i,
  t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0
}));
const retentionModel=learner.evaluate(retentionHistory);
assert.equal(retentionModel.skills[0].status,'demonstrated');
const assessmentOnly=retentionHistory.map(row=>({...row,run:'assessment:baseline'}));
assert.equal(planner.retentionDue(learner.evaluate(assessmentOnly),assessmentOnly,base+DAY*10,
  { [strong]:['s1','s2','s3'] }).length,0,
  'a baseline assessment alone must not schedule a training retention check');
assert.equal(retentionModel.skills[0].sessionCount,2);
const retentionOptions={tiers,availableSkills:[strong],familyIdsBySkill:{[strong]:['s1','s2','s3']},
  defaultTier:'scribe',now:base+DAY/2,sessionLength:12};
let retentionPlan=planner.buildPlan(retentionModel,retentionHistory,retentionOptions);
assert.equal(retentionPlan.retentionDue.length,0,'retention is not due before the first spacing interval');
retentionOptions.now=base+DAY+7001;
retentionPlan=planner.buildPlan(retentionModel,retentionHistory,retentionOptions);
const retentionSlots=retentionPlan.slots.filter(slot=>slot.strategy==='retention');
assert.equal(retentionSlots.length,2,'a due retention check uses two questions');
assert.equal(new Set(retentionSlots.map(slot=>slot.includeFamilyIds[0])).size,2,
  'a retention check revisits two different previously encountered families');
assert.ok(retentionSlots.every(slot=>slot.requireKnownFamily&&slot.includeFamilyIds.length===1),
  'each delayed check is constrained to one known family');
assert.ok(retentionPlan.retentionDue[0].dueAt===base+DAY+7000);
assert.ok(retentionSlots.every(slot=>slot.excludeQuestionFingerprints.length===8),
  'retention questions must exclude every previously displayed prompt for that skill and tier');

const successfulRetention=retentionHistory.concat([
  {run:'retention-session-1',ts:base+DAY+1,primarySkillId:strong,questionFamilyId:'s1',
    questionId:'retention-new-1',t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong},
  {run:'retention-session-1',ts:base+DAY+2,primarySkillId:strong,questionFamilyId:'s2',
    questionId:'retention-new-2',t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong}
]);
const afterSuccessModel=learner.evaluate(successfulRetention);
retentionOptions.now=base+DAY*3;
assert.equal(planner.retentionDue(afterSuccessModel,successfulRetention,retentionOptions.now,retentionOptions.familyIdsBySkill).length,0,
  'a successful two-family retrieval check advances the next interval to three days');
retentionOptions.now=base+DAY*4+8000;
const advancedDue=planner.retentionDue(afterSuccessModel,successfulRetention,retentionOptions.now,retentionOptions.familyIdsBySkill);
assert.equal(advancedDue.length,1);
assert.equal(advancedDue[0].stage,1);
assert.equal(advancedDue[0].intervalMs,3*DAY);

const failedRetention=retentionHistory.concat([
  {run:'retention-session-fail',ts:base+DAY+1,primarySkillId:strong,questionFamilyId:'s1',
    questionId:'retention-fail-1',t:'scribe',r:'wrong',result:'wrong',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong},
  {run:'retention-session-fail',ts:base+DAY+2,primarySkillId:strong,questionFamilyId:'s2',
    questionId:'retention-fail-2',t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong}
]);
const failedModel=learner.evaluate(failedRetention);
retentionOptions.now=base+DAY*2+8000;
const retryDue=planner.retentionDue(failedModel,failedRetention,retentionOptions.now,retentionOptions.familyIdsBySkill);
assert.equal(retryDue.length,1);
assert.equal(retryDue[0].stage,0,'a mixed retention check resets spacing but does not itself diagnose weakness');

const oneFamilyRetention=retentionHistory.concat([
  {run:'retention-session-one-family',ts:base+DAY+1,primarySkillId:strong,questionFamilyId:'s1',
    questionId:'retention-one-1',t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong},
  {run:'retention-session-one-family',ts:base+DAY+2,primarySkillId:strong,questionFamilyId:'s1',
    questionId:'retention-one-2',t:'scribe',r:'correct',result:'correct',independent:true,hintCount:0,
    adaptiveStrategy:'retention',adaptiveTargetSkillId:strong}
]);
const oneFamilyModel=learner.evaluate(oneFamilyRetention);
retentionOptions.now=base+DAY*3;
const oneFamilyDue=planner.retentionDue(oneFamilyModel,oneFamilyRetention,retentionOptions.now,retentionOptions.familyIdsBySkill);
assert.equal(oneFamilyDue[0].stage,0,'two prompts from one family cannot advance the retention interval');

console.log('PASS: adaptive planning and spaced retention across sessions, with two-family retrieval safeguards');
