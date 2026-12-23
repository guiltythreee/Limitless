import { chromium } from "playwright";
import axe from "axe-core";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = (process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4174").replace(/\/+$/, "");
const outputDir = path.resolve(process.env.VISUAL_QUALITY_OUTPUT_DIR || "artifacts/visual-quality");
const strict = process.env.VISUAL_QUALITY_STRICT === "1";
const routes = [
  { id: "home", path: "/" },
  { id: "mathematics", path: "/mathematics/" },
  { id: "competition", path: "/competition/" },
  { id: "studies-gallery", path: "/studies-design-system/" },
  { id: "game-theory", path: "/game-theory/" },
  { id: "codeforces", path: "/codeforces-red/" },
  { id: "metallurgy", path: "/metallurgy/" },
  { id: "lectern", path: "/tools/lectern/" },
];
const viewports = [
  { id: "desktop", width: 1365, height: 900 },
  { id: "mobile", width: 390, height: 844 },
];
const themes = ["light", "dark"];
const results = [];
const browser = await chromium.launch({ headless: true });

function slug(value) {
  return value.replace(/[^a-z0-9-]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
}

function fail(message) {
  throw new Error("[Visual quality acceptance] " + message);
}

async function auditPage(route, viewport, theme) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors = [];
  const failedLocalAssets = [];
  const target = new URL(route.path, baseUrl);
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => {
    const request = response.request();
    const type = request.resourceType();
    if (response.status() >= 400 && new URL(response.url()).origin === target.origin &&
        ["document", "stylesheet", "script", "font"].includes(type)) {
      failedLocalAssets.push({ status: response.status(), type, url: response.url() });
    }
  });

  try {
    await page.addInitScript((savedTheme) => {
      localStorage.setItem("limitless.site.theme", savedTheme);
    }, theme);

    const response = await page.goto(target.toString(), { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response?.ok()) fail(route.path + " returned HTTP " + (response?.status() ?? "no response") + " in " + theme + "/" + viewport.id);

    await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
    await page.evaluate(() => document.fonts?.ready);
    await page.waitForTimeout(350);

    const rendered = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute("data-theme"),
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body?.scrollWidth ?? 0,
      title: document.title,
      readyState: document.readyState,
    }));

    if (rendered.theme !== theme) {
      fail(route.path + " ignored saved " + theme + " theme; rendered data-theme=" + rendered.theme);
    }
    if (rendered.documentWidth > rendered.viewportWidth + 1 || rendered.bodyWidth > rendered.viewportWidth + 1) {
      fail(route.path + " has page-wide horizontal overflow at " + viewport.id + "/" + theme +
        " (viewport=" + rendered.viewportWidth + ", document=" + rendered.documentWidth + ", body=" + rendered.bodyWidth + ")");
    }
    if (pageErrors.length) fail(route.path + " raised browser errors at " + viewport.id + "/" + theme + ": " + pageErrors.join(" | "));
    if (failedLocalAssets.length) fail(route.path + " has missing local CSS/JS/font assets: " + JSON.stringify(failedLocalAssets));

    await page.addScriptTag({ content: axe.source });
    const axeResult = await page.evaluate(async () => {
      const result = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
        },
      });
      return {
        violations: result.violations.map((item) => ({
          id: item.id,
          impact: item.impact,
          help: item.help,
          nodes: item.nodes.slice(0, 8).map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
          totalNodes: item.nodes.length,
        })),
        passes: result.passes.length,
        incomplete: result.incomplete.map((item) => ({ id: item.id, nodes: item.nodes.length })),
      };
    });

    const critical = axeResult.violations.filter((item) => item.impact === "critical");
    const serious = axeResult.violations.filter((item) => item.impact === "serious");
    const screenshot = path.join(outputDir, route.id + "-" + theme + "-" + viewport.id + ".png");
    await page.screenshot({ path: screenshot, fullPage: false, animations: "disabled" });

    results.push({
      route: route.path,
      viewport: viewport.id,
      theme,
      title: rendered.title,
      themeApplied: rendered.theme,
      overflow: false,
      browserErrors: pageErrors,
      missingLocalAssets: failedLocalAssets,
      accessibility: {
        violations: axeResult.violations,
        passes: axeResult.passes,
        incomplete: axeResult.incomplete,
        criticalCount: critical.length,
        seriousCount: serious.length,
      },
      screenshot: path.relative(process.cwd(), screenshot),
      status: critical.length ? "critical-accessibility-failure" : serious.length ? "serious-findings" : "passed",
    });
    console.log("PASS " + route.path + " | " + theme + " | " + viewport.id +
      " | axe violations: " + axeResult.violations.length + " (" + serious.length + " serious)");
  } finally {
    await context.close();
  }
}

try {
  await fs.mkdir(outputDir, { recursive: true });
  for (const route of routes) {
    for (const theme of themes) {
      for (const viewport of viewports) {
        await auditPage(route, viewport, theme);
      }
    }
  }

  const report = {
    generatedAt: new Date().toISOString(),
    baseUrl,
    strict,
    routeCount: routes.length,
    viewportCount: viewports.length,
    themeCount: themes.length,
    caseCount: results.length,
    seriousFindings: results.reduce((sum, item) => sum + item.accessibility.seriousCount, 0),
    criticalFindings: results.reduce((sum, item) => sum + item.accessibility.criticalCount, 0),
    results,
  };
  await fs.writeFile(path.join(outputDir, "report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({
    routeCount: report.routeCount,
    caseCount: report.caseCount,
    seriousFindings: report.seriousFindings,
    criticalFindings: report.criticalFindings,
    report: path.join(outputDir, "report.json"),
  }, null, 2));
  if (report.criticalFindings) fail("critical accessibility violations were recorded; inspect report.json and screenshots");
  if (strict && report.seriousFindings) fail("serious accessibility violations remain in strict mode; inspect report.json and screenshots");
} finally {
  await browser.close();
}
