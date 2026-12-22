/* Deterministic property/regression tests for the maths question engine.
   Run from the repository root:
     node tools/math/tests/test-math-engine.cjs
*/
'use strict';

const assert = require('node:assert/strict');
const E=require('../engine.js');
const Taxonomy=require('../skill-taxonomy.js');
const TeachingContent=require('../teaching-content.js');
assert.deepEqual(Object.keys(E.RECIPE_SKILL).sort(),Taxonomy.listRecipeIds(),
  'every active tier recipe must have an explicit taxonomy family');
assert.deepEqual(E.TRICKS.map(trick=>trick.id).sort(),Taxonomy.listTrickIds(),
  'every active mental-maths trick must have an explicit taxonomy family');
for(const recipeId of Object.keys(E.RECIPE_SKILL)){
  const metadata=Taxonomy.resolveQuestionMetadata({recipeId,legacySkill:E.RECIPE_SKILL[recipeId],text:'12 + 34'});
  assert.equal(metadata.classificationStatus,'classified',recipeId+' must be classified');
  assert.ok(metadata.questionFamilyId&&metadata.primarySkillId);
  assert.ok(Taxonomy.getSkill(metadata.primarySkillId),
    recipeId+' must map to a defined taxonomy skill');
  assert.equal(metadata.conceptIds.length,1,'only the primary measured concept is emitted');
}
for(const skill of Taxonomy.SKILLS){
  assert.ok(!skill.parentId||Taxonomy.getSkill(skill.parentId),
    skill.id+' must reference a valid parent skill');
}
for(const trick of E.TRICKS){
  const metadata=Taxonomy.resolveQuestionMetadata({recipeId:'trick:'+trick.id,text:'representative trick prompt'});
  assert.equal(metadata.classificationStatus,'classified',trick.id+' trick must be classified');
  assert.ok(Taxonomy.getSkill(metadata.primarySkillId),trick.id+' must map to a declared skill');
  assert.ok(metadata.questionFamilyId,trick.id+' must have a distinct family ID');
}
assert.equal(Taxonomy.resolveQuestionMetadata({
  recipeId:'add',text:'190 + 25',questionFeatures:{carryColumns:1,carryThroughZeroColumns:0}
}).primarySkillId,'math.arithmetic.addition.with-carry');
assert.equal(Taxonomy.resolveQuestionMetadata({
  recipeId:'add',text:'191 + 5',questionFeatures:{carryColumns:0,carryThroughZeroColumns:0}
}).primarySkillId,'math.arithmetic.addition.without-carry');
assert.equal(Taxonomy.resolveQuestionMetadata({
  recipeId:'add',text:'105 + 95',questionFeatures:{carryColumns:1,carryThroughZeroColumns:1}
}).primarySkillId,'math.arithmetic.addition.carry-through-zero');
assert.equal(Taxonomy.resolveQuestionMetadata({
  recipeId:'sub',text:'100 - 1',questionFeatures:{borrowColumns:1,borrowThroughZeroColumns:1}
}).primarySkillId,'math.arithmetic.subtraction.borrow-through-zero');
assert.equal(Taxonomy.resolveQuestionMetadata({
  recipeId:'mul',text:'99 × 98',questionFeatures:{near100:true}
}).primarySkillId,'math.arithmetic.multiplication.near-100');

const fpA=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12 + 34'}).questionFingerprint;
const fpSame=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12   +  34'}).questionFingerprint;
const fpB=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12 + 35'}).questionFingerprint;
assert.equal(fpA,fpSame,'whitespace is normalized in question identity');
assert.notEqual(fpA,fpB,'different prompts receive distinct fingerprints');
const tablePrompt=Taxonomy.resolveQuestionMetadata({recipeId:'table',text:'3 × 4'}).questionFingerprint;
const generalMulPrompt=Taxonomy.resolveQuestionMetadata({recipeId:'mul',text:'3 × 4'}).questionFingerprint;
assert.equal(tablePrompt,generalMulPrompt,
  'the same displayed problem from different recipes must count as one question identity');
