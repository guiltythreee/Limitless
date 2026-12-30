'use strict';
const assert=require('node:assert/strict');
global.MathTeachingContent=require('../teaching-content.js');
global.MathSkillTaxonomy=require('../skill-taxonomy.js');
const E=require('../engine.js');

/* every "a op b = c" written in a lesson must be true */
const value=t=>Number(t.replace(/[()]/g,'').replace('−','-'));
const N='\\(?−?\\d+(?:\\.\\d+)?\\)?';
const equation=new RegExp('(?<![\\d./+×÷−²³] ?)('+N+') ([+−×÷]) ('+N+') = ('+N+')(?![\\d/²]| ?[+−×÷(])','g');
function checkSteps(q){
  for(const step of q.teaching.solution)for(const m of step.matchAll(equation)){
    const [all,a,op,b,c]=m,x=value(a),y=value(b);
    const got=op==='+'?x+y:op==='−'?x-y:op==='×'?x*y:x/y;
    assert.ok(Math.abs(got-value(c))<1e-5,q.text+' :: wrong line "'+step+'"');
  }
}

const rng=E.makeRng(11),missing={};let count=0;
for(const skill of global.MathSkillTaxonomy.SKILLS)for(const tier of E.TIERS)for(let i=0;i<250;i++){
  let q;try{q=E.assessmentQuestion(skill.id,tier.id,rng,{recent:[]},{});}catch(e){continue;}
  count++;
  if(!q.teaching){missing[q.skill+' | '+q.expr]=q.text;continue;}
  assert.ok(q.teaching.hints.length>=3,q.text);
  const last=q.teaching.solution[q.teaching.solution.length-1];
  assert.ok(q.teaching.solution.length>=2&&(last.includes(q.answerText)||last.includes(q.answer.n+'/'+q.answer.d)),q.text+' :: '+last);
  assert.ok(!q.teaching.solution.join(' ').match(/NaN|undefined|Infinity/),q.text);
  checkSteps(q);
}
assert.deepEqual(Object.keys(missing).slice(0,40),[],'questions without a worked method');
console.log('test-math-lessons: '+count+' questions have a worked method');
