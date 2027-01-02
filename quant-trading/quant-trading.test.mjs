import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { simulateAutonomousDealer } from "./autonomous-dealer-simulator.mjs";
import { MATH_AREAS, TOPIC_MATH_SUPPORT, referencesForQuantTopic, groupQuantMathReferences } from "./math-links.mjs";
import { QUANT_CAREER_TRACK, QUANT_CAREER_DIAGNOSTIC } from "./career-track.mjs";
import { QUANT_CAREER_PROGRESS_KEY, readQuantCareerProgress, setQuantCareerStageReady } from "./career-progress.mjs";
import vm from "node:vm";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "./registration.ts";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("./quant-trading.js",import.meta.url),"utf8");
assert.equal(QUANT_TRADING_TOPICS.length,49);
assert.equal(new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id)).size,49);
assert.equal(QUANT_TRADING_GROUPS.length,5);
assert.equal(QUANT_TRADING_STUDIES_REGISTRATION.content.filter((item)=>item.kind==="topic").length,49);
const registeredQuantLessons = QUANT_TRADING_STUDIES_REGISTRATION.content.filter((item) => item.kind === "lesson");
const quantLessonModuleIds = new Set([
  "python", "market-microstructure", "market-making", "options-derivatives",
  "position-sizing-kelly", "quant-interview-prep", "numerical-methods", "monte-carlo-methods", "portfolio-optimization", "econometrics", "execution-transaction-costs", "factor-models-alpha",
]);
const expectedQuantLessons = QUANT_TRADING_TOPICS.reduce((sum, topic) =>
  sum + (quantLessonModuleIds.has(topic.id) ? (QUANT_CURRICULUM[topic.id]?.lessons?.length ?? 0) : 0), 0);
assert.equal(registeredQuantLessons.length, expectedQuantLessons,
  "every existing Quant Trading module lesson must be exposed under its source topic");
for (const topic of QUANT_TRADING_TOPICS) {
  const children = registeredQuantLessons.filter((item) => item.parentId === topic.id);
  assert.equal(children.length, quantLessonModuleIds.has(topic.id) ? (QUANT_CURRICULUM[topic.id]?.lessons?.length ?? 0) : 0,
    topic.id + " lesson nodes must follow the existing curriculum module");
}
assert.deepEqual(QUANT_TRADING_STUDIES_REGISTRATION.pathways[0].contentIds,QUANT_TRADING_TOPICS.map((topic)=>topic.id));

const optionSurfaceLesson = QUANT_CURRICULUM["options-derivatives"].lessons.find((lesson) => lesson.title.includes("Volatility surfaces"));
assert.ok(optionSurfaceLesson, "Options course must include the Quant-specific volatility-surface lesson");
assert.equal(optionSurfaceLesson.exercises.length, 12, "volatility-surface lesson must meet the Quant problem minimum");
assert.equal(optionSurfaceLesson.worked.length, 3, "volatility-surface lesson must include three worked examples");
assert.ok(optionSurfaceLesson.worked.every((problem) => problem.id && problem.level && problem.hints?.length === 3 && problem.commonWrong), "worked examples must carry stable IDs, levels, hints and misconception checks");
assert.equal(new Set(optionSurfaceLesson.exercises.map((problem) => problem.id)).size, 12, "volatility-surface problem IDs must be unique");
assert.ok(optionSurfaceLesson.exercises.every((problem) => problem.id && problem.q && problem.a && problem.hints?.length === 3 && problem.commonWrong),
  "every volatility-surface problem needs an ID, answer, three hints and a misconception check");
assert.deepEqual(
  ["warm-up", "interview", "hard"].map((level) => optionSurfaceLesson.exercises.filter((problem) => problem.level === level).length),
  [3, 6, 3],
  "surface problem bank must retain the declared warm-up/interview/hard progression"
);
assert.ok(optionSurfaceLesson.surfaceFigure && optionSurfaceLesson.surfaceFigure.includes("forward log-moneyness"), "surface lesson must include an accessible geometry example");
assert.match(optionSurfaceLesson.teach.join(" "), /weighted least-squares objective/, "surface lesson must define a quote-aware calibration objective");
assert.match(optionSurfaceLesson.teach.join(" "), /weakly identified/, "surface lesson must explain parameter-identifiability limits");
assert.match(optionSurfaceLesson.teach.join(" "), /monotone-in-maturity/, "surface lesson must teach calendar-safe maturity interpolation");
assert.match(optionSurfaceLesson.teach.join(" "), /Lee’s moment bound/, "surface lesson must state a controlled wing-extrapolation condition");
assert.ok(js.includes("Illustrative volatility-surface slice"), "curriculum renderer must display the authored surface geometry");