const generated=E.nextQuestion('adept',E.makeRng(0xA11CE),{});
assert.equal(generated.taxonomyVersion,Taxonomy.VERSION);
assert.ok(generated.questionFingerprint&&generated.questionFamilyId&&generated.primarySkillId);

function validateQuestion(q, context) {
  assert.ok(q && typeof q.text === 'string' && q.text.length > 0, 'question text is required');
  assert.ok(typeof q.id === 'string' && q.id.length > 0, 'recipe id is required');
  assert.ok(Number.isFinite(q.diff) && q.diff >= 1, 'difficulty must be finite and positive');
  assert.ok(Number.isFinite(q.target) && q.target > 0, 'target must be finite and positive');
  assert.ok(q.answer && Number.isFinite(q.answer.n) && Number.isFinite(q.answer.d) && q.answer.d > 0,
    'answer must be a finite rational');
  const parsed = E.parseInput(q.answerText);
  assert.ok(parsed && E.ratEq(parsed, q.answer),
    'displayed answer must parse back to the exact stored answer: ' + q.text + ' => ' + q.answerText);

  // For ordinary arithmetic expressions, independently evaluate the recipe's
  // machine-readable expression and compare it with the stored exact answer.
  // Root/log/probability-verification and approximation recipes have their own
  // verification semantics; exponent notation uses ^, which is not JS power.
  if (q.expr && !q.verify && !q.tol && !/[\^]/.test(q.expr)) {
    let evaluated;
    try {
      evaluated = Function('"use strict"; return (' + q.expr + ');')();
    } catch (error) {
      assert.fail('expression should be evaluable: ' + q.text + ' [' + q.expr + ']: ' + error.message);
    }
    const expected = q.answer.n / q.answer.d;
    assert.ok(Number.isFinite(evaluated) &&
      Math.abs(evaluated - expected) <= 1e-7 * Math.max(1, Math.abs(expected)),
      'expression and stored answer disagree: ' + q.text + ' [' + q.expr + '] got ' + evaluated + ', expected ' + expected);
  }
}

function generatedSequence(tierId, seed, count) {
  const rng = E.makeRng(seed);
  const ctx = { recent: [] };
  const questions = [];
  for (let i = 0; i < count; i++) {
    const previous = new Set(ctx.recent);
    const q = E.nextQuestion(tierId, rng, ctx);
    assert.ok(!previous.has(q.text), tierId + ' repeated a question inside the recent-question window at index ' + i);
    validateQuestion(q);
    assert.ok(ctx.recent.length <= 20, 'recent-question history must remain bounded');
    questions.push({ id: q.id, text: q.text, answerText: q.answerText, diff: q.diff, target: q.target });
  }
  return questions;
}

// A fixed seed must produce an identical sequence, and every tier must sustain
// a long run without invalid answers, non-finite metadata, or recent repeats.
for (const tier of E.TIERS) {
  const first = generatedSequence(tier.id, 0x51A7 + tier.index, 1000);
  const second = generatedSequence(tier.id, 0x51A7 + tier.index, 1000);
  assert.deepEqual(second, first, tier.id + ' must be reproducible for a fixed seed');
}

// Every declared recipe must resolve to a generator function.
for (const tier of E.TIERS) {
  for (const recipe of tier.recipes) {
    assert.equal(typeof E.GENERATORS[recipe[0]], 'function',
      'missing generator ' + recipe[0] + ' in tier ' + tier.id);
  }
}

