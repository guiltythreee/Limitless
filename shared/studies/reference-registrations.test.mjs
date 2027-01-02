import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  summarizeStudyProgress,
  uniquePathwayContentRefs,
  validateStudyRegistry,
  resolveStudyContentReference,
} from "./registry.ts";
import { PROBABILITY_STUDIES_REGISTRATION } from "../../probability-source/app/studies/registration.ts";
import { LINEAR_ALGEBRA_STUDIES_REGISTRATION } from "../../linear-algebra-source/app/studies/registration.ts";
import { coverageAreas as linearAlgebraCoverageAreas } from "../../linear-algebra-source/app/content/index.ts";
import { LOGICAL_REASONING_STUDIES_REGISTRATION } from "../../logical-reasoning-source/app/studies/registration.ts";
import { coverageAreas as logicalReasoningCoverageAreas } from "../../logical-reasoning-source/app/content/index.ts";
import { COMBINATORICS_STUDIES_REGISTRATION } from "../../combinatorics/registration.ts";
import { CALCULUS_STUDIES_REGISTRATION } from "../../calculus/registration.ts";
import { LESSONS as CALCULUS_LESSONS, PUBLISHED_CALCULUS_TOPICS } from "../../calculus/lessons.mjs";
import { COMBINATORICS_PUBLISHED_TOPICS } from "../../combinatorics/published-topics.mjs";
import { LESSONS as COMBINATORICS_LESSONS } from "../../combinatorics/lessons.mjs";
import { coverageAreas } from "../../probability-source/app/content/index.ts";
import { METALLURGY_STUDIES_REGISTRATION } from "../../metallurgy-source/app/studies/registration.ts";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "../../quant-trading/registration.ts";
import { QUANT_TRADING_TOPICS } from "../../quant-trading/topics.mjs";
import { QUANT_CURRICULUM } from "../../quant-trading/curriculum.mjs";
import { GAME_THEORY_STAGES, GAME_THEORY_TOPICS } from "../../game-theory/curriculum-data.mjs";
import { buildStudyCurriculumStateIndex } from "./academic-taxonomy.mjs";
import { STUDY_REGISTRATIONS } from "./registrations.ts";

const registrations = STUDY_REGISTRATIONS;

assert.deepEqual(validateStudyRegistry(registrations), []);

// Game Theory currently has three stages and seven authored topics with lessons and checkpoints.
// Keep its existing partial route discoverable; it is not a complete theory curriculum.
assert.equal(GAME_THEORY_STAGES.length, 3);
assert.equal(GAME_THEORY_TOPICS.length, 7);
assert.ok(GAME_THEORY_TOPICS.every((topic) => topic.lessons.length >= 2 && topic.checkpoint.questions.length >= 5));
const taxonomy = JSON.parse(readFileSync(new URL("./academic-taxonomy.json", import.meta.url), "utf8"));
const curriculumStates = buildStudyCurriculumStateIndex(taxonomy);
const gameTheoryReference = QUANT_TRADING_STUDIES_REGISTRATION.content
  .find((item) => item.id === "game-theory").references
  .find((reference) => reference.ownerDisciplineId === "game-theory");
const gameTheoryResolved = resolveStudyContentReference(registrations, gameTheoryReference, curriculumStates);
assert.equal(gameTheoryResolved?.route, "/game-theory/");
assert.equal(gameTheoryResolved?.curriculumState?.curriculumReadiness, "partial");

const probability = PROBABILITY_STUDIES_REGISTRATION;
assert.equal(probability.pathways.length, 5);
assert.ok(probability.content.some((item) => item.id === "sample-space" && item.kind === "lesson"));
const probabilityTopics = probability.content.filter((item) => item.kind === "topic");
const probabilityLessons = probability.content.filter((item) => item.kind === "lesson");
const probabilityTopicIds = new Set(probabilityTopics.map((item) => item.id));
assert.equal(probabilityTopics.length, coverageAreas.length);
assert.equal(new Set(probabilityTopics.map((item) => item.title)).size, coverageAreas.length);
assert.ok(probabilityTopics.every((item) => item.parentId === "probability-course"));
assert.equal(probabilityLessons.length, coverageAreas.reduce((sum, area) => sum + area.lessonIds.length, 0));
assert.ok(probabilityLessons.every((item) => item.parentId && probabilityTopicIds.has(item.parentId)),
  "every canonical Probability lesson must appear under exactly one source-owned topic");
