import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const { MT200_PAPERS } = await import("../app/lib/mt200-papers.ts");
const dataRoot = fileURLToPath(new URL("../public/data/mt200/", import.meta.url));
const papers = [
  { id: "i", expected: 22 },
  { id: "ii", expected: 22 },
  { id: "iii", expected: 22 },
  { id: "iv", expected: 21 },
];

function questionIds(source) {
  const matches = [...source.matchAll(/^[ \t]*([A-D]\d{1,2})\.[ \t]*/gm)];
  return matches.map((match, index) => {
    const start = match.index ?? 0;
    const end = index + 1 < matches.length ? (matches[index + 1].index ?? source.length) : source.length;
    return { id: match[1], text: source.slice(start, end).trim() };
  }).filter((question) => question.text.length > 12).map((question) => question.id);
}

function solutionFor(source, id) {
  const headings = [...source.matchAll(/^[ \t]*([A-D]\d{1,2})(?=[ \t.)])/gm)];
  const index = headings.findIndex((heading) => heading[1] === id);
  if (index < 0) return "";
  const start = headings[index].index ?? 0;
  const end = index + 1 < headings.length ? (headings[index + 1].index ?? source.length) : source.length;
  return source.slice(start, end).trim();
}

const regressionFixture = "## SECTION A\n\nA1 True strain solution\nStep one.\n\nA2 Next solution\nStep two.";
assert.match(solutionFor(regressionFixture, "A1"), /^A1 True strain solution/);
assert.match(solutionFor(regressionFixture, "A1"), /Step one/);
assert.doesNotMatch(solutionFor(regressionFixture, "A1"), /A2 Next solution/);
assert.match(solutionFor(regressionFixture, "A2"), /^A2 Next solution/);
assert.equal(solutionFor(regressionFixture, "D9"), "");

assert.deepEqual(MT200_PAPERS.map((paper) => paper.title), [
  "Practice Paper I",
  "Practice Paper II",
  "Practice Paper III",
  "Practice Paper IV",
]);
assert.ok(MT200_PAPERS.every((paper) => !paper.title.includes("Rigorous")));

let total = 0;
for (const paper of papers) {
  const questions = readFileSync(`${dataRoot}papers/paper-${paper.id}.md`, "utf8");
  const solutions = readFileSync(`${dataRoot}solutions/paper-${paper.id}.md`, "utf8");
  const paperText = readFileSync(`${dataRoot}papers/paper-${paper.id}.txt`, "utf8");
  const solutionText = readFileSync(`${dataRoot}solutions/paper-${paper.id}.txt`, "utf8");
  assert.ok(paperText.length > 1000, `Paper ${paper.id.toUpperCase()} text mirror is unexpectedly empty`);
  assert.ok(solutionText.length > 1000, `Paper ${paper.id.toUpperCase()} solution text mirror is unexpectedly empty`);
  assert.match(paperText, /practice paper, not an\s+official examination/i);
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
  for (const paper of ["i", "ii", "iii", "iv"]) {
    for (const kind of ["papers", "solutions"]) {
      const markdownFile = exportRoot + "/data/mt200/" + kind + "/paper-" + paper + ".md";
      assert.ok(readFileSync(markdownFile, "utf8").length > 1000, "Exported MT200 Markdown content is missing or empty: " + markdownFile);
    }
  }
  const landing = readFileSync(exportRoot + "/mt200/index.html", "utf8");
  for (const title of ["Practice Paper I", "Practice Paper II", "Practice Paper III", "Practice Paper IV"]) {
    assert.ok(landing.includes(title), "Missing in-app paper title " + title);
  }
  for (const paper of ["I", "II", "III", "IV"]) {
    assert.match(landing, new RegExp(`download="MT200-Paper-${paper}\\.txt"`), `Paper ${paper} must remain downloadable`);
    assert.match(landing, new RegExp(`download="MT200-Paper-${paper}-Model-Solutions\\.txt"`), `Paper ${paper} model solutions must remain downloadable`);
  }
  const practice = readFileSync(exportRoot + "/mt200/practice/index.html", "utf8");
  // The practice page is client-rendered and its server snapshot starts on Paper I.
  // The Chromium test switches papers I–IV and verifies each selected download pair.
  assert.match(practice, /download="MT200-Paper-I\\.txt"/, "Initial practice workspace must expose Paper I download");
  assert.match(practice, /download="MT200-Paper-I-Model-Solutions\\.txt"/, "Initial practice workspace must expose Paper I solution download");
  console.log("MT200 static export includes all overview download pairs and the initial practice-paper pair.");
}
