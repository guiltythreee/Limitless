import { Marked } from "./vendor/marked/marked.esm.js";
import { CHAPTERS, GUIDES } from "./library-manifest.mjs";
import { DOCUMENTS, renderDocument, solutionLabel } from "./reader-render.mjs";

const requested = new URLSearchParams(location.search).get("doc");
const doc = Object.hasOwn(DOCUMENTS, requested) ? requested : null;
const article = document.getElementById("document");
const library = document.getElementById("documents");
const link = (href, text, current) => {
  const anchor = Object.assign(document.createElement("a"), { href, textContent: text });
  if (current) anchor.setAttribute("aria-current", "page");
  return anchor;
};
const open = (path, text) => link(`reader.html?doc=${path}`, text, path === doc);
const element = (tag, className, ...children) => {
  const node = Object.assign(document.createElement(tag), { className });
  node.append(...children);
  return node;
};

function bookList() {
  const list = element("ol", "book");
  for (const chapter of CHAPTERS) {
    const solutions = element("div", "pills", ...chapter.solutions.map((path, index) => open(path, solutionLabel(path, index))));
    list.append(element("li", "", open(chapter.path, chapter.title), solutions));
  }
  return element("div", "", list, element("div", "pills", ...Object.entries(GUIDES).map(([path, title]) => open(path, title))));
}

if (!doc) {
  article.replaceChildren(element("h1", "", "Quantitative finance textbook"), bookList());
} else {
  // Which chapter is this page part of, and what comes before and after it?
  const at = CHAPTERS.findIndex((chapter) => chapter.path === doc || chapter.solutions.includes(doc));
  const row = element("div", "pills", link("reader.html", "All chapters"));
  if (at >= 0) {
    if (at > 0) row.append(open(CHAPTERS[at - 1].path, "← Previous chapter"));
    if (doc !== CHAPTERS[at].path) row.append(open(CHAPTERS[at].path, "Back to the chapter"));
    row.append(...CHAPTERS[at].solutions.map((path, index) => open(path, solutionLabel(path, index))));
    if (at + 1 < CHAPTERS.length) row.append(open(CHAPTERS[at + 1].path, "Next chapter →"));
  }
  library.append(row);
  document.title = `${DOCUMENTS[doc]} · Limitless`;
  await show();
}

async function show() {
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
}
