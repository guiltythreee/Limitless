import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

const MODULE_ROOTS = ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"];
const SKIPPED_SCHEMES = /^(?:data:|blob:|mailto:|tel:|javascript:|about:)/i;
const RESOURCE_ATTRIBUTES = {
  script: ["src"],
  link: ["href"],
  img: ["src", "srcset"],
  source: ["src", "srcset"],
  video: ["src", "poster"],
  audio: ["src"],
  iframe: ["src"],
  embed: ["src"],
  object: ["data"],
  track: ["src"],
  input: ["src"],
  image: ["href", "xlink:href"],
  use: ["href", "xlink:href"],
  body: ["background"],
  table: ["background"],
};

function posix(value) {
  return value.split(sep).join("/");
}

function isNextRscPayload(path) {
  const normalized = posix(path);
  return MODULE_ROOTS.some((moduleName) => normalized.startsWith(moduleName + "/"))
    && /(?:^|\/)(?:index|__next\.[^/]+)\.txt$/i.test(normalized);
}

async function walkFiles(directory, root = directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error("Symbolic links are not allowed in the static export tree: " + posix(relative(root, absolute)));
    if (entry.isDirectory()) output.push(...await walkFiles(absolute, root));
    else if (entry.isFile()) output.push(posix(relative(root, absolute)));
    else throw new Error("Unsupported filesystem entry in the static export tree: " + posix(relative(root, absolute)));
  }
  return output;
}

function decodeHtmlEntities(value) {
  return value
    .replace(/&quot;/gi, '"')
    .replace(/&#0*34;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&#0*39;/gi, "'")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function parseSrcset(value) {
  const refs = [];
  let index = 0;
  while (index < value.length) {
    while (index < value.length && /[\s,]/.test(value[index])) index++;
    if (index >= value.length) break;
    const start = index;
    const isData = value.slice(index, index + 5).toLowerCase() === "data:";
    while (index < value.length && (isData ? !/\s/.test(value[index]) : !/[\s,]/.test(value[index]))) index++;
    const reference = value.slice(start, index).trim();
    if (reference) refs.push(reference);
    while (index < value.length && value[index] !== ",") index++;
    if (value[index] === ",") index++;
  }
  return refs;
}

function extractCssReferences(source) {
  const refs = [];
  for (const match of source.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi)) {
    refs.push((match[2] ?? match[3] ?? "").trim());
  }
  for (const match of source.matchAll(/@import\s+(?:url\()?["']([^"']+)["']\)?/gi)) refs.push(match[1]);
  return refs;
}

function extractRscReferences(source) {
  const refs = [];
  // Static App Router payloads serialize absolute references to client chunks,
  // styles, public assets and other route payloads as quoted strings. Only
  // collect file-like local URLs; ordinary Flight strings and route labels are
  // not static asset references.
  const assetReference = /(["'])(\/[^"'\\\s<>]*\.(?:m?js|css|svg|txt|json|xml|webmanifest|woff2?|ttf|otf|png|jpe?g|gif|webp|avif|ico|pdf|mp3|wav|mp4|webm)(?:[?#][^"'\\\s<>]*)?)\1/gi;
  for (const match of source.matchAll(assetReference)) refs.push(match[2]);
  return refs;
}

