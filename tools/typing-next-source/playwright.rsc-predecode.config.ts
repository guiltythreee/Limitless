import { defineConfig } from "@playwright/test";

const stageDir = process.env.LIMITLESS_RSC_STAGE_DIR;
if (!stageDir) {
  throw new Error("LIMITLESS_RSC_STAGE_DIR must point at the isolated static-export stage.");
}

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/rsc-predecode.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: 'npx --yes wrangler@4.175.0 dev --config "' + stageDir + '/.github/prototypes/wrangler.rsc-predecode.jsonc" --ip 127.0.0.1 --port 4173 --local --persist-to "$RUNNER_TEMP/wrangler-rsc-predecode-state"',
    url: "http://127.0.0.1:4173/probability/",
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
