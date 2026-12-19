import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const verifier = readFileSync(new URL("./verify-static-assets-production.mjs", import.meta.url), "utf8");
const routesBlock = verifier.match(/const routes = \[([\s\S]*?)\];/);

test("production smoke covers all five modules and the recovered Lectern route", () => {
  assert.ok(routesBlock, "production verifier must declare its route list");
  for (const route of [
    "/probability/",
    "/logical-reasoning/",
    "/statistics/",
    "/linear-algebra/",
    "/metallurgy/",
    "/tools/lectern/",
  ]) {
    assert.ok(routesBlock[1].includes(route), `production smoke is missing ${route}`);
  }
  assert.match(verifier, /Cloudflare-Workers-Version-Overrides/, "smoke requests must target the exact deployed Worker version");
  const published = verifier.match(/const publishedDirectories = \[([\s\S]*?)\];/);
  assert.ok(published, "asset policy must declare published directories");
  assert.ok(published[1].includes('"tools/lectern/"'), "Lectern must remain a published static directory");
});