const optionsMarketMakingLesson = QUANT_CURRICULUM["market-making"].lessons.find((lesson) => lesson.title.includes("Options market making"));
assert.ok(optionsMarketMakingLesson, "Market Making course must include an options-specific market-making lesson");
assert.equal(optionsMarketMakingLesson.exercises.length, 12, "options market-making lesson must include 12 exercises");
assert.equal(optionsMarketMakingLesson.worked.length, 3, "options market-making lesson must include three worked examples");
assert.equal(new Set(optionsMarketMakingLesson.exercises.map((problem) => problem.id)).size, 12, "options market-making exercise IDs must be unique");
assert.ok(optionsMarketMakingLesson.exercises.every((problem) => problem.id && problem.q && problem.a && problem.hints?.length === 3 && problem.commonWrong),
  "each options market-making exercise needs an ID, answer, three hints and a misconception check");
assert.ok(optionsMarketMakingLesson.worked.every((problem) => problem.id && problem.hints?.length === 3 && problem.commonWrong),
  "each options market-making worked example needs hints and misconception feedback");
assert.deepEqual(
  ["warm-up", "interview", "hard"].map((level) => optionsMarketMakingLesson.exercises.filter((problem) => problem.level === level).length),
  [3, 6, 3],
  "options market-making exercises must preserve the warm-up/interview/hard progression"
);

assert.ok(QUANT_CURRICULUM["market-making"].project.tasks.some((task) => task.includes("three expiries")));
assert.ok(QUANT_CURRICULUM["market-making"].project.tasks.some((task) => task.includes("stale surface timestamp")));
assert.equal(QUANT_CURRICULUM["market-making"].checkpoint.questions.length, 12,
  "market-making checkpoint must assess the added options-risk material");

assert.ok(optionsMarketMakingLesson.openingProblem?.solution && optionsMarketMakingLesson.workflow?.length >= 5 && optionsMarketMakingLesson.failureCase?.text,
  "options market-making lesson must include an opening problem, desk workflow and failure case");

assert.ok(optionSurfaceLesson.openingProblem?.solution && optionSurfaceLesson.workflow?.length >= 5 && optionSurfaceLesson.failureCase?.text,
  "surface lesson must expose its opening problem, workflow and failure case");

assert.equal(QUANT_CURRICULUM["options-derivatives"].checkpoint.questions.length, 12,
  "the Options checkpoint must assess the added volatility-surface lesson");
assert.ok(QUANT_CURRICULUM["options-derivatives"].checkpoint.questions.some((question) => /butterfly-density/.test(question.a)),
  "the Options checkpoint must assess the static-arbitrage density condition");