function extractHtmlReferences(source) {
  // Inline script text is not HTML markup; scanning it as markup creates false
  // href/src matches from JavaScript template strings in legacy single-file apps.
  const html = source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1</script>");
  const refs = [];
  const tags = /<([a-z][a-z0-9:-]*)\b([^>]*)>/gi;
  for (const tagMatch of html.matchAll(tags)) {
    const tag = tagMatch[1].toLowerCase();
    const allowed = new Set(RESOURCE_ATTRIBUTES[tag] ?? []);
    const attributes = tagMatch[2];
    for (const attrMatch of attributes.matchAll(/([a-z_:][a-z0-9:._-]*)\s*=\s*(["'])(.*?)\2/gi)) {
      const name = attrMatch[1].toLowerCase();
      const value = decodeHtmlEntities(attrMatch[3]);
      if (allowed.has(name)) {
        if (name === "srcset") refs.push(...parseSrcset(value));
        else refs.push(value);
      }
      if (name === "style") refs.push(...extractCssReferences(value));
    }
  }
  for (const styleMatch of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    refs.push(...extractCssReferences(styleMatch[1]));
  }
  return refs;
}

function extractJsReferences(source) {
  const refs = [];
  const addLocal = (value) => {
    if (value.startsWith("/") || value.startsWith("./") || value.startsWith("../")) refs.push(value);
  };
  // Only literal local imports/fetches are resolvable here. Do not mistake
  // Next.js runtime path suffixes (base + "/index.txt") for root-level URLs.
  // Side-effect imports have no `from` clause; scan them separately.
  for (const match of source.matchAll(/\bimport\s*["']([^"']+)["']/g)) addLocal(match[1]);
  for (const match of source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) addLocal(match[1]);
  for (const match of source.matchAll(/\bfrom\s*["']([^"']+)["']/g)) addLocal(match[1]);
  for (const match of source.matchAll(/new\s+URL\(\s*["']([^"']+)["']\s*,\s*import\.meta\.url\s*\)/g)) addLocal(match[1]);
  // Require a complete literal first argument. A prefix concatenated with a
  // chapter number (for example fetch("/books/chapter-" + id + ".txt")) is a
  // runtime URL template, not a standalone asset path. Concrete book assets
  // are verified by the stage manifest.
  for (const match of source.matchAll(/\bfetch\(\s*(["'])([^"']+)\1\s*(?=,|\))/g)) addLocal(match[2]);
  return refs;
}

function dynamicProbabilityBookAssets() {
  return Array.from({ length: 5 }, (_, index) => {
    const chapter = index + 1;
    return [
      "/probability/probability-books/chapter-" + chapter + "-questions.txt",
      "/probability/probability-books/chapter-" + chapter + "-solutions.txt",
    ];
  }).flat();
}

function extractDynamicAssetReferences(source, sourceFile) {
  if (!sourceFile.startsWith("probability/") || !source.includes("/probability/probability-books/chapter-")) return [];
  // Book 01 constructs these URLs from the selected chapter number. Expand
  // that known dynamic family to concrete paths so release compatibility still
  // tracks every question/solution file across Worker-version propagation.
  return dynamicProbabilityBookAssets();
}

function resolveLocalReference(reference, sourceFile, fileSet) {
  const value = String(reference ?? "").trim();
  if (!value || value.startsWith("#") || value.startsWith("//") || SKIPPED_SCHEMES.test(value)) return null;
  let url;
  try {
    url = new URL(value, new URL("https://limitless.invalid/" + sourceFile));
  } catch {
    return null;
  }
  if (url.origin !== "https://limitless.invalid") return null;
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return null;
  }
  if (pathname.startsWith("/api/") || pathname.startsWith("/auth/")) return null;
  let candidate = pathname.replace(/^\/+/, "");
  if (!candidate || candidate.endsWith("/")) candidate += "index.html";
  if (fileSet.has(candidate)) return candidate;
  if (!extname(candidate) && fileSet.has(candidate + "/index.html")) return candidate + "/index.html";
  return candidate;
}

async function sha256(path) {
  return createHash("sha256").update(await readFile(path)).digest("hex");
}

async function loadAllowlist(override) {
  if (override !== undefined) return override;
  const parsed = JSON.parse(await readFile(new URL("./static-export-asset-closure-allowlist.json", import.meta.url), "utf8"));
  if (parsed.schemaVersion !== 1 || !Array.isArray(parsed.entries)) throw new Error("Invalid static asset closure allowlist schema");
  const seen = new Set();
  for (const entry of parsed.entries) {
    if (!entry.path || !entry.owner || !entry.status || !entry.reason || seen.has(entry.path)) {
      throw new Error("Every asset allowlist entry needs a unique path, owner, status and reason");
    }
    seen.add(entry.path);
  }
  return parsed.entries;
}

export async function inspectStaticAssetClosure(rootPath, options = {}) {
  const root = resolve(rootPath);
  const allowlist = await loadAllowlist(options.allowlist);
  const allowlistByPath = new Map(allowlist.map((entry) => [entry.path, entry]));
  const files = await walkFiles(root);
  const fileSet = new Set(files);
  const htmlFiles = files.filter((path) => path.toLowerCase().endsWith(".html"));
  const referencedAssets = new Set();
  const missingReferences = [];
  const visited = new Set();
  const queue = htmlFiles.map((path) => ({ path, kind: "html" }));

  // Next.js App Router payloads are static .txt resources. They are requested
  // after the initial document during client navigation, so seed every exported
  // route payload even when no HTML tag references it directly.
  for (const path of files) {
    if (!isNextRscPayload(path)) continue;
    referencedAssets.add(path);
    queue.push({ path, kind: "rsc" });
  }

  // App Router and Pages Router can request lazy chunks, styles and media after
  // initial hydration. Include every module _next/static asset conservatively.
  for (const moduleName of MODULE_ROOTS) {
    for (const path of files) {
      if (!path.startsWith(moduleName + "/_next/static/")) continue;
      referencedAssets.add(path);
      const extension = extname(path).toLowerCase();
      if (extension === ".css" || extension === ".js" || extension === ".mjs" || extension === ".svg") {
        queue.push({ path, kind: extension === ".css" ? "css" : extension === ".svg" ? "html" : "js" });
      }
    }
  }

  while (queue.length) {
    const current = queue.shift();
    if (visited.has(current.path)) continue;
    visited.add(current.path);
    let source;
    try {
      source = await readFile(resolve(root, current.path), "utf8");
    } catch {
      missingReferences.push({ from: current.path, reference: current.path, resolved: current.path });
      continue;
    }
    const refs = current.kind === "html"
      ? extractHtmlReferences(source)
      : current.kind === "css"
        ? extractCssReferences(source)
        : current.kind === "rsc"
          ? extractRscReferences(source)
          : extractJsReferences(source);
    const dynamicRefs = current.kind === "js" ? extractDynamicAssetReferences(source, current.path) : [];
    for (const reference of [...refs, ...dynamicRefs]) {
      const resolved = resolveLocalReference(reference, current.path, fileSet);
      if (resolved === null) continue;
      referencedAssets.add(resolved);
      if (!fileSet.has(resolved)) {
        missingReferences.push({ from: current.path, reference, resolved });
        continue;
      }
      const extension = extname(resolved).toLowerCase();
      if ((extension === ".css" || extension === ".js" || extension === ".mjs" || extension === ".svg" || (extension === ".txt" && isNextRscPayload(resolved))) && !visited.has(resolved)) {
        queue.push({ path: resolved, kind: extension === ".css" ? "css" : extension === ".svg" ? "html" : extension === ".txt" ? "rsc" : "js" });
      }
    }
  }

  const missingPaths = new Set(missingReferences.map((entry) => entry.resolved));
  const allowlistedMissingReferences = missingReferences.filter((entry) => allowlistByPath.has(entry.resolved));
  const unapprovedMissingReferences = missingReferences.filter((entry) => !allowlistByPath.has(entry.resolved));
  const staleAllowlistEntries = allowlist.filter((entry) => !missingPaths.has(entry.path));

  return {
    root,
    fileSet,
    htmlFiles,
    referencedAssets,
    missingReferences,
    allowlistedMissingReferences,
    unapprovedMissingReferences,
    staleAllowlistEntries,
    allowlist,
    fileCount: files.length,
    htmlCount: htmlFiles.length,
  };
}

export async function compareStaticAssetCompatibility(previousRoot, nextRoot, options = {}) {
  const [previous, next] = await Promise.all([
    inspectStaticAssetClosure(previousRoot, options),
    inspectStaticAssetClosure(nextRoot, options),
  ]);
  const allowlistedPaths = new Set([...previous.allowlist, ...next.allowlist].map((entry) => entry.path));
  const missingPreviousInNext = [...previous.referencedAssets]
    .filter((path) => !next.fileSet.has(path) && !allowlistedPaths.has(path)).sort();
  const missingNextInPrevious = [...next.referencedAssets]
    .filter((path) => !previous.fileSet.has(path) && !allowlistedPaths.has(path)).sort();
  const changedSharedAssets = [];
  // Any shared referenced non-HTML asset can be requested by an old or new page
  // while Worker versions propagate. Compare root JS/CSS/media as well as Next.js
  // immutable chunks; a stable URL with changed bytes is not version-skew safe.
  const sharedReferencedAssets = [...new Set([...previous.referencedAssets, ...next.referencedAssets])].filter(
    (path) => previous.fileSet.has(path) && next.fileSet.has(path) && !/\.html?$/i.test(path),
  );
  for (const path of sharedReferencedAssets) {
    const hashes = await Promise.all([
      sha256(resolve(previous.root, path)),
      sha256(resolve(next.root, path)),
    ]);
    if (hashes[0] !== hashes[1]) changedSharedAssets.push({ path, previousSha256: hashes[0], nextSha256: hashes[1] });
  }
  const compatible = previous.unapprovedMissingReferences.length === 0
    && next.unapprovedMissingReferences.length === 0
    && previous.staleAllowlistEntries.length === 0
    && next.staleAllowlistEntries.length === 0
    && missingPreviousInNext.length === 0
    && missingNextInPrevious.length === 0
    && changedSharedAssets.length === 0;
  return {
    compatible,
    previous: { fileCount: previous.fileCount, htmlCount: previous.htmlCount },
    next: { fileCount: next.fileCount, htmlCount: next.htmlCount },
    previousMissingReferences: previous.missingReferences,
    nextMissingReferences: next.missingReferences,
    previousAllowlistedMissing: previous.allowlistedMissingReferences,
    nextAllowlistedMissing: next.allowlistedMissingReferences,
    previousStaleAllowlistEntries: previous.staleAllowlistEntries,
    nextStaleAllowlistEntries: next.staleAllowlistEntries,
    missingPreviousAssetsInNext: missingPreviousInNext,
    missingNextAssetsInPrevious: missingNextInPrevious,
    changedSharedAssets,
  };
}

// Shared by the offline course manifest builder.
export { extractHtmlReferences, extractCssReferences, extractJsReferences, resolveLocalReference };
