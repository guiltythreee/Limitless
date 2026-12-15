import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { MATH_AREAS, TOPIC_MATH_SUPPORT } from "./math-links.mjs";
import { QUANT_CAREER_TRACK, QUANT_CAREER_DIAGNOSTIC } from "./career-track.mjs";
import { QUANT_CAREER_PROGRESS_KEY, readQuantCareerProgress, setQuantCareerStageReady } from "./career-progress.mjs";
import vm from "node:vm";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "./registration.ts";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("./quant-trading.js",import.meta.url),"utf8");
assert.equal(QUANT_TRADING_TOPICS.length,48);
assert.equal(new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id)).size,48);
assert.equal(QUANT_TRADING_GROUPS.length,5);
assert.equal(QUANT_TRADING_STUDIES_REGISTRATION.content.filter((item)=>item.kind==="topic").length,48);
assert.deepEqual(QUANT_TRADING_STUDIES_REGISTRATION.pathways[0].contentIds,QUANT_TRADING_TOPICS.map((topic)=>topic.id));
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
// Career track: one recommendation, prerequisite-ordered learning and an honest baseline diagnostic.
assert.equal(QUANT_CAREER_TRACK.id,"hft-quant-trader");
assert.match(QUANT_CAREER_TRACK.title,/HFT Quantitative Trader/);
assert.deepEqual(QUANT_CAREER_TRACK.stages.map((stage)=>stage.id),["probability","coding","markets","statistics","project","interviews"]);
assert.ok(QUANT_CAREER_TRACK.workload&&QUANT_CAREER_TRACK.weeklyRoutine.length>=4);
const dailyBlocks=QUANT_CAREER_TRACK.weeklyRoutine.slice(0,4);
const maxDailyQuantMinutes=dailyBlocks.reduce((sum,item)=>sum+Number(item.time.match(/–(\d+) min$/)?.[1]||0),0);
assert.ok(maxDailyQuantMinutes<=90,"the routine must fit the 1–1.5 hour semester Quant allocation");
const projectBlock=QUANT_CAREER_TRACK.weeklyRoutine.find(item=>item.label==="Research project");
assert.match(projectBlock.detail,/replace.*blocks/i,"project sessions must replace routine study blocks, not add hours");
assert.match(QUANT_CAREER_TRACK.workload,/5–6 hours\/day total/);
assert.match(QUANT_CAREER_TRACK.workload,/3–4 hours\/day total/);
assert.ok(QUANT_CAREER_TRACK.studySchedule.holiday.degree&&QUANT_CAREER_TRACK.studySchedule.holiday.quant);
assert.ok(QUANT_CAREER_TRACK.studySchedule.semester.degree&&QUANT_CAREER_TRACK.studySchedule.semester.quant);
assert.ok(QUANT_CAREER_TRACK.advancedMathExtension.topics.every((id)=>ids.has(id)));
assert.ok(QUANT_CAREER_TRACK.careerEvidence.length>=2);

