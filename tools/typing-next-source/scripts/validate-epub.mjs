#!/usr/bin/env node
import { mkdirSync, existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

function usage() {
  console.log("Usage: node validate-epub.mjs FILE.epub --epubcheck-jar PATH [--reports DIR]");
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
  process.exit(epubcheck.status || 1);
}
const aceEnv = { ...process.env };
if (process.env.ACE_DISABLE_SANDBOX === "true") {
  // DAISY's Linux container workflow uses ELECTRON_ARGS for CI-only sandbox switches.
  // Normal local EPUB validation keeps Chromium's sandbox enabled.
  aceEnv.ELECTRON_ARGS = "--disable-gpu --no-sandbox";
}
const ace = spawnSync("npx", [
  "--yes", "@daisy/ace@1.4.6", "--outdir", aceReport, "--exiterror2", input,
], { encoding: "utf8", env: aceEnv });
if (ace.error) {
  console.error(ace.error.message);
  process.exit(2);
}
console.log(ace.stdout || ace.stderr || "DAISY Ace completed.");
if (ace.status !== 0) {
  console.error(`DAISY Ace reports accessibility validation errors. Inspect: ${aceReport}`);
  process.exit(1);
}
console.log(`EPUB conformance and automated accessibility checks completed. Reports: ${reportDir}`);
