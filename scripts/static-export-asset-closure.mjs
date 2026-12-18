import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

const MODULE_ROOTS = ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"];
const SKIPPED_SCHEMES = /^(?:data:|blob:|mailto:|tel:|javascript:|about:)/i;

function posix(value) {
  return value.split(sep).join("/");
}

async function walkFiles(directory, root = directory) {
  const output = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const absolute = join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await walkFiles(absolute, root));
    else if (entry.isFile()) output.push(posix(relative(root, absolute)));
  }
  return output;
}

function extractCssReferences(source) {
  const refs = [];
  for (const match of source.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi)) {
    refs.push((match[2] ?? match[3] ?? "").trim());
  }
  for (const match of source.matchAll(/@import\s+(?:url\()?["']([^"']+)["']\)?/gi)) refs.push(match[1]);
  return refs;
}

function extractHtmlReferences(source) {
  const refs = [];
  const attributes = /\b(?:src|href|poster|data-src|data-href)\s*=\s*(["'])(.*?)\1/gi;
  for (const match of source.matchAll(attributes)) refs.push(match[2]);
  const srcsets = /\bsrcset\s*=\s*(["'])(.*?)\1/gi;
  for (const match of source.matchAll(srcsets)) {
    for (const candidate of match[2].split(",")) {
      const value = candidate.trim().split(/\s+/)[0];
      if (value) refs.push(value);
    }
  }
  const inlineStyles = /\bstyle\s*=\s*(["'])(.*?)\1/gi;
  for (const match of source.matchAll(inlineStyles)) refs.push(...extractCssReferences(match[2]));
  return refs;
}

function extractJsReferences(source) {
  const refs = [];
  // Bare package specifiers (for example, react) are dependencies, not local static files.
  const addLocal = (value) => { if (value.startsWith("/") || value.startsWith("./") || value.startsWith("../")) refs.push(value); };
  for (const match of source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g)) addLocal(match[1]);
  for (const match of source.matchAll(/\bfrom\s*["']([^"']+)["']/g)) addLocal(match[1]);
  for (const match of source.matchAll(/new\s+URL\(\s*["']([^"']+)["']\s*,\s*import\.meta\.url\s*\)/g)) addLocal(match[1]);
  const pathStrings = /(["'])((?:\/|\.{1,2}\/)[^"']+\.(?:js|mjs|css|json|wasm|woff2?|ttf|otf|png|jpe?g|gif|webp|avif|svg|ico|pdf|mp4|webm|txt|xml|map))\1/gi;
  for (const match of source.matchAll(pathStrings)) refs.push(match[2]);
  return refs;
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

export async function inspectStaticAssetClosure(rootPath) {
  const root = resolve(rootPath);
  const files = await walkFiles(root);
  const fileSet = new Set(files);
  const htmlFiles = files.filter((path) => path.toLowerCase().endsWith(".html"));
  const referencedAssets = new Set();
  const missingReferences = [];
  const visited = new Set();
  const queue = htmlFiles.map((path) => ({ path, kind: "html" }));

  // Next.js can load route-level chunks after hydration. Include every module
  // chunk in the conservative closure, not only the chunks listed in HTML.
  for (const moduleName of MODULE_ROOTS) {
    for (const path of files) {
      if (path.startsWith(moduleName + "/_next/static/chunks/")) {
        referencedAssets.add(path);
        queue.push({ path, kind: "js" });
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
        : extractJsReferences(source);
    for (const reference of refs) {
      const resolved = resolveLocalReference(reference, current.path, fileSet);
      if (resolved === null) continue;
      referencedAssets.add(resolved);
      if (!fileSet.has(resolved)) {
        missingReferences.push({ from: current.path, reference, resolved });
        continue;
      }
      const extension = extname(resolved).toLowerCase();
      if ((extension === ".css" || extension === ".js" || extension === ".mjs") && !visited.has(resolved)) {
        queue.push({ path: resolved, kind: extension === ".css" ? "css" : "js" });
      }
    }
  }

  return {
    root,
    fileSet,
    htmlFiles,
    referencedAssets,
    missingReferences,
    fileCount: files.length,
    htmlCount: htmlFiles.length,
  };
}

export async function compareStaticAssetCompatibility(previousRoot, nextRoot) {
  const [previous, next] = await Promise.all([
    inspectStaticAssetClosure(previousRoot),
    inspectStaticAssetClosure(nextRoot),
  ]);
  const missingPreviousInNext = [...previous.referencedAssets].filter((path) => !next.fileSet.has(path)).sort();
  const missingNextInPrevious = [...next.referencedAssets].filter((path) => !previous.fileSet.has(path)).sort();
  const changedSharedAssets = [];
  const sharedReferenced = [...new Set([...previous.referencedAssets, ...next.referencedAssets])].filter(
    (path) => previous.fileSet.has(path) && next.fileSet.has(path) && !/\.html?$/i.test(path),
  );
  for (const path of sharedReferenced) {
    const hashes = await Promise.all([
      sha256(resolve(previous.root, path)),
      sha256(resolve(next.root, path)),
    ]);
    if (hashes[0] !== hashes[1]) changedSharedAssets.push({ path, previousSha256: hashes[0], nextSha256: hashes[1] });
  }
  const compatible = previous.missingReferences.length === 0
    && next.missingReferences.length === 0
    && missingPreviousInNext.length === 0
    && missingNextInPrevious.length === 0
    && changedSharedAssets.length === 0;
  return {
    compatible,
    previous: { fileCount: previous.fileCount, htmlCount: previous.htmlCount },
    next: { fileCount: next.fileCount, htmlCount: next.htmlCount },
    previousMissingReferences: previous.missingReferences,
    nextMissingReferences: next.missingReferences,
    missingPreviousAssetsInNext: missingPreviousInNext,
    missingNextAssetsInPrevious: missingNextInPrevious,
    changedSharedAssets,
  };
}
