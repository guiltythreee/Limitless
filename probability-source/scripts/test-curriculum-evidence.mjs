import assert from "node:assert/strict";
import { parseCoverageLedger, validateCoverageLedger } from "./curriculum-evidence.mjs";

const base = {
  id: "foundations",
  area: "Foundations",
  status: "expanded",
  scope: "core",
  pathways: ["Foundations"],
  referenceSections: ["Blitzstein & Hwang (2e), ch. 1", "Ross (10e), ch. 1"],
  lessonIds: ["intro"],
  prerequisiteLessonIds: [],
  assessmentLessonIds: ["intro"],
};
const source = "  { id: \"intro\", rank: 9, objective: \"Model events.\", body: [\"Teach.\"], examples: [{ title: \"Example A\", problem: \"Model an event.\", steps: [\"Identify the outcomes.\"] }, { title: \"Example B\", problem: \"Count an event.\", steps: [\"Count the outcomes.\"] }], quiz: [{ question: \"Which is an event?\", options: [\"A\", \"B\"], answer: 0, explanation: \"An event is a subset of the sample space.\" }] }";

const parsed = parseCoverageLedger([
  'export const coverageAreas = [',
  '  { area: "Foundations", id: "foundations",',
  '    status: "expanded",',
  '    scope: "core",',
  '    pathways: ["Foundations"],',
  '    referenceSections: ["Blitzstein & Hwang (2e), ch. 1", "Ross (10e), ch. 1"],',
  '    lessonIds: ["intro"],',
  '    prerequisiteLessonIds: [],',
  '    assessmentLessonIds: ["intro"],',
  '  },',
  '];',
].join("\n"));
assert.equal(parsed.length, 1);
assert.equal(parsed[0].id, "foundations");
const idFirstParsed = parseCoverageLedger([
  'export const coverageAreas = [',
  '  { id: "foundation-first", area: "Foundation first",',
  '    status: "expanded",',
  '  },',
  '];',
].join("\n"));
assert.equal(idFirstParsed[0].id, "foundation-first");
assert.deepEqual(parsed[0].lessonIds, ["intro"]);
assert.deepEqual(parsed[0].assessmentLessonIds, ["intro"]);

// Keep the source-backed teaching/assessment happy path explicit beside the failure fixtures.
const valid = validateCoverageLedger([base], new Set(["intro"]), [source]);
assert.equal(valid.valid, true, JSON.stringify(valid.errors));

const duplicateTopicId = validateCoverageLedger(
  [base, { ...base, area: "Second", lessonIds: ["second"], assessmentLessonIds: ["second"] }],
  new Set(["intro", "second"]),
  [source, source.replace('id: "intro"', 'id: "second"')],
);
assert.ok(duplicateTopicId.errors.some((item) => item.code === "duplicate-topic-id"));

const missingLesson = validateCoverageLedger(
  [{ ...base, lessonIds: ["missing"], assessmentLessonIds: ["missing"] }],
  new Set(["intro"]),
  [source],
);
assert.ok(missingLesson.errors.some((item) => item.code === "lesson-reference-unresolved"));
assert.ok(missingLesson.errors.some((item) => item.code === "lesson-unmapped"));

const missingCoreSolution = validateCoverageLedger(
  [base],
  new Set(["intro"]),
  ['  { id: "intro", rank: 9, objective: "Model events.", body: ["Teach."], examples: [{ title: "Example A", problem: "Model an event." }], quiz: [{ question: "Which is an event?", options: ["A", "B"], answer: 0 }] }'],
);
assert.ok(missingCoreSolution.errors.some((item) => item.code === "core-worked-examples-missing"));
assert.ok(missingCoreSolution.errors.some((item) => item.code === "core-worked-solutions-missing"));
assert.ok(missingCoreSolution.errors.some((item) => item.code === "core-assessment-solution-incomplete"));

const missingAssessment = validateCoverageLedger(
  [{ ...base, assessmentLessonIds: [] }],
  new Set(["intro"]),
  [source],
);
assert.ok(missingAssessment.errors.some((item) => item.code === "assessment-evidence-missing"));

const invalidPrerequisite = validateCoverageLedger(
  [{ ...base, prerequisiteLessonIds: ["not-a-lesson"] }],
  new Set(["intro"]),
  [source],
);
assert.ok(invalidPrerequisite.errors.some((item) => item.code === "prerequisite-reference-unresolved"));

const cycle = validateCoverageLedger(
  [
    { ...base, lessonIds: ["intro"], prerequisiteLessonIds: ["second"], assessmentLessonIds: ["intro"] },
    { ...base, id: "second-topic", area: "Second", lessonIds: ["second"], prerequisiteLessonIds: ["intro"], assessmentLessonIds: ["second"] },
  ],
  new Set(["intro", "second"]),
  [
    source,
    source.replace("id: \"intro\"", "id: \"second\""),
  ],
);
assert.ok(cycle.errors.some((item) => item.code === "prerequisite-cycle"));

const planned = validateCoverageLedger(
  [{
    ...base,
    area: "Planned topic",
    status: "planned",
    scope: "planned",
    lessonIds: [],
    assessmentLessonIds: [],
    prerequisiteLessonIds: ["intro"],
  }],
  new Set(["intro"]),
  [source],
);
assert.equal(planned.valid, false, "A planned-only ledger cannot leave an existing published lesson unmapped.");

console.log("Curriculum evidence tests passed (valid evidence, unresolved links, missing assessment, invalid prerequisite, cycle and planned scope).");
