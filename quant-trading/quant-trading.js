import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";
import { LESSON_CHAPTERS } from "./lesson-chapters.mjs";
import { CHAPTERS } from "./library-manifest.mjs";
import { groupQuantMathReferences } from "./math-links.mjs";
import { STEPS, PLAN_KEY, completedSteps, nextStep } from "./jane-street-plan.mjs";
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
// Only subjects with something to study are listed. Each line says what it is for.
const CORE=[
  ["quant-interview-prep","Interview practice","How to attack a question and explain your answer."],
  ["probability","Probability","The base for almost every interview question.","../probability/studies/"],
  ["combinatorics","Counting","How many ways something can happen.","../combinatorics/"],
  ["game-theory","Game theory","Deciding when someone else is deciding too.","../game-theory/"],
  ["market-making","Market making","Quoting a buy price and a sell price."],
  ["position-sizing-kelly","Bet sizing","How much to risk when the odds favour you."],
  ["python","Python","The coding you need for data questions."],
  ["statistics","Statistics","What a sample can and cannot tell you."],
];
function subjectRow(title,note,href){
  const item=make("li",""), link=make("a","quant-subject"); link.href=href;
  link.append(make("strong","",title),make("span","",note)); item.appendChild(link); return item;
}
function renderOverview(){
  const mount=$("stage-cards"); mount.replaceChildren();
  const core=make("ul","quant-subjects");
  for(const [id,title,note,href] of CORE) core.appendChild(subjectRow(title,note,href||"#"+id));
  const rest=QUANT_TRADING_TOPICS.filter((topic)=>QUANT_CURRICULUM[topic.id]&&!CORE.some(([id])=>id===topic.id));
  const other=make("details","quant-other"), list=make("ul","quant-subjects");
  other.appendChild(make("summary","","Other quant subjects, not needed for Jane Street yet ("+rest.length+")"));
  for(const topic of rest) list.appendChild(subjectRow(topic.title,topic.summary,"#"+topic.id));
  other.appendChild(list); mount.append(core,other);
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
function renderCurriculum(topicId){
  const mount=$("topic-curriculum"); mount.replaceChildren();
  const course=QUANT_CURRICULUM[topicId]; if(!course){mount.hidden=true;return;}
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
  history.replaceState(null,"",location.pathname+hash); renderProgress();
}
function renderProgress(){
  const done=completedSteps({getItem:(key)=>window.localStorage.getItem(key)});
  const count=STEPS.filter((step)=>done.has(step.id)).length, next=nextStep(done);
  $("prep-progress").max=STEPS.length; $("prep-progress").value=count;
  $("prep-count").textContent=count+" of "+STEPS.length+" steps done.";
  $("prep-next").textContent=next?"Your next lesson: "+next.title:"Every step is done.";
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
window.addEventListener("pageshow",renderProgress);
window.addEventListener("limitless:cloud-sync-hydrated",renderProgress);
window.addEventListener("storage",(event)=>{if(event.key===PLAN_KEY)renderProgress();});
renderOverview(); renderNavigation(); route();
// Deep link to one lesson: index.html?lesson=N#topic (used by the Jane Street plan).
const lessonParam = new URLSearchParams(location.search).get("lesson");
if (lessonParam !== null && topicById.has(location.hash.slice(1))) {
  const cards = document.querySelectorAll("#topic-curriculum details.quant-lesson:not(.quant-about)");
  const wanted = cards[Number(lessonParam)];
  if (wanted) { cards.forEach((card) => { card.open = card === wanted; }); wanted.scrollIntoView({ block: "start" }); }
}
