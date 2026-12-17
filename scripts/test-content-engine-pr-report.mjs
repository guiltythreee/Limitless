import assert from "node:assert/strict";
import { compareContentArtifacts, mapChangedPaths } from "./content-engine-pr-report.mjs";

const doc = (id, extra = {}) => ({
  id, title: "Title " + id, url: "/" + id, category: "Probability",
  source: id + ".ts", sourceGroup: "probability-lessons", kind: "content",
  topics: ["probability"], content: "Body " + id, ...extra,
});
const baseRegistry = { documents: [doc("keep"), doc("remove")] };
const headRegistry = { documents: [
  doc("keep", { content: "Updated body" }),
  doc("add", { category: "Statistics", sourceGroup: "statistics" }),
] };
const baseGraph = { documents: [
  { id: "keep", related: [{ id: "remove", crossDiscipline: false, topicLabels: ["Probability"] }] },
  { id: "remove", related: [{ id: "keep", crossDiscipline: false, topicLabels: ["Probability"] }] },
] };
const headGraph = { documents: [
  { id: "keep", related: [{ id: "add", crossDiscipline: true, topicLabels: ["Probability"] }] },
  { id: "add", related: [{ id: "keep", crossDiscipline: true, topicLabels: ["Probability"] }] },
] };
const result = compareContentArtifacts(baseRegistry, headRegistry, baseGraph, headGraph);
assert.deepEqual({
  base: result.documents.base, head: result.documents.head,
  added: result.documents.added, removed: result.documents.removed, modified: result.documents.modified,
}, { base: 2, head: 2, added: 1, removed: 1, modified: 1 });
assert.equal(result.documents.addedBySourceGroup.statistics, 1);
assert.equal(result.documents.removedBySourceGroup["probability-lessons"], 1);
assert.equal(result.documents.modifiedByCategory.Probability, 1);
assert.equal(result.relationships.addedDirectedEdges, 2);
assert.equal(result.relationships.removedDirectedEdges, 2);
assert.equal(result.relationships.addedCrossDisciplineEdges, 2);
assert.equal(result.relationships.removedCrossDisciplineEdges, 0);

// Preserve edge identity while reporting changes to cross-discipline status and topic labels.
const metadataBase = { documents: [{ id: "a", related: [
  { id: "b", crossDiscipline: false, topicLabels: ["Probability"] },
] }] };
const metadataHead = { documents: [{ id: "a", related: [
  { id: "b", crossDiscipline: true, topicLabels: ["Probability", "Statistics"] },
] }] };
const metadataDelta = compareContentArtifacts({ documents: [] }, { documents: [] }, metadataBase, metadataHead);
assert.equal(metadataDelta.relationships.addedDirectedEdges, 0);
assert.equal(metadataDelta.relationships.removedDirectedEdges, 0);
assert.equal(metadataDelta.relationships.modifiedDirectedEdges, 1);
assert.equal(metadataDelta.relationships.modifiedCrossDisciplineEdges, 1);
assert.equal(metadataDelta.relationships.modifiedTopicLabelEdges, 1);
assert.equal(metadataDelta.examples.modifiedRelationships.length, 1);

const config = {
  html: { defaultCategory: "Limitless", categoryRules: [{ prefix: "probability/", category: "Probability" }] },
  sources: [
    { id: "probability-root", root: "probability-source", category: "Probability" },
    { id: "probability-lessons", root: "probability-source/app/content", category: "Probability" },
    { id: "cp", root: "codeforces-red", sourceFile: "codeforces-red/cp-learning-centre.js", category: "Competitive Programming" },
  ],
};
const mapped = mapChangedPaths([
  { status: "M", path: "probability-source/app/content/rank09.ts" },
  { status: "M", path: "codeforces-red/cp-learning-centre.js" },
  { status: "A", path: "probability/index.html" },
  { status: "M", path: "unowned/thing.ts" },
], config);
assert.deepEqual(mapped.map((item) => item.owner), [
  "probability-lessons", "cp", "published-html", "unmapped",
]);
assert.equal(mapped[0].category, "Probability");
assert.equal(mapped[2].category, "Probability");
console.log("Content-engine PR delta fixtures passed.");
