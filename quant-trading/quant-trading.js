import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { simulateAutonomousDealer } from "./autonomous-dealer-simulator.mjs";
import { LESSON_CHAPTERS } from "./lesson-chapters.mjs";
import { CHAPTERS } from "./library-manifest.mjs";
import { groupQuantMathReferences } from "./math-links.mjs";
import { mountTopicList } from "./topic-list-view.js";
import { TOPICS } from "./practice-list.mjs";
const $ = (id) => document.getElementById(id);
const nav = $("topic-navigation"), search = $("topic-search"), home = $("quant-home"), stageDetail = $("stage-detail"), detail = $("topic-detail");
const sidebar = document.querySelector(".quant-sidebar"), shell = document.querySelector(".quant-shell");
let activeId = null, activeGroup = null;
const topicById = new Map(QUANT_TRADING_TOPICS.map((topic) => [topic.id, topic]));
function make(tag, className, text) { const node=document.createElement(tag); if(className) node.className=className; if(text!==undefined) node.textContent=text; return node; }
function supportingContent(mount,title){
  const disclosure=make("details","quant-career-extra quant-supporting-content");
  disclosure.appendChild(make("summary","",title));
  const body=make("div","quant-supporting-content-body");
  disclosure.appendChild(body);
  mount.appendChild(disclosure);
  return body;
}
function renderNavigation(query="") {
  nav.replaceChildren(); const term=query.trim().toLowerCase(); let visible=0;
  for (const group of QUANT_TRADING_GROUPS) {
    const items=QUANT_TRADING_TOPICS.filter((topic)=>topic.group===group.title && (!term || (topic.title+" "+topic.summary+" "+topic.group).toLowerCase().includes(term)));
    if(!items.length) continue;
    const section=make("section","quant-nav-group"); section.appendChild(make("div","quant-nav-group-label",group.title));
    for(const topic of items){
      const button=make("button","quant-topic-tab"); button.type="button"; button.setAttribute("role","tab"); button.dataset.topic=topic.id; button.setAttribute("aria-selected",String(topic.id===activeId)); button.setAttribute("aria-controls","topic-detail"); button.id="tab-"+topic.id;
      const symbol=make("span","quant-topic-tab-symbol",topic.symbol); symbol.setAttribute("aria-hidden","true");
      button.append(symbol,make("span","",topic.title),make("span","quant-topic-tab-number",""));
      button.addEventListener("click",()=>selectTopic(topic.id)); section.appendChild(button); visible++;
    }
    nav.appendChild(section);
  }
  if(!visible) nav.appendChild(make("p","quant-empty","No topics match this search."));
}
// The topic list first, then the remaining quant subjects, folded.
const LISTED=new Set(["market-making","position-sizing-kelly","quant-interview-prep"]);
function renderOverview(){
  const mount=$("stage-cards"), list=make("div",""), other=make("details","quant-other"), rows=make("ul","quant-subjects");
  const rest=QUANT_TRADING_TOPICS.filter((topic)=>QUANT_CURRICULUM[topic.id]&&!LISTED.has(topic.id));
  other.appendChild(make("summary","","Other quant subjects ("+rest.length+")"));
  for(const topic of rest){
    const item=make("li",""), link=make("a","quant-subject"); link.href="#"+topic.id;
    link.append(make("strong","",topic.title)); item.appendChild(link); rows.appendChild(item);
  }
  other.appendChild(rows); mount.replaceChildren(list,other);
  mountTopicList(list,{progress:$("prep-progress"),count:$("prep-count"),next:$("prep-next")});
}
function mathSupport(topicIds){
  const referenceMap=globalThis.LIMITLESS_STUDY_CONTENT_REFERENCES?.quantTrading||{};
  return groupQuantMathReferences(topicIds,referenceMap);
}
function mathPanel(rows,heading,note,collapsed=false){
  const panel=make(collapsed?"details":"section","quant-math-links");
  const title=collapsed?make("summary","quant-math-summary",heading):make("h3","",heading);
  panel.append(title,make("p","quant-math-note",note));
  const list=make("ul","quant-math-list");
  for(const row of rows){
    const item=make("li","");
    item.append(make("strong","quant-math-owner",row.ownerTitle));
    const links=make("div","quant-math-reference-links");
    const purposeLabels={canonical:"CANONICAL",contextual:"PREREQUISITE",recommended:"RECOMMENDED"};
    for(const reference of row.links){
      const entry=make("span","quant-math-reference-item");
      const purposeLabel=reference.purposes.length===1?(purposeLabels[reference.purposes[0]]||"REFERENCE"):"MULTIPLE ROLES";
      entry.append(make("span","quant-math-purpose",purposeLabel));
      const label=reference.route?make("a","",reference.label):make("strong","",reference.label);
      if(reference.route) label.href=reference.route;
      entry.appendChild(label);
      links.appendChild(entry);
    }
    item.appendChild(links);
    row.usageNotes.slice(0,2).forEach((usage)=>item.appendChild(make("small","",usage)));
    if(row.curriculumReadiness==="empty") item.appendChild(make("small","","This Mathematics destination has no published lessons yet; the Quant material remains available and is not replaced by this link."));
    else if(row.curriculumReadiness==="partial") item.appendChild(make("small","","Partial curriculum: only published foundations are linked. Quant-specific finance applications remain here."));
    else if(row.links.some((link)=>!link.route)) item.appendChild(make("small","","No learner-facing route is currently available for every item in this subject."));
    list.appendChild(item);
  }
  panel.appendChild(list); return panel;
}
function renderMathStage(items){
  const holder=$("stage-math"); holder.replaceChildren(); const rows=mathSupport(items.map((topic)=>topic.id)); if(!rows.length){holder.hidden=true;return;}
  holder.hidden=false; holder.appendChild(mathPanel(rows,"Mathematics references for this stage","Open only the foundations you need. Quant Trading remains responsible for financial applications; partial and empty destinations do not replace Quant material.",true));
}
function renderMathTopic(topicId){
  const holder=$("topic-math"); holder.replaceChildren(); const rows=mathSupport([topicId]); if(!rows.length){holder.hidden=true;return;}
  holder.hidden=false; holder.appendChild(mathPanel(rows,"Supporting mathematics","These stable links open the canonical owner’s published lesson. Quant keeps the market context, models and applications."));
}
function selectStage(groupId){
  const group=QUANT_TRADING_GROUPS.find((item)=>item.id===groupId); if(!group) return;
  activeGroup=groupId; activeId=null; setSidebar(true); home.hidden=true; detail.hidden=true; stageDetail.hidden=false; renderNavigation(search.value);
  const items=QUANT_TRADING_TOPICS.filter((topic)=>topic.group===group.title);
  $("stage-kicker").textContent="SUBJECT";
  $("stage-title").textContent=group.title; $("stage-description").textContent=group.note;
  $("stage-topic-count").textContent="";
  const list=$("stage-topic-list"); list.replaceChildren();
  items.forEach((topic,index)=>{
    const button=make("button","quant-stage-topic"); button.type="button";
    const number=make("span","quant-stage-topic-number",String(index+1).padStart(2,"0"));
    const body=make("span","quant-stage-topic-copy");
    body.append(make("strong","",topic.title),make("span","",topic.summary),make("small","","Objective · "+topic.objective));
    const arrow=make("span","quant-stage-topic-arrow","→");
    button.append(number,body,arrow); button.addEventListener("click",()=>selectTopic(topic.id)); list.appendChild(button);
  });
  renderMathStage(items);
  history.replaceState(null,"","#stage-"+groupId);
  stageDetail.scrollIntoView({behavior:"smooth",block:"start"});
}
function qaList(items,label){
  const list=make("ol","quant-qa-list");
  items.forEach((item)=>{
    const row=make("li","quant-qa");
    if(item.level) row.appendChild(make("span","quant-resource-type",item.level));
    row.appendChild(make("p","quant-qa-q",item.q));
    if(Array.isArray(item.hints)&&item.hints.length){
      const hints=make("details","quant-qa-answer"); hints.appendChild(make("summary","","Progressive hints"));
      const hintList=make("ol","quant-lab-tasks"); item.hints.forEach((hint)=>hintList.appendChild(make("li","",hint)));
      hints.appendChild(hintList); row.appendChild(hints);
    }
    const d=make("details","quant-qa-answer"); d.appendChild(make("summary","",label)); d.appendChild(make("p","quant-note-text",item.a)); row.appendChild(d);
    if(item.commonWrong){const wrong=make("details","quant-qa-answer"); wrong.appendChild(make("summary","","Common wrong turn")); wrong.appendChild(make("p","quant-note-text",item.commonWrong)); row.appendChild(wrong);}
    list.appendChild(row);
  });
  return list;
}
function renderAutonomousDealerCurriculum(mount, course) {
  mount.hidden = false;
  const heading = make("div", "quant-resource-heading");
  const headingText = make("div", "");
  headingText.append(make("div", "quant-section-kicker", "APPLIED QUANTITATIVE TRADING COURSE"),
    make("h3", "", course.title));
  heading.appendChild(headingText);
  mount.appendChild(heading);
  mount.appendChild(make("p", "quant-resource-use", course.intro));

  const meta = make("div", "quant-curriculum-meta");
  meta.append(make("span", "quant-resource-type", course.level),
    make("span", "quant-resource-type", course.hours));
  mount.appendChild(meta);

  const outcomes = make("article", "quant-lab");
  outcomes.appendChild(make("strong", "quant-lab-title", "What you will be able to do"));
  const outcomeList = make("ul", "quant-lab-tasks");
  course.outcomes.forEach((item) => outcomeList.appendChild(make("li", "", item)));
  outcomes.appendChild(outcomeList);
  mount.appendChild(outcomes);

  const prerequisites = make("section", "quant-dealer-panel");
  prerequisites.appendChild(make("h4", "", "Starting point"));
  const prerequisiteList = make("ul", "quant-lab-tasks");
  course.prerequisites.forEach((item) => prerequisiteList.appendChild(make("li", "", item)));
  prerequisites.appendChild(prerequisiteList);
  mount.appendChild(prerequisites);

  const appendPanel = (parent, title, body) => {
    const panel = make("section", "quant-dealer-panel");
    panel.appendChild(make("h4", "", title));
    panel.appendChild(body);
    parent.appendChild(panel);
    return panel;
  };

  const renderProblem = (problem, parent) => {
    const card = make("article", "quant-dealer-problem");
    card.append(make("span", "quant-dealer-tag", problem.level || "Practice"),
      make("h5", "", problem.q));
    const hints = make("details", "quant-dealer-hints");
    hints.appendChild(make("summary", "", "Progressive hints"));
    problem.hints.forEach((hint, index) => {
      const step = make("details", "");
      step.appendChild(make("summary", "", "Hint " + (index + 1)));
      step.appendChild(make("p", "quant-dealer-copy", hint));
      hints.appendChild(step);
    });
    card.appendChild(hints);

    const answer = make("details", "quant-dealer-answer");
    answer.appendChild(make("summary", "", "Show worked answer"));
    answer.appendChild(make("p", "quant-dealer-copy", problem.a));
    if (problem.commonWrong) {
      const wrong = make("div", "quant-dealer-warning");
      wrong.append(make("strong", "", "Common wrong answer: "),
        document.createTextNode(problem.commonWrong));
      wrong.appendChild(make("p", "", problem.whyWrong || ""));
      answer.appendChild(wrong);
    }
    card.appendChild(answer);
    parent.appendChild(card);
  };

  course.lessons.forEach((lesson, index) => {
    const card = make("details", "quant-dealer-lesson");
    if (index === 0) card.open = true;
    const summary = make("summary", "");
    summary.append(make("strong", "", lesson.title),
      make("span", "", lesson.time));
    card.appendChild(summary);
    const body = make("div", "quant-dealer-body");

    appendPanel(body, "Start with the intuition", make("p", "quant-dealer-copy", lesson.basics));

    const assumptions = make("ul", "quant-lab-tasks");
    (lesson.assumptions || []).forEach((item) => assumptions.appendChild(make("li", "", item)));
    if (lesson.assumptions?.length) appendPanel(body, "Assumptions for this model", assumptions);

    const opening = make("article", "quant-dealer-problem");
    opening.append(make("span", "quant-dealer-tag", "Opening problem · attempt before reading"),
      make("h5", "", lesson.openingProblem.prompt));
    const solution = make("details", "quant-dealer-answer");
    solution.appendChild(make("summary", "", "Reveal the full solution"));
    solution.appendChild(make("p", "quant-dealer-copy", lesson.openingSolution));
    opening.appendChild(solution);
    body.appendChild(opening);

    const explanation = make("section", "quant-dealer-panel");
    explanation.appendChild(make("h4", "", "Core explanation"));
    lesson.teach.forEach((paragraph) => explanation.appendChild(make("p", "quant-dealer-copy", paragraph)));
    body.appendChild(explanation);

    const definitionList = make("dl", "quant-dealer-definitions");
    lesson.definitions.forEach((definition) => {
      definitionList.append(make("dt", "", definition.term),
        make("dd", "", definition.definition));
    });
    appendPanel(body, "Definitions and notation", definitionList);

    const derivation = make("ol", "quant-lab-tasks");
    lesson.derivation.forEach((step) => {
      const item = make("li", "");
      item.append(make("strong", "", step.title), make("p", "quant-dealer-copy", step.text));
      derivation.appendChild(item);
    });
    appendPanel(body, "Derivation, step by step", derivation);

    if (lesson.figure?.asset) {
      const figure = make("figure", "quant-dealer-figure");
      const image = make("img", "");
      image.src = lesson.figure.asset;
      image.alt = lesson.figure.alt || "";
      image.loading = "lazy";
      figure.appendChild(image);
      figure.appendChild(make("figcaption", "", lesson.figure.caption || ""));
      body.appendChild(figure);
    }

    const examples = make("section", "quant-dealer-panel");
    examples.appendChild(make("h4", "", "Worked examples"));
    lesson.worked.forEach((example) => {
      const item = make("article", "quant-dealer-example");
      item.append(make("span", "quant-dealer-tag", example.level),
        make("h5", "", example.q));
      const reveal = make("details", "quant-dealer-answer");
      reveal.appendChild(make("summary", "", "Show the worked solution"));
      appendPanel(reveal, "Method selection", make("p", "quant-dealer-copy", example.methodSelection));
      appendPanel(reveal, "Setup", make("p", "quant-dealer-copy", example.setup));
      const reasoning = make("ol", "quant-lab-tasks");
      example.reasoningSteps.forEach((step) => reasoning.appendChild(make("li", "", step)));
      appendPanel(reveal, "Reasoning", reasoning);
      appendPanel(reveal, "Interpretation", make("p", "quant-dealer-copy", example.interpretation));
      appendPanel(reveal, "Result check", make("p", "quant-dealer-copy", example.resultCheck));
      appendPanel(reveal, "Units and conditions", make("p", "quant-dealer-copy", example.unitsAndConditions));
      appendPanel(reveal, "Result", make("p", "quant-dealer-copy", example.a));
      if (example.failedApproach) {
        const failed = make("div", "quant-dealer-warning");
        failed.append(make("strong", "", "A tempting but failed approach: "),
          document.createTextNode(example.failedApproach));
        reveal.appendChild(failed);
      }
      item.appendChild(reveal);
      examples.appendChild(item);
    });
    body.appendChild(examples);

    body.appendChild(make("div", "quant-dealer-warning", lesson.failureCase));

    const practice = make("section", "quant-dealer-panel");
    practice.appendChild(make("h4", "", "Independent practice · attempt before opening answers"));
    lesson.exercises.forEach((problem) => renderProblem(problem, practice));
    body.appendChild(practice);

    card.appendChild(body);
    mount.appendChild(card);
  });

  const project = make("article", "quant-lab");
  const projectTop = make("div", "quant-resource-item-top");
  projectTop.append(make("strong", "quant-lab-title", course.project.title),
    make("span", "quant-resource-type", course.project.time));
  project.append(projectTop, make("p", "quant-resource-use", course.project.goal));
  const tasks = make("ol", "quant-lab-tasks");
  course.project.tasks.forEach((task) => tasks.appendChild(make("li", "", task)));
  project.appendChild(tasks);
  const deliverables = make("ul", "quant-lab-tasks");
  course.project.deliverables.forEach((item) => deliverables.appendChild(make("li", "", item)));
  project.appendChild(make("strong", "quant-lab-title", "Required deliverables"));
  project.appendChild(deliverables);
  const check = make("div", "quant-lab-check");
  check.append(make("strong", "", "Completion check"), make("p", "", course.project.check));
  project.appendChild(check);
  if (course.project.starterFile) {
    const link = make("a", "quant-dealer-download", "Download the Python Dealer starter");
    link.href = course.project.starterFile;
    link.setAttribute("download", "");
    project.appendChild(link);
  }
  mount.appendChild(project);

  const checkpoint = make("article", "quant-lab");
  const checkpointTop = make("div", "quant-resource-item-top");
  checkpointTop.append(make("strong", "quant-lab-title", course.checkpoint.title),
    make("span", "quant-resource-type", course.checkpoint.time));
  checkpoint.appendChild(checkpointTop);
  checkpoint.appendChild(qaList(course.checkpoint.questions, "Show answer and explanation"));
  mount.appendChild(checkpoint);
}

