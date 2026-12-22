import {HUMANITIES_KNOWLEDGE_GRAPH,HUMANITIES_STARTING_POINTS} from "./graph/graph-data.mjs";
import {getNode,getConnections,searchNodes} from "./graph/knowledge-graph.mjs";
const $=id=>document.getElementById(id);
const publishedGraphNodes=HUMANITIES_KNOWLEDGE_GRAPH.nodes.filter(node=>node.status==="published");
const publishedNodes=publishedGraphNodes.filter(node=>node.type!=="source");
const publishedIds=new Set(publishedGraphNodes.map(node=>node.id));
const publishedGraph={...HUMANITIES_KNOWLEDGE_GRAPH,nodes:publishedGraphNodes,relationships:HUMANITIES_KNOWLEDGE_GRAPH.relationships.filter(edge=>edge.status==="published"&&publishedIds.has(edge.from)&&publishedIds.has(edge.to))};
const startingPoints=HUMANITIES_STARTING_POINTS.filter(point=>publishedIds.has(point.id));
const entryMount=$("hm-entry-grid"),nodeMount=$("hm-node-list"),connectionMount=$("hm-connections"),searchInput=$("hm-search");
const fieldsMount=$("hm-detail-fields"),sourcesMount=$("hm-sources");
const initialHash=(()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return "";}})();
let activeNodeId=getNode(initialHash,publishedGraph)?initialHash:(startingPoints[0]?.id??publishedNodes[0]?.id??null);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function renderSources(node){
  sourcesMount.replaceChildren();
  const sources=(node.sourceRefs??[]).map(ref=>getNode(ref,publishedGraph)).filter(Boolean);
  if(!sources.length){sourcesMount.append(el("p","hm-empty","No reviewed source is attached to this idea yet."));return;}
  for(const source of sources){
    if(!source.url)continue;
    const a=el("a","hm-connection");
    a.href=source.url;
    a.target="_blank";
    a.rel="noopener noreferrer";
    a.append(el("strong","",source.title),el("small","",source.publisher+(source.publicationDate?" · "+source.publicationDate:"")));
    sourcesMount.append(a);
  }
}
function selectNode(id){
  const n=getNode(id,publishedGraph);if(!n||n.type==="source")return;
  activeNodeId=id;
  history.replaceState(null,"",location.pathname+"#"+encodeURIComponent(id));
  $("hm-detail-title").textContent=n.title;
  $("hm-detail-summary").textContent=n.summary;
  $("hm-detail-type").textContent=n.type.replaceAll("_"," ");
  const fields=(n.disciplines??[]).join(" · ");
  fieldsMount.hidden=!fields;
  fieldsMount.textContent=fields?"Connected fields: "+fields:"";
  renderSources(n);
  renderNodes(searchInput.value);
  renderConnections(id);
}
function renderEntries(){
  entryMount.replaceChildren();
  for(const p of startingPoints){
    const b=el("button","hm-entry");b.type="button";
    b.append(el("span","hm-entry-symbol",p.symbol),el("small","",p.kind),el("strong","",p.label));
    b.addEventListener("click",()=>selectNode(p.id));entryMount.append(b);
  }
}
function renderNodes(q=""){
  const matches=(q.trim()?searchNodes(q,publishedGraph):publishedNodes).filter(node=>node.type!=="source");
  nodeMount.replaceChildren();
  if(!matches.length){nodeMount.append(el("p","hm-empty","No matching ideas. Try another term or starting point."));return;}
  for(const n of matches){
    const b=el("button","hm-node-button");b.type="button";
    b.setAttribute("aria-current",String(n.id===activeNodeId));
    b.append(el("strong","",n.title),el("small","",n.type.replaceAll("_"," ")));
    b.addEventListener("click",()=>{selectNode(n.id);$("hm-browse").open=false;$("hm-detail-title").tabIndex=-1;$("hm-detail-title").focus();});
    nodeMount.append(b);
  }
}
function renderConnections(id){
  const links=getConnections(id,{},publishedGraph);
  connectionMount.replaceChildren();
  if(!links.length){connectionMount.append(el("p","hm-empty","There are no related ideas here yet."));return;}
  for(const c of links){
    const b=el("button","hm-connection");b.type="button";
    b.append(el("strong","",c.node.title),el("small","",c.label+" · "+c.summary));
    b.addEventListener("click",()=>selectNode(c.node.id));connectionMount.append(b);
  }
}
if(publishedNodes.length){
  $("hm-empty-state").hidden=true;
  $("hm-exploration").hidden=false;
  $("hm-explorer-section").hidden=false;
  renderEntries();renderNodes();
  if(activeNodeId)selectNode(activeNodeId);
  searchInput.addEventListener("input",()=>{renderNodes(searchInput.value);if(searchInput.value.trim())$("hm-browse").open=true;});
}
