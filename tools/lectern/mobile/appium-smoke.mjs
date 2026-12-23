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
let cleanupScript;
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
    "   cachedBookFiles: urls.filter(url => /\.(?:pdf|epub)$/i.test(new URL(url).pathname)) };",
    "})().then(done).catch(error => done({ error: error.message }));"
  ].join("\n");
  const storage = await evaluateAsync(storageScript);
  assert.ok(storage.serviceWorkerActive, "The mobile browser must activate the offline app worker.");
  assert.deepEqual(storage.cachedBookFiles, [], "The offline cache must never contain user PDF/EPUB files.");


  const waitFor = async (description, check, timeoutMs = 20_000) => {
    const deadline = Date.now() + timeoutMs;
    let lastValue;
    while (Date.now() < deadline) {
      lastValue = await check();
      if (lastValue) return lastValue;
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    throw new Error("Timed out waiting for " + description + ". Last value: " + JSON.stringify(lastValue));
  };

  const mobileFixtureTitle = 'Lectern Mobile EPUB ' + Date.now().toString(36);
  cleanupScript = [
    "const done = arguments[arguments.length - 1];",
    "(async () => {",
    " const title = " + JSON.stringify(mobileFixtureTitle) + ";",
    " const exists = () => JSON.parse(localStorage.getItem('limitless.bookTracker.v1') || '{}').books?.some(book => String(book.outline || '').startsWith('# ' + title));",
    " if (!exists()) return { removed: true, alreadyAbsent: true };",
    " window.confirm = () => true;",
    " let currentTitle = document.querySelector('.bt-book h2')?.textContent || '';",
    " if (currentTitle !== title) { const tab = Array.from(document.querySelectorAll('.bt-tabs button')).find(button => button.textContent.trim() === title); if (!tab) throw new Error('Could not safely select the temporary EPUB fixture for cleanup.'); tab.click(); await new Promise(resolve => setTimeout(resolve, 250)); currentTitle = document.querySelector('.bt-book h2')?.textContent || ''; }",
    " if (currentTitle !== title) throw new Error('Refusing to delete a book other than the temporary EPUB fixture.');",
    " const edit = Array.from(document.querySelectorAll('.bt-book button')).find(button => button.textContent.trim() === 'Edit outline');",
    " if (!edit) throw new Error('Could not open the temporary EPUB fixture outline for cleanup.');",
    " edit.click();",
    " await new Promise(resolve => setTimeout(resolve, 250));",
    " const remove = Array.from(document.querySelectorAll('.bt-form button')).find(button => button.textContent.trim() === 'Delete book');",
    " if (!remove) throw new Error('Could not open the test book deletion action.');",
    " remove.click();",
    " const deadline = Date.now() + 15000;",
    " while (Date.now() < deadline) { if (!exists()) return { removed: true }; await new Promise(resolve => setTimeout(resolve, 200)); }",
    " throw new Error('The temporary mobile EPUB fixture remained in the local library.');",
    "})().then(done).catch(error => done({ error: error.message }));"
  ].join('\\n');

  const fixtureScript = [
    "const done = arguments[arguments.length - 1];",
    "(async () => {",
    " const zip = new JSZip();",
    " zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' });",
    " zip.file('META-INF/container.xml', '<?xml version=\"1.0\"?><container xmlns=\"urn:oasis:names:tc:opendocument:xmlns:container\" version=\"1.0\"><rootfiles><rootfile full-path=\"OEBPS/content.opf\" media-type=\"application/oebps-package+xml\"/></rootfiles></container>');",
    " zip.file('OEBPS/content.opf', '<?xml version=\"1.0\"?><package xmlns=\"http://www.idpf.org/2007/opf\" xmlns:dc=\"http://purl.org/dc/elements/1.1/\" version=\"3.0\" unique-identifier=\"book-id\"><metadata><dc:identifier id=\"book-id\">urn:uuid:lectern-mobile-fixture</dc:identifier><dc:title>" + mobileFixtureTitle + "</dc:title><dc:language>en</dc:language></metadata><manifest><item id=\"nav\" href=\"nav.xhtml\" media-type=\"application/xhtml+xml\" properties=\"nav\"/><item id=\"cover\" href=\"cover.xhtml\" media-type=\"application/xhtml+xml\"/><item id=\"one\" href=\"chapter-one.xhtml\" media-type=\"application/xhtml+xml\"/><item id=\"two\" href=\"chapter-two.xhtml\" media-type=\"application/xhtml+xml\"/><item id=\"notes\" href=\"notes.xhtml\" media-type=\"application/xhtml+xml\"/><item id=\"css\" href=\"styles/book.css\" media-type=\"text/css\"/><item id=\"image-one\" href=\"images/one.svg\" media-type=\"image/svg+xml\"/><item id=\"image-two\" href=\"images/two.svg\" media-type=\"image/svg+xml\"/></manifest><spine><itemref idref=\"cover\" linear=\"no\"/><itemref idref=\"one\"/><itemref idref=\"two\"/></spine></package>');",
    " zip.file('OEBPS/nav.xhtml', '<?xml version=\"1.0\"?><html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:epub=\"http://www.idpf.org/2007/ops\"><body><nav epub:type=\"toc\"><ol><li><a href=\"chapter-one.xhtml\">Chapter One</a></li><li><a href=\"chapter-two.xhtml\">Chapter Two</a></li></ol></nav></body></html>');",
    " zip.file('OEBPS/cover.xhtml', '<html xmlns=\"http://www.w3.org/1999/xhtml\"><body><h1>Cover</h1></body></html>');",
    " zip.file('OEBPS/chapter-one.xhtml', '<html xmlns=\"http://www.w3.org/1999/xhtml\"><head><title>Chapter One</title><link rel=\"stylesheet\" href=\"styles/book.css\"/></head><body><h1>Chapter One</h1><p id=\"mobile-one\">First chapter text for the mobile EPUB split acceptance.</p><a href=\"notes.xhtml#footnote\">Footnote</a><img src=\"images/one.svg\" alt=\"One\"/></body></html>');",
    " zip.file('OEBPS/chapter-two.xhtml', '<html xmlns=\"http://www.w3.org/1999/xhtml\"><head><title>Chapter Two</title><link rel=\"stylesheet\" href=\"styles/book.css\"/></head><body><h1>Chapter Two</h1><p id=\"mobile-two\">Second chapter text for the mobile EPUB split acceptance.</p><img src=\"images/two.svg\" alt=\"Two\"/></body></html>');",
    " zip.file('OEBPS/notes.xhtml', '<html xmlns=\"http://www.w3.org/1999/xhtml\"><body><p id=\"footnote\">Linked footnote resource.</p></body></html>');",
    " zip.file('OEBPS/styles/book.css', 'body { font-family: serif; }');",
    " zip.file('OEBPS/images/one.svg', '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><circle cx=\"5\" cy=\"5\" r=\"4\"/></svg>');",
    " zip.file('OEBPS/images/two.svg', '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><rect x=\"1\" y=\"1\" width=\"8\" height=\"8\"/></svg>');",
    " const bytes = await zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE' });",
    " window.__lecternMobileOriginalBytes = Array.from(bytes);",
    " window.__lecternMobileFixtureTitle = " + JSON.stringify(mobileFixtureTitle) + ";",
    " const file = new File([bytes], 'lectern-mobile-fixture.epub', { type: 'application/epub+zip' });",
    " const input = document.querySelector('.bt-form input[type=file]');",
    " if (!input) throw new Error('Lectern EPUB file input is not mounted.');",
    " const transfer = new DataTransfer(); transfer.items.add(file); input.files = transfer.files;",
    " input.dispatchEvent(new Event('change', { bubbles: true }));",
    " return { bytes: bytes.length };",
    "})().then(done).catch(error => done({ error: error.message }));"
  ].join("\\n");
  const fixtureResult = await evaluateAsync(fixtureScript);
  if (fixtureResult?.error) throw new Error("Could not create the on-device EPUB fixture: " + fixtureResult.error);

  await waitFor("EPUB import and TOC detection", async () => {
    const status = await evaluate("return document.querySelector('.bt-hint')?.textContent || '';");
    return status.includes("Found 2 EPUB chapters") ? status : null;
  });
  const outline = await evaluate("return document.querySelector('textarea.bt-outline')?.value || '';");
  assert.ok(outline.includes("Chapter One") && outline.includes("Chapter Two"), "mobile EPUB import must expose both TOC chapters");

  const clickXpath = async xpath => {
    const payload = await command("POST", "/element", { using: "xpath", value: xpath });
    const elementId = payload["element-6066-11e4-a52e-4f735466cecf"] || payload.ELEMENT;
    if (!elementId) throw new Error("Mobile browser could not locate: " + xpath);
    await command("POST", "/element/" + elementId + "/click");
  };
  await clickXpath("//button[normalize-space(.)='Add book']");
  await waitFor("imported EPUB book view", async () => {
    const title = await evaluate("return document.querySelector('.bt-book h2')?.textContent || '';");
    return title === mobileFixtureTitle ? title : null;
  });
  await clickXpath("//button[normalize-space(.)='Split chapters into EPUBs']");
  await waitFor("EPUB chapter review panel", async () => {
    const count = await evaluate("return document.querySelectorAll('.bt-split-panel .bt-split-row').length;");
    return count === 2 ? count : null;
  });
  const reviewedTitles = await evaluate("return Array.from(document.querySelectorAll('.bt-split-panel .bt-split-row input[type=text]')).map(input => input.value);");
  assert.deepEqual(reviewedTitles, ["Chapter One", "Chapter Two"], "mobile chapter review must retain native TOC labels");
  const mobileWidth = await evaluate("return { width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth };");
  assert.ok(mobileWidth.scrollWidth <= mobileWidth.width + 1, "EPUB chapter review must not overflow the mobile viewport");

  await evaluateAsync([
    "const done = arguments[arguments.length - 1];",
    "try {",
    " const nativeCreate = URL.createObjectURL.bind(URL);",
    " const nativeClick = HTMLAnchorElement.prototype.click;",
    " window.__lecternDownloadMap = new Map();",
    " URL.createObjectURL = blob => { const url = nativeCreate(blob); window.__lecternDownloadMap.set(url, blob); return url; };",
    " HTMLAnchorElement.prototype.click = function() {",
    "   if (this.download && window.__lecternDownloadMap.has(this.href)) { window.__lecternLastDownload = window.__lecternDownloadMap.get(this.href); return; }",
    "   return nativeClick.call(this);",
    " };",
    " done({ ready: true });",
    "} catch (error) { done({ error: error.message }); }"
  ].join("\\n"));
  await clickXpath("//section[contains(@class,'bt-split-panel')]//button[normalize-space(.)='Download chapter EPUBs (ZIP)']");
  await waitFor("chapter EPUB ZIP generation", async () => await evaluate("return window.__lecternLastDownload ? 'ready' : null;"), 30_000);

  const exported = await evaluateAsync([
    "const done = arguments[arguments.length - 1];",
    "(async () => {",
    " const archive = await JSZip.loadAsync(window.__lecternLastDownload);",
    " const names = Object.keys(archive.files).filter(name => name.endsWith('.epub')).sort();",
    " if (names.length !== 2) throw new Error('Expected two chapter EPUBs, got ' + names.length + '.');",
    " const results = [];",
    " for (let index = 0; index < names.length; index++) {",
    "   const bytes = await archive.file(names[index]).async('uint8array');",
    "   const epub = await JSZip.loadAsync(bytes);",
    "   const fileNames = Object.keys(epub.files).filter(name => !epub.files[name].dir);",
    "   if (fileNames[0] !== 'mimetype' || await epub.file('mimetype').async('string') !== 'application/epub+zip') throw new Error('Invalid EPUB mimetype packaging.');",
    "   const opf = new DOMParser().parseFromString(await epub.file('OEBPS/content.opf').async('string'), 'application/xml');",
    "   const spine = opf.getElementsByTagNameNS('*', 'spine')[0];",
    "   const refs = Array.from(spine.children).filter(node => node.localName.toLowerCase() === 'itemref').map(node => node.getAttribute('idref'));",
    "   const expectedId = index === 0 ? 'one' : 'two';",
    "   if (refs.length !== 1 || refs[0] !== expectedId) throw new Error('Chapter EPUB has the wrong spine selection: ' + refs.join(','));",
    "   const nav = new DOMParser().parseFromString(await epub.file('OEBPS/nav.xhtml').async('string'), 'application/xml');",
    "   const links = Array.from(nav.getElementsByTagNameNS('*', 'a')).map(node => node.getAttribute('href'));",
    "   const expectedHref = index === 0 ? 'chapter-one.xhtml' : 'chapter-two.xhtml';",
    "   if (links.length !== 1 || links[0] !== expectedHref) throw new Error('Chapter EPUB navigation was not filtered correctly.');",
    "   if (!epub.file('OEBPS/styles/book.css') || !epub.file(index === 0 ? 'OEBPS/images/one.svg' : 'OEBPS/images/two.svg')) throw new Error('Chapter EPUB is missing a referenced local resource.');",
    "   if (index === 0 && !epub.file('OEBPS/notes.xhtml')) throw new Error('Linked auxiliary footnote content was not retained.');",
    "   const book = window.ePub(undefined, { replacements: 'none' });",
    "   await book.open(bytes.slice().buffer); await book.opened;",
    "   const reopenedSpineCount = book.spine.spineItems.length; book.destroy();",
    "   if (reopenedSpineCount !== 1) throw new Error('Exported EPUB did not reopen with one chapter spine item.');",
    "   results.push({ name: names[index], spine: refs[0], resourcesPreserved: true, reopened: true });",
    " }",
    " const db = await new Promise((resolve, reject) => { const request = indexedDB.open('lectern'); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });",
    " const records = await new Promise((resolve, reject) => { const request = db.transaction('files', 'readonly').objectStore('files').getAll(); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });",
    " db.close();",
    " const state = JSON.parse(localStorage.getItem('limitless.bookTracker.v1') || '{}');",
    " const testBook = state.books?.find(book => String(book.outline || '').startsWith('# ' + window.__lecternMobileFixtureTitle));",
    " if (!testBook) throw new Error('The temporary EPUB book is missing from the saved library.');",
    " const savedRecord = records.find(record => record.bookId === testBook.id);",
    " const saved = savedRecord?.data instanceof ArrayBuffer ? Array.from(new Uint8Array(savedRecord.data)) : Array.from(savedRecord?.data || []);",
    " if (JSON.stringify(saved) !== JSON.stringify(window.__lecternMobileOriginalBytes)) throw new Error('Original EPUB bytes changed during chapter export.');",
    " if (testBook.outline !== " + JSON.stringify(outline) + ") throw new Error('The original reading outline changed during export.');",
    " return { count: results.length, files: results, originalBytesPreserved: true };",
    "})().then(done).catch(error => done({ error: error.message }));"
  ].join("\\n"));
  if (exported?.error) throw new Error("Mobile EPUB chapter export validation failed: " + exported.error);

  const cleanupResult = await evaluateAsync(cleanupScript);
  if (cleanupResult?.error || !cleanupResult?.removed) throw new Error('Could not remove the temporary mobile EPUB fixture: ' + (cleanupResult?.error || 'unknown cleanup result'));
  cleanupScript = null;
  const mobileResult = {
    chapterExports: exported.count,
    syntheticBookRemoved: true,
    outputs: exported.files,
    originalEpubPreserved: exported.originalBytesPreserved,
    mobileViewportWidth: mobileWidth.width,
    mobileViewportScrollWidth: mobileWidth.scrollWidth
  };

  process.stdout.write(JSON.stringify({
    mobileEpubChapterSplitting: mobileResult,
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
    note: "The synthetic EPUB is injected through the browser File API; use the manual checklist to validate the operating-system file picker."
  }, null, 2) + "\n");
} finally {
  if (sessionId && cleanupScript) {
    const cleanup = await request("/session/" + sessionId + "/execute/async", "POST", { script: cleanupScript, args: [] }).catch(error => ({ value: { error: String(error) } }));
    if (cleanup.value?.error) process.stderr.write("Mobile EPUB fixture cleanup warning: " + cleanup.value.error + "\n");
  }
  if (sessionId) await request("/session/" + sessionId, "DELETE").catch(() => {});
}
