import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_COURSES } from "../app/semester-four-courses.ts";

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
assert.equal(SEMESTER_FOUR_COURSES.reduce((sum, course) => sum + Number(course.contactHours.split("–")[1]) + Number(course.contactHours.split("–")[2]), 0), 6);
assert.match(programme, /useState\("4"\)/, "Semester 4 should be the first visible semester");
assert.match(programme, /SEMESTER_FOUR_COURSES\.map/, "the Semester 4 page must render every registered course");
assert.match(programme, /semester-four-card/, "each course must render as a dedicated section");
assert.match(programme, /Detailed lecture topics and learning materials can be added from the official course syllabi/, "unprovided syllabus details must not be invented");
assert.match(stylesheet, /\.semester-four-grid/, "Semester 4 sections need a responsive grid");
assert.match(stylesheet, /@media\(max-width:760px\)/, "the course grid must collapse for mobile");

console.log("Metallurgy Semester 4: six course sections, exact L–T–P patterns, 23 credits and responsive presentation passed.");
