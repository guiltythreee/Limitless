/* Regression tests for effective-target pace analysis.
   Run: node tools/math/tests/test-math-coach-targets.cjs */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

let attempts = [];
const storage = {
  KEYS: { att: 'attempts', profile: 'profile' },
  LIMITS: { SKILL_WINDOW: 60 },
  load(key, fallback) {
    if (key === 'attempts') return attempts;
    return fallback;
  }
};
const ui = {
  median(values) {
    const sorted = values.slice().sort((a, b) => a - b);
    if (!sorted.length) return 0;
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }
};
const window = { MathEngine: {}, MathStorage: storage, MathUI: ui };
vm.runInNewContext(
  fs.readFileSync(require.resolve('../math-coach.js'), 'utf8'),
  { window, globalThis: window, module: undefined },
  { filename: 'math-coach.js' }
);
const coach = window.MathCoach;

function statFor(list) {
  attempts = list;
  return coach.localSkillStats().arithmetic;
}
function attempt(time, target, effectiveTarget) {
  const a = { s: 'arithmetic', r: 'correct', time, target };
  if (effectiveTarget !== undefined) a.effectiveTarget = effectiveTarget;
  return a;
}

assert.equal(statFor([attempt(10, 10, 10)]).ratio, 1,
  'Normal target should use the base target');
assert.equal(statFor([attempt(10, 10, 12.5)]).ratio, 0.8,
  'Easy target should use 1.25 × base target');
assert.equal(statFor([attempt(10, 10, 8.5)]).ratio, 10 / 8.5,
  'Hard target should use 0.85 × base target');
assert.ok(statFor([attempt(10, 10, 12.5)]).ratio < statFor([attempt(10, 10, 8.5)]).ratio,
  'Same elapsed time should be assessed as slower against the tighter Hard target');
assert.equal(statFor([attempt(10, 10)]).ratio, 1,
  'Legacy records without effectiveTarget should fall back to target');
assert.equal(statFor([
  attempt(10, 10, 12.5),
  attempt(10, 10),
  { s: 'arithmetic', r: 'skip', time: 1, target: 10 }
]).n, 2, 'Legacy records and skips should aggregate safely');
assert.equal(coach.diagnose(1, 0.8, 3).text, 'Strong',
  'Diagnosis should continue to use the resulting pace ratio and accuracy');
assert.equal(coach.analyse().length,1,'Skill aggregation should remain available');
attempts=Array.from({length:5},()=>({s:'arithmetic',r:'wrong',q:'999 + 1',time:3,target:5,effectiveTarget:5}));
assert.equal(coach.analyse()[0].distinctQuestions,1);
assert.equal(coach.analyse()[0].diag.text,'Too few to judge',
  'five attempts on one unusual prompt must not diagnose a weakness');
assert.equal(coach.prescription(coach.analyse()),null,'repeating a prompt cannot trigger a skill drill');
attempts=Array.from({length:5},(_,i)=>({
  s:'arithmetic',r:i===0?'wrong':'correct',q:'999 + '+(i+1),time:3,target:5,effectiveTarget:5
}));
assert.equal(coach.analyse()[0].distinctQuestions,5);
assert.equal(coach.analyse()[0].distinctIncorrectQuestions,1);
assert.equal(coach.analyse()[0].diag.text,'Too few to judge',
  'one failed variant among five distinct prompts is insufficient for a weakness diagnosis');
assert.equal(coach.prescription(coach.analyse()),null,
  'one isolated error must not generate an automatic weak-skill drill');

attempts=Array.from({length:5},(_,i)=>({
  s:'arithmetic',r:i<2?'wrong':'correct',q:'997 + '+(i+1),time:3,target:5,effectiveTarget:5
}));
assert.equal(coach.analyse()[0].distinctIncorrectQuestions,2);
assert.equal(coach.analyse()[0].diag.text,'Needs practice');
assert.notEqual(coach.prescription(coach.analyse()),null,
  'two distinct failed variants can justify provisional targeted practice');

attempts=Array.from({length:8},(_,i)=>({
  s:'arithmetic',r:i<6?'wrong':'correct',q:'assisted '+i,
  time:3,target:5,effectiveTarget:5,independent:false,hintCount:1
}));
assert.equal(coach.analyse().length,0,'assisted-only attempts cannot create independent skill evidence');
assert.equal(coach.prescription(coach.analyse()),null,'assisted-only failures cannot trigger automatic weakness coaching');

const independentSample=Array.from({length:5},(_,i)=>({
  s:'arithmetic',r:i<2?'wrong':'correct',q:'independent '+i,
  time:3,target:5,effectiveTarget:5,independent:true,hintCount:0
}));
const assistedNoise=Array.from({length:7},(_,i)=>({
  s:'arithmetic',r:'wrong',q:'hinted '+i,
  time:3,target:5,effectiveTarget:5,independent:false,hintCount:1
}));
attempts=independentSample.concat(assistedNoise);
const independentStats=coach.localSkillStats().arithmetic;
assert.equal(independentStats.n,5,'assisted rows are excluded from the independent sample');
assert.equal(independentStats.distinctQuestions,5,'assisted prompts do not inflate question breadth');
assert.equal(independentStats.distinctIncorrectQuestions,2,'assisted failures do not inflate distinct conceptual failures');

attempts=Array.from({length:5},(_,i)=>({
  s:'arithmetic',r:'correct',q:'accurate slow '+i,
  time:12,target:5,effectiveTarget:5,independent:true,hintCount:0
}));
const slowRows=coach.analyse();
assert.equal(slowRows[0].diag.text,'Accurate but slow');
const slowPrescription=coach.prescription(slowRows);
assert.equal(slowPrescription.kind,'speed','high accuracy and slow pace remain speed practice, not an accuracy drill');
assert.equal(slowPrescription.skills.length,1,'an accurate but slow skill remains eligible without wrong answers');


console.log('PASS: effective-target pace and independent-evidence regression checks');
