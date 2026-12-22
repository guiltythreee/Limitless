#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const learner=require('../learner-model.js');
const planner=require('../exercise-planner.js');
const retention=require('../retention-review.js');
const taxonomy=require('../skill-taxonomy.js');
const skill='math.arithmetic.addition.with-carry';
const DAY=24*60*60*1000;
const attempts=[{
  run:'r1',i:1,s:'Addition',t:'adept',r:'wrong',time:8,target:10,ts:5,
  primarySkillId:skill,questionId:'training-prompt-5',questionFamilyId:'math.family.addition.variant-c',
  independent:true,hintCount:0
}];
const assessments=[{
  id:'saved-assessment-1',
  screeningAttempts:[{
    targetSkillId:'math.arithmetic.addition',primarySkillId:skill,
    questionFingerprint:'screen-prompt-1',questionFamilyId:'math.family.addition.variant-a',
    result:'wrong',independent:true,tier:'adept',createdAt:1
  }],
  confirmationResults:[{
    skillId:'math.arithmetic.addition',status:'provisional-concern',
    // The summary is the only durable location for response-level confirmation
    // outcomes; the calibrated model must not invent rows from counts alone.
    responses:[
      {questionId:'confirm-2',questionFamilyId:'math.family.addition.variant-b',primarySkillId:skill,
        result:'wrong',independent:true,tier:'adept',ts:2},
      {questionId:'confirm-3',questionFamilyId:'math.family.addition.variant-a',primarySkillId:skill,
        result:'wrong',independent:true,tier:'adept',ts:3},
      {questionId:'confirm-4',questionFamilyId:'math.family.addition.variant-b',primarySkillId:skill,
        result:'correct',independent:true,tier:'adept',ts:4}
    ],
    correct:1,incorrect:2,questionFingerprints:['confirm-2','confirm-3','confirm-4']
  },{
    skillId:'math.number.fractions',status:'provisional-concern',
    correct:0,incorrect:3,questionFingerprints:['legacy-1','legacy-2','legacy-3']
    // Old summaries have no responses and must not be reverse-engineered.
  }]
}];
let runs=[];
const storage={
  KEYS:{att:'attempts',profile:'profile',assessments:'assessments',runs:'runs'},
  LIMITS:{SKILL_WINDOW:60},
  load(key,fallback){
    if(key==='attempts')return attempts;
    if(key==='assessments')return assessments;
    if(key==='runs')return runs;
    return fallback;
  }
};
const ui={median(values){
  const sorted=values.slice().sort((a,b)=>a-b);
  if(!sorted.length)return 0;
  const m=Math.floor(sorted.length/2);
  return sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2;
}};
const engine={TIERS:[{id:'acolyte'},{id:'scribe'},{id:'adept'},{id:'sage'}],SKILLS:[]};
const window={MathEngine:engine,MathStorage:storage,MathUI:ui,MathLearnerModel:learner,
  MathExercisePlanner:planner,MathSkillTaxonomy:taxonomy,MathRetentionReview:retention};
vm.runInNewContext(fs.readFileSync(require.resolve('../math-coach.js'),'utf8'),
  {window,globalThis:window,module:undefined},{filename:'math-coach.js'});
const rows=window.MathCoach.learningEvidenceRows();
assert.equal(rows.length,5,'training, screening and new response-level confirmation evidence should be combined');
assert.equal(rows.filter(row=>row.run==='assessment:saved-assessment-1').length,4,
  'screening and confirmation responses retain their assessment-session identity');
assert.ok(!rows.some(row=>row.questionId==='legacy-1'),
  'old summary counts/fingerprints without response outcomes must not become synthetic attempts');
const model=window.MathCoach.learnerModel();
const concern=model.skills.find(row=>row.skillId===skill&&row.difficultyBand==='tier:adept');
assert.equal(concern.distinctQuestions,5);
assert.equal(concern.distinctIncorrectQuestions,4);
assert.equal(concern.questionFamilies,3);
assert.equal(concern.status,'provisional-concern',
  'the combined five-prompt, multi-family evidence can support a provisional concern');