assert.equal(new Set(probabilityLessons.map((item) => item.id)).size, probabilityLessons.length,
  "topic navigation must not duplicate lesson/progress identities");
for (const area of coverageAreas) {
  assert.ok(area.id, `coverage topic ${area.area} must have a stable ID`);
  assert.ok(probabilityTopicIds.has(`probability-topic-${area.id}`),
    `coverage topic ${area.area} must be represented in Studies`);
  for (const lessonId of area.lessonIds) {
    assert.equal(probabilityLessons.find((item) => item.id === lessonId)?.parentId,
      `probability-topic-${area.id}`, `lesson ${lessonId} must stay under its owning topic`);
  }
}



const linearAlgebra = LINEAR_ALGEBRA_STUDIES_REGISTRATION;
const linearAlgebraTopics = linearAlgebra.content.filter((item) => item.kind === "topic");
const linearAlgebraLessons = linearAlgebra.content.filter((item) => item.kind === "lesson");
const linearAlgebraTopicIds = new Set(linearAlgebraTopics.map((item) => item.id));
assert.equal(linearAlgebraTopics.length, linearAlgebraCoverageAreas.length,
  "Linear Algebra must expose every declared coverage area, including planned areas");
assert.equal(new Set(linearAlgebraCoverageAreas.map((area) => area.id)).size, linearAlgebraCoverageAreas.length,
  "Linear Algebra coverage IDs must be stable and unique");
assert.equal(new Set(linearAlgebraCoverageAreas.flatMap((area) => area.lessonIds)).size, linearAlgebraLessons.length,
  "Linear Algebra lesson-to-topic evidence must cover every lesson exactly once");
assert.equal(new Set(linearAlgebraLessons.map((item) => item.id)).size, linearAlgebraLessons.length);
assert.equal(linearAlgebraTopics.filter((item) => item.description.startsWith("Planned coverage:")).length,
  linearAlgebraCoverageAreas.filter((area) => area.status === "planned").length,
  "planned Linear Algebra topics must match the source-owned coverage ledger without fabricated lessons");
assert.ok(linearAlgebraTopics.every((item) => item.parentId === "algebra-course"));
for (const area of linearAlgebraCoverageAreas) {
  assert.ok(area.id, `Linear Algebra coverage topic ${area.area} must have a stable ID`);
  const topicId = `algebra-topic-${area.id}`;
  assert.ok(linearAlgebraTopicIds.has(topicId), `Linear Algebra topic missing: ${area.area}`);
  assert.ok(Array.isArray(area.lessonIds), `Linear Algebra coverage topic ${area.area} must declare lesson IDs`);
  for (const lessonId of area.lessonIds) {
    assert.equal(linearAlgebraLessons.find((item) => item.id === lessonId)?.parentId, topicId,
      `Linear Algebra lesson ${lessonId} must stay under its source-owned topic`);
  }
}
assert.ok(linearAlgebraLessons.every((item) => item.parentId && linearAlgebraTopicIds.has(item.parentId)),
  "every Linear Algebra lesson must have one valid topic parent");

const logicalReasoning = LOGICAL_REASONING_STUDIES_REGISTRATION;
const logicalReasoningTopics = logicalReasoning.content.filter((item) => item.kind === "topic");
const logicalReasoningLessons = logicalReasoning.content.filter((item) => item.kind === "lesson");
const logicalReasoningTopicIds = new Set(logicalReasoningTopics.map((item) => item.id));
assert.equal(logicalReasoningTopics.length, logicalReasoningCoverageAreas.length);
assert.equal(new Set(logicalReasoningCoverageAreas.map((area) => area.id)).size, logicalReasoningCoverageAreas.length,
  "Logical Reasoning coverage IDs must be stable and unique");
