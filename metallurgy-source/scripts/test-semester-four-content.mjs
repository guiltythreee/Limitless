import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEMESTER_FOUR_COURSES, SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE } from "../app/semester-four-courses.ts";
import { DEGREE_COURSES, PROGRAMME_SEMESTER_PLAN } from "../app/degree-planner/catalog.ts";
import { HUB_COURSES } from "../app/courses/hub-courses.ts";
import { METALLURGY_STUDIES_REGISTRATION } from "../app/studies/registration.ts";
import { METALLURGY_CURRICULUM_QUALITY_PROFILES } from "../app/studies/curriculum-quality-profiles.ts";
import { validateCurriculumQualityConceptArchetypeEvidence } from "../../shared/studies/curriculum-quality-topic-archetypes.mjs";
import { auditCurriculumQualityProfiles } from "../../shared/studies/curriculum-quality-contract.mjs";
import { parseLessonFile } from "../app/platform/lesson-content.ts";
import { readFileSync as readSource } from "node:fs";


const semester3 = PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 3);
const semester4 = PROGRAMME_SEMESTER_PLAN.find((item) => item.semester === 4);
assert.ok(semester3 && semester4, "Semesters 3 and 4 must exist in the canonical programme plan");
assert.deepEqual(semester3.courseCodes, ["ME200", "WO200", "MT200", "MT201", "MT202", "MT203"]);
assert.equal(semester3.courseCodes.reduce((sum, code) => sum + (DEGREE_COURSES.find((course) => course.code === code)?.credits ?? 0), 0), 18);
assert.deepEqual(semester4.courseCodes, SEMESTER_FOUR_COURSES.map((course) => course.code));
assert.equal(semester4.courseCodes.reduce((sum, code) => sum + (DEGREE_COURSES.find((course) => course.code === code)?.credits ?? 0), 0), 23);
assert.deepEqual(HUB_COURSES.map((course) => course.code).sort(), ["MT200", "MT201", "MT202", "MT203", "WO200"].sort());
assert.ok(HUB_COURSES.every((course) => course.capabilities.practice), "all five content-backed Semester 3 courses must retain their native practice capability");
assert.ok(!HUB_COURSES.some((course) => course.code === "ME200"), "catalogue-only ME200 must not be registered as a content-backed course");
const registeredSemesterFour = SEMESTER_FOUR_COURSES.map((course) => {
  const courseId = course.code.toLowerCase();
  const courseRef = METALLURGY_STUDIES_REGISTRATION.content.find((item) => item.id === courseId);
  assert.ok(courseRef?.capabilities?.includes("practice"), course.code + " course must advertise its real practice workspace");
  assert.ok(!courseRef.capabilities.includes("assessment"), course.code + " must not imply a formal assessment system");
  for (const topic of course.topics) {
    const topicId = courseId + ":" + topic.id;
    const topicRef = METALLURGY_STUDIES_REGISTRATION.content.find((item) => item.id === topicId);
    const lessonRef = METALLURGY_STUDIES_REGISTRATION.content.find((item) => item.id === topicId + ":lesson");
    assert.ok(topicRef?.capabilities?.includes("practice"), topicId + " topic must advertise practice");
    assert.ok(lessonRef?.capabilities?.includes("practice"), topicId + " lesson must advertise its authored exercises");
  }
  return courseId;
});
assert.equal(registeredSemesterFour.length, 6);
const programmeLanding = readSource(new URL("../app/page.tsx", import.meta.url), "utf8");
assert.ok(programmeLanding.includes("ME200 · SEMESTER 3") && programmeLanding.includes("semester-catalogue-only"), "ME200 must remain visible as a catalogue-only Semester 3 entry");
assert.ok(SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE.includes("2025 NITK curriculum") && SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE.includes("AY 2026–27"), "the old Semester 4 course set must declare its cohort applicability and 2026–27 exclusion");
assert.ok(programmeLanding.includes("SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE") && programmeLanding.includes("semester-four-scope-note"), "the programme landing must visibly display the 2025 curriculum scope on Semester 4");
assert.ok(programmeLanding.includes('<Link className="semester-course-card" href={`/semester-four/'), "Semester 4 must use the shared Semester 3 course-card component styles");
assert.ok((programmeLanding.match(/className="semester-course-grid"/g) ?? []).length >= 2, "Semesters 3 and 4 must use the same course-grid layout");
const semesterFourCourseClient = readSource(new URL("../app/components/SemesterFourCourseClient.tsx", import.meta.url), "utf8");
assert.ok(semesterFourCourseClient.includes("SEMESTER_FOUR_CURRICULUM_SCOPE_NOTE") && semesterFourCourseClient.includes("semester-four-scope-note"), "direct Semester 4 course routes must visibly display the cohort scope");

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

// MT253 syllabus-critical routes must be taught in the learner-facing bundles,
// not merely named in internal plans or project briefs.
const mt253Bundle = JSON.parse(readFileSync(new URL("../public/data/semester-four/mt253.json", import.meta.url), "utf8"));
assert.ok(mt253Bundle.l4.sections[3].body.includes("Imperial Smelting Process"), "MT253 must teach the zinc-lead ISP route");
assert.ok(mt253Bundle.l4.sections[3].body.includes("Pidgeon silicothermic route") && mt253Bundle.l4.sections[3].body.includes("Kroll process"), "MT253 must explain magnesium and halide extraction routes");
assert.ok(mt253Bundle.l4.formulas.some((item) => item.expr === "2\\mathrm{MgO}+2\\mathrm{CaO}+\\mathrm{Si}\\to2\\mathrm{Mg}(g)+\\mathrm{Ca}_{2}\\mathrm{SiO}_{4}"), "MT253 must expose the simplified Pidgeon stoichiometry");
assert.ok(mt253Bundle.l5.sections[1].body.includes("Cadmium") && mt253Bundle.l5.sections[1].body.includes("\\mathrm{Cd}^{2+}+\\mathrm{Zn}\\to\\mathrm{Cd}+\\mathrm{Zn}^{2+}"), "MT253 must teach cadmium by-product cementation");
assert.ok(mt253Bundle.l6.sections[1].body.includes("Nickel carbonyl refining") && mt253Bundle.l6.sections[1].body.includes("Nickel carbonyl is acutely toxic"), "MT253 must explain nickel carbonyl refining and its industrial safety boundary");
assert.ok(mt253Bundle.l6.sections[1].body.includes("electrolytic nickel refining"), "MT253 must distinguish nickel electrorefining from electrowinning");
assert.ok(mt253Bundle.l4.sections[2].body.includes("fire-refined copper") && mt253Bundle.l4.sections[2].body.includes("electrorefining") && mt253Bundle.l4.sections[2].body.includes("anode slime"), "MT253 must complete the copper matte-to-blister-to-fire-refined-anode-to-cathode route");
assert.ok(mt253Bundle.l5.sections[2].body.includes("acidified") && mt253Bundle.l5.sections[2].body.includes("electrolyte") && mt253Bundle.l5.sections[2].body.includes("anode slime"), "MT253 must distinguish copper electrorefining electrolyte, soluble impurities and anode slime");
for (const name of ["Copper electrorefining anode reaction", "Copper electrorefining cathode reaction", "Copper cathode mass from Faraday's law", "Anode-slime by-product recovery"]) assert.ok(mt253Bundle.l5.formulas.some((item) => item.name === name), "MT253 copper electrorefining formula sheet must include " + name);
const mt253CuRefining = mt253Bundle.l5.exercises[3];
assert.ok(mt253CuRefining.prompt.includes("500\\,\\mathrm{kg}") && mt253CuRefining.prompt.includes("15.0\\,\\mathrm{kA}") && mt253CuRefining.prompt.includes("anode slime"), "MT253 copper electrorefining practice must expose its anode assay and cell operating data");
assert.ok(mt253CuRefining.solution.includes("405.4\\,\\mathrm{kg}") && mt253CuRefining.solution.includes("0.950\\,\\mathrm{kg}\\,\\mathrm{Ag}") && mt253CuRefining.solution.includes("0.490\\,\\mathrm{kg}\\,\\mathrm{Au}"), "MT253 copper electrorefining practice must calculate cathode copper and Ag/Au slime recovery");
assert.ok(mt253CuRefining.solution.includes("84.6\\,\\mathrm{kg}") && mt253CuRefining.solution.includes("Do not assign all of this difference to slime"), "MT253 copper electrorefining practice must keep the copper material-balance boundary explicit");
const mt253StoichiometrySection = mt253Bundle.l6.sections.find((section) => section.heading.startsWith("6.4 "));
assert.ok(mt253StoichiometrySection?.body.includes("limiting reactant") && mt253StoichiometrySection.body.includes("mass-balance closure"), "MT253 must teach a repeatable stoichiometric and balance-closure workflow");
assert.ok(mt253Bundle.l6.formulas.some((item) => item.name === "Moles from mass" && item.expr === "n=\\frac{m}{M}"), "MT253 must expose the mass-to-moles conversion");
assert.ok(mt253Bundle.l6.formulas.some((item) => item.name === "Limiting-reagent extent" && item.expr.includes("\\min\\left(\\frac{n_{i}}{\\nu_{i}}\\right)")), "MT253 must expose limiting-reagent analysis");
assert.ok(mt253Bundle.l6.examples[1].title.includes("Multi-component sulphide roasting balance"), "MT253 must include a multi-component roasting worked example");
assert.ok(mt253Bundle.l6.examples[1].steps.some((step) => step.includes("14.6076\\,\\mathrm{kmol}") && step.includes("467.44\\,\\mathrm{kg}")), "MT253 roasting example must retain the theoretical oxygen calculation");
assert.ok(mt253Bundle.l6.examples[1].steps.some((step) => step.includes("3408.2567\\,\\mathrm{kg}") && step.includes("100.00\\%")), "MT253 roasting example must close the unrounded total mass balance");
assert.ok(mt253Bundle.l6.exercises[1].prompt.includes("250\\,\\mathrm{kg}") && mt253Bundle.l6.exercises[2].prompt.includes("percentage excess") && mt253Bundle.l6.exercises[3].prompt.includes("limiting reactant"), "MT253 practice must assess reagent demand, excess and limiting reactants");

