import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
const $ = (id) => document.getElementById(id);
const nav = $("topic-navigation"), search = $("topic-search"), overview = $("quant-overview"), detail = $("topic-detail");
let activeId = null;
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
      button.append(symbol,make("span","",topic.title),make("span","quant-topic-tab-number",String(QUANT_TRADING_TOPICS.indexOf(topic)+1).padStart(2,"0")));
      button.addEventListener("click",()=>selectTopic(topic.id)); section.appendChild(button); visible++;
    }
    nav.appendChild(section);
  }
  if(!visible) nav.appendChild(make("p","quant-empty","No topics match this search."));
}
function renderOverview(){
  const mount=$("stage-cards"); mount.replaceChildren();
  QUANT_TRADING_GROUPS.forEach((group,index)=>{
    const items=QUANT_TRADING_TOPICS.filter((topic)=>topic.group===group.title); const button=make("button","quant-stage-card"); button.type="button";
    button.append(make("span","", "STAGE "+String(index+1).padStart(2,"0")),make("h3","",group.title),make("p","",group.note),make("small","",items.length+" topics · "+items[0].title+" → "+items[items.length-1].title));
    button.addEventListener("click",()=>selectTopic(items[0].id)); mount.appendChild(button);
  });
}
function selectTopic(id,updateHash=true){
  const topic=topicById.get(id); if(!topic) return; activeId=id; overview.hidden=true; detail.hidden=false;
  $("topic-stage").textContent=topic.group; $("topic-index").textContent="TOPIC "+String(QUANT_TRADING_TOPICS.indexOf(topic)+1).padStart(2,"0")+" OF "+QUANT_TRADING_TOPICS.length;
  $("topic-title").textContent=topic.title; $("topic-summary").textContent=topic.summary; $("topic-objective").textContent=topic.objective; $("topic-focus").textContent=topic.focus; $("topic-prerequisites").textContent=topic.prerequisites;
  const list=$("topic-concepts"); list.replaceChildren(); topic.concepts.forEach((concept)=>list.appendChild(make("li","",concept)));
  const index=QUANT_TRADING_TOPICS.indexOf(topic); $("previous-topic").disabled=index===0; $("next-topic").disabled=index===QUANT_TRADING_TOPICS.length-1;
  renderNavigation(search.value); if(updateHash) history.replaceState(null,"","#"+topic.id);
  detail.scrollIntoView({behavior:"smooth",block:"start"});
}
search.addEventListener("input",()=>renderNavigation(search.value));
$("previous-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i>0)selectTopic(QUANT_TRADING_TOPICS[i-1].id);});
$("next-topic").addEventListener("click",()=>{const i=QUANT_TRADING_TOPICS.findIndex((topic)=>topic.id===activeId);if(i<QUANT_TRADING_TOPICS.length-1)selectTopic(QUANT_TRADING_TOPICS[i+1].id);});
window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(topicById.has(id))selectTopic(id,false);else if(!id){activeId=null;detail.hidden=true;overview.hidden=false;renderNavigation(search.value);}});
renderOverview(); renderNavigation(); const initial=location.hash.slice(1); if(topicById.has(initial)) selectTopic(initial,false);
