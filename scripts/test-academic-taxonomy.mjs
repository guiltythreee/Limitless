import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  buildAcademicNavigation,
  buildAcademicSearchCategoryRules,
  buildStudyCurriculumStateIndex,
  flattenAcademicTaxonomy,
} from "../shared/studies/academic-taxonomy.mjs";

const root = resolve(".");
const taxonomy = JSON.parse(readFileSync(resolve(root, "shared/studies/academic-taxonomy.json"), "utf8"));
const home = readFileSync(resolve(root, "index.html"), "utf8");
const mathematics = readFileSync(resolve(root, "mathematics/index.html"), "utf8");
const computerScience = readFileSync(resolve(root, "computer-science/index.html"), "utf8");
const searchConfig = JSON.parse(readFileSync(resolve(root, "content-engine.config.json"), "utf8"));
const generatedNavigation = JSON.parse(readFileSync(resolve(root, "shared/studies/academic-navigation.json"), "utf8"));
const studiesCatalogueSource = readFileSync(resolve(root, "studies-catalog.js"), "utf8");
const studiesCatalogueMatch = /globalThis\.LIMITLESS_STUDIES_CATALOG = ([\s\S]*?);\n/.exec(studiesCatalogueSource);
assert.ok(studiesCatalogueMatch, "Generated Studies catalogue must contain its structural catalogue projection");
const studiesCatalogue = JSON.parse(studiesCatalogueMatch[1]);
const navigation = buildAcademicNavigation(taxonomy);
const navigationNodes = flattenAcademicTaxonomy(taxonomy);
const navigationById = new Map(navigationNodes.map((item) => [item.id, item]));
const academicSearchRules = buildAcademicSearchCategoryRules(taxonomy);
const curriculumStates = buildStudyCurriculumStateIndex(taxonomy);

// Route availability and authored curriculum readiness are distinct dimensions.
assert.deepEqual(curriculumStates.get("calculus"), {
  taxonomyId: "calculus",
  routeAvailability: "available",
  curriculumReadiness: "partial",
});
assert.deepEqual(curriculumStates.get("probability"), {
  taxonomyId: "probability",
  routeAvailability: "available",
  curriculumReadiness: "published",
});
assert.deepEqual(curriculumStates.get("statistics"), {
  taxonomyId: "statistics-subject",
  routeAvailability: "available",
  curriculumReadiness: "empty",
});
assert.deepEqual(curriculumStates.get("game-theory"), {
  taxonomyId: "game-theory",
  routeAvailability: "available",
  curriculumReadiness: "partial",
});
assert.deepEqual(curriculumStates.get("chess"), {
  taxonomyId: "chess",
  routeAvailability: "planned",
  curriculumReadiness: "partial",
});
assert.deepEqual(curriculumStates.get("real-analysis"), {
  taxonomyId: "real-analysis",
  routeAvailability: "planned",
  curriculumReadiness: "planned",
});
assert.equal(curriculumStates.get("analysis").routeAvailability, "unavailable",
  "a taxonomy branch without a route must not be treated as a launchable course");

// The hierarchy and route-category builders must fail closed on malformed inputs.
const duplicateIdFixture = {
  directories: [{
    id: "studies",
    items: [{
      id: "discipline",
      title: "Discipline",
      kind: "academic-discipline",
      branches: [{ id: "duplicate", title: "Branch", subjects: [{ id: "duplicate", title: "Subject" }] }],
    }],
  }],
  tools: [],
};
assert.throws(() => flattenAcademicTaxonomy(duplicateIdFixture), /duplicate academic taxonomy ID/,
  "Duplicate IDs anywhere in the hierarchy must fail validation");

const conflictingSearchFixture = {
  directories: [{
    id: "studies",
    items: [{
      id: "catalog",
      title: "Catalog",
      kind: "academic-discipline",
      route: "catalog/",
      searchCategory: "Catalog",
      branches: [{
        id: "catalog-branch",
        title: "Catalog branch",
        subjects: [{
          id: "catalog-special",
          title: "Special catalog",
          route: "catalog/special/",
          searchCategory: "Special",
        }],
      }],
    }],
  }],
  tools: [],
};
assert.throws(() => buildAcademicSearchCategoryRules(conflictingSearchFixture), /Conflicting academic search categories/,
  "Overlapping routes must not silently inherit conflicting search categories");