const p3DataPack = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md", import.meta.url), "utf8");
assert.ok(p3DataPack.includes("Instructor validation — reference results, not part of the student handout"), "MT253-P3 reference answers must remain clearly separated from student data");
assert.ok(p3DataPack.includes("inputs = 1000.00 kg feed") && p3DataPack.includes("Outputs = 277.50 kg matte") && p3DataPack.includes("= **2618.31 kg**"), "MT253-P3 must retain its closed input/output mass-balance check");

// The existing curriculum-quality profile system must cover every S4 course
// and resolve every evidence locator to its source-owned lesson bundle.
const semesterFourProfiles = METALLURGY_CURRICULUM_QUALITY_PROFILES.filter((profile) => profile.profileId.startsWith("metallurgy.mt25"));
const qualityAudit = auditCurriculumQualityProfiles([METALLURGY_STUDIES_REGISTRATION]);
const qualityAuditProfiles = qualityAudit.profiles.filter((profile) => profile.profileId?.startsWith("metallurgy.mt25"));
assert.equal(qualityAuditProfiles.length, 6, "the existing curriculum-quality audit must discover all six Semester 4 profiles");
assert.ok(qualityAuditProfiles.every((profile) => profile.qualityStatus === "needs-review" && profile.errorCount === 0), "draft profiles must pass deterministic structure without claiming academic approval");
assert.ok(qualityAudit.findings.some((finding) => finding.code === "curriculum-quality-core-worked-example-missing" && finding.profileId?.startsWith("metallurgy.mt25")), "the audit must retain the open worked-example quality gap instead of silently passing it");

assert.equal(semesterFourProfiles.length, 6, "all six Semester 4 courses need profiles in the existing quality system");
for (const course of SEMESTER_FOUR_COURSES) {
  const courseId = course.code.toLowerCase();
  const profile = semesterFourProfiles.find((item) => item.unitId === courseId);
  assert.ok(profile, course.code + " quality profile must exist");
  assert.equal(profile.review?.profileStatus, "draft", course.code + " must remain unapproved");
  assert.equal(profile.scope.scopeReviewStatus, "pending", course.code + " scope must remain pending academic review");
  assert.deepEqual(profile.scope.core, course.topics.map((topic) => topic.title), course.code + " authored lesson topics must be classified as proposed core scope for evidence auditing");
  assert.deepEqual(profile.scope.planned, [], course.code + " must not label already-authored lessons as merely planned");
  assert.deepEqual(profile.references, [], course.code + " must not claim unverified references");
  const expectedOutcomeCounts = { mt251: 3, mt252: 3, mt253: 3, mt254: 2, mt255: 3, mt256: 3 };
  assert.equal(profile.outcomes.length, expectedOutcomeCounts[courseId], course.code + " must map every outcome family from the curriculum draft");
  assert.ok(profile.outcomes.every((outcome) => ["teaching", "demonstration", "practice", "assessment"].every((kind) => outcome.evidence[kind]?.length > 0)), course.code + " outcomes must map all four evidence types");
  for (const outcome of profile.outcomes) for (const contentId of outcome.evidence.teaching) assert.ok(course.topics.some((topic) => contentId === courseId + ":" + topic.id + ":lesson"), course.code + " outcome evidence must resolve to a registered lesson");
  const coveredLessonIds = new Set(profile.outcomes.flatMap((outcome) => outcome.evidence.teaching));
  assert.deepEqual([...coveredLessonIds].sort(), course.topics.map((topic) => courseId + ":" + topic.id + ":lesson").sort(), course.code + " outcome map must cover all six registered lessons");
  for (const outcome of profile.outcomes) assert.deepEqual(outcome.evidence.demonstration, outcome.evidence.teaching);
  for (const outcome of profile.outcomes) assert.deepEqual(outcome.evidence.practice, outcome.evidence.teaching);
  for (const outcome of profile.outcomes) assert.deepEqual(outcome.evidence.assessment, outcome.evidence.teaching);
  assert.ok(profile.sourceEvidence.sourcePaths.includes("docs/METALLURGY_SEMESTER_4_CURRICULUM_DRAFT.md"), course.code + " outcome source must be recorded");
  assert.equal(profile.topicEvidence?.length, 6, course.code + " must map all six topics to source evidence");
  const bundle = JSON.parse(readFileSync(new URL("../public/data/semester-four/" + courseId + ".json", import.meta.url), "utf8"));
  for (const topic of course.topics) {
    const evidence = profile.topicEvidence.find((item) => item.topicId === courseId + ":" + topic.id);
    assert.ok(evidence, course.code + " " + topic.id + " evidence must resolve");
    assert.equal(evidence.evidenceContentId, courseId + ":" + topic.id + ":lesson");
    assert.equal(evidence.scopeClass, "core");
    assert.equal(evidence.concepts[0].id, courseId + ":" + topic.id, "concept evidence must reuse the stable registered topic ID");
    assert.equal(evidence.concepts.length, 1);
    const concept = evidence.concepts[0];
    assert.deepEqual(concept.workedExamples, [], "do not fabricate worked-example quality records before subject review");
    const archetypeReport = validateCurriculumQualityConceptArchetypeEvidence(concept);
    assert.equal(archetypeReport.findings.length, 0, course.code + " " + topic.id + " concept must satisfy the shared archetype vocabulary and required elements");
    assert.deepEqual(concept.canonicalElements.map((item) => item.evidence.map((reference) => reference.locator)), [["sections[0]"], ["sections[1]"], ["examples[0]", "examples[1]"]]);
    const exampleEvidence = concept.canonicalElements.find((item) => item.kind === "canonical-example").evidence;
    assert.equal(exampleEvidence.length, 2);
    for (const example of exampleEvidence) {
      const index = Number(example.locator.match(/^examples\[(\d+)\]$/)?.[1]);
      assert.ok(Number.isInteger(index) && bundle[topic.id].examples[index], course.code + " " + topic.id + " worked-example locator must resolve");
    }
    const practice = concept.practiceFamilies[0].stages[0].evidence;
    assert.equal(practice.length, 6);
    for (const item of practice) {
      const index = Number(item.locator.match(/^exercises\[(\d+)\]$/)?.[1]);
      assert.ok(Number.isInteger(index) && bundle[topic.id].exercises[index], course.code + " " + topic.id + " exercise locator must resolve");
    }
    assert.ok(bundle[topic.id].checkpoint?.trim(), course.code + " " + topic.id + " formative assessment checkpoint must exist");
  }
}
const lessonView = readSource(new URL("../app/courses/LessonView.tsx", import.meta.url), "utf8");
const practiceWorkspace = readSource(new URL("../app/components/CoursePracticeWorkspace.tsx", import.meta.url), "utf8");
const courseClient = readSource(new URL("../app/components/SemesterFourCourseClient.tsx", import.meta.url), "utf8");
assert.match(lessonView, /lesson\.exercises/, "the reader must render solved practice");
assert.match(lessonView, /<details>/, "exercise solutions must be collapsed by default");
assert.match(lessonView, /lesson\.checkpoint/, "the reader must render the lesson checkpoint");
assert.ok(courseClient.includes("CoursePracticeWorkspace"), "each Semester 4 course must expose the shared practice workspace");
assert.ok(courseClient.includes("item.lesson.exercises"), "the workspace must use authored exercises");
assert.ok(courseClient.includes('setMode("practice")'), "learners must be able to enter practice mode");
assert.ok(practiceWorkspace.includes("mm-${courseCode.toLowerCase()}-mcq-practice-v1"), "each course must have an isolated MCQ answer key");
assert.ok(practiceWorkspace.includes("localStorage.getItem(storageKey)"), "existing drafts must be restored");
assert.ok(practiceWorkspace.includes("localStorage.setItem(storageKey"), "practice drafts must be saved locally");
assert.ok(practiceWorkspace.includes("Check answer") && practiceWorkspace.includes("type=\"radio\""), "practice must use selectable, automatically checkable MCQs");
assert.ok(practiceWorkspace.includes("Explanation") && practiceWorkspace.includes("current.solution"), "the authored worked explanation must appear after grading");
assert.ok(!practiceWorkspace.includes("<textarea"), "practice must not request ungradable written solutions");
assert.ok(practiceWorkspace.includes("items[index]"), "only the current question should be rendered");
console.log("Semester 4 lessons: 36 lessons, 72 worked examples, 216 MCQ practice items, 36 checkpoints and six dedicated practice workspaces passed.");


