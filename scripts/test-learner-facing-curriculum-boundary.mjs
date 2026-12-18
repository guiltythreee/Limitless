import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

const probability = read("probability-source/app/components/Coverage.tsx");
assert.doesNotMatch(probability, /coverage ledger|Expanded|Starter|Planned|acceptance|Blitzstein|Sheldon Ross|remaining work/i);
assert.match(probability, /Topics and connections/);
assert.match(probability, /coverageAreas/);

const reasoning = read("logical-reasoning-source/app/components/Coverage.tsx");
assert.doesNotMatch(reasoning, /coverage ledger|Expanded|Starter|Planned|acceptance|Reading used to guide scope|remaining work/i);
assert.match(reasoning, /Ideas and problem-solving methods/);
assert.match(reasoning, /coverageAreas/);

const quantPage = read("quant-trading/index.html");
const quant = read("quant-trading/quant-trading.js");
assert.doesNotMatch(quantPage, /Five connected stages|anything still missing|identified gaps|48 topics|structured quantitative trading curriculum/i);
assert.doesNotMatch(quant, /Resource gap identified|What is still missing|No curated resources have been attached|LEARNING SEQUENCE|TOPIC .* OF /i);
assert.match(quant, /renderResources/);
assert.match(quant, /QUANT_TOPIC_LABS/);

