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

test("an old document from Worker A is rejected by Worker B before Flight decode, then reloads onto B", async ({ page }) => {
  const previousOrigin = "http://127.0.0.1:4173";
  const currentOrigin = "http://127.0.0.1:4174";
  const documentRequests: string[] = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];
  let previousDocumentId: string | undefined;
  let currentDocumentId: string | undefined;

  page.on("request", (request) => {
    if (request.resourceType() === "document") {
      documentRequests.push(new URL(request.url()).pathname);
    }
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
    if (request.resourceType() !== "document") {
      await route.continue();
      return;
    }

    const requestUrl = new URL(request.url());
    const pathnameAndSearch = requestUrl.pathname + requestUrl.search;
    if (!previousDocumentId && requestUrl.pathname === "/probability/") {
      // Fetch the first document from Worker A (the previous asset manifest),
      // while the browser remains on Worker B's origin for every later request.
      const upstream = await route.fetch({
        url: previousOrigin + pathnameAndSearch,
      });
      const body = await upstream.text();
      previousDocumentId = body.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
      if (!previousDocumentId) throw new Error("Worker A HTML did not contain data-dpl-id.");
      await route.fulfill({ response: upstream, body });
      return;
    }

    // Subsequent hard navigations fetch from Worker B and should now use B's ID.
    const upstream = await route.fetch({ url: currentOrigin + pathnameAndSearch });
    const body = await upstream.text();
    const id = body.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
    if (!id) throw new Error("Worker B HTML did not contain data-dpl-id.");
    currentDocumentId = id;
    await route.fulfill({ response: upstream, body });
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 409)).toBe(true);
  const rejected = rscResponses.find((result) => result.status === 409);
  expect(previousDocumentId).toMatch(/^probability-.+-previous$/);
  expect(rejected?.requestId).toBe(previousDocumentId);
  expect(rejected?.responseId).toBeUndefined();

  await expect.poll(() => documentRequests.length).toBeGreaterThan(1);
  expect(documentRequests[0]).toBe("/probability/");
  expect(documentRequests[1]).toBe("/probability/studies/");
  expect(currentDocumentId).toMatch(/^probability-/);
  expect(currentDocumentId).not.toBe(previousDocumentId);
  await expect(page).toHaveURL(/\/probability\/studies\/?$/);
  // Drain asynchronous route handlers (including Next.js prefetches) before fixture teardown.
  await page.unrouteAll({ behavior: "wait" });
});

