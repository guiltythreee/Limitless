import assert from "node:assert/strict";

const server = (process.env.APPIUM_SERVER_URL || "http://127.0.0.1:4723").replace(/\/+$/, "");
const baseUrl = process.env.LECTERN_BASE_URL;
const platform = (process.env.APPIUM_PLATFORM || "Android").toLowerCase();
const deviceName = process.env.APPIUM_DEVICE_NAME;
if (!baseUrl || !deviceName) {
  throw new Error("Set LECTERN_BASE_URL and APPIUM_DEVICE_NAME. See tools/lectern/mobile/README.md.");
}
if (!["android", "ios"].includes(platform)) throw new Error("APPIUM_PLATFORM must be Android or iOS.");

async function request(path, method = "GET", body) {
  const response = await fetch(server + path, {
    method,
    headers: body ? { "content-type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.value?.error) {
    throw new Error(payload.value?.message || payload.message || ("Appium " + method + " " + path + " failed (" + response.status + ")."));
  }
  return payload;
}

const capabilities = {
  platformName: platform === "ios" ? "iOS" : "Android",
  browserName: platform === "ios" ? "Safari" : "Chrome",
  "appium:automationName": platform === "ios" ? "XCUITest" : "UiAutomator2",
  "appium:deviceName": deviceName,
  "appium:newCommandTimeout": 120,
};
if (process.env.APPIUM_UDID) capabilities["appium:udid"] = process.env.APPIUM_UDID;
if (process.env.APPIUM_PLATFORM_VERSION) capabilities["appium:platformVersion"] = process.env.APPIUM_PLATFORM_VERSION;
if (platform === "android") capabilities["appium:chromedriverAutodownload"] = true;

let sessionId;
try {
  await request("/status");
  const sessionPayload = await request("/session", "POST", { capabilities: { alwaysMatch: capabilities, firstMatch: [{}] } });
  sessionId = sessionPayload.sessionId || sessionPayload.value?.sessionId;
  if (!sessionId) throw new Error("Appium did not return a WebDriver session ID.");

  const command = async (method, path, body) => {
    const payload = await request("/session/" + sessionId + path, method, body);
    return payload.value;
  };
  const evaluate = script => command("POST", "/execute/sync", { script, args: [] });

  await command("POST", "/url", { url: baseUrl });
  const snapshotScript = [
    "return {",
    " title: document.title,",
    " appMounted: !!document.querySelector('#app'),",
    " status: document.querySelector('#lectern-offline-status')?.textContent || '',",
    " width: document.documentElement.clientWidth,",
    " scrollWidth: document.documentElement.scrollWidth,",
    " serviceWorkerSupported: 'serviceWorker' in navigator,",
    " storageSupported: !!navigator.storage",
    "};"
  ].join("\n");
  const deadline = Date.now() + 45_000;
  let snapshot;
  while (Date.now() < deadline) {
    snapshot = await evaluate(snapshotScript);
    if (snapshot.appMounted && snapshot.status.includes("Lectern app ready offline")) break;
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  assert.ok(snapshot?.appMounted, "Lectern must mount on the real mobile browser.");
  assert.ok(snapshot.serviceWorkerSupported, "The mobile browser must support the Lectern offline app shell.");
  assert.ok(snapshot.status.includes("Lectern app ready offline"), "The application shell must finish caching before the offline test.");
  assert.ok(snapshot.scrollWidth <= snapshot.width + 1, "The mobile app shell must not overflow horizontally.");

  const evaluateAsync = script => command("POST", "/execute/async", { script, args: [] });
  const storageScript = [
    "const done = arguments[arguments.length - 1];",
    "(async () => {",
    " const estimate = navigator.storage?.estimate ? await navigator.storage.estimate() : null;",
    " const persisted = navigator.storage?.persisted ? await navigator.storage.persisted() : null;",
    " const registration = await navigator.serviceWorker.getRegistration('./');",
    " const cacheNames = await caches.keys();",
    " const urls = [];",
    " for (const name of cacheNames) { const cache = await caches.open(name); for (const request of await cache.keys()) urls.push(request.url); }",
    " return { usage: estimate?.usage ?? null, quota: estimate?.quota ?? null, persisted, serviceWorkerActive: !!registration?.active,",
    "   cachedBookFiles: urls.filter(url => /\\.(?:pdf|epub)$/i.test(new URL(url).pathname)) };",
    "})().then(done).catch(error => done({ error: error.message }));"
  ].join("\n");
  const storage = await evaluateAsync(storageScript);
  assert.ok(storage.serviceWorkerActive, "The mobile browser must activate the offline app worker.");
  assert.deepEqual(storage.cachedBookFiles, [], "The offline cache must never contain user PDF/EPUB files.");

  process.stdout.write(JSON.stringify({
    result: "passed",
    platform: platform === "ios" ? "iOS Safari" : "Android Chrome",
    deviceName,
    appShell: "ready offline",
    horizontalOverflow: false,
    serviceWorkerActive: storage.serviceWorkerActive,
    storageUsageBytes: storage.usage,
    storageQuotaBytes: storage.quota,
    persistentStorageGranted: storage.persisted,
    cachedUserBookFiles: storage.cachedBookFiles.length,
    note: "This smoke test validates the mobile browser shell and storage boundary. Complete the manual EPUB/PDF workflow in README.md on the same device."
  }, null, 2) + "\n");
} finally {
  if (sessionId) await request("/session/" + sessionId, "DELETE").catch(() => {});
}
