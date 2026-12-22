const productionBase = (process.env.LIMITLESS_PRODUCTION_URL || "https://limitless.beyondthelimits.workers.dev").replace(/\/$/, "");
const workerVersionId = process.env.LIMITLESS_WORKER_VERSION_ID;
const versionHeaders = workerVersionId
  ? { "Cloudflare-Workers-Version-Overrides": `limitless="${workerVersionId}"` }
  : {};
const endpoint = productionBase + "/search-index.json";
const requiredTerms = ["probability", "metallurgy", "logical reasoning", "quant trading", "lectern", "monte", "computer science", "icpc"];
const requiredCategories = ["Probability", "Metallurgy", "Logical Reasoning", "Quant Trading", "Computer Science"];
let lastError;
for (let attempt = 1; attempt <= 8; attempt++) {
  try {
    const response = await fetch(endpoint, {
      headers: { ...versionHeaders, "Accept": "application/json", "Cache-Control": "no-cache" },
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const type = response.headers.get("content-type") || "";
    if (!type.toLowerCase().includes("json")) throw new Error("Unexpected content type: " + type);
    const index = await response.json();
    if (!Array.isArray(index.documents) || index.documents.length < 40) {
      throw new Error("Missing or incomplete documents array");
    }
    const corpus = index.documents.map((item) =>
      [item.title, item.category, item.content, ...(item.topics || [])].join(" ")
    ).join(" ").toLowerCase();
    for (const term of requiredTerms) {
      if (!corpus.includes(term)) throw new Error("Production index is missing search coverage: " + term);
    }
    const categories = new Set(index.documents.map((item) => item.category));
    for (const category of requiredCategories) {
      if (!categories.has(category)) throw new Error("Production index is missing category: " + category);
    }
    const cpLessons = [
      "Problem modelling and algorithm selection",
      "Correctness proofs and invariants",
      "Debugging, stress testing and differential testing",
      "Contest strategy and systematic upsolving",
      "Three people, one computer",
      "Full-team simulations and readiness"
    ];
    const cpCorpus = index.documents.map((item) =>
      [item.title, item.category, item.content, ...(item.topics || [])].join(" ")
    ).join(" ").toLowerCase();
    for (const lesson of cpLessons) {
      if (!cpCorpus.includes(lesson.toLowerCase())) {
        throw new Error("Production search index is missing CP/ICPC lesson: " + lesson);
      }
    }
    const cpPage = index.documents.find((item) => item.source === "codeforces-red/index.html")
      || index.documents.find((item) => item.url?.replace(/\/$/, "") === "/codeforces-red");
    if (!cpPage || !String(cpPage.content || "").toLowerCase().includes("icpc")) {
      const candidates = index.documents
        .filter((item) => item.source?.includes("codeforces-red") || item.url?.includes("codeforces-red"))
        .map((item) => ({ source: item.source, url: item.url, title: item.title }));
      throw new Error("Production search index is missing the Competitive Programming page: " + JSON.stringify(candidates));
    }

    const cpResponse = await fetch(productionBase + "/codeforces-red/", {
      headers: { ...versionHeaders, "Accept": "text/html", "Cache-Control": "no-cache" },
      signal: AbortSignal.timeout(15000)
    });
    if (!cpResponse.ok) throw new Error("Competitive Programming production route returned HTTP " + cpResponse.status);
    const cpHtml = await cpResponse.text();
    for (const marker of [
      '<title>Road to Codeforces Red | Limitless</title>',
      'aria-label="Main navigation"',
      'id="cf-icpc-view"',
      'data-cf-view="icpc"',
      'id="icpc-stage-list"',
      'id="icpc-team-problem-solving"',
      'id="icpc-team-simulation"',
      'id="icpc-progress-label"',
      "0 / 25 complete",
      "icpc-regional.js"
    ]) {
      if (!cpHtml.includes(marker)) throw new Error("Production CP/ICPC route is missing: " + marker);
    }

    const controllerResponse = await fetch(productionBase + "/codeforces-red/icpc-regional.js", {
      headers: { ...versionHeaders, "Accept": "text/javascript", "Cache-Control": "no-cache" },
      signal: AbortSignal.timeout(15000)
    });
    if (!controllerResponse.ok) throw new Error("ICPC controller returned HTTP " + controllerResponse.status);
    const controller = await controllerResponse.text();
    if (!controller.includes("limitless.competition.regional-qualification.v1") || !controller.includes("icpcTeam")) {
      throw new Error("Production ICPC controller is not using the existing shared Regional Qualification record.");
    }

    const metallurgyResponse = await fetch(productionBase + "/metallurgy/career-pathways/", {
      headers: { ...versionHeaders, "Accept": "text/html", "Cache-Control": "no-cache" },
      signal: AbortSignal.timeout(15000)
    });
    if (!metallurgyResponse.ok) {
      throw new Error("Metallurgy Career Pathways production route returned HTTP " + metallurgyResponse.status);
    }
    const metallurgyHtml = await metallurgyResponse.text();
    for (const marker of [
      "Build a career around materials.",
      "DAE / BARC",
      "DRDO",
      "PSU / INDUSTRY",
      "M.TECH / PhD",
      "Phase-transformation kinetics from published data",
      "Open tools and data to start with",
      "31 July 2027",
      "GATE 2027",
      'href="../../mathematics/"',
      'href="../../quant-trading/"'
    ]) {
      if (!metallurgyHtml.includes(marker)) {
        throw new Error("Metallurgy Career Pathways production route is missing: " + marker);
      }
    }

    for (const item of index.documents) {
      if (!item.title || !item.url || !item.url.startsWith("/") || item.url.startsWith("//")) {
        throw new Error("Invalid production search document: " + JSON.stringify(item));
      }
    }
    console.log("Production search index verified: " + index.documents.length + " documents; six CP/ICPC lessons searchable; production route and shared checklist controller reachable.");
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.warn("Production search check attempt " + attempt + "/8 failed: " + error.message);
    if (attempt < 8) await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
throw new Error("Production search index verification failed: " + lastError?.message);
