import { createRequire } from "node:module";

const require = createRequire(new URL("../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");

const rawOrigin = process.env.LIMITLESS_PERF_ORIGIN || "https://limitless.beyondthelimits.workers.dev";
const origin = new URL(rawOrigin);
if (origin.protocol !== "https:" || origin.username || origin.password ||
    !/^(?:[a-z0-9-]+-)?limitless\.beyondthelimits\.workers\.dev$/i.test(origin.hostname)) {
  throw new Error("LIMITLESS_PERF_ORIGIN must be an HTTPS Limitless workers.dev hostname.");
}

const viewports = [
  { name: "desktop", viewport: { width: 1365, height: 900 } },
  { name: "mobile", viewport: { width: 390, height: 844 }, isMobile: true, deviceScaleFactor: 2 },
];
const browser = await chromium.launch({ headless: true });
const reports = [];

async function snapshot(page, label, viewportName) {
  await page.waitForTimeout(1500);
  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paints = Object.fromEntries(performance.getEntriesByType("paint").map((entry) => [entry.name, Math.round(entry.startTime)]));
    const resources = performance.getEntriesByType("resource").map((entry) => ({
      name: entry.name,
      initiatorType: entry.initiatorType,
      startTimeMs: Math.round(entry.startTime),
      durationMs: Math.round(entry.duration),
      responseEndMs: Math.round(entry.responseEnd),
      transferSizeBytes: entry.transferSize,
      encodedBodySizeBytes: entry.encodedBodySize,
      decodedBodySizeBytes: entry.decodedBodySize,
      nextHopProtocol: entry.nextHopProtocol,
      deliveryType: entry.deliveryType || null,
    }));
    return {
      navigation: nav ? {
        responseStartMs: Math.round(nav.responseStart),
        domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
        loadEventEndMs: Math.round(nav.loadEventEnd),
        domInteractiveMs: Math.round(nav.domInteractive),
        transferSizeBytes: nav.transferSize,
      } : null,
      paints,
      largestContentfulPaint: window.__limitlessLcp?.at(-1) || null,
      scripts: resources.filter((entry) => /\.js(?:[?#]|$)/i.test(entry.name) || /supabase-js/i.test(entry.name)),
      portrait: resources.filter((entry) => /portrait\.webp/i.test(entry.name)),
    };
  });
  return { label, viewport: viewportName, url: page.url(), ...metrics };
}

try {
  for (const config of viewports) {
    const context = await browser.newContext({
      viewport: config.viewport,
      isMobile: config.isMobile || false,
      deviceScaleFactor: config.deviceScaleFactor || 1,
    });
    const page = await context.newPage();
    await page.addInitScript(() => {
      window.__limitlessLcp = [];
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__limitlessLcp.push({ startTimeMs: Math.round(entry.startTime), size: entry.size || 0, url: entry.url || "" });
          }
        }).observe({ type: "largest-contentful-paint", buffered: true });
      } catch {}
    });
    const failures = [];
    const responses = [];
    page.on("requestfailed", (request) => failures.push({ url: request.url(), error: request.failure()?.errorText || "unknown" }));
    page.on("response", (response) => {
      if (/\.js(?:[?#]|$)|supabase-js|portrait\.webp/i.test(response.url())) {
        responses.push({ url: response.url(), status: response.status(), fromServiceWorker: response.fromServiceWorker() });
      }
    });
    const response = await page.goto(origin.toString(), { waitUntil: "load", timeout: 90000 });
    if (!response?.ok()) throw new Error(`Homepage failed: HTTP ${response?.status() ?? "no response"} at ${origin}`);
    reports.push(await snapshot(page, "cold-cache-first-navigation", config.name));
    reports.at(-1).responseStatuses = [...responses];
    reports.at(-1).requestFailures = [...failures];
    await page.reload({ waitUntil: "load", timeout: 90000 });
    reports.push(await snapshot(page, "warm-cache-reload", config.name));
    reports.at(-1).responseStatuses = [...responses];
    reports.at(-1).requestFailures = [...failures];
    await context.close();
  }
  console.log(JSON.stringify({
    origin: origin.origin,
    generatedAt: new Date().toISOString(),
    note: "Cold means a fresh browser context; warm means a reload in the same context. Runner network conditions differ from an end-user device.",
    reports,
  }, null, 2));
} finally {
  await browser.close();
}