// The generated navigation is a projection, never a competing source of truth.
assert.deepEqual(generatedNavigation, navigation, "Generated academic navigation is stale; run scripts/render-academic-navigation.mjs");
assert.equal(navigationNodes.length, navigation.nodes.length, "Every taxonomy node must appear in the navigation projection");
for (const node of navigationNodes) {
  assert.ok(node.id && navigationById.get(node.id) === node, "Taxonomy navigation IDs must be unique: " + node.id);
  if (node.parentId) {
    const parent = navigationById.get(node.parentId);
    assert.ok(parent, node.id + " has a missing parent " + node.parentId);
    assert.ok(parent.childIds.includes(node.id), node.id + " is missing from its parent's child list");
  }
  for (const childId of node.childIds) {
    assert.equal(navigationById.get(childId)?.parentId, node.id, node.id + " has a child with a mismatched parent");
  }
  const ancestors = new Set([node.id]);
  let parentId = node.parentId;
  while (parentId) {
    assert.ok(!ancestors.has(parentId), "Academic hierarchy contains a cycle at " + parentId);
    ancestors.add(parentId);
    parentId = navigationById.get(parentId)?.parentId ?? null;
  }
  if (node.kind !== "directory") {
    assert.ok(node.description.trim(), node.id + " must own its display description in the taxonomy");
  }
  if (node.route && node.kind !== "learning-tool") {
    assert.ok(node.searchCategory, node.id + " must own its search category in the taxonomy");
  }
}
const configuredPrefixes = new Set(searchConfig.html.categoryRules.map((rule) => rule.prefix));
for (const rule of academicSearchRules) {
  assert.ok(!configuredPrefixes.has(rule.prefix),
    "Academic search category must not be maintained twice: " + rule.prefix);
}
assert.deepEqual(searchConfig.html.categoryRules.map((rule) => rule.prefix).sort(),
  ["codeforces-red/", "competition/", "meta/", "tools/"].sort(),
  "Only non-academic search categories should remain in content-engine.config.json");
assert.ok(searchConfig.html.categoryRules.some((rule) => rule.prefix === "tools/" && rule.category === "Tools"),
  "Non-academic tool search category must stay with the content-engine configuration");
const mathTrainer = navigationById.get("math-trainer");
assert.equal(mathTrainer.kind, "learning-tool", "Math Trainer must remain a tool, not an academic discipline");
assert.equal(mathTrainer.academicDiscipline, false, "Math Trainer must remain outside academic classification");
assert.equal(mathTrainer.searchCategory, "Tools", "Math Trainer search label must remain explicit");

// Breadcrumb ancestry and rendered consumers must follow the taxonomy hierarchy.
const mathRouteEntry = navigation.routes.find((item) => item.route === "mathematics/");
const quantRouteEntry = navigation.routes.find((item) => item.route === "quant-trading/");
assert.deepEqual(mathRouteEntry.breadcrumbs.map((item) => item.id), ["studies-disciplines", "mathematics"]);
assert.deepEqual(quantRouteEntry.breadcrumbs.map((item) => item.id), ["interdisciplinary-paths", "quant-trading"]);
const gameTheoryRouteEntry = navigation.routes.find((item) => item.route === "game-theory/");
assert.deepEqual(gameTheoryRouteEntry.breadcrumbs.map((item) => item.id), ["games-strategy", "game-theory"]);
assert.deepEqual(navigation.routes.find((item) => item.route === "chess/").breadcrumbs.map((item) => item.id), ["games-strategy", "chess"]);
assert.equal(navigationById.get("studies-disciplines").anchor, "continue-learning");
assert.equal(navigationById.get("interdisciplinary-paths").anchor, "interdisciplinary-paths");
assert.equal(navigationById.get("games-strategy").anchor, "games-strategy");
assert.ok(mathematics.includes("<!-- academic-breadcrumb:start -->") && mathematics.includes("<!-- academic-breadcrumb:end -->"),
  "Mathematics breadcrumb must be generated from the academic taxonomy");
