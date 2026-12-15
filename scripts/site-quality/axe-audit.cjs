#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const AxeBuilderModule = require("@axe-core/playwright");
const AxeBuilder = AxeBuilderModule.default || AxeBuilderModule;

const ORIGIN = process.env.SITE_AUDIT_ORIGIN || "http://127.0.0.1:4173";
const ROUTES = [
  "/",
  "/mathematics/",
  "/mathematics/labs/linear-transformations/",
  "/tools/typing/",
  "/tools/lectern/",
  "/metallurgy/",
  "/quant-trading/",
  "/codeforces-red/"
];

async function main() {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const report = { origin: ORIGIN, generatedAt: new Date().toISOString(), routes: [], summary: {} };
  const viewports = [
    { name: "desktop", width: 1365, height: 900 },
    { name: "mobile", width: 390, height: 844 }
  ];
  try {
    for (const viewport of viewports) {
      for (const route of ROUTES) {
      const page = await browser.newPage({ viewport: { width: viewport.width, height: viewport.height } });
      const response = await page.goto(new URL(route, ORIGIN).toString(), { waitUntil: "networkidle", timeout: 45000 });
      if (!response || response.status() >= 400) {
        throw new Error("Route " + route + " returned " + (response ? response.status() : "no response"));
      }
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      report.routes.push({
        route,
        viewport: viewport.name,
        title: await page.title(),
        violations: results.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          description: violation.description,
          helpUrl: violation.helpUrl,
          nodes: violation.nodes.length,
          examples: violation.nodes.slice(0, 3).map((node) => ({
            target: node.target,
            summary: node.failureSummary
          }))
        }),
        passes: results.passes.length,
        incomplete: results.incomplete.length
      });
      await page.close();
      }
    }
  } finally {
    await browser.close();
  }

  const violations = report.routes.flatMap((route) => route.violations);
  report.summary = {
    routeCount: report.routes.length,
    viewportCount: viewports.length,
    violationCount: violations.length,
    critical: violations.filter((item) => item.impact === "critical").length,
    serious: violations.filter((item) => item.impact === "serious").length,
    moderate: violations.filter((item) => item.impact === "moderate").length,
    minor: violations.filter((item) => item.impact === "minor").length
  };
  const outputDir = path.resolve(process.env.AXE_REPORT_DIR || "artifacts/site-quality");
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "axe-report.json"), JSON.stringify(report, null, 2) + "\n");
  const summary = [
    "## axe-core accessibility audit",
    "",
    "Route/viewport audits: " + report.summary.routeCount + " / " + report.summary.viewportCount +
      " viewports · Violations: " + report.summary.violationCount,
    "Critical: " + report.summary.critical + " · Serious: " + report.summary.serious +
      " · Moderate: " + report.summary.moderate + " · Minor: " + report.summary.minor,
    "",
    ...report.routes.map((item) => "- " + item.viewport + " " + item.route + ": " + item.violations.length + " violations")
  ].join("\n");
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
  }
  if (report.summary.critical > 0) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