const plan=window.MathCoach.buildAdaptivePlan({
  tiers:['acolyte','scribe','adept','sage'],
  availableSkills:['math.arithmetic.addition','math.number.fractions','math.probability.events'],
  defaultTier:'adept',sessionLength:6,now:1000
});
assert.ok(plan&&plan.slots.length===6);
assert.ok(plan.slots.some(slot=>slot.strategy==='remediation'&&slot.skillId===skill),
  'the adaptive planner should consume calibrated assessment + training evidence');
assert.ok(plan.slots.every(slot=>!taxonomy.SKILLS.some(node=>node.parentId===slot.skillId)),
  'adaptive plans must target generator-addressable leaves rather than infer parent or sibling weaknesses');
assert.ok(plan.slots.every(slot=>slot.reason&&slot.evidenceToChange),
  'the plan explains each selection and what evidence changes it');

// A first-use screening miss alone remains a neutral evidence-building prompt.
attempts.length=0;
assessments[0].screeningAttempts=[{
  targetSkillId:'math.arithmetic.addition',primarySkillId:skill,
  questionFingerprint:'single-screening-miss',questionFamilyId:'math.family.addition.variant-a',
  result:'wrong',independent:true,tier:'adept',createdAt:10
}];
assessments[0].confirmationResults=[];
const sparseModel=window.MathCoach.learnerModel();
assert.equal(sparseModel.skills[0].status,'insufficient-evidence');
const sparsePlan=window.MathCoach.buildAdaptivePlan({
  tiers:['acolyte','scribe','adept','sage'],
  availableSkills:['math.arithmetic.addition','math.number.fractions','math.probability.events'],
  defaultTier:'adept',sessionLength:6,now:1000
});
assert.ok(sparsePlan.slots.every(slot=>slot.strategy!=='remediation'),
  'the integrated coach must not prescribe remediation from a single screening miss');
assert.equal(sparseModel.skills[0].sessionCount,0,
  'assessment-only evidence is not counted as a practice session');

// A complete baseline screen may inform diagnosis, but cannot schedule delayed practice.
attempts.length=0;
assessments[0].screeningAttempts=Array.from({length:6},(_,i)=>({
  primarySkillId:'math.arithmetic.division',questionFingerprint:'baseline-'+i,
  questionFamilyId:i%2?'math.family.division.remainder':'math.family.division.exact',
  result:'correct',independent:true,tier:'adept',createdAt:100+i
}));
assessments[0].confirmationResults=[];
const baselineOnlyReview=window.MathCoach.buildRetentionPlan({
  availableSkills:['math.arithmetic'],now:100+6+60*DAY,maxSkills:1
});
assert.equal(baselineOnlyReview.slots.length,0,
  'baseline assessment evidence alone cannot trigger a delayed retention review');

const retentionSkill='math.arithmetic.division';
attempts.splice(0,attempts.length,...Array.from({length:15},(_,i)=>({
  run:'retention-seed',i:i+1,s:'Division',t:'adept',r:'correct',time:8,target:10,
  ts:1000000+i*1000,primarySkillId:retentionSkill,questionId:'retention-seed-'+i,
  questionFamilyId:i%2?'math.family.division.remainder':'math.family.division.exact',
  independent:true,hintCount:0
})));
assessments.splice(0,assessments.length);
runs=[];
const retentionPlan=window.MathCoach.buildRetentionPlan({
  availableSkills:['math.arithmetic'],now:1000000+14000+DAY,
  maxSkills:1
});
assert.ok(retentionPlan&&retentionPlan.slots.length===3,
  'the coach schedules a delayed review only after calibrated demonstrated evidence reaches its first due interval');
assert.ok(retentionPlan.slots.every(slot=>slot.skillId===retentionSkill&&slot.strategy==='retention'));
runs=[{ts:1000000+14000+DAY,retentionReview:{completed:true,skillId:retentionSkill,
  difficultyBand:'tier:adept',stage:0,reviewedAt:1000000+14000+DAY}}];
const beforeNextInterval=window.MathCoach.buildRetentionPlan({
  availableSkills:['math.arithmetic'],now:1000000+14000+8*DAY-1,maxSkills:1
});
assert.equal(beforeNextInterval.slots.length,0,
  'completed retention reviews advance the next check to the seven-day interval');

console.log('PASS: coach combines assessment/training evidence, builds adaptive plans and schedules delayed retention reviews');
