import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { groupQuantMathReferences } from "./math-links.mjs";
import { QUANT_CAREER_TRACK, QUANT_CAREER_DIAGNOSTIC } from "./career-track.mjs";
import { readQuantCareerProgress, setQuantCareerStageReady } from "./career-progress.mjs";
import { simulateAutonomousDealer } from "./autonomous-dealer-simulator.mjs";
const $ = (id) => document.getElementById(id);
const nav = $("topic-navigation"), search = $("topic-search"), overview = $("quant-overview"), stageDetail = $("stage-detail"), detail = $("topic-detail");
const careerFocus = $("career-focus"), careerSidebar = document.querySelector(".quant-sidebar"), careerShell = document.querySelector(".quant-shell");
let activeId = null, activeGroup = null, openedFromCareerTrack = false;
let careerProgress = readQuantCareerProgress(window.localStorage);
let careerProgressMessage = "";
let careerAuthChecked = !window.limitlessSupabase?.auth?.getSession;
if (!careerAuthChecked) {
  window.limitlessSupabase.auth.getSession().then(() => {
    careerAuthChecked = true;
    updateCareerProgressUI();
  }).catch(() => {
    careerAuthChecked = true;
    updateCareerProgressUI();
  });
}
function careerSyncState() {
  const sync = window.LimitlessCloudSync;
  if (!sync) return "local-only";
  if (!careerAuthChecked) return "checking";
  return sync.getStatus();
}
function canEditCareerProgress() {
  const sync = window.LimitlessCloudSync;
  if (!sync) return true;
  const state = sync.getStatus();
  return careerAuthChecked && (state === "signed-out" || (state === "synced" && sync.isReady()));
}
function updateCareerProgressUI() {
  careerProgress = readQuantCareerProgress(window.localStorage);
  const status = careerSyncState();
  const summary = $("career-progress-summary");
  if (careerProgress.status !== "available") {
    summary.textContent = "Saved readiness data could not be read. It has been left unchanged; controls are locked to protect it.";
  } else {
    const count = careerProgress.value.readyStages.length;
    let syncCopy = "";
    if (status === "local-only") syncCopy = "Account sync is unavailable; this record is saved only in this browser.";
    else if (status === "signed-out") syncCopy = "Saved as guest data on this browser. Limitless will ask before importing it when you sign in.";
    else if (status === "synced") syncCopy = "Account sync is active.";
    else if (status === "checking" || status === "syncing") syncCopy = "Checking account progress; readiness controls are temporarily locked."
    else if (status === "error") syncCopy = "Cloud sync reported an error. Readiness controls are locked to protect account data.";
    else syncCopy = "Checking account sync status.";
    summary.textContent = count + " of " + QUANT_CAREER_TRACK.stages.length + " stages marked ready by you. This is a self-check, not an automatic mastery score. " + syncCopy;
  }
  document.querySelectorAll("[data-career-stage-ready]").forEach((button) => {
    const stageId = button.dataset.careerStageReady;
    const ready = careerProgress.status === "available" && careerProgress.value.readyStages.includes(stageId);
    button.textContent = ready ? "Reopen this stage" : "I can meet this readiness gate";
    button.setAttribute("aria-pressed", String(ready));
    button.disabled = careerProgress.status !== "available" || !canEditCareerProgress();
  });
}
function toggleCareerStageReady(stageId) {
  const ready = careerProgress.status === "available" && !careerProgress.value.readyStages.includes(stageId);
  const result = setQuantCareerStageReady(window.localStorage, stageId, ready);
  if (result.status === "saved") {
    careerProgress = { status: "available", value: result.value };
    careerProgressMessage = "";
  } else if (result.status === "invalid") {
    careerProgressMessage = "Saved readiness data could not be read and was not changed.";
  } else if (result.status === "storage-error") {
    careerProgressMessage = "The browser could not save this change. Existing readiness data was left intact.";
  } else {
    careerProgressMessage = "This readiness change was not accepted.";
  }
  updateCareerProgressUI();
  if (careerProgressMessage) $("career-progress-summary").textContent = careerProgressMessage;
}

