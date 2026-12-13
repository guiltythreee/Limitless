import { readFile } from "node:fs/promises";
const index=JSON.parse(await readFile(new URL("../search-index.json",import.meta.url),"utf8"));
if(!Array.isArray(index.documents)||index.documents.length<40)throw Error("Search index is missing website content");
const corpus=index.documents.map(d=>d.title+" "+d.content).join(" ").toLowerCase();
for(const term of ["probability","metallurgy","logical reasoning","quant trading","calculus","lectern"])if(!corpus.includes(term))throw Error("Missing search coverage: "+term);
if(!index.documents.some(d=>d.category==="Calculus"&&d.url==="/calculus/"))throw Error("Missing Calculus route in search index");
for(const d of index.documents)if(!d.title||!d.url||!d.category||!d.url.startsWith("/")||d.url.startsWith("//"))throw Error("Invalid search document: "+JSON.stringify(d));
console.log("Search index validated: "+index.documents.length+" documents.");