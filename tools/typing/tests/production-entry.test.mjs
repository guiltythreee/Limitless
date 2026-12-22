import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const shell = readFileSync(join(root, "tools/typing/index.html"), "utf8");
const route = readFileSync(join(root, "tools/typing/bookkeys.html"), "utf8");
const legacy = readFileSync(join(root, "tools/typing/bookkeys-legacy.html"), "utf8");
const deploy = readFileSync(join(root, ".github/workflows/deploy-cloudflare.yml"), "utf8");
const smoke = readFileSync(join(root, "scripts/verify-bookkeys-production.mjs"), "utf8");
const productionSpec = readFileSync(join(root, "tools/typing-next-source/e2e/bookkeys-legacy-production.spec.ts"), "utf8");
const productionConfig = readFileSync(join(root, "tools/typing-next-source/playwright.bookkeys-production.config.ts"), "utf8");

test("production shell opens the preserved standalone Bookkeys implementation", () => {
  assert.match(shell, /<iframe[^>]+src=["']bookkeys-legacy\.html["']/i);
  assert.doesNotMatch(shell, /<iframe[^>]+src=["']bookkeys-app\//i);
  assert.match(legacy, /<title>Bookkeys<\/title>/i);
});

test("the legacy Bookkeys URL redirects to the preserved standalone implementation", () => {
  assert.match(route, /url=\/tools\/typing\/bookkeys-legacy\.html/i);
  assert.match(route, /location\.replace\(["']\/tools\/typing\/bookkeys-legacy\.html["']\)/);
});

test("production deployment verifies the preserved reader without cutting over the unfinished React migration", () => {
  for (const retiredStep of [
    "Install Bookkeys dependencies",
    "Build production Bookkeys app",
    "Stage production Bookkeys app",
  ]) {
    assert.ok(!deploy.includes(retiredStep), `React migration step must remain disabled: ${retiredStep}`);
  }
  assert.match(deploy, /Verify deployed Bookkeys legacy reader/);
  assert.match(deploy, /node \.\.\/\.\.\/scripts\/verify-bookkeys-production\.mjs/);
  assert.match(deploy, /playwright test --config playwright\.bookkeys-production\.config\.ts/);
  assert.match(deploy, /Install Maths Trainer browser-test dependencies/);
  assert.match(deploy, /Verify Maths Trainer production experience/);
});

test("the production smoke targets the actual legacy route and meaningful reader controls", () => {
  assert.match(smoke, /bookkeys-legacy\.html/);
  assert.match(smoke, /openLoader/);
  assert.match(smoke, /openSettings/);
  assert.doesNotMatch(smoke, /bookkeys-app\//);
  assert.match(productionSpec, /iframe\[title="Bookkeys — Typing Trainer"\]/);
  assert.match(productionSpec, /#openLoader/);
  assert.match(productionSpec, /#openSettings/);
  assert.match(productionConfig, /LIMITLESS_WORKER_VERSION_ID/);
  assert.match(productionConfig, /BOOKKEYS_PRODUCTION_ORIGIN is required/);
});
