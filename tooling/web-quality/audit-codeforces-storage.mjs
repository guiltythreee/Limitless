import { chromium } from "playwright";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/", base).toString();
const storageKey = "limitless.codeforces.virtual-contests.v1";
const seed = JSON.stringify({ sentinel: { keep: "original" } });
const fixture = {
  bands: [{
    id: "storage-test-band",
    label: "Storage test",
    durationMinutes: 60,
    ratings: [800],
    contests: [{
      id: "storage-recovery-test",
      title: "Storage recovery test",
      problems: [{
        contestId: 1,
        index: "A",
        name: "Storage test problem",
        rating: 800,
        tags: ["implementation"],
        topic: "Implementation & Basics",
      }],
    }],
  }],
};
const browser = await chromium.launch({ headless: true });

function fail(message) {
  throw new Error("[Codeforces storage browser acceptance] " + message);
}

const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));

try {
  const initScript = `(() => {
    const key = ${JSON.stringify(storageKey)};
    const initialValue = ${JSON.stringify(seed)};
    const contestFixture = ${JSON.stringify(fixture)};
    if (localStorage.getItem(key) === null) localStorage.setItem(key, initialValue);
    const originalGet = Storage.prototype.getItem;
    const originalSet = Storage.prototype.setItem;
    window.__vcStorageAudit = { injected: true, readFailures: 0, writeFailures: 0 };

    Storage.prototype.getItem = function (name) {
      if (name === key && sessionStorage.getItem("__vc_read_fail_once") !== "1") {
        sessionStorage.setItem("__vc_read_fail_once", "1");
        window.__vcStorageAudit.readFailures += 1;
        throw new DOMException("Simulated browser storage read failure", "SecurityError");
      }
      return originalGet.call(this, name);
    };

    Storage.prototype.setItem = function (name, value) {
      if (name === key && sessionStorage.getItem("__vc_write_fail_once") !== "1") {
        sessionStorage.setItem("__vc_write_fail_once", "1");
        window.__vcStorageAudit.writeFailures += 1;
        throw new DOMException("Simulated browser storage quota failure", "QuotaExceededError");
      }
      return originalSet.call(this, name, value);
    };

    const originalFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      const url = new URL(typeof input === "string" ? input : input.url, window.location.href);
      if (url.pathname === "/codeforces-red/contests.json") {
        return Promise.resolve(new Response(JSON.stringify(contestFixture), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }));
      }
      return originalFetch(input, init);
    };
  })();`;
  await page.addInitScript(initScript);
  await page.route("**/contests.json", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({
      bands: [{
        id: "browser-audit",
        label: "Browser audit",
        durationMinutes: 60,
        ratings: [800],
        contests: [{
          id: "browser-audit-contest",
          title: "Browser storage recovery audit",
          problems: [{ contestId: 1, index: "A", name: "Storage audit problem", rating: 800, topic: "Implementation" }],
        }],
      }],
    }),
  }));

  const response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!response?.ok()) fail("Codeforces route failed: HTTP " + (response?.status() ?? "no response"));
  if (!(await page.evaluate(() => window.__vcStorageAudit?.injected))) fail("storage failure injection did not initialize before application scripts");

  await page.locator('#cf-home-view a[href="#cf-vc-section"]').click();
  await page.waitForSelector("#cf-vc-section", { state: "visible", timeout: 30000 });
  try {
    await page.waitForFunction(
      () => document.querySelector("#cf-vc-list")?.textContent?.includes("Saved virtual-contest progress could not be read safely"),
      null,
      { timeout: 15000 },
    );
  } catch (error) {
    const diagnostic = await page.evaluate(() => ({
      audit: window.__vcStorageAudit,
      issues: window.LimitlessStorageHealth?.getIssues(),
      listText: document.querySelector("#cf-vc-list")?.textContent,
      statusText: document.querySelector("#cf-vc-status")?.textContent,
    }));
    fail("storage read failure did not block contest actions: " + JSON.stringify(diagnostic) + "; " + error.message);
  }

  const readBanner = page.locator(".cf-storage-health");
  if (!(await readBanner.isVisible())) fail("storage read failure did not produce the accessible recovery banner");
  if (!(await readBanner.textContent()).includes("will not be replaced with empty defaults")) {
    fail("read failure warning did not explain that saved data is preserved");
  }
  if (await page.locator("#cf-vc-list [data-open]").count()) {
    fail("Virtual Contests allowed actions while the saved record was unreadable");
  }
  const originalDuringReadFailure = await page.evaluate((key) => localStorage.getItem(key), storageKey);
  if (originalDuringReadFailure !== seed) fail("read failure overwrote the original saved record before retry");

  const readRetry = page.getByRole("button", { name: "Retry reading saved progress" });
  if (!(await readRetry.isVisible())) fail("read failure did not expose a retry action");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 20000 }),
    readRetry.click(),
  ]);

  await page.waitForSelector("#cf-vc-list [data-open]", { timeout: 30000 });
  if (await page.locator(".cf-storage-health").count()) fail("storage read recovery did not clear the alert");
  const preserved = await page.evaluate((key) => localStorage.getItem(key), storageKey);
  if (preserved !== seed) fail("retrying the read overwrote the original saved record");

  await page.locator("#cf-vc-list [data-open]").first().click();
  await page.waitForSelector("#cf-vc-contest [data-action='start']", { timeout: 15000 });
  await page.locator("#cf-vc-contest [data-action='start']").click();

  const writeBanner = page.locator(".cf-storage-health");
  await writeBanner.waitFor({ state: "visible", timeout: 15000 });
  if (!(await writeBanner.textContent()).includes("held only in this open tab")) {
    fail("quota failure did not explain that the latest changes are unsaved");
  }
  const writeRetry = page.getByRole("button", { name: "Retry save" });
  if (!(await writeRetry.isVisible())) fail("quota failure did not expose a retry-save action");
  await writeRetry.click();
  await page.waitForFunction(() => !document.querySelector(".cf-storage-health"), null, { timeout: 15000 });

  const saved = await page.evaluate((key) => JSON.parse(localStorage.getItem(key) || "{}"), storageKey);
  const savedContest = Object.values(saved).find((record) => record && typeof record.startedAt === "number");
  if (!savedContest) fail("retry-save did not persist the latest virtual-contest state");
  if (saved.sentinel?.keep !== "original") fail("retry-save discarded the pre-existing saved record");
  if (pageErrors.length) fail("uncaught browser errors: " + pageErrors.join("; "));

  console.log("PASS Codeforces Virtual Contests: blocked reads preserve the prior record and pause actions; retry restores access; quota failures retain the pending write and retry-save persists it.");
} finally {
  await browser.close();
}
