import { chromium } from "playwright";
import axe from "axe-core";
import { runNetworkRecoveryChecks } from "./test-network-recovery.mjs";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = (process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4174").replace(/\/+$/, "");
const outputDir = path.resolve(process.env.VISUAL_QUALITY_OUTPUT_DIR || "artifacts/visual-quality");
const strict = process.env.VISUAL_QUALITY_STRICT === "1";
const routes = [
  { id: "home", path: "/" , backgroundArt: true},
  { id: "downloads", path: "/downloads/" , backgroundArt: true},
  { id: "mathematics", path: "/mathematics/", backgroundArt: true },
  { id: "calculus", path: "/calculus/" },
  { id: "combinatorics", path: "/combinatorics/" },
  { id: "guesstimation", path: "/guesstimation/" },
  { id: "humanities", path: "/humanities/" , backgroundArt: true},
  { id: "computer-science", path: "/computer-science/" },
  { id: "probability", path: "/probability/" },
  { id: "statistics", path: "/statistics/" },
  { id: "linear-algebra", path: "/linear-algebra/" },
  { id: "logical-reasoning", path: "/logical-reasoning/" },
  { id: "probability-practice", path: "/probability/?mode=practice&lesson=sample-space", preparePracticeReview: true },
  { id: "linear-algebra-practice", path: "/linear-algebra/?mode=practice&lesson=vectors-linear-combinations", preparePracticeReview: true },
  { id: "logical-reasoning-practice", path: "/logical-reasoning/?mode=practice&lesson=statements-connectives", preparePracticeReview: true },
  { id: "quant-trading", path: "/quant-trading/" },
  { id: "competition", path: "/competition/" , backgroundArt: true},
  { id: "studies-gallery", path: "/studies-design-system/", themeAttribute: "data-study-theme", persistTheme: false, themeControl: "#theme-toggle" },
  { id: "game-theory", path: "/game-theory/" , backgroundArt: true},
  { id: "codeforces", path: "/codeforces-red/" , backgroundArt: true},
  { id: "codeforces-workspace", path: "/codeforces-red/workspace.html" , backgroundArt: true},
  { id: "metallurgy", path: "/metallurgy/" },
  // Lectern is intentionally excluded from shared visual audits while it is maintained independently.
];
const viewports = [
  { id: "desktop", width: 1365, height: 900 },
  // Half-width desktop exercises the reflow expected at 200% browser zoom.
  // It is a viewport reflow proxy, not a claim that browser zoom itself was changed.
  { id: "desktop-200-percent-reflow", width: 683, height: 900 },
  { id: "mobile", width: 390, height: 844 },
];
const themes = ["light", "dark"];
const results = [];
const browser = await chromium.launch({ headless: true });

async function auditPage(route, viewport, theme) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    colorScheme: theme,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const pageErrors = [];
  const pageErrorDetails = [];
  const failedLocalAssets = [];
  const consoleErrors = [];
  const failures = [];
  const target = new URL(route.path, baseUrl);
  const screenshot = path.join(outputDir, route.id + "-" + theme + "-" + viewport.id + ".png");
  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
    pageErrorDetails.push({ message: error.message, stack: error.stack ?? null, url: page.url() });
  });
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("requestfailed", (request) => {
    const requestUrl = new URL(request.url());
    if (requestUrl.origin === target.origin &&
        ["document", "stylesheet", "script", "font", "image"].includes(request.resourceType())) {
      failedLocalAssets.push({ status: null, type: request.resourceType(), url: request.url(), error: request.failure()?.errorText ?? "request failed" });
    }
  });
  page.on("response", (response) => {
    const request = response.request();
    const type = request.resourceType();
    if (response.status() >= 400 && new URL(response.url()).origin === target.origin &&
        ["document", "stylesheet", "script", "font", "image"].includes(type)) {
      failedLocalAssets.push({ status: response.status(), type, url: response.url() });
    }
  });

  let rendered = null;
  let accessibility = { violations: [], passes: 0, incomplete: [], criticalCount: 0, seriousCount: 0 };
  let screenshotCaptured = false;
  try {
    await page.addInitScript(({ savedTheme, storageKey }) => {
      if (storageKey) localStorage.setItem(storageKey, savedTheme);
    }, {
      savedTheme: theme,
      storageKey: route.persistTheme === false ? null : (route.storageKey || "limitless.site.theme")
    });

    try {
      const response = await page.goto(target.toString(), { waitUntil: "domcontentloaded", timeout: 60000 });
      if (!response?.ok()) failures.push("HTTP " + (response?.status() ?? "no response"));
    } catch (error) {
      failures.push("Navigation failed: " + error.message);
    }

    if (page.url() !== "about:blank") {
      if (route.themeAttribute === "data-study-theme" && theme === "light") {
        await page.locator(route.themeControl || "#theme-toggle").click();
      }
      await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
      await page.evaluate(() => document.fonts?.ready).catch(() => {});
      await page.waitForTimeout(250);
      if (route.preparePracticeReview) {
        try {
          const firstQuestion = page.locator("button.rowq").first();
          await firstQuestion.waitFor({ state: "visible", timeout: 15000 });
          await firstQuestion.click();
          const firstOption = page.locator(".learning-player-option").first();
          await firstOption.waitFor({ state: "visible", timeout: 10000 });
          await firstOption.click();
          const checkAnswer = page.getByRole("button", { name: "Check Answer" });
          await checkAnswer.waitFor({ state: "visible", timeout: 10000 });
          await checkAnswer.click();
          await page.getByRole("button", { name: "Retry question" }).waitFor({ state: "visible", timeout: 10000 });
          await page.locator(".learning-player-attempts__item").first().waitFor({ state: "visible", timeout: 10000 });
        } catch (error) {
          failures.push("Practice review preparation failed: " + error.message);
        }
      }

      rendered = await page.evaluate(({ themeAttribute, storageKey }) => ({
        theme: document.documentElement.getAttribute(themeAttribute),
        storedTheme: storageKey ? (() => { try { return localStorage.getItem(storageKey); } catch { return null; } })() : null,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body?.scrollWidth ?? 0,
        title: document.title,
        backgroundArt: (() => {
          const element = document.querySelector(".background-art");
          if (!element) return null;
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return {
            opacity: Number(style.opacity),
            image: style.backgroundImage,
            size: style.backgroundSize,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          };
        })(),
        overflowNodes: [...document.querySelectorAll("body *")].map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            selector: element.id ? "#" + element.id : element.tagName.toLowerCase() + (element.getAttribute("class") ? "." + element.getAttribute("class").trim().split(/\\s+/).slice(0, 3).join(".") : ""),
            left: Math.round(rect.left), right: Math.round(rect.right), width: Math.round(rect.width),
            scrollWidth: element.scrollWidth, clientWidth: element.clientWidth, overflowX: style.overflowX,
          };
        }).filter((element) => element.right > window.innerWidth + 1 || element.left < -1)
          .sort((a, b) => b.right - a.right).slice(0, 20),
        horizontalOverflowCandidates: [...document.querySelectorAll("body *")].map((element) => { const style = getComputedStyle(element); return { selector: element.id ? "#" + element.id : element.tagName.toLowerCase() + "." + String(element.className || "").toString().trim().split(/\s+/).slice(0, 2).join("."), scrollWidth: element.scrollWidth, clientWidth: element.clientWidth, overflowX: style.overflowX, minWidth: style.minWidth, position: style.position }; }).filter((element) => element.scrollWidth > element.clientWidth + 1 && !["auto", "scroll", "hidden", "clip"].includes(element.overflowX)).sort((a, b) => b.scrollWidth - a.scrollWidth).slice(0, 12),
        readyState: document.readyState,
      }), {
        themeAttribute: route.themeAttribute || "data-theme",
        storageKey: route.persistTheme === false ? null : (route.storageKey || "limitless.site.theme"),
      }).catch((error) => {
        failures.push("Could not inspect rendered page: " + error.message);
        return null;
      });

      if (rendered) {
        if (rendered.theme !== theme) failures.push("Saved " + theme + " theme was not applied (data-theme=" + rendered.theme + ")");
        if (route.backgroundArt) {
          const artwork = rendered.backgroundArt;
          const expectedAssets = theme === "light" ? ["/themes/light/landscape.webp", "/themes/light/portrait.webp", "/themes/shared/limitless-light-desktop.webp", "/themes/shared/limitless-light-mobile.webp"] : ["/cathedral-hd.webp", "/themes/dark/portrait.webp", "/themes/shared/limitless-dark-desktop.webp", "/themes/shared/limitless-dark-mobile.webp"];
          if (!artwork) failures.push("Shared background artwork layer is missing");
          else {
            if (!expectedAssets.some((asset) => artwork.image.includes(asset))) failures.push("Expected " + theme + " background artwork, got " + artwork.image);
            if (artwork.opacity < 0.3) failures.push("Background artwork is too faint to be visible (opacity=" + artwork.opacity + ")");
            if (artwork.width < rendered.viewportWidth - 1 || artwork.height < rendered.viewportHeight - 1) failures.push("Background artwork does not cover the viewport");
            if (artwork.size !== "cover") failures.push("Background artwork must cover its page canvas (background-size=" + artwork.size + ")");
          }
        }
        if (route.persistTheme !== false && rendered.storedTheme !== theme) failures.push("Theme preference was not persisted (stored=" + rendered.storedTheme + ")");
        if (rendered.documentWidth > rendered.viewportWidth + 1 || rendered.bodyWidth > rendered.viewportWidth + 1) {
          failures.push("Page-wide horizontal overflow (viewport=" + rendered.viewportWidth +
            ", document=" + rendered.documentWidth + ", body=" + rendered.bodyWidth + ")");
        }
      }

      if (pageErrors.length) failures.push("Uncaught browser errors: " + pageErrors.join(" | "));
      if (failedLocalAssets.length) failures.push("Failed local CSS/JS/font/image requests: " + JSON.stringify(failedLocalAssets));

      try {
        await page.screenshot({ path: screenshot, fullPage: false, animations: "disabled" });
        screenshotCaptured = true;
      } catch (error) {
        failures.push("Screenshot capture failed: " + error.message);
      }

      try {
        await page.addScriptTag({ content: axe.source });
        const axeResult = await page.evaluate(async () => {
          const result = await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
        });
          return {
            violations: result.violations.map((item) => ({
              id: item.id,
              impact: item.impact,
              help: item.help,
              description: item.description,
              helpUrl: item.helpUrl,
              nodes: item.nodes.slice(0, 8).map((node) => ({
                target: node.target,
                summary: node.failureSummary,
                html: node.html?.slice(0, 1_000) || "",
                checks: {
                  any: node.any.slice(0, 4).map((check) => ({ id: check.id, message: check.message, data: check.data })),
                  all: node.all.slice(0, 4).map((check) => ({ id: check.id, message: check.message, data: check.data })),
                  none: node.none.slice(0, 4).map((check) => ({ id: check.id, message: check.message, data: check.data })),
                },
              })),
              totalNodes: item.nodes.length,
            })),
            passes: result.passes.length,
            incomplete: result.incomplete.map((item) => ({ id: item.id, nodes: item.nodes.length })),
          };
        });
        const critical = axeResult.violations.filter((item) => item.impact === "critical");
        const serious = axeResult.violations.filter((item) => item.impact === "serious");
        accessibility = {
          ...axeResult,
          criticalCount: critical.reduce((sum, item) => sum + item.totalNodes, 0),
          seriousCount: serious.reduce((sum, item) => sum + item.totalNodes, 0),
        };
      } catch (error) {
        failures.push("axe audit failed: " + error.message);
      }
    } else {
      failures.push("No document was available to inspect");
    }

    const critical = accessibility.criticalCount > 0;
    const serious = accessibility.seriousCount > 0;
    const status = critical ? "critical-accessibility-failure"
      : failures.length ? "functional-or-layout-failure"
      : serious ? "serious-findings" : "passed";
    if (critical || serious) {
      console.error("ACCESSIBILITY_DETAILS " + JSON.stringify({
        route: route.path,
        theme,
        viewport: viewport.id,
        violations: accessibility.violations
          .filter((item) => item.impact === "critical" || item.impact === "serious")
          .map((item) => ({
            id: item.id,
            impact: item.impact,
            help: item.help,
            nodes: item.nodes,
            totalNodes: item.totalNodes,
          })),
      }));
    }
    results.push({
      route: route.path,
      viewport: viewport.id,
      viewportSize: { width: viewport.width, height: viewport.height },
      theme,
      title: rendered?.title ?? "",
      themeApplied: rendered?.theme ?? null,
      themePersisted: rendered?.storedTheme === theme,
      backgroundArt: rendered?.backgroundArt ?? null,
      overflow: failures.some((item) => item.includes("horizontal overflow")),
      overflowNodes: rendered?.overflowNodes ?? [],
      horizontalOverflowCandidates: rendered?.horizontalOverflowCandidates ?? [],
      browserErrors: pageErrors,
      browserErrorDetails: pageErrorDetails,
      consoleErrors,
      missingLocalAssets: failedLocalAssets,
      failures,
      accessibility,
      screenshot: screenshotCaptured ? path.relative(process.cwd(), screenshot) : null,
      status,
    });
    console.log(status.toUpperCase() + " " + route.path + " | " + theme + " | " + viewport.id +
      " | axe serious nodes: " + accessibility.seriousCount + " | failures: " + failures.length);
  } finally {
    await context.close();
  }
}

