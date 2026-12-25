import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../shared/visual/foundation.css", import.meta.url), "utf8");
const value = (name) => {
  const match = css.match(new RegExp(name + ":\\s*(#[0-9a-fA-F]{6})"));
  assert.ok(match, "missing explicit palette token " + name);
  return match[1];
};
const linear = (hex) => hex.slice(1).match(/../g).map((part) => parseInt(part, 16) / 255)
  .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => {
  const [r, g, b] = linear(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const atLeast = (foreground, background, minimum, label) => {
  const actual = ratio(value(foreground), value(background));
  assert.ok(actual >= minimum, label + ": " + actual.toFixed(2) + ":1 < " + minimum + ":1");
  console.log(label + ": " + actual.toFixed(2) + ":1");
};

for (const theme of ["dark", "light"]) {
  const bg = "--ll-" + theme + "-bg";
  const surface = "--ll-" + theme + "-surface";
  const raised = "--ll-" + theme + "-surface-raised";
  const ink = "--ll-" + theme + "-ink";
  const muted = "--ll-" + theme + "-muted";
  const subtle = "--ll-" + theme + "-subtle";
  const line = "--ll-" + theme + "-line";
  const accent = "--ll-" + theme + "-accent";
  const accentInk = "--ll-" + theme + "-accent-ink";
  const secondary = "--ll-" + theme + "-secondary";
  atLeast(ink, surface, 4.5, theme + " primary text on surface");
  atLeast(ink, raised, 4.5, theme + " primary text on raised surface");
  atLeast(muted, surface, 4.5, theme + " secondary text on surface");
  atLeast(muted, raised, 4.5, theme + " secondary text on raised surface");
  atLeast(subtle, surface, 4.5, theme + " subtle text on surface");
  atLeast(subtle, raised, 4.5, theme + " subtle text on raised surface");
  atLeast(line, surface, 3, theme + " control/border cue on surface");
  atLeast(line, raised, 3, theme + " control/border cue on raised surface");
  atLeast(accent, surface, 4.5, theme + " accent text on surface");
  atLeast(accent, raised, 4.5, theme + " accent text on raised surface");
  atLeast(secondary, surface, 4.5, theme + " secondary accent text on surface");
  atLeast(secondary, raised, 4.5, theme + " secondary accent text on raised surface");
  atLeast(accentInk, accent, 4.5, theme + " primary button label on accent");
  assert.ok(value(bg) && value(surface), theme + " background/surface tokens exist");
}
assert.match(css, /html\[data-theme="light"\]/, "global light theme must select the light palette");
assert.match(css, /\[data-study-theme="light"\]/, "explicit Studies light theme must select the light palette");
assert.match(css, /forced-colors: active/, "forced-colour focus treatment must remain available");
atLeast("--ll-dark-warning", "--ll-dark-surface", 4.5, "dark warning text on surface");
atLeast("--ll-light-warning", "--ll-light-bg", 4.5, "light warning text on page background");
atLeast("--ll-dark-gold", "--ll-dark-surface", 4.5, "dark gold subject accent on surface");
atLeast("--ll-light-gold", "--ll-light-surface-raised", 4.5, "light gold subject accent on raised surface");
assert.match(css, /--ll-warning:\s*var\(--ll-light-warning\)/, "light theme must select the readable warning role");
assert.match(css, /--ll-warning:\s*var\(--ll-dark-warning\)/, "dark theme must select the readable warning role");
assert.match(css, /--ll-gold:\s*var\(--ll-light-gold\)/, "light theme must select the readable gold role");
assert.match(css, /--ll-gold:\s*var\(--ll-dark-gold\)/, "dark themes must select the readable gold role");
const statisticsPage = readFileSync(new URL("../statistics-source/app/page.tsx", import.meta.url), "utf8");
const statisticsLayout = readFileSync(new URL("../statistics-source/app/layout.tsx", import.meta.url), "utf8");
assert.ok(statisticsPage.includes('className="study-hero statistics-hero"') && statisticsPage.includes('className="study-grid statistics-chapter-grid"'), "Statistics landing must reuse shared Study hero and card components");
assert.ok(!statisticsPage.includes("aria-label={`Open chapter"), "Statistics chapter cards must use visible text as their accessible names");
assert.ok(statisticsLayout.includes("shared/studies/components.css"), "Statistics must import the shared Studies component layer");
const statisticsStyles = readFileSync(new URL("../statistics-source/app/statistics-reader.css", import.meta.url), "utf8");
assert.match(statisticsStyles, /\.statistics-workspace a\.study-button-primary\s*\{[^}]*color:\s*var\(--study-accent-contrast\)[^}]*text-decoration:\s*none/s, "Statistics primary chapter action must override generic link styling with accessible button text and no underline");
const quantTrading = readFileSync(new URL("../quant-trading/quant-trading.css", import.meta.url), "utf8");
assert.ok(quantTrading.includes("--q-bg: var(--ll-bg)") && quantTrading.includes("--q-panel: var(--ll-surface)") && quantTrading.includes("--q-gold: var(--ll-gold)"), "Quant Trading must map its existing identity to shared semantic theme roles");
assert.ok(quantTrading.includes("font-size: 1rem") && quantTrading.includes("line-height: 1.7"), "Quant Trading reading copy must use the shared readable type scale");
assert.ok(quantTrading.includes("@media (min-width: 651px) and (max-width: 760px)") && quantTrading.includes("white-space: normal"), "Quant Trading global navigation must reflow at the 200% zoom proxy width");
const visualAudit = readFileSync(new URL("../tooling/web-quality/audit-site-visual-quality.mjs", import.meta.url), "utf8");
assert.ok(visualAudit.includes('{ id: "quant-trading", path: "/quant-trading/" }'), "Quant Trading must be covered by the site-wide visual audit");
for (const routeId of ["probability-practice", "linear-algebra-practice", "logical-reasoning-practice"]) {
  assert.ok(visualAudit.includes(`id: "${routeId}"`) && visualAudit.includes("preparePracticeReview: true"), `${routeId} must be audited in the answered-question review state`);
}
assert.ok(visualAudit.includes('page.locator("button.rowq").first()') && visualAudit.includes('page.getByRole("button", { name: "Retry question" })') && visualAudit.includes('page.locator(".learning-player-attempts__item").first()'), "Practice audit must reach the real retry state and attempt history, not only the landing view");
console.log("Visual foundation contrast checks passed.");

const theme = readFileSync(new URL("../theme.css", import.meta.url), "utf8");
const studiesTokens = readFileSync(new URL("../shared/studies/tokens.css", import.meta.url), "utf8");
assert.match(theme, /shared\/visual\/foundation\.css/, "global theme must load the shared visual foundation");

assert.match(studiesTokens, /visual\/foundation\.css/, "Studies tokens must consume the shared visual foundation");
const homeDashboard = readFileSync(new URL("../home-dashboard.css", import.meta.url), "utf8");
assert.ok(homeDashboard.includes("--home-panel: var(--ll-surface)"), "Home panels must consume a stable shared surface");
assert.ok(homeDashboard.includes("background: radial-gradient(ellipse at 88% 0%"), "Home welcome banner must retain its subject accent while using shared surfaces");
assert.ok(homeDashboard.includes("color: var(--ll-muted)") && homeDashboard.includes("font-size: 1rem"), "Home supporting copy must use readable shared text roles");

for (const path of [
  "home-dashboard.css",
  "competition/competition.css",
  "competition/competition-dashboard.css",
  "mathematics/mathematics.css",
  "shared/studies/components.css",
  "shared/studies/neon-cyberpunk.css"
]) {
  const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
  assert.match(source, /var\(--ll-/, path + " must consume shared semantic visual roles");
}
for (const path of ["competition/offline-manifest.json", "tools/lectern/offline-manifest.json"]) {
  const manifest = JSON.parse(readFileSync(new URL("../" + path, import.meta.url), "utf8"));
  assert.ok(manifest.assets.includes("/shared/visual/foundation.css"), path + " must cache the shared CSS dependency offline");
}
console.log("Visual foundation integration checks passed.");

assert.match(css, /:root\[data-study-theme="dark"\]/, "explicit Studies dark mode must override the global theme on the root");


const studyAccent = "#145b96";
const studyAccentSurface = "#dbeaf1";
assert.ok(ratio(studyAccent, studyAccentSurface) >= 4.5, "Probability-family light-theme accent text must meet WCAG AA on its raised surface");
for (const path of ["probability-source/app/globals.css", "linear-algebra-source/app/globals.css", "logical-reasoning-source/app/globals.css"]) {
  const source = readFileSync(new URL("../" + path, import.meta.url), "utf8");
  assert.match(source, /--pa-blue:\s*#145b96;/, path + " must use the accessible light-theme accent");
}
const gameTheory = readFileSync(new URL("../game-theory/index.html", import.meta.url), "utf8");
assert.match(gameTheory, /--d:#9aaabd/, "Game Theory muted sidebar copy must meet contrast on its dark surface");
assert.ok(ratio("#9aaabd", "#0c1422") >= 4.5, "Game Theory muted sidebar copy must meet WCAG AA");
assert.match(gameTheory, /html\[data-theme="light"\] body\.gt \.top \.brand/, "Game Theory light mode must keep the dark header readable");
assert.match(gameTheory, /html\[data-theme="light"\] body\.gt #overview > \.intro/, "Game Theory light mode must use readable main-surface body text");
const competitionDashboard = readFileSync(new URL("../competition/competition-dashboard.css", import.meta.url), "utf8");
assert.match(competitionDashboard, /html\[data-theme="light"\] #next-session \.section-heading-row \.card-label\s*\{\s*color:\s*var\(--ll-light-accent\)/, "Competition next-session label must use the accessible light accent");
const lecternStyles = readFileSync(new URL("../tools/lectern/lectern.css", import.meta.url), "utf8");
assert.match(lecternStyles, /\.bt-message\s*\{\s*color:\s*var\(--ll-warning\)/, "Lectern storage notices must use the theme-aware warning role");
