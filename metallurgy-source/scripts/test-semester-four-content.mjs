import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_COURSES } from "../app/semester-four-courses.ts";
import { parseLessonFile } from "../app/platform/lesson-content.ts";
import { readFileSync as readSource } from "node:fs";

let lessonCount = 0;
let exampleCount = 0;
let exerciseCount = 0;
for (const course of SEMESTER_FOUR_COURSES) {
  const path = new URL("../public/data/semester-four/" + course.code.toLowerCase() + ".json", import.meta.url);
  const bundle = JSON.parse(readFileSync(path, "utf8"));
  assert.deepEqual(Object.keys(bundle), ["l1", "l2", "l3", "l4", "l5", "l6"], course.code + " must have six ordered lessons");
  for (const topic of course.topics) {
    const parsed = parseLessonFile(bundle[topic.id], topic.id);
    assert.ok(parsed.value, course.code + " " + topic.id + ": " + parsed.problems.join("; "));
    assert.equal(parsed.value.sections.length, 4);
    assert.ok(parsed.value.sections.every((section) => section.body.trim().length > 0));
    assert.ok(parsed.value.sections.every((section) => !/### (?:Formula sheet|Worked example|Solved practice|Checkpoint)/.test(section.body)), course.code + " " + topic.id + " must not duplicate non-theory lesson blocks inside theory sections");
    assert.ok(parsed.value.formulas.length > 0, course.code + " " + topic.id + " needs a formula sheet");
    assert.equal(parsed.value.examples.length, 2);
    assert.equal(parsed.value.exercises?.length, 6);
    assert.ok(parsed.value.checkpoint?.trim());
    lessonCount++;
    exampleCount += parsed.value.examples.length;
    exerciseCount += parsed.value.exercises?.length ?? 0;
  }
}
assert.equal(lessonCount, 36);
assert.equal(exampleCount, 72);
assert.equal(exerciseCount, 216);
const lessonView = readSource(new URL("../app/courses/LessonView.tsx", import.meta.url), "utf8");
const practiceWorkspace = readSource(new URL("../app/components/CoursePracticeWorkspace.tsx", import.meta.url), "utf8");
const courseClient = readSource(new URL("../app/components/SemesterFourCourseClient.tsx", import.meta.url), "utf8");
assert.match(lessonView, /lesson\.exercises/, "the reader must render solved practice");
assert.match(lessonView, /<details>/, "exercise solutions must be collapsed by default");
assert.match(lessonView, /lesson\.checkpoint/, "the reader must render the lesson checkpoint");
assert.ok(courseClient.includes("CoursePracticeWorkspace"), "each Semester 4 course must expose the shared practice workspace");
assert.ok(courseClient.includes("item.lesson.exercises"), "the workspace must use authored exercises");
assert.ok(courseClient.includes('setMode("practice")'), "learners must be able to enter practice mode");
assert.ok(practiceWorkspace.includes("mm-${courseCode.toLowerCase()}-practice-v1"), "each course must have an isolated browser draft key");
assert.ok(practiceWorkspace.includes("localStorage.getItem(storageKey)"), "existing drafts must be restored");
assert.ok(practiceWorkspace.includes("localStorage.setItem(storageKey"), "practice drafts must be saved locally");
assert.ok(practiceWorkspace.includes("Reveal model solution"), "solutions must be learner-revealed");
assert.ok(practiceWorkspace.includes("items[index]"), "only the current question should be rendered");
console.log("Semester 4 lessons: 36 lessons, 72 worked examples, 216 solved practice items, 36 checkpoints and six dedicated practice workspaces passed.");