assert.equal(logicalReasoningLessons.length, 30, "Logical Reasoning must expose all 30 existing lessons exactly once");
assert.equal(new Set(logicalReasoningLessons.map((item) => item.id)).size, logicalReasoningLessons.length);
assert.ok(logicalReasoningTopics.every((item) => item.parentId === "reasoning-course"));
const canonicalLogicalTopicByLesson = new Map(
  logicalReasoningCoverageAreas.flatMap((area) => area.lessonIds.map((id) => [id, area.area])),
);
assert.equal(canonicalLogicalTopicByLesson.size, 30,
  "Logical Reasoning coverage must assign each lesson to exactly one topic");
for (const area of logicalReasoningCoverageAreas) {
  assert.ok(area.id, `Logical Reasoning coverage topic ${area.area} must have a stable ID`);
  assert.ok(Array.isArray(area.lessonIds), `Logical Reasoning coverage topic ${area.area} must declare lesson IDs`);
  const topicId = `reasoning-topic-${area.id}`;
  assert.ok(logicalReasoningTopicIds.has(topicId), `Logical Reasoning topic missing: ${area.area}`);
}
const logicalAreaIdByName = new Map(logicalReasoningCoverageAreas.map((area) => [area.area, area.id]));
for (const lesson of logicalReasoningLessons) {
  const canonicalArea = canonicalLogicalTopicByLesson.get(lesson.id);
  assert.ok(canonicalArea, `Logical Reasoning lesson has no canonical topic: ${lesson.id}`);
  assert.equal(lesson.parentId, `reasoning-topic-${logicalAreaIdByName.get(canonicalArea)}`);
}
assert.equal(logicalReasoningLessons.find((item) => item.id === "tautologies-simplification")?.parentId,
  `reasoning-topic-${logicalAreaIdByName.get("Logical equivalence and De Morgan")}`,
  "a lesson that supports multiple outcomes must have one canonical dashboard parent");

const combinatorics = COMBINATORICS_STUDIES_REGISTRATION;
const combinatoricsTopics = combinatorics.content.filter((item) => item.kind === "topic");
const combinatoricsLessons = combinatorics.content.filter((item) => item.kind === "lesson");
assert.equal(Object.keys(COMBINATORICS_LESSONS).length, 9);
assert.equal(COMBINATORICS_PUBLISHED_TOPICS.length, 9);
assert.equal(combinatoricsTopics.length, 9, "only published Combinatorics topics belong in Studies");
assert.equal(combinatoricsLessons.length, 9, "each published Combinatorics topic must expose its existing lesson");
assert.ok(combinatoricsLessons.every((item) =>
  combinatoricsTopics.some((topic) => topic.id === item.parentId)));
assert.ok(combinatoricsTopics.every((topic) => topic.route?.startsWith("/combinatorics/#topic-")));
assert.ok(!combinatorics.content.some((item) =>
  ["stars-bars", "inclusion", "recurrence", "pigeonhole", "generating"]
    .filter((id) => !Object.prototype.hasOwnProperty.call(COMBINATORICS_LESSONS, id))
    .some((id) => item.id.includes(id))),
  "internal Combinatorics outlines without a published lesson must not be presented as published topics or lessons");

const calculus = CALCULUS_STUDIES_REGISTRATION;
const calculusTopics = calculus.content.filter((item) => item.kind === "topic");
const calculusLessons = calculus.content.filter((item) => item.kind === "lesson");
assert.equal(PUBLISHED_CALCULUS_TOPICS.length, 13);
assert.deepEqual(PUBLISHED_CALCULUS_TOPICS.map((topic) => topic.id), Object.keys(CALCULUS_LESSONS));
assert.equal(calculusTopics.length, PUBLISHED_CALCULUS_TOPICS.length);
assert.equal(calculusLessons.length, Object.keys(CALCULUS_LESSONS).length);
assert.deepEqual(calculusLessons.map((item) => item.id), Object.keys(CALCULUS_LESSONS),
  "Calculus lesson IDs must remain unchanged when topic parents are introduced");
assert.ok(calculusTopics.every((item) => item.parentId === "calculus-course"));
for (const topic of PUBLISHED_CALCULUS_TOPICS) {
  const topicNode = calculusTopics.find((item) => item.id === `calculus-topic-${topic.id}`);
  const lessonNode = calculusLessons.find((item) => item.id === topic.id);
  assert.ok(topicNode, `Calculus topic missing: ${topic.id}`);
  assert.equal(lessonNode?.parentId, topicNode.id, `Calculus lesson ${topic.id} must be nested under its topic`);
  assert.equal(lessonNode?.route, `/calculus/#topic-${topic.id}`, "existing Calculus hash routes must remain intact");
}

