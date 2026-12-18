import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  summarizeStudyProgress,
  uniquePathwayContentRefs,
  validateStudyRegistry,
  resolveStudyContentReference,
} from "./registry.ts";
import { PROBABILITY_STUDIES_REGISTRATION } from "../../probability-source/app/studies/registration.ts";
import { coverageAreas } from "../../probability-source/app/content/index.ts";
import { lessons as linearAlgebraLessons, ranks as linearAlgebraRanks } from "../../linear-algebra-source/app/content/index.ts";
import { lessons as logicalReasoningLessons, ranks as logicalReasoningRanks } from "../../logical-reasoning-source/app/content/index.ts";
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


function assertSequenceTree(registration, courseId, idPrefix, lessons, ranks, disciplineId) {
  const sequences = registration.content.filter((item) => item.kind === "topic");
  const lessonNodes = registration.content.filter((item) => item.kind === "lesson");
  assert.equal(sequences.length, ranks.length, disciplineId + " must expose every source-defined sequence");
  assert.equal(lessonNodes.length, lessons.length, disciplineId + " must retain every canonical lesson");
  const sequenceIds = new Set(sequences.map((item) => item.id));
  assert.equal(sequenceIds.size, ranks.length, disciplineId + " sequence IDs must be unique");
  assert.ok(sequences.every((item) => item.parentId === courseId), disciplineId + " sequences must sit under the course");
  for (const rank of ranks) {
    const suffix = String(rank.num).padStart(2, "0");
    const sequenceId = idPrefix + "-sequence-" + suffix;
    const sequence = sequences.find((item) => item.id === sequenceId);
    assert.ok(sequence, disciplineId + " must expose Sequence " + suffix);
    assert.equal(sequence.title, "Sequence " + suffix + " · " + rank.name);
    const expected = lessons.filter((lesson) => lesson.rank === rank.num).map((lesson) => lesson.id);
    const actual = lessonNodes.filter((lesson) => lesson.parentId === sequenceId).map((lesson) => lesson.id);
    assert.deepEqual(actual, expected, disciplineId + " Sequence " + suffix + " must contain exactly its source-ranked lessons");
    if (expected.length === 0) assert.match(sequence.description, /No lessons are registered/);
    else assert.equal(sequence.description, rank.detail);
  }
  assert.ok(lessonNodes.every((lesson) => sequenceIds.has(lesson.parentId)), disciplineId + " lessons must not remain flat or orphaned");
}
const linearAlgebra = registrations.find((registration) => registration.descriptor.id === "linear-algebra");
const logicalReasoning = registrations.find((registration) => registration.descriptor.id === "logical-reasoning");
assertSequenceTree(linearAlgebra, "algebra-course", "algebra", linearAlgebraLessons, linearAlgebraRanks, "Linear Algebra");
assertSequenceTree(logicalReasoning, "reasoning-course", "reasoning", logicalReasoningLessons, logicalReasoningRanks, "Logical Reasoning");

const probabilityAppearances = probability.pathways.reduce((sum, pathway) => sum + pathway.contentIds.length, 0);
const probabilityUnique = uniquePathwayContentRefs([probability])
  .filter((item) => item.disciplineId === "probability").length;
assert.ok(probabilityUnique < probabilityAppearances, "overlapping pathways must reuse canonical Probability lessons");

const metallurgy = METALLURGY_STUDIES_REGISTRATION;
const courses = metallurgy.content.filter((item) => item.kind === "course");
assert.deepEqual(courses.map((item) => item.id), ["mt200", "wo200", "mt201", "mt202", "mt203"]);
const mt200 = courses.find((item) => item.id === "mt200");
assert.ok(mt200.capabilities.includes("practice") && mt200.capabilities.includes("answer-review"), "MT200 must expose its written-answer practice workspace and model-solution reveal");
const wo200 = courses.find((item) => item.id === "wo200");
assert.ok(wo200.capabilities.includes("theory") && wo200.capabilities.includes("formulas") && wo200.capabilities.includes("practice") && wo200.capabilities.includes("answer-review"), "WO200 must expose its lesson, formula and explained-question workspace");
const mt201 = courses.find((item) => item.id === "mt201");
const mt202 = courses.find((item) => item.id === "mt202");
const mt203 = courses.find((item) => item.id === "mt203");
assert.ok(!mt201.capabilities.includes("theory"), "MT201 must not advertise a theory reader");
assert.ok(mt202.capabilities.includes("theory"), "MT202 theory capability must be retained");
assert.ok(mt203.capabilities.includes("revision") && mt203.capabilities.includes("mastery"), "MT203 specialist capabilities must be retained");
assert.ok(!metallurgy.descriptor.capabilities.includes("theory"), "discipline-level capabilities must not overstate every course");

const quantTrading = QUANT_TRADING_STUDIES_REGISTRATION;
assert.equal(QUANT_TRADING_TOPICS.length, 48);
assert.equal(quantTrading.content.filter((item) => item.kind === "topic").length, QUANT_TRADING_TOPICS.length);
const quantLessonModuleIds = new Set([
  "python", "market-microstructure", "market-making", "options-derivatives",
  "position-sizing-kelly", "quant-interview-prep",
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
