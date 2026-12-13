import { writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry } from "../shared/studies/registry.ts";

const registrations = STUDY_REGISTRATIONS;
const errors = validateStudyRegistry(registrations);
if (errors.length) {
  throw new Error("Invalid Studies registry:\n" + errors.map((error) => "- " + error).join("\n"));
}

const catalogue = registrations.map(({ descriptor, content }) => ({
  id: descriptor.id,
  title: descriptor.title,
  description: descriptor.description,
  href: descriptor.route.split("/").filter(Boolean).join("/") + "/",
  status: descriptor.status === "active" ? "beta" : "soon",
  symbol: descriptor.id === "probability" ? "◇" : descriptor.id === "statistics" ? "σ" : descriptor.id === "logical-reasoning" ? "⊢" : descriptor.id === "linear-algebra" ? "⊞" : descriptor.id === "metallurgy" ? "⚗" : descriptor.id === "quant-trading" ? "⌁" : descriptor.id === "game-theory" ? "♟" : descriptor.id === "humanities" ? "◎" : descriptor.id === "calculus" ? "∫" : "✧",
  courses: content.filter((item) => item.kind === "course").map(({ id, title, route, capabilities, symbol }) => ({
    id, title, route, capabilities: capabilities ?? [], symbol,
  })),
  capabilities: [...descriptor.capabilities],
}));

const output = "/* Generated from app-owned Studies registrations. Do not edit by hand. */\n"
  + "globalThis.LIMITLESS_STUDIES_CATALOG = "
  + JSON.stringify(catalogue, null, 2)
  + ";\n";
const outputPath = resolve("studies-catalog.js");

if (process.argv.includes("--write")) {
  await writeFile(outputPath, output, "utf8");
  process.stdout.write("Wrote studies-catalog.js\n");
} else {
  let existing = "";
  try { existing = await readFile(outputPath, "utf8"); } catch {}
  if (existing !== output) {
    process.stderr.write("studies-catalog.js is stale. Run the generator with --write and commit the result.\n");
    process.exitCode = 1;
  } else {
    process.stdout.write("Studies catalogue is current and registrations are valid.\n");
  }
}
