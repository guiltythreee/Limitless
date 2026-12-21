import { test, expect } from "@playwright/test";
import fs from "node:fs/promises";
import { pathToFileURL } from "node:url";

test("Calculus downloads a self-contained course that works offline", async ({ browser }, testInfo) => {
  test.setTimeout(120_000);
  const context = await browser.newContext({ acceptDownloads: true });
  const page = await context.newPage();
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => failedRequests.push(request.url() + " :: " + (request.failure()?.errorText || "failed")));

  try {
    const response = await page.goto("http://127.0.0.1:4175/calculus/", { waitUntil: "domcontentloaded" });
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole("heading", { name: "Calculus", exact: true })).toBeVisible();
    await expect(page.locator("#calculus-topic-nav button")).toHaveCount(13);
    await expect(page.locator("#calculus-lesson-content .katex").first()).toBeVisible();
    await expect(page.locator("#calculus-quiz .calculus-quiz-card").first()).toBeVisible();

    const downloadPromise = page.waitForEvent("download", { timeout: 45_000 }).catch(() => null);
    await page.getByRole("button", { name: "Download offline copy" }).click();
    const download = await downloadPromise;
    if (!download) {
      throw new Error("Standalone download did not start. Export status: " +
        (await page.locator("#calculus-offline-status").textContent() || "(empty)") +
        "; page errors: " + pageErrors.join(" | "));
    }
    expect(download.suggestedFilename()).toBe("Limitless-Calculus-Offline.html");
    const filePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(filePath);

    const html = await fs.readFile(filePath, "utf8");
    expect(html).toContain('id="calculus-title"');
    expect(html).toContain("Calculus — standalone offline copy.");
    expect(html).toContain("The MIT License (MIT)");
    expect(html).toContain("SIL OPEN FONT LICENSE Version 1.1");
    expect(html).toContain("Reserved Font Names:");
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
    await expect(page.locator("#calculus-title")).toBeVisible();
    console.log("Offline module scripts:", await page.locator('script[type="module"]').count());
    console.log("Offline topic button IDs:", await page.locator("#calculus-topic-nav button").evaluateAll(nodes => nodes.map(node => node.dataset.topic || node.textContent)));
    const topics = page.locator("#calculus-topic-nav button");
    await expect(topics).toHaveCount(13);
    await topics.first().click();
    await expect(page.locator("#calculus-lesson-content .katex").first()).toBeVisible();

    const firstQuiz = page.locator("#calculus-quiz .calculus-quiz-card").first();
    await firstQuiz.getByRole("button", { name: "4", exact: true }).click();
    await expect(firstQuiz.locator(".calculus-feedback")).toContainText("Correct.");
    expect(pageErrors).toEqual([]);
    expect(failedRequests).toEqual([]);
  } finally {
    await context.close();
  }
});