const topicById = new Map(QUANT_TRADING_TOPICS.map((topic) => [topic.id, topic]));
function make(tag, className, text) { const node=document.createElement(tag); if(className) node.className=className; if(text!==undefined) node.textContent=text; return node; }
function supportingContent(mount,title){
  if(!openedFromCareerTrack)return mount;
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
function renderOverview(){
  const mount=$("stage-cards"); mount.replaceChildren();
  QUANT_TRADING_GROUPS.forEach((group,index)=>{
    const items=QUANT_TRADING_TOPICS.filter((topic)=>topic.group===group.title);
    const button=make("button","quant-stage-card"); button.type="button";
    button.append(make("span","", "SUBJECT"),make("h3","",group.title),make("p","",group.note),make("small","","Explore topics →"));
    button.addEventListener("click",()=>selectStage(group.id)); mount.appendChild(button);
  });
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
  activeGroup=groupId; activeId=null; careerFocus.hidden=true; careerSidebar.hidden=false; careerShell.classList.remove("quant-shell--career-focus"); overview.hidden=true; detail.hidden=true; stageDetail.hidden=false; renderNavigation(search.value);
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
    const row=make("li","quant-qa"); row.appendChild(make("p","quant-qa-q",item.q));
    const d=make("details","quant-qa-answer"); d.appendChild(make("summary","",label)); d.appendChild(make("p","quant-note-text",item.a)); row.appendChild(d); list.appendChild(row);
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
  if (topicId === "autonomous-dealer") {
    renderAutonomousDealerCurriculum(mount, course);
    return;
  }
  mount.hidden=false;
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","LEARNING MATERIAL"),make("h3","",course.title)); heading.appendChild(text); mount.appendChild(heading);
  mount.appendChild(make("p","quant-resource-use",course.intro));
  const meta=make("div","quant-curriculum-meta"); meta.append(make("span","quant-resource-type",course.level)); mount.appendChild(meta);
  const out=make("article","quant-lab"); out.appendChild(make("strong","quant-lab-title","By the end you can"));
  const outList=make("ul","quant-lab-tasks"); course.outcomes.forEach((o)=>outList.appendChild(make("li","",o))); out.appendChild(outList); mount.appendChild(out);
  course.lessons.forEach((lesson,index)=>{
    const card=make("details","quant-lesson"); if(index===0) card.open=true;
    const summary=make("summary",""); summary.append(make("strong","quant-lab-title",lesson.title),make("span","quant-resource-type",lesson.time)); card.appendChild(summary);
    const body=make("div","quant-lesson-body");
    lesson.teach.forEach((p)=>body.appendChild(make("p","quant-note-text",p)));
    body.appendChild(make("div","quant-solution-label","Worked examples")); body.appendChild(qaList(lesson.worked,"Show the solution"));
    body.appendChild(make("div","quant-solution-label","Exercises: try each before opening the answer")); body.appendChild(qaList(lesson.exercises,"Show the answer"));
    card.appendChild(body); mount.appendChild(card);
  });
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
    const solution=index===0?QUANT_LAB_SOLUTIONS[topicId]:null;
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
  const topic=topicById.get(id); if(!topic) return; activeId=id; activeGroup=QUANT_TRADING_GROUPS.find((group)=>group.title===topic.group)?.id||null; overview.hidden=true; stageDetail.hidden=true; detail.hidden=false;
  $("back-to-stage").textContent=openedFromCareerTrack ? "← Back to career plan" : "← Back to stage topics";
  $("topic-stage").textContent=topic.group; $("topic-index").textContent="";
  $("topic-title").textContent=topic.title; $("topic-summary").textContent=topic.summary; $("topic-objective").textContent=topic.objective; $("topic-focus").textContent=topic.focus; $("topic-prerequisites").textContent=topic.prerequisites;
  const list=$("topic-concepts"); list.replaceChildren(); topic.concepts.forEach((concept)=>list.appendChild(make("li","",concept)));
  renderMathTopic(id); renderCurriculum(id); renderResources(id); renderNotes(id); renderLabs(id);
  const index=QUANT_TRADING_TOPICS.indexOf(topic); $("previous-topic").disabled=index===0; $("next-topic").disabled=index===QUANT_TRADING_TOPICS.length-1;
  renderNavigation(search.value); if(updateHash) history.replaceState(null,"","#"+topic.id);
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
function openCareerTopic(topicId){
  if(!topicById.has(topicId)) return;
  openedFromCareerTrack=true; careerFocus.hidden=true; overview.hidden=true; stageDetail.hidden=true;
  careerSidebar.hidden=true; careerShell.classList.add("quant-shell--career-focus");
  history.replaceState(null,"","#"+topicId); selectTopic(topicId,false);
}
function openCareerLibrary(){
  openedFromCareerTrack=false; careerFocus.hidden=true; careerSidebar.hidden=false; careerShell.classList.remove("quant-shell--career-focus");
  stageDetail.hidden=true; detail.hidden=true; overview.hidden=false; history.replaceState(null,"","#library");
  overview.scrollIntoView({behavior:"smooth",block:"start"});
}
function returnToCareerTrack(){
  openedFromCareerTrack=false; activeId=null; activeGroup=null; detail.hidden=true; stageDetail.hidden=true; overview.hidden=true;
  careerSidebar.hidden=true; careerShell.classList.add("quant-shell--career-focus"); careerFocus.hidden=false;
  history.replaceState(null,"",location.pathname); careerFocus.scrollIntoView({behavior:"smooth",block:"start"});
}

function renderCareerStudySchedule() {
  const mount = $("career-study-schedule");
  mount.replaceChildren();
  for (const [label, plan] of [["Holiday period", QUANT_CAREER_TRACK.studySchedule.holiday], ["Semester period", QUANT_CAREER_TRACK.studySchedule.semester]]) {
    const row = make("article", "quant-career-routine-row");
    row.append(make("strong", "", label + " · " + plan.total));
    row.append(make("p", "", "Degree / CGPA work: " + plan.degree + ". Quant preparation: " + plan.quant + ". These are total self-study allocations; exams and lab deadlines may require shifting time back to the degree."));
    mount.appendChild(row);
  }
}
function renderCareerAdvancedMath() {
  const mount = $("career-advanced-math");
  mount.replaceChildren();
  mount.appendChild(make("p", "quant-career-note", QUANT_CAREER_TRACK.advancedMathExtension.note));
  const list = make("ol", "quant-career-tasks");
  QUANT_CAREER_TRACK.advancedMathExtension.order.forEach((name) => list.appendChild(make("li", "", name)));
  mount.appendChild(list);
  const links = make("div", "quant-career-related");
  QUANT_CAREER_TRACK.advancedMathExtension.topics.forEach((id) => {
    const topic = topicById.get(id);
    if (!topic) return;
    const button = make("button", "quant-career-topic", topic.title);
    button.type = "button";
    button.addEventListener("click", () => openCareerTopic(id));
    links.appendChild(button);
  });
  mount.appendChild(links);
}
function renderCareerEvidence() {
  const mount = $("career-role-evidence");
  mount.replaceChildren();
  QUANT_CAREER_TRACK.careerEvidence.forEach((item) => {
    const article = make("article", "quant-career-alternative");
    const title = make("a", "", item.title);
    title.href = item.url;
    title.target = "_blank";
    title.rel = "noopener noreferrer";
    article.append(title, make("p", "", item.evidence));
    if (item.application) article.appendChild(make("p", "quant-career-note", item.application));
    mount.appendChild(article);
  });
}
function renderCareerTrack(){
  const mount=$("career-stage-list"); mount.replaceChildren();
  QUANT_CAREER_TRACK.stages.forEach((stage,index)=>{
    const card=make("details","quant-career-stage");
    if(index===0) card.open=true;
    const summary=make("summary","");
    summary.append(
      make("span","quant-career-stage-number",String(index+1).padStart(2,"0")),
      make("strong","",stage.title),
      make("span","quant-resource-type",stage.duration)
    );
    card.appendChild(summary);
    card.appendChild(make("p","quant-career-stage-why",stage.why));

    if(stage.id!=="probability"){
      const action=make("button","quant-career-stage-action",stage.actionLabel);
      action.type="button";
      action.addEventListener("click",()=>openCareerTopic(stage.topicAction));
      card.appendChild(action);
    }

    const more=make("details","quant-career-extra quant-career-stage-more");
    more.appendChild(make("summary","","Requirements, practice and readiness gate"));
    const tasks=make("ol","quant-career-tasks");
    stage.tasks.forEach((task)=>tasks.appendChild(make("li","",task)));
    more.appendChild(tasks);
    const gate=make("div","quant-career-gate");
    gate.append(make("strong","","Readiness gate"),make("p","",stage.gate));
    more.appendChild(gate);

    const readyButton=make("button","quant-career-stage-action","Mark self-check complete");
    readyButton.type="button";
    readyButton.dataset.careerStageReady=stage.id;
    readyButton.addEventListener("click",()=>toggleCareerStageReady(stage.id));
    more.appendChild(readyButton);

    if(stage.topics&&stage.topics.length){
      const related=make("div","quant-career-related");
      related.appendChild(make("span","quant-career-related-label","Related subjects"));
      stage.topics.forEach((topicId)=>{
        const topic=topicById.get(topicId);
        if(!topic)return;
        if(topicId==="probability"){
          const link=make("a","quant-career-topic",topic.title);
          link.href="../probability/studies/";
          related.appendChild(link);
        }else{
          const button=make("button","quant-career-topic",topic.title);
          button.type="button";
          button.addEventListener("click",()=>openCareerTopic(topicId));
          related.appendChild(button);
        }
      });
      more.appendChild(related);
    }
    if(stage.study&&stage.study.length){
      const links=make("div","quant-career-study-links");
      stage.study.forEach((resource)=>{
        const a=make("a","",resource.label);
        a.href=resource.href;
        a.target="_blank";
        a.rel="noopener noreferrer";
        links.appendChild(a);
      });
      more.appendChild(links);
    }
    if(stage.caveat) more.appendChild(make("p","quant-career-note",stage.caveat));
    card.appendChild(more);
    mount.appendChild(card);
  });
  renderCareerStudySchedule();
  renderCareerAdvancedMath();
  renderCareerEvidence();
  const routine=$("career-weekly-routine");routine.replaceChildren();
  QUANT_CAREER_TRACK.weeklyRoutine.forEach((item)=>{
    const row=make("div","quant-career-routine-row");
    row.append(make("strong","",item.time+" · "+item.label),make("p","",item.detail));
    routine.appendChild(row);
  });
  const alternatives=$("career-alternatives");alternatives.replaceChildren();
  QUANT_CAREER_TRACK.alternatives.forEach((item)=>{
    const row=make("article","quant-career-alternative");
    row.append(make("h4","",item.title),make("p","",item.when));
    if(item.note)row.appendChild(make("p","quant-career-note",item.note));
    alternatives.appendChild(row);
  });
  updateCareerProgressUI();
}
function renderCareerDiagnostic(){
  const form=$("career-diagnostic"),mount=$("career-diagnostic-questions");mount.replaceChildren();
  QUANT_CAREER_DIAGNOSTIC.forEach((question,index)=>{
    const field=make("fieldset","quant-diagnostic-question");const legend=make("legend","",String(index+1)+". "+question.question);field.appendChild(legend);
    question.options.forEach((option,optionIndex)=>{const label=make("label","quant-diagnostic-option");const input=make("input","");input.type="radio";input.name=question.id;input.value=String(optionIndex);input.required=true;label.append(input,make("span","",option));field.appendChild(label);});
    mount.appendChild(field);
  });
  const start=$("career-start-diagnostic");start.addEventListener("click",()=>{form.hidden=!form.hidden;start.textContent=form.hidden?"Optional baseline check":"Hide baseline check";if(!form.hidden)form.scrollIntoView({behavior:"smooth",block:"start"});});
  $("career-cancel-diagnostic").addEventListener("click",()=>{form.hidden=true;start.textContent="Optional baseline check";});
  form.addEventListener("submit",(event)=>{event.preventDefault();if(!form.reportValidity())return;scoreCareerDiagnostic();});
}
function scoreCareerDiagnostic(){
  const scores={probability:0,coding:0,statistics:0,markets:0};
  for(const question of QUANT_CAREER_DIAGNOSTIC){const selected=document.querySelector('input[name="'+question.id+'"]:checked');if(selected&&Number(selected.value)===question.answer)scores[question.domain]++;}
  const order=["probability","coding","statistics","markets"];
  const lowest=order.slice().sort((a,b)=>scores[a]-scores[b]||order.indexOf(a)-order.indexOf(b))[0];
  const weak=scores[lowest]<2;const focus=weak?lowest:"probability";
  const recommendation={probability:{topic:"probability",title:"Probability and expected-value reasoning",detail:"Use the canonical Probability course, then practise timed conditional-probability and expected-value problems."},coding:{topic:"python",title:"Python and algorithmic problem solving",detail:"Build fluency with Python data structures and small tested data tasks; continue structured problem practice in Road to Red."},statistics:{topic:"statistics",title:"Statistics and research validation",detail:"Work through the trading statistics course: estimation, uncertainty, hypothesis tests, multiple testing and leakage-safe strategy evaluation."},markets:{topic:"market-microstructure",title:"Market microstructure and market making",detail:"Start with order books, price-time priority, queue position, fills, adverse selection and inventory-aware quotes."}}[focus];
  const results=$("career-diagnostic-results");results.replaceChildren();results.hidden=false;
  results.appendChild(make("div","quant-section-kicker","YOUR STUDY PRIORITY"));results.appendChild(make("h3","",weak?"Strengthen this area first":"Start with the core probability sequence"));
  const grid=make("div","quant-career-score-grid");order.forEach((domain)=>{const cell=make("div","quant-career-score");cell.append(make("strong","",domain==="markets"?"Market mechanics":domain[0].toUpperCase()+domain.slice(1)),make("span","",scores[domain]+" / 3"));grid.appendChild(cell);});results.appendChild(grid);
  results.appendChild(make("p","quant-career-stage-why",recommendation.detail));
  results.appendChild(make("p","quant-career-note","This short check is only a starting signal. It does not measure interview readiness, and the score is not saved or treated as learner mastery."));
  const review=make("details","quant-career-review");
  review.appendChild(make("summary","","Review your answers and explanations"));
  const reviewList=make("ol","quant-career-tasks");
  for(const question of QUANT_CAREER_DIAGNOSTIC){
    const selected=document.querySelector('input[name="'+question.id+'"]:checked');
    const row=make("li","");
    row.appendChild(make("strong","",question.question));
    row.appendChild(make("p","", "Your answer: "+(selected?question.options[Number(selected.value)]:"Not answered")+" · Correct: "+question.options[question.answer]));
    row.appendChild(make("p","",question.explanation));
    reviewList.appendChild(row);
  }
  review.appendChild(reviewList); results.appendChild(review);
  const action=make("button","quant-primary","Open the recommended focus");action.type="button";
  if(recommendation.topic==="probability")action.addEventListener("click",()=>window.open("../probability/studies/","_blank","noopener,noreferrer"));else action.addEventListener("click",()=>openCareerTopic(recommendation.topic));
  results.appendChild(action);results.scrollIntoView({behavior:"smooth",block:"start"});
}
search.addEventListener("input",()=>renderNavigation(search.value));
$("back-to-stages").addEventListener("click",()=>{activeGroup=null;activeId=null;stageDetail.hidden=true;detail.hidden=true;overview.hidden=false;history.replaceState(null,"",location.pathname);});
$("back-to-stage").addEventListener("click",()=>{if(openedFromCareerTrack){returnToCareerTrack();}else if(activeGroup) selectStage(activeGroup);else {detail.hidden=true;overview.hidden=false;}});
$("previous-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i>0)selectTopic(QUANT_TRADING_TOPICS[i-1].id);});
$("career-open-library").addEventListener("click",openCareerLibrary);
$("back-to-career").addEventListener("click",returnToCareerTrack);
$("next-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i<QUANT_TRADING_TOPICS.length-1)selectTopic(QUANT_TRADING_TOPICS[i+1].id);});
window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(topicById.has(id)){if(!openedFromCareerTrack){careerFocus.hidden=true;careerSidebar.hidden=false;careerShell.classList.remove("quant-shell--career-focus");}selectTopic(id,false);}else if(id.startsWith("stage-")){const groupId=id.slice(6);if(QUANT_TRADING_GROUPS.some((group)=>group.id===groupId))selectStage(groupId);}
else if(id==="library"){careerFocus.hidden=true;careerSidebar.hidden=false;careerShell.classList.remove("quant-shell--career-focus");activeId=null;activeGroup=null;detail.hidden=true;stageDetail.hidden=true;overview.hidden=false;renderNavigation(search.value);}
else if(!id){activeId=null;activeGroup=null;openedFromCareerTrack=false;detail.hidden=true;stageDetail.hidden=true;overview.hidden=true;careerFocus.hidden=false;careerSidebar.hidden=true;careerShell.classList.add("quant-shell--career-focus");renderNavigation(search.value);}});
renderOverview(); renderNavigation(); renderCareerTrack(); renderCareerDiagnostic();
window.addEventListener("limitless:cloud-sync-hydrated", updateCareerProgressUI);
window.addEventListener("limitless:cloud-sync-status", updateCareerProgressUI);
window.addEventListener("storage", (event) => { if (event.key === "limitless.quant.career-track.v1") updateCareerProgressUI(); }); const initial=location.hash.slice(1); if(topicById.has(initial)){careerFocus.hidden=true;careerSidebar.hidden=false;careerShell.classList.remove("quant-shell--career-focus");selectTopic(initial,false);} else if(initial.startsWith("stage-")){careerFocus.hidden=true;careerSidebar.hidden=false;careerShell.classList.remove("quant-shell--career-focus");selectStage(initial.slice(6));} else if(initial==="library"){careerFocus.hidden=true;careerSidebar.hidden=false;careerShell.classList.remove("quant-shell--career-focus");overview.hidden=false;} else {careerFocus.hidden=false;careerSidebar.hidden=true;careerShell.classList.add("quant-shell--career-focus");overview.hidden=true;}
