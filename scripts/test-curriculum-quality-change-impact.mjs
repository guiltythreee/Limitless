// The dependency-graph unit suite covers the change-impact mapping and
// downstream invalidation rules. This test protects the CI adapter contract.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("./validate-curriculum-quality-change-impact.mjs", import.meta.url), "utf8");
assert.match(source, /CURRICULUM_QUALITY_BASE_SHA/);
assert.match(source, /CURRICULUM_QUALITY_HEAD_SHA/);
assert.match(source, /execFileSync\("git"/);
assert.match(source, /"diff", "--name-only"/);
assert.match(source, /findChangedCurriculumQualityEvidence/);
assert.match(source, /curriculum-quality-source-change-unmapped/);
assert.match(source, /qualityProfiles\.changeImpact/);
assert.match(source, /summary\.changeImpact/);
console.log("Curriculum quality CI change-impact adapter contract tests passed.");