// MT254 syllabus-critical coverage added during the 2026-12-27 remediation.
const mt254LessonSources = [2, 3, 4, 5, 6].map((n) => readSource(new URL(`../../docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS_${String(n).padStart(2, "0")}.md`, import.meta.url), "utf8"));
const mt254SourceText = mt254LessonSources.join("\\n");
for (const topic of ["stereographic projection", "pole figure", "D50", "field-ion microscopy (FIM)", "electron optics", "scanning tunnelling microscopy (STM)"]) {
  assert.ok(mt254SourceText.toLowerCase().includes(topic.toLowerCase()), "MT254 source must explicitly teach " + topic);
}
const mt254Bundle = JSON.parse(readSource(new URL("../public/data/semester-four/mt254.json", import.meta.url), "utf8"));
const mt254BundleText = JSON.stringify(mt254Bundle).toLowerCase();
assert.ok(mt254SourceText.includes("projected from the south pole") && mt254BundleText.includes("projected from the south pole"), "MT254 stereographic projection convention must match its half-angle formula");
for (const topic of ["stereographic projection", "pole figure", "d50", "field-ion microscopy", "electron optics", "scanning tunnelling microscopy"]) {
  assert.ok(mt254BundleText.includes(topic), "MT254 learner bundle must include " + topic);
}
for (const topic of ["Laue method", "rotating-crystal method", "tetragonal lattice", "hexagonal lattice", "solvus", "superlattice reflections"]) {
  assert.ok(mt254SourceText.toLowerCase().includes(topic.toLowerCase()), "MT254 source must explicitly teach " + topic);
  assert.ok(mt254BundleText.includes(topic.toLowerCase()), "MT254 learner bundle must include " + topic);
}
assert.ok(mt254Bundle.l2.sections.some((section) => section.body.includes("polychromatic beam") && section.body.includes("monochromatic beam")), "MT254 must distinguish Laue and rotating-crystal methods");
assert.ok(!mt254SourceText.includes("calculate `d) using") && !mt254SourceText.includes("hkl) sequences"), "MT254 indexing notation must use correctly delimited d and (hkl)");
assert.ok(mt254SourceText.includes("back focal plane") && mt254BundleText.includes("back focal plane"), "MT254 must teach TEM image-plane and back-focal-plane formation");
assert.ok(mt254Bundle.l6.formulas.some((formula) => formula.name === "TEM image plane") && mt254Bundle.l6.formulas.some((formula) => formula.name === "TEM back focal plane"), "MT254 formula sheet must identify the TEM image and diffraction planes");
assert.ok(mt254Bundle.l6.formulas.some((formula) => formula.name === "Relativistic electron wavelength" && formula.expr.includes("m_{e}")), "MT254 must expose the relativistic electron-wavelength relation");
const mt254SaedExample = mt254Bundle.l6.examples[0];
assert.ok(mt254SaedExample.problem.includes("200\\,\\mathrm{kV}") && mt254SaedExample.problem.includes("R_{1}=12.4\\,\\mathrm{mm}") && mt254SaedExample.problem.includes("R_{2}=17.5\\,\\mathrm{mm}"), "MT254 SAED example must supply accelerating voltage, camera length and two ring radii");
assert.ok(mt254SaedExample.steps.some((step) => step.includes("0.2024\\,\\mathrm{nm}") && step.includes("0.1434\\,\\mathrm{nm}")) && mt254SaedExample.steps.some((step) => step.includes("1.411") && step.includes("0.2865\\,\\mathrm{nm}")), "MT254 SAED example must calculate d-spacings, test BCC ring ratios and estimate lattice parameter");
assert.ok(mt254SaedExample.steps.some((step) => step.includes("does not by itself prove") && step.includes("additional reflections")), "MT254 SAED indexing example must state the evidence boundary and need for corroborating reflections");
assert.ok(mt254Bundle.l6.sections[1].body.includes("ISO 25498:2025") && mt254Bundle.l6.sections[1].body.includes("relativistically corrected electron wavelength"), "MT254 SAED theory must cite current calibration and wavelength references");
assert.ok(mt254Bundle.l3.formulas.some((formula) => formula.name === "Tetragonal spacing") && mt254Bundle.l3.formulas.some((formula) => formula.name === "Hexagonal spacing"), "MT254 must expose non-cubic spacing relations in the learner formula sheet");
assert.ok(mt254Bundle.l4.sections.some((section) => section.body.includes("equilibrium boundary") && section.body.includes("superlattice reflections")), "MT254 must teach solvus and order-disorder evidence");
const particleSizeFormula = mt254Bundle.l4.formulas.find((formula) => formula.name === "Particle-size median");
assert.ok(particleSizeFormula?.expr.startsWith("the D50 value") && !particleSizeFormula.expr.includes("`"), "MT254 particle-size formula must render without a stray inline-code delimiter");
const stereographicWorkedExample = mt254Bundle.l4.examples.find((example) => example.title.includes("stereographic projection"));
assert.ok(stereographicWorkedExample, "MT254 must include a worked stereographic-projection construction");
assert.ok(stereographicWorkedExample.problem.includes("[101]") && stereographicWorkedExample.problem.includes("[111]"), "MT254 projection example must specify two crystallographic directions");
assert.ok(stereographicWorkedExample.steps.some((step) => step.includes("0.4142")) && stereographicWorkedExample.steps.some((step) => step.includes("0.3660")), "MT254 projection example must calculate and report pole coordinates");
assert.ok(mt254SourceText.includes("0.4142") && mt254SourceText.includes("0.3660"), "MT254 authored source must preserve the worked projection coordinates");
assert.ok(mt254Bundle.l4.exercises[3].solution.includes("(0.4142,0)") && mt254Bundle.l4.exercises[3].solution.includes("(0.3660,0.3660)"), "MT254 learner practice must assess stereographic pole coordinates");
assert.equal(mt254Bundle.l4.exercises.length, 6, "MT254 stereographic practice must preserve the six-exercise lesson contract");


