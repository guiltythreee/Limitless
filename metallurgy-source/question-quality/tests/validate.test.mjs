import assert from "node:assert/strict";
import { validateQuestion, validateBank, summarizeQuestionBank, auditQuestionBank } from "../core/validate.mjs";
import { getProfile } from "../index.mjs";

const profile = {
  id: "test.single-choice.v1", discipline: "test", format: "single-choice",
  rules: { optionCount: 4, requireExplanation: true, requireSource: true,
    requireDifficulty: true, allowMultipleCorrect: false },
};
const valid = {
  id: "q-1", format: "single-choice", stem: "Which statement is correct?",
  options: [
    { id: "a", text: "A", correct: true }, { id: "b", text: "B" },
    { id: "c", text: "C" }, { id: "d", text: "D" },
  ],
  explanation: "Because the governing principle gives this result.",
  source: { subtopic: "chapter-1.topic-1" }, difficulty: { level: 2, scale: 5 },
};
const run = (q) => validateQuestion(q, profile);

assert.equal(run(valid).passed, true);
assert.equal(run({ ...valid, stem: "" }).issues[0].rule, "CORE-002");
assert.ok(run({ ...valid, options: valid.options.slice(0, 3) }).issues.some(x => x.rule === "FORMAT-001"));
assert.ok(run({ ...valid, options: valid.options.map(o => ({ ...o, correct: true })) }).issues.some(x => x.rule === "FORMAT-003"));
assert.ok(run({ ...valid, explanation: "" }).issues.some(x => x.rule === "CORE-003"));
assert.ok(run({ ...valid, source: {} }).issues.some(x => x.rule === "CORE-004"));
assert.ok(run({ ...valid, difficulty: { level: 6, scale: 5 } }).issues.some(x => x.rule === "CORE-005"));
assert.ok(run({ ...valid, options: [{ id: "a", text: "", correct: true }, ...valid.options.slice(1)] }).issues.some(x => x.rule === "FORMAT-005"));
assert.ok(run({ ...valid, format: undefined }).issues.some(x => x.rule === "CORE-006"));
assert.ok(run({ ...valid, options: {} }).issues.some(x => x.rule === "FORMAT-000"));
assert.equal(validateQuestion(null, profile).passed, false);
assert.equal(validateQuestion(undefined, profile).passed, false);
assert.equal(validateBank([valid, valid], profile).length, 2);

const optionQualityProfile = {
  ...profile,
  id: "test.single-choice-option-quality.v1",
  rules: {
    ...profile.rules,
    requireOptionRationales: true,
    minimumOptionRationaleWords: 6,
    requireMisconceptionTags: true,
  },
};
const optionQualityQuestion = {
  ...valid,
  options: [
    {id:"a",text:"A",correct:true},
    {id:"b",text:"B",rationale:"Confuses the domain dimension with the codomain dimension.",misconceptionTag:"domain-codomain-confusion"},
    {id:"c",text:"C",rationale:"Assumes that every linear map must have a trivial kernel.",misconceptionTag:"trivial-kernel-assumption"},
    {id:"d",text:"D",rationale:"Subtracts the wrong dimension after computing the matrix rank.",misconceptionTag:"incorrect-dimension-subtraction"},
  ],
};
assert.equal(validateQuestion(optionQualityQuestion,optionQualityProfile).passed,true,
  "each incorrect option carries its own stable-ID-bound rationale and misconception tag");
assert.ok(validateQuestion({
  ...optionQualityQuestion,
  options:optionQualityQuestion.options.map(option=>option.id==="b"?{...option,rationale:"Too short"}:option)
},optionQualityProfile).issues.some(issue=>issue.rule==="FORMAT-011"));
assert.ok(validateQuestion({
  ...optionQualityQuestion,
  options:optionQualityQuestion.options.map(option=>option.id==="c"?{...option,misconceptionTag:undefined}:option)
},optionQualityProfile).issues.some(issue=>issue.rule==="FORMAT-012"));
assert.ok(validateQuestion({
  ...optionQualityQuestion,
  options:optionQualityQuestion.options.map(option=>option.id==="d"?{...option,rationale:undefined}:option)
},optionQualityProfile).issues.some(issue=>issue.rule==="FORMAT-010"));
assert.ok(validateQuestion({
  ...optionQualityQuestion,
  options:optionQualityQuestion.options.map(option=>option.id==="a"?{...option,misconceptionTag:"false-tag"}:option)
},optionQualityProfile).issues.some(issue=>issue.rule==="FORMAT-013"));
const reorderedOptions = [...optionQualityQuestion.options].reverse();
assert.equal(validateQuestion({...optionQualityQuestion,options:reorderedOptions},optionQualityProfile).passed,true,
  "option rationales remain associated with stable option IDs after reordering");
