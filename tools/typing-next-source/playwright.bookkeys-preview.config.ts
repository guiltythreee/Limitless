import { defineConfig } from "@playwright/test";

const previewOrigin = process.env.BOOKKEYS_PREVIEW_ORIGIN?.replace(/\\/+$/, "");
if (!previewOrigin) {
  throw new Error("BOOKKEYS_PREVIEW_ORIGIN is required for the deployed Bookkeys preview smoke.");
}

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/bookkeys-preview-deployment.spec.ts",
  fullyParallel: false,
  reporter: "list",
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: previewOrigin,
    browserName: "chromium",
    headless: true,
    trace: "retain-on-failure",
  },
});
