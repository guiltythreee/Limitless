import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../internal/dev-dashboard/index.html", import.meta.url), "utf8");
const script = readFileSync(new URL("../internal/dev-dashboard/dashboard.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../internal/dev-dashboard/dashboard.css", import.meta.url), "utf8");
const worker = readFileSync(new URL("../worker.js", import.meta.url), "utf8");

assert.match(html, /name="robots" content="noindex,nofollow,noarchive"/);
assert.match(script, /\/api\/internal\/dev-dashboard\/summary/);
assert.match(script, /client\.auth\.getSession\(\)/);
assert.match(script, /Authorization:\s*"Bearer " \+ session\.access_token/);
assert.match(script, /response\.status === 403/);
assert.match(script, /headSha\.slice\(0, 12\)/);
assert.match(script, /dev-check-list/);
assert.doesNotMatch(html + "\n" + script + "\n" + worker, /gh[pousr]_[A-Za-z0-9_]{20,}|sb_secret_[A-Za-z0-9_]+|service_role/i);
assert.doesNotMatch(script, /\b(fetch|XMLHttpRequest)\([^)]*(POST|PUT|PATCH|DELETE)/i);
assert.match(worker, /request\.method !== "GET"/);
assert.match(worker, /user\.id !== env\.DASHBOARD_OWNER_USER_ID/);
assert.match(worker, /Cache-Control": "private, no-store"/);
assert.match(css, /@media\(max-width:680px\)/);
assert.match(html, /aria-live="polite"/);
console.log("Development dashboard UI/security contract passed.");