assert.ok(mathematics.includes("../#continue-learning") && mathematics.includes("<strong>Mathematics</strong>"),
  "Mathematics breadcrumb must retain the taxonomy-derived hierarchy");
const quantPage = readFileSync(resolve(root, "quant-trading/index.html"), "utf8");
assert.ok(quantPage.includes("<!-- academic-breadcrumb:start -->") && quantPage.includes("<!-- academic-breadcrumb:end -->"),
  "Quant Trading breadcrumb must be generated from the academic taxonomy");
assert.ok(quantPage.includes("../#interdisciplinary-paths") && quantPage.includes("<strong>Quant Trading</strong>"),
  "Quant Trading breadcrumb must retain the interdisciplinary placement");
const gameTheoryPage = readFileSync(resolve(root, "game-theory/index.html"), "utf8");
assert.ok(gameTheoryPage.includes("<!-- academic-breadcrumb:start -->") && gameTheoryPage.includes("<!-- academic-breadcrumb:end -->"),
  "Game Theory breadcrumb must be generated from the canonical taxonomy");
assert.ok(gameTheoryPage.includes("../#games-strategy") && gameTheoryPage.includes("<strong>Game Theory</strong>"),
  "Game Theory must have a Games & Strategy breadcrumb");

assert.equal(taxonomy.version, 1, "Academic taxonomy schema version must be explicit");
assert.ok(Array.isArray(taxonomy.directories), "Academic directories must be declared");
// Parse the registration manifest and descriptor literals without importing or executing
// discipline modules (some app-owned registrations have bundler-resolved directory imports).
const manifest = readFileSync(resolve(root, "shared/studies/registrations.ts"), "utf8");
const importEntries = [...manifest.matchAll(/import\s*\{\s*(\w+)\s*\}\s*from\s*["']([^"']+)["']/g)]
  .map((match) => ({ symbol: match[1], path: match[2] }));
const registryArray = /export\s+const\s+STUDY_REGISTRATIONS\s*=\s*\[([\s\S]*?)\]\s*;/m.exec(manifest);
assert.ok(registryArray, "STUDY_REGISTRATIONS array must be declared");
const listedSymbols = [...registryArray[1].matchAll(/\b([A-Z0-9_]+_STUDIES_REGISTRATION)\b/g)].map((match) => match[1]);
assert.deepEqual([...listedSymbols].sort(), importEntries.map((item) => item.symbol).sort(),
  "Every imported Studies registration must appear exactly once in the canonical manifest");
