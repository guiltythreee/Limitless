import assert from "node:assert/strict";
import { parseCoverageLedger, validateCoverageLedger } from "./curriculum-evidence.mjs";

const base = {
  area: "Foundations",
  status: "expanded",
  scope: "core",
  pathways: ["Foundations"],
  referenceSections: ["Blitzstein & Hwang (2e), ch. 1", "Ross (10e), ch. 1"],
  lessonIds: ["intro"],
  prerequisiteLessonIds: [],
  assessmentLessonIds: ["intro"],
};
const source = '  { id: "intro", rank: 9, objective: "Model events.", body: ["Teach."], examples: [], quiz: [] }';

const parsed = parseCoverageLedger([
  'export const coverageAreas = [',
  '  { area: "Foundations",',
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
assert.deepEqual(parsed[0].lessonIds, ["intro"]);
assert.deepEqual(parsed[0].assessmentLessonIds, ["intro"]);

const valid = validateCoverageLedger([base], new Set(["intro"]), [source]);
assert.equal(valid.valid, true, JSON.stringify(valid.errors));

const missingLesson = validateCoverageLedger(
  [{ ...base, lessonIds: ["missing"], assessmentLessonIds: ["missing"] }],
  new Set(["intro"]),
  [source],
);
assert.ok(missingLesson.errors.some((item) => item.code === "lesson-reference-unresolved"));
assert.ok(missingLesson.errors.some((item) => item.code === "lesson-unmapped"));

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
    { ...base, area: "Second", lessonIds: ["second"], prerequisiteLessonIds: ["intro"], assessmentLessonIds: ["second"] },
  ],
  new Set(["intro", "second"]),
  [
    source,
    '  { id: "second", rank: 8, objective: "Use events.", body: ["Teach."], examples: [], quiz: [] }',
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