const interactionResults = [];

async function auditKeyboardThemeToggle() {
  const check = { id: "home-profile-menu-appearance-keyboard-and-persistence", failures: [], screenshots: [], status: "passed" };
  const context = await browser.newContext({
    viewport: { width: 1365, height: 900 },
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  let dashboardScriptAttempts = 0;
  let signalFirstDashboardFailure;
  const firstDashboardFailure = new Promise((resolve) => { signalFirstDashboardFailure = resolve; });
  try {
    // Exercise a transient same-origin application-script failure, then prove
    // that a normal reload restores the real profile-menu interaction.
    await page.route("**/home-dashboard.js", async (route) => {
      dashboardScriptAttempts += 1;
      if (dashboardScriptAttempts === 1) {
        signalFirstDashboardFailure(route.request().url());
        await route.abort("failed");
        return;
      }
      await route.continue();
    });
    await page.addInitScript(() => {
      if (!localStorage.getItem("limitless.site.theme")) localStorage.setItem("limitless.site.theme", "dark");
      // The staged audit has no production Supabase credentials. Supply only
      // the minimal signed-out auth surface so the real profile-menu UI mounts;
      // no sign-in, sign-out, or remote data operation is permitted in this test.
      if (!window.limitlessSupabase) {
        const listeners = [];
        window.limitlessSupabase = {
          auth: {
            onAuthStateChange(callback) {
              listeners.push(callback);
              return { data: { subscription: { unsubscribe() {} } } };
            },
            async getSession() {
              return { data: { session: null }, error: null };
            },
            async signInWithPassword() {
              throw new Error("Authentication is disabled in the visual-quality test");
            },
            async signUp() {
              throw new Error("Authentication is disabled in the visual-quality test");
            },
            async signOut() {
              throw new Error("Authentication is disabled in the visual-quality test");
            },
          },
        };
      }
    });
    const response = await page.goto(new URL("/", baseUrl).toString(), { waitUntil: "domcontentloaded", timeout: 60000 });
    if (!response?.ok()) throw new Error("Home route did not load (HTTP " + (response?.status() ?? "no response") + ")");
    const failedDashboardScriptUrl = await firstDashboardFailure;
    if (!failedDashboardScriptUrl.endsWith("/home-dashboard.js")) {
      throw new Error("The injected transient failure did not target the homepage dashboard script: " + failedDashboardScriptUrl);
    }
    if (dashboardScriptAttempts !== 1) {
      throw new Error("Expected exactly one failed dashboard-script request before recovery; saw " + dashboardScriptAttempts);
    }
    const recoveredDashboardResponsePromise = page.waitForResponse(
      (candidate) => new URL(candidate.url()).pathname.endsWith("/home-dashboard.js"),
      { timeout: 15000 },
    );
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    const recoveredDashboardResponse = await recoveredDashboardResponsePromise;
    if (!recoveredDashboardResponse.ok()) {
      throw new Error("Homepage dashboard script did not recover on reload (HTTP " + recoveredDashboardResponse.status() + ")");
    }
    await page.waitForFunction(() => Boolean(document.querySelector(".ll-profile-trigger")), null, { timeout: 15000 });
    if (dashboardScriptAttempts !== 2) {
      throw new Error("Expected one failed request and one successful retry after reload; saw " + dashboardScriptAttempts + " requests");
    }
    await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
    await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    check.scriptRecovery = {
      failedFirstRequest: true,
      recoveredOnReload: true,
      attempts: dashboardScriptAttempts,
      script: new URL(failedDashboardScriptUrl).pathname,
    };

    const trigger = page.getByRole("button", { name: "Open profile menu" });
    if (await trigger.count() !== 1) throw new Error("Expected exactly one accessible homepage profile-menu trigger");
    if (!(await trigger.isVisible()) || !(await trigger.isEnabled())) throw new Error("Homepage profile-menu trigger is not visible and enabled");
    await trigger.focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.querySelector(".ll-profile-menu")?.hasAttribute("open"));
    let appearance = page.getByRole("menuitem", { name: /Appearance/ });
    if (!(await appearance.isVisible()) || !(await appearance.isEnabled())) throw new Error("Profile menu Appearance action is not available");
    await appearance.focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
    let state = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      stored: localStorage.getItem("limitless.site.theme"),
      appearance: document.querySelector(".ll-profile-menu [role=menuitem]")?.textContent?.trim() ?? "",
      expanded: document.querySelector(".ll-profile-trigger")?.getAttribute("aria-expanded"),
    }));
    if (state.stored !== "light" || !state.appearance.includes("Light") || state.expanded !== "false") {
      throw new Error("Enter did not apply and persist light mode through the profile Appearance menu: " + JSON.stringify(state));
    }
    const lightShot = path.join(outputDir, "home-light-profile-menu-keyboard.png");
    await page.screenshot({ path: lightShot, fullPage: false, animations: "disabled" });
    check.screenshots.push(path.relative(process.cwd(), lightShot));

    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
    const reloadedLight = await page.evaluate(() => localStorage.getItem("limitless.site.theme"));
    if (reloadedLight !== "light") throw new Error("Light preference did not survive a page reload");

    const reloadedTrigger = page.getByRole("button", { name: "Open profile menu" });
    await reloadedTrigger.focus();
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.querySelector(".ll-profile-menu")?.hasAttribute("open"));
    appearance = page.getByRole("menuitem", { name: /Appearance/ });
    await appearance.focus();
    await page.keyboard.press("Space");
    await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    state = await page.evaluate(() => ({
      theme: document.documentElement.dataset.theme,
      stored: localStorage.getItem("limitless.site.theme"),
      appearance: document.querySelector(".ll-profile-menu [role=menuitem]")?.textContent?.trim() ?? "",
    }));
    if (state.stored !== "dark" || !state.appearance.includes("Dark")) {
      throw new Error("Space did not apply and persist dark mode through the profile Appearance menu: " + JSON.stringify(state));
    }
    const darkShot = path.join(outputDir, "home-dark-profile-menu-keyboard.png");
    await page.screenshot({ path: darkShot, fullPage: false, animations: "disabled" });
    check.screenshots.push(path.relative(process.cwd(), darkShot));

    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    check.persistence = { lightSurvivedReload: true, darkSurvivedReload: true };
  } catch (error) {
    check.status = "failed";
    check.failures.push(error.message);
  } finally {
    await context.close();
  }
  interactionResults.push(check);
  console.log(check.status.toUpperCase() + " " + check.id + " | failures: " + check.failures.length);
}


