import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

test("Guesstimation downloads a self-contained file that works offline", async ({ browser }, testInfo) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => {
    failedRequests.push(request.url() + " :: " + (request.failure()?.errorText || "failed"));
  });

  try {
    const response = await page.goto("http://127.0.0.1:4175/guesstimation/", { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
    console.log("Guesstimation live page loaded.");
    await expect(page.getByRole("heading", { name: "Guesstimation", exact: true })).toBeVisible();
    const topics = page.locator("#guesstimation-topic-nav button");
    await page.locator("#guesstimation-browse > summary").click();
    await expect(topics.first()).toBeVisible();
    await topics.first().click();
    await expect(page.locator("#guesstimation-lesson-content")).not.toBeEmpty();
    await expect(page.locator("#guesstimation-lesson-content .katex").first()).toBeVisible();
    await expect(page.locator(".guesstimation-practice-card").first()).toBeVisible();
    console.log("Guesstimation lesson and practice rendered.");

    const downloadPromise = page.waitForEvent("download", { timeout: 45_000 }).catch(() => null);
    await page.getByRole("button", { name: "Download offline copy" }).click();
    const download = await downloadPromise;
    if (!download) {
      const status = await page.locator("#guesstimation-offline-status").textContent();
      throw new Error("Standalone download did not start. Export status: " + (status || "(empty)") +
        "; page errors: " + pageErrors.join(" | "));
    }
    console.log("Standalone download event received.");
    expect(download.suggestedFilename()).toBe("Limitless-Guesstimation-Offline.html");
    // download.path() uses a temporary filename without the suggested extension.
    // Chromium may then treat the file:// URL as plain text instead of HTML.
    // Save under an explicit .html path before reopening it offline.
    const filePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(filePath);

    const html = await fs.readFile(filePath, "utf8");
    expect(html).toContain("limitless-offline-copy");
    expect(html).toContain('id="guesstimation-title"');
    expect(html).toContain("standalone offline copy");
    expect(html).toContain("This is a product of two numbers. What does each one count?");
    expect(html).toContain("The MIT License (MIT)");
    expect(html).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(html).toContain("Reserved Font Names:");
    console.log("Exported HTML bytes:", html.length, "contains static h1:", html.includes('id="guesstimation-title"'));
    expect(html).not.toMatch(/<script\b[^>]*\bsrc=/i);
    expect(html).not.toMatch(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/i);
    expect(html).not.toMatch(/(?:src|poster)=["'](?:https?:|\/|\.\.\/)/i);
    expect(html).not.toMatch(/url\(\s*["']?(?:https?:|\/|\.\.\/)/i);
    expect(html).not.toMatch(/<a\b[^>]*href=["'](?:\.\.\/|\/)/i);
    expect(html).not.toContain("data-offline-export-helper");
    expect(html.length).toBeLessThan(20 * 1024 * 1024);

    pageErrors.length = 0;
    failedRequests.length = 0;
    await context.setOffline(true);
    console.log("Opening exported file with network disabled.");
    await page.goto(pathToFileURL(filePath!).href, { waitUntil: "domcontentloaded" });
    console.log("Offline file URL:", page.url(), "title:", await page.title(),
      "h1 count:", await page.locator("h1").count(),
      "body preview:", (await page.locator("body").innerText()).slice(0, 600),
      "page errors:", pageErrors.join(" | "));
    await expect(page.locator("#guesstimation-title")).toBeVisible();

    const offlineTopics = page.locator("#guesstimation-topic-nav button");
    if (!(await offlineTopics.first().isVisible())) await page.locator("#guesstimation-browse > summary").click();
    await expect(offlineTopics.first()).toBeVisible();
    await offlineTopics.first().click();
    await expect(page.locator("#guesstimation-lesson-content .katex").first()).toBeVisible();

    const practice = page.locator(".guesstimation-practice-card").first();
    await expect(practice).toBeVisible();
    await practice.getByRole("button", { name: "Hint" }).click();
    await expect(practice.locator(".guesstimation-hint")).toBeVisible();
    await practice.getByRole("textbox", { name: "Your estimate for question 1" }).fill("1000000");
    await practice.getByRole("button", { name: "Check", exact: true }).click();
    await expect(practice.locator(".guesstimation-verdict")).not.toBeEmpty();
    console.log("Offline lesson, KaTeX and practice interactions passed.");

    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  } finally {
    await context.close();
  }
});
