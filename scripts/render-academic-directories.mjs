import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(".");
const taxonomy = JSON.parse(readFileSync(resolve(root, "shared/studies/academic-taxonomy.json"), "utf8"));
const homePath = resolve(root, "index.html");
const mathPath = resolve(root, "mathematics/index.html");
const home = readFileSync(homePath, "utf8");
const mathematics = readFileSync(mathPath, "utf8");

const cards = {
  mathematics: ["∑", "learning-blue", "Open discipline"],
  "computer-science": ["⌘", "learning-green", "Explore discipline"],
  metallurgy: ["⚗", "learning-violet", "Open module"],
  humanities: ["◎", "learning-gold", "Explore knowledge"],
  "quant-trading": ["⌁", "learning-green", "Open pathway"],
  "game-theory": ["♟", "learning-gold", "Open domain"],
  chess: ["♞", "learning-purple", "Coming soon"],
};
const branches = {
  analysis: "∫",
  algebra: "⊞",
  "number-theory": "ℕ",
  "geometry-topology": "△",
  "probability-stochastic": "◇",
  statistics: "σ",
  "logic-foundations": "⊢",
  "discrete-mathematics": "⌘",
  "applied-mathematics": "∇",
};

const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const allItems = (id) => taxonomy.directories.find((d) => d.id === id)?.items ?? [];
const studies = allItems("studies-disciplines");
const interdisciplinary = allItems("interdisciplinary-paths");
const gamesStrategy = allItems("games-strategy");

function homeCard(item, label) {
  const meta = cards[item.id];
  if (!meta) throw new Error("Missing homepage presentation metadata: " + item.id);
  const content = '<span class="learning-symbol">' + meta[0] + '</span><span class="learning-label">' + esc(label) + '</span><strong>' + esc(item.title) + '</strong><small>' + esc(item.description) + '</small><span class="card-open">' + esc(meta[2]) + (item.status === "planned" ? "" : " →") + '</span>';
  return item.status === "planned"
    ? '          <div class="learning-card ' + meta[1] + '" aria-disabled="true">' + content + '</div>'
    : '          <a class="learning-card ' + meta[1] + '" href="' + esc(item.route) + '">' + content + '</a>';
}
function replaceBetween(source, start, end, content, label) {
  const i = source.indexOf(start), j = source.indexOf(end);
  if (i < 0 || j < i) throw new Error(label + " markers are missing or out of order");
  return source.slice(0, i + start.length) + "\n" + content + "\n        " + source.slice(j);
}
function renderHome() {
  let result = replaceBetween(home, "<!-- academic-directory:studies:start -->", "<!-- academic-directory:studies:end -->", studies.map((item) => homeCard(item, "STUDY")).join("\n"), "Homepage Studies");
  result = replaceBetween(result, "<!-- academic-directory:interdisciplinary:start -->", "<!-- academic-directory:interdisciplinary:end -->", interdisciplinary.map((item) => homeCard(item, "INTERDISCIPLINARY")).join("\n"), "Homepage interdisciplinary");
  result = replaceBetween(result, "<!-- academic-directory:games-strategy:start -->", "<!-- academic-directory:games-strategy:end -->", gamesStrategy.map((item) => homeCard(item, "GAMES & STRATEGY")).join("\n"), "Homepage Games & Strategy");
  return result;
}
function renderMathBranch(branch, index) {
  const meta = branches[branch.id];
  if (!meta) throw new Error("Missing Mathematics branch presentation metadata: " + branch.id);
  const subjectCards = branch.subjects.map((subject) => {
    const available = subject.status === "available";
    const readinessLabels = {
      published: "Curriculum published",
      partial: "Partial curriculum",
      empty: "No lessons published",
      planned: "Planned",
    };
    const readinessClass = {
      published: "math-subject-published",
      partial: "math-subject-partial",
      empty: "math-subject-empty",
      planned: "math-subject-planned",
    };
    const label = readinessLabels[subject.curriculumReadiness];
    const className = "math-subject-card " +
      (available ? "math-subject-available " + readinessClass[subject.curriculumReadiness] : "math-subject-planned");
    const content = '<span class="math-subject-state">' + label + '</span><strong>' + esc(subject.title) + '</strong><small>' + esc(subject.description ?? "") + '</small>';
    return available
      ? '            <a class="' + className + '" href="../' + esc(subject.route) + '">' + content + '</a>'
      : '            <div class="' + className + '" aria-disabled="true">' + content + '</div>';
  }).join("\n");
  return '        <section class="math-branch" id="' + esc(branch.id) + '" aria-labelledby="' + esc(branch.id) + '-title">\n' +
    '          <header class="math-branch-header">\n' +
    '            <span class="math-branch-symbol" aria-hidden="true">' + meta + '</span>\n' +
    '            <div><span class="math-branch-index">BRANCH ' + String(index + 1).padStart(2, "0") + '</span><h3 id="' + esc(branch.id) + '-title">' + esc(branch.title) + '</h3><p>' + esc(branch.description) + '</p></div>\n' +
    '          </header>\n          <div class="math-subject-grid">\n' + subjectCards + '\n          </div>\n        </section>';
}
function renderMathematics() {
  const item = studies.find((entry) => entry.id === "mathematics");
  if (!item?.branches) throw new Error("Mathematics branches are missing from the academic taxonomy");
  return replaceBetween(mathematics, "<!-- academic-directory:branches:start -->", "<!-- academic-directory:branches:end -->", item.branches.map(renderMathBranch).join("\n\n"), "Mathematics branches");
}
function output(path, current, next) {
  if (current === next) return false;
  if (process.argv.includes("--check")) throw new Error(path + " is stale; run node scripts/render-academic-directories.mjs");
  writeFileSync(path, next);
  return true;
}
const nextHome = renderHome();
const nextMath = renderMathematics();
if (process.argv.includes("--check")) {
  if (home !== nextHome || mathematics !== nextMath) throw new Error("Academic directory output is stale; regenerate it.");
  console.log("Academic directory output is current.");
} else {
  const changed = output(homePath, home, nextHome) | output(mathPath, mathematics, nextMath);
  console.log(changed ? "Academic directories rendered." : "Academic directory output already current.");
}
