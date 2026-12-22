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
const variedSummary=A.summarizeConfirmation('math.arithmetic.multiplication',varied);
assert.equal(variedSummary.status,'provisional-concern',
  'two independent failures across two families may produce only a provisional concern');
assert.deepEqual(new Set(variedSummary.questionFingerprints),new Set(['m-1','m-2','m-3']));
assert.equal(variedSummary.questionFamilyIds.length,2,'confirmation summary must retain family identities for later deduplication');
assert.equal(variedSummary.responses.length,3,'completed confirmation must retain its three response-level evidence rows');
assert.equal(variedSummary.responses[0].questionId,'m-1','response evidence must retain displayed-prompt identity');
assert.equal(variedSummary.responses[0].result,'wrong','response evidence must preserve each independent outcome');
assert.equal(variedSummary.responses[0].primarySkillId,null,
  'the assessment summary must not invent a primary skill when the generator did not supply one');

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
]),['math.arithmetic.multiplication'],'inconclusive evidence remains eligible for a later, explicitly requested confirmation');
assert.deepEqual(A.remainingCandidates(oneFailure.screeningAttempts,[
  {skillId:'math.arithmetic.multiplication',status:'no-concern-observed'}
]),[],'a settled confirmation is not needlessly repeated');

const firstRound=A.mergeConfirmationEvidence('math.arithmetic.multiplication',null,varied);
assert.equal(firstRound.responses.length,3,'first confirmation round must retain all response-level evidence');
assert.equal(firstRound.roundHistory.length,1,'first confirmation round must be recorded');

const secondRound=[
  {targetSkillId:'math.arithmetic.multiplication',result:'wrong',questionFingerprint:'m-4',questionFamilyId:'math.family.multiplication.near-10',independent:true,primarySkillId:'math.arithmetic.multiplication',text:'new prompt 4',createdAt:4},
  {targetSkillId:'math.arithmetic.multiplication',result:'wrong',questionFingerprint:'m-5',questionFamilyId:'math.family.multiplication.general',independent:true,primarySkillId:'math.arithmetic.multiplication',text:'new prompt 5',createdAt:5},
  {targetSkillId:'math.arithmetic.multiplication',result:'correct',questionFingerprint:'m-6',questionFamilyId:'math.family.multiplication.facts',independent:true,primarySkillId:'math.arithmetic.multiplication',text:'new prompt 6',createdAt:6},
  {...varied[0],result:'correct'}
];
const cumulative=A.mergeConfirmationEvidence('math.arithmetic.multiplication',firstRound,secondRound);
assert.equal(cumulative.responses.length,6,'later rounds must retain earlier unique response evidence');
assert.equal(cumulative.attempts,6,'a repeated prompt across rounds must not inflate evidence');
assert.equal(cumulative.roundHistory.length,2,'confirmation history must preserve both rounds');
assert.equal(cumulative.roundHistory[1].attempts,4,'round history must retain the current round summary');
assert.equal(cumulative.responses.find(x=>x.questionFingerprint==='m-1').result,'wrong',
  'a repeated prompt must retain its first independent observation');

const variedRng=E.makeRng(0xC0FFEE),variedCtx={recent:[]},multiplication=[];
for(let i=0;i<3;i++){
  const q=E.assessmentQuestion('math.arithmetic.multiplication','adept',variedRng,variedCtx,
    {excludeFamilyIds:multiplication.map(row=>row.questionFamilyId)});
  multiplication.push(q);
}
assert.equal(new Set(multiplication.map(q=>q.questionFingerprint)).size,3,
  'targeted confirmation must generate three distinct prompts');
assert.ok(new Set(multiplication.map(q=>q.questionFamilyId)).size>=2,
  'targeted confirmation should span multiple available question families');
const freshAfterScreening=E.assessmentQuestion('math.arithmetic.multiplication','adept',variedRng,variedCtx,
  {excludeQuestionFingerprints:[multiplication[0].questionFingerprint]});
assert.notEqual(freshAfterScreening.questionFingerprint,multiplication[0].questionFingerprint,
  'confirmation generation must avoid reusing a screening/previous-session prompt fingerprint');
assert.ok(multiplication.every(q=>within(q.primarySkillId,'math.arithmetic.multiplication')),
  'confirmation questions must remain within the requested skill');

for(const subskill of [
  'math.arithmetic.addition.with-carry',
  'math.arithmetic.subtraction.with-borrow',
  'math.arithmetic.multiplication.near-100',
  'math.number.fractions.addition'
]){
  const q=E.assessmentQuestion(subskill,'adept',E.makeRng(subskill.length*7919),{recent:[]});
  assert.ok(q&&q.primarySkillId&&within(q.primarySkillId,subskill),
    'adaptive generation must reach the requested taxonomy subskill through its parent recipe: '+subskill);
}
const near100Question=E.assessmentQuestion('math.arithmetic.multiplication.near-100','adept',
  E.makeRng(81231),{recent:[]});
assert.equal(near100Question.tier,'adept',
  'assessment-only near-100 variants must be available at the requested tier without changing normal drill recipes');

for(const tier of E.TIERS){
  const q=E.assessmentQuestion('math.arithmetic.multiplication.near-100',tier.id,
    E.makeRng(90000+E.TIERS.indexOf(tier)),{recent:[]});
  assert.equal(q.primarySkillId,'math.arithmetic.multiplication.near-100');
  assert.equal(q.tier,tier.id,'near-100 adaptive sampling must honour the requested tier');
}
const broadMultiplication=E.assessmentQuestion('math.arithmetic.multiplication','adept',
  E.makeRng(99117),{recent:[]});
assert.notEqual(broadMultiplication.primarySkillId,'math.arithmetic.multiplication.near-100',
  'a first-use broad multiplication screen must not sample the advanced near-100 subskill');

console.log('PASS: first-use assessment sampling, one-failure safeguard, family diversity, independent evidence and repeated-prompt protection');