assert.ok(QUANT_CAREER_TRACK.stages.every((stage)=>stage.duration&&stage.why&&stage.tasks.length>=4&&stage.gate&&stage.topicAction&&stage.actionLabel));
for(const stage of QUANT_CAREER_TRACK.stages){
  assert.ok(ids.has(stage.topicAction),stage.id+" has an invalid primary topic action");
  assert.ok(stage.topics.length>=2&&stage.topics.every((id)=>ids.has(id)),stage.id+" references a missing Quant topic");
  for(const resource of stage.study||[]) assert.ok(resource.label&&(/^(\.\.\/|https:\/\/)/).test(resource.href),stage.id+" has a malformed supporting route");
}
assert.equal(QUANT_CAREER_DIAGNOSTIC.length,12);
assert.deepEqual([...new Set(QUANT_CAREER_DIAGNOSTIC.map((item)=>item.domain))].sort(),["coding","markets","probability","statistics"]);
for(const item of QUANT_CAREER_DIAGNOSTIC){
  assert.ok(item.id&&item.question&&item.explanation,item.id+" needs a question and explanation");
  assert.equal(item.options.length,4,item.id+" needs four choices");
  assert.ok(Number.isInteger(item.answer)&&item.answer>=0&&item.answer<item.options.length,item.id+" has an invalid answer index");
}
for(const domain of ["probability","coding","statistics","markets"]) assert.equal(QUANT_CAREER_DIAGNOSTIC.filter((item)=>item.domain===domain).length,3,domain+" needs three diagnostic questions");
for(const id of ["python","market-microstructure","statistics","quant-interview-prep"]){
  assert.ok(QUANT_CURRICULUM[id],id+" must have a substantive native course");
}
assert.equal(QUANT_CAREER_TRACK.stages.find((stage)=>stage.id==="coding").topicAction,"python");
assert.equal(QUANT_CAREER_TRACK.stages.find((stage)=>stage.id==="markets").topicAction,"market-microstructure");
assert.equal(QUANT_CAREER_TRACK.stages.find((stage)=>stage.id==="statistics").topicAction,"statistics");
assert.equal(QUANT_CAREER_TRACK.stages.find((stage)=>stage.id==="interviews").topicAction,"quant-interview-prep");
assert.doesNotMatch(html,/Curriculum gaps Limitless still needs to teach/i,"learner-facing career route must not expose internal content-production gaps");
assert.doesNotMatch(js,/career-course-gaps|gapsToAuthor/,"career UI must not render internal course-gap inventory");
assert.ok(html.includes('id="career-focus"')&&html.includes('id="career-diagnostic"')&&html.includes('id="career-stage-list"'));
assert.ok(/<aside[^>]*hidden/.test(html),"the 48-topic sidebar must be hidden in the first-use career view");
assert.ok(/id="quant-overview"[^>]*hidden/.test(html),"the topic explorer must not compete with the recommended career action");
assert.ok(js.includes("renderCareerTrack()")&&js.includes("renderCareerDiagnostic()")&&js.includes("scoreCareerDiagnostic()"));
assert.ok(js.includes("openCareerTopic")&&js.includes("returnToCareerTrack"));
const diagnosticStart=js.indexOf("function scoreCareerDiagnostic()");
const diagnosticEnd=js.indexOf("\n}",diagnosticStart);
assert.ok(diagnosticStart>=0&&diagnosticEnd>diagnosticStart,"diagnostic scorer must exist");
assert.doesNotMatch(js.slice(diagnosticStart,diagnosticEnd),/localStorage|sessionStorage/,"diagnostic answers/results remain session-only");
assert.ok(js.includes("readQuantCareerProgress")&&js.includes("setQuantCareerStageReady"),"only explicit stage readiness uses the dedicated progress adapter");
assert.ok(js.includes("limitless.quant.career-track.v1"),"the page listens for the one canonical career progress key");
assert.ok(js.includes("Review your answers and explanations")&&js.includes("question.explanation"),"the diagnostic must teach from answer review");
assert.equal(QUANT_CAREER_PROGRESS_KEY,"limitless.quant.career-track.v1");
assert.ok(html.includes('id="career-progress-summary"')&&html.includes('../supabase/cloud-sync.js'));
assert.ok(html.includes('class="quant-primary" href="../probability/studies/"'));
assert.ok(html.includes('id="career-start-diagnostic" class="quant-secondary"'));
assert.ok(js.includes('if(stage.id!=="probability")'),"the first stage must not duplicate the hero's primary action");
assert.ok(js.includes('supportingContent(mount,"Supplementary study notes")'));
assert.ok(js.includes('supportingContent(mount,"Additional labs and problem sets")'));
assert.ok(js.includes('supportingContent(mount,"External resources and how to use them")'));
assert.ok(html.includes('../metallurgy/study-path/'),"the career track must preserve the parallel Metallurgy study path");
assert.ok(js.includes('quant-career-stage-more'),"stage requirements and supporting subjects must be progressively disclosed");
assert.ok(js.includes('Requirements, practice and readiness gate'),"the expanded stage must group supporting detail behind one disclosure");
assert.ok(js.includes('Optional baseline check'),"the baseline diagnostic remains optional, not a competing primary action");
assert.ok(js.includes('limitless:cloud-sync-hydrated')&&js.includes('data-career-stage-ready'));
{
  const values = new Map();
  const storage = {
    getItem(key) { return values.has(key) ? values.get(key) : null; },
    setItem(key,value) { values.set(key,String(value)); },
  };
  const empty = readQuantCareerProgress(storage);
  assert.deepEqual(empty,{status:"available",value:{version:1,readyStages:[],updatedAt:null}});
  const saved = setQuantCareerStageReady(storage,"probability",true,1800000000000);
  assert.equal(saved.status,"saved");
  assert.deepEqual(saved.value.readyStages,["probability"]);
  assert.deepEqual(readQuantCareerProgress(storage).value,saved.value);
  const reopened = setQuantCareerStageReady(storage,"probability",false,1800000001000);
  assert.equal(reopened.status,"saved");
  assert.deepEqual(reopened.value.readyStages,[]);
  const beforeInvalid = storage.getItem(QUANT_CAREER_PROGRESS_KEY);
  assert.equal(setQuantCareerStageReady(storage,"missing-stage",true,1800000002000).status,"invalid-input");
  assert.equal(storage.getItem(QUANT_CAREER_PROGRESS_KEY),beforeInvalid);
  storage.setItem(QUANT_CAREER_PROGRESS_KEY,'{"version":99,"readyStages":["probability"],"updatedAt":1800000000000}');
  const future = readQuantCareerProgress(storage);
  assert.equal(future.status,"invalid");
  assert.equal(setQuantCareerStageReady(storage,"coding",true,1800000003000).status,"invalid");
  assert.equal(storage.getItem(QUANT_CAREER_PROGRESS_KEY),'{"version":99,"readyStages":["probability"],"updatedAt":1800000000000}',
    "unknown progress versions must never be overwritten");
  const failingStorage = { getItem(){return null;}, setItem(){throw new Error("quota");} };
  assert.equal(setQuantCareerStageReady(failingStorage,"probability",true,1800000004000).status,"storage-error");
}


console.log("Quant Trading workspace: 48 topics, five stages, registration and complete resource coverage passed.");