// MT255 syllabus-outcome remediation: hyphenated methods, spectroscopy rules,
// AAS interferences, surface-probe metrology and cross-material reverse engineering.
const mt255LessonSources = [1, 2, 3, 4, 5, 6].map((n) => readSource(new URL(`../../docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS${n === 1 ? "" : "_" + String(n).padStart(2, "0")}.md`, import.meta.url), "utf8"));
const mt255SourceText = mt255LessonSources.map((source) => {
  const start = source.indexOf("# MT255 —");
  if (start < 0) return "";
  const end = source.indexOf("\n# MT256 —", start);
  return source.slice(start, end < 0 ? source.length : end);
}).join("\n");
const mt255Bundle = JSON.parse(readSource(new URL("../public/data/semester-four/mt255.json", import.meta.url), "utf8"));
const mt255BundleText = JSON.stringify(mt255Bundle).toLowerCase();
for (const topic of ["TGA–MS", "GC–MS", "heated transfer line", "\\Delta v=\\pm1", "\\Delta S=0", "Laporte", "deuterium continuum", "Zeeman correction", "\\mathrm{LOD}\\approx\\frac{3\\sigma_{\\mathrm{blank}}}{m}", "tip convolution", "constant-current mode", "constant-height mode", "scanning-probe microscopy"]) {
  assert.ok(mt255SourceText.toLowerCase().includes(topic.toLowerCase()), "MT255 source must explicitly teach " + topic);
  assert.ok(mt255BundleText.includes(JSON.stringify(topic).slice(1, -1).toLowerCase()), "MT255 learner bundle must include " + topic);
}
assert.ok(mt255Bundle.l2.sections.some((section) => section.body.includes("TGA–MS") && section.body.includes("transfer delay") && section.body.includes("GC–MS")), "MT255 must teach hyphenated-method coupling and interpretation limits");
for (const name of ["GC–MS internal-standard calibration", "Stoichiometric gas mass for a one-to-one solid decomposition"]) assert.ok(mt255Bundle.l2.formulas.some((formula) => formula.name === name), "MT255 hyphenated-method formula sheet must include " + name);
const mt255GcMs = mt255Bundle.l2.exercises[4];
assert.ok(mt255GcMs.prompt.includes("4.00") && mt255GcMs.prompt.includes("0.520") && mt255GcMs.solution.includes("8.00\\,\\mathrm{mg}\\,\\mathrm{L}^{-1}"), "MT255 GC–MS practice must calculate internal-standard concentration and undo dilution");
const mt255TgaMs = mt255Bundle.l2.exercises[5];
assert.ok(mt255TgaMs.prompt.includes("\\mathrm{CaCO}_{3}(s)\\to\\mathrm{CaO}(s)+\\mathrm{CO}_{2}(g)") && mt255TgaMs.prompt.includes("\\frac{m}{z}=44"), "MT255 TGA–MS practice must supply the decomposition reaction and evolved-gas signal");
assert.ok(mt255TgaMs.solution.includes("8.79\\,\\mathrm{mg}") && mt255TgaMs.solution.includes("43.0\\%") && mt255TgaMs.solution.includes("97.8\\%"), "MT255 TGA–MS practice must close theoretical gas loss, observed mass loss and conversion");
assert.ok(mt255TgaMs.solution.includes("absolute evolved-gas mass requires a calibrated gas-response method") && mt255TgaMs.solution.includes("reference fragmentation pattern"), "MT255 TGA–MS practice must distinguish species identification from calibrated gas quantification");
assert.ok(mt255Bundle.l3.sections.some((section) => section.body.includes("\\Delta v=\\pm1")) && mt255Bundle.l3.sections.some((section) => section.body.includes("\\Delta S=0") && section.body.includes("Laporte rule")), "MT255 must teach vibrational and electronic selection rules");
assert.ok(mt255Bundle.l4.sections.some((section) => section.body.includes("deuterium continuum") && section.body.includes("Zeeman correction") && section.body.includes("\\mathrm{LOD}\\approx\\frac{3\\sigma_{\\mathrm{blank}}}{m}")), "MT255 must teach AAS background correction and method limits");
assert.ok(mt255Bundle.l4.sections.some((section) => section.body.includes("standard-addition method") && section.body.includes("negative x-intercept")), "MT255 must teach standard addition as a matrix-effect correction with its assumptions");
assert.ok(mt255Bundle.l4.formulas.some((formula) => formula.name === "Standard addition (fixed sample aliquot and final volume)" && formula.expr.includes("V_{s,\\mathrm{int}}")), "MT255 must include the standard-addition concentration relation");
const mt255AasStandardAddition = mt255Bundle.l4.exercises[5];
assert.ok(mt255AasStandardAddition.prompt.includes("10.00\\,\\mathrm{mL}") && mt255AasStandardAddition.prompt.includes("10.0\\,\\mathrm{mg}\\,\\mathrm{L}^{-1}") && mt255AasStandardAddition.prompt.includes("0.450"), "MT255 AAS practice must supply standard-addition volumes and absorbances");
assert.ok(mt255AasStandardAddition.solution.includes("A=0.0800V_{s}+0.210") && mt255AasStandardAddition.solution.includes("-2.625\\,\\mathrm{mL}") && mt255AasStandardAddition.solution.includes("2.625\\,\\mathrm{mg}\\,\\mathrm{L}^{-1}"), "MT255 AAS practice must calculate the standard-addition line, x-intercept and original sample concentration");
assert.ok(mt255AasStandardAddition.solution.includes("does not correct non-linear response") && mt255AasStandardAddition.solution.includes("chemical interference"), "MT255 AAS practice must state the limits of standard addition");
assert.ok(mt255Bundle.l5.sections.some((section) => section.body.includes("tip convolution") && section.body.includes("constant-current mode") && section.body.includes("constant-height mode")), "MT255 must teach AFM/STM metrology and operating modes");
assert.ok(mt255Bundle.l5.sections.some((section) => section.body.includes("Electron microscopy and scanning-probe microscopy")), "MT255 must compare electron and scanning-probe methods");
assert.ok(mt255Bundle.l5.sections[1].body.includes("differentially charging") && mt255Bundle.l5.sections[1].body.includes("background model") && mt255Bundle.l5.sections[1].body.includes("survey spectrum"), "MT255 must teach physically defensible XPS fitting and survey/high-resolution consistency");
assert.ok(mt255Bundle.l5.formulas.some((formula) => formula.name === "Survey atomic ratio for a selected pair" && formula.expr.includes("\\frac{x_{O}}{x_{\\mathrm{Al}}}")), "MT255 must expose the survey atomic-ratio check");
const mt255XpsSurvey = mt255Bundle.l5.exercises[5];
assert.ok(mt255XpsSurvey.prompt.includes("66\\,\\mathrm{at.\\%}\\,\\mathrm{Al}") && mt255XpsSurvey.prompt.includes("74.2\\,\\mathrm{eV}") && mt255XpsSurvey.prompt.includes("284.8\\,\\mathrm{eV}"), "MT255 XPS practice must use the P5 survey and high-resolution peak cues");
assert.ok(mt255XpsSurvey.solution.includes("0.364") && mt255XpsSurvey.solution.includes("0.938") && mt255XpsSurvey.solution.includes("2.58"), "MT255 XPS practice must calculate cleaned/oxidised O-to-Al ratios and their change");
assert.ok(mt255XpsSurvey.solution.includes("no Fe is present") && mt255XpsSurvey.solution.includes("not spectra") && mt255XpsSurvey.solution.includes("differential charging"), "MT255 XPS practice must reject unsupported Fe fitting and state the peak-fitting evidence limits");
const mt255P5XpsGuardrails = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md", import.meta.url), "utf8");
assert.ok(mt255P5XpsGuardrails.includes("survey rows each sum to 100 at.%") && mt255P5XpsGuardrails.includes("do not add an Fe 2p component") && mt255P5XpsGuardrails.includes("not full high-resolution spectra"), "MT255-P5 data pack must guard survey closure, element consistency and peak-fit scope");
for (const name of ["AFM vertical-axis correction", "Profile arithmetic mean roughness", "Profile root-mean-square roughness"]) assert.ok(mt255Bundle.l5.formulas.some((formula) => formula.name === name), "MT255 AFM formula sheet must include " + name);
const mt255AfmCalibration = mt255Bundle.l5.exercises[3];
assert.ok(mt255AfmCalibration.prompt.includes("h_{\\mathrm{std}}=100.0\\,\\mathrm{nm}") && mt255AfmCalibration.prompt.includes("h_{\\mathrm{meas}}=98.0\\,\\mathrm{nm}") && mt255AfmCalibration.prompt.includes("z_{i}="), "MT255 AFM practice must supply a calibration step and leveled profile");
assert.ok(mt255AfmCalibration.solution.includes("1.0204") && mt255AfmCalibration.solution.includes("\\mathrm{Ra}_{\\mathrm{corr}}=C_{z}\\mathrm{Ra}=1.020\\,\\mathrm{nm}") && mt255AfmCalibration.solution.includes("\\mathrm{Rq}_{\\mathrm{corr}}=C_{z}\\mathrm{Rq}=1.250\\,\\mathrm{nm}"), "MT255 AFM practice must calculate calibrated Ra and Rq");
assert.ok(mt255AfmCalibration.solution.includes("tip convolution") && mt255AfmCalibration.solution.includes("\\frac{\\mathrm{Sa}}{\\mathrm{Sq}}") && mt255Bundle.l5.sections[2].body.includes("ISO 21920-2:2021"), "MT255 AFM practice must state measurement limits and distinguish profile from areal parameters");
assert.ok(mt255P5XpsGuardrails.includes("survey rows each sum to 100 at.%") && mt255P5XpsGuardrails.includes("do not add an Fe 2p component") && mt255P5XpsGuardrails.includes("not full high-resolution spectra"), "MT255-P5 data pack must guard survey closure, element consistency and peak-fit scope");
assert.ok(mt255Bundle.l6.sections.some((section) => section.body.includes("polymer") && section.body.includes("ceramic") && section.body.includes("composite") && section.body.includes("biomedical")), "MT255 must teach cross-material method selection");
const mt255ProjectBriefs = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_ASSESSMENT_AND_PROJECT_BRIEFS.md", import.meta.url), "utf8");
const mt255ProjectData = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md", import.meta.url), "utf8");
for (const material of ["metal", "polymer", "ceramic", "composite", "biomedical"]) {
  assert.ok(mt255ProjectBriefs.toLowerCase().includes(material) && mt255ProjectData.toLowerCase().includes(material), "MT255-P6 must include " + material + " case evidence");
}
assert.ok(mt255ProjectBriefs.includes("MT255-P6 — Multi-material reverse-engineering investigation"), "MT255-P6 must be a cross-material investigation");
for (const marker of ["A=0.0125c+0.0028", "44.7°, 65.0° and 82.3°", "3290", "25.6", "7.5 μm", "458.5 eV", "Rq=11.2 nm", "does not include actual SEM, AFM"]) {
  assert.ok(mt255ProjectData.includes(marker), "MT255-P6 numeric evidence must include " + marker);
}
assert.ok(mt255ProjectData.includes("does not include actual SEM, AFM") && mt255ProjectBriefs.includes("contains no actual SEM/AFM micrographs"), "MT255-P6 must not claim missing image assets are supplied");

