import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(".");
const taxonomy = JSON.parse(readFileSync(resolve(root, "shared/studies/academic-taxonomy.json"), "utf8"));
const home = readFileSync(resolve(root, "index.html"), "utf8");
const mathematics = readFileSync(resolve(root, "mathematics/index.html"), "utf8");
const computerScience = readFileSync(resolve(root, "computer-science/index.html"), "utf8");
const searchConfig = JSON.parse(readFileSync(resolve(root, "content-engine.config.json"), "utf8"));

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
  assert.ok(!registrations.has(descriptor[1]), "Duplicate Studies registration ID: " + descriptor[1]);
  registrations.set(descriptor[1], { descriptor: { id: descriptor[1], route: descriptor[2] } });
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
const academic = directoryById.get("studies-disciplines");
const interdisciplinary = directoryById.get("interdisciplinary-paths");
assert.deepEqual(academic.items.map((item) => item.id), ["metallurgy", "mathematics", "computer-science", "humanities"],
  "Studies & Disciplines must contain only academic disciplines");
assert.deepEqual(interdisciplinary.items.map((item) => item.id), ["quant-trading"],
  "Quantitative Finance & Trading must remain a separate interdisciplinary pathway");

for (const directory of taxonomy.directories) {
  addId(directory);
  for (const item of directory.items) {
    addId(item);
    assertRoute(item.route, item.title);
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
  "Every app-owned Studies registration must have exactly one academic/interdisciplinary placement");

const csDiscipline = academic.items.find((item) => item.id === "computer-science");
assert.equal(csDiscipline.branches.length, 5, "Computer Science must retain five academic branches");
assert.ok(csDiscipline.branches.every((branch) => branch.subjects.length > 0), "Every Computer Science branch must classify subjects");
assert.ok(csDiscipline.branches.flatMap((branch) => branch.subjects).every((subject) => subject.status === "planned" && subject.curriculumReadiness === "planned"), "Computer Science subjects without authored Limitless courses must remain planned");
assert.ok(computerScience.toLowerCase().includes("curated external") && computerScience.includes("Mathematics stays canonical"), "Computer Science route must distinguish curated resources from internal courses and preserve Mathematics ownership");
assert.ok(home.includes('href="computer-science/"'), "Homepage must link Computer Science");
assert.ok(searchConfig.html.categoryRules.some((rule) => rule.prefix === "computer-science/" && rule.category === "Computer Science"), "Search category mismatch for Computer Science");
const branches = academic.items.find((item) => item.id === "mathematics").branches;
assert.equal(branches.length, 9, "Mathematics must retain nine branches");
const subjects = branches.flatMap((branch) => branch.subjects);
assert.equal(subjects.filter((item) => item.status === "available").length, 6, "Mathematics must retain six available study routes");
assert.equal(subjects.filter((item) => item.status === "planned").length, 24, "Mathematics must retain 24 planned subjects");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "published").length, 2, "Mathematics must identify two published curricula");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "partial").length, 2, "Mathematics must identify two partial curricula");
assert.equal(subjects.filter((item) => item.curriculumReadiness === "empty").length, 2, "Mathematics must identify two empty curriculum routes");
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
  const expectedLabel = subject.id === "game-theory" && subject.status === "available"
    ? "No lessons published · Related"
    : ({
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
assert.equal(subjects.find((item) => item.id === "game-theory")?.route, "game-theory/",
  "Game Theory must remain under Applied Mathematics with its existing route");

for (const item of academic.items) {
  assert.ok(home.includes('href="' + item.route + '"'), item.title + " must remain linked from Studies & Disciplines");
}
const quant = interdisciplinary.items[0];
assert.ok(home.includes('id="interdisciplinary-paths"'), "Homepage must retain the Interdisciplinary Paths section");
assert.ok(home.includes('href="' + quant.route + '"'), "Quantitative Finance & Trading must remain linked from Interdisciplinary Paths");
assert.ok(mathematics.includes('href="../game-theory/"'), "Game Theory must remain linked from the Mathematics branch page");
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
  ["game-theory/", "Mathematics"],
  ["quant-trading/", "Quantitative Finance"],
]) {
  assert.ok(searchConfig.html.categoryRules.some((rule) => rule.prefix === prefix && rule.category === category),
    "Search category mismatch for " + prefix);
}
console.log("Academic taxonomy valid: 4 academic disciplines, 1 interdisciplinary path, 9 Mathematics branches, 5 Computer Science branches, 10 registrations and Math Trainer classified as a tool.");
