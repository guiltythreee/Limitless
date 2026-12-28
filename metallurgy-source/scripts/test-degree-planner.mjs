import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEGREE_COURSES, HONORS_REQUIREMENT_NOTE, PROGRAMME_ELECTIVE_POOL, PROGRAMME_SEMESTER_PLAN } from "../app/degree-planner/catalog.ts";
import { HUB_COURSES } from "../app/courses/hub-courses.ts";
import {
  calculateDegreePlanMetrics,
  calculateWeeklyAllocations,
  isValidGradePoint,
  createPlannedCourse,
  sanitiseDegreePlan,
  DEFAULT_DEGREE_PLAN,
} from "../app/degree-planner/model.ts";

const byCode = new Map(DEGREE_COURSES.map((course) => [course.code, course]));
assert.equal(byCode.size, 78, "the catalogue must contain all 78 course rows in the supplied curriculum");
assert.equal(byCode.size, DEGREE_COURSES.length, "course codes must be unique");
const categoryCounts = Object.fromEntries(
  [...new Set(DEGREE_COURSES.map((course) => course.category))].map((category) => [
    category, DEGREE_COURSES.filter((course) => course.category === category).length,
  ]),
);
assert.deepEqual(categoryCounts, {
  "Basic Science Core": 6,
  "Engineering Science Core": 9,
  "Humanities and Social Science Core": 3,
  "Programme Core": 25,
  "Programme Specific Elective": 21,
  "Project": 2,
  "Mandatory Learning Course": 6,
  "Minor Course": 6,
});
assert.equal(byCode.get("MT493")?.category, "Programme Specific Elective");
assert.equal(byCode.get("MA110")?.credits, 3);
assert.equal(byCode.get("MT201")?.credits, 4);
assert.equal(byCode.get("MT454")?.title, "Modeling & Simulation in Materials Processes");
assert.equal(byCode.get("MT494M")?.credits, 4);
assert.equal(byCode.get("UC401")?.credits, 10);
assert.equal(byCode.get("UC401")?.confirmGpaTreatment, true);
assert.ok(HONORS_REQUIREMENT_NOTE.includes("15 additional credits"));
assert.ok(DEGREE_COURSES.some((course) => course.category === "Basic Science Core"));
assert.ok(DEGREE_COURSES.some((course) => course.category === "Programme Specific Elective"));
assert.ok(DEGREE_COURSES.some((course) => course.category === "Minor Course"));
assert.equal(PROGRAMME_SEMESTER_PLAN.length, 8, "the official plan must use eight actual semesters");
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.map((item) => item.semester), [1, 2, 3, 4, 5, 6, 7, 8]);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.map((item) => item.electiveSlots ?? 0), [0, 0, 0, 0, 0, 2, 2, 3]);
const courseByCode = new Map(DEGREE_COURSES.map((course) => [course.code, course]));
for (const semester of PROGRAMME_SEMESTER_PLAN) {
  assert.ok(semester.courseCodes.length > 0, "Semester " + semester.semester + " must contain assigned courses");
  for (const code of semester.courseCodes) {
    assert.ok(courseByCode.has(code), "Semester " + semester.semester + " references unknown catalogue course " + code);
  }
}
const semesterCredits = (semester) => {
  const row = PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === semester);
  return row.courseCodes.reduce((sum, code) => sum + courseByCode.get(code).credits, 0);
};
assert.equal(semesterCredits(1), 21);
assert.equal(semesterCredits(2), 23);
assert.equal(semesterCredits(3), 18);
assert.equal(semesterCredits(4), 23);
assert.equal(semesterCredits(5), 21);
assert.equal(semesterCredits(6), 15, "Semester 6 subtotal excludes unassigned elective slots");
assert.equal(semesterCredits(7), 23, "Semester 7 subtotal excludes its unassigned elective slots");
assert.equal(semesterCredits(8), 3, "Semester 8 subtotal excludes unassigned elective slots");
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 3).courseCodes,
  ["ME200", "WO200", "MT200", "MT201", "MT202", "MT203"]);
assert.deepEqual(PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 4).courseCodes,
  ["MT251", "MT252", "MT253", "MT254", "MT255", "MT256"]);
assert.ok(PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 2).courseCodes.includes("CY110"));
assert.ok(PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 2).courseCodes.includes("CY111"));
assert.ok(PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 2).courseCodes.includes("MT160"));
const firstYearFocus = PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 2).focusCourseCodes;
assert.deepEqual(firstYearFocus, ["CY110", "CY111", "MT160"]);
assert.equal(firstYearFocus.reduce((sum, code) => sum + courseByCode.get(code).credits, 0), 9);
const liveCourseCodes = HUB_COURSES.map((manifest) => manifest.code).sort();
assert.deepEqual(liveCourseCodes, ["MT200", "MT201", "MT202", "MT203", "WO200"].sort(),
  "programme map content availability must follow the actual live course hub, not catalogue presence");

assert.equal(PROGRAMME_ELECTIVE_POOL.length, 21);
assert.ok(PROGRAMME_ELECTIVE_POOL.some((course) => course.code === "MT493"));
assert.ok(PROGRAMME_ELECTIVE_POOL.every((course) =>
  !PROGRAMME_SEMESTER_PLAN.some((semester) => semester.courseCodes.includes(course.code))),
"programme-specific electives must remain unassigned unless the suggested plan names a course");


