import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = (process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4174").replace(/\/+$/, "");
const outputDir = path.resolve(process.env.DASHBOARD_ACCEPTANCE_OUTPUT_DIR || "artifacts/dashboard-acceptance");
await fs.mkdir(outputDir, { recursive: true });

const subjects = [
  { id: "probability", path: "/probability/", storageKey: "hc3-progress-v3" },
  { id: "linear-algebra", path: "/linear-algebra/", storageKey: "la-progress-v1" },
  { id: "logical-reasoning", path: "/logical-reasoning/", storageKey: "lr-progress-v1" },
];
const allKeys = subjects.map((subject) => subject.storageKey);
const results = [];
const browser = await chromium.launch({ headless: true });

try {
  for (const subject of subjects) {
    const context = await browser.newContext({
      viewport: { width: 1365, height: 900 },
      colorScheme: "dark",
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.stack || error.message));
    try {
      await page.addInitScript(({ keys, ownKey }) => {
        for (const key of keys) {
          if (!localStorage.getItem(key)) {
            localStorage.setItem(key, JSON.stringify({
              completed: [], tests: [], attempts: [], rewardLedger: [],
              bookmarks: [], drafts: {}, goal: 10, goalByDay: {},
            }));
          }
        }
        window.__dashboardStorageBaseline = Object.fromEntries(keys.map((key) => [key, localStorage.getItem(key)]));
        window.__dashboardOwnKey = ownKey;
      }, { keys: allKeys, ownKey: subject.storageKey });

      const response = await page.goto(new URL(subject.path, baseUrl).toString(), {
        waitUntil: "domcontentloaded",
        timeout: 60000,
      });
      if (!response?.ok()) throw new Error("Subject route failed: HTTP " + (response?.status() ?? "no response"));
      await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
      const workspace = page.getByRole("group", { name: "Study workspace navigation" });
      await workspace.getByRole("button", { name: "Study progress" }).click();
      const goalHeading = page.getByRole("heading", { name: "Your Daily Goal" });
      try {
        await goalHeading.waitFor({ state: "visible", timeout: 10000 });
      } catch (error) {
        const diagnostic = {
          subject: subject.id,
          url: page.url(),
          pageTitle: await page.title(),
          visibleText: (await page.locator("body").innerText()).slice(0, 5000),
          browserErrors: errors,
          workspaceText: await workspace.innerText().catch(() => "workspace unavailable"),
        };
        await page.screenshot({ path: path.join(outputDir, subject.id + "-navigation-failure.png"), fullPage: true }).catch(() => {});
        throw new Error("Dashboard did not render after Study progress navigation: " + JSON.stringify(diagnostic) + "; " + error.message);
      }
      await page.getByRole("heading", { name: "History of Qs Solved" }).waitFor({ state: "visible", timeout: 10000 });
      await page.getByRole("heading", { name: "Progress", exact: true }).waitFor({ state: "visible", timeout: 10000 });

      const goalCard = page.locator("section.study-utility-panel").filter({ has: page.getByRole("heading", { name: "Your Daily Goal" }) });
      await goalCard.getByRole("button", { name: /View more/ }).click();
      const goalInput = goalCard.getByLabel("Questions per day");
      if (await goalInput.getAttribute("min") !== "1" || await goalInput.getAttribute("max") !== "500") {
        throw new Error("Daily goal input no longer enforces the 1–500 range");
      }
      await goalInput.fill("17");
      await goalCard.getByRole("button", { name: "Set goal" }).click();
      await page.waitForFunction((key) => {
        const saved = JSON.parse(localStorage.getItem(key) || "{}");
        return saved.goal === 17;
      }, subject.storageKey);
      const storage = await page.evaluate(() => ({
        ownKey: window.__dashboardOwnKey,
        values: Object.fromEntries(Object.keys(window.__dashboardStorageBaseline).map((key) => [key, localStorage.getItem(key)])),
        baseline: window.__dashboardStorageBaseline,
      }));
      if (JSON.parse(storage.values[subject.storageKey]).goal !== 17) throw new Error("Goal update did not persist to the subject-owned store");
      for (const key of allKeys.filter((key) => key !== subject.storageKey)) {
        if (storage.values[key] !== storage.baseline[key]) throw new Error("Goal update modified another subject's storage key: " + key);
      }

      for (const label of ["Today", "This Week", "This Month", "Last 3 Months", "All time"]) {
        const period = page.getByRole("button", { name: label, exact: true });
        await period.waitFor({ state: "visible", timeout: 10000 });
        await period.click();
        if (!(await period.getAttribute("class")).includes("bg-gold/15")) {
          const pressed = await period.getAttribute("aria-pressed");
          if (pressed !== "true") {
            const activeClass = await period.evaluate((element) => getComputedStyle(element).backgroundColor);
            if (!activeClass || activeClass === "rgba(0, 0, 0, 0)") throw new Error("Period control did not visibly activate: " + label);
          }
        }
      }

      const chart = page.locator('svg[aria-label="Qs Attempted"]');
      await chart.waitFor({ state: "visible", timeout: 10000 });
      const bars = chart.locator("g").filter({ has: chart.locator("rect") });
      await chart.locator("g").nth(5).hover();
      await page.getByText(/Attempted\s*:/).waitFor({ state: "visible", timeout: 5000 });

      const screenshot = path.join(outputDir, subject.id + "-dashboard.png");
      await page.screenshot({ path: screenshot, fullPage: true, animations: "disabled" });
      if (errors.length) throw new Error("Browser errors: " + errors.join(" | "));
      results.push({ subject: subject.id, status: "passed", goalPersistence: true, subjectStorageIsolation: true, periodControls: 5, chartHover: true, screenshot });
      console.log("PASS " + subject.id + " dashboard interactions and storage isolation");
    } catch (error) {
      results.push({ subject: subject.id, status: "failed", error: error.message, browserErrors: errors });
      console.error("FAIL " + subject.id + ": " + error.message);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  await fs.writeFile(path.join(outputDir, "report.json"), JSON.stringify({ results }, null, 2));
}

if (results.some((result) => result.status !== "passed")) process.exitCode = 1;
