import { defineConfig } from "@playwright/test";

const productionOrigin = process.env.MATH_TRAINER_PRODUCTION_ORIGIN?.replace(/\/+$/, "");
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};
const localWebServers = [
  {
    command: "node ../../tools/math/tests/serve-math-static.mjs",
    url: "http://127.0.0.1:4174/tools/math/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
  {
    command: "node scripts/serve-repo-static.mjs",
    url: "http://127.0.0.1:4175/guesstimation/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
];

export default defineConfig({
  testDir: "./e2e",
  testMatch: productionOrigin
    ? "**/math-trainer.spec.ts"
    : ["**/math-trainer.spec.ts", "**/guesstimation-offline.spec.ts"],
  fullyParallel: false,
  reporter: "list",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: {
    baseURL: productionOrigin || "http://127.0.0.1:4174",
    extraHTTPHeaders: versionHeaders,
    browserName: "chromium",
    headless: true,
    acceptDownloads: true,
    trace: "retain-on-failure",
  },
  webServer: productionOrigin ? undefined : localWebServers,
});
