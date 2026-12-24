import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const layouts = [
  ["Metallurgy", new URL("../app/layout.tsx", import.meta.url)],
  ["Probability", new URL("../../probability-source/app/layout.tsx", import.meta.url)],
  ["Linear Algebra", new URL("../../linear-algebra-source/app/layout.tsx", import.meta.url)],
  ["Logical Reasoning", new URL("../../logical-reasoning-source/app/layout.tsx", import.meta.url)],
];
const requiredDeferredScripts = [
  'src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"',
  'src="/supabase/config.js"',
  'src="/supabase/client.js"',
  'src="/supabase/cloud-sync.js"',
];

for (const [name, file] of layouts) {
  const source = readFileSync(file, "utf8");
  assert.match(source, /<html lang="en" data-theme="dark" suppressHydrationWarning>/, name + " root must render the default theme attribute for stable hydration");
  let previous = -1;
  for (const script of requiredDeferredScripts) {
    const index = source.indexOf(script);
    assert.notEqual(index, -1, name + " layout must load " + script);
    assert.ok(index > previous, name + " script order is invalid at " + script);
    previous = index;
    assert.equal(source.split(script).length - 1, 1, name + " must load " + script + " exactly once");
    const start = source.lastIndexOf("<script", index);
    const end = source.indexOf(">", index);
    const tag = source.slice(start, end + 1);
    assert.ok(tag.includes("defer"), name + " scripts must defer until the document body exists: " + script);
  }

  const authScript = '<Script src="/supabase/auth.js" strategy="afterInteractive" />';
  assert.ok(source.includes('import Script from "next/script";'), name + " layout must use Next Script");
  assert.ok(source.includes(authScript), name + " account UI must load after hydration");
  assert.equal(source.split('src="/supabase/auth.js"').length - 1, 1, name + " must load the account UI exactly once");
  assert.ok(source.indexOf(authScript) > source.indexOf("{children}"), name + " account UI must be placed after React-owned page content");
  assert.ok(!source.includes('<script src="/supabase/auth.js" defer'), name + " must not mutate the React tree before hydration");
}



console.log("Study app cloud runtime is ordered; account DOM injection is scheduled after hydration on all four study layouts.");
