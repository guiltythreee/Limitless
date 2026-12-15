import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { MATH_AREAS, TOPIC_MATH_SUPPORT, referencesForQuantTopic, groupQuantMathReferences } from "./math-links.mjs";
import vm from "node:vm";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "./registration.ts";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("./quant-trading.js",import.meta.url),"utf8");
assert.equal(QUANT_TRADING_TOPICS.length,48);
assert.equal(new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id)).size,48);
assert.equal(QUANT_TRADING_GROUPS.length,5);
assert.equal(QUANT_TRADING_STUDIES_REGISTRATION.content.filter((item)=>item.kind==="topic").length,48);
assert.deepEqual(QUANT_TRADING_STUDIES_REGISTRATION.pathways[0].contentIds,QUANT_TRADING_TOPICS.map((topic)=>topic.id));
const calculusReferences = referencesForQuantTopic("calculus");
assert.deepEqual(calculusReferences.map((reference) => reference.canonicalContentId), [
  "limits", "continuity", "derivatives", "applications", "taylor", "integrals", "int-apps", "sequences",
], "Quant Calculus must reference each published general-calculus lesson that overlaps its seven-lesson course");
assert.ok(calculusReferences.every((reference) => reference.ownerDisciplineId === "calculus"),
  "Quant Calculus lesson references must resolve to the Calculus owner");
const linearAlgebraReferences = referencesForQuantTopic("linear-algebra");
assert.deepEqual(linearAlgebraReferences.map((reference) => reference.canonicalContentId), [
  "vectors-linear-combinations", "linear-systems", "row-reduction-solution-sets", "matrix-algebra", "inverses", "lu-elementary",
], "Quant Linear Algebra must expose all six currently published canonical lessons");
assert.ok(linearAlgebraReferences.every((reference) => reference.ownerDisciplineId === "linear-algebra"),
  "Quant Linear Algebra lesson references must resolve to the Linear Algebra owner");
const calculusStageReferences = groupQuantMathReferences(
  ["calculus", "real-analysis"],
  {
    calculus: calculusReferences.map((reference) => ({
      ...reference,
      route: "/calculus/#topic-" + reference.canonicalContentId,
    })),
    "real-analysis": [{
      ownerDisciplineId: "calculus",
      ownerTitle: "Calculus",
      canonicalContentId: "limits",
      label: "Functions and limits",
      route: "/calculus/#topic-limits",
      curriculumReadiness: "partial",
      purpose: "contextual",
      usageNote: "Use limits as a prerequisite; the full Real Analysis curriculum is not published.",
    }],
  },
);
assert.equal(calculusStageReferences.length, 1, "a stage must render one group per canonical owner");
assert.equal(calculusStageReferences[0].links.length, 8, "grouping must preserve every distinct Calculus lesson link");
assert.deepEqual(calculusStageReferences[0].links[0].purposes, ["canonical", "contextual"],
  "duplicate lesson links must preserve their different teaching roles");
assert.equal(calculusStageReferences[0].usageNotes.length, 2, "grouping must preserve distinct usage notes without duplicating identical ones");
assert.equal(groupQuantMathReferences(["linear-algebra"], {
  "linear-algebra": linearAlgebraReferences.map((reference) => ({
    ...reference,
    route: "/linear-algebra/?lesson=" + reference.canonicalContentId,
  })),
})[0].links.length, 6, "the stage grouping must retain all six published Linear Algebra lesson links");
for (const topic of QUANT_TRADING_TOPICS) {
  const registered = QUANT_TRADING_STUDIES_REGISTRATION.content.find((item) => item.id === topic.id);
  const expected = referencesForQuantTopic(topic.id);
  assert.deepEqual(registered.references ?? [], expected, topic.id + " must expose the same stable Mathematics references as its source map");
  for (const reference of expected) {
    assert.ok(reference.ownerDisciplineId && reference.canonicalContentId, topic.id + " reference needs a stable owner and content ID");
    assert.ok(["canonical", "contextual", "recommended"].includes(reference.purpose), topic.id + " reference needs an explicit purpose");
    assert.ok(reference.label && reference.usageNote, topic.id + " reference needs a learner-facing label and usage note");
    assert.ok(!reference.ownerDisciplineId.includes("::"), topic.id + " must use a single owner ID, not a composite key");
  }
}
assert.ok(QUANT_TRADING_STUDIES_REGISTRATION.content.every((item) => item.kind !== "topic" || Array.isArray(item.references)), "every Quant topic must publish a reference array, including an empty array");

