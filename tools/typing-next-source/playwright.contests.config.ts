import { defineConfig } from "@playwright/test";

// Isolated acceptance suite for Codeforces Virtual Contests storage recovery.
// Reuses the existing Playwright dependency and static server used by Maths Trainer.
export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/virtual-contests-storage.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: "http://127.0.0.1:4174",
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node ../../tools/math/tests/serve-math-static.mjs",
    url: "http://127.0.0.1:4174/codeforces-red/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
