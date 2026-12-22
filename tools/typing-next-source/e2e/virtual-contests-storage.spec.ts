import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const KEY = "limitless.codeforces.virtual-contests.v1";
const PAGE_URL = "/codeforces-red/virtual-contests.html";

const FIXTURE = {
  bands: [{
    id: "800-1200",
    label: "800–1200",
    durationMinutes: 120,
    ratings: [800, 900],
    contests: [
      {
        id: "fixture-1",
        title: "Fixture Round 1",
        problems: [
          { contestId: 1001, index: "A", name: "Alpha", rating: 800, tags: [], topic: "Mathematics" },
          { contestId: 1002, index: "B", name: "Bravo", rating: 900, tags: [], topic: "Strings" },
        ],
      },
      {
        id: "fixture-2",
        title: "Fixture Round 2",
        problems: [
          { contestId: 2001, index: "A", name: "Charlie", rating: 800, tags: [], topic: "Greedy & Constructive" },
          { contestId: 2002, index: "B", name: "Delta", rating: 900, tags: [], topic: "Implementation & Basics" },
        ],
      },
    ],
  }],
};

// Cookie-driven faults survive reloads, allowing the tests to exercise the same browser
// storage path during boot and during a later user action.
const FAULT_SCRIPT = [
  "(() => {",
  "  const KEY = " + JSON.stringify(KEY) + ";",
  "  const mode = () => (document.cookie.match(/(?:^|; )lsfault=([^;]*)/) || [])[1] || '';",
  "  const proto = Storage.prototype;",
  "  const getItem = proto.getItem;",
  "  const setItem = proto.setItem;",
  "  proto.getItem = function (key) {",
  "    if (mode() === 'read' && key === KEY) throw new DOMException('The operation is insecure.', 'SecurityError');",
  "    return getItem.apply(this, arguments);",
  "  };",
  "  proto.setItem = function (key, value) {",
  "    if (mode() === 'quota' && key === KEY) throw new DOMException('The quota has been exceeded.', 'QuotaExceededError');",
  "    return setItem.apply(this, arguments);",
  "  };",
  "  const descriptor = Object.getOwnPropertyDescriptor(window, 'localStorage');",
  "  if (descriptor && descriptor.get) {",
  "    Object.defineProperty(window, 'localStorage', {",
  "      configurable: true,",
  "      get() {",
  "        if (mode() === 'denied') throw new DOMException('The operation is insecure.', 'SecurityError');",
  "        return descriptor.get.call(window);",
  "      },",
  "    });",
  "  }",
  "})();",
].join("\n");

type Fault = "read" | "quota" | "denied";
const BASE = "http://127.0.0.1:4174";

async function setFault(context: BrowserContext, fault: Fault | null) {
  await context.clearCookies({ name: "lsfault" });
  if (fault) {
    await context.addCookies([{ name: "lsfault", value: fault, url: BASE }]);
  }
}

const raw = (page: Page) => page.evaluate((key) => window.localStorage.getItem(key), KEY);
const seedRaw = (page: Page, value: string) =>
  page.evaluate(([key, rawValue]) => window.localStorage.setItem(key, rawValue), [KEY, value]);
const banner = (page: Page) => page.locator("aside.cf-storage-health");
const list = (page: Page) => page.locator("#cf-vc-list");

function savedRecord(now: number) {
  return JSON.stringify({
    "fixture-1": {
      startedAt: now - 10 * 60_000,
      finishedAt: null,
      solved: { "1001A": 7 },
    },
    "fixture-2": {
      startedAt: now - 300 * 60_000,
      finishedAt: now - 180 * 60_000,
      solved: { "2001A": 30, "2002B": 55 },
    },
  });
}

test.beforeEach(async ({ context, page }) => {
  await page.addInitScript(FAULT_SCRIPT);
  // Keep the test deterministic: no Codeforces or Supabase network calls.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:4174)/, (route) => route.abort());
  await page.route("**/codeforces-red/contests.json", (route) => route.fulfill({ json: FIXTURE }));
});

async function openWithSeed(page: Page, value: string | null) {
  await page.goto(PAGE_URL);
  await page.evaluate((key) => window.localStorage.removeItem(key), KEY);
  if (value !== null) await seedRaw(page, value);
  await page.reload();
  await expect(page.locator("#cf-vc-status")).not.toHaveText("Loading virtual contests…");
}

test("saved contests render accurately without rewriting the stored record", async ({ page }) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);

  await expect(list(page)).toContainText("In progress · 1/2 solved");
  await expect(list(page)).toContainText("Finished · 2/2 solved");
  await expect(page.locator("[data-open]")).toHaveCount(2);
  await expect(banner(page)).toHaveCount(0);
  expect(await raw(page)).toBe(seed);
});

test("a read failure pauses contest actions and visibly preserves the prior record", async ({ page, context }, testInfo) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);
  await setFault(context, "read");
  await page.reload();

  await expect(list(page)).toContainText("could not be read safely");
  await expect(page.locator("#cf-vc-status")).toContainText("Contest actions are paused");
  await expect(page.locator("[data-open]")).toHaveCount(0);
  await expect(list(page)).not.toContainText("Not started");
  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toHaveAttribute("role", "alert");
  await expect(banner(page)).toContainText("Saved progress could not be read safely");
  await expect(banner(page).getByRole("button", { name: "Retry reading saved progress" })).toBeEnabled();

  await page.locator("#cf-vc-band").selectOption("800-1200");
  await expect(page.locator("[data-open]")).toHaveCount(0);
  await testInfo.attach("read-blocked", {
    body: await page.locator("#cf-vc-section").screenshot(),
    contentType: "image/png",
  });

  await setFault(context, null);
  expect(await raw(page)).toBe(seed);
});

