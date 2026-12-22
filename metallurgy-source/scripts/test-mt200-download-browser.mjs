import test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const outRoot = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    pathname = pathname.replace(/^\/metallurgy(?=\/|$)/, "") || "/";
    let file = resolve(outRoot, "." + pathname);
    if (file !== outRoot && !file.startsWith(outRoot + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
});

test("MT200 papers open in-app and retain optional offline paper and solution downloads", async () => {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(origin + "/metallurgy/mt200/", { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Practice papers" }).waitFor();

  for (const [index, id] of ["I", "II", "III", "IV"].entries()) {
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
    const paperLink = page.getByRole("link", { name: "Download paper (.txt)", exact: true }).nth(index);
    const solutionLink = page.getByRole("link", { name: "Download solutions (.txt)", exact: true }).nth(index);
    assert.equal(await paperLink.getAttribute("download"), `MT200-Paper-${id}.txt`);
    assert.equal(await solutionLink.getAttribute("download"), `MT200-Paper-${id}-Model-Solutions.txt`);
    for (const link of [paperLink, solutionLink]) {
      const href = await link.getAttribute("href");
      const response = await page.request.get(new URL(href, origin).href);
      assert.equal(response.status(), 200, `Paper ${id} offline copy must be published`);
      assert.ok((await response.text()).length > 1000, `Paper ${id} offline copy must contain substantive content`);
    }
  }

  await page.getByRole("link", { name: "Start paper" }).first().click();
  await page.getByRole("heading", { name: "Practice Paper I", exact: true }).waitFor();

  for (const id of ["I", "II", "III", "IV"]) {
    if (id !== "I") await page.getByRole("button", { name: "Paper " + id, exact: true }).click();
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
    const paperDownload = page.getByRole("link", { name: "Download paper (.txt)", exact: true });
    const solutionDownload = page.getByRole("link", { name: "Download model solutions (.txt)", exact: true });
    assert.equal(await paperDownload.getAttribute("download"), `MT200-Paper-${id}.txt`);
    assert.equal(await solutionDownload.getAttribute("download"), `MT200-Paper-${id}-Model-Solutions.txt`);
    assert.match(await paperDownload.getAttribute("href"), new RegExp(`paper-${id.toLowerCase()}\\.txtimport test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const outRoot = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    pathname = pathname.replace(/^\/metallurgy(?=\/|$)/, "") || "/";
    let file = resolve(outRoot, "." + pathname);
    if (file !== outRoot && !file.startsWith(outRoot + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
});

test("MT200 papers open in-app and retain optional offline paper and solution downloads", async () => {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(origin + "/metallurgy/mt200/", { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Practice papers" }).waitFor();

  for (const [index, id] of ["I", "II", "III", "IV"].entries()) {
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
    const paperLink = page.getByRole("link", { name: "Download paper (.txt)", exact: true }).nth(index);
    const solutionLink = page.getByRole("link", { name: "Download solutions (.txt)", exact: true }).nth(index);
    assert.equal(await paperLink.getAttribute("download"), `MT200-Paper-${id}.txt`);
    assert.equal(await solutionLink.getAttribute("download"), `MT200-Paper-${id}-Model-Solutions.txt`);
    for (const link of [paperLink, solutionLink]) {
      const href = await link.getAttribute("href");
      const response = await page.request.get(new URL(href, origin).href);
      assert.equal(response.status(), 200, `Paper ${id} offline copy must be published`);
      assert.ok((await response.text()).length > 1000, `Paper ${id} offline copy must contain substantive content`);
    }
  }

  await page.getByRole("link", { name: "Start paper" }).first().click();
  await page.getByRole("heading", { name: "Practice Paper I", exact: true }).waitFor();

  for (const id of ["I", "II", "III", "IV"]) {
    if (id !== "I") await page.getByRole("button", { name: "Paper " + id, exact: true }).click();
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
));
    assert.match(await solutionDownload.getAttribute("href"), new RegExp(`paper-${id.toLowerCase()}\\.txtimport test, { after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../tooling/web-quality/package.json", import.meta.url));
const { chromium } = require("playwright");
const outRoot = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2"
};

const server = createServer(async (request, response) => {
  try {
    let pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
    pathname = pathname.replace(/^\/metallurgy(?=\/|$)/, "") || "/";
    let file = resolve(outRoot, "." + pathname);
    if (file !== outRoot && !file.startsWith(outRoot + sep)) {
      response.writeHead(403).end("Forbidden");
      return;
    }
    const info = await stat(file);
    if (info.isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "content-type": mime[extname(file)] || "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("Not found");
  }
});
await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const origin = "http://127.0.0.1:" + server.address().port;
const browser = await chromium.launch({ headless: true });
after(async () => {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
});

test("MT200 papers open in-app and retain optional offline paper and solution downloads", async () => {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(origin + "/metallurgy/mt200/", { waitUntil: "domcontentloaded" });
  await page.getByRole("heading", { name: "Practice papers" }).waitFor();

  for (const [index, id] of ["I", "II", "III", "IV"].entries()) {
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
    const paperLink = page.getByRole("link", { name: "Download paper (.txt)", exact: true }).nth(index);
    const solutionLink = page.getByRole("link", { name: "Download solutions (.txt)", exact: true }).nth(index);
    assert.equal(await paperLink.getAttribute("download"), `MT200-Paper-${id}.txt`);
    assert.equal(await solutionLink.getAttribute("download"), `MT200-Paper-${id}-Model-Solutions.txt`);
    for (const link of [paperLink, solutionLink]) {
      const href = await link.getAttribute("href");
      const response = await page.request.get(new URL(href, origin).href);
      assert.equal(response.status(), 200, `Paper ${id} offline copy must be published`);
      assert.ok((await response.text()).length > 1000, `Paper ${id} offline copy must contain substantive content`);
    }
  }

  await page.getByRole("link", { name: "Start paper" }).first().click();
  await page.getByRole("heading", { name: "Practice Paper I", exact: true }).waitFor();

  for (const id of ["I", "II", "III", "IV"]) {
    if (id !== "I") await page.getByRole("button", { name: "Paper " + id, exact: true }).click();
    await page.getByRole("heading", { name: "Practice Paper " + id, exact: true }).waitFor();
));
    await page.getByRole("button", { name: "Reveal model solution" }).click();
    await page.getByRole("heading", { name: /Model solution ·/ }).waitFor();
    await page.getByRole("button", { name: "View complete marking scheme" }).click();
    await page.getByRole("heading", { name: "Complete marking scheme · Paper " + id }).waitFor();
  }

  assert.deepEqual(pageErrors, [], "The in-app paper and solution viewer should not introduce browser page errors.");
  await page.close();
});
