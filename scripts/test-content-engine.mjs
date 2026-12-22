import { readFile } from "node:fs/promises";
import { validateContentArtifacts } from "./content-engine.mjs";
import { HUMANITIES_NODES } from "../humanities/graph/graph-data.mjs";

const result = await validateContentArtifacts();
if (result.count < 40) throw new Error("Content engine discovered too few website resources: " + result.count);
if (!result.relationships) throw new Error("No related-resource links were generated.");
if (!result.crossDisciplineLinks) throw new Error("No cross-discipline relationships were generated.");
const registry = JSON.parse(await readFile("content-registry.json", "utf8"));
const search = JSON.parse(await readFile("search-index.json", "utf8"));
const internalCurriculumQualityDocuments = [...registry.documents, ...search.documents].filter((document) =>
  /curriculum[-_ ]quality[-_ ](?:profile|contract|parameter)/i.test(document.source ?? "")
  || /curriculum quality (?:profile|contract|parameter)/i.test(document.title ?? "")
);
if (internalCurriculumQualityDocuments.length) {
  throw new Error("Internal curriculum-quality metadata must never enter learner content search: "
    + internalCurriculumQualityDocuments.map(document => document.source).join(", "));
}

const cpModules = registry.documents.filter((document) => document.sourceGroup === "codeforces-curriculum");
const cpSearchDocuments = search.documents.filter((document) => document.sourceGroup === "codeforces-curriculum");
const cpIds = cpModules.map((document) => document.source.split("#").at(-1));
if (cpModules.length < 30 || new Set(cpIds).size !== cpModules.length
  || cpModules.some((document) => document.url !== "/codeforces-red/")
  || cpSearchDocuments.length !== cpModules.length
  || cpSearchDocuments.some((document) => /localStorage|limitless[.]cp[.]learning-centre[.]v1/i.test(document.content))) {
  throw new Error("Competitive Programming curriculum adapter is incomplete, inconsistent, or contains progress state: " + cpModules.length);
}
console.log("Categories: " + result.categories.join(", "));
console.log("Related-resource links: " + result.relationships);
console.log("Cross-discipline links: " + result.crossDisciplineLinks);
const cpPage = search.documents.find((document) => document.source === "codeforces-red/index.html");
if (!cpPage) throw new Error("Competitive Programming page is missing from global search.");
for (const title of [
  "Contest strategy and systematic upsolving",
  "Three people, one computer",
  "Full-team simulations and readiness"
]) {
  if (!cpPage.content.includes(title)) throw new Error("CP/ICPC lesson missing from page search index: " + title);
}
const cpLessonText = cpSearchDocuments.map((document) => document.content).join(" ");
for (const title of [
  "Problem modelling and algorithm selection",
  "Correctness proofs and invariants",
  "Debugging, stress testing and differential testing"
]) {
  if (!cpLessonText.includes(title)) throw new Error("Expanded CP lesson missing from search index: " + title);
}
console.log("Competitive Programming curriculum modules: " + cpModules.length);
console.log("Content engine tests passed.");

const publishedHumanitiesNodes = HUMANITIES_NODES.filter((node) => node.status === "published" && node.type !== "source");
const humanitiesRegistry = registry.documents.filter((document) => document.sourceGroup === "humanities-graph-nodes");
const humanitiesSearch = search.documents.filter((document) => document.source?.startsWith("humanities/graph/graph-data.mjs#"));
if (humanitiesRegistry.length !== publishedHumanitiesNodes.length
  || humanitiesSearch.length !== publishedHumanitiesNodes.length) {
  throw new Error("Interdisciplinary graph search adapter must index every published idea and exclude source records and draft/reviewed nodes.");
}
for (const node of publishedHumanitiesNodes) {
  const source = "humanities/graph/graph-data.mjs#" + node.id;
  const document = humanitiesRegistry.find((item) => item.source === source);
  const indexed = humanitiesSearch.find((item) => item.source === source);
  if (!document || !indexed || !document.url.endsWith("#" + encodeURIComponent(node.id))) {
    throw new Error("Published interdisciplinary idea is missing from the global search index: " + node.id);
  }
}
console.log("Published Humanities graph nodes indexed: " + humanitiesRegistry.length + "; draft nodes excluded.");
