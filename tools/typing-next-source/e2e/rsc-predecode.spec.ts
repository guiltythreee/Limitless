import { test, expect } from "@playwright/test";

const isRscPayload = (url: string) => {
  const pathname = new URL(url).pathname;
  return pathname.startsWith("/probability/") &&
    /(?:^|\/)(?:index|__next\.[^/]+)\.txt$/i.test(pathname);
};

async function openStudies(page: import("@playwright/test").Page) {
  await page.goto("/probability/");
  await expect(page.locator("h1").first()).toBeVisible();
  await expect.poll(() => page.locator("html").getAttribute("data-dpl-id")).toBeNull();
  const link = page.locator('a[href="/probability/studies/"]').first();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/probability\/studies\/?$/);
  await expect(page.locator("h1").first()).toBeVisible();
}

test("a mismatched client deployment ID is rejected and Next performs a full document navigation", async ({ page }) => {
  const documentRequests: string[] = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];
  let simulatedStaleId: string | undefined;

  page.on("request", (request) => {
    if (request.resourceType() === "document") documentRequests.push(new URL(request.url()).pathname);
  });
  page.on("response", (response) => {
    if (!isRscPayload(response.url())) return;
    rscResponses.push({
      status: response.status(),
      requestId: response.request().headers()["x-deployment-id"],
      responseId: response.headers()["x-nextjs-deployment-id"],
    });
  });

  await page.route("**/probability/**", async (route) => {
    const request = route.request();
    if (!isRscPayload(request.url())) {
      await route.continue();
      return;
    }
    const headers = { ...request.headers() };
    const actualId = headers["x-deployment-id"];
    if (!actualId) throw new Error("Next.js did not send x-deployment-id from the current document.");
    simulatedStaleId = actualId + "-previous";
    headers["x-deployment-id"] = simulatedStaleId;
    await route.continue({ headers });
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 409)).toBe(true);
  expect(simulatedStaleId).toMatch(/^probability-.+-previous$/);
  const rejected = rscResponses.find((result) => result.status === 409);
  expect(rejected?.responseId).toBeUndefined();
  expect(documentRequests.slice(1).some((path) => path.startsWith("/probability/studies"))).toBe(true);
  expect(documentRequests.length).toBeGreaterThan(1);
});

test("a matching deployment ID keeps client-side navigation on verified RSC payloads", async ({ page }) => {
  const documentRequests: string[] = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];

  page.on("request", (request) => {
    if (request.resourceType() === "document") documentRequests.push(new URL(request.url()).pathname);
  });
  page.on("response", (response) => {
    if (!isRscPayload(response.url())) return;
    rscResponses.push({
      status: response.status(),
      requestId: response.request().headers()["x-deployment-id"],
      responseId: response.headers()["x-nextjs-deployment-id"],
    });
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 200)).toBe(true);
  const verified = rscResponses.find((result) =>
    result.status === 200 && result.requestId && result.responseId === result.requestId
  );
  expect(verified?.requestId).toMatch(/^probability-/);
  expect(verified?.responseId).toBe(verified?.requestId);
  expect(documentRequests).toHaveLength(1);
});