// Fixed-size decks must preserve their requested length and 80/20 tier mix.
for (const tier of E.TIERS) {
  const rng = E.makeRng(0xD3C + tier.index);
  const deck = E.buildDeck(tier.id, 80, rng);
  assert.equal(deck.length, 80, tier.id + ' deck should contain exactly 80 slots');
  const lowerTier = tier.index > 0 ? E.TIERS[tier.index - 1].id : null;
  const lowerCount = deck.filter(slot => slot.tier === lowerTier).length;
  assert.equal(lowerCount, tier.index > 0 ? 16 : 0, tier.id + ' deck should contain the expected lower-tier mix');
  const ctx = { recent: [] };
  for (const slot of deck) validateQuestion(E.deckQuestion(slot, rng, ctx));
}

// Drill pools and retry generation must remain usable for every exposed skill.
for (const tier of E.TIERS) {
  for (const skill of E.SKILLS) {
    const rng = E.makeRng(0xBEEF + tier.index * 100 + E.SKILLS.indexOf(skill));
    const ctx = { recent: [] };
    for (let i = 0; i < 12; i++) {
      const q = E.drillQuestion([skill], null, tier.id, rng, ctx);
      validateQuestion(q);
    }
  }
}
{
  const rng = E.makeRng(0xA11CE);
  const ctx = { recent: [] };
  const original = E.nextQuestion('adept', rng, ctx);
  const retry = E.retryQuestion(original, rng, ctx);
  assert.ok(retry, 'retry should return a question for a generated question');
  assert.equal(retry.id, original.id, 'retry should preserve the original recipe');
  validateQuestion(retry);
}

// Trick generators have intentionally small pools, so repeats are permitted;
// their answers and metadata must still remain valid.
for (const trick of E.TRICKS) {
  const rng = E.makeRng(0x7A1C + E.TRICKS.indexOf(trick));
  const ctx = { recent: [] };
  for (let i = 0; i < 40; i++) {
    const q=E.trickQuestion(trick.id,rng,ctx);
    validateQuestion(q);
    assert.equal(q.taxonomyVersion,Taxonomy.VERSION);
    assert.equal(q.questionFamilyId,Taxonomy.TRICK_FAMILIES[trick.id].familyId);
    assert.equal(q.primarySkillId,Taxonomy.TRICK_FAMILIES[trick.id].skillId);
    assert.equal(q.classificationStatus,'classified');
  }
}

const addFeatures=E.GENERATORS.add(E.makeRng(0xC0FFEE),{da:3,db:3}).questionFeatures;
assert.ok(Number.isInteger(addFeatures.carryColumns)&&addFeatures.carryColumns>=0);
assert.ok(Number.isInteger(addFeatures.carryThroughZeroColumns)&&addFeatures.carryThroughZeroColumns>=0);
assert.ok(Number.isInteger(addFeatures.zeroOperandColumns)&&addFeatures.zeroOperandColumns>=0);
const taughtAdd=E.GENERATORS.add(E.makeRng(0xC0FFEE),{da:3,db:3});
assert.equal(taughtAdd.teaching.version,TeachingContent.VERSION);
assert.equal(taughtAdd.teaching.hints.length,3);
assert.ok(taughtAdd.teaching.solution.length>=2);
assert.ok(taughtAdd.teaching.solution[taughtAdd.teaching.solution.length-1].includes(taughtAdd.answerText),
  'addition worked solution must conclude with the generated answer');
const taughtSub=TeachingContent.build({skill:'Subtraction',expr:'1005-7'});
assert.equal(taughtSub.version,TeachingContent.VERSION);
assert.equal(taughtSub.hints.length,3);
assert.ok(taughtSub.solution.some(step=>step.includes('zero columns between become 9')),
  'borrowing through zero must explain the regrouping chain');
assert.ok(taughtSub.solution[taughtSub.solution.length-1].includes('998'),
  'subtraction worked solution must conclude with the generated answer');
assert.equal(TeachingContent.build({skill:'Subtraction',expr:'5-7'}),null,
  'unsupported negative subtraction must not receive an invented explanation');
