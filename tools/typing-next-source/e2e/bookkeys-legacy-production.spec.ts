import { expect, test } from "@playwright/test";

test("the deployed Bookkeys shell loads the working legacy reader and its core controls", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  const cspErrors: string[] = [];
  page.on("console", message => {
    if (message.type() === "error" && /Content Security Policy directive.*img-src/.test(message.text()) && /themes\/shared\//.test(message.text())) {
      cspErrors.push(message.text());
    }
  });

  const response = await page.goto("/tools/typing/", { waitUntil: "domcontentloaded" });
  expect(response?.ok(), "the production Bookkeys shell must return a successful response").toBeTruthy();

  await expect(page.locator(".navbar .ll-account")).toBeVisible();
  const iframe = page.locator('iframe[title="Bookkeys — Typing Trainer"]');
  await expect(iframe).toHaveAttribute("src", "bookkeys-legacy.html");
  const reader = page.frameLocator('iframe[title="Bookkeys — Typing Trainer"]');

  await expect(reader.locator("#app")).toBeVisible();
  await expect(reader.locator("#openLibrary")).toBeVisible();
  await expect(reader.locator("#openLoader")).toBeVisible();
  await expect(reader.locator("#openSettings")).toBeVisible();
  await expect(reader.locator("#home h1")).toContainText("Type your way through the books you love");
  await expect(reader.locator("#pdfInput")).toHaveAttribute("type", "file");

  // Use the built-in sample in this isolated browser context to prove the reader
  // itself opens content, rather than only rendering the outer shell.
  await reader.locator("#homeSample").click();
  await expect(reader.locator("#bookText")).toBeVisible();
  await reader.locator("#openLibrary").click();
  await expect(reader.locator("#home")).toBeVisible();

  await reader.locator("#openSettings").click();
  await expect(reader.locator("#settings")).toBeVisible();
  await reader.locator("#closeSettings").click();
  await expect(reader.locator("#settings")).toBeHidden();

  await reader.locator("#openLoader").click();
  await expect(reader.locator("#loader")).toBeVisible();
  await expect(reader.locator("#pdfInput")).toHaveAttribute("type", "file");
  await reader.locator("#ldCancel").click();
  await expect(reader.locator("#loader")).toBeHidden();

  expect(pageErrors, "the shell and embedded reader must not throw uncaught browser exceptions").toEqual([]);
  expect(cspErrors, "same-origin Bookkeys theme images must be permitted by the reader CSP").toEqual([]);
});

test("the old Bookkeys URL resolves to the preserved standalone reader", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  const response = await page.goto("/tools/typing/bookkeys.html", { waitUntil: "domcontentloaded" });
  expect(response?.ok()).toBeTruthy();
  await expect(page).toHaveURL(/\/tools\/typing\/bookkeys-legacy(?:\.html)?(?:[?#].*)?$/);
  await expect(page.locator("#app")).toBeVisible();
  await expect(page.locator("#openLoader")).toBeVisible();
  await expect(page.locator("#openSettings")).toBeVisible();
  expect(pageErrors).toEqual([]);
});