test("a Worker B document survives rollback to Worker A by reloading before decoding A's payload", async ({ page }) => {
  const previousOrigin = "http://127.0.0.1:4173";
  const currentOrigin = "http://127.0.0.1:4174";
  const documentResponses: Array<{ path: string; source: string; id: string }> = [];
  const rscResponses: Array<{ status: number; requestId?: string; responseId?: string }> = [];
  let currentDocumentId: string | undefined;
  let rollbackDocumentId: string | undefined;
  let rollbackActive = false;
  let firstRscRoutedToPrevious = false;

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
    const requestUrl = new URL(request.url());
    const pathAndSearch = requestUrl.pathname + requestUrl.search;

    if (request.resourceType() === "document") {
      const source = rollbackActive ? "previous" : "current";
      const upstreamOrigin = rollbackActive ? previousOrigin : currentOrigin;
      const upstream = await route.fetch({ url: upstreamOrigin + pathAndSearch });
      const body = await upstream.text();
      const id = body.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
      if (!id) throw new Error(source + " Worker document did not contain data-dpl-id.");
      documentResponses.push({ path: requestUrl.pathname, source, id });
      if (source === "current") currentDocumentId = id;
      else rollbackDocumentId = id;
      await route.fulfill({ response: upstream, body });
      return;
    }

    if (isRscPayload(request.url()) && !firstRscRoutedToPrevious) {
      firstRscRoutedToPrevious = true;
      rollbackActive = true;

      // Keep the browser request on Worker B's origin while sourcing the
      // response from the old Worker A manifest. Continuing the request to
      // port 4173 changes its origin and makes Chromium apply CORS to this
      // synthetic routing setup, hiding the Worker's 409 from the page.
      const upstream = await route.fetch({ url: previousOrigin + pathAndSearch });
      // Consume the APIResponse body before accessing other response metadata:
      // Playwright may dispose the response while the route is being fulfilled.
      const responseBody = await upstream.body();
      const responseStatus = upstream.status();
      const responseHeaders = upstream.headers();
      delete responseHeaders["content-length"];
      delete responseHeaders["content-encoding"];
      await route.fulfill({
        status: responseStatus,
        headers: responseHeaders,
        body: responseBody,
      });
      return;
    }

    if (rollbackActive) {
      // Model the rolled-back deployment consistently for every later asset
      // and document request, without turning the browser into a cross-origin
      // client. Only the upstream asset source changes; the page origin stays
      // on the current Worker URL.
      const upstream = await route.fetch({ url: previousOrigin + pathAndSearch });
      // Consume the APIResponse body before accessing other response metadata:
      // Playwright may dispose the response while the route is being fulfilled.
      const responseBody = await upstream.body();
      const responseStatus = upstream.status();
      const responseHeaders = upstream.headers();
      delete responseHeaders["content-length"];
      delete responseHeaders["content-encoding"];
      await route.fulfill({
        status: responseStatus,
        headers: responseHeaders,
        body: responseBody,
      });
      return;
    }

    await route.continue();
  });

  await openStudies(page);

  await expect.poll(() => rscResponses.some((result) => result.status === 409)).toBe(true);
  const rejected = rscResponses.find((result) => result.status === 409);
  expect(currentDocumentId).toMatch(/^probability-/);
  expect(rejected?.requestId).toBe(currentDocumentId);
  expect(rejected?.responseId).toBeUndefined();

  await expect.poll(() => documentResponses.length).toBeGreaterThan(1);
  expect(documentResponses[0]?.source).toBe("current");
  expect(documentResponses[1]?.source).toBe("previous");
  expect(documentResponses[1]?.path).toBe("/probability/studies/");
  expect(rollbackDocumentId).toMatch(/^probability-.+-previous$/);
  expect(rollbackDocumentId).not.toBe(currentDocumentId);
  await expect(page).toHaveURL(/\/probability\/studies\/?$/);
  // Drain asynchronous route handlers (including Next.js prefetches) before fixture teardown.
  await page.unrouteAll({ behavior: "wait" });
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


test("all five module route-payload families reject stale IDs and serve only matching IDs", async ({ request }) => {
  const modules = [
    { name: "probability", payloadPath: "/probability/studies/index.txt" },
    { name: "logical-reasoning", payloadPath: "/logical-reasoning/studies/index.txt" },
    { name: "statistics", payloadPath: "/statistics/studies/index.txt" },
    { name: "linear-algebra", payloadPath: "/linear-algebra/studies/index.txt" },
    { name: "metallurgy", payloadPath: "/metallurgy/mt200/index.txt" },
  ];
  const origin = "http://127.0.0.1:4174";

  for (const module of modules) {
    const moduleName = module.name;
    const htmlResponse = await request.get(origin + "/" + moduleName + "/index.html");
    expect(htmlResponse.status(), moduleName + " current HTML").toBe(200);
    const html = await htmlResponse.text();
    const deploymentId = html.match(/<html\b[^>]*\bdata-dpl-id=["']([^"']+)["']/i)?.[1];
    expect(deploymentId, moduleName + " deployment ID").toMatch(new RegExp("^" + moduleName + "-"));

    const stale = await request.get(origin + module.payloadPath, {
      headers: { "x-deployment-id": deploymentId + "-previous" },
    });
    expect(stale.status(), moduleName + " stale payload status").toBe(409);
    expect(await stale.text(), moduleName + " stale payload body").toBe("");

    const matching = await request.get(origin + module.payloadPath, {
      headers: { "x-deployment-id": deploymentId },
    });
    expect(matching.status(), moduleName + " matching payload status").toBe(200);
    expect(matching.headers()["x-nextjs-deployment-id"], moduleName + " response deployment ID").toBe(deploymentId);
    expect(matching.headers()["cache-control"], moduleName + " response cache policy").toMatch(/private, no-store/i);
  }
});