async function auditStylesheetRecovery() {
  const check = { id: "home-stylesheet-failure-and-reload-recovery", failures: [], status: "passed" };
  const context = await browser.newContext({
    viewport: { width: 1365, height: 900 },
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  let failedStylesheetUrl = null;
  let stylesheetAttempts = 0;
  let signalFailure;
  const firstFailure = new Promise((resolve) => { signalFailure = resolve; });
  try {
    await page.route("**/*.css", async (route) => {
      const requestUrl = new URL(route.request().url());
      if (requestUrl.origin !== new URL(baseUrl).origin) {
        await route.continue();
        return;
      }
      if (!failedStylesheetUrl) {
        failedStylesheetUrl = requestUrl.href;
        stylesheetAttempts += 1;
        signalFailure(failedStylesheetUrl);
        await route.abort("failed");
        return;
      }
      if (requestUrl.href === failedStylesheetUrl) stylesheetAttempts += 1;
      await route.continue();
    });

    const response = await page.goto(new URL("/", baseUrl).toString(), {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
    if (!response?.ok()) throw new Error("Home route did not load (HTTP " + (response?.status() ?? "no response") + ")");
    const failedUrl = await firstFailure;
    if (!failedUrl) throw new Error("No same-origin stylesheet request was intercepted.");
    if (stylesheetAttempts !== 1) {
      throw new Error("Expected one failed stylesheet request before recovery; saw " + stylesheetAttempts);
    }

    const recoveredResponsePromise = page.waitForResponse(
      (candidate) => candidate.url() === failedUrl,
      { timeout: 15000 },
    );
    await page.reload({ waitUntil: "domcontentloaded", timeout: 60000 });
    const recoveredResponse = await recoveredResponsePromise;
    if (!recoveredResponse.ok()) {
      throw new Error("Stylesheet did not recover on reload (HTTP " + recoveredResponse.status() + ")");
    }
    await page.waitForFunction((href) => {
      const link = [...document.querySelectorAll('link[rel="stylesheet"]')].find((item) => item.href === href);
      return Boolean(link?.sheet);
    }, failedUrl, { timeout: 15000 });
    if (stylesheetAttempts !== 2) {
      throw new Error("Expected one failed stylesheet request and one successful retry; saw " + stylesheetAttempts);
    }
    check.recovery = {
      failedFirstRequest: true,
      recoveredOnReload: true,
      attempts: stylesheetAttempts,
      stylesheet: new URL(failedUrl).pathname,
    };
  } catch (error) {
    check.status = "failed";
    check.failures.push(error instanceof Error ? error.message : String(error));
  } finally {
    await context.close();
  }
  interactionResults.push(check);
  console.log(check.status.toUpperCase() + " " + check.id + " | failures: " + check.failures.length);
}

try {
  await fs.mkdir(outputDir, { recursive: true });
  for (const route of routes) {
    for (const theme of themes) {
      for (const viewport of viewports) {
        try {
          await auditPage(route, viewport, theme);
        } catch (error) {
          results.push({
            route: route.path, viewport: viewport.id, theme,
            viewportSize: { width: viewport.width, height: viewport.height },
            failures: ["Unexpected audit exception: " + error.message],
            accessibility: { violations: [], passes: 0, incomplete: [], criticalCount: 0, seriousCount: 0 },
            screenshot: null, status: "audit-error",
          });
          console.error("ERROR " + route.path + " | " + theme + " | " + viewport.id + ": " + error.message);
        }
      }
    }
  }

  const networkRecoveryChecks = await runNetworkRecoveryChecks({ browser, baseUrl });

  await auditKeyboardThemeToggle();
  await auditStylesheetRecovery();

  const report = {
    generatedAt: new Date().toISOString(),
    baseUrl,
    strict,
    routeCount: routes.length,
    viewportCount: viewports.length,
    themeCount: themes.length,
    caseCount: results.length,
    interactionChecks: interactionResults,
    networkRecoveryChecks,
    failedCases: results.filter((item) => item.status !== "passed" && item.status !== "serious-findings").length + interactionResults.filter((item) => item.status !== "passed").length + networkRecoveryChecks.filter((item) => item.status !== "passed").length,
    seriousFindings: results.reduce((sum, item) => sum + (item.accessibility?.seriousCount ?? 0), 0),
    criticalFindings: results.reduce((sum, item) => sum + (item.accessibility?.criticalCount ?? 0), 0),
    results,
  };
  await fs.writeFile(path.join(outputDir, "report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({
    routeCount: report.routeCount,
    caseCount: report.caseCount,
    interactionChecks: interactionResults.length,
    failedCases: report.failedCases,
    seriousFindings: report.seriousFindings,
    criticalFindings: report.criticalFindings,
    report: path.join(outputDir, "report.json"),
  }, null, 2));

  if (report.failedCases) process.exitCode = 1;
  if (report.criticalFindings) process.exitCode = 1;
  if (strict && report.seriousFindings) process.exitCode = 1;
} finally {
  await browser.close();
}