const giveawayProfile = {...optionQualityProfile,id:"test.single-choice-giveaway.v1",
  rules:{...optionQualityProfile.rules,warnOptionLengthGiveaway:true}};
const giveawayQuestion = {...optionQualityQuestion,options:[
  {id:"a",text:"This is the uniquely longest correct option with excessive explanatory wording.",correct:true},
  {id:"b",text:"Wrong option length is short but still descriptive.",rationale:"Confuses the domain dimension with the codomain dimension.",misconceptionTag:"domain-codomain-confusion"},
  {id:"c",text:"Another wrong option is also a descriptive sentence.",rationale:"Assumes that every linear map must have a trivial kernel.",misconceptionTag:"trivial-kernel-assumption"},
  {id:"d",text:"A final plausible but incorrect alternative appears here.",rationale:"Subtracts the wrong dimension after computing the matrix rank.",misconceptionTag:"incorrect-dimension-subtraction"}
]};
assert.ok(validateQuestion(giveawayQuestion,giveawayProfile).issues.some(issue=>issue.rule==="HEURISTIC-001"),
  "a conspicuously long correct option is flagged for review without being auto-rejected");


const objectiveProfile = {
  ...profile,
  id: "test.objective-and-skill-traceability.v1",
  rules: {
    ...profile.rules,
    requireObjectiveTraceability: true,
    requireCognitiveSkill: true,
  },
};
assert.ok(validateQuestion(valid, objectiveProfile).issues.some(issue => issue.rule === "CORE-007"));
assert.ok(validateQuestion(valid, objectiveProfile).issues.some(issue => issue.rule === "CORE-008"));
assert.equal(validateQuestion({
  ...valid, objectiveIds:["outcome-1"], cognitiveSkill:"application",
}, objectiveProfile).passed, true);

const bankItems = Array.from({length:10},(_,index)=>({
  id:"bank-q-"+String(index+1).padStart(2,"0"),
  format:"single-choice",
  stem:"Which statement is correct for bank item "+(index+1)+"?",
  options:[
    {id:"a",text:"Correct statement",correct:true},
    {id:"b",text:"Incorrect statement B"},
    {id:"c",text:"Incorrect statement C"},
    {id:"d",text:"Incorrect statement D"},
  ],
  explanation:"The governing principle establishes this result under the stated conditions.",
  source:{subtopic:"chapter-1.topic-"+(index+1)},
  difficulty:{level:1,scale:5},
}));
const bankProfile = {
  ...profile,
  id:"test.bank-quality.v1",
  bankTargets:{
    minimumFormatCoverage:["numerical"],
    formatDistribution:{
      formats:{"single-choice":40,numerical:60},
      tolerancePercentagePoints:5,
    },
    cognitiveSkillDistribution:{
      skills:{recall:30,application:40,analysis:30},
      tolerancePercentagePoints:10,
    },
    difficultyDistribution:{
      scale:5,
      levels:{1:15,2:25,3:30,4:20,5:10},
      tolerancePercentagePoints:5,
    },
  },
};
const duplicateBankItems=[...bankItems,{...bankItems[0],id:bankItems[0].id}];
const bankReport=summarizeQuestionBank(duplicateBankItems,bankProfile);
assert.equal(bankReport.questionCount,11);
assert.equal(bankReport.formatCounts["single-choice"],11);
assert.equal(bankReport.difficultyCounts["1/5"],11);
assert.equal(bankReport.sourceTraceability.missing,0);
assert.equal(bankReport.objectiveTraceability.missing,11);
assert.equal(bankReport.cognitiveSkillCounts["(missing)"],11);
assert.equal(bankReport.explanationCoverage.missing,0);
assert.equal(bankReport.distractorEvidence.incorrectOptions,33);
assert.equal(bankReport.distractorEvidence.rationales,0);
assert.deepEqual(bankReport.duplicateIds,[bankItems[0].id]);
assert.equal(bankReport.exactDuplicateStemCount,1);
assert.equal(bankReport.answerPositionDistribution["1"],100);
assert.equal(bankReport.longestSamePositionRun,11);
assert.equal(bankReport.targetComparison[0].actualPercent,100);
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-001" && issue.severity==="error"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-002"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-004"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-005"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-009"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-010"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-011"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-012"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-013"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-014"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-017"));
assert.ok(bankReport.diagnostics.some(issue=>issue.rule==="BANK-018"));
assert.equal(bankReport.formatTargetComparison.find(item=>item.key==="single-choice").actualPercent,100);
assert.equal(bankReport.cognitiveSkillTargetComparison.find(item=>item.key==="recall").actualPercent,0);
assert.equal(bankReport.repeatedAnswerPattern,null,"a constant answer position is reported by concentration/run checks, not a multi-position cycle");