const registrations = new Map();
for (const entry of importEntries) {
  const registrationPath = resolve(root, "shared/studies", entry.path);
  const source = readFileSync(registrationPath, "utf8");
  const descriptor = /descriptor\s*:\s*\{\s*id\s*:\s*["']([^"']+)["'][\s\S]*?route\s*:\s*["']([^"']+)["']/m.exec(source);
  assert.ok(descriptor, "Could not statically read descriptor id/route from " + entry.path);
  const kind = /descriptor\s*:\s*\{[^}]*?kind\s*:\s*["']([^"']+)["']/m.exec(source)?.[1] ?? "discipline";
  assert.ok(!registrations.has(descriptor[1]), "Duplicate Studies registration ID: " + descriptor[1]);
  registrations.set(descriptor[1], { descriptor: { id: descriptor[1], route: descriptor[2], kind } });
}
const ids = new Set();
const registeredRoutes = new Set();
const addId = (item) => {
  assert.ok(item.id && !ids.has(item.id), "Missing or duplicate taxonomy ID: " + item.id);
  ids.add(item.id);
};
const normalize = (route) => "/" + String(route).replace(/^\/+|\/+$/g, "") + "/";
const assertRoute = (route, label) => {
  assert.ok(route, label + " must declare a route");
  assert.ok(existsSync(resolve(root, route)), label + " route does not exist: " + route);
};

const directoryById = new Map(taxonomy.directories.map((item) => [item.id, item]));
assert.ok(directoryById.has("studies-disciplines"), "Academic directory is missing");
assert.ok(directoryById.has("interdisciplinary-paths"), "Interdisciplinary directory is missing");
assert.ok(directoryById.has("games-strategy"), "Games & Strategy directory is missing");
const academic = directoryById.get("studies-disciplines");
const interdisciplinary = directoryById.get("interdisciplinary-paths");
const gamesStrategy = directoryById.get("games-strategy");
assert.deepEqual(academic.items.map((item) => item.id), ["metallurgy", "mathematics", "computer-science", "humanities"],
  "Studies & Disciplines must contain only academic disciplines");
assert.deepEqual(interdisciplinary.items.map((item) => item.id), ["quant-trading"],
  "Quantitative Finance & Trading must remain a separate interdisciplinary pathway");
assert.deepEqual(gamesStrategy.items.map((item) => item.id), ["game-theory", "chess"],
  "Games & Strategy must own Game Theory and Chess as learning domains");

for (const directory of taxonomy.directories) {
  addId(directory);
  for (const item of directory.items) {
    addId(item);
    if (item.status === "planned") {
      assert.ok(item.route, item.title + " planned learning domain must reserve its stable route");
      assert.ok(item.curriculumReadiness && item.curriculumReadiness !== "planned",
        item.title + " may have partial internal work while its public route remains planned");
      assert.ok(!home.includes('href="' + item.route + '"'),
        item.title + " must not be linked before its public route is published");
      if (item.sourceWorkspace) {
        assert.ok(existsSync(resolve(root, item.sourceWorkspace, "app/page.tsx")),
          item.title + " source workspace must contain a first-use page");
      }
    } else {
      assertRoute(item.route, item.title);
    }
    if (item.registrationId) {
      const registration = registrations.get(item.registrationId);
      assert.ok(registration, item.title + " references a missing Studies registration");
      assert.equal(normalize(registration.descriptor.route), normalize("/" + item.route),
        item.title + " route differs from its app-owned registration");
      assert.ok(!registeredRoutes.has(item.registrationId), "Registration placed more than once: " + item.registrationId);
      registeredRoutes.add(item.registrationId);
    }
    if (item.branches) {
      assert.ok(["mathematics", "computer-science"].includes(item.id), "Only Mathematics and Computer Science currently own academic branches");
      for (const branch of item.branches) {
        addId(branch);
        for (const subject of branch.subjects) {
          addId(subject);
          assert.ok(["published", "partial", "empty", "planned"].includes(subject.curriculumReadiness),
            subject.title + " must declare curriculumReadiness independently of route status");
          if (subject.status === "available") {
            assert.ok(["published", "partial", "empty"].includes(subject.curriculumReadiness),
              subject.title + " with a route must declare an actual curriculum readiness state");
            assertRoute(subject.route, subject.title);
            assert.ok(subject.registrationId, subject.title + " must point to its app-owned registration");
            const registration = registrations.get(subject.registrationId);
            assert.ok(registration, subject.title + " registration is missing");
            assert.equal(normalize(registration.descriptor.route), normalize("/" + subject.route),
              subject.title + " route differs from its registration");
            assert.ok(!registeredRoutes.has(subject.registrationId), "Registration placed more than once: " + subject.registrationId);
            registeredRoutes.add(subject.registrationId);
          } else {
            assert.equal(subject.status, "planned", subject.title + " has an invalid status");
            assert.equal(subject.curriculumReadiness, "planned", subject.title + " without a route must remain curriculum-planned");
            assert.ok(!subject.route && !subject.registrationId, subject.title + " planned subject must not expose a route or registration");
          }
        }
      }
    }
  }
}

for (const tool of taxonomy.tools) {
  addId(tool);
  assertRoute(tool.route, tool.title);
  assert.equal(tool.academicDiscipline, false, tool.title + " must remain classified as a tool");
}
assert.deepEqual([...registeredRoutes].sort(), [...registrations.keys()].sort(),
  "Every app-owned Studies registration must have exactly one canonical directory placement");
assert.equal(gamesStrategy.items.find((item) => item.id === "game-theory").registrationId, "game-theory",
  "Game Theory must retain its existing content/progress registration");
assert.equal(gamesStrategy.items.find((item) => item.id === "chess").sourceWorkspace, "chess-source",
  "Chess domain metadata must point to its existing source workspace");
assert.equal(gamesStrategy.items.find((item) => item.id === "chess").registrationId, "chess",
  "Chess must have one canonical Studies learning-domain registration");
assert.equal(registrations.size, 12, "All 12 app-owned Study registrations must be loaded by the canonical manifest");
assert.equal(registrations.get("game-theory").descriptor.kind, "learning-domain",
  "Game Theory must share the Games & Strategy learning-domain contract");
assert.equal(registrations.get("chess").descriptor.kind, "learning-domain",
  "Chess registration must use the learning-domain contract");
assert.equal(registrations.get("chess").descriptor.route, "/chess/",
  "Chess registration route must match its reserved taxonomy route");
const gameTheoryCatalogueEntry = studiesCatalogue.find((item) => item.id === "game-theory");
assert.equal(gameTheoryCatalogueEntry.directoryId, "games-strategy",
  "Tools catalogue must classify Game Theory using the canonical directory");
assert.equal(gameTheoryCatalogueEntry.directoryTitle, "Games & Strategy",
  "Tools catalogue must display the canonical Games & Strategy grouping");
const quantCatalogueEntry = studiesCatalogue.find((item) => item.id === "quant-trading");
assert.equal(quantCatalogueEntry.directoryId, "interdisciplinary-paths",
  "Interdisciplinary registrations must keep their canonical directory classification");
const chessCatalogueEntry = studiesCatalogue.find((item) => item.id === "chess");
assert.ok(chessCatalogueEntry, "Chess must appear in the canonical read-only Studies catalogue");
assert.equal(chessCatalogueEntry.kind, "learning-domain");
assert.equal(chessCatalogueEntry.directoryId, "games-strategy");
assert.equal(chessCatalogueEntry.directoryTitle, "Games & Strategy");
assert.equal(chessCatalogueEntry.status, "soon", "Unpublished Chess must remain non-clickable in Tools");
assert.equal(chessCatalogueEntry.courses.length, 1);
assert.ok(chessCatalogueEntry.content.some((item) => item.id === "chess-mate-in-one-first-puzzle" && item.kind === "practice-set"));

const csDiscipline = academic.items.find((item) => item.id === "computer-science");
assert.equal(csDiscipline.branches.length, 5, "Computer Science must retain five academic branches");
assert.ok(csDiscipline.branches.every((branch) => branch.subjects.length > 0), "Every Computer Science branch must classify subjects");
assert.ok(csDiscipline.branches.flatMap((branch) => branch.subjects).every((subject) => subject.status === "planned" && subject.curriculumReadiness === "planned"), "Computer Science subjects without authored Limitless courses must remain planned");
assert.ok(computerScience.toLowerCase().includes("curated external") && computerScience.includes("Mathematics stays canonical"), "Computer Science route must distinguish curated resources from internal courses and preserve Mathematics ownership");
assert.ok(home.includes('href="computer-science/"'), "Homepage must link Computer Science");
assert.ok(academicSearchRules.some((rule) => rule.prefix === "computer-science/" && rule.category === "Computer Science"), "Taxonomy search category mismatch for Computer Science");
const branches = academic.items.find((item) => item.id === "mathematics").branches;
assert.equal(branches.length, 9, "Mathematics must retain nine branches");
const subjects = branches.flatMap((branch) => branch.subjects);
assert.equal(subjects.filter((item) => item.status === "available").length, 6, "Mathematics must expose six available study routes after Game Theory moves to Games & Strategy");
assert.equal(subjects.filter((item) => item.status === "planned").length, 23, "Mathematics must retain 23 planned subjects");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "published").length, 2, "Mathematics must identify two published curricula");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "partial").length, 3, "Mathematics must identify three partial curricula after Game Theory moves to Games & Strategy");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "empty").length, 1, "Statistics is the only empty Mathematics route");
assert.ok(!subjects.some((item) => item.id === "game-theory"), "Game Theory must no longer be classified as a Mathematics subject");
for (const [readiness, label] of [
  ["published", "Curriculum published"],
  ["partial", "Partial curriculum"],
  ["empty", "No lessons published"],
  ["planned", "Planned"],
]) {
  assert.ok(mathematics.includes(label), "Mathematics directory must visibly distinguish " + readiness + " curriculum readiness");
}
for (const subject of subjects) {
  const title = "<strong>" + subject.title + "</strong>";
  const titleAt = mathematics.indexOf(title);
  assert.ok(titleAt >= 0, "Missing rendered Mathematics subject " + subject.id);
  const linkStart = mathematics.lastIndexOf('<a class="math-subject-card ', titleAt);
  const divStart = mathematics.lastIndexOf('<div class="math-subject-card ', titleAt);
  const cardStart = Math.max(linkStart, divStart);
  const card = mathematics.slice(cardStart, mathematics.indexOf("</", titleAt));
  const expectedLabel = ({
    published: "Curriculum published",
    partial: "Partial curriculum",
    empty: "No lessons published",
    planned: "Planned",
  })[subject.curriculumReadiness];
  assert.ok(card.includes(expectedLabel), subject.title + " rendered readiness label must match taxonomy");
  if (subject.status === "available") {
    assert.ok(card.includes('href="../' + subject.route + '"'), subject.title + " must keep its existing route");
  } else {
    assert.ok(!card.includes("href="), subject.title + " planned entry must not link to a nonexistent route");
  }
}
const gameTheory = gamesStrategy.items.find((item) => item.id === "game-theory");
assert.equal(gameTheory.route, "game-theory/", "Game Theory must retain its existing route");
assert.equal(gameTheory.status, "available", "The existing Game Theory route must remain available");
assert.equal(gameTheory.curriculumReadiness, "partial", "Game Theory must retain its truthful partial readiness");
const chess = gamesStrategy.items.find((item) => item.id === "chess");
assert.equal(chess.kind, "learning-domain", "Chess must be a first-class learning domain");
assert.equal(chess.status, "planned", "Chess must remain unpublished until static-export integration is complete");
assert.equal(chess.curriculumReadiness, "partial", "The working chess puzzle must not be represented as an empty curriculum");
assert.ok(!home.includes('href="chess/"'), "Unpublished Chess must not create a dead homepage link");
assert.ok(home.includes('id="games-strategy"'), "Homepage must expose the Games & Strategy directory");
assert.ok(home.includes('href="game-theory/"'), "Homepage must link the existing Game Theory learning domain");

