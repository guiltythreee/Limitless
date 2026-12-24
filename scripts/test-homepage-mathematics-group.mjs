import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildAcademicSearchCategoryRules } from "../shared/studies/academic-taxonomy.mjs";

const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const mathematics = readFileSync(new URL("../mathematics/index.html", import.meta.url), "utf8");
const mathematicsCss = readFileSync(new URL("../mathematics/mathematics.css", import.meta.url), "utf8");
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
assert.ok(interdisciplinaryStart >= 0 && interdisciplinaryEnd > interdisciplinaryStart, "Interdisciplinary Exploration directory must exist");
const interdisciplinarySection = home.slice(interdisciplinaryStart, interdisciplinaryEnd);
assert.ok(interdisciplinarySection.includes('href="quant-trading/"'), "Quant Trading must remain available in Interdisciplinary Paths");
assert.ok(interdisciplinarySection.includes("<strong>Quantitative Finance &amp; Trading</strong>"), "Quant Trading must be labelled as a quantitative-finance pathway");
assert.ok(studiesSection.includes('href="metallurgy/"'), "Metallurgy must remain in the academic-discipline directory");
assert.ok(!studiesSection.includes('href="humanities/"'), "Humanities must not be presented as a single academic discipline");
assert.ok(!interdisciplinarySection.includes('href="humanities/"'), "The draft-only Humanities domain must remain hidden from the homepage until its graph is publishable");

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
    "available": [
      [
        "Guesstimation",
        "../guesstimation/"
      ]
    ],
    "planned": [
      "Optimization",
      "Numerical Analysis",
      "Mathematical Modelling",
      "Operations Research"
    ]
  }
];
const availableSubjectCount = branches.reduce((total, branch) => total + branch.available.length, 0);
const plannedSubjectCount = branches.reduce((total, branch) => total + branch.planned.length, 0);
assert.equal((mathematics.match(/class="math-branch"/g) || []).length, branches.length, "All nine mathematical branches must remain visible");
assert.equal((mathematics.match(/class="math-subject-card math-subject-available/g) || []).length, availableSubjectCount, "Every available mathematical study route must remain clickable");
assert.equal((mathematics.match(/class="math-subject-card math-subject-planned"/g) || []).length, plannedSubjectCount, "Every planned subject must have a Coming Soon card");
assert.ok(mathematics.includes("<h1>Mathematics</h1>"));
assert.ok(mathematics.includes('href="../" aria-label="Limitless home"'));
assert.ok(mathematics.includes("<!-- site-nav:start -->") && mathematics.includes("<!-- site-nav:end -->"));
assert.match(mathematics, /<details class="mathematics-mobile-nav">[\s\S]*?<summary>Site links<\/summary>/,
  "Mathematics must provide a collapsed mobile site-navigation disclosure");
assert.equal((mathematics.match(/<!-- site-nav:start -->/g) || []).length, 1,
  "Desktop and mobile must share one canonical site-navigation projection");
assert.match(mathematicsCss, /header\s+\.mathematics-mobile-nav:not\(\[open\]\)\s*>\s*\.mathematics-global/,
  "Desktop navigation remains visible when the mobile disclosure is closed");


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
    const label = 'aria-label="' + name + ', coming soon"';
    const labelIndex = section.indexOf(label);
    assert.ok(labelIndex >= 0, name + " must have an accessible Coming Soon card");
    const cardStart = section.lastIndexOf('<div class="math-subject-card math-subject-planned"', labelIndex);
    const cardEnd = section.indexOf("</div>", labelIndex);
    assert.ok(cardStart >= 0 && cardEnd > cardStart, name + " must render as a complete non-interactive card");
    const card = section.slice(cardStart, cardEnd + 6);
    assert.ok(card.includes('<span class="math-subject-state">Coming Soon</span>'), name + " must be labelled Coming Soon");
    assert.ok(card.includes("<strong>" + name + "</strong>"), name + " must retain its taxonomy title");
    assert.ok(!card.includes("href="), name + " must not be clickable before a course is published");
  }
}
assert.ok(!mathematics.includes('href="../game-theory/"'), "Game Theory must be removed from Applied Mathematics");
assert.ok(mathematics.includes('href="../quant-trading/"'), "Quant Trading must remain discoverable as a separate interdisciplinary pathway");
assert.ok(mathematics.includes("Applied Mathematics, Mathematical Economics and Operations Research"), "Applied Mathematics branch must use the full academic classification");
assert.equal(home.split('href="quant-trading/"').length - 1, 1, "Quant Trading must appear exactly once in the separate interdisciplinary directory");
assert.ok(academicSearchRules.some(rule => rule.prefix === "game-theory/" && rule.category === "Games & Strategy"), "Game Theory search entries must be classified under Games & Strategy");
assert.ok(academicSearchRules.some(rule => rule.prefix === "chess/" && rule.category === "Games & Strategy"), "Chess route must be reserved under Games & Strategy");
const gamesStart = home.indexOf('<section class="dashboard-panel" id="games-strategy"');
const gamesEnd = home.indexOf("</section>", gamesStart);
assert.ok(gamesStart >= 0 && gamesEnd > gamesStart, "Games & Strategy directory must be present");
const gamesSection = home.slice(gamesStart, gamesEnd);
assert.ok(gamesSection.includes('href="game-theory/"'), "Game Theory must be listed under Games & Strategy");
assert.ok(gamesSection.includes("<strong>Chess</strong>") && gamesSection.includes('aria-disabled="true"'), "Chess must be discoverable as a non-interactive Coming Soon card");
assert.ok(!gamesSection.includes('href="chess/"'), "Chess must not expose an unpublished route");
assert.ok(academicSearchRules.some(rule => rule.prefix === "quant-trading/" && rule.category === "Quantitative Finance"), "Quant Trading search entries must be classified under Quantitative Finance");
assert.ok(academicSearchRules.some(rule => rule.prefix === "mathematics/" && rule.category === "Mathematics"),
  "Mathematics landing page must be indexed in the Mathematics search category");
for (const route of ["probability/studies/", "statistics/studies/", "logical-reasoning/studies/", "calculus/", "combinatorics/", "guesstimation/", "linear-algebra/studies/"]) {
  assert.equal(home.split('href="' + route + '"').length - 1, 0, route + " must remain nested under the Mathematics landing page");
}
console.log("Mathematics directory: available branches and routes are visible; future subjects remain internal.");
