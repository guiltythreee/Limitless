import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildAcademicSearchCategoryRules } from "../shared/studies/academic-taxonomy.mjs";

const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const mathematics = readFileSync(new URL("../mathematics/index.html", import.meta.url), "utf8");
const academicTaxonomy = JSON.parse(readFileSync(new URL("../shared/studies/academic-taxonomy.json", import.meta.url), "utf8"));
const academicSearchRules = buildAcademicSearchCategoryRules(academicTaxonomy);

assert.ok(home.includes("<h2>Studies &amp; Disciplines</h2>"));
assert.ok(home.includes('class="shortcut-card shortcut-mathematics" href="mathematics/'), "Mathematics shortcut must remain available");
const studiesStart = home.indexOf('<section class="dashboard-panel" id="continue-learning">');
const studiesEnd = home.indexOf("</section>", studiesStart);
assert.ok(studiesStart >= 0 && studiesEnd > studiesStart, "Studies & Disciplines section must exist");
const studiesSection = home.slice(studiesStart, studiesEnd);
assert.ok(studiesSection.includes('class="learning-card learning-blue" href="mathematics/"'), "Mathematics must appear in the Studies & Disciplines directory");
assert.ok(studiesSection.includes("<strong>Mathematics</strong>"), "Mathematics directory card must have a visible title");
assert.equal(home.split('href="mathematics/').length - 1, 2, "Mathematics must appear once in Featured Modules and once in Studies & Disciplines");
assert.ok(!studiesSection.includes('href="game-theory/"'), "Game Theory must not appear as a standalone academic discipline");
assert.ok(!studiesSection.includes('href="quant-trading/"'), "Quant Trading must not appear as a standalone academic discipline");
const interdisciplinaryStart = home.indexOf('<section class="dashboard-panel" id="interdisciplinary-paths"');
const interdisciplinaryEnd = home.indexOf("</section>", interdisciplinaryStart);
assert.ok(interdisciplinaryStart >= 0 && interdisciplinaryEnd > interdisciplinaryStart, "Interdisciplinary Paths directory must exist");
const interdisciplinarySection = home.slice(interdisciplinaryStart, interdisciplinaryEnd);
assert.ok(interdisciplinarySection.includes('href="quant-trading/"'), "Quant Trading must remain available in Interdisciplinary Paths");
assert.ok(interdisciplinarySection.includes("<strong>Quantitative Finance &amp; Trading</strong>"), "Quant Trading must be labelled as a quantitative-finance pathway");
const gamesStart = home.indexOf('<section class="dashboard-panel" id="games-strategy"');
const gamesEnd = home.indexOf("</section>", gamesStart);
assert.ok(gamesStart >= 0 && gamesEnd > gamesStart, "Games & Strategy directory must exist");
const gamesSection = home.slice(gamesStart, gamesEnd);
assert.ok(gamesSection.includes('href="game-theory/"'), "Game Theory must appear under Games & Strategy");
assert.ok(gamesSection.includes("<strong>Game Theory</strong>"), "Game Theory must remain visibly named in its learning domain");
assert.ok(gamesSection.includes("<strong>Chess</strong>"), "Chess must be discoverable as a planned Games & Strategy learning domain");
assert.ok(gamesSection.includes('aria-disabled="true"') && !gamesSection.includes('href="chess/"'),
  "Chess must be visibly marked as planned without linking to an unpublished public route");
assert.ok(studiesSection.includes('href="humanities/"') && studiesSection.includes('href="metallurgy/"'), "Unrelated disciplines must remain in place");

