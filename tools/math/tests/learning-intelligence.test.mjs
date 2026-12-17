import assert from "node:assert/strict";
import {
  analyzeMathTrainerLearning,
  toMathTrainerLearningAttempts,
} from "../learning-intelligence.mjs";

const runs = [{ id: "run-a", mode: "drill" }];
const attempts = [
  { run: "run-a", i: 1, t: "adept", g: "q-a", s: "Multiplication", r: "correct", time: 2.5, ts: 1_800_000_000_000, independent: true, hintCount: 0 },
  { run: "run-a", i: 2, t: "adept", g: "q-b", s: "Multiplication", r: "wrong", time: 4, ts: 1_800_000_000_000, independent: true, hintCount: 0, mistakeCategory: "mathematical" },
  { run: "run-a", i: 3, t: "adept", g: "q-c", s: "Multiplication", r: "timeout", time: 5, ts: 1_800_000_000_000, independent: false, hintCount: 1, mistakeCategory: "time-management" },
  { run: "run-a", i: 4, t: "adept", g: "q-d", s: "Division", r: "skip", time: 1, ts: 1_800_000_000_000 },
  { run: "", i: 5, t: "adept", g: "q-e", s: "Bad", r: "wrong", time: 1, ts: 1_800_000_000_000 },
];

const adapted = toMathTrainerLearningAttempts(attempts, runs);
assert.equal(adapted.length, 4);
assert.equal(adapted[0].mode, "practice", "drill maps to practice, not a new storage mode");
assert.equal(adapted[0].independent, true);
assert.equal(adapted[1].outcome, "incorrect");
assert.equal(adapted[2].mistakeCategory,"time-management");
assert.equal(adapted[2].outcome,"skipped","timeouts are not conceptual errors");
assert.equal(adapted[2].responseType,"timeout");
assert.equal(adapted[2].timedOut,true);
assert.equal(adapted[3].outcome, "skipped");

const report = analyzeMathTrainerLearning(attempts, runs, 1_800_000_100_000);
assert.equal(report.mastery.length, 1, "skipped questions do not count as mastery evidence");
assert.equal(report.recurringMistakes.length,1,"timeouts are excluded from recurring mathematical errors");
assert.equal(report.revision.length,1,"timeouts do not enter the failed-question revision queue");
assert.equal(report.timedOutAttempts,1);
assert.equal(attempts.length,5,"adapter must not mutate original attempt history");
const identified=toMathTrainerLearningAttempts([{
  run:"run-a",i:5,t:"adept",g:"add",s:"Addition",q:"123 + 456",r:"wrong",ts:1_800_000_000_000,
  independent:true,questionId:"math-q1-sample",questionInstanceId:"run-a:5",
  questionFamilyId:"math.family.addition.standard",primarySkillId:"math.arithmetic.addition.with-carry",
  conceptIds:["math.arithmetic.addition.with-carry"],taxonomyVersion:1,
  questionFeatures:{operandDigits:[3,3],carryColumns:2}
}],runs);
assert.equal(identified[0].questionId,"math-q1-sample");
assert.equal(identified[0].questionInstanceId,"run-a:5");
assert.deepEqual(identified[0].conceptIds,["math.arithmetic.addition.with-carry"]);
assert.equal(identified[0].taxonomyVersion,1);
assert.equal(identified[0].questionFeatures.carryColumns,2);
const legacy=toMathTrainerLearningAttempts([{
  run:"run-a",i:6,t:"adept",g:"add",s:"Addition",q:"100 + 99",r:"wrong",ts:1_800_000_000_000
}],runs)[0];
assert.equal(legacy.taxonomyVersion,0);
assert.deepEqual(legacy.conceptIds,["Addition"]);
assert.equal(legacy.questionId,"legacy-prompt:100 + 99",
  "legacy rows retain broad skill labels and use their recorded prompt identity");
const unknownIdentity=toMathTrainerLearningAttempts([{
  run:"run-a",i:7,t:"adept",s:"Addition",r:"wrong",ts:1_800_000_000_000
}],runs)[0];
assert.equal(unknownIdentity.questionId,"legacy-unknown-question",
  "attempts without a prompt cannot count as separate questions");
const generatorOnly=toMathTrainerLearningAttempts([{
  run:"run-a",i:8,t:"adept",g:"add",s:"Addition",r:"wrong",ts:1_800_000_000_000
}],runs)[0];
assert.equal(generatorOnly.questionId,"legacy-unknown-question",
  "a generator recipe is a family, not a distinct question identity");
const repeatedPrompt=Array.from({length:8},(_,i)=>({
  run:"run-a",i:i+10,t:"adept",g:"add",s:"Addition",q:"100 + 99",
  r:i===0?"wrong":"correct",ts:1_800_000_000_000+i,independent:true,hintCount:0
}));
const repeatedReport=analyzeMathTrainerLearning(repeatedPrompt,runs,1_800_000_100_000);
assert.equal(repeatedReport.mastery[0].distinctQuestions,1);
assert.equal(repeatedReport.mastery[0].status,"insufficient-data",
  "repeating one prompt cannot establish mastery");

console.log("Math Trainer learning adapter: all assertions passed.");
