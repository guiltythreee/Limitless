import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_COURSES } from "../app/semester-four-courses.ts";
import { DEGREE_COURSES, HONORS_REQUIREMENT_NOTE, PROGRAMME_SEMESTER_PLAN, PROGRAMME_ELECTIVE_POOL } from "../app/degree-planner/catalog.ts";

const courseByCode = new Map(DEGREE_COURSES.map((course) => [course.code, course]));
const semesterCredits = (semester) => {
  const plan = PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === semester);
  return plan.courseCodes.reduce((sum, code) => sum + courseByCode.get(code).credits, 0);
};

const programme = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const stylesheet = readFileSync(new URL("../app/semester-landing.css", import.meta.url), "utf8");

assert.equal(SEMESTER_FOUR_COURSES.length, 6);
assert.deepEqual(SEMESTER_FOUR_COURSES.map(({ code, title, contactHours, credits }) => [code, title, contactHours, credits]), [
  ["MT251", "Transport Phenomena", "3–1–0", 4],
  ["MT252", "Phase Diagrams", "3–1–0", 4],
  ["MT253", "Principles of Extractive Metallurgy", "3–1–0", 4],
  ["MT254", "X-ray Diffraction & Electron Microscopy", "3–1–0", 4],
  ["MT255", "Instrumental Methods of Analysis", "3–0–1", 4],
  ["MT256", "Measurements and Control", "3–0–0", 3],
]);
assert.equal(SEMESTER_FOUR_COURSES.reduce((sum, course) => sum + course.credits, 0), 23);
assert.equal(SEMESTER_FOUR_COURSES.reduce((sum, course) => sum + Number(course.contactHours.split("–")[0]), 0), 18);
assert.equal(SEMESTER_FOUR_COURSES.reduce((sum, course) => sum + Number(course.contactHours.split("–")[1]), 0), 4);
assert.equal(SEMESTER_FOUR_COURSES.reduce((sum, course) => sum + Number(course.contactHours.split("–")[2]), 0), 1);
assert.match(programme, /useState\("4"\)/, "Semester 4 should be the first visible semester");
assert.match(programme, /SEMESTER_FOUR_COURSES\.map/, "the Semester 4 page must render every registered course");
assert.match(programme, /className="semester-course-card"/, "Semester 4 courses must use the shared Semester 3 course-card style");
assert.ok((programme.match(/className="semester-course-grid"/g) ?? []).length >= 2, "Semesters 3 and 4 must share the same responsive course grid");
assert.doesNotMatch(programme, /semester-four-card|semester-four-grid/, "Semester 4 must not retain a separate course-card visual system");
assert.equal(PROGRAMME_SEMESTER_PLAN.length, 8);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.map((item) => item.semester), [1, 2, 3, 4, 5, 6, 7, 8]);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.map((item) => item.electiveSlots ?? 0), [0, 0, 0, 0, 0, 2, 2, 3]);
assert.equal(semesterCredits(1), 21);
assert.equal(semesterCredits(2), 23);
assert.equal(semesterCredits(3), 18);
assert.equal(semesterCredits(4), 23);
assert.equal(semesterCredits(5), 21);
assert.equal(semesterCredits(6), 15);
assert.equal(semesterCredits(7), 23);
assert.equal(semesterCredits(8), 3);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN[1].focusCourseCodes, ["CY110", "CY111", "MT160"]);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN[2].courseCodes, ["ME200", "WO200", "MT200", "MT201", "MT202", "MT203"]);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN[3].courseCodes, ["MT251", "MT252", "MT253", "MT254", "MT255", "MT256"]);
assert.ok(PROGRAMME_SEMESTER_PLAN[4].courseCodes.includes("MT305"));
assert.equal(PROGRAMME_ELECTIVE_POOL.length, 21);
assert.ok(PROGRAMME_ELECTIVE_POOL.some((course) => course.code === "MT493"));
assert.ok(PROGRAMME_ELECTIVE_POOL.every((course) => !PROGRAMME_SEMESTER_PLAN.some((item) => item.courseCodes.includes(course.code))));
assert.ok(HONORS_REQUIREMENT_NOTE.includes("15 additional credits"));
assert.ok(DEGREE_COURSES.some((course) => course.code === "MT494M" && course.category === "Minor Course"));
assert.ok(programme.includes("PROGRAMME_SEMESTER_PLAN"));
assert.ok(programme.includes("DEGREE_COURSES"));
assert.ok(programme.includes("HONORS_REQUIREMENT_NOTE"));
assert.ok(programme.includes("/semester-four/"));
assert.ok(programme.includes("ME200 · SEMESTER 3"));
assert.ok(programme.includes("Programme Specific Elective pool"));
assert.ok(programme.includes("Honours and Minor pathways"));
assert.match(stylesheet, /\.semester-course-grid/, "Semesters 3 and 4 need the shared responsive grid");
assert.match(stylesheet, /@media\(max-width:620px\)/, "the shared course grid must collapse to one column on mobile");
assert.match(stylesheet, /max-width: 1179px/, "the shared course grid must use the two-column tablet and narrow-desktop breakpoint");

console.log("Metallurgy Semester 4: six course sections, exact L–T–P patterns, 23 credits and responsive presentation passed.");
