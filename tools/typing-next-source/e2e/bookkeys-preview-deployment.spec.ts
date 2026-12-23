import { expect, test } from "@playwright/test";

test("deployed preview redirects to its base path and renders core reader interactions", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL(/\\/tools\\/typing-next-preview\\/$/);

  await expect(page.locator(".bk-header")).toBeVisible();
  await expect(page.locator(".bk-home-hero")).toBeVisible();
  await expect(page.locator(".bk-home-demo")).toBeVisible();
  await expect(page.locator("#bk-library-files")).toHaveCount(1);

  await page.getByRole("button", { name: "Settings" }).click();
  const settings = page.getByRole("dialog", { name: "Settings" });
  await expect(settings).toBeVisible();
  await settings.getByRole("button", { name: "Close Settings" }).click();
  await expect(settings).toBeHidden();

  expect(pageErrors).toEqual([]);
});
