import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inspectStaticExportHomepage, verifyStaticExportPages } from "./verify-static-export-pages.mjs";

test("rejects a root export that visibly renders the Next.js 404 document", () => {
  const html = '<!doctype html><html><head><title>404: This page could not be found.</title></head><body><h1 class="next-error-h1">404</h1><h2>This page could not be found.</h2></body></html>';
  assert.throws(() => inspectStaticExportHomepage("statistics", html), /title indicates an error/);
});

test("accepts a real homepage when Next.js serializes an unused not-found boundary in Flight data", () => {
  const html = '<!doctype html><html><head><title>Limitless Probability</title></head><body><main><h1>Probability Archive</h1><p>Study probability from first principles.</p></main><script>self.__next_f.push(["notFound", "404: This page could not be found."])</script></body></html>';
  assert.equal(inspectStaticExportHomepage("probability", html).title, "Limitless Probability");
});

test("rejects visible 404 markup even when the document title looks valid", () => {
  const html = '<html><head><title>Limitless Metallurgy</title></head><body><h1 class="next-error-h1">404</h1><p>Not available</p></body></html>';
  assert.throws(() => inspectStaticExportHomepage("metallurgy", html), /renders a 404 heading/);
});

test("verifies all five module homepages in an assembled export tree", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "limitless-export-pages-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const module of ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"]) {
    const directory = join(root, module);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.html"), `<html><head><title>Limitless ${module}</title></head><body><main><h1>${module} archive</h1><p>Study content and tools.</p></main></body></html>`);
  }
  const result = await verifyStaticExportPages(root);
  assert.equal(result.length, 5);
  assert.deepEqual(result.map((entry) => entry.module), ["probability", "logical-reasoning", "statistics", "linear-algebra", "metallurgy"]);
});

test("fails closed when an expected module homepage is absent", async (t) => {
  const root = await mkdtemp(join(tmpdir(), "limitless-export-pages-missing-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  await assert.rejects(() => verifyStaticExportPages(root, "statistics"), /missing exported homepage/);
});
