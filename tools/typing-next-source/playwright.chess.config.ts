import {defineConfig} from "@playwright/test";
export default defineConfig({
  testDir:"./e2e",testMatch:"**/chess.spec.ts",fullyParallel:false,reporter:"list",
  timeout:45_000,expect:{timeout:10_000},
  use:{baseURL:"http://127.0.0.1:4175",browserName:"chromium",headless:true,trace:"retain-on-failure"},
  webServer:{
    command:"node ../../chess-source/scripts/serve-static.mjs",
    url:"http://127.0.0.1:4175/chess/",
    reuseExistingServer:!process.env.CI,
    timeout:30_000
  }
});
