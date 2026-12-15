import { readFile } from "node:fs/promises";
const index=JSON.parse(await readFile(new URL("../search-index.json",import.meta.url),"utf8"));
if(!Array.isArray(index.documents)||index.documents.length<40)throw Error("Search index is missing website content");
const corpus=index.documents.map(d=>d.title+" "+d.content).join(" ").toLowerCase();
for(const term of ["probability","metallurgy","logical reasoning","quant trading","calculus","lectern"])if(!corpus.includes(term))throw Error("Missing search coverage: "+term);
if(!index.documents.some(d=>d.category==="Calculus"&&d.url==="/calculus/"))throw Error("Missing Calculus route in search index");
const cpPage = index.documents.find((item) =>
  item.kind === "page" && item.source === "codeforces-red/index.html" && item.url === "/codeforces-red/"
);
if (!cpPage || !String(cpPage.content || "").toLowerCase().includes("icpc")) {
  throw Error("Missing Competitive Programming HTML page with ICPC content in search index");
}
// The canonical taxonomy now owns every academic/interdisciplinary HTML search category.
// Verify the generated index, not only the config or helper projection.
for (const [url, category] of [
  ["/mathematics/", "Mathematics"],
  ["/computer-science/", "Computer Science"],
  ["/humanities/", "Humanities"],
  ["/metallurgy/", "Metallurgy"],
  ["/probability/", "Probability"],
  ["/logical-reasoning/", "Logical Reasoning"],
  ["/linear-algebra/", "Linear Algebra"],
  ["/statistics/", "Statistics"],
  ["/quant-trading/", "Quantitative Finance"],
]) {
  const document = index.documents.find((item) => item.url === url);
  if (!document) throw new Error("Missing taxonomy-backed academic route in search index: " + url);
  if (document.category !== category) {
    throw new Error("Academic search category mismatch for " + url
      + ": expected " + category + ", got " + document.category);
  }
}
for(const d of index.documents)if(!d.title||!d.url||!d.category||!d.url.startsWith("/")||d.url.startsWith("//"))throw Error("Invalid search document: "+JSON.stringify(d));
console.log("Search index validated: "+index.documents.length+" documents.");