const branches = [
  {
    "id": "analysis",
    "title": "Analysis",
    "available": [
      [
        "Calculus",
        "../calculus/"
      ]
    ],
    "planned": [
      "Real Analysis",
      "Complex Analysis",
      "Functional Analysis"
    ]
  },
  {
    "id": "algebra",
    "title": "Algebra",
    "available": [
      [
        "Linear Algebra",
        "../linear-algebra/studies/"
      ]
    ],
    "planned": [
      "Abstract Algebra",
      "Group Theory",
      "Ring Theory"
    ]
  },
  {
    "id": "number-theory",
    "title": "Number Theory",
    "available": [],
    "planned": [
      "Elementary Number Theory",
      "Analytic Number Theory"
    ]
  },
  {
    "id": "geometry-topology",
    "title": "Geometry and Topology",
    "available": [],
    "planned": [
      "Euclidean Geometry",
      "Differential Geometry",
      "Topology"
    ]
  },
  {
    "id": "probability-stochastic",
    "title": "Probability and Stochastic Mathematics",
    "available": [
      [
        "Probability",
        "../probability/studies/"
      ]
    ],
    "planned": [
      "Stochastic Processes"
    ]
  },
  {
    "id": "statistics",
    "title": "Statistics",
    "available": [
      [
        "Statistics",
        "../statistics/studies/"
      ]
    ],
    "planned": [
      "Mathematical Statistics",
      "Statistical Inference"
    ]
  },
  {
    "id": "logic-foundations",
    "title": "Logic and Foundations",
    "available": [
      [
        "Logical Reasoning",
        "../logical-reasoning/studies/"
      ]
    ],
    "planned": [
      "Mathematical Logic",
      "Set Theory",
      "Proof Theory"
    ]
  },
  {
    "id": "discrete-mathematics",
    "title": "Discrete Mathematics",
    "available": [
      [
        "Combinatorics",
        "../combinatorics/"
      ]
    ],
    "planned": [
      "Graph Theory",
      "Discrete Structures"
    ]
  },
  {
    "id": "applied-mathematics",
    "title": "Applied Mathematics, Mathematical Economics and Operations Research",
    "available": [],
    "planned": [
      "Optimization",
      "Numerical Analysis",
      "Mathematical Modelling",
      "Operations Research"
    ]
  }
];
assert.equal((mathematics.match(/class="math-branch"/g) || []).length, 9, "Mathematics must expose exactly nine academic branches");
assert.equal((mathematics.match(/class="math-subject-card math-subject-available/g) || []).length, 6, "All six remaining mathematical study routes must remain available after Game Theory moves to Games & Strategy");
assert.equal((mathematics.match(/class="math-subject-card math-subject-planned"/g) || []).length, 23, "New subjects must be visible as planned, non-clickable entries");
assert.ok(mathematics.includes("<h1>Mathematics</h1>"));
assert.ok(mathematics.includes('href="../" aria-label="Limitless home"'));
assert.ok(mathematics.includes("<!-- site-nav:start -->") && mathematics.includes("<!-- site-nav:end -->"));

for (const branch of branches) {
  const marker = '<section class="math-branch" id="' + branch.id + '"';
  const start = mathematics.indexOf(marker);
  assert.ok(start >= 0, "Missing mathematics branch: " + branch.title);
  const end = mathematics.indexOf("</section>", start);
  assert.ok(end > start, "Unclosed mathematics branch: " + branch.title);
  const section = mathematics.slice(start, end);
  assert.ok(section.includes('<h3 id="' + branch.id + '-title">' + branch.title + "</h3>"), "Incorrect branch heading: " + branch.title);
  for (const [name, href] of branch.available) {
    assert.ok(section.includes('href="' + href + '"'), name + " must retain its existing route");
    assert.ok(section.includes("<strong>" + name + "</strong>"), name + " must be nested under " + branch.title);
  }
  for (const name of branch.planned) {
    const titleAt = section.indexOf("<strong>" + name + "</strong>");
    assert.ok(titleAt >= 0, name + " must be listed under " + branch.title);
    const cardStart = section.lastIndexOf('<div class="math-subject-card math-subject-planned"', titleAt);
    const cardEnd = section.indexOf("</div>", titleAt);
    assert.ok(cardStart >= 0 && cardEnd > titleAt, name + " must be a planned subject card");
    assert.ok(!section.slice(cardStart, cardEnd).includes("href="), name + " must not link to an unbuilt page");
  }
}
assert.ok(!mathematics.includes('href="../game-theory/"'), "Game Theory must no longer appear under Applied Mathematics");
assert.ok(mathematics.includes('href="../quant-trading/"'), "Quant Trading must remain discoverable as a separate interdisciplinary pathway");
assert.ok(mathematics.includes("Applied Mathematics, Mathematical Economics and Operations Research"), "Applied Mathematics branch must use the full academic classification");
assert.equal(home.split('href="quant-trading/"').length - 1, 1, "Quant Trading must appear exactly once in the separate interdisciplinary directory");
assert.ok(academicSearchRules.some(rule => rule.prefix === "game-theory/" && rule.category === "Games & Strategy"), "Game Theory search entries must be classified under Games & Strategy");
assert.ok(academicSearchRules.some(rule => rule.prefix === "chess/" && rule.category === "Games & Strategy"), "Chess route classification must be reserved in the Games & Strategy search taxonomy");
assert.ok(academicSearchRules.some(rule => rule.prefix === "quant-trading/" && rule.category === "Quantitative Finance"), "Quant Trading search entries must be classified under Quantitative Finance");
assert.ok(academicSearchRules.some(rule => rule.prefix === "mathematics/" && rule.category === "Mathematics"),
  "Mathematics landing page must be indexed in the Mathematics search category");
for (const route of ["probability/studies/", "statistics/studies/", "logical-reasoning/studies/", "calculus/", "combinatorics/", "linear-algebra/studies/"]) {
  assert.equal(home.split('href="' + route + '"').length - 1, 0, route + " must remain nested under the Mathematics landing page");
}
console.log("Mathematics architecture: nine branches; all current routes retained; future subjects marked planned; search category registered.");