function renderCurriculum(topicId){
  const mount=$("topic-curriculum"); mount.replaceChildren();
  const course=QUANT_CURRICULUM[topicId]; if(!course){mount.hidden=true;return;}
  if (topicId === "autonomous-dealer") { renderAutonomousDealerCurriculum(mount, course); return; }
  mount.hidden=false;
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","LEARNING MATERIAL"),make("h3","",course.title)); heading.appendChild(text); mount.appendChild(heading);
  course.lessons.forEach((lesson,index)=>{
    const card=make("details","quant-lesson"); if(index===0) card.open=true;
    const summary=make("summary",""); summary.append(make("strong","quant-lab-title",lesson.title),make("span","quant-resource-type",lesson.time)); card.appendChild(summary);
    const body=make("div","quant-lesson-body");
    if(lesson.openingProblem){
      const opening=make("article","quant-lab"); opening.appendChild(make("strong","quant-lab-title","Opening problem")); opening.appendChild(make("p","quant-note-text",lesson.openingProblem.q)); body.appendChild(opening);
    }
    lesson.teach.forEach((p)=>body.appendChild(make("p","quant-note-text",p)));
    if(lesson.surfaceFigure){body.appendChild(make("div","quant-solution-label","Illustrative volatility-surface slice"));body.appendChild(make("pre","quant-solution-code",lesson.surfaceFigure));}
    if(lesson.workflow&&lesson.workflow.length){
      const workflow=make("article","quant-lab"); workflow.appendChild(make("strong","quant-lab-title","Desk workflow"));
      const steps=make("ol","quant-lab-tasks"); lesson.workflow.forEach((step)=>steps.appendChild(make("li","",step))); workflow.appendChild(steps); body.appendChild(workflow);
    }
    if(lesson.openingProblem&&lesson.openingProblem.solution){
      const solution=make("details","quant-qa-answer"); solution.appendChild(make("summary","","Opening problem solution")); solution.appendChild(make("p","quant-note-text",lesson.openingProblem.solution)); body.appendChild(solution);
    }
    const courseId=Object.keys(QUANT_CURRICULUM).find((key)=>QUANT_CURRICULUM[key]===course);
    for(const number of LESSON_CHAPTERS[courseId]?.[index] || []){
      const chapter=CHAPTERS.find((item)=>item.number===number);
      const line=make("p","quant-note-text"); const anchor=make("a","","Read in the textbook: "+chapter.title+" →"); anchor.href="reader.html?doc="+chapter.path; line.appendChild(anchor); body.appendChild(line);
    }
    if(lesson.failureCase){
      const failure=make("article","quant-lab"); failure.appendChild(make("strong","quant-lab-title",lesson.failureCase.title)); failure.appendChild(make("p","quant-note-text",lesson.failureCase.text)); body.appendChild(failure);
    }
    body.appendChild(make("div","quant-solution-label","Worked examples")); body.appendChild(qaList(lesson.worked,"Show the solution"));
    body.appendChild(make("div","quant-solution-label","Exercises: try each before opening the answer")); body.appendChild(qaList(lesson.exercises,"Show the answer"));
    card.appendChild(body); mount.appendChild(card);
  });
  const about=make("details","quant-lesson quant-about"); about.appendChild(make("summary","","About this course"));
  about.appendChild(make("p","quant-resource-use",course.intro));
  const meta=make("div","quant-curriculum-meta"); meta.append(make("span","quant-resource-type",course.level)); about.appendChild(meta);
  const out=make("article","quant-lab"); out.appendChild(make("strong","quant-lab-title","By the end you can"));
  const outList=make("ul","quant-lab-tasks"); course.outcomes.forEach((o)=>outList.appendChild(make("li","",o))); out.appendChild(outList); about.appendChild(out);
  mount.appendChild(about);
  const project=make("article","quant-lab"); const top=make("div","quant-resource-item-top"); top.append(make("strong","quant-lab-title",course.project.title),make("span","quant-resource-type",course.project.time));
  project.append(top,make("p","quant-resource-use",course.project.goal));
  const tl=make("ol","quant-lab-tasks"); course.project.tasks.forEach((t)=>tl.appendChild(make("li","",t))); project.appendChild(tl);
  const check=make("div","quant-lab-check"); check.append(make("strong","","Check your result"),make("p","",course.project.check)); project.appendChild(check); mount.appendChild(project);
  const cp=make("article","quant-lab"); const ctop=make("div","quant-resource-item-top"); ctop.append(make("strong","quant-lab-title",course.checkpoint.title),make("span","quant-resource-type",course.checkpoint.time)); cp.appendChild(ctop);
  cp.appendChild(qaList(course.checkpoint.questions,"Show the answer")); mount.appendChild(cp);
}
function renderNotes(topicId){
  const mount=$("topic-notes"); mount.replaceChildren();
  const note=QUANT_TOPIC_NOTES[topicId]; if(!note){mount.hidden=true;return;}
  mount.hidden=false;
  const content=supportingContent(mount,"Supplementary study notes");
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","STUDY NOTES"),make("h3","",note.title)); heading.appendChild(text); content.appendChild(heading);
  content.appendChild(make("p","quant-resource-use",note.intro));
  note.sections.forEach((section)=>{
    const card=make("article","quant-lab quant-note"); card.appendChild(make("strong","quant-lab-title",section.title));
    (section.text||[]).forEach((paragraph)=>card.appendChild(make("p","quant-note-text",paragraph)));
    if(section.points&&section.points.length){const list=make("ul","quant-lab-tasks"); section.points.forEach((point)=>list.appendChild(make("li","",point))); card.appendChild(list);}
    content.appendChild(card);
  });
  const closes=make("div","quant-lab-check"); closes.append(make("strong","","What these notes close"),make("p","",note.closes)); content.appendChild(closes);
}
function renderAutonomousDealerSimulator(mount) {
  const panel = make("article", "quant-lab quant-dealer-simulator");
  const heading = make("div", "quant-resource-heading");
  const headingText = make("div", "");
  headingText.append(make("div", "quant-section-kicker", "INTERACTIVE EXPERIMENT"),
    make("h3", "", "RFQ dealer sandbox"));
  heading.appendChild(headingText);
  panel.appendChild(heading);
  panel.appendChild(make("p", "quant-resource-use",
    "A deterministic, one-product teaching model with one rival, strict better-quote comparison (ties pass), synthetic informed flow and a simplified final hedge. It samples hidden relative customer tolerance uniformly from 0–15.8% of matching-time mid; that distribution is an illustrative assumption, not an official customer model. Customer fills can exceed the position limit, so the model charges an adjustable illustrative penalty at each interval and at settlement. The penalty rate is not the competition's product-specific schedule. Change one parameter at a time and rerun with the same seed. It is not the organisers' simulator and its results do not predict the competition leaderboard."));
  panel.appendChild(make("p", "quant-dealer-note",
    "The customer limit and rival quote are hidden from the dealer decision. They are shown only in the diagnostic ledger after the simulated run so you can inspect why a quote was eligible or won."));

  const controls = make("div", "quant-dealer-controls");
  const definitions = [
    { id: "dealer-half-spread", label: "Half-spread", min: "0.05", max: "0.65", step: "0.01", value: "0.20" },
    { id: "dealer-inventory-skew", label: "Inventory skew", min: "0", max: "0.04", step: "0.001", value: "0.015" },
    { id: "dealer-informed-flow", label: "Informed-flow frequency", min: "0", max: "0.60", step: "0.02", value: "0.20" },
    { id: "dealer-position-limit", label: "Position limit (units)", min: "5", max: "80", step: "1", value: "20" },
    { id: "dealer-limit-penalty", label: "Illustrative penalty per excess unit", min: "0", max: "0.20", step: "0.005", value: "0.025" }
  ];
  const inputs = {};
  definitions.forEach((definition) => {
    const label = make("label", "quant-dealer-control", definition.label);
    const input = make("input", "");
    input.type = "range";
    input.id = definition.id;
    input.min = definition.min;
    input.max = definition.max;
    input.step = definition.step;
    input.value = definition.value;
    label.appendChild(input);
    const value = make("output", "", definition.value);
    value.htmlFor = definition.id;
    label.appendChild(value);
    input.addEventListener("input", () => { value.textContent = input.value; });
    inputs[definition.id] = input;
    controls.appendChild(label);
  });
  panel.appendChild(controls);

  const run = make("button", "quant-primary", "Run 250 RFQs · fixed seed");
  run.type = "button";
  panel.appendChild(run);
  const metrics = make("div", "quant-dealer-metrics");
  const ledgerMount = make("div", "");
  panel.append(metrics, ledgerMount);

  const format = (value, digits = 2) => Number(value).toLocaleString(undefined, {
    minimumFractionDigits: digits, maximumFractionDigits: digits
  });
  const metric = (label, value) => {
    const item = make("div", "quant-dealer-metric");
    item.append(make("strong", "", value), make("span", "", label));
    metrics.appendChild(item);
  };
  const runSimulation = () => {
    run.disabled = true;
    run.textContent = "Running…";
    try {
      const result = simulateAutonomousDealer({
        seed: 20261225,
        rfqCount: 250,
        halfSpread: Number(inputs["dealer-half-spread"].value),
        inventorySkew: Number(inputs["dealer-inventory-skew"].value),
        informedFlow: Number(inputs["dealer-informed-flow"].value),
        positionLimit: Number(inputs["dealer-position-limit"].value),
        limitPenaltyPerUnit: Number(inputs["dealer-limit-penalty"].value)
      });
      metrics.replaceChildren();
      metric("Net PnL after simplified hedge cost", format(result.netPnl));
      metric("Customer RFQ fill rate", (result.fillRate * 100).toFixed(1) + "%");
      metric("Customer notional", format(result.customerNotional));
      metric("Simplified hedge cost", format(result.hedgeCost));
      metric("Position-limit penalties", format(result.positionLimitPenalty));
      metric("Breach intervals", String(result.breachIntervals));
      metric("Maximum excess units", String(result.maximumBreachUnits));
      metric("Average absolute inventory", format(result.averageAbsoluteInventory, 1));
      metric("Peak absolute inventory", String(result.maximumAbsoluteInventory));
      ledgerMount.replaceChildren();
      ledgerMount.appendChild(make("h4", "quant-lab-title", "First 12 RFQs · after-run diagnostic ledger"));
      const table = make("table", "quant-dealer-ledger");
      const header = make("tr", "");
      ["RFQ", "Side", "Qty", "Mid at match", "Mid move*", "Your quote", "Rival", "Tolerance*", "Customer limit*", "Eligible", "Rival eligible", "Best", "Filled", "Limit breach", "Penalty", "Inventory"].forEach((title) => {
        header.appendChild(make("th", "", title));
      });
      const thead = make("thead", "");
      thead.appendChild(header);
      table.appendChild(thead);
      const tbody = make("tbody", "");
      result.ledger.forEach((event) => {
        const row = make("tr", "");
        [event.rfq, event.side, event.quantity, format(event.midAtMatch, 3), format(event.midAfter - event.midAtMatch, 3),
          format(event.quote, 3), format(event.rivalQuote, 3),
          (event.customerToleranceFraction * 100).toFixed(2) + "%", format(event.customerLimit, 3),
          event.eligible ? "Yes" : "No", event.rivalEligible ? "Yes" : "No", event.best ? "Yes" : "No",
          event.filled ? "Yes" : "No", event.breachUnits, format(event.intervalPenalty), event.inventoryAfterFill].forEach((value) => {
          row.appendChild(make("td", "", String(value)));
        });
        tbody.appendChild(row);
      });
      table.appendChild(tbody);
      ledgerMount.appendChild(table);
      ledgerMount.appendChild(make("p", "quant-dealer-note",
        "* Matching-time mid, post-match mid move, synthetic customer tolerance, customer limit and rival quote are shown only after the run. The mid move is a toy markout, not an official market-impact estimate. The tolerance distribution is illustrative. This one-RFQ-per-interval model charges the illustrative limit penalty at each interval and once at settlement; use the official round kit for actual penalty values and timing."));
    } catch (error) {
      ledgerMount.replaceChildren(make("p", "quant-dealer-warning",
        "The experiment could not run: " + (error?.message || "unknown error")));
    } finally {
      run.disabled = false;
      run.textContent = "Rerun same 250 RFQs";
    }
  };
  run.addEventListener("click", runSimulation);
  runSimulation();
  mount.appendChild(panel);
}

