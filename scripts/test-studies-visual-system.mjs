import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const css = read("shared/studies/neon-cyberpunk.css");
assert.match(css, /--study-neon-cyan/);
assert.match(css, /--study-neon-magenta/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /focus-visible/);
assert.match(css, /data-theme="light"/);
assert.ok(css.includes('html:is([data-study-theme="dark"], :not([data-theme="light"]):not([data-study-theme="light"]))'), "legacy Neon Nocturne dark styling must honor explicit Studies theme precedence");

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

const calculusPage = read("calculus/index.html");
assert.match(calculusPage, /shared\/studies\/components\.css/, "Calculus must use shared Studies components");
assert.match(calculusPage, /<body class="study-ui calculus-page">/, "Calculus must use the shared Studies UI scope");
assert.match(calculusPage, /class="study-hero"/, "Calculus must use the shared hero component");

assert.match(read("docs/STUDIES_VISUAL_SYSTEM.md"), /Adding a new discipline/);
assert.match(read("README.md"), /STUDIES_VISUAL_SYSTEM\.md/);

for (const [path, className] of [
  ["probability-source/app/studies/page.tsx", "probability-studies-progress"],
  ["logical-reasoning-source/app/studies/page.tsx", "reasoning-studies-progress"],
]) {
  const source = read(path);
  const disclosureStart = source.indexOf('<details className="study-progress-disclosure mt-4">');
  const disclosureEnd = source.indexOf("</details>", disclosureStart);
  const progressPanel = source.indexOf('<section className="' + className + ' mt-3', disclosureStart);
  assert.ok(disclosureStart >= 0, path + " keeps progress collapsed by default");
  assert.ok(source.includes("Study progress"), path + " exposes a compact Study progress control");
  assert.ok(progressPanel > disclosureStart && progressPanel < disclosureEnd, path + " places the existing progress summary inside the disclosure");
}

console.log("Studies visual system: all discipline entry points, accessibility hooks and future-addition guidance are wired.");
