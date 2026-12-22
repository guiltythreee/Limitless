import assert from "node:assert/strict";
import { buildHumanitiesSearchDocuments } from "./search-adapter.mjs";

const graph = {
  version: 1,
  nodes: [
    { id: "source:one", type: "source", title: "Source one", summary: "Reviewed source.", status: "published" },
    { id: "concept:forest", type: "concept", title: "Forest ecosystems", summary: "A supported concept.", aliases: ["forest ecology"], disciplines: ["ecology"], status: "published", sourceRefs: ["source:one"] },
    { id: "concept:livelihoods", type: "concept", title: "Local livelihoods", summary: "A second supported concept.", status: "published", sourceRefs: ["source:one"] },
    { id: "concept:draft", type: "concept", title: "Draft-only concept", summary: "Not public.", status: "draft" }
  ],
  relationships: [
    { id: "edge:forest-livelihoods", from: "concept:forest", to: "concept:livelihoods", type: "influences", directionality: "directed", forwardLabel: "influences", inverseLabel: "is influenced by", summary: "This is a reviewed connection.", evidence: ["source:one"], status: "published" },
    { id: "edge:draft", from: "concept:forest", to: "concept:draft", type: "related_to", directionality: "symmetric", forwardLabel: "related to", inverseLabel: "related to", summary: "Draft connection.", evidence: [], status: "draft" }
  ]
};

const docs = buildHumanitiesSearchDocuments(graph, {
  category: "Interdisciplinary Exploration",
  route: "/explore/",
  graphFile: "humanities/graph/graph-data.mjs",
  sourceGroup: "humanities-graph-nodes"
});
assert.equal(docs.length, 2, "only published nodes should be indexed");
const forest = docs.find((doc) => doc.title === "Forest ecosystems");
assert.ok(forest);
assert.equal(forest.url, "/explore/#concept%3Aforest");
assert.match(forest.content, /Local livelihoods/);
assert.match(forest.content, /reviewed connection/);
assert.ok(!docs.some((doc) => doc.title === "Draft-only concept"));

const invalid = structuredClone(graph);
invalid.relationships[0].evidence = ["concept:livelihoods"];
assert.throws(() => buildHumanitiesSearchDocuments(invalid), /must resolve to a source node/);

console.log("Humanities search adapter tests passed: published concepts indexed, drafts excluded, evidence enforced.");
