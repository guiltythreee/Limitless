import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const STATIC_EXPORT_MODULES = Object.freeze([
  "probability",
  "logical-reasoning",
  "statistics",
  "linear-algebra",
  "metallurgy",
]);

export function inspectStaticExportHomepage(moduleKey, html) {
  assert.ok(STATIC_EXPORT_MODULES.includes(moduleKey), `Unsupported static-export module: ${moduleKey}`);
  assert.ok(/<html\b/i.test(html), `${moduleKey}: homepage is not an HTML document`);
  assert.ok(/<body\b/i.test(html), `${moduleKey}: homepage has no body`);
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.replace(/<[^>]+>/g, "").trim();
  assert.ok(title, `${moduleKey}: homepage has no document title`);
  assert.ok(!/^(?:404|not found)(?:\b|:)/i.test(title), `${moduleKey}: homepage title indicates an error: ${title}`);

  // Next.js embeds its not-found boundary in the Flight payload even on valid
  // pages. Remove non-rendered script/style/comment content before checking
  // the actual HTML document so serialized fallback templates are not false hits.
  const rendered = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  assert.ok(!/<h1\b[^>]*>\s*404\s*<\/h1>/i.test(rendered), `${moduleKey}: homepage renders a 404 heading`);
  assert.ok(!/This page could not be found\./i.test(rendered), `${moduleKey}: homepage renders the Next.js not-found message`);
  const body = rendered.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
  const visibleText = body.replace(/<[^>]+>/g, " ").replace(/&(?:nbsp|amp|lt|gt|quot);/gi, " ").replace(/\s+/g, " ").trim();
  assert.ok(visibleText.length >= 12, `${moduleKey}: homepage has insufficient rendered body content`);
  return { module: moduleKey, title, visibleTextLength: visibleText.length };
}

export async function verifyStaticExportPages(rootPath, moduleKey) {
  const root = resolve(rootPath);
  const modules = moduleKey ? [moduleKey] : STATIC_EXPORT_MODULES;
  const results = [];
  for (const module of modules) {
    const pagePath = moduleKey ? join(root, "index.html") : join(root, module, "index.html");
    let html;
    try {
      html = await readFile(pagePath, "utf8");
    } catch (error) {
      throw new Error(`${module}: missing exported homepage at ${pagePath}`, { cause: error });
    }
    results.push(inspectStaticExportHomepage(module, html));
  }
  return results;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const root = args.find((arg) => !arg.startsWith("--"));
  const moduleIndex = args.indexOf("--module");
  const moduleKey = moduleIndex >= 0 ? args[moduleIndex + 1] : undefined;
  if (!root || (moduleIndex >= 0 && !moduleKey)) {
    console.error("Usage: node scripts/verify-static-export-pages.mjs <export-root> [--module <module-key>]");
    process.exitCode = 2;
  } else {
    try {
      const results = await verifyStaticExportPages(root, moduleKey);
      for (const result of results) console.log(`Static export homepage verified: ${result.module} — ${result.title}`);
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
