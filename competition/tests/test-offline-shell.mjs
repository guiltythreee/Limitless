import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { resolve, dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const read = path => readFile(resolve(root, path.slice(1)), "utf8");
const manifest = JSON.parse(await read("/competition/offline-manifest.json"));
const worker = await read("/competition/offline-sw.js");
const html = await read("/competition/index.html");
const included = new Set(manifest.assets);
assert.equal(manifest.version, 1);
for (const required of ["/competition/index.html","/competition/offline.js","/competition/competition.js","/competition/competition-ui.js","/competition/accounts.js","/competition/competition-backup.mjs","/shared/rewards.mjs","/shared/studies/intelligence.mjs"]) assert.ok(included.has(required), "required offline asset missing: " + required);
for (const path of manifest.assets) {
  assert.ok(path.startsWith("/") && !path.includes(".."), "manifest paths must be absolute and traversal-free");
  assert.ok(!/(?:lesson|answer|solution|problem[-_/]?statement|private|user[-_/]?data|\.pdf$)/i.test(path), "learner content/private data must not be cached: " + path);
  await access(resolve(root, path.slice(1)));
}
for (const match of html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
  const value = match[1];
  if (/^(?:https?:|#)/i.test(value)) continue;
  const url = new URL(value, "https://limitless.test/competition/index.html");
  if (/\.(?:js|css)(?:\?|$)/i.test(url.pathname)) assert.ok(included.has(url.pathname), "local HTML dependency missing: " + url.pathname);
}
assert.ok(included.has("/shared/visual/foundation.css"), "global theme import must be cached for offline rendering");
for (const path of ["/theme.css","/shared/visual/foundation.css","/theme-backgrounds.css","/site-header.css","/competition/competition.css","/competition/competition-dashboard.css","/competition/accounts.css"]) {
  const css = await read(path);
  for (const match of css.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g)) {
    const value = match[1].trim();
    if (!value || /^(?:data:|https?:|\/\/|#)/i.test(value)) continue;
    const target = posix.normalize(posix.join(posix.dirname(path), value));
    assert.ok(included.has(target), "CSS dependency missing: " + target);
  }
}
for (const source of manifest.assets.filter(path => /\.(?:mjs|js)$/.test(path))) {
  const code = await read(source);
  for (const match of code.matchAll(/(?:from\s*|import\s*\()\s*["']([^"']+)["']/g)) {
    if (!match[1].startsWith(".")) continue;
    const target = posix.normalize(posix.join(posix.dirname(source), match[1]));
    assert.ok(included.has(target), "module import missing: " + source + " -> " + target);
  }
}
assert.match(worker, /await self\.skipWaiting\(\)/);
assert.match(worker, /await caches\.delete\(CACHE_NAME\)/);
assert.match(worker, /request\.mode === "navigate"/);
assert.match(html, /<script src="offline\.js" defer><\/script>/);
assert.ok(!manifest.assets.some(path => /\/api\/|supabase\.co|codeforces\.com|cses\.fi/.test(path)));
assert.ok(worker.includes('const CACHE_NAME = CACHE_PREFIX + "v3";'), "new theme dependency must invalidate the previous offline shell cache");
console.log("competition-offline-shell: manifest closure and learner-data boundary passed");