for (const item of academic.items) {
  assert.ok(home.includes('href="' + item.route + '"'), item.title + " must remain linked from Studies & Disciplines");
}
const quant = interdisciplinary.items[0];
assert.ok(home.includes('id="interdisciplinary-paths"'), "Homepage must retain the Interdisciplinary Paths section");
assert.ok(home.includes('href="' + quant.route + '"'), "Quantitative Finance & Trading must remain linked from Interdisciplinary Paths");
assert.ok(!mathematics.includes('href="../game-theory/"'), "Game Theory must no longer appear inside the Mathematics directory");
for (const branch of branches) {
  assert.ok(mathematics.includes('id="' + branch.id + '"'), "Mathematics page is missing branch " + branch.title);
  for (const subject of branch.subjects) {
    assert.ok(mathematics.includes("<strong>" + subject.title + "</strong>"), "Mathematics page is missing " + subject.title);
    if (subject.status === "available") {
      assert.ok(mathematics.includes('href="../' + subject.route + '"'), subject.title + " must retain its working route");
    } else {
      assert.ok(!mathematics.includes('href="../' + subject.route + '"'), subject.title + " must not become a dead link");
    }
  }
}
for (const [prefix, category] of [
  ["game-theory/", "Games & Strategy"],
  ["chess/", "Games & Strategy"],
  ["quant-trading/", "Quantitative Finance"],
  ["mathematics/", "Mathematics"],
  ["calculus/", "Calculus"],
  ["linear-algebra/", "Linear Algebra"],
  ["probability/", "Probability"],
  ["statistics/", "Statistics"],
  ["logical-reasoning/", "Logical Reasoning"],
  ["metallurgy/", "Metallurgy"],
  ["humanities/", "Humanities"],
]) {
  assert.ok(academicSearchRules.some((rule) => rule.prefix === prefix && rule.category === category),
    "Taxonomy search category mismatch for " + prefix);
}
console.log("Canonical taxonomy valid: 4 academic disciplines, 1 interdisciplinary pathway, 2 Games & Strategy learning domains (1 available, 1 planned), 9 Mathematics branches, 5 Computer Science branches, 12 registrations and Math Trainer classified as a tool.");