assert.ok(mt255ProjectData.includes("MT255-P6 — Multi-material reverse-engineering case set"), "MT255-P6 must have a matching synthetic evidence pack");


// MT252 syllabus remediation: Hume–Rothery/intermediate phases and ternary sections.
const mt252LessonSources = [1, 2, 3, 4, 5, 6].map((n) => readSource(new URL(`../../docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS${n === 1 ? "" : "_" + String(n).padStart(2, "0")}.md`, import.meta.url), "utf8"));
const mt252SourceText = mt252LessonSources.map((source) => {
  const start = source.indexOf("# MT252 —");
  if (start < 0) return "";
  const end = source.indexOf("\n# MT253 —", start);
  return source.slice(start, end < 0 ? source.length : end);
}).join("\n");
const mt252Bundle = JSON.parse(readSource(new URL("../public/data/semester-four/mt252.json", import.meta.url), "utf8"));
const mt252BundleText = JSON.stringify(mt252Bundle).toLowerCase();
for (const topic of ["Hume–Rothery", "atomic-size difference", "intermetallic compounds", "electron compounds", "congruent", "incongruent", "miscibility gap", "more than one invariant point", "isopleth", "ternary eutectic", "Cu–Zn", "Al–Cu", "isothermal equilibration followed by quenching"]) {
  assert.ok(mt252SourceText.toLowerCase().includes(topic.toLowerCase()), "MT252 source must explicitly teach " + topic);
  assert.ok(mt252BundleText.includes(topic.toLowerCase()), "MT252 learner bundle must include " + topic);
}
assert.ok(mt252Bundle.l1.sections.some((section) => section.body.includes("Hume–Rothery rules") && section.body.includes("electron compounds")), "MT252 must teach solid-solution rules and intermediate-phase classes");
assert.ok(mt252Bundle.l2.sections.some((section) => section.body.includes("congruent") && section.body.includes("incongruent")), "MT252 must distinguish congruent and incongruent compound melting");
assert.ok(mt252Bundle.l3.sections.some((section) => section.body.includes("more than one invariant point")), "MT252 must teach multiple binary invariant points");
assert.ok(mt252Bundle.l5.sections.some((section) => section.body.includes("isopleth")) && mt252Bundle.l5.sections.some((section) => section.body.includes("$L \\to \\alpha +\\beta +\\gamma$")), "MT252 must teach ternary isopleths and invariant reactions");
assert.ok(mt252Bundle.l6.sections.some((section) => section.body.includes("Cu–Zn") && section.body.includes("Al–Cu")) && mt252Bundle.l6.sections.some((section) => section.body.includes("EPMA/WDS")), "MT252 must include commercial binary systems and experimental determination methods");
assert.ok(mt252SourceText.includes("641.72 K") && mt252SourceText.includes("605 K"), "MT252 source must distinguish the two assessment-specific Cu-Ni miscibility-gap predictions");
assert.ok(mt252Bundle.l2.sections[3].body.includes("Cu–Ni") && mt252Bundle.l2.sections[3].body.includes("low-temperature FCC miscibility gap"), "MT252 must qualify the Cu-Ni isomorphous example by temperature range");
assert.ok(mt252Bundle.l6.sections[1].body.includes("641.72 K") && mt252Bundle.l6.sections[1].body.includes("605 K") && mt252Bundle.l6.sections[1].body.includes("model predictions"), "MT252 must label both Cu-Ni miscibility-gap critical points as assessment-specific model predictions");
const mt252ProjectBriefs = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_ASSESSMENT_AND_PROJECT_BRIEFS.md", import.meta.url), "utf8");
const mt252ProjectData = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md", import.meta.url), "utf8");
assert.ok(mt252ProjectBriefs.includes("MT252-P5 — Ternary sections, isopleths and invariant reactions"), "MT252-P5 must assess ternary isopleths and invariant reactions");
assert.ok(mt252ProjectData.includes("Synthetic vertical isopleth dataset (fixed B:C = 1:1)"), "MT252-P5 must have a matching synthetic isopleth dataset");
assert.ok(mt252ProjectData.includes("L → α + β + γ") && mt252ProjectData.toLowerCase().includes("four phases coexist"), "MT252-P5 must explicitly identify the ternary invariant reaction");
assert.ok(mt252ProjectData.includes("Instructor validation — reference results, not part of the student handout") && mt252ProjectData.includes("| B1 | 0.30 | 0.40 | 0.30 | 1.00 |"), "MT252-P5 must preserve a separate validated instructor key");


