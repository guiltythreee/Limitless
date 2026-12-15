import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../app/study-path/page.tsx", import.meta.url), "utf8");
const programme = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
const career = readFileSync(new URL("../app/career-pathways/page.tsx", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const workflow = readFileSync(new URL("../../.github/workflows/test-metallurgy.yml", import.meta.url), "utf8");

for (const required of [
  "Atomic structure, crystals and defects",
  "Thermodynamics and phase equilibria",
  "Diffusion, kinetics and phase transformations",
  "Mechanical behaviour, testing and failure",
  "Extractive metallurgy and process engineering",
  "Characterisation, corrosion and advanced materials",
  "Computational materials science",
  "Hall–Petch", "Gibbs phase rule", "JMAK form", "Bragg's law",
  "Calibration", "validation", "uncertainty",
  "Mathematics", "Quant Trading", "There is no Metallurgical Engineering paper"
]) {
  assert.ok(page.toLowerCase().includes(required.toLowerCase()), "study path must include substantive subject coverage: " + required);
}

for (const route of ["/mt200/", "/mt201/", "/mt202/", "/mt203/", "/wo200/"]) {
  assert.ok(page.includes(route), "study path must link to the existing course route: " + route);
}
assert.ok(page.includes("https://nptel.ac.in/courses/113107078"), "study path must link to the verified NPTEL materials course");
assert.ok(page.includes("https://gate2027.iitm.ac.in/exam_papers_and_syllabus"), "study path must link to the official GATE syllabus");
assert.ok(page.includes('href="../../mathematics/"'), "mathematical theory must link to its canonical Mathematics owner");
assert.ok(page.includes('href="../../quant-trading/"'), "Quant Trading must remain a separate pathway");
assert.ok(page.includes("does not yet ship native theory lessons"), "MT201 theory coverage must be described honestly");
assert.ok(page.includes("does not assign them to semesters"), "the NITK source must not be converted into invented semester assignments");
assert.ok(programme.includes('href="/study-path/"'), "Metallurgy programme hub must expose the study path");
assert.ok(career.includes('href="/study-path/"'), "career pathways must link back to the learning path");
assert.match(layout, /study-path\/study-path\.css/, "study path stylesheet must load through the existing app layout");
assert.match(workflow, /npm run test:study-path/, "Metallurgy regression must run study-path coverage tests");
assert.match(workflow, /out\/study-path\/index\.html/, "static export must verify the study path route");
console.log("Metallurgy Study Path: substantive curriculum units, lesson coverage, course links, canonical mathematics ownership and static-export wiring passed.");
