import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layouts = [
  ["Metallurgy", new URL("../app/layout.tsx", import.meta.url)],
  ["Probability", new URL("../../probability-source/app/layout.tsx", import.meta.url)],
  ["Linear Algebra", new URL("../../linear-algebra-source/app/layout.tsx", import.meta.url)],
  ["Logical Reasoning", new URL("../../logical-reasoning-source/app/layout.tsx", import.meta.url)],
];
const requiredScripts = [
  'src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"',
  'src="/supabase/config.js"',
  'src="/supabase/client.js"',
  'src="/supabase/cloud-sync.js"',
  'src="/supabase/auth.js"',
];

for (const [name, file] of layouts) {
  const source = readFileSync(file, "utf8");
  let previous = -1;
  for (const script of requiredScripts) {
    const index = source.indexOf(script);
    assert.notEqual(index, -1, name + " layout must load " + script);
    assert.ok(index > previous, name + " script order is invalid at " + script);
    previous = index;
    assert.equal(source.split(script).length - 1, 1, name + " must load " + script + " exactly once");
    const start = source.lastIndexOf("<script", index);
    const end = source.indexOf(">", index);
    const tag = source.slice(start, end + 1);
    assert.match(tag, /\bdefer\b/, name + " scripts must defer until the document body exists: " + script);
  }
}

console.log("Study app auth runtime: deferred, ordered and present on all four study layouts.");


const authSource = readFileSync(new URL("../../supabase/auth.js", import.meta.url), "utf8");
const mountFunction = authSource.indexOf("function mountAccount()");
const hostAppend = authSource.indexOf("document.body.append(host)");
const backdropAppend = authSource.indexOf("document.body.append(backdrop)");
const readyGate = authSource.indexOf('if (document.readyState === "loading")');
assert.ok(mountFunction >= 0 && mountFunction < hostAppend && hostAppend < readyGate, "profile-menu body mount must be inside the DOM-ready initializer");
assert.ok(backdropAppend > mountFunction && backdropAppend < readyGate, "auth dialog body mount must be inside the DOM-ready initializer");
assert.match(authSource, /document.addEventListener\\("DOMContentLoaded", mountAccount, \\{ once: true \\}\\)/, "auth initializer must wait for DOMContentLoaded when loaded in the head");
