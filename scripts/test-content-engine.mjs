import { validateContentArtifacts } from "./content-engine.mjs";

const result = await validateContentArtifacts();
if (result.count < 40) throw new Error("Content engine discovered too few website resources: " + result.count);
console.log("Content engine tests passed.");
console.log("Categories: " + result.categories.join(", "));
