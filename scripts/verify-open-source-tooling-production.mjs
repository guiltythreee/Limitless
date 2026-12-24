import assert from "node:assert/strict";

const origin = process.env.LIMITLESS_PRODUCTION_ORIGIN || "https://limitless.beyondthelimits.workers.dev";
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const originHost = new URL(origin).hostname;
const isLoopbackOrigin = ["localhost", "127.0.0.1", "::1"].includes(originHost);
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};
const checks = [
  {
    path: "/tooling/labs/pyodide/index.html",
    type: /text\/html/i,
    markers: ["Probability Lab", "../lab.css", "./app.js", "Run simulation"],
  },
  {
    path: "/tooling/labs/pyodide/app.js",
    type: /javascript/i,
    markers: ['new Worker("./python-worker.js", { type: "module" })', "trialLabel.textContent", "#trials-value", "Preparing the local Python runtime"],
  },
  {
    path: "/tooling/labs/pyodide/python-worker.js",
    type: /javascript/i,
    markers: ["loadPyodide", "v314.0.8", "250000"],
  },
  {
    path: "/tooling/labs/jsxgraph/index.html",
    type: /text\/html/i,
    markers: ["Calculus Lab", "../lab.css", "./app.js", "jsxgraphcore.js"],
  },
  {
    path: "/tooling/labs/jsxgraph/app.js",
    type: /javascript/i,
    markers: ["JXG.JSXGraph.initBoard", "functiongraph", "#readout"],
  },
  {
    path: "/calculus/index.html",
    type: /text\/html/i,
    markers: ["jsxgraph-derivative-explorer", "/tooling/labs/jsxgraph/index.html"],
  },
  {
    path: "/tooling/labs/lab.css",
    type: /text\/css/i,
    markers: [".site-global-nav", ".workspace", "@media (max-width: 760px)", ':root[data-theme="dark"]', "--canvas: #101828"],
  },
  {
    path: "/site-theme.js",
    type: /javascript/i,
    markers: ["limitless.site.theme", "localStorage.getItem", "data-theme"],
  },
];

const courseChecks = [
  {
    path: "/probability/jupyterlite/lab/index.html",
    type: /text\/html/i,
    markers: [],
  },
  {
    path: "/probability/jupyterlite/files/01-probability-monte-carlo.ipynb",
    type: /json|octet-stream/i,
    markers: ["Monte Carlo lab: the law of large numbers", "Bernoulli(0.6)"],
  },
  {
    path: "/probability/jupyterlite/service-worker.js",
    type: /javascript/i,
    markers: ["enableCache", "CACHE"],
  },
];

async function fetchWithRetry(url, attempts = 8) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, { cache: "no-store", redirect: "follow", headers: versionHeaders });
      if (response.ok) return response;
      lastError = new Error(`HTTP ${response.status} for ${url}`);
    } catch (error) {
      lastError = error;
    }
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  throw lastError ?? new Error(`Could not fetch ${url}`);
}

for (const check of checks) {
  const url = new URL(check.path, origin);
  const response = await fetchWithRetry(url);
  assert.match(response.headers.get("content-type") || "", check.type,
    `Unexpected content type for ${url}`);
  const body = await response.text();
  for (const marker of check.markers) {
    assert.ok(body.includes(marker), `Missing expected content in ${url}: ${marker}`);
  }
  console.log(`Production lab asset verified: ${url.pathname}`);
}

const mediaChecks = [
  { path: "/probability/media/law-of-large-numbers.mp4", type: /video\/mp4/i, minimumBytes: 1000 },
  { path: "/probability/media/law-of-large-numbers-poster.webp", type: /image\/webp/i, minimumBytes: 1000 },
];

const courseMarkerUrl = new URL("/probability/jupyterlite/jupyter-lite.json", origin);
const courseMarkerResponse = await fetch(courseMarkerUrl, {
  cache: "no-store",
  redirect: "follow",
  headers: versionHeaders,
});
let publishedCourseAssetCount = 0;
if (courseMarkerResponse.status === 404) {
  console.log("Probability static export has not published the JupyterLite/Manim assets yet; deferring those production checks until the export deployment.");
} else {
  assert.ok(courseMarkerResponse.ok, "Could not probe the Probability export marker: HTTP " + courseMarkerResponse.status);
  assert.match(courseMarkerResponse.headers.get("content-type") || "", /application\/json/i,
    "Unexpected content type for " + courseMarkerUrl);
  const configText = await courseMarkerResponse.text();
  for (const marker of ["/probability/jupyterlite/", "enableServiceWorkerCache"]) {
    assert.ok(configText.includes(marker), "Missing expected JupyterLite configuration: " + marker);
  }
  console.log("Production course asset verified: " + courseMarkerUrl.pathname);

  for (const check of courseChecks) {
    const url = new URL(check.path, origin);
    const response = await fetchWithRetry(url);
    assert.match(response.headers.get("content-type") || "", check.type,
      "Unexpected content type for " + url);
    const body = await response.text();
    for (const marker of check.markers) {
      assert.ok(body.includes(marker), "Missing expected content in " + url + ": " + marker);
    }
    console.log("Production course asset verified: " + url.pathname);
  }

  for (const check of mediaChecks) {
    const url = new URL(check.path, origin);
    const response = await fetchWithRetry(url);
    assert.match(response.headers.get("content-type") || "", check.type,
      "Unexpected content type for " + url);
    const bytes = await response.arrayBuffer();
    assert.ok(bytes.byteLength >= check.minimumBytes,
      "Published media asset is unexpectedly small: " + url);
    console.log("Production media asset verified: " + url.pathname + " (" + bytes.byteLength + " bytes)");
  }
  publishedCourseAssetCount = courseChecks.length + mediaChecks.length + 1;
}

const sourceOnlyPaths = [
  "/tooling/labs/jupyterlite/requirements.txt",
  "/tooling/labs/jupyterlite/notebooks/01-probability-monte-carlo.ipynb",
  "/tooling/labs/manim/requirements.txt",
  "/tooling/labs/manim/scenes/law_of_large_numbers.py",
];

async function assertSourceNotPublished(path, attempts = 8) {
  const url = new URL(path, origin);
  let lastStatus = "no response";
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        cache: "no-store",
        redirect: "manual",
        headers: versionHeaders,
      });
      if (response.status === 403 || response.status === 404) {
        console.log(`Source workspace correctly excluded: ${url.pathname} (HTTP ${response.status})`);
        return;
      }
      lastStatus = `HTTP ${response.status}`;
    } catch (error) {
      lastStatus = error instanceof Error ? error.message : String(error);
    }
    if (attempt < attempts) await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  assert.fail(`Source workspace must not be publicly served: ${url.pathname}; last response ${lastStatus}`);
}

if (isLoopbackOrigin) {
  console.log("Skipping live source-exclusion HTTP probes against the repository-root local server; .assetsignore is checked separately and deployed production smoke verifies these paths.");
} else {
  for (const path of sourceOnlyPaths) {
    await assertSourceNotPublished(path);
  }
}

const verifiedSourcePathCount = isLoopbackOrigin ? 0 : sourceOnlyPaths.length;
console.log(`Open-source tooling production smoke passed: ${checks.length + publishedCourseAssetCount + verifiedSourcePathCount} routes/assets.`);
