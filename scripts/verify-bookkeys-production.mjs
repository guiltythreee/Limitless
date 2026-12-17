import assert from "node:assert/strict";

const origin = process.env.BOOKKEYS_PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev";
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};
const routes = {
  shell: "/tools/typing/",
  legacy: "/tools/typing/bookkeys.html",
  app: "/tools/typing/bookkeys-app/",
  math: "/tools/math/",
  mathRetention: "/tools/math/retention-review.js",
};

async function fetchWithRetry(url, attempts = 12) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", redirect: "follow", headers: versionHeaders });
      if (response.ok) return response;
      lastError = new Error(`HTTP ${response.status} for ${url}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 5_000));
  }
  throw lastError ?? new Error(`Could not fetch ${url}`);
}

const shellResponse = await fetchWithRetry(new URL(routes.shell, origin));
const shellHtml = await shellResponse.text();
assert.match(shellHtml, /<iframe[^>]+src=["']bookkeys-app\//i,
  "the production shell must load the React export directly, without an intermediate redirect");

const legacyResponse = await fetchWithRetry(new URL(routes.legacy, origin));
const legacyHtml = await legacyResponse.text();
assert.match(legacyHtml, /\/tools\/typing\/bookkeys-app\//,
  "the legacy Bookkeys URL must remain a working compatibility redirect");

const appUrl = new URL(routes.app, origin);
const appResponse = await fetchWithRetry(appUrl);
assert.match(appResponse.headers.get("content-type") || "", /text\/html/i,
  "the application route must return HTML");
const appHtml = await appResponse.text();
assert.match(appHtml, /Type your way through the books you love/i,
  "the exported application must contain its server-rendered home interface");
assert.match(appHtml, /_next\//,
  "the exported application must reference its static Next.js assets");

const assetPaths = [...appHtml.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']*\/_next\/[^"']+)["'][^>]*>/gi)]
  .map((match) => match[1]);
const uniqueAssets = [...new Set(assetPaths)];
assert.ok(uniqueAssets.length > 0, "the application must reference at least one static asset");

for (const assetPath of uniqueAssets) {
  const assetUrl = new URL(assetPath, appUrl);
  const response = await fetchWithRetry(assetUrl, 3);
  const contentType = response.headers.get("content-type") || "";
  assert.ok(!/text\/html/i.test(contentType),
    `static asset must not fall through to an HTML page: ${assetUrl}`);
}

const mathUrl = new URL(routes.math, origin);
const mathResponse = await fetchWithRetry(mathUrl);
assert.match(mathResponse.headers.get("content-type") || "", /text\/html/i,
  "the Maths Trainer production route must return HTML");
const mathHtml = await mathResponse.text();
assert.match(mathHtml, /<title>Math Trainer — Limitless<\/title>/,
  "the Maths Trainer route must serve the application shell");
assert.match(mathHtml, /retention-review\.js/,
  "the deployed Maths Trainer shell must load its retention scheduler");

const retentionResponse = await fetchWithRetry(new URL(routes.mathRetention, origin));
assert.match(retentionResponse.headers.get("content-type") || "", /javascript/i,
  "the retention scheduler route must return JavaScript");
const retentionSource = await retentionResponse.text();
assert.match(retentionSource, /MathRetentionReview/,
  "the deployed retention scheduler must expose its browser API");

console.log(`Production smoke passed: Bookkeys routes/assets plus Maths Trainer HTML and retention scheduler.`);
