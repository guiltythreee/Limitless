// Search validation needs the shared registry and search index, not the expensive relationship graph.
import { buildContentRegistry } from "./content-engine.mjs";

const result = await buildContentRegistry({ includeRelationships: false });
console.log("Search index built: " + result.searchIndex.count + " documents.");
