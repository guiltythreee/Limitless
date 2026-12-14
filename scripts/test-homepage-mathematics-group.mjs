import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const home=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const math=readFileSync(new URL("../mathematics/index.html",import.meta.url),"utf8");
const card=home.match(/<a class="learning-card learning-blue mathematics-home-card" href="mathematics\/">([\s\S]*?)<\/a>/);
assert.ok(card,"Mathematics must be one ordinary top-level card");
assert.match(card[1],/<strong>Mathematics<\/strong>/);
for(const href of ["probability/studies/","statistics/studies/","logical-reasoning/studies/","calculus/","linear-algebra/studies/"]){
 assert.equal(home.split('href="'+href+'"').length-1,0,href+" must not be linked directly from Studies & Disciplines");
 assert.ok(math.includes('href="../'+href+'"'),href+" must be nested inside Mathematics");
}
assert.equal((math.match(/class="learning-card learning-/g)||[]).length,5);
for(const href of ["metallurgy/","quant-trading/","game-theory/","humanities/"]) assert.ok(home.includes('href="'+href+'"'));
assert.match(math,/Studies &amp; Disciplines/);
console.log("Mathematics hierarchy: one top-level card; five disciplines nested in Mathematics; other disciplines remain top-level.");
