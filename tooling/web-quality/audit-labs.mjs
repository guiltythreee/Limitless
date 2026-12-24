import { chromium } from "playwright";
import axe from "axe-core";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const targets = ["/tooling/labs/pyodide/index.html", "/tooling/labs/jsxgraph/index.html"];
const browser = await chromium.launch({ headless: true });
const reports = [];
try {
  for (const path of targets) {
    for (const viewport of [{ width: 1365, height: 900 }, { width: 390, height: 844 }]) {
      for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport, colorScheme });
      await page.addInitScript((theme) => {
        window.localStorage.setItem("limitless.site.theme", theme);
      }, colorScheme);
      let pyodideRuntimeRequests = 0;
      page.on("request", (request) => {
        if (request.url().includes("/pyodide/v314.0.8/full/pyodide.mjs")) pyodideRuntimeRequests += 1;
      });
      const response = await page.goto(new URL(path, base).toString(), { waitUntil: "networkidle", timeout: 120000 });
      if (!response?.ok()) throw new Error(`Route failed: ${path} (HTTP ${response?.status() ?? "no response"})`);
      const renderedScheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
      if (renderedScheme !== colorScheme) throw new Error(`Expected ${colorScheme} scheme; received ${renderedScheme} on ${path}.`);
      const canvasColor = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim());
      const expectedCanvas = colorScheme === "dark" ? "#101828" : "#f5f7fb";
      if (canvasColor.toLowerCase() !== expectedCanvas) throw new Error(`Expected ${colorScheme} canvas ${expectedCanvas}; received ${canvasColor} on ${path}.`);
      await page.addScriptTag({ content: axe.source });
      const navDisplay = await page.locator(".site-global-nav nav").evaluate((node) => getComputedStyle(node).display);
      if (navDisplay !== "flex") throw new Error(`Global navigation is not laid out as a responsive flex row on ${path}.`);
      if (path.includes("jsxgraph")) {
        await page.waitForFunction(() => typeof window.JXG !== "undefined", null, { timeout: 30000 });
        await page.waitForFunction(() => {
          const board = document.querySelector("#board");
          return Boolean(board?.classList.contains("jxgbox") &&
            board.querySelector("svg") &&
            board.querySelectorAll("svg path").length >= 2);
        }, null, { timeout: 30000 });
        const renderedPaths = await page.locator("#board svg path").count();
        if (renderedPaths < 3) throw new Error(`The JSXGraph board did not render the curve, secant and tangent paths (found ${renderedPaths}).`);
        const point = page.locator("#point");
        const initialPoint = await point.inputValue();
        await point.focus();
        await page.keyboard.press("ArrowRight");
        const keyboardPoint = await point.inputValue();
        if (keyboardPoint === initialPoint) throw new Error("The JSXGraph point control did not respond to keyboard ArrowRight.");
        const keyboardReadout = await page.locator("#readout").textContent();
        if (!keyboardReadout?.includes(keyboardPoint)) throw new Error("The JSXGraph derivative readout did not update after keyboard input.");
        const delta = page.locator("#delta");
        const initialDelta = await delta.inputValue();
        await delta.focus();
        await page.keyboard.press("ArrowRight");
        const keyboardDelta = await delta.inputValue();
        if (keyboardDelta === initialDelta) throw new Error("The JSXGraph secant-distance control did not respond to keyboard ArrowRight.");
        const keyboardDeltaReadout = await page.locator("#readout").textContent();
        if (!keyboardDeltaReadout?.includes(`Δx = ${Number(keyboardDelta).toFixed(1)}`)) {
          throw new Error("The JSXGraph secant-distance readout did not update after keyboard input.");
        }
        await point.evaluate((element) => {
          element.value = "-2";
          element.dispatchEvent(new Event("input", { bubbles: true }));
        });
        await delta.evaluate((element) => {
          element.value = "0.1";
          element.dispatchEvent(new Event("input", { bubbles: true }));
        });
        const nearTangent = await page.locator("#readout").textContent();
        if (!nearTangent?.includes("secant slope = -1.95") || !nearTangent?.includes("f′(a) = -2.00")) {
          throw new Error("The JSXGraph secant slope did not approach the derivative as Δx approached zero.");
        }
        await delta.evaluate((element) => {
          element.value = "2";
          element.dispatchEvent(new Event("input", { bubbles: true }));
        });
        const widerSecant = await page.locator("#readout").textContent();
        if (!widerSecant?.includes("secant slope = -1.00")) {
          throw new Error("The JSXGraph secant slope did not respond to a wider Δx.");
        }
      } else {
        const initialStatus = await page.locator("#status").textContent();
        if (!initialStatus?.includes("loads when you run the simulation")) {
          throw new Error("The page should explain that Python loads only after the user starts the experiment.");
        }
        if (!(await page.locator("#run").isEnabled())) {
          throw new Error("The experiment button should be usable before the optional runtime is downloaded.");
        }
        if (pyodideRuntimeRequests !== 0) {
          throw new Error("Pyodide was requested before the user started the experiment.");
        }
        const trials = page.locator("#trials");
        const initialTrials = await trials.inputValue();
        const initialTrialsLabel = (await page.locator("#trials-value").textContent())?.trim() ?? "";
        await trials.focus();
        await page.keyboard.press("ArrowRight");
        const keyboardTrials = await trials.inputValue();
        if (keyboardTrials === initialTrials) throw new Error("The trial-count control did not respond to keyboard ArrowRight.");
        const keyboardTrialsLabel = (await page.locator("#trials-value").textContent())?.trim() ?? "";
        if (keyboardTrialsLabel === initialTrialsLabel || keyboardTrialsLabel.replace(/,/g, "") !== keyboardTrials) {
          throw new Error("The visible trial-count label did not update to the keyboard-selected value.");
        }
        // Execute WebAssembly on light-mode visits; dark-mode visits still verify
        // keyboard updates, lazy loading, theme tokens and accessibility.
        if (colorScheme === "light") {
          await page.locator("#run").click();
          await page.waitForFunction(() => {
            const text = document.querySelector("#status")?.textContent ?? "";
            return text.includes("complete") || text.includes("could not") || text.includes("failed");
          }, null, { timeout: 120000 });
          const runStatus = await page.locator("#status").textContent();
          const runResult = await page.locator("#result").textContent();
          if (!runStatus?.includes("complete") || !runResult?.includes("Estimated probability")) {
            throw new Error("Pyodide simulation failed: " + runStatus + " " + runResult);
          }
          if (pyodideRuntimeRequests === 0) {
            throw new Error("Starting the experiment did not request the pinned Pyodide module.");
          }
        } else if (pyodideRuntimeRequests !== 0) {
          throw new Error("The dark-mode route downloaded Pyodide before the learner started the experiment.");
        }
      }
      const audit = await page.evaluate(async () => window.axe.run(document, {
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
      }));
      const serious = audit.violations.filter((item) => ["critical", "serious"].includes(item.impact));
      reports.push({
        path, viewport, colorScheme, violationCount: audit.violations.length,
        violations: audit.violations.map((item) => ({ id: item.id, impact: item.impact, nodes: item.nodes.length })),
      });
      if (serious.length) throw new Error(`Serious accessibility violations on ${path}: ${serious.map((item) => item.id).join(", ")}`);
      await page.close();
      }
    }

    // The site preference must win over the operating-system preference.
    // These opposite-scheme visits catch regressions hidden by a matching OS setting.
    for (const savedTheme of ["light", "dark"]) {
      const systemTheme = savedTheme === "light" ? "dark" : "light";
      const page = await browser.newPage({
        viewport: { width: 1365, height: 900 },
        colorScheme: systemTheme,
      });
      await page.addInitScript((theme) => {
        window.localStorage.setItem("limitless.site.theme", theme);
      }, savedTheme);
      const response = await page.goto(new URL(path, base).toString(), {
        waitUntil: "networkidle",
        timeout: 120000,
      });
      if (!response?.ok()) throw new Error(`Theme override route failed: ${path} (HTTP ${response?.status() ?? "no response"}).`);
      const renderedScheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
      if (renderedScheme !== savedTheme) {
        throw new Error(`Saved ${savedTheme} preference did not override system ${systemTheme} on ${path}; got ${renderedScheme}.`);
      }
      const canvasColor = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--canvas").trim().toLowerCase());
      const expectedCanvas = savedTheme === "dark" ? "#101828" : "#f5f7fb";
      if (canvasColor !== expectedCanvas) {
        throw new Error(`Saved ${savedTheme} preference expected canvas ${expectedCanvas}; got ${canvasColor} on ${path}.`);
      }
      await page.close();
    }
  }
  console.log(JSON.stringify({ reports, themePreferenceOverrides: "passed" }, null, 2));
} finally {
  await browser.close();
}