const cleanBankItems=bankItems.slice(0,2).map((question,index)=>({
  ...question,
  objectiveIds:["outcome-"+(index+1)],
  cognitiveSkill:index===0?"recall":"application",
  options:[
    {id:"a",text:"Distractor A",rationale:"This confuses one defined quantity with a different related quantity.",misconceptionTag:"quantity-confusion"},
    {id:"b",text:"Correct statement",correct:true},
    {id:"c",text:"Distractor C",rationale:"This ignores a stated assumption required by the governing result.",misconceptionTag:"ignored-assumption"},
    {id:"d",text:"Distractor D",rationale:"This applies an otherwise valid method outside its stated conditions.",misconceptionTag:"method-boundary-error"},
  ],
}));
const cleanBankAudit=auditQuestionBank(cleanBankItems,bankProfile);
assert.equal(cleanBankAudit.passed,true,"bank warnings are review signals, not automatic hard failures");
assert.equal(cleanBankAudit.bankSummary.objectiveTraceability.missing,0);
assert.equal(cleanBankAudit.bankSummary.cognitiveSkillCounts.recall,1);
assert.equal(cleanBankAudit.bankSummary.cognitiveSkillCounts.application,1);
assert.equal(cleanBankAudit.bankSummary.answerPositionDistribution["2"],100);



const invalidBankTarget=summarizeQuestionBank(bankItems,{
  bankTargets:{difficultyDistribution:{scale:5,levels:{1:120}}}
});
assert.ok(invalidBankTarget.diagnostics.some(issue=>issue.rule==="BANK-016"));

const alternatingKeys = Array.from({length:6},(_,index)=>({
  id:"sequence-"+index,
  format:"single-choice",
  stem:"Alternating key pattern item "+index,
  options:[
    {id:"a",text:"Option A",correct:index%2===0},
    {id:"b",text:"Option B",correct:index%2===1},
    {id:"c",text:"Option C"},
    {id:"d",text:"Option D"},
  ],
}));
const sequenceSummary=summarizeQuestionBank(alternatingKeys);
assert.deepEqual(sequenceSummary.repeatedAnswerPattern.pattern,["1","2"]);
assert.equal(sequenceSummary.repeatedAnswerPattern.length,6);
assert.ok(sequenceSummary.diagnostics.some(issue=>issue.rule==="BANK-015"));

const questionLevelBankAudit=auditQuestionBank(
  [{...valid,options:[...valid.options].map((option,index)=>index===0?{...option,correct:false}:{...option,correct:true})}],
  profile
);
assert.equal(questionLevelBankAudit.passed,false,"invalid single-choice keys fail the bank audit");
assert.ok(questionLevelBankAudit.diagnostics.some(issue=>issue.rule==="BANK-008"));

console.log("Shared question-quality and bank-audit tests passed");


const lqasProfile = getProfile("general.single-choice.lqas.v1");
const lqasQuestion = {
  ...optionQualityQuestion,
  explanation: "The theorem applies under the stated assumptions and gives the required dimension relationship for this linear map.",
  source: {course:"Linear Algebra",chapter:"Linear maps",topic:"Rank and nullity",subtopic:"rank-nullity"},
};
assert.equal(validateQuestion(lqasQuestion,lqasProfile).passed,true);
assert.ok(validateQuestion({...lqasQuestion,options:lqasQuestion.options.map(option=>
  option.id==="b"?{...option,rationale:"Too short"}:option)},lqasProfile)
  .issues.some(issue=>issue.rule==="FORMAT-011"));
const lqasBankAudit=auditQuestionBank([lqasQuestion,{...lqasQuestion}],lqasProfile);
assert.equal(lqasBankAudit.passed,false,"duplicate IDs remain a bank-level error under the opt-in LQAS profile");
assert.deepEqual(lqasBankAudit.bankSummary.duplicateIds,[lqasQuestion.id]);