for(let a=3;a<=12;a++){
  for(let b=3;b<=12;b++){
    const taught=TeachingContent.build({skill:'Multiplication',expr:a+'*'+b});
    assert.equal(taught.version,TeachingContent.VERSION,'multiplication fact '+a+' × '+b+' should have teaching content');
    assert.equal(taught.hints.length,3);
    assert.ok(taught.solution[taught.solution.length-1].includes(String(a*b)),
      'multiplication worked solution must conclude with the correct product');
  }
}
const taughtTable=E.GENERATORS.table(E.makeRng(0xC0FFEE),{lo:3,hi:12});
assert.equal(taughtTable.teaching.version,TeachingContent.VERSION);
assert.equal(taughtTable.teaching.hints.length,3);
assert.equal(TeachingContent.build({skill:'Multiplication',expr:'13*14'}),null,
  'unsupported larger multiplication must not receive a facts-level explanation');
const subFeatures=E.GENERATORS.sub(E.makeRng(0xC0FFEE),{da:3,db:3}).questionFeatures;
assert.ok(Number.isInteger(subFeatures.borrowColumns)&&subFeatures.borrowColumns>=0);
assert.ok(Number.isInteger(subFeatures.borrowThroughZeroColumns)&&subFeatures.borrowThroughZeroColumns>=0);


for (const [expr, answer] of [['84/7', 12], ['1005/5', 201], ['144/12', 12], ['1236/4', 309]]) {
  const taught = TeachingContent.build({ skill: 'Division', expr });
  assert.equal(taught.version, TeachingContent.VERSION, 'exact division should have teaching content: ' + expr);
  assert.equal(taught.hints.length, 3);
  assert.ok(taught.solution[taught.solution.length - 1].includes(String(answer)),
    'division worked solution must conclude with the correct quotient: ' + expr);
}
const taughtDivision = E.GENERATORS.div(E.makeRng(0xC0FFEE), { dq: 2, dd: 1 });
assert.equal(taughtDivision.teaching.version, TeachingContent.VERSION,
  'generated exact-division questions should carry teaching content');
assert.equal(taughtDivision.teaching.hints.length, 3);
assert.equal(TeachingContent.build({ skill: 'Division', expr: '85/6' }), null,
  'non-exact division must not receive an exact-division explanation');
assert.equal(TeachingContent.build({ skill: 'Division', expr: '12%5' }), null,
  'remainder questions must not receive an exact-division explanation');
assert.equal(TeachingContent.build({ skill: 'Division', expr: '4/0' }), null,
  'division by zero must not receive teaching content');


for (const [expr, expected] of [
  ['1/2+1/3', '5/6'],
  ['3/4-1/4', '1/2'],
  ['2/3*3/5', '2/5'],
  ['1/2/(3/4)', '2/3']
]) {
  const taught = TeachingContent.build({ skill: 'Fractions', expr });
  assert.equal(taught.version, TeachingContent.VERSION, 'fraction operation should have teaching content: ' + expr);
  assert.equal(taught.hints.length, 3);
  assert.ok(taught.solution[taught.solution.length - 1].includes(expected),
    'fraction worked solution must conclude with ' + expected + ': ' + expr);
}
for (const [name, params] of [
  ['fracAdd', { dens: [2, 3, 4, 5] }],
  ['fracMul', { dens: [2, 3, 4, 5] }],
  ['fracDiv', { dens: [2, 3, 4, 5] }]
]) {
  const generated = E.GENERATORS[name](E.makeRng(0xF123), params);
  assert.equal(generated.teaching.version, TeachingContent.VERSION,
    name + ' generated questions should carry fraction teaching content');
}
assert.equal(TeachingContent.build({ skill: 'Fractions', expr: '1/2/(0/3)' }), null,
  'zero-divisor fraction expressions must not receive teaching content');
assert.equal(TeachingContent.build({ skill: 'Fractions', expr: '1/2+1/0' }), null,
  'invalid fraction denominators must not receive teaching content');

console.log('PASS: maths engine generation, answer consistency, seeded reproducibility, recent-repeat avoidance, decks, drills, retries, and tricks');
