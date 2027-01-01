import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] || "");
assert.ok(process.argv[2], "Pass the isolated previous-stage directory.");
const modules = ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"];

async function rewriteHtml(directory, moduleName) {
  let rewritten = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error("Previous-stage fixture does not accept symlinks: " + path);
    if (entry.isDirectory()) rewritten += await rewriteHtml(path, moduleName);
    else if (entry.isFile() && entry.name.endsWith(".html")) {
      const source = await readFile(path, "utf8");
      const output = source.replace(/\bdata-dpl-id=(["'])([^"']+)\1/gi, (_match, quote, id) =>
        "data-dpl-id=" + quote + id + "-previous" + quote
      );
      assert.notEqual(output, source, "Expected deployment metadata in previous-stage HTML: " + path);
      await writeFile(path, output);
      rewritten += 1;
    }
  }
  return rewritten;
}

const counts = {};
for (const moduleName of modules) {
  const directory = join(root, moduleName);
  counts[moduleName] = await rewriteHtml(directory, moduleName);
  assert.ok(counts[moduleName] > 0, "Previous-stage fixture did not find HTML for " + moduleName);
}
console.log(JSON.stringify({ previousStage: root, moduleHtmlPagesRewritten: counts }, null, 2));
