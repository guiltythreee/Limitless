#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const calls=[];
let returnedFamily='family-new';
let returnedPrompt=null;
let shouldThrow=false;
const E={
  TIER_BY_ID:{adept:{index:2},sage:{index:3}},
  TIERS:[{id:'acolyte',index:0},{id:'scribe',index:1},{id:'adept',index:2},{id:'sage',index:3}],
  assessmentQuestion(skillId,tierId,rng,ctx,options){
    calls.push({skillId,tierId,options});
    if(shouldThrow)throw new Error('no targeted variant');
    return{text:'2 + 3',answerText:'5',answer:{n:5,d:1},tier:tierId,target:10,diff:1,
      primarySkillId:skillId,questionFamilyId:returnedFamily,questionFingerprint:returnedPrompt||'fp-'+calls.length};
  },
  nextQuestion(tierId){
    return{text:'general',answerText:'4',answer:{n:4,d:1},tier:tierId,target:10,diff:1,
      primarySkillId:'math.probability.events',questionFamilyId:'general-family',questionFingerprint:'general-fp'};
  },
  makeRng(){return()=>0.5;},
  buildDeck(){return[];},
  strictLimit(){return 0;}
};
const window={MathEngine:E};
let clock=0;
vm.runInNewContext(fs.readFileSync(require.resolve('../run-state.js'),'utf8'),
  {window,globalThis:window,performance:{now(){return ++clock;}}},{filename:'run-state.js'});
const plan={id:'p1',version:1,slots:[
  {position:1,skillId:'math.arithmetic.addition',tierId:'adept',strategy:'transfer',
    requireUnseenFamily:true,excludeFamilyIds:['family-old'],excludeQuestionFingerprints:['old-fp'],
    sourceDifficultyBand:'tier:scribe',sourceStatus:'demonstrated',reason:'Test an unseen family.',evidenceToChange:'More independent evidence.'},
  {position:2,skillId:'math.arithmetic.addition',tierId:'adept',strategy:'transfer',
    requireUnseenFamily:true,excludeFamilyIds:['family-new'],excludeQuestionFingerprints:[],
    reason:'Test a second unseen family.',evidenceToChange:'More independent evidence.'}
]};
window.MathRunState.startRun({modeId:'drill',tierId:'adept',rng:()=>0.5,adaptivePlan:plan,drill:{skills:[],kind:'standard'}});
let q=window.MathRunState.nextQuestion();
assert.equal(window.MathRunState.state().count,2,'adaptive session count follows the selected plan');
assert.equal(q.adaptiveStrategy,'transfer','a genuinely new family remains a transfer question');
assert.equal(q.adaptiveSourceDifficultyBand,'tier:scribe','progression source evidence tier is retained separately');
assert.equal(q.adaptiveSourceStatus,'demonstrated');
assert.equal(q.adaptiveTierRequested,'adept');
assert.equal(q.adaptiveSlotPosition,1);
assert.deepEqual(calls[0].options.excludeFamilyIds,['family-old']);
assert.deepEqual(calls[0].options.excludeQuestionFingerprints,['old-fp']);
window.MathRunState.state().attempts.push({result:'correct'});
returnedFamily='family-new';
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveStrategy,'evidence',
  'if the generator cannot honour the unseen-family constraint, the UI must not claim transfer');
assert.ok(calls[1].options.excludeFamilyIds.includes('family-new'),
  'families used earlier in the session are excluded from later slots');

window.MathRunState.reset();
shouldThrow=true;
window.MathRunState.startRun({modeId:'drill',tierId:'adept',rng:()=>0.5,
  adaptivePlan:{id:'p2',slots:[{position:1,skillId:'math.arithmetic.addition',tierId:'adept',
    strategy:'remediation',requireUnseenFamily:false,excludeFamilyIds:[],excludeQuestionFingerprints:[],
    reason:'Targeted concern.',evidenceToChange:'More varied evidence.'}]},
  drill:{skills:[],kind:'standard'}});
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveStrategy,'evidence','general fallback is never misreported as targeted practice');
assert.equal(q.adaptiveTargetSkillId,null,'general fallback must not be attributed to the planned skill even when the generic generator returns a taxonomy-mapped question');
assert.equal(q.adaptiveSourceStatus,null,'general fallback must not inherit the planned skill evidence status');
assert.equal(q.adaptiveReason.indexOf('general practice')>=0,true);

window.MathRunState.reset();
shouldThrow=false;returnedFamily='family-fresh';returnedPrompt='reused-prompt';
window.MathRunState.startRun({modeId:'drill',tierId:'adept',rng:()=>0.5,
  adaptivePlan:{id:'p3',slots:[
    {position:1,skillId:'math.arithmetic.addition',tierId:'adept',strategy:'remediation',
      requireUnseenFamily:false,excludeFamilyIds:[],excludeQuestionFingerprints:[],reason:'Fresh prompt.',evidenceToChange:'More evidence.'},
    {position:2,skillId:'math.arithmetic.addition',tierId:'adept',strategy:'remediation',
      requireUnseenFamily:false,excludeFamilyIds:[],excludeQuestionFingerprints:[],reason:'Another prompt.',evidenceToChange:'More evidence.'}
  ]},drill:{skills:[],kind:'standard'}});
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveTargetSkillId,'math.arithmetic.addition');
window.MathRunState.state().attempts.push({result:'correct'});
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveStrategy,'evidence','a repeated prompt fingerprint must not be claimed as fresh remediation evidence');
assert.equal(q.adaptiveTargetSkillId,null);
assert.ok(q.adaptiveReason.indexOf('already present')>=0);

window.MathRunState.reset();
returnedFamily='family-retention-new';returnedPrompt='retention-prompt-1';
window.MathRunState.startRun({modeId:'drill',tierId:'adept',rng:()=>0.5,
  adaptivePlan:{id:'retention-1',purpose:'delayed-retention',slots:[{
    position:1,skillId:'math.arithmetic.addition',tierId:'adept',strategy:'retention',
    retentionStage:1,retentionDueAt:123456,retentionEvidenceAt:120000,
    requireUnseenFamily:false,excludeFamilyIds:['family-old'],excludeQuestionFingerprints:['old-prompt'],
    reason:'Delayed check.',evidenceToChange:'A complete varied review advances the interval.'
  }]},drill:{skills:[],kind:'standard'}});
q=window.MathRunState.nextQuestion();
assert.equal(q.adaptiveRetentionStage,1);
assert.equal(q.adaptiveRetentionDueAt,123456);
assert.equal(q.adaptiveRetentionEvidenceAt,120000);
assert.equal(q.adaptiveReviewId,'retention-1');
assert.equal(q.adaptiveTargetSkillId,'math.arithmetic.addition');
\nconsole.log('PASS: run-state executes adaptive slots, excludes repeats and labels generator fallbacks honestly');
