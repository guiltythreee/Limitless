import { buildContentRelationships } from "./content-engine.mjs";

const config = {
  version: 1,
  relationshipExcludedSources: [],
  topicRules: [
    { id: "probability", label: "Probability" },
    { id: "calculus", label: "Calculus" },
    { id: "rare", label: "Rare topic" }
  ]
};
const documents = [
  { id: "a", title: "A", category: "Probability", source: "a", kind: "content", topics: ["probability", "calculus"] },
  { id: "b", title: "B", category: "Calculus", source: "b", kind: "content", topics: ["probability", "calculus"] },
  { id: "c", title: "C", category: "Probability", source: "c", kind: "content", topics: ["probability"] },
  { id: "d", title: "D", category: "Logic", source: "d", kind: "content", topics: ["rare"] },
  { id: "page", title: "Page", category: "Probability", source: "page.html", kind: "page", topics: ["probability"] }
];
const graph = buildContentRelationships(documents, config);
const a = graph.documents.find((item) => item.id === "a");
const b = graph.documents.find((item) => item.id === "b");
const c = graph.documents.find((item) => item.id === "c");
if (!a || a.related.length !== 2) throw new Error("Expected both eligible neighbours for document A.");
const edgeAB = a.related.find((item) => item.id === "b");
if (!edgeAB || edgeAB.sharedTopics.join(",") !== "probability,calculus"
  || edgeAB.topicLabels.join(",") !== "Probability,Calculus" || !edgeAB.crossDiscipline) {
  throw new Error("Shared-topic scoring metadata was not preserved.");
}
if (!b.related.some((item) => item.id === "a") || !c.related.some((item) => item.id === "a")) {
  throw new Error("Relationship graph must remain symmetric.");
}
if (graph.documents.find((item) => item.id === "page").related.length !== 0) {
  throw new Error("Published pages must not become relationship source nodes.");
}
console.log("Relationship graph algorithm tests passed.");