const probabilityAppearances = probability.pathways.reduce((sum, pathway) => sum + pathway.contentIds.length, 0);
const probabilityUnique = uniquePathwayContentRefs([probability])
  .filter((item) => item.disciplineId === "probability").length;
assert.ok(probabilityUnique < probabilityAppearances, "overlapping pathways must reuse canonical Probability lessons");

const metallurgy = METALLURGY_STUDIES_REGISTRATION;
const courses = metallurgy.content.filter((item) => item.kind === "course");
assert.deepEqual(courses.map((item) => item.id), ["mt200", "wo200", "mt201", "mt202", "mt203", "mt251", "mt252", "mt253", "mt254", "mt255", "mt256"]);
const semesterFourCourses = courses.filter((item) => /^mt25[1-6]$/.test(item.id));
assert.equal(semesterFourCourses.length, 6);
assert.ok(semesterFourCourses.every((item) =>
  ["theory", "formulas", "examples", "practice"].every((capability) => item.capabilities.includes(capability))
), "Semester 4 courses expose only the content and practice capabilities actually provided");
const semesterFourTopics = metallurgy.content.filter((item) => item.kind === "topic" && /^mt25[1-6]:/.test(item.id));
const semesterFourLessons = metallurgy.content.filter((item) => item.kind === "lesson" && /^mt25[1-6]:/.test(item.id));
assert.equal(semesterFourTopics.length, 36);
assert.equal(semesterFourLessons.length, 36);
assert.ok(semesterFourLessons.every((lesson) => semesterFourTopics.some((topic) => topic.id === lesson.parentId)),
  "each Semester 4 lesson must remain nested under its canonical topic node");
const mt200 = courses.find((item) => item.id === "mt200");
assert.ok(mt200.capabilities.includes("practice") && mt200.capabilities.includes("answer-review"), "MT200 must expose its written-answer practice workspace and model-solution reveal");
const wo200 = courses.find((item) => item.id === "wo200");
assert.ok(wo200.capabilities.includes("theory") && wo200.capabilities.includes("formulas") && wo200.capabilities.includes("practice") && wo200.capabilities.includes("answer-review") && wo200.capabilities.includes("drafts"), "WO200 must expose its lesson, formula, explained-question and browser-local draft workspace");
const mt201 = courses.find((item) => item.id === "mt201");
const mt202 = courses.find((item) => item.id === "mt202");
const mt203 = courses.find((item) => item.id === "mt203");
assert.ok(mt201.capabilities.includes("theory") && mt201.capabilities.includes("formulas") && mt201.capabilities.includes("examples"), "MT201 must advertise its newly published theory, formulas and worked examples");
const mt201Topics = metallurgy.content.filter((item) => item.kind === "topic" && item.parentId === "mt201");
const publishedMt201LessonTopics = Array.from({ length: 8 }, (_, index) => `mt201:ch${String(index + 1).padStart(2, "0")}`);
for (const capability of ["theory", "formulas", "examples"]) {
  assert.deepEqual(
    mt201Topics.filter((item) => item.capabilities.includes(capability)).map((item) => item.id),
    publishedMt201LessonTopics,
    `MT201 ${capability} capability must be limited to topics with published lesson content`,
  );
}
assert.equal(
  metallurgy.content.filter((item) => item.kind === "lesson" && item.parentId?.startsWith("mt201:")).length,
  8,
  "MT201 must publish exactly eight lesson catalogue nodes",
);
assert.ok(mt202.capabilities.includes("theory"), "MT202 theory capability must be retained");
assert.ok(mt203.capabilities.includes("revision") && mt203.capabilities.includes("mastery"), "MT203 specialist capabilities must be retained");
assert.ok(!metallurgy.descriptor.capabilities.includes("theory"), "discipline-level capabilities must not overstate every course");

