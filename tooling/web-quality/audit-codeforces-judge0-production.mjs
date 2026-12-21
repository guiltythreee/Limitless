import assert from "node:assert/strict";
import { chromium } from "playwright";

const productionOrigin = new URL(
  process.env.LIMITLESS_PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev"
).origin;
assert.equal(new URL(productionOrigin).protocol, "https:", "The production acceptance target must use HTTPS.");

const source = [
  "#include <bits/stdc++.h>",
  "using namespace std;",
  "int main() {",
  "    long long value;",
  "    if (!(cin >> value)) return 0;",
  "    cout << value * 2 << '\\n';",
  "    return 0;",
  "}",
  "",
].join("\n");

const offlineFixture = {
  id: "900001-A",
  version: 1,
  problem: {
    contestId: 900001,
    index: "A",
    name: "Limitless live Judge0 acceptance",
    rating: 800,
    tags: ["implementation"],
    type: "standard",
  },
  statementHtml: '<div class="problem-statement"><div class="header"><div class="title">A. Controlled runtime check</div></div><div class="statement"><p>Read one integer and print twice its value.</p></div></div>',
  samples: [{ input: "21\n", output: "42\n" }],
  downloadedAt: new Date().toISOString(),
  assetSummary: { embedded: 0, unavailable: 0 },
};

const browser = await chromium.launch({ headless: true });
let apiOrigin = null;
const requests = [];
const responses = [];
const failedRequests = [];
const consoleErrors = [];
let endpointProbe = null;