// MT256 syllabus outcomes: second-order response, specialised measurands,
// manual/automatic control, fault isolation, MATLAB and LabVIEW evidence.
const mt256LessonSources = [1, 2, 3, 4, 5, 6].map((n) => readSource(new URL(`../../docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS${n === 1 ? "" : "_" + String(n).padStart(2, "0")}.md`, import.meta.url), "utf8"));
const mt256SourceText = mt256LessonSources.map((source) => {
  const start = source.indexOf("# MT256 —");
  if (start < 0) return "";
  const end = source.indexOf("\n## Source and verification", start);
  return source.slice(start, end < 0 ? source.length : end);
}).join("\n");
const mt256Bundle = JSON.parse(readSource(new URL("../public/data/semester-four/mt256.json", import.meta.url), "utf8"));
const mt256BundleText = JSON.stringify(mt256Bundle).toLowerCase();
for (const topic of ["second-order instrument", "ramp input", "impulse", "sinusoidal input", "least-squares slope", "tolerance is different", "guard-banded acceptance", "positive-displacement meters", "liquid-in-glass thermometers", "pyrometric cones", "crayons, paints and pellets", "Wien approximation", "spectral emissivity", "NIST Monograph 175", "local Seebeck coefficient", "unbonded wire gauges", "Karma-type alloys", "piezoelectric accelerometer", "capacitive MEMS accelerometer", "relative humidity", "servomechanism", "manual control", "automatic control", "MATLAB", "LabVIEW", "fault-isolation sequence", "P&ID", "TAH"]) {
  assert.ok(mt256SourceText.toLowerCase().includes(topic.toLowerCase()), "MT256 source must explicitly teach " + topic);
  assert.ok(mt256BundleText.includes(topic.toLowerCase()), "MT256 learner bundle must include " + topic);
}
assert.ok(mt256Bundle.l1.sections.some((section) => section.body.includes("second-order instrument") && section.body.includes("ramp input") && section.body.includes("sinusoidal input")), "MT256 must teach standard test inputs and second-order response");
assert.ok(mt256Bundle.l1.formulas.some((formula) => formula.name === "Least-squares slope") && mt256Bundle.l1.sections.some((section) => section.body.includes("Tolerance is different")), "MT256 must teach least-squares fitting and distinguish tolerance from uncertainty");
assert.ok(mt256Bundle.l1.formulas.some((formula) => formula.name === "Guard-banded acceptance interval" && formula.expr === "L+U\\le y\\le H-U") && mt256Bundle.l1.exercises[3].solution.includes("not demonstrated") && mt256Bundle.l1.exercises[3].solution.includes("10.06 mm"), "MT256 must teach and calculate a guard-banded conformity decision");
assert.ok(mt256Bundle.l2.sections.some((section) => section.body.includes("Positive-displacement meters") && section.body.includes("totaliser integrates")), "MT256 must teach quantity meters and totalisation");
assert.ok(mt256Bundle.l3.sections.some((section) => section.body.toLowerCase().includes("liquid-in-glass thermometers") && section.body.toLowerCase().includes("temperature scales")), "MT256 must teach temperature scales and mechanical thermometers");
assert.ok(mt256Bundle.l6.sections.some((section) => section.body.includes("TT") && section.body.includes("TIC") && section.body.includes("TAH")), "MT256 must teach P&ID instrument-tag interpretation");
assert.ok(mt256Bundle.l3.sections.some((section) => section.body.includes("Pyrometric cones")) && mt256Bundle.l3.sections.some((section) => section.body.includes("unbonded wire gauges") && section.body.includes("Karma-type alloys")), "MT256 must teach pyrometric indicators and strain-gauge construction/materials");
assert.ok(mt256Bundle.l3.formulas.some((formula) => formula.name === "Monochromatic pyrometer, Wien approximation") && mt256Bundle.l3.exercises[4].solution.includes("1431\\,\\mathrm{K}") && mt256Bundle.l3.exercises[4].solution.includes("31\\,\\mathrm{K}"), "MT256 must quantify spectral-emissivity correction for high-temperature pyrometry");
assert.ok(mt256Bundle.l3.formulas.some((formula) => formula.name === "Local thermocouple temperature error" && formula.expr === "ΔT≈ΔE/S(T)") && mt256Bundle.l3.exercises[5].solution.includes("998.1\\,{}^{\\circ}\\mathrm{C}") && mt256Bundle.l3.exercises[5].solution.includes("ASTM E230/E230M"), "MT256 must include a NIST-referenced Type K high-temperature calibration check");
assert.ok(mt256Bundle.l4.sections.some((section) => section.body.includes("piezoelectric accelerometer") && section.body.includes("capacitive MEMS accelerometer") && section.body.includes("Relative humidity")), "MT256 must teach acceleration and humidity measurement");
assert.ok(mt256Bundle.l5.sections.some((section) => section.body.includes("Manual control") && section.body.includes("servomechanism")), "MT256 must teach manual/automatic control and servomechanisms");
assert.ok(mt256Bundle.l6.sections.some((section) => section.body.includes("fault-isolation sequence")) && mt256Bundle.l6.sections.some((section) => section.body.includes("MATLAB") && section.body.includes("LabVIEW")), "MT256 must teach fault isolation and the named software outcomes");
const mt256ProjectBriefs = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_ASSESSMENT_AND_PROJECT_BRIEFS.md", import.meta.url), "utf8");
const mt256ProjectData = readSource(new URL("../../docs/METALLURGY_SEMESTER_4_PROJECT_DATA_PACK.md", import.meta.url), "utf8");
assert.ok(mt256ProjectBriefs.includes("MT256-P6 — Instrumentation, software and fault-isolation laboratory"), "MT256-P6 must assess software and fault-isolation outcomes");
assert.ok(mt256ProjectData.includes("Venturi estimate is `Q≈7.949 L s⁻¹`") && mt256ProjectData.includes("orifice estimate is `Q≈7.952 L s⁻¹`"), "MT256-P3 Venturi/orifice data must close to a common nominal flow");
assert.ok(mt256ProjectData.includes("Instructor validation — reference results, not part of the student handout") && mt256ProjectData.includes("maximum observed hysteresis is 0.30 °C"), "MT256-P1 must preserve a separate validated instructor key");
assert.ok(mt256ProjectData.includes("E_ref=41.2756 mV") && mt256ProjectData.includes("38.981 μV °C⁻¹") && mt256ProjectData.includes("±7.5 °C") && mt256ProjectData.includes("±4.0 °C") && mt256ProjectData.includes("does **not** certify a used probe"), "MT256-P1 must include the NIST/ASTM high-temperature Type K extension and its used-probe limitation");
for (const cue of ["ζ=0.50", "ω_n=10 rad s⁻¹", "16.3%", "0.80 s", "piezoelectric accelerometer", "capacitive MEMS accelerometer", "Relative humidity", "18.96 mA", "704 °C", "LabVIEW", "100 calibrated pulses per litre", "125,000 pulses", "50.7, 50.8, 50.7", "201.4, 201.5, 201.4"]) {
  assert.ok(mt256ProjectData.toLowerCase().includes(cue.toLowerCase()), "MT256-P6 data pack must include " + cue);
}


