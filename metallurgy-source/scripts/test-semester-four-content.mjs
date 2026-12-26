import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_COURSES } from "../app/semester-four-courses.ts";
import { parseLessonFile } from "../app/platform/lesson-content.ts";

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
console.log("Semester 4 lessons: 36 lessons, 72 worked examples, 216 solved practice items and 36 checkpoints passed.");
