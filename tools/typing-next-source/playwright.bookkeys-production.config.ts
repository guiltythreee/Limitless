import { defineConfig } from "@playwright/test";

const productionOrigin = process.env.BOOKKEYS_PRODUCTION_ORIGIN?.replace(/\\/+$/, "");
if (!productionOrigin) {
  throw new Error("BOOKKEYS_PRODUCTION_ORIGIN is required for the Bookkeys production smoke.");
}

const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/bookkeys-legacy-production.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: productionOrigin,
    extraHTTPHeaders: versionHeaders,
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
});
