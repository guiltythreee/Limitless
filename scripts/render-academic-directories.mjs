import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(".");
const taxonomy = JSON.parse(readFileSync(resolve(root, "shared/studies/academic-taxonomy.json"), "utf8"));
const homePath = resolve(root, "index.html");
const mathPath = resolve(root, "mathematics/index.html");
const home = readFileSync(homePath, "utf8");
const mathematics = readFileSync(mathPath, "utf8");

const cards = {
  mathematics: ["∑", "learning-blue", "Explore nine academic branches, from analysis and algebra to probability and applied mathematics", "Open discipline"],
  "computer-science": ["⌘", "learning-green", "Algorithms, programming languages, computer systems and software engineering", "Explore discipline"],
  metallurgy: ["⚗", "learning-violet", "Thermodynamics, physical metallurgy and polymers", "Open module"],
  humanities: ["◎", "learning-gold", "Explore history, geography, economics and society through connected ideas", "Explore knowledge"],
  "quant-trading": ["⌁", "learning-green", "Mathematics, statistics, programming, quantitative research and financial markets", "Open pathway"],
};
const branches = {
  analysis: ["∫", "Change, limits, continuity and the rigorous study of functions."],
  algebra: ["⊞", "Linear structures and the abstract systems that govern algebraic operations."],
  "number-theory": ["ℕ", "Integers, primes, divisibility, congruences and arithmetic structure."],
  "geometry-topology": ["△", "Shape, space, curvature, continuity and geometric structure."],
  "probability-stochastic": ["◇", "Randomness, uncertainty, random variables and evolving random systems."],
  statistics: ["σ", "Learning from data through estimation, inference and statistical models."],
  "logic-foundations": ["⊢", "Formal reasoning, mathematical language, sets and the foundations of proof."],
  "discrete-mathematics": ["⌘", "Finite and countable structures, arrangements, networks and discrete systems."],
  "applied-mathematics": ["∇", "Mathematical methods for computation, optimisation, modelling, strategic interaction and economic decisions."],
};
const descriptions = {
  calculus:"Limits, continuity, derivatives, integrals and modelling.",
  "real-analysis":"Rigorous foundations of limits, sequences, continuity and integration.",
  "complex-analysis":"Functions of a complex variable and their analytic structure.",
  "functional-analysis":"Normed spaces, operators and infinite-dimensional analysis.",
  "linear-algebra":"Vectors, matrices, vector spaces, eigenvalues and transformations.",
  "abstract-algebra":"Algebraic structures, operations and structure-preserving maps.",
  "group-theory":"Symmetry, groups, subgroups and group actions.",
  "ring-theory":"Rings, ideals, homomorphisms and quotient structures.",
  "elementary-number-theory":"Divisibility, prime numbers, congruences and Diophantine equations.",
  "analytic-number-theory":"Analytic methods for understanding prime numbers and arithmetic functions.",
  "euclidean-geometry":"Points, lines, angles, geometric constructions and proofs.",
  "differential-geometry":"Curves, surfaces, manifolds and curvature.",
  topology:"Continuity, topological spaces, connectedness and compactness.",
  probability:"Events, random variables, distributions and expectation.",
  "stochastic-processes":"Random processes evolving over time or space.",
  "statistics-subject":"Statistical methods, data analysis and inference.",
  "mathematical-statistics":"Probability-based foundations of statistical methods.",
  "statistical-inference":"Estimation, confidence procedures and hypothesis testing.",
  "logical-reasoning":"Formal logic, deduction, proof techniques and problem solving.",
  "mathematical-logic":"Formal languages, predicates, models and logical systems.",
  "set-theory":"Sets, relations, functions, cardinality and axiomatic foundations.",
  "proof-theory":"Formal proofs, inference systems and the structure of derivations.",
  combinatorics:"Counting, arrangements, recurrence and extremal methods.",
  "graph-theory":"Vertices, edges, paths, trees, connectivity and networks.",
  "discrete-structures":"Relations, orders, recurrence, Boolean structures and finite systems.",
  "game-theory":"Strategic interaction, equilibria and mechanism design.",
  optimization:"Objective functions, constraints, convexity and optimal decisions.",
  "numerical-analysis":"Numerical methods, approximation, stability and error analysis.",
  "mathematical-modelling":"Representing real systems with mathematical structures.",
  "operations-research":"Optimisation and quantitative methods for complex decisions.",
};
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const allItems = (id) => taxonomy.directories.find((d) => d.id === id)?.items ?? [];
const studies = allItems("studies-disciplines");
const interdisciplinary = allItems("interdisciplinary-paths");

function homeCard(item, label) {
  const meta = cards[item.id];
  if (!meta) throw new Error("Missing homepage presentation metadata: " + item.id);
  return '          <a class="learning-card ' + meta[1] + '" href="' + esc(item.route) + '"><span class="learning-symbol">' + meta[0] + '</span><span class="learning-label">' + label + '</span><strong>' + esc(item.title) + '</strong><small>' + esc(meta[2]) + '</small><span class="card-open">' + esc(meta[3]) + ' →</span></a>';
}
function replaceBetween(source, start, end, content, label) {
  const i = source.indexOf(start), j = source.indexOf(end);
  if (i < 0 || j < i) throw new Error(label + " markers are missing or out of order");
  return source.slice(0, i + start.length) + "\n" + content + "\n        " + source.slice(j);
}
function renderHome() {
  let result = replaceBetween(home, "<!-- academic-directory:studies:start -->", "<!-- academic-directory:studies:end -->", studies.map((item) => homeCard(item, "STUDY")).join("\n"), "Homepage Studies");
  result = replaceBetween(result, "<!-- academic-directory:interdisciplinary:start -->", "<!-- academic-directory:interdisciplinary:end -->", interdisciplinary.map((item) => homeCard(item, "INTERDISCIPLINARY")).join("\n"), "Homepage interdisciplinary");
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
    const label = subject.id === "game-theory" && available
      ? "No lessons published · Related"
      : readinessLabels[subject.curriculumReadiness];
    const className = "math-subject-card " +
      (available ? "math-subject-available " + readinessClass[subject.curriculumReadiness] : "math-subject-planned") +
      (subject.id === "game-theory" ? " math-subject-related" : "");
    const content = '<span class="math-subject-state">' + label + '</span><strong>' + esc(subject.title) + '</strong><small>' + esc(descriptions[subject.id] ?? "") + '</small>';
    return available
      ? '            <a class="' + className + '" href="../' + esc(subject.route) + '">' + content + '</a>'
      : '            <div class="' + className + '" aria-disabled="true">' + content + '</div>';
  }).join("\n");
  return '        <section class="math-branch" id="' + esc(branch.id) + '" aria-labelledby="' + esc(branch.id) + '-title">\n' +
    '          <header class="math-branch-header">\n' +
    '            <span class="math-branch-symbol" aria-hidden="true">' + meta[0] + '</span>\n' +
    '            <div><span class="math-branch-index">BRANCH ' + String(index + 1).padStart(2, "0") + '</span><h3 id="' + esc(branch.id) + '-title">' + esc(branch.title) + '</h3><p>' + esc(meta[1]) + '</p></div>\n' +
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
