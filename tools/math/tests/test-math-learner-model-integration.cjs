#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
let attempts=[];
let assessments=[];
const storage={KEYS:{att:'attempts',profile:'profile',assessments:'assessments',runs:'runs'},LIMITS:{SKILL_WINDOW:60},load(key,fallback){return key==='attempts'?attempts:(key==='assessments'?assessments:fallback);}};
const ui={median(values){const sorted=values.slice().sort((a,b)=>a-b);if(!sorted.length)return 0;const m=Math.floor(sorted.length/2);return sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2;}};
const window={MathEngine:{TIERS:[{id:'adept'}]},MathStorage:storage,MathUI:ui,MathSkillTaxonomy:{SKILLS:[{id:'math.arithmetic.addition.with-carry'}],getSkill(){return null;}}};
vm.runInNewContext(fs.readFileSync(require.resolve('../learner-model.js'),'utf8'),{window,globalThis:window,module:undefined},{filename:'learner-model.js'});
vm.runInNewContext(fs.readFileSync(require.resolve('../exercise-planner.js'),'utf8'),{window,globalThis:window,module:undefined},{filename:'exercise-planner.js'});
window.MathExercisePlanner=window.MathExercisePlanner||globalThis.MathExercisePlanner;
vm.runInNewContext(fs.readFileSync(require.resolve('../math-coach.js'),'utf8'),{window,globalThis:window,module:undefined},{filename:'math-coach.js'});
const skill='math.arithmetic.addition.with-carry';
window.MathSkillTaxonomy.SKILLS[0].id=skill;
attempts=Array.from({length:8},(_,i)=>({primarySkillId:skill,questionFamilyId:i%2?'family-b':'family-a',
  questionId:'stable-prompt-'+i,questionInstanceId:'run-'+i,r:i<5?'wrong':'correct',
  independent:true,hintCount:0,t:'adept',time:8,target:10,effectiveTarget:10,ts:i+1}));
const result=window.MathCoach.learnerModel();
assert.equal(result.version,1);
assert.equal(result.skills.length,1);
assert.equal(result.skills[0].status,'provisional-concern');
assert.equal(window.MathCoach.analyse().length,0,
  'legacy skill summaries remain unchanged; the calibrated model is additive and taxonomy-specific');
console.log('PASS: existing coach exposes the calibrated learner model without changing legacy summaries');

attempts=[];
assessments=[{
  id:'math-assessment-integration',
  screeningAttempts:[{
    primarySkillId:skill,targetSkillId:'math.arithmetic.addition',
    questionFingerprint:'screening-prompt',questionFamilyId:'family-a',
    result:'wrong',independent:true,tier:'adept',createdAt:10
  }],
  confirmationResults:[{
    skillId:'math.arithmetic.addition',
    responses:Array.from({length:6},(_,i)=>({
      primarySkillId:skill,questionId:'confirmation-'+i,
      questionFingerprint:'confirmation-'+i,
      questionFamilyId:i%2?'family-b':'family-a',
      result:i<4?'wrong':'correct',independent:true,hintCount:0,
      tier:'adept',ts:20+i
    }))
  }]
}];
const assessmentRows=window.MathCoach.learningEvidenceRows();
assert.equal(assessmentRows.length,7,
  'screening plus all cumulative confirmation responses must enter the evidence stream');
const assessmentModel=window.MathCoach.learnerModel();
const assessmentSkill=assessmentModel.skills.find(row=>row.skillId===skill);
assert.ok(assessmentSkill,'assessment evidence must reach the calibrated learner model');
assert.equal(assessmentSkill.distinctQuestions,7,
  'the learner model must count each distinct screening/confirmation prompt once');
assert.equal(assessmentSkill.questionFamilies,2,
  'the learner model must retain question-family breadth from confirmation responses');
console.log('PASS: screening and cumulative confirmation responses reach calibrated learner evidence');

const adaptivePlan=window.MathCoach.buildAdaptivePlan({
  availableSkills:[skill],
  familyIdsBySkill:{[skill]:['family-a','family-b']},
  tiers:['adept'],
  now:1000
});
assert.ok(adaptivePlan&&adaptivePlan.slots.length,
  'assessment evidence should produce an adaptive practice plan');
assert.ok(adaptivePlan.slots.some(slot=>slot.skillId===skill&&slot.strategy==='remediation'),
  'sufficient assessment evidence should inform a targeted provisional-remediation plan');


