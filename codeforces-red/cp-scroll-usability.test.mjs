import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("./", import.meta.url);
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const redCss = readFileSync(new URL("./codeforces-red.css", import.meta.url), "utf8");
const problemCss = readFileSync(new URL("./codeforces-problems.css", import.meta.url), "utf8");
const learningCss = readFileSync(new URL("./cp-learning-centre.css", import.meta.url), "utf8");

function extractElement(id) {
  const match = html.match(new RegExp("<div\\b(?=[^>]*\\bid=\"" + id + "\")[^>]*>"));
  assert.ok(match, "missing #" + id + " element");
  return match[0];
}

const milestones = extractElement("milestone-list");
assert.match(milestones, /role="region"/, "milestones must be an accessible region");
assert.match(milestones, /aria-label="Codeforces rating milestones"/);
assert.match(milestones, /tabindex="0"/, "milestones must be keyboard focusable");

const explorerStart = html.indexOf('<details class="cf-explorer-disclosure" id="codeforces-problems">');
const explorerEnd = html.indexOf("</details>", explorerStart);
assert.ok(explorerStart >= 0 && explorerEnd > explorerStart, "the problem explorer must be a native disclosure");
const explorerHtml = html.slice(explorerStart, explorerEnd);
assert.ok(explorerHtml.includes('<summary class="cf-explorer-summary">'), "the collapsed explorer needs a clear, keyboard-operable entry point");
const explorerSummary = explorerHtml.slice(0, explorerHtml.indexOf("</summary>"));
assert.ok(!explorerSummary.includes("<button") && !explorerSummary.includes("<a "), "the summary must not nest interactive controls");
const problemScript = readFileSync(new URL("./codeforces-problems.js", import.meta.url), "utf8");
assert.ok(problemScript.includes("window.location.hash === '#codeforces-problems'"), "direct links to the explorer must reveal it");
const results = extractElement("cf-problem-list");
assert.match(results, /role="region"/, "problem results must be an accessible region");
assert.match(results, /aria-label="Codeforces problem search results"/);
assert.match(results, /tabindex="0"/, "problem results must be keyboard focusable");

const referenceStart = html.indexOf('<section class="cr-book-references">');
const referenceEnd = html.indexOf("</section>", referenceStart);
assert.ok(referenceStart >= 0 && referenceEnd > referenceStart, "reference section must be present");
const referenceHtml = html.slice(referenceStart, referenceEnd);
const referenceCards = [...referenceHtml.matchAll(/<article class="cr-book-reference">([\s\S]*?)<\/article>/g)];
assert.equal(referenceCards.length, 3, "all three reference cards must be present");
assert.ok(referenceCards.every((match) => /<details class="cr-book-detail">/.test(match[1])),
  "each reference card must include its own expandable reading map");
assert.ok(html.includes('id="cr-contest-strategy-lesson"'), "contest strategy lesson must remain available outside the book cards");
assert.ok(html.includes('id="icpc-team-problem-solving"') && html.includes('id="icpc-team-simulation"'),
  "ICPC team lessons must remain available outside the book cards");
assert.ok(html.includes("Open exact sections and page numbers"));
assert.ok(html.includes("Ch. 30 — Sweep line algorithms"));

assert.match(redCss, /#cf-home-view #milestone-list\.cr-milestones\{[^}]*overflow-y:auto/s,
  "milestones need their own vertical scroll container");
assert.match(redCss, /#cf-home-view #milestone-list\.cr-milestones\{[^}]*overscroll-behavior-y:contain/s,
  "milestone scrolling must not chain into the page");
assert.ok(redCss.includes("#cf-home-view #milestone-list.cr-milestones:focus-visible"));
assert.ok(redCss.includes("html[data-theme=\"light\"] #cf-home-view #milestone-list.cr-milestones"));
assert.ok(redCss.includes("@media(prefers-reduced-motion:reduce)"));

assert.ok(problemCss.includes("#cf-problem-list[role=\"region\"]"));
assert.ok(problemCss.includes("#cf-problem-list[role=\"region\"]:focus-visible"));
assert.match(problemCss, /#cf-problem-list\s*\{[^}]*overscroll-behavior:\s*auto/s,
  "reaching either end of the problem list must allow scrolling to chain to the main page");
assert.match(problemCss, /#cf-problem-list\[role="region"\]\s*\{[^}]*overscroll-behavior-y:\s*auto/s,
  "the accessible results region must not trap wheel or touch scrolling at its boundaries");
assert.doesNotMatch(problemCss, /#cf-problem-list[^}]*overscroll-behavior(?:-y)?:\s*contain/s,
  "the problem list must not contain scroll chaining");
assert.ok(problemCss.includes("scrollbar-color:rgba(106,157,212,.62)"));
assert.ok(problemCss.includes("html[data-theme=\"light\"] #cf-problem-list[role=\"region\"]"));
assert.ok(problemCss.includes("@media(prefers-reduced-motion:reduce)"));

assert.ok(learningCss.includes(".lc-full-lesson") && learningCss.includes('html[data-theme="light"] .lc-full-lesson'),
  "expanded lessons need dark- and light-theme styling");
for (const css of [redCss, problemCss, learningCss]) {
  let depth = 0;
  for (const char of css) {
    if (char === "{") depth++;
    else if (char === "}") depth--;
    assert.ok(depth >= 0, "CSS braces must not close before they open");
  }
  assert.equal(depth, 0, "CSS braces must balance");
}

console.log("Codeforces scrolling/accessibility contract: all assertions passed.");
