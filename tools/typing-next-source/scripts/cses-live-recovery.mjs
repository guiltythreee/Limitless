import assert from "node:assert/strict";
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const repoRoot = resolve(fileURLToPath(new URL("../../../", import.meta.url)));
const productionOrigin = process.env.LIMITLESS_CSES_LIVE_ORIGIN || "https://limitless.beyondthelimits.workers.dev";
const profileId = process.env.LIMITLESS_CSES_PROFILE_ID || "386335";
assert.match(profileId, /^\d+$/, "CSES profile ID must be numeric");
const productionUrl = new URL("/api/cses-profile/" + encodeURIComponent(profileId), productionOrigin);
const mime = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".mjs": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

const server = http.createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const relative = pathname === "/" ? "index.html" : pathname.endsWith("/") ? pathname.slice(1) + "index.html" : pathname.slice(1);
    const path = resolve(repoRoot, relative);
    if (path !== repoRoot && !path.startsWith(repoRoot + sep)) throw new Error("invalid path");
    const info = await stat(path);
    if (!info.isFile()) throw new Error("not a file");
    response.writeHead(200, {
      "content-type": mime[extname(path)] || "application/octet-stream",
      "cache-control": "no-store",
    });
    response.end(await readFile(path));
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
});

await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const localOrigin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
const savedAccounts = { codeforcesHandle: "Unwonted_contriver", csesUserId: profileId };
let csesAttempts = 0;
let codeforcesAttempts = 0;
let liveWorkerStatus = null;

try {
  const context = await browser.newContext();
  await context.addInitScript((saved) => {
    localStorage.setItem("limitless.competition.linked-accounts.v1", JSON.stringify(saved));
  }, savedAccounts);
  const page = await context.newPage();

  await page.route("https://codeforces.com/api/**", async (route) => {
    codeforcesAttempts += 1;
    await route.abort("internetdisconnected");
  });
  await page.route("**/api/cses-profile/" + profileId, async (route) => {
    csesAttempts += 1;
    if (csesAttempts === 1) {
      // Deterministically simulate the first network failure. The second
      // request must reach the real, read-only production Worker endpoint.
      await route.abort("internetdisconnected");
      return;
    }
    const upstream = await route.fetch({ url: productionUrl.toString(), timeout: 20000 });
    liveWorkerStatus = upstream.status();
    await route.fulfill({ response: upstream });
  });

  await page.goto(localOrigin + "/competition/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(
    () => document.getElementById("cses-link-state")?.textContent === "Profile saved · fetch unavailable",
    null,
    { timeout: 20000 },
  );
  assert.equal(csesAttempts, 1, "the initial simulated outage must produce exactly one CSES request");
  const codeforcesBeforeReconnect = codeforcesAttempts;

  await context.setOffline(true);
  await context.setOffline(false);
  await page.waitForFunction(
    () => document.getElementById("cses-link-state")?.textContent === "Profile verified",
    null,
    { timeout: 30000 },
  );

  assert.equal(csesAttempts, 2, "browser reconnect must issue exactly one CSES retry");
  assert.equal(liveWorkerStatus, 200, "the retry must receive HTTP 200 from the production Worker");
  assert.equal(codeforcesAttempts, codeforcesBeforeReconnect, "reconnect must not repeat Codeforces requests");
  assert.deepEqual(
    await page.evaluate(() => JSON.parse(localStorage.getItem("limitless.competition.linked-accounts.v1") || "{}")),
    savedAccounts,
    "live recovery must preserve the saved account settings",
  );
  assert.equal(
    await page.locator("#cses-profile-link").getAttribute("href"),
    "https://cses.fi/user/" + profileId,
    "the public CSES profile link must remain unchanged",
  );

  console.log("PASS live CSES reconnect: simulated first failure → browser offline/online → production Worker HTTP 200");
  console.log(JSON.stringify({ profileId, csesAttempts, codeforcesAttempts, liveWorkerStatus, savedAccountsPreserved: true }));
  await context.close();
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