// MT251 transport-phenomena remediation: missing syllabus methods and corrected
// Ergun example must be present in authored sources and learner-facing bundle.
const mt251LessonSources = [1, 2, 3, 4, 5, 6].map((n) => readSource(new URL(`../../docs/METALLURGY_SEMESTER_4_LESSON_DRAFTS${n === 1 ? "" : "_" + String(n).padStart(2, "0")}.md`, import.meta.url), "utf8"));
const mt251SourceText = mt251LessonSources.map((source) => {
  const start = source.indexOf("# MT251 —");
  if (start < 0) return "";
  const end = source.indexOf("\n# MT252 —", start);
  return source.slice(start, end < 0 ? source.length : end);
}).join("\n");
const mt251Bundle = JSON.parse(readSource(new URL("../public/data/semester-four/mt251.json", import.meta.url), "utf8"));
const mt251BundleText = JSON.stringify(mt251Bundle).toLowerCase();
for (const topic of ["Navier–Stokes equation", "Couette flow", "plane Poiseuille flow", "Stokes' drag", "flat plate", "minimum-fluidisation", "Darcy's law", "tube bundles", "Pitot", "vacuum throughput", "Dittus–Boelter", "critical radius", "erfc", "LMTD", "Chvorinov", "radiation shield", "Knudsen diffusion", "Bosanquet", "counter-current cascade", "finite refractory slab", "insulated end-node update", "McCabe–Thiele construction", "operating line", "Zukauskas", "area–Mach relation", "supersonic exit"]) {
  assert.ok(mt251SourceText.toLowerCase().includes(topic.toLowerCase()), "MT251 source must teach " + topic);
  assert.ok(mt251BundleText.includes(topic.toLowerCase()), "MT251 learner bundle must include " + topic);
}
assert.ok(mt251Bundle.l2.sections.some((section) => section.body.includes("Navier–Stokes equation") && section.body.includes("Stokes' drag") && section.body.includes("flat plate")), "MT251 must teach momentum equations and external-flow cases");
assert.ok(mt251Bundle.l3.sections.some((section) => section.body.includes("minimum-fluidisation") && section.body.includes("Darcy's law") && section.body.toLowerCase().includes("vacuum systems")), "MT251 must teach packed-bed, porous-media and vacuum-system methods");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name.includes("Choked ideal-gas nozzle mass flow") && item.expr.includes("A_{t}") && item.expr.includes("R T_{0}")), "MT251 must expose the ideal choked-nozzle mass-flow relation");
assert.ok(mt251Bundle.l3.exercises[1].solution.includes("0.1808\\,\\mathrm{kg}\\,\\mathrm{s}^{-1}") && mt251Bundle.l3.exercises[1].solution.includes("264.2\\,\\mathrm{kPa}") && mt251Bundle.l3.exercises[1].solution.includes("416.7\\,\\mathrm{K}"), "MT251 nozzle practice must calculate throat state and choked mass flow");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name === "Zukauskas inline tube-bank heat transfer" && item.expr.includes("\\mathrm{Re}_{D}^{0.63}")) && mt251Bundle.l3.formulas.some((item) => item.name === "Zukauskas staggered tube-bank heat transfer" && item.expr.includes("\\frac{S_{T}}{S_{L}}")), "MT251 must distinguish inline and staggered tube-bank heat-transfer correlations");
assert.ok(mt251Bundle.l3.exercises[0].solution.includes("87.8\\,\\mathrm{W}\\,\\mathrm{m}^{-2}\\,\\mathrm{K}^{-1}") && mt251Bundle.l3.exercises[0].solution.includes("93.6\\,\\mathrm{W}\\,\\mathrm{m}^{-2}\\,\\mathrm{K}^{-1}") && mt251Bundle.l3.exercises[0].solution.includes("F=0.93"), "MT251 tube-bank practice must apply the five-row correction and compare layouts");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name === "Isentropic nozzle area–Mach relation" && item.expr.includes("\\frac{A}{A^{\\ast}}")), "MT251 must expose the isentropic area–Mach relation for a divergent nozzle");
assert.ok(mt251Bundle.l3.exercises[1].solution.includes("M_{e}=2.197") && mt251Bundle.l3.exercises[1].solution.includes("46.97\\,\\mathrm{kPa}") && mt251Bundle.l3.exercises[1].solution.includes("702.5\\,\\mathrm{m}\\,\\mathrm{s}^{-1}"), "MT251 nozzle practice must calculate supersonic exit conditions from the area ratio");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name === "Pump speed with finite line conductance" && item.expr.includes("S_{\\mathrm{eff}}") && item.expr.includes("S_{p}")) && mt251Bundle.l3.exercises[2].solution.includes("0.01535\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}") && mt251Bundle.l3.exercises[2].solution.includes("0.0660\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}"), "MT251 vacuum practice must account for finite pump-line conductance");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name === "Total vacuum gas load" && item.expr.includes("q_{s}A_{s}")) && mt251Bundle.l3.formulas.some((item) => item.name === "Steady chamber pressure under constant gas load" && item.expr.includes("\\frac{Q_{\\mathrm{total}}}{S_{\\mathrm{eff}}}")), "MT251 must model gas load and the resulting steady chamber pressure");
assert.ok(mt251Bundle.l3.exercises[3].solution.includes("5.0\\times10^{-6}\\,\\mathrm{Pa}\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}") && mt251Bundle.l3.exercises[3].solution.includes("0.050\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}") && mt251Bundle.l3.exercises[3].solution.includes("0.0667\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}") && mt251Bundle.l3.exercises[3].solution.includes("backstreaming"), "MT251 vacuum sizing must include outgassing, process load, line conductance and pump-selection limits");
assert.ok(mt251Bundle.l3.exercises[3].prompt.includes("q_{s}=2.0\\times10^{-7}") && mt251Bundle.l3.exercises[3].prompt.includes("C=0.20\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}"), "MT251 vacuum exercise must expose its gas-load and line-conductance design data in the learner prompt");
assert.ok(mt251Bundle.l3.formulas.some((item) => item.name === "Jakob staggered-bank friction factor" && item.expr.includes("\\mathrm{Re}_{\\mathrm{max}}")) && mt251Bundle.l3.formulas.some((item) => item.name === "Jakob inline-bank friction factor" && item.expr.includes("\\mathrm{Re}_{\\mathrm{max}}")) && mt251Bundle.l3.formulas.some((item) => item.name === "Jakob gas tube-bank pressure drop" && item.expr.includes("G_{\\mathrm{max}}")), "MT251 must provide arrangement-specific Jakob tube-bank pressure-drop correlations");
assert.ok(mt251Bundle.l3.exercises[4].solution.includes("9.56\\times10^{3}") && mt251Bundle.l3.exercises[4].solution.includes("15.7\\,\\mathrm{Pa}") && mt251Bundle.l3.exercises[4].solution.includes("36.0\\,\\mathrm{Pa}") && mt251Bundle.l3.exercises[4].solution.includes("±25%"), "MT251 tube-bank pressure-drop exercise must check maximum gap velocity and calculate both arrangements with uncertainty");

assert.ok(!mt251Bundle.l3.formulas.some((item) => item.name.includes("supplied-coefficient tube-bank pressure-drop estimate")), "MT251 must not retain the superseded supplied-coefficient shortcut after adding the Jakob correlations");
assert.ok(mt251Bundle.l3.examples[0].title.includes("turbulent pipe") && mt251Bundle.l3.examples[0].steps.some((step) => step.includes("12.0\\,\\mathrm{kPa}")), "MT251 must label the 12.0 kPa Darcy–Weisbach result as pipe pressure loss, not tube-bank pressure drop");
assert.ok(mt251Bundle.l4.sections.some((section) => section.body.includes("critical radius") && section.body.includes("erfc") && section.body.includes("Chvorinov's rule")), "MT251 must teach transient conduction, insulation and casting heat transfer");
assert.ok(mt251Bundle.l5.sections.some((section) => section.body.includes("Knudsen diffusion") && section.body.includes("counter-current")), "MT251 must teach Knudsen diffusion and staged operations");
assert.ok(mt251Bundle.l5.formulas.some((item) => item.name.includes("Kremser relation") && item.expr.includes("\\frac{x_{N}}{x_{0}}") && item.expr.includes("E=\\frac{m V}{L}")), "MT251 must expose the ideal counter-current extraction relation");
assert.ok(mt251Bundle.l5.examples[1].title.includes("Minimum ideal stages") && mt251Bundle.l5.examples[1].steps.some((step) => step.includes("\\frac{1}{7}=0.1429")) && mt251Bundle.l5.examples[1].steps.some((step) => step.includes("\\frac{1}{15}=0.0667")), "MT251 must calculate and compare two- and three-stage extraction performance");
assert.ok(mt251Bundle.l5.exercises[4].solution.includes("\\frac{1}{15}=0.0667") && mt251Bundle.l5.exercises[4].solution.toLowerCase().includes("three"), "MT251 practice must check minimum ideal stage count");
assert.ok(mt251Bundle.l5.formulas.some((item) => item.name === "Overall stage efficiency (preliminary count)" && item.expr.includes("N_{\\mathrm{ideal}}") && item.expr.includes("N_{\\mathrm{actual}}")), "MT251 must expose the preliminary overall-stage-efficiency relation");
assert.ok(mt251Bundle.l5.exercises[4].prompt.includes("E_{o}=0.70") && mt251Bundle.l5.exercises[4].solution.includes("\\frac{1}{15}=0.0667") && mt251Bundle.l5.exercises[4].solution.includes("N_{\\mathrm{actual}}\\approx\\operatorname{ceil}\\left(\\frac{3}{0.70}\\right)=\\operatorname{ceil}(4.286)=5\\ \\text{stages}"), "MT251 extraction practice must distinguish ideal stage count from preliminary physical stage count");
assert.ok(mt251Bundle.l6.sections[1].body.includes("Ladle teeming") && mt251Bundle.l6.sections[1].body.includes("Torricelli") && mt251Bundle.l6.sections[1].body.includes("discharge coefficient"), "MT251 must teach ladle teeming with explicit orifice-flow assumptions");
for (const name of ["Ladle discharge flow rate", "Ladle teeming mass flow rate", "Constant-area ladle drain time"]) assert.ok(mt251Bundle.l6.formulas.some((item) => item.name === name), "MT251 ladle-flow formula sheet must include " + name);
const mt251Ladle = mt251Bundle.l6.exercises[5];
assert.ok(mt251Ladle.prompt.includes("A_{\\mathrm{ladle}}=1.20\\,\\mathrm{m}^{2}") && mt251Ladle.prompt.includes("h_{f}=0.30\\,\\mathrm{m}"), "MT251 ladle-flow practice must supply bath geometry and the head interval");
assert.ok(mt251Ladle.solution.includes("8.52\\times10^{-3}\\,\\mathrm{m}^{3}\\,\\mathrm{s}^{-1}") && mt251Ladle.solution.includes("59.7\\,\\mathrm{kg}\\,\\mathrm{s}^{-1}") && mt251Ladle.solution.includes("233.5\\,\\mathrm{s}"), "MT251 ladle-flow practice must calculate initial flow and variable-head drain time");
assert.ok(mt251Ladle.solution.includes("not a plant teeming schedule") && mt251Ladle.solution.includes("slag entrainment") && !mt251Ladle.solution.includes("Reference for the ladle-flow"), "MT251 ladle-flow practice must state limitations without swallowing the source note into the solution");