const quantTrading = QUANT_TRADING_STUDIES_REGISTRATION;
assert.equal(QUANT_TRADING_TOPICS.length, 49);
assert.equal(quantTrading.content.filter((item) => item.kind === "topic").length, QUANT_TRADING_TOPICS.length);
const quantLessonModuleIds = new Set([
  "python", "market-microstructure", "market-making", "options-derivatives",
  "position-sizing-kelly", "quant-interview-prep", "autonomous-dealer", "numerical-methods", "monte-carlo-methods", "portfolio-optimization", "econometrics", "execution-transaction-costs", "factor-models-alpha",
]);
assert.equal(quantTrading.content.filter((item) => item.kind === "lesson").length,
  QUANT_TRADING_TOPICS.reduce((sum, topic) =>
    sum + (quantLessonModuleIds.has(topic.id) ? (QUANT_CURRICULUM[topic.id]?.lessons?.length ?? 0) : 0), 0),
  "Quant Trading registration must expose its applied/computational lesson titles without copying lesson bodies");
const gameTheoryRegistration = registrations.find((registration) => registration.descriptor.id === "game-theory");
assert.equal(gameTheoryRegistration.content.filter((item) => item.kind === "lesson").length,
  GAME_THEORY_TOPICS.reduce((sum, topic) => sum + topic.lessons.length, 0),
  "Game Theory registration must expose existing lesson titles without copying lesson bodies");
assert.equal(quantTrading.pathways[0].contentIds.length, QUANT_TRADING_TOPICS.length);
assert.deepEqual(quantTrading.descriptor.capabilities, ["theory"], "Quant Trading must not advertise unimplemented assessment or progress features");

const summary = summarizeStudyProgress(probability);
assert.equal(summary.totalContent, probability.content.length);
assert.equal(summary.unknown, probability.content.length, "registration must not read or invent progress on load");

// Progress adapters must read canonical payloads without invoking any writer.
const records = new Map([
  ["hc3-progress-v3", JSON.stringify({
    completed: ["sample-space"],
    attempts: [{ q: "known-question", ts: 100 }],
  })],
  ["mm-mt200-practice-v1", JSON.stringify({ "I:A1": "worked solution", "I:A2": "" })],
  ["mm-wo200-learn-v1", JSON.stringify({ "t1-01": { p: "a", c: true } })],
  ["mm-mt201-v1", JSON.stringify({
    answered: { "ch01-q1": { choice: "A", correct: true, at: 123 } },
  })],
]);
let writes = 0;
globalThis.window = {
  localStorage: {
    getItem(key) { return records.has(key) ? records.get(key) : null; },
    setItem() { writes++; throw new Error("progress projection must never write"); },
  },
};

const probabilitySnapshots = probability.readProgress();
const probabilityLesson = probabilitySnapshots.find((item) => item.contentId === "sample-space");
assert.equal(probabilityLesson?.status, "completed");
assert.ok(probabilitySnapshots.some((item) => item.contentId === "probability-course" && item.status === "in-progress"));

const metallurgySnapshots = metallurgy.readProgress();
assert.ok(metallurgySnapshots.some((item) => item.contentId === "mt200" && item.status === "in-progress"));
assert.ok(metallurgySnapshots.some((item) => item.contentId === "wo200:m1" && item.status === "in-progress"), "WO200 module progress must be projected from its own key");
assert.ok(metallurgySnapshots.some((item) => item.contentId === "wo200" && item.status === "in-progress"), "WO200 course progress must be projected without writing");
assert.ok(metallurgySnapshots.some((item) => item.contentId === "mt201:ch01" && item.status === "in-progress"));
assert.ok(metallurgySnapshots.some((item) => item.contentId === "mt201" && item.status === "in-progress"));
assert.ok(metallurgySnapshots.some((item) => item.contentId === "mt202" && item.status === "not-started"));

records.set("hc3-progress-v3", "{malformed");
assert.deepEqual(probability.readProgress(), [], "malformed Probability data must remain unknown");
records.set("mm-mt201-v1", "[]");
assert.ok(!metallurgy.readProgress().some((item) => item.contentId === "mt201"), "malformed course data must remain unknown");
assert.equal(writes, 0, "read-only projections must never persist, migrate, or initialise data");

console.log("Reference Studies registrations and read-only progress: checks passed");
