import assert from "node:assert/strict";

const origin = new URL(process.env.BOOKKEYS_PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev");
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const workerVersionIdPattern = /^[0-9a-fA-F]{8}-(?:[0-9a-fA-F]{4}-){3}[0-9a-fA-F]{12}$/;
assert.match(workerVersionId || "", workerVersionIdPattern,
  "LIMITLESS_WORKER_VERSION_ID must be a valid deployed Worker version UUID; refusing an unpinned production smoke");
const versionHeaders = { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` };
const routes = { math: "/tools/math/", mathRetention: "/tools/math/retention-review.js" };

async function fetchWithRetry(url, attempts = 4) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", redirect: "follow", headers: versionHeaders });
      if (response.ok) return response;
      lastError = new Error(`HTTP ${response.status} for ${url}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < attempts) await new Promise(resolve => setTimeout(resolve, 1_000));
  }
  throw lastError ?? new Error(`Could not fetch ${url}`);
}

const shellUrl = new URL("/tools/typing/", origin);
const shellResponse = await fetchWithRetry(shellUrl);
assert.match(shellResponse.headers.get("content-type") || "", /text\/html/i);
const shellHtml = await shellResponse.text();
assert.match(shellHtml, /<iframe[^>]+src=["']bookkeys-legacy\.html["']/i,
  "the production shell must embed the preserved standalone reader");
assert.doesNotMatch(shellHtml, /<iframe[^>]+src=["']bookkeys-app\//i,
  "the unfinished React migration must not be the production reader");

const compatibilityUrl = new URL("/tools/typing/bookkeys.html", origin);
const compatibilityResponse = await fetchWithRetry(compatibilityUrl);
const compatibilityHtml = await compatibilityResponse.text();
assert.match(compatibilityHtml, /url=\/tools\/typing\/bookkeys-legacy\.html/i,
  "the compatibility route must redirect to the preserved reader");
assert.match(compatibilityHtml, /location\.replace\(["']\/tools\/typing\/bookkeys-legacy\.html["']\)/,
  "the compatibility route must provide a script fallback");

const legacyUrl = new URL("/tools/typing/bookkeys-legacy.html", origin);
const legacyResponse = await fetchWithRetry(legacyUrl);
assert.match(legacyResponse.headers.get("content-type") || "", /text\/html/i);
const legacyHtml = await legacyResponse.text();
for (const id of ["app", "openLibrary", "openLoader", "openSettings", "closeSettings", "shelfTabs", "pdfInput", "bookText"]) {
  assert.match(legacyHtml, new RegExp(`id=["']${id}["']`), `the deployed reader must include #${id}`);
}
assert.match(legacyHtml, /img-src 'self' data: blob:/i,
  "the preserved reader CSP must permit same-origin theme images");
assert.match(legacyHtml, /<script\b/i, "the preserved reader must include its standalone runtime");

const localAssets = new Set();
for (const match of shellHtml.matchAll(/<(?:script|link)\b[^>]*(?:src|href)=["']([^"']+)["'][^>]*>/gi)) {
  const asset = new URL(match[1], shellUrl);
  if (asset.origin === origin.origin && asset.pathname !== shellUrl.pathname) localAssets.add(asset.href);
}
assert.ok(localAssets.size > 0, "the production shell must reference its local theme and bridge assets");
for (const assetUrl of localAssets) {
  const response = await fetchWithRetry(assetUrl, 2);
  assert.ok(!/text\/html/i.test(response.headers.get("content-type") || ""),
    `a local Bookkeys shell asset must not fall through to HTML: ${assetUrl}`);
}

const mathUrl = new URL(routes.math, origin);
const mathResponse = await fetchWithRetry(mathUrl);
assert.match(mathResponse.headers.get("content-type") || "", /text\/html/i,
  "the deployed Maths Trainer route must return HTML");
const mathHtml = await mathResponse.text();
assert.match(mathHtml, /<title>Math Trainer — Limitless<\/title>/,
  "the deployed Maths Trainer route must serve the application shell");
assert.match(mathHtml, /retention-review\.js/,
  "the deployed Maths Trainer shell must load its retention scheduler");

const retentionResponse = await fetchWithRetry(new URL(routes.mathRetention, origin));
assert.match(retentionResponse.headers.get("content-type") || "", /javascript/i,
  "the retention scheduler route must return JavaScript");
const retentionSource = await retentionResponse.text();
assert.match(retentionSource, /MathRetentionReview/,
  "the retention scheduler must expose its browser API");

console.log("Production smoke passed: preserved Bookkeys reader plus Maths Trainer HTML and retention scheduler.");
