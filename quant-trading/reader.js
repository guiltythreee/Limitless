import { Marked } from "./vendor/marked/marked.esm.js";
import { DOCUMENTS, renderDocument } from "./reader-render.mjs";

const requested = new URLSearchParams(location.search).get("doc");
const doc = Object.hasOwn(DOCUMENTS, requested) ? requested : Object.keys(DOCUMENTS)[0];
const article = document.getElementById("document");
const link = (href, text) => Object.assign(document.createElement("a"), { href, textContent: text });

const library = document.getElementById("documents");
for (const [path, title] of Object.entries(DOCUMENTS)) {
  const item = link(`reader.html?doc=${path}`, title.replace("Chapter 14 solutions, part", "Solutions"));
  if (path === doc) item.setAttribute("aria-current", "page");
  library.append(item);
}
document.title = `${DOCUMENTS[doc]} · Limitless`;

try {
  const response = await fetch(`library/zcoderz/${doc}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { html, headings } = renderDocument(await response.text(), doc, { marked: new Marked(), katex: window.katex });
  article.innerHTML = html;
  const contents = document.getElementById("contents");
  for (const heading of headings.filter((item) => item.depth === 2 || item.depth === 3)) {
    const row = document.createElement("li");
    row.className = `level-${heading.depth}`;
    row.append(link(`#${encodeURIComponent(heading.id)}`, heading.text));
    contents.querySelector("ul").append(row);
  }
  contents.hidden = contents.querySelector("li") === null;
  contents.addEventListener("click", (event) => { if (event.target.closest("a")) contents.open = false; });
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
} catch (error) {
  article.textContent = `This page could not be loaded (${error.message}). Reload to try again.`;
}