assert.ok(QUANT_CURRICULUM["options-derivatives"].checkpoint.questions.some((question) => /total variance/.test(question.a)),
  "the Options checkpoint must assess calendar consistency and total-variance interpolation");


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
const leak=/rate limit|usage limit|\bquota\b|I could not|tool quota|subagent/i;
for(const topic of QUANT_TRADING_TOPICS){const r=QUANT_TOPIC_RESOURCES[topic.id];assert.ok(!leak.test(r.gap),topic.id+" gap contains process wording");for(const item of r.items)assert.ok(!leak.test(item.use),topic.id+" resource note contains process wording");}
for(const [id,solution] of Object.entries(QUANT_LAB_SOLUTIONS)){const hasTopicLab=(QUANT_TOPIC_LABS[id]||[]).length>=1;const hasNamedLab=Object.values(QUANT_TOPIC_LABS).flat().some((lab)=>lab.solutionKey===id);assert.ok((ids.has(id)&&hasTopicLab)||hasNamedLab,"solution refers to neither a topic lab nor an explicitly linked lab: "+id);assert.ok(solution.code&&solution.output&&solution.notice,id+" solution needs code, output and a note");assert.ok(!leak.test(solution.notice),id+" solution note contains process wording");}
for(const [topicId,labs] of Object.entries(QUANT_TOPIC_LABS)){for(const lab of labs){if(lab.solutionKey)assert.ok(QUANT_LAB_SOLUTIONS[lab.solutionKey],"lab references a missing worked solution: "+topicId+"/"+lab.solutionKey);}}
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
assert.doesNotMatch(html, /class="quant-back" href="\.\.\/">← All studies<\/a>/, "the global Study navigation replaces the duplicate sidebar return-to-studies link");
const quantCss = readFileSync(new URL("./quant-trading.css", import.meta.url), "utf8");
assert.ok(html.includes("<!-- academic-breadcrumb:start -->") && html.includes("<!-- academic-breadcrumb:end -->"), "Quant preserves the generated academic breadcrumb contract");
assert.match(quantCss, /\.quant-breadcrumb > a:first-child,\s*\.quant-breadcrumb > a:first-child \+ span\s*\{\s*display:\s*none/s, "the redundant breadcrumb home item is hidden without modifying generated markup");
assert.equal((html.match(/href="\.\.\/#interdisciplinary-paths"/g) ?? []).length, 1, "the breadcrumb keeps the distinct Interdisciplinary Exploration route once");
assert.equal(QUANT_CAREER_PROGRESS_KEY,"limitless.quant.career-track.v1");
assert.ok(js.includes('supportingContent(mount,"Supplementary study notes")'));
assert.ok(js.includes("Progressive hints") && js.includes("Common wrong turn"), "curriculum renderer must expose hints and misconception feedback when authored");

const optionsFillLab = QUANT_TOPIC_LABS["market-making"].find((lab) => lab.solutionKey === "market-making-fills");
assert.ok(optionsFillLab, "Market Making must expose the fills, skew and adverse-selection lab");
assert.ok(QUANT_LAB_SOLUTIONS[optionsFillLab.solutionKey]?.code.includes("S, level, skew, T, dt"),
  "the deterministic simulation must initialise its underlying and volatility factors");
assert.ok(QUANT_LAB_SOLUTIONS[optionsFillLab.solutionKey]?.code.includes("signed_markout"),
  "the fill lab must attribute signed post-fill markout");
assert.ok(QUANT_LAB_SOLUTIONS[optionsFillLab.solutionKey]?.code.includes("skew_vega"),
  "the fill lab must report skew exposure separately from parallel vega");
assert.ok(QUANT_LAB_SOLUTIONS[optionsFillLab.solutionKey]?.code.includes("reconciliation error"),
  "the fill lab must reconcile its P&L decomposition");
const optionsMarketMakingLab = QUANT_TOPIC_LABS["market-making"].find((lab) => lab.solutionKey === "market-making-options");
assert.ok(optionsMarketMakingLab, "Market Making must expose the options quote and expiry-risk lab");
assert.ok(QUANT_LAB_SOLUTIONS[optionsMarketMakingLab.solutionKey]?.code.includes("call_value_greeks"),
  "the options market-making lab must have a runnable worked solution");
assert.ok(QUANT_LAB_SOLUTIONS[optionsMarketMakingLab.solutionKey].code.includes("vega_by_expiry"),
  "the lab solution must preserve expiry-bucket risk rather than only net vega");
assert.ok(js.includes('QUANT_LAB_SOLUTIONS[lab.solutionKey || (index===0?topicId:"")]'),
  "the renderer must support an explicit solution key for additional labs");

assert.ok(js.includes('supportingContent(mount,"Additional labs and problem sets")'));
assert.ok(js.includes('supportingContent(mount,"External resources and how to use them")'));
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

// Finance-specific numerical computation and Monte Carlo are full authored courses,
// while their general mathematical foundations remain linked to canonical Mathematics.
for (const id of ["numerical-methods", "monte-carlo-methods"]) {
  const course = QUANT_CURRICULUM[id];
  assert.ok(course, id + " must be registered as a full course");
  assert.equal(course.lessons.length, 6, id + " must contain six authored lessons");
  assert.ok(course.lessons.every((lesson) => lesson.worked.length >= 2 && lesson.exercises.length >= 6), id + " lessons need worked examples and substantial practice");
  assert.ok(course.project.tasks.length >= 5 && course.checkpoint.questions.length >= 8, id + " needs an integrated project and checkpoint");
  assert.equal(registeredQuantLessons.filter((item) => item.parentId === id).length, 6, id + " lessons must be registered in Studies");
}
assert.match(QUANT_CURRICULUM["monte-carlo-methods"].lessons[3].teach.join(" "), /likelihood ratio/);
assert.match(QUANT_CURRICULUM["monte-carlo-methods"].lessons[4].teach.join(" "), /low-discrepancy/);
assert.match(QUANT_CURRICULUM["numerical-methods"].lessons[3].teach.join(" "), /stability/);

const monteCarloLabText = QUANT_TOPIC_LABS["monte-carlo-methods"][0].tasks.join(" ");
assert.match(monteCarloLabText, /Z = 2\.2 \+ ε/);
assert.match(monteCarloLabText, /φ\(Z\)\/φ\(Z−2\.2\).*2\.2²/);
assert.match(QUANT_TOPIC_LABS["monte-carlo-methods"][0].check, /0\.02864/);
assert.match(QUANT_TOPIC_LABS["monte-carlo-methods"][0].check, /not against the at-the-money price/);
assert.match(QUANT_LAB_SOLUTIONS["monte-carlo-methods"].code, /weights = np\.exp\(-m \* z_shift \+ m\*\*2 \/ 2\)/,
  "Monte Carlo lab solution must include the importance-sampling likelihood ratio");
assert.match(QUANT_LAB_SOLUTIONS["monte-carlo-methods"].code, /deep OTM importance/,
  "Monte Carlo lab solution must report the deep out-of-the-money importance-sampling comparison");

assert.match(QUANT_LAB_SOLUTIONS["monte-carlo-methods"].code, /weight_ess = weights\.sum\(\)\*\*2 \/ np\.sum\(weights\*\*2\)/,
  "importance-sampling lab must report likelihood-weight effective sample size");
assert.match(QUANT_LAB_SOLUTIONS["monte-carlo-methods"].code, /weights\.max\(\)/,
  "importance-sampling lab must report maximum likelihood weight");

const portfolioCourse = QUANT_CURRICULUM["portfolio-optimization"];
assert.ok(portfolioCourse, "Portfolio Optimisation and Portfolio Risk must be registered");
assert.equal(portfolioCourse.lessons.length, 6);
assert.ok(portfolioCourse.lessons.every((lesson) => lesson.worked.length === 3 && lesson.exercises.length === 6));
const portfolioProblems = portfolioCourse.lessons.flatMap((lesson) => lesson.exercises);
assert.equal(new Set(portfolioProblems.map((problem) => problem.id)).size, portfolioProblems.length,
  "portfolio problem IDs must be unique");
assert.ok(portfolioProblems.every((problem) => problem.hints.length === 3 && problem.commonWrong),
  "portfolio exercises need progressive hints and misconception feedback");
assert.ok(portfolioProblems.filter((problem) => problem.level === "interview").length >= 6);
assert.ok(portfolioProblems.filter((problem) => problem.level === "hard").length >= 3);
assert.equal(registeredQuantLessons.filter((item) => item.parentId === "portfolio-optimization").length, 6);

const econometricsCourse = QUANT_CURRICULUM["econometrics"];
assert.ok(econometricsCourse, "Financial Econometrics course must be registered");
assert.equal(econometricsCourse.lessons.length, 6);
assert.ok(econometricsCourse.lessons.every((lesson) => lesson.worked.length === 3 && lesson.exercises.length === 6));
const econometricsProblems = econometricsCourse.lessons.flatMap((lesson) => lesson.exercises);
assert.equal(new Set(econometricsProblems.map((problem) => problem.id)).size, econometricsProblems.length);
assert.ok(econometricsProblems.every((problem) => problem.hints.length === 3 && problem.commonWrong));
assert.ok(econometricsProblems.filter((problem) => problem.level === "interview").length >= 6);
assert.ok(econometricsProblems.filter((problem) => problem.level === "hard").length >= 3);
assert.equal(registeredQuantLessons.filter((item) => item.parentId === "econometrics").length, 6);
assert.match(econometricsCourse.lessons[2].teach.join(" "), /residual-based critical values/);
assert.match(econometricsCourse.lessons[3].teach.join(" "), /α\+β<1/);

const executionCourse = QUANT_CURRICULUM["execution-transaction-costs"];
assert.ok(executionCourse, "Execution Algorithms and TCA must be registered");
assert.equal(executionCourse.lessons.length, 6);
assert.ok(executionCourse.lessons.every((lesson) => lesson.worked.length === 3 && lesson.exercises.length === 6));
const executionProblems = executionCourse.lessons.flatMap((lesson) => lesson.exercises);
assert.equal(new Set(executionProblems.map((problem) => problem.id)).size, executionProblems.length);
assert.ok(executionProblems.every((problem) => problem.hints.length === 3 && problem.commonWrong));
assert.ok(executionProblems.filter((problem) => problem.level === "interview").length >= 6);
assert.ok(executionProblems.filter((problem) => problem.level === "hard").length >= 6);
assert.equal(registeredQuantLessons.filter((item) => item.parentId === "execution-transaction-costs").length, 6);
assert.match(executionCourse.lessons[0].teach.join(" "), /opportunity cost/);
assert.match(executionCourse.lessons[3].teach.join(" "), /inventory remains exposed/);
assert.match(executionCourse.lessons[5].teach.join(" "), /chronologically/);
assert.equal(executionCourse.project.tasks.length, 6);
assert.equal(executionCourse.checkpoint.questions.length, 10);


const factorCourse = QUANT_CURRICULUM["factor-models-alpha"];
assert.ok(factorCourse, "Factor Models and Systematic Research must be registered");
assert.equal(factorCourse.lessons.length, 6);
assert.ok(factorCourse.lessons.every((lesson) => lesson.teach.length >= 10), "Each advanced factor lesson must contain substantial subject-matter teaching, not only a short overview");
assert.ok(factorCourse.lessons.every((lesson) => lesson.worked.length === 3 && lesson.exercises.length >= 8));
assert.deepEqual(factorCourse.lessons.map((lesson) => lesson.exercises.length), [8, 8, 8, 8, 8, 9]);
const factorProblems = factorCourse.lessons.flatMap((lesson) => lesson.exercises);
assert.equal(new Set(factorProblems.map((problem) => problem.id)).size, 49);
assert.ok(factorProblems.every((problem) => problem.id && problem.q && problem.a && problem.hints?.length === 3 && problem.commonWrong));
assert.equal(factorCourse.project.tasks.length, 6);
assert.match(factorCourse.project.check, /point-in-time data table/i);
assert.match(factorCourse.project.check, /dependence/i);
assert.match(factorCourse.project.check, /frozen chronological holdout/i);
assert.equal(factorCourse.checkpoint.questions.length, 10);
assert.equal(registeredQuantLessons.filter((item) => item.parentId === "factor-models-alpha").length, 6);
assert.match(factorCourse.lessons[1].teach.join(" "), /publication time/);
assert.match(factorCourse.lessons[3].teach.join(" "), /Fama–MacBeth/);
assert.match(factorCourse.lessons[4].teach.join(" "), /multiple testing/i);

// The textbook reader: every listed file exists and renders, and page markup from the source cannot run.
{
  const { existsSync, readFileSync } = await import("node:fs");
  const { createRequire } = await import("node:module");
  const { DOCUMENTS, renderDocument, resolveLink } = await import("./reader-render.mjs");
  const { CHAPTERS, PARTS } = await import("./library-manifest.mjs");
  const { Marked } = await import("./vendor/marked/marked.esm.js");
  const katex = createRequire(import.meta.url)("./vendor/katex/katex.min.js");
  for (const path of Object.keys(DOCUMENTS)) {
    const file = new URL(`./library/zcoderz/${path}`, import.meta.url);
    assert.ok(existsSync(file), `library file missing: ${path}`);
    assert.deepEqual(renderDocument(readFileSync(file, "utf8"), path, { marked: new Marked(), katex }).errors, [], `formula errors in ${path}`);
  }
  assert.equal(new Set(CHAPTERS.map((chapter) => chapter.number)).size, 43);
  assert.ok(CHAPTERS.every((chapter) => PARTS.filter(([, , first, last]) => chapter.number >= first && chapter.number <= last).length === 1), "every chapter belongs to one part");
  const hostile = renderDocument('<img src=x onerror=alert(1)> [x](javascript:alert(1)) <a id="ok">', "docs/HOW_TO_STUDY.md", { marked: new Marked(), katex }).html;
  assert.ok(!hostile.includes("<img") && !hostile.includes("javascript:") && hostile.includes('<a id="ok">'));
  assert.equal(resolveLink("../solutions/ch14_solutions_a.md#x", "chapters/ch14_change_of_measure_girsanov.md"), "reader.html?doc=solutions/ch14_solutions_a.md#x");
  assert.match(resolveLink("../quantkit/python/README.md", "chapters/GLOSSARY.md"), /^https:\/\/github\.com\/zcoderz\//);
}

{
  const lesson = QUANT_CURRICULUM["options-derivatives"].lessons.find((item) => item.title.includes("Changing measure"));
  assert.ok(lesson, "Options course must include the change-of-measure lesson");
  assert.deepEqual(
    ["warm-up", "interview", "hard"].map((level) => lesson.exercises.filter((problem) => problem.level === level).length),
    [3, 6, 3],
  );
  assert.equal(new Set([...lesson.worked, ...lesson.exercises].map((problem) => problem.id)).size, 15);
  assert.ok([...lesson.worked, ...lesson.exercises].every((problem) => problem.a && problem.hints.length === 3 && problem.commonWrong));
}

{
  const lesson = QUANT_CURRICULUM["options-derivatives"].lessons.find((item) => item.title.includes("Feynman"));
  assert.ok(lesson, "Options course must include the fundamental-theorems and Feynman-Kac lesson");
  assert.deepEqual(
    ["warm-up", "interview", "hard"].map((level) => lesson.exercises.filter((problem) => problem.level === level).length),
    [3, 6, 3],
  );
  assert.equal(new Set([...lesson.worked, ...lesson.exercises].map((problem) => problem.id)).size, 15);
  assert.ok([...lesson.worked, ...lesson.exercises].every((problem) => problem.a && problem.hints.length === 3 && problem.commonWrong));
}

// Textbook links: every lesson link names a real lesson and chapter, and no contents link is left dead.
{
  const { readFileSync } = await import("node:fs");
  const { createRequire } = await import("node:module");
  const { LESSON_CHAPTERS } = await import("./lesson-chapters.mjs");
  const { CHAPTERS } = await import("./library-manifest.mjs");
  const { DOCUMENTS, renderDocument, resolveLink } = await import("./reader-render.mjs");
  const { Marked } = await import("./vendor/marked/marked.esm.js");
  const katex = createRequire(import.meta.url)("./vendor/katex/katex.min.js");
  for (const [courseId, lessons] of Object.entries(LESSON_CHAPTERS)) {
    for (const [index, numbers] of Object.entries(lessons)) {
      assert.ok(QUANT_CURRICULUM[courseId]?.lessons[index], `no lesson ${index} in ${courseId}`);
      assert.ok(numbers.every((number) => CHAPTERS.some((chapter) => chapter.number === number)));
    }
  }
  for (const path of Object.keys(DOCUMENTS)) {
    const { html } = renderDocument(readFileSync(new URL(`./library/zcoderz/${path}`, import.meta.url), "utf8"), path, { marked: new Marked(), katex });
    const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]));
    const dead = [...html.matchAll(/<a href="#([^"]+)">/g)].map((match) => decodeURIComponent(match[1])).filter((id) => !ids.has(id));
    assert.deepEqual(dead, [], `dead contents links in ${path}`);
  }
  assert.equal(resolveLink("CHAPTER_OUTLINE.md", "chapters/ch01_calculus_review_functions.md"), "reader.html");
}

