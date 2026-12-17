/* Deterministic property/regression tests for the maths question engine.
   Run from the repository root:
     node tools/math/tests/test-math-engine.cjs
*/
'use strict';

const assert = require('node:assert/strict');
const E=require('../engine.js');
const Taxonomy=require('../skill-taxonomy.js');
assert.deepEqual(Object.keys(E.RECIPE_SKILL).sort(),Taxonomy.listRecipeIds(),
  'every active recipe must have an explicit taxonomy family');
for(const recipeId of Object.keys(E.RECIPE_SKILL)){
  const metadata=Taxonomy.resolveQuestionMetadata({recipeId,legacySkill:E.RECIPE_SKILL[recipeId],text:'12 + 34'});
  assert.equal(metadata.classificationStatus,'classified',recipeId+' must be classified');
  assert.ok(metadata.questionFamilyId&&metadata.primarySkillId);
  assert.equal(metadata.conceptIds.length,1,'only the primary measured concept is emitted');
}
const fpA=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12 + 34'}).questionFingerprint;
const fpSame=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12   +  34'}).questionFingerprint;
const fpB=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'12 + 35'}).questionFingerprint;
assert.equal(fpA,fpSame,'whitespace is normalized in question identity');
assert.notEqual(fpA,fpB,'different prompts receive distinct fingerprints');
const samePromptOtherRecipe=Taxonomy.resolveQuestionMetadata({recipeId:'table',text:'5 × 6'}).questionFingerprint;
const samePromptGeneralRecipe=Taxonomy.resolveQuestionMetadata({recipeId:'mul',text:'5 × 6'}).questionFingerprint;
assert.equal(samePromptOtherRecipe,samePromptGeneralRecipe,
  'the same displayed problem counts once even if emitted by different recipes');
const noCarry=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'123 + 456',questionFeatures:{carryColumns:0,carryThroughZeroColumns:0}});
assert.equal(noCarry.primarySkillId,'math.arithmetic.addition.without-carry');
const withCarry=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'123 + 789',questionFeatures:{carryColumns:2,carryThroughZeroColumns:0}});
assert.equal(withCarry.primarySkillId,'math.arithmetic.addition.with-carry');
const carryThroughZero=Taxonomy.resolveQuestionMetadata({recipeId:'add',text:'109 + 91',questionFeatures:{carryColumns:2,carryThroughZeroColumns:1}});
assert.equal(carryThroughZero.primarySkillId,'math.arithmetic.addition.carry-through-zero');
const noBorrow=Taxonomy.resolveQuestionMetadata({recipeId:'sub',text:'987 − 123',questionFeatures:{borrowColumns:0,borrowThroughZeroColumns:0}});
assert.equal(noBorrow.primarySkillId,'math.arithmetic.subtraction.without-borrow');
const borrow=Taxonomy.resolveQuestionMetadata({recipeId:'sub',text:'987 − 129',questionFeatures:{borrowColumns:1,borrowThroughZeroColumns:0}});
assert.equal(borrow.primarySkillId,'math.arithmetic.subtraction.with-borrow');
const borrowThroughZero=Taxonomy.resolveQuestionMetadata({recipeId:'sub',text:'1000 − 1',questionFeatures:{borrowColumns:3,borrowThroughZeroColumns:2}});
assert.equal(borrowThroughZero.primarySkillId,'math.arithmetic.subtraction.borrow-through-zero');
const near100=Taxonomy.resolveQuestionMetadata({recipeId:'mul',text:'98 × 97',questionFeatures:{near100:true}});
assert.equal(near100.primarySkillId,'math.arithmetic.multiplication.near-100');
const unknown=Taxonomy.resolveQuestionMetadata({recipeId:'future-unknown',text:'1 + 1'});
assert.equal(unknown.classificationStatus,'unclassified');
assert.equal(unknown.questionFingerprint,null,'unknown recipes must not receive guessed identity');
const ids=new Set(Taxonomy.SKILLS.map(skill=>skill.id));
assert.equal(ids.size,Taxonomy.SKILLS.length,'skill IDs must be unique');
for(const skill of Taxonomy.SKILLS)assert.ok(!skill.parentId||ids.has(skill.parentId),'skill parent must exist: '+skill.id);
for(const family of Object.values(Taxonomy.FAMILIES))assert.ok(ids.has(family.skillId),'family skill must exist: '+family.recipeId);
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
  for (let i = 0; i < 40; i++) validateQuestion(E.trickQuestion(trick.id, rng, ctx));
}

const addFeatures=E.GENERATORS.add(E.makeRng(0xC0FFEE),{da:3,db:3}).questionFeatures;
assert.ok(Number.isInteger(addFeatures.carryColumns)&&addFeatures.carryColumns>=0);
assert.ok(Number.isInteger(addFeatures.carryThroughZeroColumns)&&addFeatures.carryThroughZeroColumns>=0);
assert.ok(Number.isInteger(addFeatures.zeroOperandColumns)&&addFeatures.zeroOperandColumns>=0);
const subFeatures=E.GENERATORS.sub(E.makeRng(0xC0FFEE),{da:3,db:3}).questionFeatures;
assert.ok(Number.isInteger(subFeatures.borrowColumns)&&subFeatures.borrowColumns>=0);
assert.ok(Number.isInteger(subFeatures.borrowThroughZeroColumns)&&subFeatures.borrowThroughZeroColumns>=0);

// Carry-through-zero requires the carry to propagate out of the zero column.
{
  const values = [109, 1];
  const q = E.GENERATORS.add({ int: () => values.shift() }, { da: 3, db: 1 });
  assert.equal(q.questionFeatures.carryThroughZeroColumns, 0,
    '109 + 1 creates a carry into the tens column but it does not propagate through zero');
}
{
  const values = [109, 91];
  const q = E.GENERATORS.add({ int: () => values.shift() }, { da: 3, db: 2 });
  assert.equal(q.questionFeatures.carryThroughZeroColumns, 1,
    '109 + 91 propagates the carry out of the zero tens column');
}

console.log('PASS: maths engine generation, answer consistency, seeded reproducibility, recent-repeat avoidance, decks, drills, retries, and tricks');
