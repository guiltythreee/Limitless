import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const requiredScripts = [
  'src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"',
  'src="/supabase/config.js"',
  'src="/supabase/client.js"',
  'src="/supabase/cloud-sync.js"',
  'src="/supabase/auth.js"',
];

let previous = -1;
for (const script of requiredScripts) {
  const index = layout.indexOf(script);
  assert.notEqual(index, -1, `Metallurgy layout must load ${script}`);
  assert.ok(index > previous, `Metallurgy runtime order is invalid at ${script}`);
  previous = index;
}

for (const script of requiredScripts) {
  assert.equal(layout.split(script).length - 1, 1, `Metallurgy layout must load ${script} exactly once`);
}

console.log("Metallurgy cloud-sync runtime wiring: all checks passed.");