// Textbook ticks and search.
{
  const { readFileSync } = await import("node:fs");
  const { createRequire } = await import("node:module");
  const { readDone, setDone, DONE_KEY } = await import("./textbook-progress.mjs");
  const { sectionsOf, searchSections } = await import("./textbook-search.mjs");
  const { CHAPTERS } = await import("./library-manifest.mjs");
  const { renderDocument } = await import("./reader-render.mjs");
  const { Marked } = await import("./vendor/marked/marked.esm.js");
  const katex = createRequire(import.meta.url)("./vendor/katex/katex.min.js");

  const values = new Map();
  const memory = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  assert.equal(setDone(memory, "a", true), true);
  setDone(memory, "b", true);
  setDone(memory, "a", false);
  assert.deepEqual([...readDone(memory)], ["b"]);
  values.set(DONE_KEY, "not json");
  assert.equal(readDone(memory).size, 0);
  assert.equal(setDone({ getItem: () => null, setItem: () => { throw new Error("full"); } }, "a", true), false);

  const documents = CHAPTERS.map((chapter) => {
    const source = readFileSync(new URL(`./library/zcoderz/${chapter.path}`, import.meta.url), "utf8");
    const sections = sectionsOf(source);
    const { html } = renderDocument(source, chapter.path, { marked: new Marked(), katex });
    const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1].replace(/&amp;/g, "&")));
    assert.deepEqual(sections.filter((section) => section.id && !ids.has(section.id)).map((section) => section.id), [], `search would link to missing headings in ${chapter.path}`);
    return { path: chapter.path, title: chapter.title, sections };
  });
  assert.ok(searchSections(documents, "girsanov").some((hit) => hit.path.includes("ch14")));
  assert.equal(searchSections(documents, "zzzqqq").length, 0);
}

