export const HUMANITIES_NODES=[
{id:"question:forests-and-people",type:"question",title:"How do forests shape human life?",summary:"A question-led entry point into ecology, livelihoods, economies, governance and history.",aliases:["forests and people"],disciplines:["ecology","geography","economics","history","political-science"],status:"draft"},
{id:"entity:mountain-forest-tree",type:"natural_entity",title:"A tree in a mountain forest",summary:"Illustrative natural-entity starting point. Select and research a specific species before publishing factual claims.",aliases:["mountain tree"],disciplines:["botany","ecology","geography"],status:"draft"},
{id:"concept:forest-ecosystem",type:"concept",title:"Forest ecosystems",summary:"Forests can be studied as interacting ecological systems; detailed lessons and evidence are pending.",aliases:["forest ecology"],disciplines:["ecology","geography","forestry"],status:"draft"},
{id:"place:mountain-region",type:"place",title:"Mountain regions",summary:"A geographic entry point for studying terrain, climate, settlements and resource use.",aliases:["mountains"],disciplines:["geography","geology","climatology"],status:"draft"},
{id:"concept:local-livelihoods",type:"concept",title:"Local livelihoods",summary:"An entry point for examining how people make a living within environmental and institutional settings.",aliases:["livelihoods"],disciplines:["economics","anthropology","sociology"],status:"draft"},
{id:"concept:timber-economy",type:"concept",title:"Timber, markets and work",summary:"A candidate topic connecting forest resources with labour, markets, transport and material demand.",aliases:["timber economy"],disciplines:["economics","history","forestry"],status:"draft"},
{id:"concept:resource-governance",type:"concept",title:"Resource governance",summary:"An entry point for studying ownership, access, regulation, institutions and conservation.",aliases:["forest governance","resource ownership"],disciplines:["political-science","law","economics"],status:"draft"},
{id:"event:forest-policy-history",type:"historical_event",title:"Historical forest policy",summary:"A historical entry point. Specific laws, dates, institutions and effects require sources.",aliases:["forest policy history"],disciplines:["history","political-science"],status:"draft"},
{id:"concept:mountain-architecture",type:"concept",title:"Mountain architecture and materials",summary:"Investigate how climate, terrain, materials, technology and local practice shape buildings.",aliases:["mountain houses"],disciplines:["architecture","engineering","geography","anthropology"],status:"draft"},
{id:"discipline:ecology",type:"discipline",title:"Ecology",summary:"A field for studying relationships among organisms and their environments.",aliases:["ecological science"],disciplines:["ecology"],status:"draft"}
];
export const HUMANITIES_RELATIONSHIPS=[
["question:forests-and-people","concept:forest-ecosystem","A question-led route can begin with forest ecosystems."],
["question:forests-and-people","concept:local-livelihoods","A question-led route can examine how forests intersect with livelihoods."],
["entity:mountain-forest-tree","concept:forest-ecosystem","A selected tree species can be studied in its ecological context."],
["entity:mountain-forest-tree","place:mountain-region","A species-specific distribution claim must be established before publication."],
["concept:forest-ecosystem","discipline:ecology","Ecology provides methods and concepts for studying ecosystems."],
["place:mountain-region","concept:mountain-architecture","A place-led investigation can examine settlement and building contexts."],
["concept:local-livelihoods","concept:timber-economy","A livelihoods investigation may examine resource-related work and markets."],
["concept:timber-economy","concept:resource-governance","A resource-economy investigation may examine ownership and regulation."],
["event:forest-policy-history","concept:resource-governance","Historical policy can be examined through institutions, access and governance."],
["event:forest-policy-history","concept:timber-economy","Historical policy can be investigated alongside resource demand and markets."],
["concept:mountain-architecture","entity:mountain-forest-tree","A materials investigation may identify locally used species after evidence review."]
].map(([from,to,summary],i)=>({id:"edge:humanities-prototype-"+String(i+1).padStart(2,"0"),from,to,type:"related_to",directionality:"symmetric",forwardLabel:"Potential connection",inverseLabel:"Potential connection",summary,evidence:[],status:"draft"}));
export const HUMANITIES_STARTING_POINTS=[
{id:"question:forests-and-people",label:"Start with a question",kind:"Question",symbol:"?"},
{id:"entity:mountain-forest-tree",label:"Start with a natural entity",kind:"Natural world",symbol:"♧"},
{id:"place:mountain-region",label:"Start with a place",kind:"Geography",symbol:"⌖"},
{id:"event:forest-policy-history",label:"Start with history",kind:"History",symbol:"◷"},
{id:"concept:local-livelihoods",label:"Start with economics and society",kind:"Society",symbol:"⇄"},
{id:"discipline:ecology",label:"Start with a discipline",kind:"Discipline",symbol:"⌘"}
];
export const HUMANITIES_KNOWLEDGE_GRAPH={version:1,nodes:HUMANITIES_NODES,relationships:HUMANITIES_RELATIONSHIPS};