assert.deepEqual(Object.keys(QUANT_TOPIC_RESOURCES).sort(),QUANT_TRADING_TOPICS.map((topic)=>topic.id).sort());
assert.ok(QUANT_TRADING_TOPICS.every((topic)=>topic.summary&&topic.objective&&topic.concepts.length>=4&&topic.focus&&topic.prerequisites));
for (const topic of QUANT_TRADING_TOPICS) {
  const resource=QUANT_TOPIC_RESOURCES[topic.id];
  assert.ok(["sufficient","partial"].includes(resource.status),topic.id+" must have a resource status");
  assert.ok(resource.items.length>=2,topic.id+" must have at least two direct resources");
  assert.ok(resource.items.every((item)=>item.title&&item.url.startsWith("https://")&&item.use),topic.id+" resource links need a title, HTTPS URL and explicit usage");
  assert.ok(resource.gap,topic.id+" must state the remaining gap");
}
// every topic's group exists and groups are contiguous in the topic order
const groupTitles=QUANT_TRADING_GROUPS.map((group)=>group.title);
assert.ok(QUANT_TRADING_TOPICS.every((topic)=>groupTitles.includes(topic.group)),"every topic needs a known group");
const seen=[];for(const topic of QUANT_TRADING_TOPICS){if(seen[seen.length-1]!==topic.group)seen.push(topic.group);}
assert.deepEqual(seen,groupTitles,"topics must be ordered contiguously by stage");
// Topic and group totals remain internal validation data, not learner-facing page copy.
assert.doesNotMatch(html, /<strong>\s*\d+\s+topics<\/strong>/i, "sidebar must not expose an implementation topic total");
assert.doesNotMatch(html, /<span>\s*\d+\s+stages<\/span>\s*<span>\s*\d+\s+topics<\/span>/i, "hero must not expose internal stage/topic totals");
// no duplicate resource URLs within a topic, and no search or catalogue pages as resources
for(const topic of QUANT_TRADING_TOPICS){const urls=QUANT_TOPIC_RESOURCES[topic.id].items.map((item)=>item.url);assert.equal(new Set(urls).size,urls.length,topic.id+" has a duplicate resource URL");}
for(const topic of QUANT_TRADING_TOPICS)for(const item of QUANT_TOPIC_RESOURCES[topic.id].items)assert.ok(!/search\/\?q=|learn\.mit\.edu\/?$/.test(item.url),topic.id+" must not link to a generic search page: "+item.url);
// every topic with a stated gap must carry an original lab, and labs must be complete
const ids=new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id));
for(const id of Object.keys(QUANT_TOPIC_LABS))assert.ok(ids.has(id),"lab refers to unknown topic "+id);
for(const topic of QUANT_TRADING_TOPICS){
  if(QUANT_TOPIC_RESOURCES[topic.id].status!=="sufficient")assert.ok((QUANT_TOPIC_LABS[topic.id]||[]).length>=1,topic.id+" has a gap but no lab");
  for(const lab of QUANT_TOPIC_LABS[topic.id]||[])assert.ok(lab.title&&lab.time&&lab.goal&&lab.tasks.length>=3&&lab.check,topic.id+" lab needs title, time, goal, 3+ tasks and a check");
}
// no internal tool or process wording may leak into learner-facing text
const leak=/rate limit|usage limit|quota|I could not|tool quota|subagent/i;
for(const topic of QUANT_TRADING_TOPICS){const r=QUANT_TOPIC_RESOURCES[topic.id];assert.ok(!leak.test(r.gap),topic.id+" gap contains process wording");for(const item of r.items)assert.ok(!leak.test(item.use),topic.id+" resource note contains process wording");}
for(const [id,solution] of Object.entries(QUANT_LAB_SOLUTIONS)){assert.ok(ids.has(id)&&(QUANT_TOPIC_LABS[id]||[]).length>=1,"solution refers to a topic without a lab: "+id);assert.ok(solution.code&&solution.output&&solution.notice,id+" solution needs code, output and a note");assert.ok(!leak.test(solution.notice),id+" solution note contains process wording");}
for(const [id,note] of Object.entries(QUANT_TOPIC_NOTES)){assert.ok(ids.has(id),"note refers to unknown topic "+id);assert.ok(note.title&&note.intro&&note.closes&&note.sections.length>=4,id+" note needs a title, intro, 4+ sections and a closes line");for(const section of note.sections)assert.ok(section.title&&((section.text||[]).length||(section.points||[]).length),id+" note section needs a title and content");const alltext=JSON.stringify(note);assert.ok(!leak.test(alltext),id+" note contains process wording");}
assert.ok(html.includes('id="topic-notes"')&&js.includes("renderNotes(id)"));
assert.ok(html.includes('id="topic-curriculum"')&&js.includes("renderCurriculum(id)"));
for(const [id,course] of Object.entries(QUANT_CURRICULUM)){
  assert.ok(QUANT_TRADING_TOPICS.some((topic)=>topic.id===id),"curriculum for unknown topic "+id);
  assert.ok(course.title&&course.intro&&course.level&&course.hours,id+" curriculum header");
  assert.ok(course.outcomes.length>=5,id+" outcomes");
  assert.ok(course.lessons.length>=6,id+" needs at least six lessons");
  course.lessons.forEach((lesson)=>{
    assert.ok(lesson.title&&lesson.time,id+" lesson header");
    assert.ok(lesson.teach.length>=3&&lesson.teach.every((p)=>p.length>120),lesson.title+" needs real teaching text");
    assert.ok(lesson.worked.length>=2,lesson.title+" worked examples");
    assert.ok(lesson.exercises.length>=5,lesson.title+" exercises");
    [...lesson.worked,...lesson.exercises].forEach((item)=>assert.ok(item.q&&item.a,lesson.title+" question needs an answer"));
  });
  assert.ok(course.project.tasks.length>=4&&course.project.check,id+" project");
  assert.ok(course.checkpoint.questions.length>=8&&course.checkpoint.questions.every((item)=>item.q&&item.a),id+" checkpoint");
  assert.ok(!/rate limit|usage limit|quota|I could not|subagent/i.test(JSON.stringify(course)),id+" process wording");
}
assert.ok(html.includes('id="topic-labs"')&&js.includes("renderLabs(id)"));
assert.ok(html.includes('id="topic-navigation"')&&html.includes('id="topic-detail"')&&html.includes('id="topic-resources"'));
assert.ok(js.includes('setAttribute("role","tab")')&&js.includes('aria-selected')&&js.includes("renderResources(id)"));

