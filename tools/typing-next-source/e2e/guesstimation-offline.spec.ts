import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

test("Guesstimation downloads a self-contained file that works offline", async ({ browser }) => {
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
    await expect(page.getByRole("heading", { name: "Guesstimation", exact: true })).toBeVisible();
    const topics = page.locator("#guesstimation-topic-nav button");
    await expect(topics.first()).toBeVisible();
    await topics.first().click();
    await expect(page.locator("#guesstimation-lesson-content")).not.toBeEmpty();
    await expect(page.locator("#guesstimation-lesson-content .katex").first()).toBeVisible();
    await expect(page.locator(".guesstimation-practice-card").first()).toBeVisible();

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: "Download offline copy" }).click()
    ]);
    expect(download.suggestedFilename()).toBe("Limitless-Guesstimation-Offline.html");
    const filePath = await download.path();
    expect(filePath).toBeTruthy();

    const html = await fs.readFile(filePath!, "utf8");
    expect(html).toContain("limitless-offline-copy");
    expect(html).toContain("standalone offline copy");
    expect(html).not.toMatch(/<script\b[^>]*\bsrc=/i);
    expect(html).not.toMatch(/<link\b[^>]*\brel=["']stylesheet["'][^>]*>/i);
    expect(html).not.toMatch(/(?:src|poster)=["'](?:https?:|\/|\.\.\/)/i);
    expect(html).not.toMatch(/<a\b[^>]*href=["'](?:\.\.\/|\/)/i);
    expect(html).not.toContain("data-offline-export-helper");
    expect(html.length).toBeLessThan(20 * 1024 * 1024);

    pageErrors.length = 0;
    failedRequests.length = 0;
    await context.setOffline(true);
    await page.goto(pathToFileURL(filePath!).href, { waitUntil: "domcontentloaded" });
    await expect(page.getByRole("heading", { name: "Guesstimation", exact: true })).toBeVisible();

    const offlineTopics = page.locator("#guesstimation-topic-nav button");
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

    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  } finally {
    await context.close();
  }
});
