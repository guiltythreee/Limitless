const trials = document.querySelector("#trials");
const trialLabel = document.querySelector("#trials-value");
const runButton = document.querySelector("#run");
const status = document.querySelector("#status");
const result = document.querySelector("#result");
const worker = new Worker("./python-worker.js", { type: "module" });

trials.addEventListener("input", () => {
  trialLabel.value = Number(trials.value).toLocaleString();
});
worker.addEventListener("message", ({ data }) => {
  if (data.type === "ready") {
    status.textContent = "Python runtime ready.";
    runButton.disabled = false;
  } else if (data.type === "result") {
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
    status.textContent = "The experiment could not run.";
    result.textContent = data.message;
    runButton.disabled = false;
  }
});
worker.addEventListener("error", (event) => {
  status.textContent = "Python worker failed to load.";
  result.textContent = event.message;
  runButton.disabled = false;
});
runButton.addEventListener("click", () => {
  runButton.disabled = true;
  status.textContent = "Running locally in your browser…";
  result.textContent = "Calculating…";
  worker.postMessage({ type: "run", trials: Number(trials.value) });
});
