import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry } from "../shared/studies/registry.ts";
import { SITE_NAV } from "../shared/site-nav.mjs";

const ROOT = resolve(".");
const REGISTRY_PATH = resolve(ROOT, "content-registry.json");
const OUTPUT_PATH = resolve(ROOT, "content-registration-map.json");

function normalizeRoute(route) {
  const path = String(route ?? "/").split(/[?#]/, 1)[0];
  const rooted = "/" + path.replace(/^\/+/, "");
  return rooted === "/" ? "/" : rooted.replace(/\/+$/, "") + "/";
}

function navigationRoute(item) {
  const path = String(item.path ?? "").split(/[?#]/, 1)[0];
  return normalizeRoute(path ? (path.startsWith("/") ? path : "/" + path) : "/");
}

const registrationErrors = validateStudyRegistry(STUDY_REGISTRATIONS);
if (registrationErrors.length) {
  throw new Error("Invalid Studies registrations:\n" + registrationErrors.map((error) => "- " + error).join("\n"));
}

const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
if (!Array.isArray(registry.documents) || registry.count !== registry.documents.length) {
  throw new Error("Content registry is missing or inconsistent. Run the content engine first.");
}
const documentsByRoute = new Map();
for (const document of registry.documents) {
  const route = normalizeRoute(document.url);
  if (!documentsByRoute.has(route)) documentsByRoute.set(route, []);
  documentsByRoute.get(route).push(document);
}

const disciplines = STUDY_REGISTRATIONS.map((registration) => {
  const { descriptor, content, pathways } = registration;
  const route = normalizeRoute(descriptor.route);
  const routeDocument = (documentsByRoute.get(route) || [])
    .find((document) => document.category === descriptor.title);
  if (!routeDocument) {
    throw new Error("Studies discipline route is not represented in the content registry: "
      + descriptor.title + " -> " + route);
  }
  const categoryDocuments = registry.documents.filter((document) => document.category === descriptor.title);
  if (!categoryDocuments.length) throw new Error("No content documents found for Studies discipline: " + descriptor.title);
  const contentKinds = {};
  for (const item of content) contentKinds[item.kind] = (contentKinds[item.kind] || 0) + 1;
  return {
    id: descriptor.id,
    title: descriptor.title,
    status: descriptor.status,
    route,
    routeDocumentId: routeDocument.id,
    registeredContentCount: content.length,
    contentKinds,
    pathwayCount: pathways.length,
    registryDocumentCount: categoryDocuments.length,
    sourceGroups: [...new Set(categoryDocuments.map((document) => document.sourceGroup))].sort(),
  };
});

const navigation = SITE_NAV.map((item) => {
  const route = navigationRoute(item);
  const candidates = documentsByRoute.get(route) || [];
  if (!candidates.length) {
    throw new Error("Global navigation target is not represented in the content registry: "
      + item.key + " -> " + route);
  }
  return {
    key: item.key,
    label: item.label,
    route,
    targetDocumentId: candidates[0].id,
    targetCategory: candidates[0].category,
  };
});

const result = {
  version: 1,
  generatedAt: new Date().toISOString(),
  registryDocumentCount: registry.count,
  studyDisciplineCount: disciplines.length,
  navigationItemCount: navigation.length,
  disciplines,
  navigation,
};
await writeFile(OUTPUT_PATH, JSON.stringify(result, null, 2) + "\n", "utf8");

console.log("Studies/content registry bridge validated.");
console.log("Disciplines: " + disciplines.length + " | Navigation destinations: " + navigation.length);
for (const discipline of disciplines) {
  console.log("  " + discipline.title + ": " + discipline.registryDocumentCount
    + " indexed docs, " + discipline.registeredContentCount + " registered items, route " + discipline.route);
}
console.log("Generated content-registration-map.json.");