function renderLabs(topicId){
  const mount=$("topic-labs"); mount.replaceChildren();
  const labs=QUANT_TOPIC_LABS[topicId]; if(!labs||!labs.length){mount.hidden=true;return;}
  mount.hidden=false;
  const content=supportingContent(mount,"Additional labs and problem sets");
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","ORIGINAL LIMITLESS MATERIAL"),make("h3","","Labs and problem sets"));
  heading.appendChild(text); content.appendChild(heading);
  labs.forEach((lab,index)=>{
    const card=make("article","quant-lab");
    const top=make("div","quant-resource-item-top"); top.append(make("strong","quant-lab-title",lab.title),make("span","quant-resource-type",lab.time));
    card.append(top,make("p","quant-resource-use",lab.goal));
    const list=make("ol","quant-lab-tasks"); lab.tasks.forEach((task)=>list.appendChild(make("li","",task))); card.appendChild(list);
    const check=make("div","quant-lab-check"); check.append(make("strong","","Check your result"),make("p","",lab.check)); card.appendChild(check);
    const solution=QUANT_LAB_SOLUTIONS[lab.solutionKey || (index===0?topicId:"")] || null;
    if(solution){
      const details=make("details","quant-solution"); details.appendChild(make("summary","","Worked solution ("+solution.language+")"));
      const code=make("pre","quant-solution-code"); code.appendChild(make("code","",solution.code)); details.appendChild(code);
      details.appendChild(make("div","quant-solution-label","Output when run"));
      const output=make("pre","quant-solution-code"); output.appendChild(make("code","",solution.output)); details.appendChild(output);
      const notice=make("div","quant-lab-check"); notice.append(make("strong","","What to notice"),make("p","",solution.notice)); details.appendChild(notice);
      card.appendChild(details);
    }
    content.appendChild(card);
  });
  if (topicId === "autonomous-dealer") renderAutonomousDealerSimulator(mount);
}
function renderResources(topicId){
  const mount=$("topic-resources"); mount.replaceChildren();
  const resource=QUANT_TOPIC_RESOURCES[topicId];
  if(!resource){mount.appendChild(make("p","quant-resource-use","Explore this topic through its explanations and practical work."));return;}
  const content=supportingContent(mount,"External resources and how to use them");
  const header=make("div","quant-resource-heading");
  const heading=make("div","");
  heading.append( make("div","quant-section-kicker","DIRECT LEARNING MATERIAL"),make("h3","","Resources and how to use them"));
  header.append(heading); content.appendChild(header);
  const list=make("div","quant-resource-list");
  resource.items.forEach((item)=>{
    const card=make("article","quant-resource-item");
    const top=make("div","quant-resource-item-top");
    const title=make("a","quant-resource-link",item.title); title.href=item.url; title.target="_blank"; title.rel="noopener noreferrer";
    const type=make("span","quant-resource-type",item.type);
    top.append(title,type);
    card.append(top,make("p","quant-resource-use",item.use));
    list.appendChild(card);
  });
  content.appendChild(list);
}
function selectTopic(id,updateHash=true){
  const topic=topicById.get(id); if(!topic) return; activeId=id; activeGroup=QUANT_TRADING_GROUPS.find((group)=>group.title===topic.group)?.id||null; home.hidden=true; setSidebar(false); stageDetail.hidden=true; detail.hidden=false;
  $("topic-stage").textContent=topic.group; $("topic-index").textContent="";
  $("topic-title").textContent=topic.title; $("topic-summary").textContent=topic.summary; $("topic-objective").textContent=topic.objective; $("topic-focus").textContent=topic.focus; $("topic-prerequisites").textContent=topic.prerequisites;
  const list=$("topic-concepts"); list.replaceChildren(); topic.concepts.forEach((concept)=>list.appendChild(make("li","",concept)));
  renderMathTopic(id); renderCurriculum(id); renderResources(id); renderNotes(id); renderLabs(id); $("topic-about").open=!QUANT_CURRICULUM[id];
  const index=QUANT_TRADING_TOPICS.filter((item)=>QUANT_CURRICULUM[item.id]).indexOf(topic); $("previous-topic").hidden=index<1; $("next-topic").hidden=index<0||!QUANT_TRADING_TOPICS.slice(QUANT_TRADING_TOPICS.indexOf(topic)+1).some((item)=>QUANT_CURRICULUM[item.id]);
  renderNavigation(search.value); if(updateHash) history.replaceState(null,"","#"+topic.id);
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
function setSidebar(visible){
  sidebar.hidden=!visible; shell.classList.toggle("quant-shell--career-focus",!visible);
}
function showHome(hash=""){
  activeId=null; activeGroup=null; detail.hidden=true; stageDetail.hidden=true; setSidebar(false); home.hidden=false;
}
function searchLibrary(query){
  const term=query.trim().toLowerCase(), list=$("library-results"), matches=[];
  if(term){
    for(const topic of QUANT_TRADING_TOPICS.filter((item)=>QUANT_CURRICULUM[item.id])){
      if((topic.title+" "+topic.summary+" "+topic.concepts.join(" ")).toLowerCase().includes(term)) matches.push([topic.title,"#"+topic.id]);
      (QUANT_CURRICULUM[topic.id]?.lessons??[]).forEach((lesson,index)=>{
        if(lesson.title.toLowerCase().includes(term)) matches.push([topic.title+" · "+lesson.title,"?lesson="+index+"#"+topic.id]);
      });
    }
    for(const group of TOPICS) for(const [title,href,source] of [...group.learn,...group.solve,...(group.backup??[])])
      if((group.title+" "+title).toLowerCase().includes(term)&&!matches.some((match)=>match[1]===href)) matches.push([group.title+" · "+title+" ("+source+")",href]);
    for(const chapter of CHAPTERS) if(chapter.title.toLowerCase().includes(term)) matches.push(["Textbook · "+chapter.title,"reader.html?doc="+chapter.path]);
  }
  list.replaceChildren(...matches.slice(0,30).map(([label,href])=>{
    const item=make("li",""), link=make("a","",label); link.href=href; item.appendChild(link); return item;
  }));
  $("library-status").textContent=!term?"":matches.length?"":"Nothing matches that search.";
  $("stage-cards").hidden=Boolean(term);
}
function route(){
  const id=location.hash.slice(1);
  if(topicById.has(id)) selectTopic(id,false);
  else showHome(id==="library"||id.startsWith("stage-")?"#library":"");
}
search.addEventListener("input",()=>renderNavigation(search.value));
$("library-search").addEventListener("input",(event)=>searchLibrary(event.target.value));
$("back-to-stages").addEventListener("click",()=>showHome("#library"));
$("back-to-stage").addEventListener("click",()=>showHome("#library"));
$("all-topics").addEventListener("click",()=>showHome("#library"));
const STUDIABLE=QUANT_TRADING_TOPICS.filter((topic)=>QUANT_CURRICULUM[topic.id]);
function step(by){const next=STUDIABLE[STUDIABLE.findIndex((topic)=>topic.id===activeId)+by];if(next) selectTopic(next.id);}
$("previous-topic").addEventListener("click",()=>step(-1));
$("next-topic").addEventListener("click",()=>step(1));
window.addEventListener("hashchange",route);
renderOverview(); renderNavigation(); route();
// Deep link to one lesson: index.html?lesson=N#topic (used by the Jane Street plan).
const lessonParam = new URLSearchParams(location.search).get("lesson");
if (lessonParam !== null && topicById.has(location.hash.slice(1))) {
  const cards = document.querySelectorAll("#topic-curriculum details.quant-lesson:not(.quant-about)");
  const wanted = cards[Number(lessonParam)];
  if (wanted) { cards.forEach((card) => { card.open = card === wanted; }); wanted.scrollIntoView({ block: "start" }); }
}
