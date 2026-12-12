import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const shell = readFileSync(join(root, "tools/typing/index.html"), "utf8");
const legacy = readFileSync(join(root, "tools/typing/bookkeys.html"), "utf8");
const deploy = readFileSync(join(root, ".github/workflows/deploy-cloudflare.yml"), "utf8");
const smoke = readFileSync(join(root, "scripts/verify-bookkeys-production.mjs"), "utf8");

test("production shell opens the generated React app directly", () => {
  assert.match(shell, /<iframe[^>]+src=["']bookkeys-app\//i);
  assert.doesNotMatch(shell, /<iframe[^>]+src=["']bookkeys\.html["']/i);
});

test("the legacy Bookkeys URL remains a compatibility redirect", () => {
  assert.match(legacy, /\/tools\/typing\/bookkeys-app\//);
});

test("Cloudflare deployment runs a live Bookkeys route and asset smoke test", () => {
  assert.match(deploy, /verify-bookkeys-production\.mjs/);
  assert.match(smoke, /Type your way through the books you love/);
  assert.match(smoke, /static Next\.js assets/);
});