// The home page is the Jane Street progress bar, the textbook, search and the library.
{
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("./index.html", import.meta.url), "utf8");
  for (const id of ["prep-progress", "library-search", "stage-cards"]) assert.ok(page.includes(`id="${id}"`), id);
  assert.ok(page.includes('href="jane-street.html"') && page.includes('href="reader.html"'));
  assert.ok(!page.includes('id="career-focus"'), "the old career-track page is gone");
}

const dealerQualityProfile = QUANT_TRADING_STUDIES_REGISTRATION.curriculumQualityProfiles
  .find((profile) => profile.profileId === "quant-trading.autonomous-dealer");
assert.ok(dealerQualityProfile, "the Autonomous Dealer applied module needs its own quality evidence profile");
assert.equal(dealerQualityProfile.unitId, "autonomous-dealer");
assert.equal(dealerQualityProfile.review.profileStatus, "draft",
  "the course must remain draft until reference and independent sample reviews are complete");
assert.equal(dealerQualityProfile.topicEvidence[0].concepts.length, 7);
assert.equal(dealerQualityProfile.topicEvidence[0].concepts.reduce((sum, concept) => sum + concept.workedExamples.length, 0), 21);
assert.ok(dealerQualityProfile.topicEvidence[0].concepts.every((concept) =>
  concept.workedExamples.every((example) => example.reasoningSteps.length >= 2 && example.methodSelection && example.resultCheck)
), "the quality profile must carry the authored worked-example reasoning, not generic placeholders");
assert.equal(dealerQualityProfile.topicEvidence[0].concepts.reduce((sum, concept) => sum + concept.practiceFamilies.length, 0), 7);
assert.equal(dealerQualityProfile.references.length, 6);
assert.equal(dealerQualityProfile.references.filter((reference) => reference.verificationStatus === "verified").length, 1);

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
const dealerMathReferences = referencesForQuantTopic("autonomous-dealer");
assert.deepEqual(
  [...new Set(dealerMathReferences.map((reference) => reference.ownerDisciplineId))].sort(),
  ["calculus", "game-theory", "linear-algebra", "probability", "statistics"],
  "the dealer course must link its canonical probability, statistics, linear algebra, game theory and optimisation owners"
);
assert.ok(dealerMathReferences.some((reference) => reference.ownerDisciplineId === "statistics" && reference.canonicalContentId === "statistics-chapter-04"));
assert.ok(dealerMathReferences.some((reference) => reference.ownerDisciplineId === "game-theory" && reference.canonicalContentId === "game-theory-course"));
assert.ok(dealerMathReferences.some((reference) => reference.ownerDisciplineId === "calculus" && reference.canonicalContentId === "partials"));
assert.ok(dealerMathReferences.every((reference) => reference.purpose === "contextual"),
  "dealer mathematics links are supporting references, not duplicate curriculum ownership");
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
const dealerProjectStage = QUANT_CAREER_TRACK.stages.find((stage) => stage.id === "project");
assert.equal(dealerProjectStage.topicAction, "autonomous-dealer");
assert.ok(dealerProjectStage.topics.includes("autonomous-dealer"));
assert.match(dealerProjectStage.tasks[0], /RFQ auction/i);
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
assert.doesNotMatch(html, /class="quant-back" href="\.\.\/">← All studies<\/a>/, "the global Study navigation replaces the duplicate sidebar return-to-studies link");
const quantCss = readFileSync(new URL("./quant-trading.css", import.meta.url), "utf8");
assert.ok(html.includes("<!-- academic-breadcrumb:start -->") && html.includes("<!-- academic-breadcrumb:end -->"), "Quant preserves the generated academic breadcrumb contract");
assert.match(quantCss, /\.quant-breadcrumb > a:first-child,\s*\.quant-breadcrumb > a:first-child \+ span\s*\{\s*display:\s*none/s, "the redundant breadcrumb home item is hidden without modifying generated markup");
assert.equal((html.match(/href="\.\.\/#interdisciplinary-paths"/g) ?? []).length, 1, "the breadcrumb keeps the distinct Interdisciplinary Exploration route once");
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



{
  const course = QUANT_CURRICULUM["autonomous-dealer"];
  assert.ok(course, "the autonomous dealer must be a native Quant curriculum module");
  assert.equal(course.lessons.length, 7);
  assert.equal(course.project.starterFile, "./autonomous-dealer-starter.py");
  assert.ok(course.outcomes.length >= 5);
  assert.ok(course.lessons.every((lesson) =>
    lesson.basics && lesson.openingProblem?.prompt && lesson.definitions.length >= 4
    && lesson.derivation.length >= 3 && lesson.figure?.asset && lesson.failureCase
    && lesson.openingSolution && lesson.exercises.length >= 5));
  for (const lesson of course.lessons) {
    assert.equal(lesson.worked.length, 3, lesson.title + " needs warm-up, interview and hard worked examples");
    assert.deepEqual(lesson.worked.map((item) => item.level), ["Warm-up", "Interview", "Hard"]);
    assert.ok(lesson.worked[2].failedApproach, lesson.title + " hard example needs a failed approach");
    for (const exercise of lesson.exercises) {
      assert.ok(exercise.id && exercise.q && exercise.a);
      assert.equal(exercise.hints.length, 3, exercise.id + " needs three progressive hints");
      assert.ok(exercise.commonWrong && exercise.whyWrong);
    }
    for (const paragraph of lesson.teach) assert.ok(paragraph.length > 120, lesson.title + " teaching paragraph is too short");
    const assetPath = new URL(lesson.figure.asset, import.meta.url);
    assert.ok(readFileSync(assetPath, "utf8").includes("<svg"), lesson.title + " diagram must exist as a real SVG file");
  }
  const problems = course.lessons.flatMap((lesson) => lesson.exercises);
  assert.equal(problems.length, 36);
  assert.equal(problems.filter((problem) => problem.level === "Warm-up").length, 3);
  assert.equal(problems.filter((problem) => problem.level === "Interview").length, 20);
  assert.equal(problems.filter((problem) => problem.level === "Hard").length, 13);
  assert.ok(problems.every((problem) => problem.sourceCheck?.startsWith("Answer not confirmed by a published source")));
  assert.ok(problems.every((problem) => Array.isArray(problem.hints) && problem.hints.length === 3 && problem.commonWrong && problem.whyWrong),
    "every exercise needs three progressive hints and an explanation of a common error");
  assert.ok(course.prerequisites.length >= 2);
  assert.ok(course.lessons.every((lesson) => lesson.assumptions?.length >= 3));
  assert.ok(course.lessons.flatMap((lesson) => lesson.worked).every((example) =>
    example.methodSelection && example.setup && example.reasoningSteps?.length >= 2 &&
    example.interpretation && example.resultCheck && example.unitsAndConditions
  ), "every worked example must expose the full method-to-check reasoning structure");
  assert.ok(course.lessons[0].teach.some((paragraph) => paragraph.includes("instant of matching") && paragraph.includes("Lᵦ = Xₘ(1 + τ)")));
  assert.ok(course.lessons[3].teach.some((paragraph) => paragraph.includes("every interval boundary") && paragraph.includes("settlement")));
  assert.ok(course.lessons[5].teach.some((paragraph) => paragraph.includes("conflicts with the printed formula")));
  assert.ok(course.lessons[5].teach.some((paragraph) => paragraph.includes("2,500 in rounds 6–9")));
  assert.ok(course.lessons[6].definitions.some((definition) => definition.term === "Quote withdrawal"));
  assert.ok(course.lessons[6].teach.some((paragraph) => paragraph.includes("No manual intervention is allowed")));
  assert.ok(course.project.tasks.length >= 4 && course.project.deliverables.length >= 3);

  // Independently recompute the numerical exercise answers from their stated inputs.
  const numericChecks = {
    "ad-fv-01": 3 * 41.5 - 2,
    "ad-fv-02": 0.25 * 80 + 0.75 * 100,
    "ad-fv-03": 2 + 1.5 * 40,
    "ad-quote-02": 0.4 * 15 * 0.08,
    "ad-quote-03": 0.1 - 0.14,
    "ad-quote-05": (0.12 - 0.05 - 0.02 - 0.03) * 0.5 * 40,
    "ad-inv-01": -6 * 49.9,
    "ad-inv-02": 10000 - 20 * 101,
    "ad-inv-03": 80 - 0.04 * 15,
    "ad-inv-04": 4 - 3,
    "ad-inv-06": 25 * 0.2 * 4,
    "ad-regime-02": (100.0 * 10 + 100.2 * 10) / 20,
    "ad-research-01": (1 + 3 + 2 + 0) / 4,
    "ad-research-04": 50 * 0.05,
    "ad-code-04": 0.7 * (400 / 40) ** 2,
    "ad-code-05": 100.02
  };
  for (const [id, expected] of Object.entries(numericChecks)) {
    const item = problems.find((problem) => problem.id === id);
    assert.ok(item, "missing numeric problem " + id);
    const normalized = item.a.replaceAll("−", "-").replaceAll(",", "");
    const expectedText = String(Number(expected.toFixed(2))).replace(/\.0+$/, "");
    assert.ok(normalized.includes(expectedText), id + " answer must include independently recomputed value " + expectedText);
  }
  const workedExamples = course.lessons.flatMap((lesson) => lesson.worked);
  const workedNumericChecks = {
    "ad-rfq-warm-1": [2.4],
    "ad-rfq-interview-1": [2.4, 797.6],
    "ad-fv-warm-1": [100.8],
    "ad-fv-interview-1": [100],
    "ad-fv-hard-1": [95.1, 0.6],
    "ad-quote-warm-1": [0.1],
    "ad-quote-interview-1": [0.21],
    "ad-quote-hard-1": [0.36, 0.6],
    "ad-inv-warm-1": [1002],
    "ad-inv-interview-1": [-3],
    "ad-inv-hard-1": [49.6, 49.45, 49.75],
    "ad-regime-interview-1": [4],
    "ad-regime-hard-1": [100.06],
    "ad-research-warm-1": [3],
    "ad-research-interview-1": [2, 2.16, 1.08],
    "ad-code-warm-1": [80.15],
    "ad-code-interview-1": [40.02],
    "ad-code-hard-1": [10, 3]
  };
  for (const [id, expectedValues] of Object.entries(workedNumericChecks)) {
    const example = workedExamples.find((item) => item.id === id);
    assert.ok(example, "missing numeric worked example " + id);
    const normalized = example.a.replaceAll("−", "-").replaceAll(",", "");
    for (const expected of expectedValues) {
      const expectedText = String(Number(expected.toFixed(2))).replace(/\.0+$/, "");
      assert.ok(normalized.includes(expectedText), id + " worked answer must include independently recomputed value " + expectedText);
    }
  }
  assert.ok(course.checkpoint.questions.length >= 8);
}
{
  const first = simulateAutonomousDealer({ seed: 314159, rfqCount: 120 });
  const repeat = simulateAutonomousDealer({ seed: 314159, rfqCount: 120 });
  const other = simulateAutonomousDealer({ seed: 314160, rfqCount: 120 });
  assert.deepEqual(first, repeat, "same seed and settings must reproduce the same path");
  assert.notDeepEqual(first, other, "different seeds must change the synthetic path");
  assert.ok(Number.isFinite(first.netPnl) && first.fillRate >= 0 && first.fillRate <= 1);
  assert.equal(first.ledger.length, 12);
  assert.ok(first.ledger.every((event) => !event.filled || (event.eligible && event.best)));
  assert.ok(first.ledger.every((event) => event.customerToleranceFraction >= 0 && event.customerToleranceFraction <= 0.158));
  assert.ok(first.ledger.every((event) => {
    const relativeDistance = event.side === "BUY"
      ? event.customerLimit / event.midAtMatch - 1
      : 1 - event.customerLimit / event.midAtMatch;
    return Math.abs(relativeDistance - event.customerToleranceFraction) < 0.0002;
  }), "hidden limits must use a relative distance from the matching-time exchange price");
  assert.equal(first.finalInventoryAfterHedge, 0);
  const breached = simulateAutonomousDealer({
    seed: 314159, rfqCount: 120, halfSpread: 0.01, inventorySkew: 0,
    informedFlow: 0, positionLimit: 1, limitPenaltyPerUnit: 0.05
  });
  assert.ok(breached.filledOrders > 0);
  assert.ok(breached.breachIntervals > 0, "customer fills may breach the position limit");
  assert.ok(breached.positionLimitPenalty > 0, "limit breaches must be penalised");
  assert.ok(breached.ledger.some((event) => event.filled && event.breachUnits > 0),
    "the diagnostic ledger must expose a customer fill that breaches the limit");
  assert.ok(breached.ledger.every((event) =>
    event.intervalPenalty === Number((event.breachUnits * 0.05).toFixed(4))));
  assert.equal(
    breached.netPnl,
    Number((breached.markedPnlBeforeHedge - breached.hedgeCost - breached.positionLimitPenalty).toFixed(4))
  );
  assert.throws(() => simulateAutonomousDealer({ rfqCount: 1.5 }), /integer/);
}
