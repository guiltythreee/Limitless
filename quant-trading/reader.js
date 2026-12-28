import { Marked } from "./vendor/marked/marked.esm.js";
import { CHAPTERS, GUIDES, PARTS } from "./library-manifest.mjs";
import { DOCUMENTS, renderDocument, solutionLabel } from "./reader-render.mjs";
import { readDone, setDone } from "./textbook-progress.mjs";
import { searchSections, sectionsOf } from "./textbook-search.mjs";

const LAST = "limitless.quant.textbook.last";
const requested = new URLSearchParams(location.search).get("doc");
const doc = Object.hasOwn(DOCUMENTS, requested) ? requested : null;
const article = document.getElementById("document");

const element = (tag, className, ...children) => {
  const node = Object.assign(document.createElement(tag), { className });
  node.append(...children);
  return node;
};
const link = (href, text, className = "") => Object.assign(element("a", className, text), { href });
const open = (path, text, className) => {
  const anchor = link(`reader.html?doc=${path}`, text, className);
  if (path === doc) anchor.setAttribute("aria-current", "page");
  return anchor;
};
const partOfChapter = (number) => PARTS.find(([, , first, last]) => number >= first && number <= last);
const chapterIndex = (path) => CHAPTERS.findIndex((chapter) => chapter.path === path || chapter.solutions.includes(path));
const lastRead = () => {
  try { const path = localStorage.getItem(LAST); return Object.hasOwn(DOCUMENTS, path) ? path : null; } catch { return null; }
};
// Some browsers throw on the mere mention of localStorage.
const storage = (() => { try { return window.localStorage; } catch { return null; } })();
const done = () => readDone(storage);
const doneIn = (chapters) => { const set = done(); return chapters.filter((chapter) => set.has(chapter.path)).length; };

let loaded;
function loadChapters(progress) {
  let count = 0;
  loaded ||= Promise.all(CHAPTERS.map(async (chapter) => {
    const response = await fetch(`library/zcoderz/${chapter.path}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const sections = sectionsOf(await response.text());
    progress(`Loading chapters: ${++count} of ${CHAPTERS.length}`);
    return { path: chapter.path, title: chapter.title, sections };
  })).catch((error) => { loaded = undefined; throw error; });
  return loaded;
}

function insideSearch(search) {
  const button = Object.assign(element("button", "button", "Search inside the chapters"), { type: "button" });
  const status = Object.assign(element("p", "crumb"), { role: "status" });
  const results = element("ol", "book");
  let run = 0;
  const go = async () => {
    const term = search.value.trim();
    const mine = ++run;
    results.replaceChildren();
    if (term.length < 3) { status.textContent = "Type at least 3 letters in the box above."; return; }
    try {
      const documents = await loadChapters((message) => { if (mine === run) status.textContent = message; });
      if (mine !== run) return;
      const hits = searchSections(documents, term);
      status.textContent = hits.length ? `${hits.length === 40 ? "First 40" : hits.length} sections mention “${term}”.` : `No chapter mentions “${term}”.`;
      results.replaceChildren(...hits.map((hit) => element("li", "",
        link(`reader.html?doc=${hit.path}#${encodeURIComponent(hit.id)}`, `${hit.chapter} › ${hit.section}`),
        element("p", "crumb", hit.snippet))));
    } catch (error) {
      status.textContent = `The chapters could not be loaded (${error.message}). Try again.`;
    }
  };
  button.addEventListener("click", go);
  search.addEventListener("keydown", (event) => { if (event.key === "Enter") go(); });
  search.addEventListener("input", () => { run += 1; status.textContent = ""; results.replaceChildren(); });
  return [button, status, results];
}

// A tick is shown only once the browser has actually stored it.
function doneButton(chapter) {
  const button = Object.assign(element("button", "button done-toggle"), { type: "button" });
  const paint = () => {
    const is = done().has(chapter.path);
    button.textContent = is ? "✓ Done (tap to undo)" : "Mark chapter as done";
    button.setAttribute("aria-pressed", String(is));
  };
  button.addEventListener("click", () => {
    if (!setDone(storage, chapter.path, !done().has(chapter.path))) {
      button.textContent = "Could not save: this browser is blocking storage";
      return;
    }
    document.querySelectorAll(".done-toggle").forEach((other) => other.dispatchEvent(new Event("repaint")));
  });
  button.addEventListener("repaint", paint);
  paint();
  return button;
}

const solutionPills = (chapter) => element("div", "pills", ...chapter.solutions.map((path, index) => open(path, solutionLabel(path, index))));