// Mathematics links: one source of truth (the Studies catalogue), no copied content.
{
  const sandbox={globalThis:{}}; vm.runInNewContext(readFileSync(new URL("../studies-catalog.js",import.meta.url),"utf8"),sandbox);
  const catalog=sandbox.globalThis.LIMITLESS_STUDIES_CATALOG||[]; const catalogIds=new Set(catalog.map((item)=>item.id));
  const topicIds=new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id));
  for(const [key,area] of Object.entries(MATH_AREAS)) assert.ok(area.role&&(area.catalog===null||catalogIds.has(area.catalog)),"math area "+key+" must name a real catalogue section or null");
  for(const [id,rows] of Object.entries(TOPIC_MATH_SUPPORT)){
    assert.ok(topicIds.has(id),"unknown quant topic in math links: "+id);
    assert.ok(rows.length>0&&new Set(rows.map((row)=>row[0])).size===rows.length,id+" needs unique math areas");
    for(const [area,why] of rows) assert.ok(MATH_AREAS[area]&&why.length>20,id+" has a bad math link: "+area);
  }
  assert.ok(html.includes('id="topic-math"')&&html.includes('id="stage-math"')&&html.includes("../studies-catalog.js")&&js.includes("renderMathTopic(id)")&&js.includes("renderMathStage(items)"));
}
console.log("Quant Trading workspace: 48 topics, five stages, registration and complete resource coverage passed.");
