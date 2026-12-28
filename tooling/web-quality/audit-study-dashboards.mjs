import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = process.env.LIMITLESS_AUDIT_BASE_URL ?? "http://127.0.0.1:4174";
const subjects = [
  { name: "Probability", path: "/probability/", key: "hc3-progress-v3" },
  { name: "Linear Algebra", path: "/linear-algebra/", key: "la-progress-v1" },
  { name: "Logical Reasoning", path: "/logical-reasoning/", key: "lr-progress-v1" },
];
const initialGoals = Object.fromEntries(subjects.map(({ key }) => [key, 13]));
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const failures = [];

try {
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.evaluate((goals) => {
    for (const [key, goal] of Object.entries(goals)) {
      localStorage.setItem(key, JSON.stringify({
        completed: [], tests: [], attempts: [], rewardLedger: [],
        bookmarks: [], drafts: {}, goal, goalByDay: {},
      }));
    }
  }, initialGoals);

  for (const subject of subjects) {
    const errors = [];
    const onPageError = (error) => errors.push(error.message);
    page.on("pageerror", onPageError);
    await page.goto(new URL(subject.path, baseUrl).href, { waitUntil: "networkidle" });

    const workspace = page.getByRole("group", { name: "Study workspace navigation" });
    await workspace.getByRole("button", { name: "Study progress" }).click();
    await page.getByRole("heading", { name: "Your Daily Goal" }).waitFor();
    await assert.doesNotReject(async () => {
      await page.getByText("0/13 Qs", { exact: true }).waitFor();
    }, subject.name + " renders its own stored daily goal");

    await page.getByRole("button", { name: "View more" }).click();
    await page.locator("#goal").fill("17");
    await page.getByRole("button", { name: "Set goal" }).click();

    await page.waitForFunction(({ key }) => {
      const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
      return saved.goal === 17;
    }, { key: subject.key });

    const saved = await page.evaluate((keys) => Object.fromEntries(
      keys.map((key) => [key, JSON.parse(localStorage.getItem(key) ?? "{}").goal]),
    ), subjects.map(({ key }) => key));
    for (const other of subjects) {
      assert.equal(
        saved[other.key],
        other.key === subject.key ? 17 : 13,
        subject.name + " goal updates must not modify " + other.name + " storage",
      );
    }

    const periodButtons = page.locator(".study-utility-panel").filter({
      has: page.getByRole("heading", { name: "History of Qs Solved" }),
    }).getByRole("button");
    const periodCount = await periodButtons.count();
    assert.ok(periodCount >= 2, subject.name + " exposes multiple analytics periods");
    await periodButtons.last().click();
    await page.getByRole("heading", { name: "History of Qs Solved" }).waitFor();

    const chart = page.locator('section[aria-label="Qs Attempted"]');
    await chart.locator("svg g").first().hover();
    await chart.locator(".pointer-events-none").getByText("Easy", { exact: true }).waitFor();

    assert.deepEqual(errors, [], subject.name + " has no uncaught browser errors");
    page.off("pageerror", onPageError);
    console.log("PASS " + subject.name + ": goal persistence/isolation, period selection, chart hover");
  }
} catch (error) {
  failures.push(error);
} finally {
  await browser.close();
}

if (failures.length) throw failures[0];
console.log("Shared study dashboard browser acceptance: all subjects passed.");
