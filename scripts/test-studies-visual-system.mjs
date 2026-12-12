import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const css = read("shared/studies/neon-cyberpunk.css");
assert.match(css, /--study-neon-cyan/);
assert.match(css, /--study-neon-magenta/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /focus-visible/);
assert.match(css, /data-theme="light"/);

for (const path of [
  "probability-source/app/layout.tsx",
  "logical-reasoning-source/app/layout.tsx",
  "statistics-source/app/layout.tsx",
]) {
  const source = read(path);
  assert.match(source, /shared\/studies\/neon-cyberpunk\.css/, path + " must import the shared study theme");
  assert.match(source, /className="study-neon"/, path + " must opt into the shared study theme");
}

const metallurgyLayout = read("metallurgy-source/app/layout.tsx");
assert.doesNotMatch(metallurgyLayout, /neon-cyberpunk\.css/, "Metallurgy manually curated visuals must not be blanket-overridden");
assert.doesNotMatch(metallurgyLayout, /className="study-neon"/, "Metallurgy stays outside the shared override until a reviewed redesign proves better");

for (const [path, bodyClass] of [
  ["game-theory/index.html", /class="gt study-neon"/],
  ["quant-trading/index.html", /class="quant-page study-neon"/],
  ["index.html", /class="home-dashboard-page study-neon-hub"/],
]) {
  const source = read(path);
  assert.match(source, /shared\/studies\/neon-cyberpunk\.css/, path + " must load the shared study theme");
  assert.match(source, bodyClass, path + " must opt into the correct theme scope");
}

assert.match(read("docs/STUDIES_VISUAL_SYSTEM.md"), /Adding a new discipline/);
assert.match(read("README.md"), /STUDIES_VISUAL_SYSTEM\.md/);
console.log("Studies visual system: all discipline entry points, accessibility hooks and future-addition guidance are wired.");
