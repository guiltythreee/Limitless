/* Math Trainer question taxonomy. Browser UMD + CommonJS test export. */
(function(root,factory){
  'use strict';
  var api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.MathSkillTaxonomy=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var VERSION=1;
  var SKILLS=[
    {id:'math.arithmetic',label:'Arithmetic',parentId:null,level:'domain'},
    {id:'math.arithmetic.addition',label:'Addition',parentId:'math.arithmetic',level:'skill'},
    {id:'math.arithmetic.addition.without-carry',label:'Addition without carrying',parentId:'math.arithmetic.addition',level:'subskill'},
    {id:'math.arithmetic.addition.with-carry',label:'Addition with carrying',parentId:'math.arithmetic.addition',level:'subskill'},
    {id:'math.arithmetic.addition.carry-through-zero',label:'Carrying through zero',parentId:'math.arithmetic.addition',level:'subskill'},
    {id:'math.arithmetic.subtraction',label:'Subtraction',parentId:'math.arithmetic',level:'skill'},
    {id:'math.arithmetic.subtraction.without-borrow',label:'Subtraction without borrowing',parentId:'math.arithmetic.subtraction',level:'subskill'},
    {id:'math.arithmetic.subtraction.with-borrow',label:'Subtraction with borrowing',parentId:'math.arithmetic.subtraction',level:'subskill'},
    {id:'math.arithmetic.subtraction.borrow-through-zero',label:'Borrowing through zero',parentId:'math.arithmetic.subtraction',level:'subskill'},
    {id:'math.arithmetic.multiplication',label:'Multiplication',parentId:'math.arithmetic',level:'skill'},
    {id:'math.arithmetic.multiplication.facts',label:'Multiplication facts',parentId:'math.arithmetic.multiplication',level:'subskill'},
    {id:'math.arithmetic.multiplication.near-100',label:'Near-100 multiplication',parentId:'math.arithmetic.multiplication',level:'subskill'},
    {id:'math.arithmetic.division',label:'Division',parentId:'math.arithmetic',level:'skill'},
    {id:'math.arithmetic.signed-operations',label:'Signed operations',parentId:'math.arithmetic',level:'skill'},
    {id:'math.arithmetic.mixed-operations',label:'Mixed operations',parentId:'math.arithmetic',level:'skill'},
    {id:'math.number',label:'Number',parentId:null,level:'domain'},
    {id:'math.number.decimals',label:'Decimals',parentId:'math.number',level:'skill'},
    {id:'math.number.decimals.addition',label:'Decimal addition and subtraction',parentId:'math.number.decimals',level:'subskill'},
    {id:'math.number.decimals.multiplication',label:'Decimal multiplication',parentId:'math.number.decimals',level:'subskill'},
    {id:'math.number.decimals.division',label:'Decimal division',parentId:'math.number.decimals',level:'subskill'},
    {id:'math.number.fractions',label:'Fractions',parentId:'math.number',level:'skill'},
    {id:'math.number.fractions.addition',label:'Fraction addition and subtraction',parentId:'math.number.fractions',level:'subskill'},
    {id:'math.number.fractions.multiplication',label:'Fraction multiplication',parentId:'math.number.fractions',level:'subskill'},
    {id:'math.number.fractions.division',label:'Fraction division',parentId:'math.number.fractions',level:'subskill'},
    {id:'math.number.fractions.of-integer',label:'Fraction of an integer',parentId:'math.number.fractions',level:'subskill'},
    {id:'math.number.fractions.to-decimal',label:'Fraction-to-decimal conversion',parentId:'math.number.fractions',level:'subskill'},
    {id:'math.number.powers-roots',label:'Powers and roots',parentId:'math.number',level:'skill'},
    {id:'math.number.powers-roots.squares',label:'Squares',parentId:'math.number.powers-roots',level:'subskill'},
    {id:'math.number.powers-roots.cubes',label:'Cubes',parentId:'math.number.powers-roots',level:'subskill'},
    {id:'math.number.powers-roots.square-roots',label:'Square roots',parentId:'math.number.powers-roots',level:'subskill'},
    {id:'math.number.powers-roots.cube-roots',label:'Cube roots',parentId:'math.number.powers-roots',level:'subskill'},
    {id:'math.number.powers-roots.exponents',label:'Exponentiation',parentId:'math.number.powers-roots',level:'subskill'},
    {id:'math.number.theory.modular-arithmetic',label:'Modular arithmetic',parentId:'math.number',level:'skill'},
    {id:'math.number.logarithms',label:'Logarithms',parentId:'math.number',level:'skill'},
    {id:'math.percentages',label:'Percentages',parentId:null,level:'skill'},
    {id:'math.percentages.of-quantity',label:'Percentage of a quantity',parentId:'math.percentages',level:'subskill'},
    {id:'math.percentages.change',label:'Percentage change',parentId:'math.percentages',level:'subskill'},
    {id:'math.percentages.reverse',label:'Reverse percentages',parentId:'math.percentages',level:'subskill'},
    {id:'math.estimation',label:'Estimation',parentId:null,level:'skill'},
    {id:'math.ratios-proportions',label:'Ratios and proportions',parentId:null,level:'skill'},
    {id:'math.statistics.mean',label:'Mean and averages',parentId:null,level:'skill'},
    {id:'math.probability',label:'Probability',parentId:null,level:'domain'},
    {id:'math.probability.events',label:'Basic probability events',parentId:'math.probability',level:'skill'},
    {id:'math.probability.expected-value',label:'Expected value',parentId:'math.probability',level:'skill'},
    {id:'math.combinatorics',label:'Combinatorics',parentId:null,level:'skill'}
  ];
  var ROWS={
    add:['math.family.addition.standard','math.arithmetic.addition','Addition'],
    sub:['math.family.subtraction.standard','math.arithmetic.subtraction','Subtraction'],
    table:['math.family.multiplication.facts','math.arithmetic.multiplication.facts','Multiplication'],
    mul:['math.family.multiplication.general','math.arithmetic.multiplication','Multiplication'],
    div:['math.family.division.exact','math.arithmetic.division','Division'],
    divRem:['math.family.division.remainder','math.arithmetic.division','Division'],
    decAdd:['math.family.decimals.addition-subtraction','math.number.decimals.addition','Decimals'],
    decMul:['math.family.decimals.multiplication','math.number.decimals.multiplication','Decimals'],
    decDiv:['math.family.decimals.division','math.number.decimals.division','Decimals'],
    neg:['math.family.signed-operations.expressions','math.arithmetic.signed-operations','Negatives'],
    pctOf:['math.family.percentages.of-quantity','math.percentages.of-quantity','Percentages'],
    pctChange:['math.family.percentages.change','math.percentages.change','Percentages'],
    pctWhat:['math.family.percentages.reverse','math.percentages.reverse','Percentages'],
    fracAdd:['math.family.fractions.addition-subtraction','math.number.fractions.addition','Fractions'],
    fracMul:['math.family.fractions.multiplication','math.number.fractions.multiplication','Fractions'],
    fracDiv:['math.family.fractions.division','math.number.fractions.division','Fractions'],
    fracOfInt:['math.family.fractions.of-integer','math.number.fractions.of-integer','Fractions'],
    fracToDec:['math.family.fractions.to-decimal','math.number.fractions.to-decimal','Fractions'],
    square:['math.family.powers-roots.squares','math.number.powers-roots.squares','Squares & roots'],
    cube:['math.family.powers-roots.cubes','math.number.powers-roots.cubes','Squares & roots'],
    sqrtPerfect:['math.family.powers-roots.square-roots-perfect','math.number.powers-roots.square-roots','Squares & roots'],
    cbrtPerfect:['math.family.powers-roots.cube-roots-perfect','math.number.powers-roots.cube-roots','Squares & roots'],
    sqrtApprox:['math.family.powers-roots.square-roots-estimation','math.number.powers-roots.square-roots','Squares & roots'],
    pow:['math.family.powers-roots.exponentiation','math.number.powers-roots.exponents','Powers'],
    est:['math.family.estimation','math.estimation','Estimation'],
    proportion:['math.family.ratios-proportions','math.ratios-proportions','Ratios'],
    mean:['math.family.statistics.mean','math.statistics.mean','Averages'],
    chain:['math.family.mixed-operations','math.arithmetic.mixed-operations','Mixed operations'],
    probDice:['math.family.probability.dice-events','math.probability.events','Probability'],
    probCoin:['math.family.probability.coin-events','math.probability.events','Probability'],
    probBag:['math.family.probability.bag-events','math.probability.events','Probability'],
    evGame:['math.family.expected-value.games','math.probability.expected-value','Expected value'],
    evDie:['math.family.expected-value.dice','math.probability.expected-value','Expected value'],
    ev2d6:['math.family.expected-value.two-dice','math.probability.expected-value','Expected value'],
    comb:['math.family.combinatorics.counting','math.combinatorics','Combinatorics'],
    mod:['math.family.modular-arithmetic','math.number.theory.modular-arithmetic','Modular arithmetic'],
    log:['math.family.logarithms','math.number.logarithms','Logarithms']
  };
  var FAMILIES=Object.freeze(Object.fromEntries(Object.entries(ROWS).map(function(entry){
    var id=entry[0],row=entry[1];return[id,Object.freeze({recipeId:id,familyId:row[0],skillId:row[1],legacySkill:row[2]})];
  })));
  // The trainer's trick progression is a separate generator path, but its questions
  // must contribute to the same learner evidence model.
  var TRICK_ROWS={
    eleven:['math.family.tricks.multiply-by-eleven','math.arithmetic.multiplication','Multiplication'],
    nearHundred:['math.family.tricks.near-hundred-multiplication','math.arithmetic.multiplication','Multiplication'],
    endsIn5:['math.family.tricks.square-ending-in-five','math.number.powers-roots.squares','Squares & roots'],
    times5:['math.family.tricks.multiply-by-five','math.arithmetic.multiplication','Multiplication'],
    times25:['math.family.tricks.multiply-by-twenty-five','math.arithmetic.multiplication','Multiplication'],
    times99:['math.family.tricks.multiply-by-ninety-nine','math.arithmetic.multiplication','Multiplication'],
    diffSquares:['math.family.tricks.difference-of-squares','math.arithmetic.multiplication','Multiplication'],
    pctFlip:['math.family.tricks.percentage-mirror','math.percentages','Percentages']
  };
  var TRICK_FAMILIES=Object.freeze(Object.fromEntries(Object.entries(TRICK_ROWS).map(function(entry){
    var id=entry[0],row=entry[1];return[id,Object.freeze({recipeId:'trick:'+id,familyId:row[0],skillId:row[1],legacySkill:row[2]})];
  })));
  var BY_ID=Object.freeze(Object.fromEntries(SKILLS.map(function(s){return[s.id,Object.freeze(s)];})));
  function hash32(text,seed){var h=seed>>>0;for(var i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,0x01000193);}return(h>>>0).toString(16).padStart(8,'0');}
  function normalizePrompt(text){return String(text==null?'':text).normalize('NFKC').replace(/\s+/g,' ').trim();}
  function resolveQuestionMetadata(input){
    input=input||{};
    var recipeId=typeof input.recipeId==='string'?input.recipeId:'';
    var prompt=normalizePrompt(input.text),family=FAMILIES[recipeId]||null;
    var trickId=recipeId.indexOf('trick:')===0?recipeId.slice(6):'';
    var trickFamily=TRICK_FAMILIES[trickId]||null;
    var familyId=family?family.familyId:(trickFamily?trickFamily.familyId:null);
    var skillId=family?family.skillId:(trickFamily?trickFamily.skillId:null),features=input.questionFeatures||{};
    if(recipeId==='add')skillId=features.carryThroughZeroColumns>0?'math.arithmetic.addition.carry-through-zero'
      :features.carryColumns>0?'math.arithmetic.addition.with-carry':'math.arithmetic.addition.without-carry';
    else if(recipeId==='sub')skillId=features.borrowThroughZeroColumns>0?'math.arithmetic.subtraction.borrow-through-zero'
      :features.borrowColumns>0?'math.arithmetic.subtraction.with-borrow':'math.arithmetic.subtraction.without-borrow';
    else if(recipeId==='mul'&&features.near100===true)skillId='math.arithmetic.multiplication.near-100';
    var parent=skillId&&BY_ID[skillId]?BY_ID[skillId].parentId:null;
    var identity=prompt;
    var fingerprint=prompt&&familyId?'math-q1-'+hash32(identity,0x811c9dc5)+hash32(identity,0x9747b28c):null;
    return{taxonomyVersion:VERSION,recipeId:recipeId||null,questionFamilyId:familyId,
      primarySkillId:skillId,parentSkillId:parent,conceptIds:skillId?[skillId]:[],
      legacySkill:family?family.legacySkill:(trickFamily?trickFamily.legacySkill:
        (typeof input.legacySkill==='string'?input.legacySkill:null)),
      classificationStatus:family||trickFamily?'classified':'unclassified',questionFingerprint:fingerprint};
  }
  function listRecipeIds(){return Object.keys(FAMILIES).sort();}
  function listTrickIds(){return Object.keys(TRICK_FAMILIES).sort();}
  function getSkill(id){return BY_ID[id]||null;}
  return Object.freeze({VERSION:VERSION,SKILLS:SKILLS,FAMILIES:FAMILIES,TRICK_FAMILIES:TRICK_FAMILIES,
    listRecipeIds:listRecipeIds,listTrickIds:listTrickIds,getSkill:getSkill,normalizePrompt:normalizePrompt,
    resolveQuestionMetadata:resolveQuestionMetadata});
});
