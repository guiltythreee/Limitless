import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.env.NEXT_PUBLIC_BASE_PATH = "/metallurgy";

const dataRoot = fileURLToPath(new URL("../public/data/mt200/", import.meta.url));
const papers = [
  { id: "i", expected: 22 },
  { id: "ii", expected: 22 },
  { id: "iii", expected: 22 },
  { id: "iv", expected: 21 },
];

function questionIds(source) {
  const matches = [...source.matchAll(/^[ \t]*([A-D]\\d{1,2})\\.[ \t]*/gm)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = index + 1 < matches.length ? (matches[index + 1].index ?? source.length) : source.length;
    return { id: match[1], text: source.slice(start, end).trim() };
  }).filter((question) => question.text.length > 12).map((question) => question.id);
}

function solutionFor(source, id) {
  const headings = [...source.matchAll(/^[ \t]*([A-D]\\d{1,2})(?=[ \t.)])/gm)];
  const index = headings.findIndex((heading) => heading[1] === id);
  if (index < 0) return "";
  const start = headings[index].index ?? 0;
  const end = index + 1 < headings.length ? (headings[index + 1].index ?? source.length) : source.length;
  return source.slice(start, end).trim();
}

const regressionFixture = "## SECTION A\\n\\nA1 True strain solution\\nStep one.\\n\\nA2 Next solution\\nStep two.";
assert.match(solutionFor(regressionFixture, "A1"), /^A1 True strain solution/);
assert.match(solutionFor(regressionFixture, "A1"), /Step one/);
assert.doesNotMatch(solutionFor(regressionFixture, "A1"), /A2 Next solution/);
assert.match(solutionFor(regressionFixture, "A2"), /^A2 Next solution/);
assert.equal(solutionFor(regressionFixture, "D9"), "");

let total = 0;
for (const paper of papers) {
  const questions = readFileSync(`${dataRoot}papers/paper-${paper.id}.md`, "utf8");
  const solutions = readFileSync(`${dataRoot}solutions/paper-${paper.id}.md`, "utf8");
  const paperText = readFileSync(`${dataRoot}papers/paper-${paper.id}.txt`, "utf8");
  const solutionText = readFileSync(`${dataRoot}solutions/paper-${paper.id}.txt`, "utf8");
  assert.ok(paperText.length > 1000, `Paper ${paper.id.toUpperCase()} source text mirror is unexpectedly empty`);
  assert.ok(paperText.includes("Practice Paper " + paper.id.toUpperCase()), `Paper ${paper.id.toUpperCase()} title is not normalized`);
  assert.ok(solutionText.length > 1000, `Paper ${paper.id.toUpperCase()} solution source text mirror is unexpectedly empty`);
  assert.match(paperText, /practice paper, not an\\s+official examination/i);
  assert.match(solutionText, /Model Solutions and Marking Scheme/i);
  const ids = questionIds(questions);

  assert.equal(ids.length, paper.expected, `Paper ${paper.id.toUpperCase()} question count changed`);
  assert.equal(new Set(ids).size, ids.length, `Paper ${paper.id.toUpperCase()} contains duplicate question IDs`);

  const missing = ids.filter((id) => !solutionFor(solutions, id));
  assert.deepEqual(missing, [], `Paper ${paper.id.toUpperCase()} is missing extractable model solutions`);
  total += ids.length;
}

assert.equal(total, 87, "MT200 total parsed question count changed");
console.log(`MT200 practice parser and solution extraction passed (${total} questions across 4 papers).`);
if (process.argv.includes("--export")) {
  const exportRoot = fileURLToPath(new URL("../out/", import.meta.url));
  const landing = readFileSync(exportRoot + "/mt200/index.html", "utf8");
  const practice = readFileSync(exportRoot + "/mt200/practice/index.html", "utf8");
  for (const [route, html] of [["overview", landing], ["practice", practice]]) {
    assert.doesNotMatch(html, /<a\\b[^>]*\\bdownload(?:=|\\s|>)/i, `MT200 ${route} exposes a download link`);
    assert.doesNotMatch(html, /download=|Download (?:paper|solution)/i, `MT200 ${route} exposes download UI`);
  }
  assert.match(landing, /Practice Paper (?:I|II|III|IV)/, "Overview does not render the in-app practice papers");
  // The practice route is a client-hydrated workspace: model solutions are loaded
  // after the learner selects a paper, so they are not expected in initial HTML.
  // The dedicated Chromium acceptance test verifies reveal and full-scheme actions.
  assert.match(practice, /Work through the papers|Loading the selected paper/i,
    "Practice route does not render its in-app workspace shell");
  console.log("MT200 exported overview and practice workspace shell render without download controls.");
}
