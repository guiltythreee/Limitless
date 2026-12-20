import { defineConfig } from "@playwright/test";

const currentStage = process.env.LIMITLESS_RSC_STAGE_DIR;
const previousStage = process.env.LIMITLESS_RSC_PREVIOUS_STAGE_DIR;
const stateRoot = process.env.LIMITLESS_RSC_STATE_DIR;
if (!currentStage || !previousStage || !stateRoot) {
  throw new Error("Both staged asset roots and a local Wrangler state directory are required.");
}

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/rsc-predecode.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: "http://127.0.0.1:4174",
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node ../../scripts/start-rsc-prototype-workers.mjs",
    url: "http://127.0.0.1:4174/probability/",
    reuseExistingServer: false,
    timeout: 90_000,
  },
});
