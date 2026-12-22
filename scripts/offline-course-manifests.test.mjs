import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { buildCourseManifests, writeCourseManifests } from "./build-offline-course-manifests.mjs";

test("registered sections include their runtime assets and change version with content", async () => {
  const root = await mkdtemp(join(tmpdir(), "limitless-course-pack-"));
  const put = async (path, content) => {
    const parts = path.split("/");
    await mkdir(join(root, ...parts.slice(0, -1)), { recursive: true });
    await writeFile(join(root, path), content);
  };
  try {
    await put("studies-catalog.js", 'globalThis.LIMITLESS_STUDIES_CATALOG = [{"id":"algebra","title":"Algebra","href":"algebra/"}];');
    await put("algebra/index.html", '<script src="./app.js"></script><link rel="stylesheet" href="../shared/style.css">');
    await put("algebra/app.js", 'import "../shared/math.mjs";');
    await put("algebra/lesson.txt", "first lesson");
    await put("algebra/example.test.mjs", "test only");
    await put("shared/style.css", 'body { background: url("./diagram.svg"); }');
    await put("shared/diagram.svg", "<svg/>");
    await put("shared/math.mjs", "export const value = 1;");
    const [first] = await buildCourseManifests(root);
    assert.equal(first.id, "algebra");
    assert.ok(first.assets.includes("/shared/diagram.svg"));
    assert.ok(first.assets.includes("/shared/math.mjs"));
    assert.ok(!first.assets.includes("/algebra/example.test.mjs"));
    assert.equal((await buildCourseManifests(root)).length, 1);
    await put("algebra/lesson.txt", "updated lesson");
    const [second] = await buildCourseManifests(root);
    assert.notEqual(first.version, second.version);
    const index = await writeCourseManifests(root);
    assert.equal(index[0].version, second.version);
    assert.equal(JSON.parse(await readFile(join(root, "offline-course-packs/algebra.json"), "utf8")).version, second.version);
    await put("studies-catalog.js", 'globalThis.LIMITLESS_STUDIES_CATALOG = [{"id":"missing","title":"Missing"}];');
    await assert.rejects(buildCourseManifests(root), /Missing published section root: missing/);
  } finally { await rm(root, { recursive: true, force: true }); }
});