const entry = (code, semester, credits, gradePoint, gpaIncluded = true, difficulty = 3, confidence = 3) => ({
  id: code.toLowerCase() + "-s" + semester, code, title: code, credits, category: "test",
  semester, gradePoint, gpaIncluded, repeatOfBaseline: false, previousGradePoint: null, difficulty, confidence,
});
const plan = {
  currentCgpa: 7.2,
  currentCgpaCredits: 80,
  targetCgpa: 8,
  weeklyStudyHours: 24,
  entries: [
    entry("MT251", 4, 4, 9.5),
    entry("MT252", 4, 4, 8),
    entry("MT253", 4, 4, null),
    entry("UC401", 4, 10, 10, null),
    entry("MT306", 5, 3, 0),
    entry("CV110", 5, 1, 10, false),
  ],
};
const metrics = calculateDegreePlanMetrics(plan);
assert.equal(metrics.plannedCourseCount, 6);
assert.equal(metrics.plannedCredits, 26);
assert.equal(metrics.gpaCredits, 15, "unconfirmed and excluded MLC credits must not enter CGPA denominator");
assert.equal(metrics.unconfirmedGpaCourses, 1);
assert.equal(metrics.pendingGradeCourses, 1);
assert.equal(metrics.assignedGradeCredits, 11);
assert.ok(Math.abs((metrics.semesters[0].sgpa ?? 0) - 8.75) < 1e-10, "semester SGPA must be credit weighted");
assert.equal(metrics.semesters[1].sgpa, 0, "zero-point grades still count in the GPA denominator");
assert.ok(metrics.projectedCgpa !== null);
assert.ok(metrics.requiredAverage !== null);
const expectedRequired = (8 * (80 + 15) - 7.2 * 80) / 15;
assert.ok(Math.abs(metrics.requiredAverage - expectedRequired) < 1e-10);

const impossible = calculateDegreePlanMetrics({
  ...plan, targetCgpa: 10, currentCgpa: 5,
  entries: [entry("MT251", 4, 4, null)],
});
assert.equal(impossible.targetImpossible, true);
const already = calculateDegreePlanMetrics({
  ...plan, targetCgpa: 7, currentCgpa: 8,
  entries: [entry("MT251", 4, 4, null)],
});
assert.equal(already.targetAlreadyMet, true);

const repeat = calculateDegreePlanMetrics({
  currentCgpa: 7.2,
  currentCgpaCredits: 80,
  targetCgpa: 8,
  weeklyStudyHours: 24,
  entries: [{
    ...entry("MT201", 4, 4, 8),
    repeatOfBaseline: true,
    previousGradePoint: 4,
  }],
});
assert.equal(repeat.gpaCredits, 0, "repeat credits must not be added to the CGPA denominator");
assert.equal(repeat.repeatCredits, 4);
assert.ok(Math.abs((repeat.projectedCgpa ?? 0) - 7.4) < 1e-10, "repeat should apply only the grade-point delta");
assert.equal(repeat.requiredAverage, null, "a repeat alone does not create new denominator credits");

const weekly = calculateWeeklyAllocations([
  entry("A", 4, 4, null, true, 5, 1),
  entry("B", 4, 4, null, true, 2, 5),
  entry("C", 4, 2, null, true, 3, 3),
], 24);
assert.equal(weekly.reduce((sum, row) => sum + row.hours, 0), 24);
assert.ok(weekly[0].hours > weekly[1].hours, "higher-credit, harder, lower-confidence course gets more time");
assert.deepEqual(calculateWeeklyAllocations([], 24), []);
assert.equal(isValidGradePoint(9.5), true, "fractional grade points are accepted");
assert.equal(isValidGradePoint(0), true, "zero-point grade remains valid");
assert.equal(isValidGradePoint(10.1), false, "grade points above ten are rejected");

const custom = createPlannedCourse(byCode.get("UC401"), 4);
assert.equal(custom.gpaIncluded, null, "MLC GPA treatment must be confirmed by the learner");
assert.equal(custom.gradePoint, null);
assert.equal(createPlannedCourse(byCode.get("MT201"), 4).gpaIncluded, true);
assert.equal(createPlannedCourse(byCode.get("MT201"), 4).repeatOfBaseline, false);

const sanitised = sanitiseDegreePlan({
  ...DEFAULT_DEGREE_PLAN,
  currentCgpa: 15,
  currentCgpaCredits: 80,
  targetCgpa: 12,
  weeklyStudyHours: 400,
  entries: [
    entry("MT251", 4, 4, 11),
    entry("MT251", 5, 4, 9),
    entry("INVALID", 9, 4, 8),
  ],
});
assert.equal(sanitised.currentCgpa, null);
assert.equal(sanitised.currentCgpaCredits, 80);
assert.equal(sanitised.targetCgpa, 10);
assert.equal(sanitised.weeklyStudyHours, 100);
assert.equal(sanitised.entries.length, 1, "duplicate courses and invalid semester values are discarded");
assert.equal(sanitised.entries[0].gradePoint, null);

const plannerPage = readFileSync(new URL("../app/degree-planner/page.tsx", import.meta.url), "utf8");
assert.match(plannerPage, /Live course available/);
assert.match(plannerPage, /Catalogue entry only/);
const cloudSync = readFileSync(new URL("../../supabase/cloud-sync.js", import.meta.url), "utf8");
const syncRegistry = readFileSync(new URL("../../docs/CLOUD_SYNC_STORAGE_REGISTRY.md", import.meta.url), "utf8");
assert.match(cloudSync, /"mm-degree-planner-v1"/);
assert.match(syncRegistry, /`mm-degree-planner-v1`/);

console.log("Metallurgy degree planner: PDF catalogue completeness, numeric CGPA projections, repeat handling, MLC treatment, allocation and sync registration passed.");
