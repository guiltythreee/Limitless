import { validateContentArtifacts } from "./content-engine.mjs";

const result = await validateContentArtifacts();
if (result.count < 40) throw new Error("Content engine discovered too few website resources: " + result.count);
console.log("Content engine tests passed.");
if (!result.relationships) throw new Error("No related-resource links were generated.");
if (!result.crossDisciplineLinks) throw new Error("No cross-discipline relationships were generated.");
console.log("Categories: " + result.categories.join(", "));
console.log("Related-resource links: " + result.relationships);
console.log("Cross-discipline links: " + result.crossDisciplineLinks);
