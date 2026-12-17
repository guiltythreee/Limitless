#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const requests=[];
let questionNumber=0;
function question(skill,family){
  questionNumber++;
  return{
    id:'adaptive-generator',text:'Question '+questionNumber,answer:{n:1,d:1},answerText:'1',
    tier:'adept',target:5,diff:1,primarySkillId:skill,questionFamilyId:family,
    questionFingerprint:'adaptive-fingerprint-'+questionNumber,conceptIds:[skill]
  };
}
const engine={
  TIER_BY_ID:{adept:{index:2},sage:{index:3}},
  assessmentQuestion(skill,tier,rng,ctx,options){
    requests.push({skill,tier,options});
    if(skill==='unavailable')throw new Error('No mapped generator');
    if(skill==='family-repeat')return question(skill,'family-old');
    return question(skill,'family-new-'+questionNumber);
  },
  nextQuestion(tier){return question('general-skill','general-family');},
  strictLimit(){return 0;}
};
const window={MathEngine:engine};
vm.runInNewContext(fs.readFileSync(require.resolve('../run-state.js'),'utf8'),{
  window,performance:{now:()=>1000},Date,Math,module:undefined
},{filename:'run-state.js'});
const plan={id:'plan-test',version:1,slots:[
  {position:1,skillId:'skill-a',tierId:'adept',strategy:'transfer',reason:'Check an unseen family.',
    evidenceToChange:'A varied independent response updates uncertainty.',excludeFamilyIds:['family-old'],
    excludeQuestionFingerprints:['old-prompt'],requireUnseenFamily:true},
  {position:2,skillId:'skill-a',tierId:'adept',strategy:'transfer',reason:'Check a second new family.',
    evidenceToChange:'Independent evidence across families changes the posterior.',excludeFamilyIds:['family-old'],
    excludeQuestionFingerprints:[],requireUnseenFamily:true},
  {position:3,skillId:'family-repeat',tierId:'adept',strategy:'transfer',reason:'Attempt transfer.',
    evidenceToChange:'A genuinely unseen family is required.',excludeFamilyIds:['family-old'],
    excludeQuestionFingerprints:[],requireUnseenFamily:true},
  {position:4,skillId:'unavailable',tierId:'adept',strategy:'remediation',reason:'Targeted remediation.',
    evidenceToChange:'Only exact-skill evidence can update this diagnosis.',excludeFamilyIds:[],
    excludeQuestionFingerprints:[],requireUnseenFamily:false}
]};
const state=window.MathRunState.startRun({
  modeId:'drill',tierId:'adept',penaltyId:'practice',diffId:'normal',factor:0,
  rng:()=>0.5,maxLives:0,drill:{skills:[],weights:{},kind:'standard'},adaptivePlan:plan
});
assert.equal(state.count,4,'adaptive runs use the exact plan length');
let q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveStrategy,'transfer');
assert.equal(q.adaptiveTargetSkillId,'skill-a');
assert.ok(requests[0].options.excludeFamilyIds.includes('family-old'));
assert.ok(requests[0].options.excludeQuestionFingerprints.includes('old-prompt'));
state.attempts.push({});
q=window.MathRunState.nextQuestion();
assert.ok(requests[1].options.excludeFamilyIds.includes('family-new-1'),
  'a family generated earlier in the same session must be excluded from later transfer');
state.attempts.push({});
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveStrategy,'evidence',
  'a repeated family cannot be represented as a successful transfer check');
assert.equal(q.adaptiveTargetSkillId,'family-repeat');
state.attempts.push({});
q=window.MathRunState.nextQuestion();
assert.equal(q.primarySkillId,'general-skill');
assert.equal(q.adaptiveStrategy,'evidence');
assert.equal(q.adaptiveTargetSkillId,null,
  'a general fallback must not be attributed to the unavailable target skill');
assert.equal(q.adaptiveSlotPosition,4);
console.log('PASS: adaptive run slot selection, family/prompt exclusion and safe evidence fallbacks');
