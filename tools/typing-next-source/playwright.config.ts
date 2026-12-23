import { defineConfig } from "@playwright/test";

const bookkeysBasePath = (process.env.BOOKKEYS_BASE_PATH || "/tools/typing-next-preview").replace(/\/+$/, "");
const productionOrigin = process.env.BOOKKEYS_PRODUCTION_ORIGIN?.replace(/\/+$/, "");
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/bookkeys.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: productionOrigin || "http://127.0.0.1:4173",
    extraHTTPHeaders: versionHeaders,
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: productionOrigin ? undefined : {
    command: "node scripts/serve-static.mjs",
    url: `http://127.0.0.1:4173${bookkeysBasePath}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
