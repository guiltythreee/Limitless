import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

test("Game Theory downloads its curriculum and works offline", async ({ browser }, testInfo) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => failedRequests.push(request.url() + " :: " + (request.failure()?.errorText || "failed")));

  try {
    const response = await page.goto("http://127.0.0.1:4175/game-theory/", { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { name: "Game Theory", exact: true })).toBeVisible();
    await expect(page.locator("#area-cards .area-card")).toHaveCount(3);
    await page.locator("#area-cards .area-card").first().click();
    await expect(page.locator("#area-view")).toBeVisible();
    await expect(page.locator("#area-list .area-topic")).toHaveCount(3);
    await expect(page.locator("#area-cards .area-card")).toHaveCount(3);
    await expect(page.locator("#topic-nav .topic-link")).toHaveCount(7);
    if (!(await page.locator("#topic-nav .topic-link").first().isVisible())) await page.locator("#game-theory-browse > summary").click();
    await page.locator("#topic-nav .topic-link").first().click();
    await expect(page.locator("#topic-view")).toBeVisible();
    await expect(page.locator("#lesson-list .lesson").first()).toBeVisible();

    const downloadPromise = page.waitForEvent("download", { timeout: 45_000 }).catch(() => null);
    await page.getByRole("button", { name: "Download offline copy" }).click();
    const download = await downloadPromise;
    if (!download) {
      throw new Error("Standalone download did not start. Export status: " +
        (await page.locator("#game-theory-offline-status").textContent() || "(empty)") +
        "; page errors: " + pageErrors.join(" | "));
    }
    expect(download.suggestedFilename()).toBe("Limitless-Game-Theory-Offline.html");
    const filePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(filePath);

    const html = await fs.readFile(filePath, "utf8");
    expect(html).toContain('id="topic-nav"');
    expect(html).toContain('id="area-cards"');
    expect(html).toContain("All areas");
    expect(html).toContain("Expected value and its limits");
    expect(html).toContain("Game Theory — standalone offline copy.");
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
    await page.goto(pathToFileURL(filePath).href, { waitUntil: "domcontentloaded" });
    await expect(page.locator("#topic-nav .topic-link")).toHaveCount(7);
    if (!(await page.locator("#topic-nav .topic-link").first().isVisible())) await page.locator("#game-theory-browse > summary").click();
    await page.locator("#topic-nav .topic-link").first().click();
    await expect(page.locator("#topic-view")).toBeVisible();
    const firstLesson = page.locator("#lesson-list details.lesson").first();
    await firstLesson.locator(":scope > summary").click();
    await expect(firstLesson).toHaveAttribute("open", "");
    const firstAnswer = firstLesson.locator(".qa-item details").first();
    await firstAnswer.locator("summary").click();
    await expect(firstAnswer.locator("p")).toBeVisible();
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  } finally {
    await context.close();
  }
});
