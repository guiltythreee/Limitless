import assert from "node:assert/strict";
import { validateQuestion, validateBank } from "../core/validate.mjs";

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
console.log("19 shared-engine tests passed");