function showBook() {
  const last = lastRead();
  const search = Object.assign(element("input", "search"), { type: "search", placeholder: "Search chapter titles, e.g. Girsanov", ariaLabel: "Search chapter titles" });
  const resume = last
    ? open(last, `Continue reading: ${DOCUMENTS[last]} →`, "button")
    : open(CHAPTERS[0].path, "Start at Chapter 1 →", "button");
  const current = last && chapterIndex(last) >= 0 ? partOfChapter(CHAPTERS[chapterIndex(last)].number) : PARTS[0];
  const parts = PARTS.map((part) => {
    const [title, about, first, finalNumber] = part;
    const chapters = CHAPTERS.filter((chapter) => chapter.number >= first && chapter.number <= finalNumber);
    const ticked = done();
    const rows = chapters.map((chapter) => element("li", "", open(chapter.path, chapter.title),
      ...(ticked.has(chapter.path) ? [element("span", "tick", " ✓ done")] : []), solutionPills(chapter)));
    const summary = element("summary", "", element("strong", "", title), element("span", "", `Chapters ${first}–${finalNumber}. ${about}`),
      element("span", "", `${doneIn(chapters)} of ${chapters.length} done`));
    const details = element("details", "part", summary, element("ol", "book", ...rows));
    details.open = part === current;
    return details;
  });
  const empty = element("p", "", "No chapter title matches.");
  empty.hidden = true;
  search.addEventListener("input", () => {
    const term = search.value.trim().toLowerCase();
    let found = 0;
    for (const details of parts) {
      let here = 0;
      for (const row of details.querySelectorAll("li")) {
        row.hidden = !row.querySelector("a").textContent.toLowerCase().includes(term);
        if (!row.hidden) here += 1;
      }
      details.hidden = here === 0;
      details.open = term ? here > 0 : details.querySelector("summary strong").textContent === current[0];
      found += here;
    }
    empty.hidden = found > 0;
  });
  article.replaceChildren(
    element("h1", "", "Quantitative finance textbook"),
    element("p", "", "Read the parts in order. Each chapter has its solutions underneath."),
    element("p", "crumb", `${doneIn(CHAPTERS)} of ${CHAPTERS.length} chapter pages done. Ticks are saved in this browser only.`),
    resume, search, ...insideSearch(search), empty, ...parts,
    element("h2", "", "Study guides"),
    element("div", "pills", ...Object.entries(GUIDES).map(([path, title]) => open(path, title))),
  );
}

// Previous and next follow the book: the same pair sits above and below the text.
function stepper(at) {
  const row = element("nav", "stepper");
  row.ariaLabel = "Previous and next chapter";
  const before = CHAPTERS[at - 1], after = CHAPTERS[at + 1];
  row.append(before ? open(before.path, "← Previous", "button") : element("span", ""));
  row.append(after ? open(after.path, "Next →", "button") : element("span", ""));
  return row;
}

async function showDocument() {
  const at = chapterIndex(doc);
  const back = document.getElementById("back");
  back.href = "reader.html";
  back.textContent = "← All chapters";
  document.title = `${DOCUMENTS[doc]} · Limitless`;
  if (at >= 0) {
    const chapter = CHAPTERS[at];
    const above = document.getElementById("documents");
    above.append(element("p", "crumb", `${partOfChapter(chapter.number)[0]} · Chapter ${chapter.number} of ${CHAPTERS.at(-1).number}`), stepper(at));
    const tabs = solutionPills(chapter);
    if (chapter.solutions.length) tabs.prepend(open(chapter.path, "Chapter"));
    above.append(tabs);
  }
  try {
    const response = await fetch(`library/zcoderz/${doc}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { html, headings } = renderDocument(await response.text(), doc, { marked: new Marked(), katex: window.katex });
    article.innerHTML = html;
    const contents = document.getElementById("contents");
    for (const heading of headings.filter((item) => item.depth === 2 || item.depth === 3)) {
      contents.querySelector("ul").append(element("li", `level-${heading.depth}`, link(`#${encodeURIComponent(heading.id)}`, heading.text)));
    }
    contents.hidden = contents.querySelector("li") === null;
    contents.addEventListener("click", (event) => { if (event.target.closest("a")) contents.open = false; });
    if (at >= 0) article.after(element("div", "", doneButton(CHAPTERS[at]), stepper(at)));
    try { localStorage.setItem(LAST, doc); } catch { /* Reading still works without it. */ }
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
  } catch (error) {
    article.textContent = `This page could not be loaded (${error.message}). Reload to try again.`;
  }
}

if (doc) await showDocument();
else showBook();
// Coming back with the browser's Back button can restore an old list, so redraw its ticks.
window.addEventListener("pageshow", (event) => { if (event.persisted && !doc) showBook(); });
