import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { METALLURGY_STUDIES_REGISTRATION } from "../app/studies/registration.ts";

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
  "Calibration", "validation", "uncertainty", "beneficiation", "pyrometallurgy", "hydrometallurgy", "Transport Phenomena", "Fourier heat conduction", "glass-transition temperature", "stress transformations", "experimental scatter", "heat-treatment schedules", "energy–yield–quality trade-offs",
  "Mathematics", "Quant Trading"
]) {
  assert.ok(page.toLowerCase().includes(required.toLowerCase()), "study path must include substantive subject coverage: " + required);
}

const registeredContentIds = new Set(METALLURGY_STUDIES_REGISTRATION.content.map((item) => item.id));
for (const match of page.matchAll(/progressIds:\s*\[([^\]]*)\]/g)) {
  const ids = [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]);
  assert.ok(ids.length > 0, "every unit with a progress mapping must name at least one source record");
  for (const id of ids) {
    assert.ok(registeredContentIds.has(id), "study path progress id must belong to the existing registration: " + id);
  }
}

for (const route of ["/mt200/", "/mt201/", "/mt202/", "/mt203/", "/wo200/"]) {
  assert.ok(page.includes(route), "study path must link to the existing course route: " + route);
}
assert.ok(page.includes("https://nptel.ac.in/courses/113107078"), "study path must link to the verified NPTEL materials course");
assert.ok(page.includes("https://nptel.ac.in/courses/113105441"), "study path must link to the exact extractive metallurgy course");
assert.ok(page.includes("https://nptel.ac.in/courses/113105098"), "study path must link to the exact ironmaking and steelmaking course");
assert.ok(page.includes("https://nptel.ac.in/courses/112106237"), "study path must link to transport phenomena in materials");
assert.ok(page.includes("https://gate2027.iitm.ac.in/exam_papers_and_syllabus"), "study path must link to the official GATE syllabus");
assert.ok(page.includes('href="../../mathematics/"'), "mathematical theory must link to its canonical Mathematics owner");
assert.ok(page.includes('href="../../quant-trading/"'), "Quant Trading must remain a separate pathway");
assert.ok(page.includes("does not yet ship native theory lessons"), "MT201 theory coverage must be described honestly");
assert.match(page, /does not assign.*semesters 4–8/i, "the NITK source must not be converted into invented semester assignments");
assert.ok(programme.includes('href="/study-path/"'), "Metallurgy programme hub must expose the study path");
assert.ok(career.includes('href="/study-path/"'), "career pathways must link back to the learning path");
assert.match(layout, /study-path\/study-path\.css/, "study path stylesheet must load through the existing app layout");
assert.match(workflow, /npm run test:study-path/, "Metallurgy regression must run study-path coverage tests");
assert.match(workflow, /out\/study-path\/index\.html/, "static export must verify the study path route");
console.log("Metallurgy Study Path: substantive curriculum units, lesson coverage, course links, canonical mathematics ownership and static-export wiring passed.");