test("corrupt and wrong-root-type records are not overwritten with defaults", async ({ page }) => {
  for (const bad of ["{not json", "[]", "null"]) {
    await openWithSeed(page, bad);
    await expect(list(page)).toContainText("could not be read safely");
    await expect(page.locator("[data-open]")).toHaveCount(0);
    await expect(banner(page)).toContainText("Saved progress could not be read safely");
    expect(await raw(page), "raw stored value must survive: " + bad).toBe(bad);
  }
});

test("an inaccessible localStorage property pauses contests during initial page hydration", async ({ page, context }) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);
  await setFault(context, "denied");
  await page.reload();

  await expect(list(page)).toContainText("could not be read safely");
  await expect(page.locator("[data-open]")).toHaveCount(0);
  await expect(page.locator("#cf-vc-status")).toContainText("Contest actions are paused");
  await expect(banner(page)).toBeVisible();

  await setFault(context, null);
  expect(await raw(page)).toBe(seed);
});

test("a failed Retry keeps contests paused and does not reload the page", async ({ page, context }) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);
  await setFault(context, "read");
  await page.reload();
  await expect(banner(page)).toBeVisible();
  await page.evaluate(() => {
    (window as unknown as { __marker: number }).__marker = 1;
  });

  await banner(page).getByRole("button", { name: "Retry reading saved progress" }).click();
  await expect(banner(page)).toBeVisible();
  await expect(list(page)).toContainText("could not be read safely");
  expect(await page.evaluate(() => (window as unknown as { __marker?: number }).__marker)).toBe(1);

  await setFault(context, null);
  expect(await raw(page)).toBe(seed);
});

test("Retry restores saved contests after storage becomes readable", async ({ page, context }) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);
  await setFault(context, "read");
  await page.reload();
  await expect(list(page)).toContainText("could not be read safely");
  await page.evaluate(() => {
    (window as unknown as { __marker: number }).__marker = 1;
  });

  await setFault(context, null);
  await banner(page).getByRole("button", { name: "Retry reading saved progress" }).click();
  await page.waitForFunction(() => !(window as unknown as { __marker?: number }).__marker);

  await expect(list(page)).toContainText("In progress · 1/2 solved");
  await expect(list(page)).toContainText("Finished · 2/2 solved");
  await expect(page.locator("[data-open]")).toHaveCount(2);
  await expect(banner(page)).toHaveCount(0);
  expect(await raw(page)).toBe(seed);
});

test("a quota error on Start is visible and Retry save persists the pending contest", async ({ page, context }, testInfo) => {
  await openWithSeed(page, null);
  await page.locator('[data-open="fixture-1"]').click();
  await setFault(context, "quota");
  await page.getByRole("button", { name: "Start contest" }).click();

  await expect(banner(page)).toBeVisible();
  await expect(banner(page)).toContainText("could not be saved to this browser");
  await expect(banner(page)).toContainText("Unsaved changes are held only in this open tab");
  await setFault(context, null);
  expect(await raw(page)).toBeNull();

  await testInfo.attach("quota-error", {
    body: await page.locator("#cf-vc-section").screenshot(),
    contentType: "image/png",
  });
  await banner(page).getByRole("button", { name: "Retry save" }).click();
  await expect(banner(page)).toHaveCount(0);

  const saved = JSON.parse((await raw(page)) as string);
  expect(saved["fixture-1"].startedAt).toBeGreaterThan(0);
  expect(saved["fixture-1"].finishedAt).toBeNull();
});

test("a quota error on Mark solved leaves the last durable record intact until Retry save succeeds", async ({ page, context }) => {
  const now = Date.now();
  await openWithSeed(page, savedRecord(now));
  await page.locator('[data-open="fixture-1"]').click();
  await setFault(context, "quota");

  // The first problem is already solved in the seed. Select the unsolved problem explicitly.
  await page.getByRole("button", { name: "Mark solved", exact: true }).click();
  await expect(banner(page).getByRole("button", { name: "Retry save" })).toBeVisible();

  await setFault(context, null);
  let stored = JSON.parse((await raw(page)) as string);
  expect(Object.keys(stored["fixture-1"].solved)).toEqual(["1001A"]);

  await banner(page).getByRole("button", { name: "Retry save" }).click();
  await expect(banner(page)).toHaveCount(0);
  stored = JSON.parse((await raw(page)) as string);
  expect(Object.keys(stored["fixture-1"].solved).sort()).toEqual(["1001A", "1002B"]);
  expect(stored["fixture-2"].solved).toEqual({ "2001A": 30, "2002B": 55 });
});

test("a read failure while a contest is open pauses its controls and preserves the record", async ({ page, context }) => {
  const seed = savedRecord(Date.now());
  await openWithSeed(page, seed);
  await page.locator('[data-open="fixture-1"]').click();
  await expect(page.getByRole("button", { name: "Finish now" })).toBeVisible();

  await setFault(context, "read");
  await page.evaluate(() => {
    window.dispatchEvent(new CustomEvent("limitless:cloud-sync-hydrated"));
  });

  await expect(page.locator("#cf-vc-contest")).toContainText("Saved virtual-contest progress is unavailable");
  await expect(page.getByRole("button", { name: "Finish now" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Mark solved", exact: true })).toHaveCount(0);
  await expect(page.locator("#cf-vc-clock")).toHaveCount(0);
  await expect(banner(page)).toBeVisible();

  await page.getByRole("button", { name: "← All contests" }).click();
  await expect(list(page)).toContainText("could not be read safely");
  await expect(page.locator("[data-open]")).toHaveCount(0);

  await setFault(context, null);
  expect(await raw(page)).toBe(seed);
});
