import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TOPIC_LABS } from "./labs.mjs";
import { QUANT_LAB_SOLUTIONS } from "./solutions.mjs";
import { QUANT_TOPIC_NOTES } from "./notes.mjs";
import { QUANT_CURRICULUM } from "./curriculum.mjs";

const $ = (id) => document.getElementById(id);
const nav = $("topic-navigation"), search = $("topic-search"), overview = $("quant-overview"), stageDetail = $("stage-detail"), detail = $("topic-detail");
let activeId = null, activeGroup = null;
const topicById = new Map(QUANT_TRADING_TOPICS.map((topic) => [topic.id, topic]));
function make(tag, className, text) { const node=document.createElement(tag); if(className) node.className=className; if(text!==undefined) node.textContent=text; return node; }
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
  const groups=new Map();
  for(const id of topicIds) for(const reference of (referenceMap[id]||[])){
    const key=reference.ownerDisciplineId;
    if(!groups.has(key)) groups.set(key,{
      ownerDisciplineId:reference.ownerDisciplineId,
      ownerTitle:reference.ownerTitle,
      curriculumReadiness:reference.curriculumReadiness,
      links:[],
      usageNotes:[],
    });
    const group=groups.get(key);
    if(!group.links.some((link)=>link.canonicalContentId===reference.canonicalContentId)){
      group.links.push({
        canonicalContentId:reference.canonicalContentId,
        label:reference.label||reference.canonicalContentId,
        route:reference.route,
        purpose:reference.purpose,
      });
    }
    if(reference.usageNote&&!group.usageNotes.includes(reference.usageNote)) group.usageNotes.push(reference.usageNote);
  }
  return [...groups.values()];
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
      entry.append(make("span","quant-math-purpose",purposeLabels[reference.purpose]||"REFERENCE"));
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
  activeGroup=groupId; activeId=null; overview.hidden=true; detail.hidden=true; stageDetail.hidden=false; renderNavigation(search.value);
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
function renderCurriculum(topicId){
  const mount=$("topic-curriculum"); mount.replaceChildren();
  const course=QUANT_CURRICULUM[topicId]; if(!course){mount.hidden=true;return;}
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
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","STUDY NOTES"),make("h3","",note.title)); heading.appendChild(text); mount.appendChild(heading);
  mount.appendChild(make("p","quant-resource-use",note.intro));
  note.sections.forEach((section)=>{
    const card=make("article","quant-lab quant-note"); card.appendChild(make("strong","quant-lab-title",section.title));
    (section.text||[]).forEach((paragraph)=>card.appendChild(make("p","quant-note-text",paragraph)));
    if(section.points&&section.points.length){const list=make("ul","quant-lab-tasks"); section.points.forEach((point)=>list.appendChild(make("li","",point))); card.appendChild(list);}
    mount.appendChild(card);
  });
  const closes=make("div","quant-lab-check"); closes.append(make("strong","","What these notes close"),make("p","",note.closes)); mount.appendChild(closes);
}
function renderLabs(topicId){
  const mount=$("topic-labs"); mount.replaceChildren();
  const labs=QUANT_TOPIC_LABS[topicId]; if(!labs||!labs.length){mount.hidden=true;return;}
  mount.hidden=false;
  const heading=make("div","quant-resource-heading"); const text=make("div","");
  text.append(make("div","quant-section-kicker","ORIGINAL LIMITLESS MATERIAL"),make("h3","","Labs and problem sets"));
  heading.appendChild(text); mount.appendChild(heading);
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
    mount.appendChild(card);
  });
}
function renderResources(topicId){
  const mount=$("topic-resources"); mount.replaceChildren();
  const resource=QUANT_TOPIC_RESOURCES[topicId];
  if(!resource){mount.appendChild(make("p","quant-resource-use","Explore this topic through its explanations and practical work."));return;}
  const header=make("div","quant-resource-heading");
  const heading=make("div","");
  heading.append(make("div","quant-section-kicker","DIRECT LEARNING MATERIAL"),make("h3","","Resources and how to use them"));
  header.append(heading); mount.appendChild(header);
  const list=make("div","quant-resource-list");
  resource.items.forEach((item,index)=>{
    const card=make("article","quant-resource-item");
    const top=make("div","quant-resource-item-top");
    const title=make("a","quant-resource-link",item.title); title.href=item.url; title.target="_blank"; title.rel="noopener noreferrer";
    const type=make("span","quant-resource-type",item.type);
    top.append(title,type);
    card.append(top,make("p","quant-resource-use",item.use));
    list.appendChild(card);
  });
  mount.appendChild(list);

}
function selectTopic(id,updateHash=true){
  const topic=topicById.get(id); if(!topic) return; activeId=id; activeGroup=QUANT_TRADING_GROUPS.find((group)=>group.title===topic.group)?.id||null; overview.hidden=true; stageDetail.hidden=true; detail.hidden=false;
  $("topic-stage").textContent=topic.group; $("topic-index").textContent="";
  $("topic-title").textContent=topic.title; $("topic-summary").textContent=topic.summary; $("topic-objective").textContent=topic.objective; $("topic-focus").textContent=topic.focus; $("topic-prerequisites").textContent=topic.prerequisites;
  const list=$("topic-concepts"); list.replaceChildren(); topic.concepts.forEach((concept)=>list.appendChild(make("li","",concept)));
  renderMathTopic(id); renderCurriculum(id); renderResources(id); renderNotes(id); renderLabs(id);
  const index=QUANT_TRADING_TOPICS.indexOf(topic); $("previous-topic").disabled=index===0; $("next-topic").disabled=index===QUANT_TRADING_TOPICS.length-1;
  renderNavigation(search.value); if(updateHash) history.replaceState(null,"","#"+topic.id);
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
search.addEventListener("input",()=>renderNavigation(search.value));
$("back-to-stages").addEventListener("click",()=>{activeGroup=null;activeId=null;stageDetail.hidden=true;detail.hidden=true;overview.hidden=false;history.replaceState(null,"",location.pathname);});
$("back-to-stage").addEventListener("click",()=>{if(activeGroup) selectStage(activeGroup);else {detail.hidden=true;overview.hidden=false;}});
$("previous-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i>0)selectTopic(QUANT_TRADING_TOPICS[i-1].id);});
$("next-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i<QUANT_TRADING_TOPICS.length-1)selectTopic(QUANT_TRADING_TOPICS[i+1].id);});
window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(topicById.has(id))selectTopic(id,false);else if(id.startsWith("stage-")){const groupId=id.slice(6);if(QUANT_TRADING_GROUPS.some((group)=>group.id===groupId))selectStage(groupId);}
else if(!id){activeId=null;activeGroup=null;detail.hidden=true;stageDetail.hidden=true;overview.hidden=false;renderNavigation(search.value);}});
renderOverview(); renderNavigation(); const initial=location.hash.slice(1); if(topicById.has(initial)) selectTopic(initial,false); else if(initial.startsWith("stage-")) selectStage(initial.slice(6));
