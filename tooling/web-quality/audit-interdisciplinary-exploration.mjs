import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(new URL("./package.json", import.meta.url));
const { chromium } = require("playwright");
const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const browser = await chromium.launch({ headless: true });
const pageErrors = [];
const failedLocalRequests = [];

try {
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.url().startsWith(base)) failedLocalRequests.push(request.url());
  });

  const response = await page.goto(new URL("/explore/", base).toString(), { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200, "The interdisciplinary exploration route must load");
  await page.locator("#hm-exploration").waitFor({ state: "visible" });
  await page.locator("#hm-explorer-section").waitFor({ state: "visible" });
  assert.equal(await page.locator("#hm-empty-state").isVisible(), false, "Published graph content must replace the empty state");

  const startingPoints = page.locator("#hm-entry-grid button");
  assert.equal(await startingPoints.count(), 5, "The first release must expose the reviewed question and four published concept entry points");
  const entryLabels = await startingPoints.allTextContents();
  for (const label of ["Start with a question", "Start with a concept", "Start with livelihoods", "Start with forest products", "Start with governance"]) {
    assert.ok(entryLabels.some((entry) => entry.includes(label)), "Missing published exploration entry point: " + label);
  }
  await page.getByRole("button", { name: /Start with a question/ }).click();
  assert.equal(await page.locator("#hm-detail-title").textContent(), "How do forests shape human life?");

  const sourceLinks = page.locator("#hm-sources a");
  assert.equal(await sourceLinks.count(), 3, "The published question must expose all three reviewed sources");
  const sourceSafety = await sourceLinks.evaluateAll((links) => links.map((link) => ({
    href: link.href,
    target: link.target,
    rel: link.rel,
  })));
  assert.ok(sourceSafety.every((link) => link.href.startsWith("https://") && link.target === "_blank" && link.rel.includes("noopener")),
    "External source links must use HTTPS and safe new-tab attributes");

  const questionConnections = page.locator("#hm-connections button");
  assert.equal(await questionConnections.count(), 4, "The question must expose four evidence-backed exploration paths");
  await page.locator("#hm-connections").getByRole("button", { name: /Forest ecosystems/ }).click();
  assert.equal(await page.locator("#hm-detail-title").textContent(), "Forest ecosystems");
  assert.equal(await page.locator("#hm-sources a").count(), 2, "The ecosystem concept must retain its source citations");
  assert.ok(await page.locator("#hm-connections").textContent().then((text) => text.includes("Forest-based livelihoods")),
    "The graph must expose the ecology-to-livelihood connection");

  await page.locator("#hm-browse summary").click();
  const browseIdeas = page.locator("#hm-node-list button");
  assert.equal(await browseIdeas.count(), 5, "Only the five published non-source ideas should be browsable");
  assert.ok(!(await page.locator("#hm-node-list").textContent()).includes("A tree in a mountain forest"),
    "Draft natural-entity records must remain hidden from the learner");

  await page.locator("#hm-search").fill("governance");
  await page.waitForTimeout(250);
  const governanceSearchState = await page.evaluate(() => ({
    value: document.querySelector("#hm-search")?.value,
    browseOpen: document.querySelector("#hm-browse")?.open,
    listText: document.querySelector("#hm-node-list")?.innerText,
    buttons: Array.from(document.querySelectorAll("#hm-node-list button"), (button) => button.innerText),
  }));
  if (!governanceSearchState.buttons.some((label) => label.includes("Forest access and governance"))) {
    process.stderr.write("Interdisciplinary search diagnostic: " + JSON.stringify(governanceSearchState) + "\\n");
  }
  assert.ok(governanceSearchState.buttons.some((label) => label.includes("Forest access and governance")),
    "Search should find the published governance concept");
  const governanceMatches = await page.locator("#hm-node-list button").allTextContents();
  assert.ok(governanceMatches.some((label) => label.includes("Forest access and governance")),
    "Search should find the published governance concept");
  await page.locator("#hm-node-list button").filter({ hasText: "Forest access and governance" }).click();
  assert.equal(await page.locator("#hm-detail-title").textContent(), "Forest access and governance");
  assert.equal(await page.locator("#hm-sources a").count(), 1, "The governance concept must expose its World Bank source");

  await page.locator("#hm-browse summary").click();
  await page.locator("#hm-search").fill("mountain tree");
  await page.waitForFunction(() => document.querySelector("#hm-node-list")?.textContent?.includes("No matching ideas"));
  assert.equal(await page.locator("#hm-node-list button").count(), 0, "Search must not reveal draft-only ideas");

  const deepLink = new URL("/explore/#concept%3Aforest-ecosystem", base).toString();
  await page.goto(deepLink, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.getElementById("hm-detail-title")?.textContent === "Forest ecosystems");
  assert.equal(await page.locator("#hm-detail-title").textContent(), "Forest ecosystems", "Published graph ideas must support stable deep links");

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  mobile.on("pageerror", (error) => pageErrors.push(error.message));
  mobile.on("requestfailed", (request) => {
    if (request.url().startsWith(base)) failedLocalRequests.push(request.url());
  });
  await mobile.goto(new URL("/explore/", base).toString(), { waitUntil: "domcontentloaded" });
  await mobile.locator("#hm-explorer-section").waitFor({ state: "visible" });
  await mobile.locator("#hm-detail-title").waitFor({ state: "visible" });
  assert.ok(await mobile.locator("#hm-detail").isVisible(), "The exploration detail panel must remain available on mobile");
  await mobile.close();

  assert.deepEqual(pageErrors, [], "The exploration experience must not emit browser page errors");
  assert.deepEqual(failedLocalRequests, [], "The exploration route must not have failed same-origin resource requests");
  await page.close();
  process.stdout.write("PASS interdisciplinary exploration: published graph entry, four evidence-backed connections, source safety, search, draft exclusion, deep links and mobile layout.\\n");
} finally {
  await browser.close();
}
