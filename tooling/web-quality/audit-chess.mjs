import { chromium } from "playwright";
import axe from "axe-core";

const target = process.env.LIMITLESS_CHESS_AUDIT_URL || "http://127.0.0.1:4175/chess/";
const viewports = [
  { name: "desktop", width: 1365, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const browser = await chromium.launch({ headless: true });
const reports = [];

try {
  for (const viewport of viewports) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width: viewport.width, height: viewport.height },
        colorScheme,
      });
      const response = await page.goto(target, { waitUntil: "networkidle", timeout: 30000 });
      if (!response?.ok()) {
        throw new Error("Chess route failed: HTTP " + (response?.status() ?? "no response"));
      }
      if (await page.title() !== "Limitless Chess" ||
          await page.getByRole("main").count() !== 1 ||
          await page.getByRole("heading", { level: 1 }).count() !== 1) {
        throw new Error("The Chess page must expose its document title, one main landmark and one primary heading.");
      }
      if (await page.getByRole("region", { name: "Chess puzzle board" }).count() !== 1) {
        throw new Error("The labelled Chess board region is missing or duplicated.");
      }
      const board = page.getByRole("group", { name: "Chess board" });
      const ranks = page.locator(".board-rank-labels");
      const files = page.locator(".board-file-labels");
      if (await ranks.getAttribute("aria-hidden") !== "true" ||
          (await ranks.locator("span").allTextContents()).join("") !== "87654321" ||
          await files.getAttribute("aria-hidden") !== "true" ||
          (await files.locator("span").allTextContents()).join("") !== "abcdefgh") {
        throw new Error("Visual rank/file coordinates must be present outside the interactive square controls.");
      }
      const squares = board.getByRole("button", { name: /^[a-h][1-8](,|$)/ });
      const names = await squares.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("aria-label"))
      );
      if (names.length !== 64 || new Set(names).size !== 64) {
        throw new Error("Expected 64 uniquely labelled board squares; found " + names.length + ".");
      }
      const feedback = page.getByRole("status");
      if (await feedback.count() !== 1 ||
          await feedback.getAttribute("aria-live") !== "polite" ||
          await feedback.getAttribute("aria-atomic") !== "true") {
        throw new Error("The move-feedback live-region contract is missing.");
      }
      const hint = page.locator('button[aria-controls="chess-hint-panel"]');
      const solution = page.locator('button[aria-controls="chess-solution-panel"]');
      for (const [name, control, panelId] of [
        ["hint", hint, "chess-hint-panel"],
        ["solution", solution, "chess-solution-panel"],
      ]) {
        if (await control.count() !== 1 || await control.getAttribute("aria-expanded") !== "false" ||
            await control.getAttribute("aria-controls") !== panelId) {
          throw new Error("The " + name + " disclosure relationship is incomplete.");
        }
        if (await page.locator("#" + panelId).isVisible()) {
          throw new Error("The " + name + " panel should start hidden.");
        }
      }

      await page.addScriptTag({ content: axe.source });
      const audit = await page.evaluate(async () => window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
        },
      }));
      const serious = audit.violations.filter((item) => ["critical", "serious"].includes(item.impact));
      reports.push({
        viewport: viewport.name,
        colorScheme,
        violations: audit.violations.map((item) => ({
          id: item.id,
          impact: item.impact,
          affectedNodes: item.nodes.length,
        })),
        passCount: audit.passes.length,
        incompleteCount: audit.incomplete.length,
      });
      if (serious.length) {
        const details = serious.map((item) => ({
          id: item.id,
          impact: item.impact,
          description: item.description,
          help: item.help,
          nodes: item.nodes.map((node) => ({
            target: node.target,
            html: node.html,
            failureSummary: node.failureSummary,
          })),
        }));
        console.error("Axe serious/critical violation details:\\n" + JSON.stringify(details, null, 2));
        throw new Error(
          "Serious/critical axe-core violations (" + viewport.name + ", " + colorScheme + "): " +
          serious.map((item) => item.id).join(", ")
        );
      }
      await page.close();
    }
  }
  const result = { route: target, policy: "report all axe-core findings; fail on serious/critical violations", reports };
  console.log(JSON.stringify(result, null, 2));
  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) {
    const fs = await import("node:fs/promises");
    await fs.appendFile(summary, "### Chess accessibility audit\n\n```json\n"
      + JSON.stringify(result, null, 2) + "\n```\n");
  }
} finally {
  await browser.close();
}
