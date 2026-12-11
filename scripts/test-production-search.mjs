const endpoint = (process.env.LIMITLESS_PRODUCTION_URL || "https://limitless.beyondthelimits.workers.dev").replace(/\\/$/, "") + "/search-index.json";
const requiredTerms = ["probability", "metallurgy", "logical reasoning", "quant trading", "lectern", "monte"];
const requiredCategories = ["Probability", "Metallurgy", "Logical Reasoning", "Quant Trading"];
let lastError;
for (let attempt = 1; attempt <= 8; attempt++) {
  try {
    const response = await fetch(endpoint, {
      headers: { "Accept": "application/json", "Cache-Control": "no-cache" },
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
    for (const item of index.documents) {
      if (!item.title || !item.url || !item.url.startsWith("/") || item.url.startsWith("//")) {
        throw new Error("Invalid production search document: " + JSON.stringify(item));
      }
    }
    console.log("Production search index verified: " + index.documents.length + " documents; required topics and categories present.");
    process.exit(0);
  } catch (error) {
    lastError = error;
    console.warn("Production search check attempt " + attempt + "/8 failed: " + error.message);
    if (attempt < 8) await new Promise((resolve) => setTimeout(resolve, 5000));
  }
}
throw new Error("Production search index verification failed: " + lastError?.message);
