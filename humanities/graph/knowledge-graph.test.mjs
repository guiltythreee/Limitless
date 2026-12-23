import assert from "node:assert/strict";
import { HUMANITIES_KNOWLEDGE_GRAPH as graph, HUMANITIES_NODES, HUMANITIES_STARTING_POINTS } from "./graph-data.mjs";
import {
  validateKnowledgeGraph, getNode, searchNodes, getConnections, traverse
} from "./knowledge-graph.mjs";

assert.deepEqual(validateKnowledgeGraph(), []);
assert.equal(new Set(HUMANITIES_NODES.map((node) => node.id)).size, HUMANITIES_NODES.length);
assert.ok(HUMANITIES_STARTING_POINTS.every((point) => HUMANITIES_NODES.some((node) => node.id === point.id)));
for (const subject of ["history", "geography", "economics", "political-science"]) {
  assert.ok(HUMANITIES_STARTING_POINTS.some((point) => point.id === "discipline:" + subject), "subject entry point exists: " + subject);
}

const tree = getNode("entity:mountain-forest-tree");
assert.ok(tree);
assert.equal(getNode("missing"), null);
assert.ok(getConnections(tree.id).some((item) => item.node.id === "concept:forest-ecosystem"));
assert.ok(getConnections("concept:forest-ecosystem").some((item) => item.node.id === tree.id));
assert.ok(getConnections("concept:forest-ecosystem", { direction: "outgoing" }).some((item) => item.node.id === tree.id));
assert.ok(getConnections(tree.id, { direction: "incoming" }).some((item) => item.node.id === "concept:forest-ecosystem"));

assert.ok(searchNodes("forest").length >= 3);
assert.equal(searchNodes(" ").length, 0);

const nearby = traverse("question:forests-and-people", { maxDepth: 2 });
assert.ok(nearby.some((item) => item.node.id === "concept:local-livelihoods"));
assert.ok(nearby.every((item) => item.depth <= 2));
assert.ok(traverse("question:forests-and-people", { maxDepth: "invalid" }).every((item) => item.depth <= 2));

const noEvidence = structuredClone(graph);
noEvidence.relationships[0].status = "published";
noEvidence.relationships[0].evidence = [];
assert.ok(validateKnowledgeGraph(noEvidence).some((error) => error.includes("requires evidence")));

const dangling = structuredClone(graph);
dangling.relationships[0].to = "missing";
assert.ok(validateKnowledgeGraph(dangling).some((error) => error.includes("Unknown relationship target")));

const invalidSymmetric = structuredClone(graph);
invalidSymmetric.relationships[0].type = "causes";
assert.ok(validateKnowledgeGraph(invalidSymmetric).some((error) => error.includes("Symmetric directionality is not valid")));

const wrongEvidence = structuredClone(graph);
wrongEvidence.relationships[0].status = "published";
wrongEvidence.relationships[0].evidence = ["concept:forest-ecosystem"];
assert.ok(validateKnowledgeGraph(wrongEvidence).some((error) => error.includes("must resolve to a source node")));

const directedGraph = {
  nodes: [
    { id: "concept:a", type: "concept", title: "A", summary: "A", status: "draft" },
    { id: "concept:b", type: "concept", title: "B", summary: "B", status: "draft" }
  ],
  relationships: [{
    id: "edge:a-b", from: "concept:a", to: "concept:b", type: "influences",
    directionality: "directed", forwardLabel: "influences", inverseLabel: "is influenced by",
    summary: "A directed test edge.", evidence: [], status: "draft"
  }]
};
assert.equal(getConnections("concept:b", {}, directedGraph)[0].label, "is influenced by");
assert.equal(getConnections("concept:b", { direction: "outgoing" }, directedGraph).length, 0);

const publishedGraph = {
  nodes: [
    { id: "source:one", type: "source", title: "Source", summary: "Reviewed source.", status: "published" },
    { id: "concept:one", type: "concept", title: "Concept", summary: "Supported concept.", status: "published", sourceRefs: ["source:one"] },
    { id: "concept:two", type: "concept", title: "Related concept", summary: "A second supported concept.", status: "draft" }
  ],
  relationships: [{
    id: "edge:one", from: "concept:one", to: "concept:two", type: "influences",
    directionality: "directed", forwardLabel: "influences", inverseLabel: "is influenced by",
    summary: "A reviewed evidence relation.", evidence: ["source:one"], status: "published"
  }]
};
assert.deepEqual(validateKnowledgeGraph(publishedGraph), []);

const publicIdeas = graph.nodes.filter((node) => node.status === "published" && node.type !== "source");
const publicSources = graph.nodes.filter((node) => node.status === "published" && node.type === "source");
assert.equal(publicIdeas.length, 5, "The first exploration must publish one question and four connected ideas");
assert.equal(publicSources.length, 3, "Every published idea must cite the reviewed source set");
assert.ok(publicIdeas.every((node) => node.sourceRefs?.length), "Every published idea must have source references");
assert.ok(getConnections("question:forests-and-people").some((item) => item.node.id === "concept:resource-governance"),
  "The question must connect to the governance lens");
assert.ok(getConnections("concept:forest-ecosystem").some((item) => item.node.id === "concept:local-livelihoods"),
  "The graph must expose an evidence-backed ecosystem-to-livelihood connection");
console.log("Interdisciplinary graph tests passed: " + publicIdeas.length + " published ideas, " + publicSources.length + " sources, " + graph.relationships.length + " total relationships.");
