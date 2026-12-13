import {HUMANITIES_NODES,HUMANITIES_STARTING_POINTS} from "./graph/graph-data.mjs";
import type {StudyDisciplineRegistration} from "../shared/studies/contracts";
/** Draft knowledge anchors only; no assessment or learner-progress capability is claimed. */
export const HUMANITIES_STUDIES_REGISTRATION={
 descriptor:{id:"humanities",title:"Humanities",description:"An interconnected study of societies, environments, places, institutions and ideas, navigable from multiple starting points.",route:"/humanities",status:"active",capabilities:["theory"]},
 content:[{id:"humanities-course",disciplineId:"humanities",kind:"course",title:"Humanities Knowledge Explorer",description:"Explore concepts and candidate connections across history, geography, economics, political science and related disciplines.",route:"/",symbol:"◎",capabilities:["theory"]},...HUMANITIES_NODES.map(node=>({id:node.id,disciplineId:"humanities",kind:"topic" as const,title:node.title,description:node.summary,parentId:"humanities-course",capabilities:["theory"] as const}))],
 pathways:HUMANITIES_STARTING_POINTS.map(point=>({id:"humanities-entry-"+point.id.replace(/[^a-z0-9]+/gi,"-").toLowerCase(),disciplineId:"humanities",title:point.label,description:"A starting point in the shared knowledge network; follow evidence-reviewed connections as the curriculum expands.",sequenceLabel:"Start here",contentIds:[point.id]}))
} satisfies StudyDisciplineRegistration;
