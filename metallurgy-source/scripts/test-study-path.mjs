import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";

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
  "Calibration", "validation", "uncertainty", "beneficiation", "pyrometallurgy",
  "hydrometallurgy", "Transport Phenomena", "Fourier heat conduction",
  "glass-transition temperature", "stress transformations", "experimental scatter",
  "heat-treatment schedules", "energy–yield–quality trade-offs",
  "Mathematics", "Quant Trading"
]) {
  assert.ok(page.toLowerCase().includes(required.toLowerCase()), "study path must retain substantive subject coverage: " + required);
}

// First-use experience: one topic is active, and the rest of the outline is opt-in.
assert.match(page, /const \[activeIndex, setActiveIndex\] = useState\(0\)/, "first use must begin at the first prerequisite");
assert.match(page, /const \[showSequence, setShowSequence\] = useState\(false\)/, "the full sequence must start hidden");
assert.match(page, /const unit = UNITS\[activeIndex\]/, "the screen must bind to one active topic");
assert.match(page, /\{showSequence && \(/, "the outline must only render after an explicit request");
assert.match(page, /aria-expanded=\{showSequence\}/, "the sequence toggle must expose its state accessibly");
assert.match(page, /setShowSequence\(false\)/, "choosing a topic must close the outline again");
assert.match(page, /className="sp-primary-action"/, "the active topic must have one clear primary action");
assert.match(page, /className="sp-topic-navigation"/, "the sequence must provide direct previous/next navigation");
assert.match(page, /Read the full explanation/, "deeper theory must remain available on demand");
assert.match(page, /Check your understanding/, "self-check questions must remain available on demand");
assert.match(page, /Course material and study task/, "secondary references and tasks must remain available");
for (const href of [
  '/mt202/?chapter=ch01',
  '/mt201/?chapter=ch08',
  '/mt202/?chapter=ch03',
  '/mt200/',
  'https://nptel.ac.in/courses/113105441',
  '/mt202/?chapter=ch02',
  'https://pycalphad.org/docs/latest/'
]) {
  assert.ok(page.includes('startHref: "' + href + '"'), "each topic must have one intentional start route: " + href);
}

// No competing curriculum dashboard, status counters or parallel choice grids.
for (const obsolete of ["sp-start-grid", "sp-side-sequence", "sp-quant-grid", "sp-method-grid", "sp-resource-list", "sp-project-options", "readProgress", "practiceActivity", "progressIds:"]) {
  assert.ok(!page.includes(obsolete), "initial study experience must not reintroduce competing UI: " + obsolete);
}

for (const route of ["/mt200/", "/mt201/", "/mt202/", "/mt203/", "/wo200/"]) {
  assert.ok(page.includes(route), "study path must retain relevant existing course route: " + route);
}
assert.ok(page.includes("https://nptel.ac.in/courses/113107078"), "supplementary materials course must remain available");
assert.equal((page.match(/resources: \[/g) ?? []).length, 7, "each of the seven units must define its own topic-matched resource set");
assert.match(page, /Supplementary learning resources/, "each active topic must expose its supplementary resources");
assert.match(page, /External material is optional and supports—not replaces—the explanation above/, "external references must remain supplementary");
for (const title of [
  "Phase Diagrams in Materials Science and Engineering",
  "Diffusion in Solids",
  "Principles of Extractive Metallurgy",
  "Corrosion – Part I",
  "Introductory Materials Informatics"
]) assert.ok(page.includes(title), "topic-specific resource must be present: " + title);
assert.ok(page.includes("https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/MT_GATE2027_Syllabus.pdf"), "official GATE Metallurgical Engineering syllabus PDF must remain directly available");
assert.ok(page.includes('format: "Course syllabus"'), "a syllabus PDF must not be labelled as lecture notes");
assert.ok(!page.includes("https://nptel.ac.in/courses?all=1&discipline=113"), "topic links must not send learners to the generic NPTEL catalogue");
for (const href of [
  "https://nptel.ac.in/courses/113104068",
  "https://nptel.ac.in/courses/113101003",
  "https://nptel.ac.in/courses/113104104",
  "https://nptel.ac.in/courses/113104634"
]) assert.ok(page.includes(href), "verified topic-specific NPTEL course link must remain available: " + href);
assert.ok(page.includes('href="../../mathematics/"'), "mathematical theory must link to canonical Mathematics");
assert.ok(page.includes('href="../../quant-trading/"'), "Quant Trading must remain a separate pathway");
assert.ok(page.includes("does not yet ship native theory lessons"), "MT201 theory gap must be described honestly");
assert.match(page, /does not allocate.*Semesters 4–8/i, "the NITK source must not be converted into invented semester assignments");
assert.ok(programme.includes('href="/study-path/"'), "Metallurgy programme hub must expose the study path");
assert.ok(career.includes('href="/study-path/"'), "career pathways must link to the study path");
assert.match(layout, /study-path\/study-path\.css/, "study path stylesheet must load");
assert.match(workflow, /npm run test:study-path/, "Metallurgy regression must run study-path checks");
assert.match(workflow, /out\/study-path\/index\.html/, "static export must verify the route");

if (process.argv.includes("--export")) {
  const html = readFileSync(new URL("../out/study-path/index.html", import.meta.url), "utf8");
  const document = new JSDOM(html).window.document;
  assert.equal(document.querySelectorAll(".sp-focus").length, 1, "first screen must contain exactly one active topic");
  assert.equal(document.querySelectorAll(".sp-primary-action a").length, 1, "first screen must present exactly one primary action");
  assert.equal(document.querySelectorAll(".sp-topic-choice").length, 0, "topic alternatives must not appear before the user opens the sequence");
  assert.equal(document.querySelectorAll(".semester-sidebar").length, 0, "the first screen must not have a parallel topic sidebar");
  assert.equal(document.querySelectorAll(".sp-start-grid, .sp-quant-grid, .sp-method-grid, .sp-resource-list, .sp-project-options").length, 0, "the old parallel card grids must not return");
  assert.equal(document.querySelectorAll(".sp-sequence-toggle[aria-expanded='false']").length, 1, "the full outline must start closed");
  assert.ok([...document.querySelectorAll("details")].every((details) => !details.open), "all optional detail groups must start closed");
  assert.match(document.querySelector(".sp-focus h2")?.textContent ?? "", /Atomic structure, crystals and defects/, "the first topic must be the first prerequisite");
  console.log("Metallurgy Study Path export: one topic and one primary action visible; sequence and optional detail hidden.");
} else {
  console.log("Metallurgy Study Path source: curriculum retained and first-use cognitive-load contract passed.");
}
