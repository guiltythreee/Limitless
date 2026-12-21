import { chromium } from "playwright";

const base = process.env.LIMITLESS_AUDIT_BASE_URL || "http://127.0.0.1:4173";
const target = new URL("/codeforces-red/wasm-prototype/", base).toString();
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
