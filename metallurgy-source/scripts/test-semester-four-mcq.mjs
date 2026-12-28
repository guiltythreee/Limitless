import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_MCQ, getSemesterFourMCQ } from "../app/semester-four-assessments.ts";

const courseCodes = ["mt251", "mt252", "mt253", "mt254", "mt255", "mt256"];
const workspace = readFileSync(new URL("../app/components/CoursePracticeWorkspace.tsx", import.meta.url), "utf8");
const client = readFileSync(new URL("../app/components/SemesterFourCourseClient.tsx", import.meta.url), "utf8");

let total = 0;
for (const courseCode of courseCodes) {
  const bundle = JSON.parse(readFileSync(new URL(`../public/data/semester-four/${courseCode}.json`, import.meta.url), "utf8"));
  const answerPositions = [0, 0, 0, 0];
  const answerSequence = [];

  for (const [lessonId, lesson] of Object.entries(bundle)) {
    assert.equal(lesson.exercises.length, 6, `${courseCode} ${lessonId} must retain six source exercises`);
    for (let index = 0; index < lesson.exercises.length; index += 1) {
      const id = `${courseCode}-${lessonId}-${index + 1}`;
      const item = getSemesterFourMCQ(id);
      assert.ok(item, `missing MCQ choices for ${id}`);
      assert.equal(item.options.length, 4, `${id} must have exactly four options`);
      assert.equal(new Set(item.options).size, 4, `${id} has duplicate options`);
      assert.ok(item.options.every((option) => typeof option === "string" && option.trim()), `${id} has an empty option`);
      assert.ok(Number.isInteger(item.correctIndex) && item.correctIndex >= 0 && item.correctIndex <= 3, `${id} has an invalid key`);
      assert.ok(lesson.exercises[index].prompt.trim(), `${id} must retain its question stem`);
      assert.ok(lesson.exercises[index].solution.trim(), `${id} must retain its worked explanation`);
      const raw = SEMESTER_FOUR_MCQ[id];
      assert.equal(item.options[item.correctIndex], raw.options[raw.correctIndex], `${id} option rotation detached the answer key`);
      assert.deepEqual(getSemesterFourMCQ(id), item, `${id} option order must be deterministic`);
      answerPositions[item.correctIndex] += 1;
      answerSequence.push(item.correctIndex);
      total += 1;
    }
  }

  assert.ok(answerPositions.every((count) => count >= 6), `${courseCode} answer positions are unbalanced: ${answerPositions}`);
  let run = 1;
  for (let index = 1; index < answerSequence.length; index += 1) {
    run = answerSequence[index] === answerSequence[index - 1] ? run + 1 : 1;
    assert.ok(run <= 3, `${courseCode} has a conspicuous answer-position run`);
  }
  for (let start = 0; start <= answerSequence.length - 8; start += 1) {
    const window = answerSequence.slice(start, start + 8);
    assert.equal(new Set(window).size, 4, `${courseCode} eight-question window must use all four answer positions`);
    for (let position = 0; position < 4; position += 1) {
      assert.ok(window.filter((answer) => answer === position).length <= 4, `${courseCode} answer position is overused in an eight-question window`);
    }
  }
  for (let lesson = 0; lesson < 6; lesson += 1) {
    const sequence = answerSequence.slice(lesson * 6, lesson * 6 + 6);
    const fourAnswerWindows = [0, 1, 2].map((start) => sequence.slice(start, start + 4).join(""));
    assert.equal(new Set(fourAnswerWindows).size, 3, `${courseCode} lesson ${lesson + 1} repeats a four-answer sequence`);
  }
}

assert.equal(total, 216, "Semester 4 must expose all 36 practice questions in each of six courses");
assert.equal(Object.keys(SEMESTER_FOUR_MCQ).length, total, "the MCQ bank must contain exactly one record per source exercise");
const copperBalanceItem = SEMESTER_FOUR_MCQ["mt253-l6-6"];
assert.equal(copperBalanceItem.options[copperBalanceItem.correctIndex], "No; total mass can close while copper reports to slag, residue, dust or other streams.", "MT253 Lesson 6 Question 6 must not confuse total mass closure with copper recovery");
const rotatedCopperBalanceItem = getSemesterFourMCQ("mt253-l6-6");
assert.equal(rotatedCopperBalanceItem.options[rotatedCopperBalanceItem.correctIndex], "No; total mass can close while copper reports to slag, residue, dust or other streams.", "option rotation must preserve the corrected MT253 answer polarity");
assert.match(workspace, /type="radio"/, "practice must use selectable multiple-choice answers");
assert.match(workspace, /Check answer/, "practice must expose an answer-check action");
assert.match(workspace, /aria-live="polite"/, "grading feedback must be announced accessibly");
assert.match(workspace, /answer choices/, "the answer-choice group must have an accessible label");
assert.doesNotMatch(workspace, /<textarea/, "Semester 4 practice must not ask learners to write solutions");
assert.match(workspace, /mcq-practice-v1/, "MCQ answers must use a new storage key and preserve older written drafts");
assert.match(workspace, /loadedStorageKey !== storageKey/, "course changes must finish loading the destination course before writing its answer history");
assert.ok(!workspace.includes('mm-${courseCode.toLowerCase()}-practice-v1'), "MCQ practice must not read or overwrite the legacy written-draft key");
assert.doesNotMatch(workspace, /localStorage\.removeItem/, "the MCQ workspace must not delete existing learner drafts");
assert.match(client, /getSemesterFourMCQ/, "all lesson exercises must be wired to their MCQ answer keys");

console.log("Semester 4 MCQ practice: 216 questions, four unique options each, complete keys, balanced answer positions and no written-answer input passed.");
