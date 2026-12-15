const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";
let runtimePromise;

async function getRuntime() {
  if (!runtimePromise) {
    importScripts(PYODIDE_BASE + "pyodide.js");
    runtimePromise = loadPyodide({ indexURL: PYODIDE_BASE });
  }
  return runtimePromise;
}
self.addEventListener("message", async ({ data }) => {
  if (data?.type !== "run") return;
  const count = Number(data.trials);
  if (!Number.isSafeInteger(count) || count < 1000 || count > 250000) {
    self.postMessage({ type: "error", message: "Choose between 1,000 and 250,000 trials." });
    return;
  }
  try {
    const pyodide = await getRuntime();
    pyodide.globals.set("trial_count", count);
    const estimate = await pyodide.runPythonAsync(`
import random
rng = random.Random(2026)
events = sum(any(rng.choice((0, 1)) for _ in range(4)) for _ in range(trial_count))
events / trial_count
`);
    self.postMessage({ type: "result", trials: count, estimate: Number(estimate), version: pyodide.version });
  } catch (error) {
    self.postMessage({ type: "error", message: String(error?.message ?? error) });
  }
});
getRuntime().then(() => self.postMessage({ type: "ready" })).catch((error) => {
  self.postMessage({ type: "error", message: String(error?.message ?? error) });
});
