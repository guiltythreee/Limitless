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

const linearAlgebra = read("linear-algebra-source/app/components/Coverage.tsx");
assert.doesNotMatch(linearAlgebra, /coverage ledger|Expanded|Starter|Planned|acceptance|Reading used to guide scope|remaining work/i);
assert.match(linearAlgebra, /Ideas and methods/);
assert.match(linearAlgebra, /coverageAreas/);
const linearAlgebraPage = read("linear-algebra-source/app/page.tsx");
assert.doesNotMatch(linearAlgebraPage, /Sealed sequences|later sequences|open as their lessons/i);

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
assert.ok(Array.isArray(LESSONS.odes.quiz), "Differential equations expose a quiz array");
assert.deepEqual(PUBLISHED_CALCULUS_TOPICS.map((topic) => topic.id), Object.keys(LESSONS));
for (const topicId of ["integrals", "int-apps", "sequences", "taylor", "multiple"]) assert.ok(FIGURES[topicId]?.length, topicId + " should have published illustrations");
const thinCalculusAssessments = [];
for (const [topicId, lesson] of Object.entries(LESSONS)) {
  assert.ok(Array.isArray(lesson.quiz), topicId + " should expose a quiz array");
  if (lesson.quiz.length < 3) thinCalculusAssessments.push(topicId);
  for (const [question, options, answerIndex, explanation] of lesson.quiz) {
    assert.ok(question && Array.isArray(options) && options.length === 4 && Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < options.length && explanation);
  }
}
if (thinCalculusAssessments.length) console.warn("Calculus assessment coverage gaps (not padded): " + thinCalculusAssessments.join(", "));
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

// Combinatorics publishes only lessons that exist; the outline stays internal.
{
  const page = read("combinatorics/index.html");
  const data = read("combinatorics/curriculum-data.mjs");
  const registration = read("combinatorics/registration.ts");
  const { LESSONS: combLessons } = await import("../combinatorics/lessons.mjs");
  const { FIGURES: combFigures } = await import("../combinatorics/figures.mjs");
  const { COMBINATORICS_PUBLISHED_TOPICS } = await import("../combinatorics/published-topics.mjs");
  assert.match(page, /import \{ LESSONS \} from "\.\/lessons\.mjs"/);
  assert.match(page, /import \{ FIGURES \} from "\.\/figures\.mjs"/);
  assert.doesNotMatch(page, /curriculum-data\.mjs|COMBINATORICS_STAGES|COMBINATORICS_TOPICS/);
  assert.match(page, /hasOwnProperty\.call\(LESSONS, topic\.id\)/);
  assert.deepEqual(Object.keys(combLessons), ["counting", "permutations", "combinations", "binomial", "stars-bars", "inclusion", "recurrence", "pigeonhole", "generating"]);
  assert.deepEqual(COMBINATORICS_PUBLISHED_TOPICS.map((topic) => topic.id), Object.keys(combLessons));
  assert.ok(page.includes('import { COMBINATORICS_PUBLISHED_TOPICS } from "./published-topics.mjs"'));
  assert.ok(page.includes("const publishedTopics = COMBINATORICS_PUBLISHED_TOPICS"));
  assert.ok(!page.includes("const publishedTopics = ["));
  assert.deepEqual(Object.keys(combFigures), ["counting", "permutations", "combinations", "binomial", "stars-bars", "inclusion", "recurrence", "pigeonhole", "generating"]);
  const thinCombinatoricsAssessments = [];
  for (const [id, lesson] of Object.entries(combLessons)) {
    assert.ok(Array.isArray(lesson.quiz), id + " should expose a quiz array");
    if (lesson.quiz.length < 3) thinCombinatoricsAssessments.push(id);
    for (const [q, options, answerIndex, explanation] of lesson.quiz) {
      assert.ok(q && Array.isArray(options) && options.length === 4 && Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex < 4 && explanation);
    }
  }
  if (thinCombinatoricsAssessments.length) console.warn("Combinatorics assessment coverage gaps (not padded): " + thinCombinatoricsAssessments.join(", "));
  assert.match(data, /COMBINATORICS_STAGES = \[/);
  assert.doesNotMatch(registration, /COMBINATORICS_TOPICS|COMBINATORICS_STAGES/);
}

// Guesstimation publishes only lessons that exist; the outline stays internal.
{
  const page = read("guesstimation/index.html");
  const data = read("guesstimation/curriculum-data.mjs");
  const registration = read("guesstimation/registration.ts");
  const { LESSONS: gLessons } = await import("../guesstimation/lessons.mjs");
  const { PRACTICE: gPractice } = await import("../guesstimation/practice.mjs");
  assert.match(page, /import \{ LESSONS \} from "\.\/lessons\.mjs"/);
  assert.match(page, /import \{ PRACTICE \} from "\.\/practice\.mjs"/);
  assert.doesNotMatch(page, /curriculum-data\.mjs|GUESSTIMATION_STAGES|GUESSTIMATION_TOPICS/);
  assert.match(page, /hasOwnProperty\.call\(LESSONS, topic\.id\)/);
  assert.deepEqual([...page.matchAll(/\{ id: "([^"]+)"/g)].map((m) => m[1]), Object.keys(gLessons));
  assert.deepEqual(Object.keys(gPractice), Object.keys(gLessons));
  assert.match(data, /GUESSTIMATION_STAGES = \[/);
  assert.doesNotMatch(registration, /GUESSTIMATION_TOPICS|GUESSTIMATION_STAGES/);
  const { GUESSTIMATION_PUBLISHED_TOPICS } = await import("../guesstimation/published-topics.mjs");
  assert.deepEqual(GUESSTIMATION_PUBLISHED_TOPICS.map((topic) => topic.id), Object.keys(gLessons));
  assert.match(registration, /GUESSTIMATION_PUBLISHED_TOPICS/);
  assert.match(registration, /kind: "topic" as const/);
  assert.match(registration, /kind: "lesson" as const/);
}
