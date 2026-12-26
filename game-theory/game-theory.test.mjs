import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GAME_THEORY_STAGES, GAME_THEORY_TOPICS } from "./curriculum-data.mjs";
import { GAME_THEORY_STUDIES_REGISTRATION } from "./registration.ts";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const ids = new Set(GAME_THEORY_TOPICS.map((topic) => topic.id));
assert.equal(ids.size, GAME_THEORY_TOPICS.length, "topic ids must be unique");
assert.deepEqual(GAME_THEORY_STUDIES_REGISTRATION.pathways, [],
  "Game Theory is a mathematical reference, not a learner-facing roadmap or study plan");
const registeredTopicIds = new Set(GAME_THEORY_STUDIES_REGISTRATION.content
  .filter((item) => item.kind === "topic")
  .map((item) => item.id));
assert.deepEqual([...registeredTopicIds].sort(), [...ids].sort(),
  "every canonical Game Theory topic must appear in its Studies registration, with no orphaned registration topic");
for (const topic of GAME_THEORY_TOPICS) {
  const registeredTopic = GAME_THEORY_STUDIES_REGISTRATION.content.find((item) => item.id === topic.id);
  assert.equal(registeredTopic?.parentId, "game-theory-course", topic.id + " must point to the registered course parent");
  const registeredLessons = GAME_THEORY_STUDIES_REGISTRATION.content.filter((item) =>
    item.kind === "lesson" && item.parentId === topic.id);
  assert.equal(registeredLessons.length, topic.lessons.length, topic.id + " must expose every source-authored lesson title");
  assert.ok(registeredLessons.every((item) => item.id.startsWith(topic.id + ":lesson:")),
    topic.id + " lesson outline IDs must remain scoped to their source topic");
}
assert.equal(GAME_THEORY_STUDIES_REGISTRATION.content.filter((item) => item.kind === "lesson").length,
  GAME_THEORY_TOPICS.reduce((sum, topic) => sum + topic.lessons.length, 0));
assert.ok(GAME_THEORY_STAGES.length >= 1, "at least one stage");
for (const stage of GAME_THEORY_STAGES) {
  assert.ok(stage.id && stage.title && stage.note && stage.topicIds.length > 0, "stage " + stage.id + " is incomplete");
  for (const id of stage.topicIds) assert.ok(ids.has(id), "stage " + stage.id + " lists unknown topic " + id);
}
for (const topic of GAME_THEORY_TOPICS) {
  assert.ok(GAME_THEORY_STAGES.some((stage) => stage.id === topic.stage && stage.topicIds.includes(topic.id)), topic.id + " must be listed by its stage");
  for (const key of ["title", "summary", "objective", "concepts", "prerequisites"]) assert.equal(typeof topic[key], "string", topic.id + " needs " + key);
  assert.ok(topic.lessons.length >= 2, topic.id + " needs at least two lessons");
  for (const lesson of topic.lessons) {
    assert.ok(lesson.title && lesson.time, topic.id + " lesson needs a title and time");
    assert.ok(lesson.teach.length >= 3 && lesson.teach.every((p) => p.length > 120), lesson.title + " needs 3+ substantial teaching paragraphs");
    assert.ok(lesson.worked.length >= 2 && lesson.worked.every((x) => x.q && x.a), lesson.title + " needs 2+ worked examples");
    assert.ok(lesson.exercises.length >= 5 && lesson.exercises.every((x) => x.q && x.a), lesson.title + " needs 5+ exercises with answers");
  }
  assert.ok(topic.checkpoint.questions.length >= 8 && topic.checkpoint.questions.every((x) => x.q && x.a), topic.id + " needs an 8-question checkpoint");
}

const utilityLesson = GAME_THEORY_TOPICS.find((topic) => topic.id === "decisions-and-utility").lessons[1];
const utilityTeaching = utilityLesson.teach.join("\\n");
assert.ok(utilityTeaching.includes("Jensen's inequality gives u(E[W]) ≥ E[u(W)]"),
  "concave utility must use the weak Jensen inequality");
assert.ok(utilityTeaching.includes("strictly concave over the range of possible wealth outcomes"),
  "strict preference must require strict concavity and a non-degenerate gamble");
assert.ok(!utilityTeaching.includes("u(E[W]) is greater than E[u(W)]"),
  "concavity alone must not be presented as guaranteeing strict inequality");

const all = JSON.stringify(GAME_THEORY_TOPICS);
assert.ok(!/rate limit|usage limit|quota|I could not|subagent|\.\.\./.test(all), "no process wording or unfinished text");
assert.ok(html.includes('id="area-cards"') && html.includes('id="area-view"') && html.includes('id="area-list"'),
  "Game Theory must preserve its mathematical topic-area grouping as navigation");
assert.ok(html.includes("Areas of Game Theory") && html.includes("All areas"),
  "topic groups must be presented as subject classification, not as ordered stages");
assert.doesNotMatch(html, /All stages|stage-cards|stage-view|Stage [0-9]|Lesson guide|What to study|l\.time/,
  "learner-facing Game Theory must not present a staged roadmap, lesson plan or time schedule");
assert.ok(html.includes('id="topic-nav"') && html.includes("renderNav()"),
  "the searchable topic navigator must remain available");
assert.ok(html.includes('id="lesson-list"') && html.includes("renderLessons(t)"), "page must render lessons");
console.log("Game Theory curriculum: " + GAME_THEORY_TOPICS.length + " topics, " + GAME_THEORY_TOPICS.reduce((n, t) => n + t.lessons.length, 0) + " lessons passed.");