const gameTheoryPage = read("game-theory/index.html");
const gameTheoryData = read("game-theory/curriculum-data.mjs");
assert.doesNotMatch(gameTheoryPage, /5 stages|25 topics|learning framework is ready|page structure is in place|will be added to this section|prepared to host/i);
assert.match(gameTheoryPage, /No lessons are available/);
// Game Theory now publishes real lessons; the empty-state notice stays only as the fallback when no stages exist.
assert.match(gameTheoryData, /export const GAME_THEORY_STAGES = \[\s*\{/);
assert.match(gameTheoryData, /lessons: \[/);
assert.match(gameTheoryPage, /renderLessons\(t\)/);

const calculusPage = read("calculus/index.html");
const calculusData = read("calculus/curriculum-data.mjs");
const calculusRegistration = read("calculus/registration.ts");
const calculusLessons = read("calculus/lessons.mjs");
const calculusFigures = read("calculus/figures.mjs");
const { LESSONS, PUBLISHED_CALCULUS_TOPICS } = await import("../calculus/lessons.mjs");
const { FIGURES } = await import("../calculus/figures.mjs");
assert.ok(calculusPage.includes('import { LESSONS, PUBLISHED_CALCULUS_TOPICS } from "./lessons.mjs"'));
assert.match(calculusPage, /import \{ FIGURES \} from "\.\/figures\.mjs"/);
assert.doesNotMatch(calculusPage, /curriculum-data\.mjs|CALCULUS_STAGES|5 stages|4 stages|13 topics|Single-variable differentiation|PREREQUISITES|LEARNING SEQUENCE/i);
assert.ok(calculusPage.includes("const publishedTopics = PUBLISHED_CALCULUS_TOPICS"));
assert.ok(calculusLessons.includes("hasOwnProperty.call(LESSONS, topic.id)"));
assert.match(calculusPage, /id="calculus-topic-nav"/);
assert.deepEqual(Object.keys(LESSONS), ["limits", "continuity", "derivatives", "applications", "integrals", "techniques", "int-apps", "sequences", "taylor", "partials", "multiple", "vector", "odes"]);
assert.deepEqual(Object.keys(FIGURES), ["limits", "continuity", "derivatives", "applications", "integrals", "int-apps", "sequences", "taylor", "multiple"]);
assert.equal(LESSONS.odes.quiz.length, 3, "Differential equations publish three check questions");
assert.deepEqual(PUBLISHED_CALCULUS_TOPICS.map((topic) => topic.id), Object.keys(LESSONS));
for (const topicId of ["integrals", "int-apps", "sequences", "taylor", "multiple"]) assert.ok(FIGURES[topicId]?.length, topicId + " should have published illustrations");
for (const [topicId, lesson] of Object.entries(LESSONS)) {
  assert.equal(lesson.quiz.length, 3, topicId + " should have three check questions");
  for (const [question, options, answerIndex, explanation] of lesson.quiz) {
    assert.ok(question && options.length === 4 && Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < options.length && explanation);
  }
}
assert.match(calculusData, /CALCULUS_STAGES = \[/);
assert.match(calculusData, /CALCULUS_TOPICS = \[/);
assert.match(calculusData, /id: "limits"/);
assert.match(calculusRegistration, /PUBLISHED_CALCULUS_TOPICS/);
assert.ok(!calculusRegistration.includes("CALCULUS_STAGES") && !calculusRegistration.includes("import { CALCULUS_TOPICS"), "Internal outline must not be registered as published lesson content");
assert.match(calculusRegistration, /kind: "lesson" as const/);
assert.ok(calculusRegistration.includes('route: `/calculus/#topic-${topic.id}`'));

const metallurgy = read("metallurgy-source/app/page.tsx");
assert.doesNotMatch(metallurgy, /Courses coming soon|No courses added yet|courses for later semesters can be added|ready for courses to be added later/i);
assert.match(metallurgy, /No courses are available in this semester/);
assert.match(metallurgy, /readProgress/);

// Published Calculus lessons are registered only when their complete lesson extension exists.
console.log("Learner-facing curriculum boundary: all visibility and preservation contracts passed.");

// Combinatorics exposes only published lessons; source stages group them in the internal dashboard.
{
  const page = read("combinatorics/index.html");
  const data = read("combinatorics/curriculum-data.mjs");
  const registrationSource = read("combinatorics/registration.ts");
  const { LESSONS: combLessons } = await import("../combinatorics/lessons.mjs");
  const { FIGURES: combFigures } = await import("../combinatorics/figures.mjs");
  const { COMBINATORICS_PUBLISHED_TOPICS } = await import("../combinatorics/published-topics.mjs");
  const { COMBINATORICS_STAGES, COMBINATORICS_TOPICS } = await import("../combinatorics/curriculum-data.mjs");
  const { COMBINATORICS_STUDIES_REGISTRATION } = await import("../combinatorics/registration.ts");
  assert.ok(page.includes('import { LESSONS } from "./lessons.mjs"'));
  assert.ok(page.includes('import { FIGURES } from "./figures.mjs"'));
  assert.ok(page.includes('import { COMBINATORICS_PUBLISHED_TOPICS } from "./published-topics.mjs"'));
  assert.ok(page.includes("const publishedTopics = COMBINATORICS_PUBLISHED_TOPICS"));
  assert.ok(!page.includes("const publishedTopics = ["));
  assert.ok(!page.includes("curriculum-data.mjs") && !page.includes("COMBINATORICS_STAGES") && !page.includes("COMBINATORICS_TOPICS"));
  assert.deepEqual(Object.keys(combLessons), ["counting", "permutations", "combinations", "binomial"]);
  assert.deepEqual(COMBINATORICS_PUBLISHED_TOPICS.map((topic) => topic.id), Object.keys(combLessons));
  assert.deepEqual(COMBINATORICS_PUBLISHED_TOPICS.map((topic) => topic.stageId), ["counting", "counting", "counting", "binomial"]);
  assert.deepEqual(Object.keys(combFigures), ["counting", "permutations", "combinations", "binomial"]);
  const registration = COMBINATORICS_STUDIES_REGISTRATION;
  const stageNodes = registration.content.filter((item) => item.kind === "topic");
  const lessonNodes = registration.content.filter((item) => item.kind === "lesson");
  assert.deepEqual(stageNodes.map((item) => item.id), ["combinatorics-stage-counting", "combinatorics-stage-binomial"]);
  assert.deepEqual(lessonNodes.map((item) => item.id), Object.keys(combLessons), "existing published lesson IDs remain canonical");
  assert.equal(lessonNodes.length, 4);
  assert.ok(stageNodes.every((item) => item.parentId === "combinatorics-course"));
  for (const topic of COMBINATORICS_PUBLISHED_TOPICS) {
    const lesson = lessonNodes.find((item) => item.id === topic.id);
    assert.equal(lesson?.parentId, "combinatorics-stage-" + topic.stageId);
    assert.equal(lesson?.route, "/combinatorics/#topic-" + topic.id);
  }
  assert.ok(!registrationSource.includes("combinatorics-lesson-"), "do not invent duplicate lesson identities");
  assert.ok(!registration.content.some((item) =>
    ["stars-bars", "inclusion", "recurrence", "pigeonhole", "generating"].some((id) => item.id.includes(id))),
    "internal outline topics remain excluded until lessons exist");
  assert.ok(data.includes("COMBINATORICS_STAGES = ["));
  assert.ok(data.includes("COMBINATORICS_TOPICS = ["));
  assert.ok(COMBINATORICS_STAGES.some((stage) => stage.id === "counting"));
  assert.ok(COMBINATORICS_TOPICS.some((topic) => topic.id === "counting"));
}
