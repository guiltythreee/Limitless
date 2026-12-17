import { execFileSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { findChangedCurriculumQualityEvidence } from "../shared/studies/curriculum-quality-dependencies.mjs";

const root = resolve(".");
const reportPath = resolve(root, "curriculum-integrity-report.json");
const baseSha = process.env.CURRICULUM_QUALITY_BASE_SHA;
const headSha = process.env.CURRICULUM_QUALITY_HEAD_SHA;

if (!/^[0-9a-f]{40}$/i.test(baseSha ?? "") || !/^[0-9a-f]{40}$/i.test(headSha ?? "")) {
  throw new Error("Curriculum quality change impact requires exact 40-character base and head commit SHAs.");
}

const report = JSON.parse(await readFile(reportPath, "utf8"));
const qualityProfiles = report?.qualityProfiles;
const graph = qualityProfiles?.dependencyGraph;
if (!qualityProfiles || !Array.isArray(qualityProfiles.findings) || !graph || !Array.isArray(graph.nodes)
  || !Array.isArray(graph.dependencies)) {
  throw new Error("Curriculum integrity report is missing the curriculum-quality dependency graph.");
}

const changedPathsText = execFileSync("git", [
  "diff", "--name-only", "--diff-filter=ACMRTD", baseSha + "..." + headSha, "--"
], { cwd: root, encoding: "utf8" });
const changedPaths = changedPathsText.split(/\r?\n/).map(path => path.trim()).filter(Boolean);
const impact = findChangedCurriculumQualityEvidence(graph, changedPaths);

qualityProfiles.changeImpact = {
  baseSha,
  headSha,
  ...impact
};
qualityProfiles.summary.changeImpact = impact.summary;

for (const path of impact.unmappedSourcePaths) {
  qualityProfiles.findings.push({
    severity: "warning",
    code: "curriculum-quality-source-change-unmapped",
    sectionId: null,
    profileId: null,
    unitId: null,
    parameterId: "evidence-provenance",
    reference: path,
    message: "A course-owned source file changed, but no current quality profile declares this path. Review the source owner and add or correct its evidence dependency before treating downstream evidence as current."
  });
}

await writeFile(reportPath, JSON.stringify(report, null, 2) + "\n", "utf8");

console.log("Curriculum quality change-impact analysis");
console.log("Base: " + baseSha + " | head: " + headSha);
console.log("Changed paths: " + impact.summary.changedPathCount);
console.log("Global contract changes: " + impact.summary.globalContractChangeCount);
console.log("Mapped course-source paths: " + impact.summary.mappedSourcePathCount);
console.log("Unmapped course-source paths requiring review: " + impact.summary.unmappedSourcePathCount);
console.log("Changed evidence nodes: " + impact.summary.changedNodeCount);
console.log("Affected downstream evidence nodes: " + impact.summary.affectedNodeCount);
console.log("Invalidated evidence nodes: " + impact.summary.invalidatedNodeCount);
console.log("Unmapped source paths: " + (impact.unmappedSourcePaths.join(", ") || "none"));
console.log("Change-impact data appended to curriculum-integrity-report.json.");
