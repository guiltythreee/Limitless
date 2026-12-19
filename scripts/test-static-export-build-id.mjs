import test from "node:test";
import assert from "node:assert/strict";
import {
  STATIC_EXPORT_BUILD_INPUTS,
  deriveStaticExportBuildId,
} from "./derive-static-export-build-id.mjs";

test("all five modules have explicit build-input contracts", () => {
  assert.deepEqual(Object.keys(STATIC_EXPORT_BUILD_INPUTS).sort(), [
    "linear-algebra",
    "logical-reasoning",
    "metallurgy",
    "probability",
    "statistics",
  ]);
  for (const [moduleKey, inputs] of Object.entries(STATIC_EXPORT_BUILD_INPUTS)) {
    assert.ok(inputs.includes(`${moduleKey}-source`) || moduleKey === "statistics" && inputs.includes("statistics-source"));
    assert.ok(inputs.includes("shared"));
    assert.ok(inputs.some((path) => path.startsWith(".github/workflows/")));
    assert.equal(new Set(inputs).size, inputs.length, `${moduleKey} inputs must not be duplicated`);
  }
});

test("build IDs are deterministic for identical input tree hashes", () => {
  for (const moduleKey of Object.keys(STATIC_EXPORT_BUILD_INPUTS)) {
    const resolver = (path) => `tree-${path}`;
    assert.equal(
      deriveStaticExportBuildId(moduleKey, resolver),
      deriveStaticExportBuildId(moduleKey, resolver),
    );
  }
});

test("a changed source input changes only the affected module fingerprint", () => {
  const original = (path) => `tree-${path}`;
  const changed = (path) => path === "probability-source" ? "new-probability-tree" : `tree-${path}`;
  assert.notEqual(
    deriveStaticExportBuildId("probability", original),
    deriveStaticExportBuildId("probability", changed),
  );
  for (const moduleKey of ["logical-reasoning", "statistics", "linear-algebra", "metallurgy"]) {
    assert.equal(
      deriveStaticExportBuildId(moduleKey, original),
      deriveStaticExportBuildId(moduleKey, changed),
    );
  }
});

test("build IDs are namespaced by module", () => {
  const resolver = (path) => `tree-${path}`;
  const ids = Object.keys(STATIC_EXPORT_BUILD_INPUTS).map((key) => deriveStaticExportBuildId(key, resolver));
  assert.equal(new Set(ids).size, ids.length);
});

test("unknown modules and missing tree hashes fail closed", () => {
  assert.throws(() => deriveStaticExportBuildId("unknown"), /Unsupported static-export module/);
  assert.throws(
    () => deriveStaticExportBuildId("probability", () => ""),
    /Could not resolve build input tree/,
  );
});
