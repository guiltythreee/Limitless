'use strict';
const assert=require('node:assert/strict');
global.MathSkillTaxonomy=require('../skill-taxonomy.js');
const E=require('../engine.js');
const A=require('../assessment.js');

function within(id,parent){
  var node=global.MathSkillTaxonomy.getSkill(id),guard=0;
  while(node&&guard++<32){if(node.id===parent)return true;node=node.parentId?global.MathSkillTaxonomy.getSkill(node.parentId):null;}
  return false;
}
const rng=E.makeRng(0xA55E55);
const ctx={recent:[]};
for(const skillId of A.SCREENING_SKILLS){
  const q=E.assessmentQuestion(skillId,'adept',rng,ctx);
  assert.ok(q&&q.text&&q.questionFingerprint,'every screening skill must generate a fingerprinted question: '+skillId);
  assert.ok(within(q.primarySkillId,skillId),'generated question must map inside its requested skill: '+skillId+' / '+q.primarySkillId);
}
const oneFailure=A.createScreening(1234);
oneFailure.screeningAttempts.push({
  targetSkillId:'math.arithmetic.multiplication',result:'wrong',
  questionFingerprint:'screen-q-1',questionFamilyId:'math.family.multiplication.facts',independent:true
});
assert.deepEqual(A.confirmationCandidates(oneFailure.screeningAttempts),['math.arithmetic.multiplication']);
assert.equal(A.screeningSummary(oneFailure.screeningAttempts).find(x=>x.skillId==='math.arithmetic.multiplication').result,'wrong',
  'screening reports an observation, not a weakness label');

const varied=[
  {targetSkillId:'math.arithmetic.multiplication',result:'wrong',questionFingerprint:'m-1',questionFamilyId:'math.family.multiplication.facts',independent:true},
  {targetSkillId:'math.arithmetic.multiplication',result:'wrong',questionFingerprint:'m-2',questionFamilyId:'math.family.multiplication.general',independent:true},
  {targetSkillId:'math.arithmetic.multiplication',result:'correct',questionFingerprint:'m-3',questionFamilyId:'math.family.multiplication.general',independent:true}
];
assert.equal(A.summarizeConfirmation('math.arithmetic.multiplication',varied).status,'provisional-concern',
  'two independent failures across two families may produce only a provisional concern');

const sameFamily=varied.map(x=>({...x,questionFamilyId:'math.family.multiplication.facts'}));
assert.equal(A.summarizeConfirmation('math.arithmetic.multiplication',sameFamily).status,'insufficient-evidence',
  'multiple prompts from one family cannot diagnose a broad skill');

const mostlyCorrect=[
  {...varied[0],result:'correct'},
  {...varied[1],result:'correct'},
  {...varied[2],result:'wrong'}
];
assert.equal(A.summarizeConfirmation('math.arithmetic.multiplication',mostlyCorrect).status,'no-concern-observed',
  'one failed confirmation among two correct responses does not sustain a concern');

const assisted=varied.map(x=>({...x,independent:false}));
assert.equal(A.summarizeConfirmation('math.arithmetic.multiplication',assisted).status,'insufficient-evidence',
  'assisted responses do not count as independent confirmation');

const repeats=varied.map(x=>({...x,questionFingerprint:'same-prompt'}));
assert.equal(A.summarizeConfirmation('math.arithmetic.multiplication',repeats).status,'insufficient-evidence',
  'repeated prompts cannot satisfy confirmation breadth');

assert.deepEqual(A.remainingCandidates(oneFailure.screeningAttempts,[
  {skillId:'math.arithmetic.multiplication',status:'insufficient-evidence'}
]),[],'a completed confirmation remains recorded and is not silently repeated');

console.log('PASS: first-use assessment sampling, one-failure safeguard, family diversity, independent evidence and repeated-prompt protection');
