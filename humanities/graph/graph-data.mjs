export const HUMANITIES_NODES = [
  {
    id: "question:forests-and-people", type: "question",
    title: "How do forests shape human life?",
    summary: "Explore how forest ecosystems connect to livelihoods, local economies and community governance.",
    aliases: ["forests and people", "forest and society"],
    disciplines: ["ecology", "geography", "economics", "political-science"],
    sourceRefs: ["source:un-desaforests", "source:unff-forest-ecosystem-services", "source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "entity:mountain-forest-tree", type: "natural_entity",
    title: "A tree in a mountain forest",
    summary: "Illustrative natural-entity starting point. Select and research a specific species before publishing factual claims.",
    aliases: ["mountain tree"], disciplines: ["botany", "ecology", "geography"], status: "draft"
  },
  {
    id: "concept:forest-ecosystem", type: "concept",
    title: "Forest ecosystems",
    summary: "Forests support biodiversity and store carbon. Healthy forests also help conserve soils, stabilize water flows and reduce some disaster risks.",
    aliases: ["forest ecology", "ecosystem services"],
    disciplines: ["ecology", "geography", "forestry", "climatology"],
    sourceRefs: ["source:un-desaforests", "source:unff-forest-ecosystem-services"],
    status: "published"
  },
  {
    id: "place:mountain-region", type: "place",
    title: "Mountain regions",
    summary: "A geographic entry point for studying terrain, climate, settlements and resource use.",
    aliases: ["mountains"], disciplines: ["geography", "geology", "climatology"], status: "draft"
  },
  {
    id: "concept:local-livelihoods", type: "concept",
    title: "Forest-based livelihoods",
    summary: "Communities draw food, fuel, fodder, medicine, materials and income from forests. The ways and degree of dependence vary by place and household.",
    aliases: ["livelihoods", "forest livelihoods"],
    disciplines: ["economics", "anthropology", "sociology", "geography"],
    sourceRefs: ["source:un-desaforests", "source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "concept:timber-economy", type: "concept",
    title: "Forest products and local economies",
    summary: "Timber and non-timber products can support jobs and household income. Some ecosystem benefits, however, are not fully reflected in market values.",
    aliases: ["timber economy", "forest products", "forest markets"],
    disciplines: ["economics", "forestry", "public-policy"],
    sourceRefs: ["source:unff-forest-ecosystem-services", "source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "concept:resource-governance", type: "concept",
    title: "Forest access and governance",
    summary: "Ownership, access and management rights shape who can use forest resources and can create incentives for conservation and sustainable management.",
    aliases: ["forest governance", "resource ownership", "forest tenure"],
    disciplines: ["political-science", "law", "economics", "public-policy"],
    sourceRefs: ["source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "event:forest-policy-history", type: "historical_event",
    title: "Historical forest policy",
    summary: "A historical entry point. Specific laws, dates, institutions and effects require sources.",
    aliases: ["forest policy history"], disciplines: ["history", "political-science"], status: "draft"
  },
  {
    id: "concept:mountain-architecture", type: "concept",
    title: "Mountain architecture and materials",
    summary: "Investigate how climate, terrain, materials, technology and local practice shape buildings.",
    aliases: ["mountain houses"], disciplines: ["architecture", "engineering", "geography", "anthropology"], status: "draft"
  },
  {
    id: "discipline:ecology", type: "discipline",
    title: "Ecology", summary: "A field for studying relationships among organisms and their environments.",
    aliases: ["ecological science"], disciplines: ["ecology"], status: "draft"
  },
  {
    id: "discipline:history", type: "discipline",
    title: "History", summary: "A subject entry point for studying change over time, events, institutions and historical evidence.",
    aliases: ["historical studies"], disciplines: ["history"], status: "draft"
  },
  {
    id: "discipline:geography", type: "discipline",
    title: "Geography", summary: "A subject entry point for studying places, environments, spatial patterns and human-land relationships.",
    aliases: ["geographical studies"], disciplines: ["geography"], status: "draft"
  },
  {
    id: "discipline:economics", type: "discipline",
    title: "Economics", summary: "A subject entry point for studying livelihoods, production, exchange, markets and resource allocation.",
    aliases: ["economic studies"], disciplines: ["economics"], status: "draft"
  },
  {
    id: "discipline:political-science", type: "discipline",
    title: "Political Science", summary: "A subject entry point for studying power, institutions, governance, rights and public policy.",
    aliases: ["politics", "political studies"], disciplines: ["political-science"], status: "draft"
  },
  {
    id: "source:un-desaforests", type: "source",
    title: "United Nations DESA — Forests",
    summary: "UN overview of forest biodiversity, climate, watershed protection, disaster risk and forest-dependent livelihoods.",
    publisher: "United Nations Department of Economic and Social Affairs",
    url: "https://sdgs.un.org/topics/forests",
    publicationDate: "2015",
    status: "published"
  },
  {
    id: "source:unff-forest-ecosystem-services", type: "source",
    title: "UN Forum on Forests — Forest Ecosystem Services",
    summary: "Background study on biodiversity, carbon storage, soil and water regulation, disaster risk, and forest products.",
    publisher: "United Nations Forum on Forests",
    url: "https://static.un.org/esa/forests/wp-content/uploads/2018/05/UNFF13_BkgdStudy_ForestsEcoServices.pdf",
    publicationDate: "2018-04",
    status: "published"
  },
  {
    id: "source:worldbank-empower-forest-communities", type: "source",
    title: "World Bank — Empower Forest Communities",
    summary: "Brief on forest ownership, community access, management rights, livelihoods and sustainable resource management.",
    publisher: "World Bank",
    url: "https://documents1.worldbank.org/curated/en/822101637827049406/pdf/Empower-Forest-Communities.pdf",
    publicationDate: "2016-03-20",
    status: "published"
  }
];

export const HUMANITIES_RELATIONSHIPS = [
  {
    id: "edge:question-forest-ecosystems",
    from: "question:forests-and-people", to: "concept:forest-ecosystem",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "explores", inverseLabel: "connects back to the question",
    summary: "The question can be explored through the ecological roles of forests.",
    evidence: ["source:un-desaforests", "source:unff-forest-ecosystem-services"],
    status: "published"
  },
  {
    id: "edge:question-forest-livelihoods",
    from: "question:forests-and-people", to: "concept:local-livelihoods",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "explores", inverseLabel: "connects back to the question",
    summary: "The question can be explored through the resources and income people derive from forests.",
    evidence: ["source:un-desaforests", "source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "edge:question-forest-products",
    from: "question:forests-and-people", to: "concept:timber-economy",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "explores", inverseLabel: "connects back to the question",
    summary: "The question can be explored through forest products, jobs and local economies.",
    evidence: ["source:unff-forest-ecosystem-services", "source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "edge:question-forest-governance",
    from: "question:forests-and-people", to: "concept:resource-governance",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "explores", inverseLabel: "connects back to the question",
    summary: "The question can be explored through ownership, access and community management rights.",
    evidence: ["source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "edge:ecosystems-support-livelihoods",
    from: "concept:forest-ecosystem", to: "concept:local-livelihoods",
    type: "supports", directionality: "directed",
    forwardLabel: "supports", inverseLabel: "is supported by",
    summary: "Forest ecosystems provide goods and services that contribute to food, materials and income.",
    evidence: ["source:unff-forest-ecosystem-services"],
    status: "published"
  },
  {
    id: "edge:governance-shapes-livelihoods",
    from: "concept:resource-governance", to: "concept:local-livelihoods",
    type: "shapes", directionality: "directed",
    forwardLabel: "shapes", inverseLabel: "is shaped by",
    summary: "Access and use rights influence how forest-dependent communities can benefit from forest resources.",
    evidence: ["source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "edge:forest-products-contribute-livelihoods",
    from: "concept:timber-economy", to: "concept:local-livelihoods",
    type: "contributes_to", directionality: "directed",
    forwardLabel: "contributes to", inverseLabel: "is supported by",
    summary: "Forest products and related work can contribute to household income and local employment.",
    evidence: ["source:worldbank-empower-forest-communities", "source:unff-forest-ecosystem-services"],
    status: "published"
  },
  {
    id: "edge:governance-enables-management",
    from: "concept:resource-governance", to: "concept:forest-ecosystem",
    type: "enables", directionality: "directed",
    forwardLabel: "can enable", inverseLabel: "can be supported by",
    summary: "Clear access and management rights can create incentives for sustainable forest management.",
    evidence: ["source:worldbank-empower-forest-communities"],
    status: "published"
  },
  {
    id: "edge:mountain-tree-forest-ecosystem",
    from: "entity:mountain-forest-tree", to: "concept:forest-ecosystem",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A selected tree species can be studied in its ecological context.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:mountain-tree-region",
    from: "entity:mountain-forest-tree", to: "place:mountain-region",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A species-specific distribution claim must be established before publication.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:forest-ecosystem-ecology",
    from: "concept:forest-ecosystem", to: "discipline:ecology",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "Ecology provides methods and concepts for studying ecosystems.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:mountain-region-architecture",
    from: "place:mountain-region", to: "concept:mountain-architecture",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A place-led investigation can examine settlement and building contexts.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:livelihoods-timber-economy",
    from: "concept:local-livelihoods", to: "concept:timber-economy",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A livelihoods investigation may examine resource-related work and markets.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:timber-economy-resource-governance",
    from: "concept:timber-economy", to: "concept:resource-governance",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A resource-economy investigation may examine ownership and regulation.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:forest-policy-resource-governance",
    from: "event:forest-policy-history", to: "concept:resource-governance",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "Historical policy can be examined through institutions, access and governance.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:forest-policy-timber-economy",
    from: "event:forest-policy-history", to: "concept:timber-economy",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "Historical policy can be investigated alongside resource demand and markets.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:mountain-architecture-tree",
    from: "concept:mountain-architecture", to: "entity:mountain-forest-tree",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A materials investigation may identify locally used species after evidence review.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:history-forest-policy",
    from: "discipline:history", to: "event:forest-policy-history",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A History entry point can lead into documented policy and institutional change.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:geography-mountain-region",
    from: "discipline:geography", to: "place:mountain-region",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A Geography entry point can begin with a region and its physical and human characteristics.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:economics-local-livelihoods",
    from: "discipline:economics", to: "concept:local-livelihoods",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "An Economics entry point can examine livelihoods, work and resource-related markets.",
    evidence: [], status: "draft"
  },
  {
    id: "edge:political-science-resource-governance",
    from: "discipline:political-science", to: "concept:resource-governance",
    type: "related_to", directionality: "symmetric",
    forwardLabel: "Potential connection", inverseLabel: "Potential connection",
    summary: "A Political Science entry point can examine institutions, access, rights and regulation.",
    evidence: [], status: "draft"
  }
];

export const HUMANITIES_STARTING_POINTS = [
  { id: "discipline:history", label: "Start with History", kind: "Subject", symbol: "◷" },
  { id: "discipline:geography", label: "Start with Geography", kind: "Subject", symbol: "⌖" },
  { id: "discipline:economics", label: "Start with Economics", kind: "Subject", symbol: "⇄" },
  { id: "discipline:political-science", label: "Start with Political Science", kind: "Subject", symbol: "⚖" },
  { id: "question:forests-and-people", label: "Start with a question", kind: "Question", symbol: "?" },
  { id: "entity:mountain-forest-tree", label: "Start with a natural entity", kind: "Natural world", symbol: "♧" },
  { id: "concept:forest-ecosystem", label: "Start with a concept", kind: "Concept", symbol: "◇" },
  { id: "concept:local-livelihoods", label: "Start with livelihoods", kind: "People & economy", symbol: "⇄" },
  { id: "concept:timber-economy", label: "Start with forest products", kind: "Economy", symbol: "▤" },
  { id: "concept:resource-governance", label: "Start with governance", kind: "Institutions", symbol: "⚖" },
  { id: "place:mountain-region", label: "Start with a place", kind: "Place", symbol: "⌖" },
  { id: "event:forest-policy-history", label: "Start with a historical event", kind: "History", symbol: "◷" },
  { id: "discipline:ecology", label: "Start with another discipline", kind: "Discipline", symbol: "⌘" }
];

export const HUMANITIES_KNOWLEDGE_GRAPH = {
  version: 1,
  nodes: HUMANITIES_NODES,
  relationships: HUMANITIES_RELATIONSHIPS
};
