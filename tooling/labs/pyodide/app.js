const trials = document.querySelector("#trials");
const trialLabel = document.querySelector("#trials-value");
const runButton = document.querySelector("#run");
const status = document.querySelector("#status");
const result = document.querySelector("#result");

let worker = null;
let runtimeReady = false;
let running = false;
let pendingTrials = null;

trials.addEventListener("input", () => {
  trialLabel.textContent = Number(trials.value).toLocaleString();
});

function runPendingExperiment() {
  if (!worker || !runtimeReady || pendingTrials === null || running) return;
  const trialCount = pendingTrials;
  pendingTrials = null;
  running = true;
  status.textContent = "Running locally in your browser…";
  result.textContent = "Calculating…";
  worker.postMessage({ type: "run", trials: trialCount });
}

function createWorker() {
  worker = new Worker("./python-worker.js", { type: "module" });
  worker.addEventListener("message", ({ data }) => {
    if (data.type === "ready") {
      runtimeReady = true;
      status.textContent = "Python runtime ready. Starting the experiment…";
      runPendingExperiment();
    } else if (data.type === "result") {
      running = false;
      status.textContent = "Experiment complete.";
      result.textContent = [
        `Trials: ${data.trials.toLocaleString()}`,
        `Estimated probability: ${data.estimate.toFixed(5)}`,
        "Exact probability: 0.93750",
        `Absolute error: ${Math.abs(data.estimate - 0.9375).toFixed(5)}`,
        `Runtime: Pyodide ${data.version}`,
      ].join("\n");
      runButton.disabled = false;
    } else if (data.type === "error") {
      const runtimeFailedToInitialize = !runtimeReady;
      running = false;
      if (runtimeFailedToInitialize) {
        worker?.terminate();
        worker = null;
        pendingTrials = null;
      }
      status.textContent = runtimeFailedToInitialize
        ? "The Python runtime could not be loaded. You can retry."
        : "The experiment could not run. You can retry.";
      result.textContent = data.message;
      runButton.disabled = false;
    }
  });
  worker.addEventListener("error", (event) => {
    worker?.terminate();
    worker = null;
    runtimeReady = false;
    running = false;
    pendingTrials = null;
    status.textContent = "The Python worker could not start.";
    result.textContent = event.message;
    runButton.disabled = false;
  });
}

runButton.addEventListener("click", () => {
  if (running || runButton.disabled) return;
  pendingTrials = Number(trials.value);
  runButton.disabled = true;
  result.textContent = "Preparing the local Python runtime…";
  if (runtimeReady) {
    runPendingExperiment();
    return;
  }
  status.textContent = "Loading the pinned Python runtime locally…";
  if (!worker) {
    try {
      createWorker();
    } catch (error) {
      worker = null;
      pendingTrials = null;
      status.textContent = "The Python worker could not start.";
      result.textContent = String(error?.message ?? error);
      runButton.disabled = false;
    }
  }
});
