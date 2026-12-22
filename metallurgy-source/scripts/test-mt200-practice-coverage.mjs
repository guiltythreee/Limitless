import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.env.NEXT_PUBLIC_BASE_PATH = "/metallurgy";
const { mt200DownloadHref } = await import("../app/lib/mt200-papers.ts");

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

for (const paper of ["I", "II", "III", "IV"]) {
  const suffix = paper.toLowerCase();
  assert.equal(mt200DownloadHref(paper, "paper"), "/metallurgy/data/mt200/papers/paper-" + suffix + ".txt");
  assert.equal(mt200DownloadHref(paper, "solutions"), "/metallurgy/data/mt200/solutions/paper-" + suffix + ".txt");
}
assert.throws(() => mt200DownloadHref("V", "paper"), /Unknown MT200 paper/);

let total = 0;
for (const paper of papers) {
  const questions = readFileSync(`${dataRoot}papers/paper-${paper.id}.md`, "utf8");
  const solutions = readFileSync(`${dataRoot}solutions/paper-${paper.id}.md`, "utf8");
  const paperText = readFileSync(`${dataRoot}papers/paper-${paper.id}.txt`, "utf8");
  const solutionText = readFileSync(`${dataRoot}solutions/paper-${paper.id}.txt`, "utf8");
  assert.ok(paperText.length > 1000, `Paper ${paper.id.toUpperCase()} plain-text download is unexpectedly empty`);
  assert.ok(paperText.includes("Practice Paper " + paper.id.toUpperCase()), `Paper ${paper.id.toUpperCase()} title is not normalized`);
  assert.ok(solutionText.length > 1000, `Paper ${paper.id.toUpperCase()} solution download is unexpectedly empty`);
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
      const file = exportRoot + "/data/mt200/" + kind + "/paper-" + paper + ".txt";
      assert.ok(readFileSync(file, "utf8").length > 1000, "Exported MT200 file is missing or empty: " + file);
    }
  }
  const landing = readFileSync(exportRoot + "/mt200/index.html", "utf8");
  for (const paper of ["I", "II", "III", "IV"]) {
    const suffix = paper.toLowerCase();
    assert.ok(landing.includes("/metallurgy/data/mt200/papers/paper-" + suffix + ".txt"), "Missing paper download link " + paper);
    assert.ok(landing.includes("/metallurgy/data/mt200/solutions/paper-" + suffix + ".txt"), "Missing solution download link " + paper);
  }
  assert.ok(landing.includes("download=\"MT200-Paper-I.txt\""), "Paper download attribute is missing");
  assert.ok(landing.includes("download=\"MT200-Paper-I-Model-Solutions.txt\""), "Solution download attribute is missing");
  const practice = readFileSync(exportRoot + "/mt200/practice/index.html", "utf8");
  assert.ok(practice.includes("/metallurgy/data/mt200/papers/paper-i.txt"), "Practice paper download is missing");
  assert.ok(practice.includes("/metallurgy/data/mt200/solutions/paper-i.txt"), "Practice solution download is missing");
  console.log("MT200 exported paper/solution links and all eight plain-text assets passed.");
}
