import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const paletteSource = (path) => path === "shared/visual/foundation.css";
// These directories are generated deployment exports, not authored component CSS.
// Their compiled/minified CSS may contain palette literals from upstream build output;
// enforce the policy on the source styles instead of re-linting compiler output.
const generatedStaticExport = (path) => /^(?:probability|logical-reasoning|statistics|linear-algebra|metallurgy)\//.test(path);
const ignoredColourValues = /^(?:transparent|currentcolor|inherit|initial|unset|revert|none)$/i;
const colourProperty = /^(?:color|background(?:-color|-image)?|border(?:-[a-z-]+)?|outline(?:-color)?|box-shadow|text-shadow|text-decoration-color|text-emphasis-color|caret-color|accent-color|column-rule-color|scrollbar-color|fill|stroke)$/i;
const literalColour = /#[0-9a-f]{3,8}\b|\b(?:rgb|rgba|hsl|hsla)\s*\(|\b(?:red|blue|green|black|white|gray|grey|orange|purple|yellow|pink)\b/i;

export function inspectAddedCssLines(diff) {
  const findings = [];
  let file = "";
  let pendingException = false;
  for (const line of diff.split("\n")) {
    if (line.startsWith("+++ b/")) {
      file = line.slice(6);
      pendingException = false;
      continue;
    }
    if (!line.startsWith("+") || line.startsWith("+++")) continue;
    const source = line.slice(1);
    if (paletteSource(file) || generatedStaticExport(file)) continue;
    if (/visual-exception:\s*\S/i.test(source)) pendingException = true;
    const declarationText = source.includes("{") ? source.slice(source.indexOf("{") + 1) : source;
    for (const rawDeclaration of declarationText.split(";")) {
      const declaration = rawDeclaration.replace(/\/\*.*?\*\//g, "").trim().match(/^([\w-]+)\s*:\s*(.*)$/);
      if (!declaration) continue;
      const [, property, value] = declaration;
      // A semantic token does not make a mixed value safe: catch literal
      // colours alongside tokens and inside gradients/fallback declarations.
      const valueWithoutTokenReferences = value.replace(/var\(\s*--[\w-]+\s*\)/g, "");
      if (colourProperty.test(property) && literalColour.test(valueWithoutTokenReferences) &&
          !ignoredColourValues.test(value.trim()) && !pendingException) {
        findings.push({ file, line: source.trim(), rule: "Use a shared semantic colour token (var(--…)); for a deliberate exception add a nearby /* visual-exception: reason */ comment." });
      }
      if (property.toLowerCase() === "font-size") {
        const size = value.match(/^((?:\d+(?:\.\d+)?|\.\d+))\s*(px|pt|rem)\b/i);
        if (size && Number(size[1]) * (size[2].toLowerCase() === "pt" ? 4 / 3 : size[2].toLowerCase() === "rem" ? 16 : 1) < 12) {
          findings.push({ file, line: source.trim(), rule: "New UI text must not be smaller than 12 CSS px. Prefer 16px for reading copy." });
        }
      }
      if (property.toLowerCase() === "outline" && /^(?:none|0)(?:\s|$)/i.test(value)) {
        findings.push({ file, line: source.trim(), rule: "Do not remove keyboard focus outlines; define a visible :focus-visible treatment." });
      }
      if (property.toLowerCase() === "transition" && /^all\b/i.test(value)) {
        findings.push({ file, line: source.trim(), rule: "Avoid transition: all; animate only the properties that need motion." });
      }
    }
    if (declarationText.split(";").some((part) => /^\s*[\w-]+\s*:/.test(part))) pendingException = false;
  }
  return findings;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const base = process.env.BASE_SHA;
  const head = process.env.HEAD_SHA;
  if (!base || !head) {
    console.error("BASE_SHA and HEAD_SHA are required.");
    process.exit(2);
  }
  const diff = execFileSync("git", ["diff", "--no-ext-diff", "--unified=0", base + "..." + head, "--", "*.css", "*.scss"], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
  const findings = inspectAddedCssLines(diff);
  if (findings.length) {
    console.error("Visual guidelines gate failed:");
    for (const finding of findings) console.error("- " + finding.file + ": " + finding.line + "\n  " + finding.rule);
    process.exit(1);
  }
  console.log("Visual guidelines gate passed: changed CSS uses semantic colours, readable type sizes and visible focus.");
  
}
