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
    assert.match(tag, /\\bdefer\\b/, name + " scripts must defer until the document body exists: " + script);
  }
}

console.log("Study app auth runtime: deferred, ordered and present on all four study layouts.");
