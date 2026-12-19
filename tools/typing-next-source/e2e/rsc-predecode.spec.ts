import { test, expect } from "@playwright/test";

const isRscPayload = (url: string) => {
  const pathname = new URL(url).pathname;
  return pathname.startsWith("/probability/") &&
    /(?:^|\/)(?:index|__next\.[^/]+)\.txt$/i.test(pathname);
};

async function openStudies(page: import("@playwright/test").Page) {
  await page.goto("/probability/");
  await expect(page.locator("h1").first()).toBeVisible();
  const link = page.locator('a[href="/probability/studies/"]').first();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/probability\/studies\/?$/);
  await expect(page.locator("h1").first()).toBeVisible();
}

test("a stale document ID is rejected before Flight decode and Next performs a full document navigation", async ({ page }) => {
  const documentResponses: Array<{ path: string; id: string }> = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];
  let rewroteInitialDocument = false;

  page.on("response", (response) => {
    if (!isRscPayload(response.url())) return;
    const requestId = response.request().headers()["x-deployment-id"];
    const headers = response.headers();
    rscResponses.push({
      status: response.status(),
      requestId,
      responseId: headers["x-nextjs-deployment-id"],
    });
  });

  await page.route("**/probability/**", async (route) => {
    const request = route.request();
    if (request.resourceType() !== "document") {
      await route.continue();
      return;
    }

    const upstream = await route.fetch();
    let body = await upstream.text();
    const pathname = new URL(request.url()).pathname;
    const deploymentId = body.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
    if (!deploymentId) throw new Error("Expected the staged Probability HTML to include data-dpl-id.");

    if (!rewroteInitialDocument && pathname === "/probability/") {
      const staleId = deploymentId + "-previous";
      body = body.replace('data-dpl-id="' + deploymentId + '"', 'data-dpl-id="' + staleId + '"');
      documentResponses.push({ path: pathname, id: staleId });
      rewroteInitialDocument = true;
    } else {
      documentResponses.push({ path: pathname, id: deploymentId });
    }

    await route.fulfill({ response: upstream, body });
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 409)).toBe(true);
  expect(rscResponses.find((result) => result.status === 409)?.requestId).toBe(
    documentResponses[0]?.id,
  );
  expect(documentResponses[0]?.id).toContain("-previous");
  expect(documentResponses.some((document) => document.path === "/probability/studies/")).toBe(true);
  expect(documentResponses.at(-1)?.id).not.toBe(documentResponses[0]?.id);
});

test("a matching deployment ID keeps client-side navigation on verified RSC payloads", async ({ page }) => {
  const documentResponses: Array<{ path: string; id: string }> = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];

  page.on("response", (response) => {
    if (!isRscPayload(response.url())) return;
    const requestId = response.request().headers()["x-deployment-id"];
    const headers = response.headers();
    rscResponses.push({
      status: response.status(),
      requestId,
      responseId: headers["x-nextjs-deployment-id"],
    });
  });

  await page.route("**/probability/**", async (route) => {
    const request = route.request();
    if (request.resourceType() !== "document") {
      await route.continue();
      return;
    }
    const upstream = await route.fetch();
    const body = await upstream.text();
    const pathname = new URL(request.url()).pathname;
    const deploymentId = body.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
    if (!deploymentId) throw new Error("Expected the staged Probability HTML to include data-dpl-id.");
    documentResponses.push({ path: pathname, id: deploymentId });
    await route.fulfill({ response: upstream, body });
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 200)).toBe(true);
  const documentId = documentResponses[0]?.id;
  expect(documentId).toBeTruthy();
  const verifiedResponse = rscResponses.find((result) => result.status === 200);
  expect(verifiedResponse?.requestId).toBe(documentId);
  expect(verifiedResponse?.responseId).toBe(documentId);
  expect(documentResponses).toHaveLength(1);
});
