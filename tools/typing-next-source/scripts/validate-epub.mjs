#!/usr/bin/env node
import { mkdirSync, existsSync, statSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

function usage() {
  console.log("Usage: node validate-epub.mjs FILE.epub --epubcheck-jar PATH [--reports DIR] [--report-only]");
}
const args = process.argv.slice(2);
if (!args.length || args.includes("--help")) {
  usage();
  process.exit(args.length ? 0 : 2);
}
const input = resolve(args[0]);
const valueAfter = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index < 0 ? fallback : args[index + 1];
};
const jar = resolve(valueAfter("--epubcheck-jar", process.env.EPUBCHECK_JAR || ""));
const reportDir = resolve(valueAfter("--reports", "./epub-validation-reports"));
const reportOnly = args.includes("--report-only");
if (!existsSync(input) || !statSync(input).isFile() || !input.toLowerCase().endsWith(".epub")) {
  console.error("Choose one existing local .epub file.");
  process.exit(2);
}
if (!jar || !existsSync(jar) || !statSync(jar).isFile()) {
  console.error("Provide the installed EPUBCheck 5.4.0 JAR with --epubcheck-jar or EPUBCHECK_JAR.");
  process.exit(2);
}
mkdirSync(reportDir, { recursive: true });
const epubcheckReport = resolve(reportDir, "epubcheck.json");
const aceReport = resolve(reportDir, "ace");
const epubcheck = spawnSync("java", ["-jar", jar, "--json", epubcheckReport, input], { encoding: "utf8" });
if (epubcheck.error) {
  console.error(epubcheck.error.message);
  process.exit(2);
}
console.log(epubcheck.stdout || epubcheck.stderr || "EPUBCheck completed.");
if (epubcheck.status !== 0) {
  console.error(`EPUBCheck found conformance errors. Report: ${epubcheckReport}`);
  if (!reportOnly) process.exit(epubcheck.status || 1);
}
if (!existsSync(epubcheckReport)) {
  console.error("EPUBCheck did not produce its JSON report.");
  process.exit(2);
}
const ace = spawnSync("npx", [
  "--yes", "--package=@daisy/ace@1.4.6", "ace-puppeteer",
  "--outdir", aceReport, "--exiterror2", "--verbose", input,
], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
if (ace.error) {
  console.error("DAISY Ace could not be started:", ace.error.message);
  process.exit(2);
}
if (ace.stdout) process.stdout.write(ace.stdout.endsWith("\\n") ? ace.stdout : ace.stdout + "\\n");
if (ace.stderr) process.stderr.write(ace.stderr.endsWith("\\n") ? ace.stderr : ace.stderr + "\\n");
if (ace.status !== 0) {
  if (ace.status === 2) {
    console.error(`DAISY Ace completed and found accessibility violations. Inspect: ${aceReport}`);
  } else {
    console.error(`DAISY Ace did not complete successfully (exit code: ${ace.status ?? "unknown"}, signal: ${ace.signal ?? "none"}).`);
    console.error("This is an execution failure, not an accessibility finding. Check the verbose Ace output above.");
  }
  if (!reportOnly) process.exit(1);
}
if (reportOnly) {
  if (!existsSync(aceReport) || !statSync(aceReport).isDirectory() || readdirSync(aceReport).length === 0) {
    console.error("DAISY Ace did not produce an inspectable report directory.");
    process.exit(2);
  }
  console.log(`EPUBCheck exit code: ${epubcheck.status}; DAISY Ace exit code: ${ace.status}. Both reports were generated for human review: ${reportDir}`);
} else {
  console.log(`EPUB conformance and automated accessibility checks completed. Reports: ${reportDir}`);
}
