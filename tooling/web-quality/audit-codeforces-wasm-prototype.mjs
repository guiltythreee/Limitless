import { chromium } from "playwright";
import { execFileSync } from "node:child_process";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/wasm-prototype/", base).toString();
const packageVersion = "22.0.0-git20542-10";
const packOutput = execFileSync("npm", ["pack", "--dry-run", "--json", "@yowasp/clang@" + packageVersion], {
  encoding: "utf8",
  timeout: 180000,
  maxBuffer: 16 * 1024 * 1024,
});
const packageMetadata = JSON.parse(packOutput)[0];
if (packageMetadata.version !== packageVersion || !packageMetadata.integrity || !packageMetadata.files?.length) {
  throw new Error("Pinned YoWASP package metadata is incomplete or does not match the requested version.");
}
const largestPackageFile = packageMetadata.files.reduce((largest, file) => file.size > largest.size ? file : largest, { path: "", size: 0 });
const oversizedAssets = packageMetadata.files.filter((file) => file.size > 25 * 1024 * 1024);
console.log(JSON.stringify({
  package: "@yowasp/clang@" + packageMetadata.version,
  integrity: packageMetadata.integrity,
  tarballBytes: packageMetadata.size,
  unpackedBytes: packageMetadata.unpackedSize,
  largestFile: largestPackageFile,
  filesOverCloudflare25MiB: oversizedAssets,
  cloudflareStaticAssetsFitWithoutChunking: oversizedAssets.length === 0,
}, null, 2));

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
const pageErrors = [];
const failedRequests = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("requestfailed", (request) => failedRequests.push({ url: request.url(), error: request.failure()?.errorText }));

try {
  const response = await page.goto(target, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!response?.ok()) throw new Error("Prototype route failed: HTTP " + (response?.status() ?? "no response"));
  await page.getByRole("button", { name: "Run browser WASM compatibility corpus" }).click();
  await page.waitForFunction(
    () => ["complete", "failed"].includes(document.querySelector("#summary")?.dataset.status),
    null,
    { timeout: 240000 },
  );
  const result = await page.evaluate(() => ({
    summary: document.querySelector("#summary")?.textContent,
    status: document.querySelector("#summary")?.dataset.status,
    output: document.querySelector("#results")?.textContent,
  }));
  if (result.status !== "complete" || !result.summary?.startsWith("PASS — 10 compiler prototype checks")) {
    throw new Error("Browser WASM corpus failed: " + JSON.stringify(result));
  }
  if (pageErrors.length) throw new Error("Browser page errors: " + pageErrors.join("; "));
  const runtimeFailures = failedRequests.filter((item) => !item.url.includes("favicon"));
  if (runtimeFailures.length) throw new Error("Browser requests failed: " + JSON.stringify(runtimeFailures));
  console.log(result.summary);
  console.log(result.output);
} finally {
  await browser.close();
}
