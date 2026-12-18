import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";
import { validateStudyRegistry, resolveStudyContentReference } from "../shared/studies/registry.ts";
import { buildStudyCurriculumStateIndex } from "../shared/studies/academic-taxonomy.mjs";

const registrations = STUDY_REGISTRATIONS;
const errors = validateStudyRegistry(registrations);
if (errors.length) {
  throw new Error("Invalid Studies registry:\n" + errors.map((error) => "- " + error).join("\n"));
}

const catalogue = registrations.map(({ descriptor, content, completionSource }) => ({
  id: descriptor.id,
  title: descriptor.title,
  description: descriptor.description,
  href: descriptor.route.split("/").filter(Boolean).join("/") + "/",
  status: descriptor.status === "active" ? "beta" : "soon",
  symbol: descriptor.id === "probability" ? "◇" : descriptor.id === "statistics" ? "σ" : descriptor.id === "logical-reasoning" ? "⊢" : descriptor.id === "linear-algebra" ? "⊞" : descriptor.id === "metallurgy" ? "⚗" : descriptor.id === "quant-trading" ? "⌁" : descriptor.id === "game-theory" ? "♟" : descriptor.id === "humanities" ? "◎" : descriptor.id === "calculus" ? "∫" : descriptor.id === "combinatorics" ? "C" : descriptor.id === "computer-science" ? "⌘" : "✧",
  courses: content.filter((item) => item.kind === "course").map(({ id, title, route, capabilities, symbol }) => ({
    id, title, route, capabilities: capabilities ?? [], symbol,
  })),
  capabilities: [...descriptor.capabilities],
  ...(completionSource ? {
    completion: {
      type: completionSource.type,
      storageKey: completionSource.storageKey,
      field: completionSource.field,
      contentKind: completionSource.contentKind,
      totalContent: content.filter((item) => item.kind === completionSource.contentKind).length,
    },
  } : {}),
}));

// Publish resolved, taxonomy-aware cross-discipline references for browser consumers.
const taxonomy = JSON.parse(await readFile(resolve("shared/studies/academic-taxonomy.json"), "utf8"));
const curriculumStates = buildStudyCurriculumStateIndex(taxonomy);
const quantRegistration = registrations.find((registration) => registration.descriptor.id === "quant-trading");
if (!quantRegistration) throw new Error("Quant Trading registration is missing.");
const quantTradingReferences = Object.fromEntries(quantRegistration.content
  .filter((item) => item.kind === "topic")
  .map((item) => [item.id, (item.references ?? []).map((reference) => {
    const resolved = resolveStudyContentReference(registrations, reference, curriculumStates);
    if (!resolved) {
      throw new Error("Unresolved Quant Trading reference: " + item.id + " -> "
        + reference.ownerDisciplineId + "::" + reference.canonicalContentId);
    }
    return {
      ownerDisciplineId: resolved.owner.id,
      ownerTitle: resolved.owner.title,
      canonicalContentId: resolved.content.id,
      label: reference.label,
      purpose: reference.purpose,
      usageNote: reference.usageNote,
      route: resolved.route,
      curriculumReadiness: resolved.curriculumState?.curriculumReadiness ?? null,
      resolvedViaAlias: resolved.resolvedViaAlias,
    };
  })]));

// The CP Learning Centre is a separate checklist, not a Studies registration.
// Derive its valid module IDs from the source catalogue so the homepage uses
// the same denominator and keys as the interactive checklist.
const cpSource = await readFile(resolve("codeforces-red/cp-learning-centre.js"), "utf8");
const cpModulesMatch = /const modules=\[([\s\S]*?)\n  \];/.exec(cpSource);
const cpKeyMatch = /const KEY='([^']+)'/.exec(cpSource);
if (!cpModulesMatch || !cpKeyMatch) {
  throw new Error("Could not read the CP Learning Centre progress contract.");
}
const cpModuleIds = [...cpModulesMatch[1].matchAll(/\{stage:'[^']+',id:'([^']+)'/g)].map((match) => match[1]);
if (cpModuleIds.length !== 30 || new Set(cpModuleIds).size !== cpModuleIds.length) {
  throw new Error("CP Learning Centre module catalogue must contain exactly 30 unique IDs.");
}
const progressTrackers = {
  cpLearningCentre: {
    title: "Competitive Programming Learning Centre",
    href: "codeforces-red/#learning",
    storageKey: cpKeyMatch[1],
    moduleIds: cpModuleIds,
    checkpoints: ["concept", "cpp", "practice"],
  },
};

const output = "/* Generated from app-owned Studies registrations. Do not edit by hand. */\n"
  + "globalThis.LIMITLESS_STUDIES_CATALOG = "
  + JSON.stringify(catalogue, null, 2)
  + ";\n"
  + "globalThis.LIMITLESS_STUDY_PROGRESS_TRACKERS = "
  + JSON.stringify(progressTrackers, null, 2)
  + ";\n"
  + "globalThis.LIMITLESS_STUDY_CONTENT_REFERENCES = "
  + JSON.stringify({ quantTrading: quantTradingReferences }, null, 2)
  + ";\n";
const outputPath = resolve("studies-catalog.js");
const contentIndexPath = resolve("tooling/generated/studies-curriculum-index.json");
const contentIndex = {
  schemaVersion: 1,
  source: "shared/studies/registrations.ts",
  disciplines: registrations.map(({ descriptor, content }) => ({
    id: descriptor.id,
    contentItems: content.map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title ?? item.id,
      description: item.description ?? "",
      parentId: item.parentId ?? null,
      route: item.route ?? null,
      capabilities: item.capabilities ?? [],
    })),
  })),
};
const contentIndexOutput = JSON.stringify(contentIndex, null, 2) + "\\n";

if (process.argv.includes("--write")) {
  await mkdir(resolve("tooling/generated"), { recursive: true });
  await writeFile(outputPath, output, "utf8");
  await writeFile(contentIndexPath, contentIndexOutput, "utf8");
  process.stdout.write("Wrote studies-catalog.js and tooling/generated/studies-curriculum-index.json\\n");
} else {
  let existing = "";
  let existingContentIndex = "";
  try { existing = await readFile(outputPath, "utf8"); } catch {}
  try { existingContentIndex = await readFile(contentIndexPath, "utf8"); } catch {}
  if (existing !== output || existingContentIndex !== contentIndexOutput) {
    process.stderr.write("Studies catalogue or curriculum index is stale. Run the generator with --write and commit both generated outputs.\\n");
    process.exitCode = 1;
  } else {
    process.stdout.write("Studies catalogue and curriculum index are current and registrations are valid.\\n");
  }
}
