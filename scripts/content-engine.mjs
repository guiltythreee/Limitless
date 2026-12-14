import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, extname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { buildAcademicSearchCategoryRules } from "../shared/studies/academic-taxonomy.mjs";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const CONFIG = JSON.parse(await readFile(join(ROOT, "content-engine.config.json"), "utf8"));
const ACADEMIC_TAXONOMY = JSON.parse(await readFile(join(ROOT, "shared/studies/academic-taxonomy.json"), "utf8"));
const ACADEMIC_CATEGORY_RULES = buildAcademicSearchCategoryRules(ACADEMIC_TAXONOMY);
const HTML_CATEGORY_RULES = [...ACADEMIC_CATEGORY_RULES, ...CONFIG.html.categoryRules]
  .sort((a, b) => b.prefix.length - a.prefix.length || a.prefix.localeCompare(b.prefix));
const CONFIGURED_CATEGORY_RULES = new Map();
for (const rule of CONFIG.html.categoryRules) {
  const academic = ACADEMIC_CATEGORY_RULES.find((item) => item.prefix === rule.prefix);
  if (academic && academic.category !== rule.category) {
    throw new Error("Conflicting academic/search category for " + rule.prefix
      + ": taxonomy=" + academic.category + ", content-engine.config=" + rule.category);
  }
  if (CONFIGURED_CATEGORY_RULES.has(rule.prefix)) {
    throw new Error("Duplicate content-engine category prefix: " + rule.prefix);
  }
  CONFIGURED_CATEGORY_RULES.set(rule.prefix, rule.category);
}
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
  return HTML_CATEGORY_RULES.find((rule) => path.startsWith(rule.prefix))?.category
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
  const pattern = /(["'`])((?:\\[\s\S]|(?!\1)[^\\])*?)\1/g;
  for (const match of source.matchAll(pattern)) {
    const value = match[2].replace(/\\n/g, " ").replace(/\\r/g, " ")
      .replace(/\\t/g, " ").replace(/\\(["'\x60\\])/g, "$1");
    if (value.trim().length >= 3) literals.push(value);
  }
  return literals.join(" ");
}

function extractObjectBlocks(source, declaration) {
  const declarationIndex = source.indexOf(declaration);
  if (declarationIndex < 0) throw new Error("Missing structured source declaration: " + declaration);
  const open = source.indexOf("[", declarationIndex);
  if (open < 0) throw new Error("Missing array for structured source: " + declaration);
  const blocks = [];
  let start = -1;
  let depth = 0;
  let quote = "";
  let escaped = false;
  for (let i = open + 1; i < source.length; i++) {
    const character = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === quote) quote = "";
      continue;
    }
    if (character === "'" || character === '"' || character === String.fromCharCode(96)) {
      quote = character;
      continue;
    }
    if (character === "{") {
      if (depth === 0) start = i;
      depth++;
    } else if (character === "}") {
      depth--;
      if (depth === 0 && start >= 0) {
        blocks.push(source.slice(start, i + 1));
        start = -1;
      }
    } else if (character === "]" && depth === 0) {
      return blocks;
    }
  }
  throw new Error("Unterminated structured source array: " + declaration);
}

function extractJsStringField(block, field) {
  const match = new RegExp("\\b" + field + "\\s*:\\s*(['\"\\x60])").exec(block);
  if (!match) return "";
  const quote = match[1];
  let value = "";
  let escaped = false;
  for (let i = match.index + match[0].length; i < block.length; i++) {
    const character = block[i];
    if (escaped) {
      value += character === "n" ? "\n" : character === "r" ? "\r" : character === "t" ? "\t" : character;
      escaped = false;
    } else if (character === "\\") {
      escaped = true;
    } else if (character === quote) {
      return value;
    } else {
      value += character;
    }
  }
  throw new Error("Unterminated string field in structured source: " + field);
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
  const routePath = route.split(/[?#]/, 1)[0];
  const cleanRoute = routePath.replace(/^\/+/, "");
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

export function buildContentRelationships(documents, config, onTopicProgress = () => {}, generatedAt = new Date().toISOString()) {
  const excluded = new Set(config.relationshipExcludedSources || []);
  const relationshipDocuments = documents.filter((document) =>
    document.kind === "content" && !excluded.has(document.source.split("#", 1)[0]));
  const topicCounts = Object.fromEntries(config.topicRules.map((topic) => [
    topic.id, relationshipDocuments.filter((document) => document.topics.includes(topic.id)).length
  ]));
  const maxTopicFrequency = Math.max(3, Math.ceil(relationshipDocuments.length * 0.35));
  const specificTopics = config.topicRules.filter((topic) =>
    topicCounts[topic.id] > 1 && topicCounts[topic.id] <= maxTopicFrequency);
  const topicLabels = new Map(config.topicRules.map((topic) => [topic.id, topic.label]));
  const topicDocumentFrequency = new Map(specificTopics.map((topic) => [topic.id, topicCounts[topic.id]]));
  const candidatesByIndex = new Map();

  // Inverted index: only compare documents that share an eligible topic.
  for (const [topicIndex, topic] of specificTopics.entries()) {
    const members = [];
    for (let index = 0; index < relationshipDocuments.length; index++) {
      if (relationshipDocuments[index].topics.includes(topic.id)) members.push(index);
    }
    const topicCandidates = members.length * (members.length - 1) / 2;
    if (topicCandidates > 0) {
      for (let leftPosition = 0; leftPosition < members.length; leftPosition++) {
        const leftIndex = members[leftPosition];
        let rightMap = candidatesByIndex.get(leftIndex);
        if (!rightMap) {
          rightMap = new Map();
          candidatesByIndex.set(leftIndex, rightMap);
        }
        for (let rightPosition = leftPosition + 1; rightPosition < members.length; rightPosition++) {
          const rightIndex = members[rightPosition];
          let shared = rightMap.get(rightIndex);
          if (!shared) {
            shared = [];
            rightMap.set(rightIndex, shared);
          }
          shared.push(topic.id);
        }
      }
    }
    onTopicProgress(topic.id, topicIndex, specificTopics.length);
  }

  const relatedById = new Map(documents.map((document) => [document.id, []]));
  let candidatePairs = 0;
  for (const [leftIndex, rightMap] of candidatesByIndex) {
    const left = relationshipDocuments[leftIndex];
    for (const [rightIndex, sharedTopics] of rightMap) {
      const right = relationshipDocuments[rightIndex];
      const weight = sharedTopics.reduce((sum, topic) =>
        sum + Math.log((documents.length + 1) / (topicDocumentFrequency.get(topic) + 1)) + 1, 0);
      const score = Number((weight * (left.category === right.category ? 1 : 1.15)).toFixed(3));
      relatedById.get(left.id).push({ id: right.id, score, sharedTopics, crossDiscipline: left.category !== right.category });
      relatedById.get(right.id).push({ id: left.id, score, sharedTopics, crossDiscipline: left.category !== right.category });
      candidatePairs++;
    }
  }
  console.log("Relationship candidate pairs evaluated: " + candidatePairs);
  return {
    version: config.version,
    generatedAt,
    documentCount: documents.length,
    topicCounts,
    documents: documents.map((document) => ({
      id: document.id,
      related: relatedById.get(document.id)
        .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
        .slice(0, 5)
        .map((item) => ({ ...item, topicLabels: item.sharedTopics.map((topic) => topicLabels.get(topic)) }))
    }))
  };
}

export async function buildContentRegistry({ includeRelationships = true } = {}) {
  const documents = [];
  const seen = new Set();
  const add = ({ title, url, category, content, source, sourceGroup, kind, topicText, maxContentLength = 24000 }) => {
    title = cleanText(title).slice(0, 180);
    content = cleanText(content).slice(0, maxContentLength);
    if (!title || !url || !category || !content) return;
    const key = source + "|" + title.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    const searchableText = title + " " + cleanText(topicText ?? content).slice(0, 6000);
    const topics = CONFIG.topicRules
      .filter((topic) => topic.patterns.some((pattern) => new RegExp(pattern, "i").test(searchableText)))
      .map((topic) => topic.id);
    documents.push({ id: stableId(source, title, url), title, url, category, content, source, sourceGroup, kind, topics });
  };

  await walk("", async (path) => {
    if (!/\.html?$/i.test(path) || CONFIG.html.excludePaths.includes(path)
      || /(^|\/)404(?:\.html|\/index\.html)$/.test(path)) return;
    const source = await readFile(join(ROOT, path), "utf8");
    const metadata = htmlMetadata(source, titleFromPath(path));
    const url = "/" + path.replace(/index\.html?$/i, "").replace(/\.html?$/i, "");
    add({ ...metadata, url: url || "/", category: categoryForPage(path), source: path, sourceGroup: "published-html", kind: "page",
      maxContentLength: path === "codeforces-red/index.html" ? 50000 : 24000 });
  });

  for (const adapter of CONFIG.sources) {
    let found = 0;
    if (adapter.parser === "quant-trading-topics") {
      const topicModule = await import(pathToFileURL(join(ROOT, adapter.topicsFile)).href);
      const resourceModule = await import(pathToFileURL(join(ROOT, adapter.resourcesFile)).href);
      const topics = topicModule.QUANT_TRADING_TOPICS;
      const resources = resourceModule.QUANT_TOPIC_RESOURCES;
      if (!Array.isArray(topics) || !resources) throw new Error("Invalid Quant Trading topic source.");
      for (const topic of topics) {
        const resource = resources[topic.id] || {};
        const resourceText = (resource.items || []).map((item) =>
          [item.title, item.type, item.use, item.url].filter(Boolean).join(" ")).join(" ");
        const topicText = [
          topic.title, topic.group, topic.summary, topic.objective, ...(topic.concepts || []),
          topic.focus, topic.prerequisites
        ].filter(Boolean).join(" ");
        const content = [topicText, resource.status, resource.gap, resourceText].filter(Boolean).join(" ");
        add({
          title: topic.title,
          url: adapter.route + "#" + topic.id,
          category: adapter.category,
          content,
          topicText,
          source: adapter.topicsFile + "#" + topic.id,
          sourceGroup: adapter.id,
          kind: "content"
        });
        found++;
      }
    } else if (adapter.parser === "codeforces-curriculum") {
      const source = await readFile(join(ROOT, adapter.sourceFile), "utf8");
      const blocks = extractObjectBlocks(source, "const modules=[");
      for (const block of blocks) {
        const topic = Object.fromEntries(["stage", "id", "title", "tags", "concept", "cpp", "cf", "gfg", "learn"]
          .map((field) => [field, extractJsStringField(block, field)]));
        if (!topic.id || !topic.title) throw new Error("Invalid Competitive Programming module in " + adapter.sourceFile);
        const topicText = [topic.stage, topic.title, topic.tags].filter(Boolean).join(" ");
        const lessonText = block.includes("lesson:") ? extractCodeText(block) : "";
        const content = [topicText, topic.concept, topic.cpp, topic.cf, topic.gfg, topic.learn, lessonText]
          .filter(Boolean).join(" ");
        add({
          title: topic.title,
          url: adapter.route,
          category: adapter.category,
          content,
          topicText,
          source: adapter.sourceFile + "#" + topic.id,
          sourceGroup: adapter.id,
          kind: "content"
        });
        found++;
      }
    } else if (adapter.parser === "humanities-knowledge-graph") {
      const graphModule = await import(pathToFileURL(join(ROOT, adapter.graphFile)).href);
      const searchAdapter = await import(pathToFileURL(join(ROOT, adapter.searchAdapterFile)).href);
      const records = searchAdapter.buildHumanitiesSearchDocuments(graphModule.HUMANITIES_KNOWLEDGE_GRAPH, {
        category: adapter.category,
        route: adapter.route,
        graphFile: adapter.graphFile,
        sourceGroup: adapter.id
      });
      for (const record of records) {
        add(record);
        found++;
      }
    } else {
      await walk(adapter.root, async (path) => {
        const extension = extname(path).toLowerCase();
        if (!adapter.extensions.includes(extension)) return;
        if (adapter.id === "metallurgy-source-data"
          && /^metallurgy-source\/app\/data\/qbank\/t\d+\.ts$/i.test(path)) {
          const topicModule = await import(pathToFileURL(join(ROOT, path)).href);
          const topic = topicModule.default;
          if (!topic?.title || !Array.isArray(topic.questions)) {
            throw new Error("Invalid Metallurgy question-bank topic source: " + path);
          }
          const topicText = [topic.title, topic.subtitle, ...(topic.subs || []).map((item) => item.title)]
            .filter(Boolean).join(" ");
          const content = topicText + " " + flattenJson(topic.questions);
          add({
            title: topic.title,
            url: "/metallurgy/mt203/",
            category: adapter.category,
            content,
            topicText,
            source: path,
            sourceGroup: adapter.id,
            kind: "content"
          });
          found++;
          return;
        }
        const raw = await readFile(join(ROOT, path), "utf8");
        let content = raw;
        if (extension === ".json") {
          try { content = flattenJson(JSON.parse(raw)); } catch { throw new Error("Invalid JSON content source: " + path); }
        } else if ([".ts", ".tsx", ".mjs", ".js"].includes(extension)) {
          content = extractCodeText(raw);
        }
        add({ title: titleFromPath(path), url: adapter.route, category: adapter.category,
          content, source: path, sourceGroup: adapter.id, kind: "content" });
        found++;
      });
    }
    if (!found && !adapter.allowEmpty) throw new Error("Configured content source contains no supported files: " + adapter.root);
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
  const relationships = includeRelationships
    ? buildContentRelationships(documents, CONFIG, (topic, index, total) => {
      if (index === 0 || index === total - 1 || (index + 1) % 5 === 0) {
        console.log("Relationship topics processed: " + (index + 1) + "/" + total + " (" + topic + ")");
      }
    }, registry.generatedAt)
    : null;
  const searchIndex = {
    version: CONFIG.version,
    generatedAt: registry.generatedAt,
    count: documents.length,
    documents
  };
  await writeFile(REGISTRY_PATH, JSON.stringify(registry, null, 2) + "\n", "utf8");
  await writeFile(SEARCH_PATH, JSON.stringify(searchIndex), "utf8");
  if (relationships) {
    await writeFile(join(ROOT, "content-relationships.json"), JSON.stringify(relationships, null, 2) + "\n", "utf8");
  }
  return { registry, searchIndex, relationships };
}

export async function validateContentArtifacts() {
  const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
  const search = JSON.parse(await readFile(SEARCH_PATH, "utf8"));
  const relationships = JSON.parse(await readFile(join(ROOT, "content-relationships.json"), "utf8"));
  if (!Array.isArray(registry.documents) || !Array.isArray(search.documents)
    || registry.count !== registry.documents.length || search.count !== search.documents.length) {
    throw new Error("Content registry or search index has an inconsistent document count.");
  }
  if (registry.documents.length !== search.documents.length
    || relationships.documentCount !== registry.count || relationships.documents?.length !== registry.count) {
    throw new Error("Content registry, search index and relationship graph totals differ.");
  }
  const ids = new Set();
  const knownSourceGroups = new Set(["published-html", ...CONFIG.sources.map((source) => source.id)]);
  for (let i = 0; i < registry.documents.length; i++) {
    const item = registry.documents[i];
    const indexed = search.documents[i];
    if (!item.id || ids.has(item.id)) throw new Error("Missing or duplicate content ID: " + item.id);
    ids.add(item.id);
    if (!item.title || !item.url?.startsWith("/") || item.url.startsWith("//")
      || !item.category || !item.source || !knownSourceGroups.has(item.sourceGroup)
      || !["page", "content"].includes(item.kind)) {
      throw new Error("Invalid registry metadata: " + JSON.stringify(item));
    }
    if (item.id !== indexed.id || item.source !== indexed.source || !indexed.content
      || JSON.stringify(item.topics) !== JSON.stringify(indexed.topics)) {
      throw new Error("Registry/search mismatch for " + item.source);
    }
    if (!Array.isArray(item.topics) || item.topics.some((topic) => !CONFIG.topicRules.some((rule) => rule.id === topic))) {
      throw new Error("Invalid topic metadata for " + item.source);
    }
    if (!routeExists(item.url)) throw new Error("Content route does not exist: " + item.url + " (source: " + item.source + ")");
  }
  const registryById = new Map(registry.documents.map((item) => [item.id, item]));
  const expectedTopicCounts = Object.fromEntries(CONFIG.topicRules.map((topic) => [
    topic.id, registry.documents.filter((item) => item.kind === "content"
      && !new Set(CONFIG.relationshipExcludedSources || []).has(item.source.split("#", 1)[0])
      && item.topics.includes(topic.id)).length
  ]));
  if (JSON.stringify(expectedTopicCounts) !== JSON.stringify(relationships.topicCounts)) {
    throw new Error("Relationship topic counts do not match registry metadata.");
  }
  const relationshipIds = new Set();
  for (const item of relationships.documents) {
    if (!ids.has(item.id) || relationshipIds.has(item.id) || !Array.isArray(item.related)) {
      throw new Error("Invalid relationship node: " + item.id);
    }
    relationshipIds.add(item.id);
    if (item.related.length > 5) throw new Error("Too many related resources for " + item.id);
    const seenRelated = new Set();
    for (const related of item.related) {
      if (!ids.has(related.id) || related.id === item.id || seenRelated.has(related.id)
        || !Number.isFinite(related.score) || related.score <= 0 || !Array.isArray(related.sharedTopics)
        || typeof related.crossDiscipline !== "boolean"
        || related.crossDiscipline !== (registryById.get(item.id)?.category !== registryById.get(related.id)?.category)
        || !Array.isArray(related.topicLabels) || related.topicLabels.length !== related.sharedTopics.length
        || !related.sharedTopics.length || related.sharedTopics.some((topic, index) =>
          !registryById.get(item.id)?.topics?.includes(topic)
          || !registryById.get(related.id)?.topics?.includes(topic)
          || related.topicLabels[index] !== CONFIG.topicRules.find((rule) => rule.id === topic)?.label)) {
        throw new Error("Invalid relationship edge from " + item.id + " to " + related.id);
      }
      seenRelated.add(related.id);
    }
  }
  if (relationshipIds.size !== ids.size) throw new Error("Relationship graph is missing content IDs.");
  const categories = new Set(registry.documents.map((item) => item.category));
  for (const required of ["Probability", "Metallurgy", "Logical Reasoning", "Quant Trading", "Competitive Programming"]) {
    if (!categories.has(required)) throw new Error("Missing content category: " + required);
  }
  const crossDisciplineLinks = relationships.documents.reduce((sum, item) =>
    sum + item.related.filter((related) => related.crossDiscipline).length, 0);
  return {
    count: registry.count, categories: [...categories].sort(), sources: CONFIG.sources.length,
    relationships: relationships.documents.reduce((sum, item) => sum + item.related.length, 0),
    crossDisciplineLinks
  };
}

export async function printContentReport() {
  const registry = JSON.parse(await readFile(REGISTRY_PATH, "utf8"));
  const relationships = JSON.parse(await readFile(join(ROOT, "content-relationships.json"), "utf8"));
  const counts = {};
  const sourceCounts = {};
  for (const item of registry.documents) {
    counts[item.category] = (counts[item.category] || 0) + 1;
    sourceCounts[item.sourceGroup] = (sourceCounts[item.sourceGroup] || 0) + 1;
  }
  console.log("Content processing report");
  console.log("Documents: " + registry.count);
  for (const [category, count] of Object.entries(counts).sort(([a], [b]) => a.localeCompare(b))) {
    console.log("  " + category + ": " + count);
  }
  console.log("Source groups:");
  for (const [source, count] of Object.entries(sourceCounts).sort(([a], [b]) => a.localeCompare(b))) {
    console.log("  " + source + ": " + count);
  }
  const relatedCount = relationships.documents.reduce((sum, item) => sum + item.related.length, 0);
  const crossCount = relationships.documents.reduce((sum, item) =>
    sum + item.related.filter((related) => related.crossDiscipline).length, 0);
  console.log("Configured source adapters: " + CONFIG.sources.length);
  console.log("Related-resource links: " + relatedCount);
  console.log("Cross-discipline links: " + crossCount);
  const byId = new Map(registry.documents.map((item) => [item.id, item]));
  const pairs = new Map();
  for (const node of relationships.documents) {
    for (const related of node.related.filter((item) => item.crossDiscipline)) {
      const key = [node.id, related.id].sort().join("|");
      if (pairs.has(key)) continue;
      pairs.set(key, {
        score: related.score,
        left: byId.get(node.id),
        right: byId.get(related.id),
        topics: related.topicLabels
      });
    }
  }
  const samples = [...pairs.values()].sort((a, b) => b.score - a.score).slice(0, 12);
  console.log("Cross-discipline relationship samples:");
  for (const sample of samples) {
    console.log("  " + sample.left.title + " [" + sample.left.category + "] -> "
      + sample.right.title + " [" + sample.right.category + "] :: " + sample.topics.join(", "));
  }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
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
}
