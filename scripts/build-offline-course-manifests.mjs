import { createHash } from "node:crypto";
import { readdir, readFile, stat, mkdir, writeFile } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { extractHtmlReferences, extractCssReferences, extractJsReferences, resolveLocalReference } from "./static-export-asset-closure.mjs";

const PUBLIC_EXTENSIONS = new Set([
  ".html", ".htm", ".css", ".js", ".mjs", ".json", ".txt", ".svg", ".png", ".jpg", ".jpeg",
  ".webp", ".gif", ".avif", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".pdf", ".csv",
  ".mp3", ".wav", ".ogg", ".mp4", ".webm"
]);
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", ".cache", "coverage", "test-results"]);
const SHARED_ROOTS = ["shared", "supabase", "assets", "themes", "competition"];

export function readCourseCatalog(source) {
  const start = source.indexOf(" = [");
  const end = source.lastIndexOf("];");
  if (start < 0 || end < start) throw new Error("The generated Studies catalog could not be read.");
  const entries = JSON.parse(source.slice(start + 3, end + 1));
  const seen = new Set();
  return entries.filter(entry => {
    if (!entry || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id) || seen.has(entry.id)) return false;
    seen.add(entry.id);
    return true;
  }).map(({ id, title, href }) => ({ id, title: String(title || id), href: String(href || id + "/") }));
}

function publicFile(path) {
  return PUBLIC_EXTENSIONS.has(extname(path).toLowerCase()) &&
    !/(?:^|\/)(?:[^/]*\.test\.[^/]+|test-[^/]+|[^/]*\.spec\.[^/]+)$/i.test(path) &&
    !path.endsWith(".map");
}

async function collect(root, directory, files) {
  let entries;
  try { entries = await readdir(join(root, directory), { withFileTypes: true }); }
  catch (error) { if (error.code === "ENOENT") return; throw error; }
  for (const entry of entries) {
    const path = directory ? directory + "/" + entry.name : entry.name;
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name) && !entry.name.startsWith(".")) await collect(root, path, files);
    } else if (entry.isFile() && publicFile(path)) files.add(path);
  }
}

export async function buildCourseManifests(root) {
  root = resolve(root);
  const catalog = readCourseCatalog(await readFile(join(root, "studies-catalog.js"), "utf8"));
  const files = new Set();
  // Root files and shared runtime assets can be referenced by any course.
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (entry.isFile() && publicFile(entry.name)) files.add(entry.name);
  }
  for (const dir of new Set([...SHARED_ROOTS, ...catalog.map(course => course.id)]))
    await collect(root, dir, files);

  const manifests = [];
  for (const course of catalog) {
    if (!files.has(course.id + "/index.html")) throw new Error("Missing published section root: " + course.id + "/index.html");
    const selected = new Set([...files].filter(path => path.startsWith(course.id + "/")));
    const queue = [...selected];
    for (let i = 0; i < queue.length; i++) {
      const path = queue[i];
      const ext = extname(path).toLowerCase();
      if (![".html", ".htm", ".css", ".js", ".mjs"].includes(ext)) continue;
      const source = await readFile(join(root, path), "utf8");
      const refs = ext === ".html" || ext === ".htm" ? extractHtmlReferences(source)
        : ext === ".css" ? extractCssReferences(source) : extractJsReferences(source);
      for (const ref of refs) {
        const target = resolveLocalReference(ref, path, files);
        if (!target || !files.has(target) || selected.has(target)) continue;
        // Avoid pulling another complete course into this pack through navigation.
        if (catalog.some(other => other.id !== course.id && target.startsWith(other.id + "/"))) continue;
        selected.add(target);
        queue.push(target);
      }
    }
    const assets = [...selected].sort();
    const hash = createHash("sha256");
    let sizeBytes = 0;
    for (const path of assets) {
      const bytes = await readFile(join(root, path));
      sizeBytes += bytes.length;
      hash.update(path).update("\0").update(createHash("sha256").update(bytes).digest()).update("\0");
    }
    manifests.push({
      schemaVersion: 1, id: course.id, title: course.title,
      href: "/" + course.href.replace(/^\/+/, ""), version: hash.digest("hex"),
      sizeBytes, assets: assets.map(path => "/" + path)
    });
  }
  return manifests;
}

export async function writeCourseManifests(root) {
  const manifests = await buildCourseManifests(root);
  const out = join(resolve(root), "offline-course-packs");
  await mkdir(out, { recursive: true });
  for (const manifest of manifests)
    await writeFile(join(out, manifest.id + ".json"), JSON.stringify(manifest) + "\n");
  const index = manifests.map(({ id, title, href, version, sizeBytes, assets }) =>
    ({ id, title, href, version, sizeBytes, assetCount: assets.length }));
  await writeFile(join(resolve(root), "offline-courses.json"), JSON.stringify({ schemaVersion: 1, courses: index }) + "\n");
  return index;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const index = process.argv.indexOf("--root");
  const root = index >= 0 ? process.argv[index + 1] : ".";
  const courses = await writeCourseManifests(root);
  console.log("Prepared offline manifests for " + courses.length + " published study sections.");
}
