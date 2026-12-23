import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/guesstimation-offline.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: "http://127.0.0.1:4175",
    browserName: "chromium",
    headless: true,
    acceptDownloads: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node scripts/serve-repo-static.mjs",
    url: "http://127.0.0.1:4175/guesstimation/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