try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.on("console", message => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", error => consoleErrors.push(error.message));

  const pageResponse = await page.goto(
    new URL("/codeforces-red/", productionOrigin).href,
    { waitUntil: "domcontentloaded", timeout: 45_000 },
  );
  assert.ok(pageResponse, "The production Codeforces route did not return a response.");
  assert.equal(pageResponse.status(), 200, "The deployed Codeforces route must return HTTP 200.");

  await page.waitForFunction(() =>
    typeof window.LimitlessCodeforcesPractice?.openOffline === "function" &&
    typeof window.LimitlessCodeforcesPractice?.executionEndpoint === "function" &&
    typeof window.LimitlessCodeforcesOffline?.validatePackage === "function",
  null, { timeout: 25_000 });

  const endpoint = await page.evaluate(() => window.LimitlessCodeforcesPractice.executionEndpoint());
  const endpointUrl = new URL(endpoint);
  apiOrigin = endpointUrl.origin;
  assert.equal(endpointUrl.protocol, "https:", "The configured Judge0 endpoint must use HTTPS.");
  assert.ok(endpointUrl.pathname.endsWith("/submissions"), "The production app must expose the Judge0 submissions endpoint.");

  // Node's fetch bypasses browser CORS enforcement but does not submit code.
  // Probe both preflight policy and API reachability, keeping their results separate.
  const accessControlHeaders = response => ({
    allowOrigin: response.headers.get("access-control-allow-origin"),
    allowMethods: response.headers.get("access-control-allow-methods"),
    allowHeaders: response.headers.get("access-control-allow-headers"),
    vary: response.headers.get("vary"),
    server: response.headers.get("server"),
  });
  endpointProbe = {};
  const preflightUrl = new URL(endpoint);
  preflightUrl.search = "?base64_encoded=false&wait=false";
  try {
    const preflight = await fetch(preflightUrl, {
      method: "OPTIONS",
      headers: {
        Origin: productionOrigin,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "content-type",
      },
      signal: AbortSignal.timeout(12_000),
    });
    endpointProbe.preflight = { status: preflight.status, headers: accessControlHeaders(preflight) };
  } catch (error) {
    endpointProbe.preflight = { error: error.message || String(error) };
  }
  try {
    const languages = await fetch(new URL("/languages", apiOrigin), {
      headers: { Origin: productionOrigin, Accept: "application/json" },
      signal: AbortSignal.timeout(12_000),
    });
    endpointProbe.languages = { status: languages.status, headers: accessControlHeaders(languages) };
  } catch (error) {
    endpointProbe.languages = { error: error.message || String(error) };
  }
  const preflightInfo = endpointProbe.preflight || {};
  const allowedOrigin = preflightInfo.headers?.allowOrigin;
  const allowedMethods = String(preflightInfo.headers?.allowMethods || "").toUpperCase().split(",").map(value => value.trim());
  const allowedHeaders = String(preflightInfo.headers?.allowHeaders || "").toLowerCase().split(",").map(value => value.trim());
  const originAllowed = allowedOrigin === "*" || allowedOrigin === productionOrigin;
  const methodAllowed = allowedMethods.includes("*") || allowedMethods.includes("POST");
  const headerAllowed = allowedHeaders.includes("*") || allowedHeaders.includes("content-type");
  const preflightAccepted = Number(preflightInfo.status) >= 200 && Number(preflightInfo.status) < 300 &&
    originAllowed && methodAllowed && headerAllowed;
  const endpointReachable = Number(endpointProbe.languages?.status) >= 200 &&
    Number(endpointProbe.languages?.status) < 300;
  if (!preflightAccepted || !endpointReachable) {
    throw new Error(
      "Judge0 live-origin preflight/reachability failed. " +
      JSON.stringify({ preflightAccepted, endpointReachable, endpointProbe })
    );
  }

  page.on("request", request => {
    let url;
    try { url = new URL(request.url()); } catch { return; }
    if (url.origin !== apiOrigin || !url.pathname.includes("/submissions")) return;

    const phase = url.pathname.endsWith("/submissions")
      ? "create"
      : url.pathname.includes("/submissions/")
        ? "poll"
        : "other";
    let fields = null;
    if (request.method() === "POST") {
      try {
        const body = request.postDataJSON();
        fields = {
          language_id: body.language_id,
          compiler_options: body.compiler_options,
          stdin: body.stdin,
          source_length: String(body.source_code || "").length,
        };
      } catch { /* The request trace intentionally excludes raw source code. */ }
    }
    requests.push({ method: request.method(), phase, fields });
  });

  page.on("response", response => {
    let url;
    try { url = new URL(response.url()); } catch { return; }
    if (url.origin !== apiOrigin || !url.pathname.includes("/submissions")) return;
    const phase = url.pathname.endsWith("/submissions")
      ? "create"
      : url.pathname.includes("/submissions/")
        ? "poll"
        : "other";
    responses.push({ method: response.request().method(), phase, status: response.status() });
  });

  page.on("requestfailed", request => {
    let url;
    try { url = new URL(request.url()); } catch { return; }
    if (url.origin !== apiOrigin) return;
    failedRequests.push({
      method: request.method(),
      error: request.failure()?.errorText || "Unknown network failure",
    });
  });

  await page.evaluate(pack => {
    window.LimitlessCodeforcesPractice.openOffline(pack);
  }, offlineFixture);

  await page.waitForFunction(() => {
    const sampleCount = document.getElementById("cf-practice-sample-count")?.textContent || "";
    const run = document.getElementById("cf-practice-run");
    return sampleCount === "1 saved sample" && run && !run.disabled;
  }, null, { timeout: 20_000 });

  await page.locator("#cf-practice-code").fill(source);
  await page.locator("#cf-practice-run").click();

  await page.waitForFunction(() =>
    document.getElementById("cf-practice-run-status")?.textContent?.startsWith("Compiling and running 1 sample"),
  null, { timeout: 10_000 });

  await page.waitForFunction(() => {
    const status = document.getElementById("cf-practice-run-status")?.textContent || "";
    return status && !status.startsWith("Compiling and running ");
  }, null, { timeout: 45_000 });

  const runStatus = await page.locator("#cf-practice-run-status").textContent();
  const resultCard = await page.locator("#cf-practice-results .cf-practice-result").first().textContent().catch(() => "");
  assert.match(runStatus || "", /All 1 sample tests passed/, "The deployed workspace must report the controlled sample as passed.");
  assert.match(resultCard || "", /Accepted/, "Judge0 must compile and execute the GNU++17 sample successfully.");
  assert.match(resultCard || "", /Received\s*42/, "The actual output returned by Judge0 must be 42.");

  const createRequests = requests.filter(item => item.method === "POST" && item.phase === "create");
  const pollRequests = requests.filter(item => item.method === "GET" && item.phase === "poll");
  const createResponses = responses.filter(item => item.method === "POST" && item.phase === "create");
  const pollResponses = responses.filter(item => item.method === "GET" && item.phase === "poll");
  const preflightResponses = responses.filter(item => item.method === "OPTIONS" && item.phase === "create");

  assert.equal(createRequests.length, 1, "The workspace must create exactly one controlled Judge0 submission.");
  assert.equal(createRequests[0].fields?.language_id, 54, "The workspace must select Judge0's GNU++17 language configuration.");
  assert.equal(createRequests[0].fields?.compiler_options, "-std=gnu++17", "The workspace must compile using GNU++17.");
  assert.equal(createRequests[0].fields?.stdin, "21\n", "The exact controlled input must reach Judge0.");
  assert.equal(createResponses.length, 1, "The Judge0 submission POST must receive an HTTP response.");
  assert.ok(createResponses[0].status >= 200 && createResponses[0].status < 300, "The Judge0 submission POST must succeed.");
  assert.ok(pollRequests.length >= 1 && pollResponses.length >= 1, "The workspace must poll Judge0 for execution results.");
  assert.ok(pollResponses.every(item => item.status >= 200 && item.status < 300), "Judge0 result polling must succeed.");

  if (apiOrigin !== productionOrigin) {
    assert.ok(
      preflightResponses.length >= 1 && preflightResponses.every(item => item.status >= 200 && item.status < 300),
      "The browser's cross-origin CORS preflight must succeed before posting to Judge0.",
    );
  }

  console.log(
    "PASS — deployed Codeforces workspace executed one controlled GNU++17 sample through " +
    apiOrigin + "; the browser POST, result polling and output check all succeeded" +
    (apiOrigin !== productionOrigin ? ", including cross-origin CORS preflight." : "."),
  );
  await context.close();
} catch (error) {
  console.error("Judge0 production-origin trace:", JSON.stringify({
    apiOrigin,
    requests,
    responses,
    failedRequests,
    consoleErrors,
    endpointProbe,
  }));
  throw error;
} finally {
  await browser.close();
}
