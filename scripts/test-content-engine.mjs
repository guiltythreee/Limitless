import { readFile } from "node:fs/promises";
import { validateContentArtifacts } from "./content-engine.mjs";

const result = await validateContentArtifacts();
if (result.count < 40) throw new Error("Content engine discovered too few website resources: " + result.count);
if (!result.relationships) throw new Error("No related-resource links were generated.");
if (!result.crossDisciplineLinks) throw new Error("No cross-discipline relationships were generated.");
const registry = JSON.parse(await readFile("content-registry.json", "utf8"));
const search = JSON.parse(await readFile("search-index.json", "utf8"));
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
console.log("Competitive Programming curriculum modules: " + cpModules.length);
console.log("Content engine tests passed.");