assert.ok(mt251Bundle.l3.examples[1].steps.some((step) => step.includes("67.5\\,\\mathrm{Pa}\\,\\mathrm{m}^{-1}")) && mt251Bundle.l3.examples[1].steps.some((step) => step.includes("397.5\\,\\mathrm{Pa}")), "MT251 Ergun example must retain the corrected pressure-gradient and bed-drop values");
assert.ok(mt251Bundle.l4.examples[0].title.includes("critical insulation radius"), "MT251 heat-transfer example must include the cylindrical insulation decision");
assert.ok(mt251Bundle.l4.examples[0].steps.some((step) => step.includes("5.33\\,\\mathrm{mm}")) && mt251Bundle.l4.examples[0].steps.some((step) => step.includes("200\\,\\mathrm{mm}")), "MT251 critical-radius calculation must compare the insulation radius with the critical radius");
assert.ok(mt251Bundle.l4.exercises[4].prompt.includes("finite-difference") && mt251Bundle.l4.exercises[4].solution.includes("=0.25") && mt251Bundle.l4.exercises[4].solution.includes("10.0\\,\\mathrm{s}"), "MT251 practice must calculate explicit finite-difference stability and the maximum time step");
assert.ok(mt251Bundle.l4.sections[3].body.includes("Kern method") && mt251Bundle.l4.sections[3].body.includes("leakage") && mt251Bundle.l4.sections[3].body.includes("mechanical design"), "MT251 must distinguish preliminary Kern shell-side estimates from a complete exchanger design");
for (const name of ["Multipass shell-and-tube correction", "Required outside heat-transfer area", "Tube-side Darcy–Weisbach pressure drop", "Simplified Kern shell-side heat-transfer estimate"]) assert.ok(mt251Bundle.l4.formulas.some((item) => item.name === name), "MT251 heat-exchanger design formula must include " + name);
const mt251HxDesign = mt251Bundle.l4.exercises[5];
assert.ok(mt251HxDesign.prompt.includes("1–2 shell-and-tube sizing") && mt251HxDesign.solution.includes("62.7\\,\\mathrm{kW}") && mt251HxDesign.solution.includes("F_{T}=0.9262"), "MT251 heat-exchanger design must close both stream duties and calculate the multipass correction factor");
assert.ok(mt251HxDesign.solution.includes("3.19\\,\\mathrm{m}^{2}") && mt251HxDesign.solution.includes("14 tubes") && mt251HxDesign.solution.includes("3.35\\,\\mathrm{m}^{2}"), "MT251 heat-exchanger design must size area and round the tube count");
assert.ok(mt251HxDesign.solution.includes("0.442\\,\\mathrm{m}\\,\\mathrm{s}^{-1}") && mt251HxDesign.solution.includes("9.24\\times10^{3}") && mt251HxDesign.solution.includes("1.79\\,\\mathrm{kPa}"), "MT251 heat-exchanger design must include a tube-side hydraulic screen");
assert.ok(mt251HxDesign.solution.includes("not a complete shell-and-tube design") && mt251HxDesign.solution.includes("baffle cut and spacing"), "MT251 must state the limits and missing inputs for detailed shell-side/mechanical design");
const mt251TransientText = mt251Bundle.l4.examples[1].steps.join("\n");
const mt251McCabeText = mt251Bundle.l5.examples[1].steps.join("\n");
assert.ok(mt251Bundle.l4.formulas.some((item) => item.name === "Explicit interior-node update") && mt251Bundle.l4.formulas.some((item) => item.name === "Insulated end-node update"), "MT251 must expose the explicit transient and insulated-boundary update equations");
assert.ok(mt251Bundle.l4.examples[1].title.includes("Transient temperature field") && mt251TransientText.includes("525.6") && mt251TransientText.includes("788.3") && mt251TransientText.includes("25\\,\\mathrm{s}"), "MT251 must calculate and report the full finite-slab transient temperature field");
assert.ok(mt251Bundle.l4.sections[2].body.includes("weighted-sum-of-grey-gases") && mt251Bundle.l4.sections[2].body.includes("irradiation-source temperature"), "MT251 must distinguish participating-gas WSGG emission and source-temperature-dependent absorption");
for (const name of ["WSGG gas emissivity", "WSGG gas absorptivity", "Net WSGG flux to a black wall"]) assert.ok(mt251Bundle.l4.formulas.some((item) => item.name === name), "MT251 WSGG formula sheet must include " + name);
const mt251Wsgg = mt251Bundle.l4.exercises[3];
assert.ok(mt251Wsgg.prompt.includes("supplied WSGG teaching coefficients") && mt251Wsgg.solution.includes("0.3082") && mt251Wsgg.solution.includes("0.2862"), "MT251 WSGG practice must use the supplied distinct emissivity and absorptivity weights");
assert.ok(mt251Wsgg.solution.includes("29.6\\,\\mathrm{kW}\\,\\mathrm{m}^{-2}") && mt251Wsgg.solution.includes("Do not replace") && mt251Wsgg.solution.includes("wall-reflection effects"), "MT251 WSGG practice must calculate net gas-to-wall flux and preserve model limitations");
assert.ok(mt251Wsgg.prompt.includes("not a published fit") && mt251Wsgg.prompt.includes("a_{a,1}=0.35"), "MT251 WSGG coefficients must be labelled as illustrative rather than literature-fitted");
assert.ok(mt251Bundle.l5.formulas.some((item) => item.name === "Counter-current extraction operating line" && item.expr.includes("y_{n+1}") && item.expr.includes("x_{N}")), "MT251 must expose the extraction operating line for graphical stage construction");
assert.ok(mt251McCabeText.includes("4.667") && mt251McCabeText.includes("2.000") && mt251McCabeText.includes("0.667") && mt251McCabeText.includes("three ideal stages"), "MT251 must include a three-stage McCabe–Thiele staircase with reproducible coordinates");




// Formula-sheet markdown must retain balanced inline-code spans. The generator
// may remove a pair only when the entire expression is wrapped by that pair.
for (const courseCode of ["mt251", "mt252", "mt253", "mt254", "mt255", "mt256"]) {
  const courseBundle = JSON.parse(readSource(new URL(`../public/data/semester-four/${courseCode}.json`, import.meta.url), "utf8"));
  for (const [lessonId, lesson] of Object.entries(courseBundle)) {
    for (const formula of lesson.formulas ?? []) {
      const delimiterCount = (formula.expr.match(/`/g) ?? []).length;
      assert.equal(delimiterCount % 2, 0, `${courseCode.toUpperCase()} ${lessonId} formula ${formula.name} must have balanced inline-code delimiters`);
    }
  }
}
