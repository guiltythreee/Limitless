import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, extname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const CONFIG = JSON.parse(await readFile(join(ROOT, "content-engine.config.json"), "utf8"));
const REGISTRY_PATH = join(ROOT, "content-registry.json");
const SEARCH_PATH = join(ROOT, "search-index.json");
const ignoredDirectories = new Set(CONFIG.ignore.directories);
const ignoredPatterns = CONFIG.ignore.filenamePatterns.map((pattern) => new RegExp(pattern, "i"));

function isIgnored(path) {
  const parts = path.split("/");
  return parts.some((part) => ignoredDirectories.has(part))
    || ignoredPatterns.some((pattern) => pattern.test(parts.at(-1) || ""));
}
function cleanText(value) {
  return String(value ?? "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\\u([0-9a-f]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/\\n|\\r|\\t/g, " ")
    .replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ").trim();
}
function titleFromPath(path) {
  return basename(path).replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}
function categoryForPage(path) {
  return CONFIG.html.categoryRules.find((rule) => path.startsWith(rule.prefix))?.category
    || CONFIG.html.defaultCategory;
}
function flattenJson(value) {
  if (Array.isArray(value)) return value.map(flattenJson).join(" ");
  if (value && typeof value === "object") {
    return Object.entries(value).map(([key, child]) => key + " " + flattenJson(child)).join(" ");
  }
  return typeof value === "string" || typeof value === "number" ? String(value) : "";
}
function extractCodeText(source) {
  const literals = [];
  const pattern = /(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g;
  for (const match of source.matchAll(pattern)) {
    const value = match[2].replace(/\\n/g, " ").replace(/\\r/g, " ")
      .replace(/\\t/g, " ").replace(/\\(["'\x60\\])/g, "$1");
    if (value.trim().length >= 3) literals.push(value);
  }
  return literals.join(" ");
}
function htmlMetadata(source, fallbackTitle) {
  const title = source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || fallbackTitle;
  const descriptionTag = source.match(/<meta\b[^>]*name=["']description["'][^>]*>/i)?.[0] || "";
  const description = descriptionTag.match(/content=["']([^"']*)["']/i)?.[1] || "";
  const body = source.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || source;
  return { title: cleanText(title), content: cleanText(description + " " + body) };
}
async function walk(directory, onFile) {
  let entries;
  try { entries = await readdir(join(ROOT, directory), { withFileTypes: true }); }
  catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }
  entries.sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    const path = [directory, entry.name].filter(Boolean).join("/");
    if (isIgnored(path)) continue;
    if (entry.isDirectory()) await walk(path, onFile);
    else await onFile(path);
  }
}
function stableId(source, title, url) {
  return createHash("sha256").update(source + "|" + title + "|" + url).digest("hex").slice(0, 16);
}
function routeExists(route) {
  const cleanRoute = route.replace(/^\/+/, "");
  const candidates = cleanRoute
    ? [join(ROOT, cleanRoute, "index.html"), join(ROOT, cleanRoute + ".html"), join(ROOT, cleanRoute)]
    : [join(ROOT, "index.html")];
  return candidates.some((candidate) => {
    try { return requireStat(candidate); } catch { return false; }
  });
}
function requireStat(path) {
  // Keep route validation synchronous and dependency-free.
  return process.getBuiltinModule("node:fs").statSync(path).isFile();
}

export async function buildContentRegistry() {
  const documents = [];
  const seen = new Set();
  const add = ({ title, url, category, content, source, kind }) => {
    title = cleanText(title).slice(0, 180);
    content = cleanText(content).slice(0, 24000);
    if (!title || !url || !category || !content) return;
    const key = source + "|" + title.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    documents.push({ id: stableId(source, title, url), title, url, category, content, source, kind });
  };

  await walk("", async (path) => {
    if (!/\.html?$/i.test(path) || CONFIG.html.excludePaths.includes(path)
      || /(^|\/)404(?:\.html|\/index\.html)$/.test(path)) return;
    const source = await readFile(join(ROOT, path), "utf8");
    const metadata = htmlMetadata(source, titleFromPath(path));
    const url = "/" + path.replace(/index\.html?$/i, "").replace(/\.html?$/i, "");
    add({ ...metadata, url: url || "/", category: categoryForPage(path), source: path, kind: "page" });
  });

  for (const adapter of CONFIG.sources) {
    let found = 0;
    await walk(adapter.root, async (path) => {
      const extension = extname(path).toLowerCase();
      if (!adapter.extensions.includes(extension)) return;
      const raw = await readFile(join(ROOT, path), "utf8");
      let content = raw;
      if (extension === ".json") {
        try { content = flattenJson(JSON.parse(raw)); } catch { throw new Error("Invalid JSON content source: " + path); }
      } else if ([".ts", ".tsx", ".mjs", ".js"].includes(extension)) {
        content = extractCodeText(raw);
      }
      add({ title: titleFromPath(path), url: adapter.route, category: adapter.category,
        content, source: path, kind: "content" });
      found++;
    });
    if (!found) throw new Error("Configured content source contains no supported files: " + adapter.root);
  }

  documents.sort((a, b) => a.category.localeCompare(b.category)
    || a.title.localeCompare(b.title) || a.source.localeCompare(b.source));
  const registry = {
    version: CONFIG.version,
    generatedAt: new Date().toISOString(),
    count: documents.length,
    sources: CONFIG.sources.map(({ id, root, category, route }) => ({ id, root, category, route })),
    documents: documents.map(({ content, ...metadata }) => metadata)
  };
  const searchIndex = {
    version: CONFIG.version,
    generatedAt: registry.generatedAt,
    count: documents.length,
    documents
  };
  await writeFile(REGISTRY_PATH, JSON.stringify(registry, null, 2) + "\n", "utf8");
  await writeFile(SEARCH_PATH, JSON.stringify(searchIndex), "utf8");
  return { registry, searchIndex };
}

export async function validateContentArtifacts() {
  const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
  const search = JSON.parse(await readFile(SEARCH_PATH, "utf8"));
  if (!Array.isArray(registry.documents) || !Array.isArray(search.documents)
    || registry.count !== registry.documents.length || search.count !== search.documents.length) {
    throw new Error("Content registry or search index has an inconsistent document count.");
  }
  if (registry.documents.length !== search.documents.length) {
    throw new Error("Content registry and search index document totals differ.");
  }
  const ids = new Set();
  for (let i = 0; i < registry.documents.length; i++) {
    const item = registry.documents[i];
    const indexed = search.documents[i];
    if (!item.id || ids.has(item.id)) throw new Error("Missing or duplicate content ID: " + item.id);
    ids.add(item.id);
    if (!item.title || !item.url?.startsWith("/") || item.url.startsWith("//")
      || !item.category || !item.source || !["page", "content"].includes(item.kind)) {
      throw new Error("Invalid registry metadata: " + JSON.stringify(item));
    }
    if (item.id !== indexed.id || item.source !== indexed.source || !indexed.content) {
      throw new Error("Registry/search mismatch for " + item.source);
    }
    if (!routeExists(item.url)) throw new Error("Content route does not exist: " + item.url + " (source: " + item.source + ")");
  }
  const categories = new Set(registry.documents.map((item) => item.category));
  for (const required of ["Probability", "Metallurgy", "Logical Reasoning", "Quant Trading"]) {
    if (!categories.has(required)) throw new Error("Missing content category: " + required);
  }
  return { count: registry.count, categories: [...categories].sort(), sources: CONFIG.sources.length };
}

export async function printContentReport() {
  const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
  const counts = {};
  for (const item of registry.documents) counts[item.category] = (counts[item.category] || 0) + 1;
  console.log("Content processing report");
  console.log("Documents: " + registry.count);
  for (const [category, count] of Object.entries(counts).sort(([a], [b]) => a.localeCompare(b))) {
    console.log("  " + category + ": " + count);
  }
  console.log("Configured source adapters: " + CONFIG.sources.length);
}

const command = process.argv[2] || "build";
if (command === "build" || command === "scan") {
  const result = await buildContentRegistry();
  console.log("Content engine processed " + result.registry.count + " documents from " + CONFIG.sources.length + " source adapters.");
} else if (command === "validate") {
  const result = await validateContentArtifacts();
  console.log("Content registry validated: " + result.count + " documents, " + result.sources + " adapters.");
} else if (command === "report") {
  await printContentReport();
} else {
  throw new Error("Unknown command. Use: scan, build, validate, report.");
}
