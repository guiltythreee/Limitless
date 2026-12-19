import assert from "node:assert/strict";
import test from "node:test";
import { access, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { isAbsolute, relative, resolve, sep } from "node:path";

const stylesheetUrl = new URL("../vendor/pdf_viewer.css", import.meta.url);
const vendorRoot = resolve(fileURLToPath(new URL("../vendor/", import.meta.url)));
const stylesheet = await readFile(stylesheetUrl, "utf8");

function localReferences(css) {
  const urls = [...css.matchAll(/url\(\s*(?:(["'])(.*?)\1|([^)]*?))\s*\)/gi)]
    .map((match) => (match[2] ?? match[3] ?? "").trim());
  const imports = [...css.matchAll(/@import\s+(?:url\()?(?:["'])([^"']+)["']\)?/gi)]
    .map((match) => match[1].trim());
  return [...new Set([...urls, ...imports])].filter((value) =>
    value && !/^(?:data:|https?:|\/\/|#)/i.test(value)
  );
}

test("every local resource referenced by the vendored PDF.js viewer stylesheet exists", async () => {
  const references = localReferences(stylesheet);
  assert.ok(references.length > 0, "the viewer stylesheet should expose local resources to verify");
  for (const reference of references) {
    const target = new URL(reference, stylesheetUrl);
    assert.equal(target.protocol, "file:", reference + " must resolve locally");
    const targetPath = resolve(fileURLToPath(target));
    const relativePath = relative(vendorRoot, targetPath);
    assert.ok(relativePath && relativePath !== ".." && !relativePath.startsWith(".." + sep) && !isAbsolute(relativePath),
      reference + " must stay inside the vendored PDF.js directory");
    await access(targetPath);
  }
});
