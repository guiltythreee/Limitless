import { appendFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { monitorCurriculumReferences, parseAllowedHosts } from "../shared/studies/curriculum-reference-monitor.mjs";
import { STUDY_REGISTRATIONS } from "../shared/studies/registrations.ts";

const outputPath = resolve(process.env.CURRICULUM_REFERENCE_REPORT_PATH ?? "curriculum-reference-monitor-report.json");
const allowedHosts = parseAllowedHosts(process.env.CURRICULUM_REFERENCE_ALLOWED_HOSTS ?? "");
const report = await monitorCurriculumReferences(STUDY_REGISTRATIONS, {
  allowedHosts,
  maxAgeDays: Number(process.env.CURRICULUM_REFERENCE_MAX_AGE_DAYS ?? 365),
  timeoutMs: Number(process.env.CURRICULUM_REFERENCE_TIMEOUT_MS ?? 10000),
  maxBytes: Number(process.env.CURRICULUM_REFERENCE_MAX_BYTES ?? 8 * 1024 * 1024)
});
await writeFile(outputPath, JSON.stringify(report, null, 2) + "\n", "utf8");

const lines = [
  "### Curriculum reference monitor",
  "",
  "- References discovered: " + report.summary.referenceCount,
  "- Baselines eligible for polling: " + report.summary.eligibleCount,
  "- Unchanged: " + report.summary.unchangedCount,
  "- Drifted: " + report.summary.driftedCount,
  "- Requires human review: " + report.summary.requiresHumanReviewCount,
  "- Status counts: " + (Object.entries(report.summary.statusCounts).map(([status, count]) => status + "=" + count).join(", ") || "none"),
  "- Exact host allowlist configured: " + (allowedHosts.size > 0 ? "yes" : "no"),
  "- Automatic baseline updates: disabled",
  "- Learner progress inspected: no",
  "- Report: " + outputPath,
  ""
].join("\n");
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, lines, "utf8");
console.log(lines);
