#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
let attempts=[];
const storage={KEYS:{att:'attempts',profile:'profile'},LIMITS:{SKILL_WINDOW:60},load(key,fallback){return key==='attempts'?attempts:fallback;}};
const ui={median(values){const sorted=values.slice().sort((a,b)=>a-b);if(!sorted.length)return 0;const m=Math.floor(sorted.length/2);return sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2;}};
const window={MathEngine:{},MathStorage:storage,MathUI:ui};
vm.runInNewContext(fs.readFileSync(require.resolve('../learner-model.js'),'utf8'),{window,globalThis:window,module:undefined},{filename:'learner-model.js'});
vm.runInNewContext(fs.readFileSync(require.resolve('../math-coach.js'),'utf8'),{window,globalThis:window,module:undefined},{filename:'math-coach.js'});
const skill='math.arithmetic.addition.with-carry';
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
