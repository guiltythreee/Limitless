import {HUMANITIES_KNOWLEDGE_GRAPH,HUMANITIES_STARTING_POINTS} from "./graph/graph-data.mjs";
import {getNode,getConnections,searchNodes} from "./graph/knowledge-graph.mjs";
const $=id=>document.getElementById(id);
const publishedNodes=HUMANITIES_KNOWLEDGE_GRAPH.nodes.filter(node=>node.status==="published");
const publishedIds=new Set(publishedNodes.map(node=>node.id));
const publishedGraph={...HUMANITIES_KNOWLEDGE_GRAPH,nodes:publishedNodes,relationships:HUMANITIES_KNOWLEDGE_GRAPH.relationships.filter(edge=>edge.status==="published"&&publishedIds.has(edge.from)&&publishedIds.has(edge.to))};
const startingPoints=HUMANITIES_STARTING_POINTS.filter(point=>publishedIds.has(point.id));
const entryMount=$("hm-entry-grid"),nodeMount=$("hm-node-list"),connectionMount=$("hm-connections"),searchInput=$("hm-search");
const initialHash=(()=>{try{return decodeURIComponent(location.hash.slice(1));}catch{return "";}})();
let activeNodeId=getNode(initialHash,publishedGraph)?initialHash:(startingPoints[0]?.id??publishedNodes[0]?.id??null);
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function selectNode(id){const n=getNode(id,publishedGraph);if(!n)return;activeNodeId=id;history.replaceState(null,"",location.pathname+"#"+encodeURIComponent(id));$("hm-detail-title").textContent=n.title;$("hm-detail-summary").textContent=n.summary;$("hm-detail-type").textContent=n.type.replaceAll("_"," ");renderNodes(searchInput.value);renderConnections(id);}
function renderEntries(){entryMount.replaceChildren();for(const p of startingPoints){const b=el("button","hm-entry");b.type="button";b.append(el("span","hm-entry-symbol",p.symbol),el("small","",p.kind),el("strong","",p.label));b.addEventListener("click",()=>selectNode(p.id));entryMount.append(b);}}
function renderNodes(q=""){const matches=q.trim()?searchNodes(q,publishedGraph):publishedNodes;nodeMount.replaceChildren();if(!matches.length){nodeMount.append(el("p","hm-empty","No matching ideas. Try another term or starting point."));return;}for(const n of matches){const b=el("button","hm-node-button");b.type="button";b.setAttribute("aria-current",String(n.id===activeNodeId));b.append(el("strong","",n.title),el("small","",n.type.replaceAll("_"," ")));b.addEventListener("click",()=>selectNode(n.id));nodeMount.append(b);}}
function renderConnections(id){const links=getConnections(id,{},publishedGraph);connectionMount.replaceChildren();if(!links.length){connectionMount.append(el("p","hm-empty","There are no related ideas here yet."));return;}for(const c of links){const b=el("button","hm-connection");b.type="button";b.append(el("strong","",c.node.title),el("small","",c.label));b.addEventListener("click",()=>selectNode(c.node.id));connectionMount.append(b);}}
if(publishedNodes.length){$("hm-empty-state").hidden=true;$("hm-exploration").hidden=false;$("hm-explorer-section").hidden=false;renderEntries();renderNodes();if(activeNodeId)selectNode(activeNodeId);searchInput.addEventListener("input",()=>renderNodes(searchInput.value));}
