import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

const currentStage = process.env.LIMITLESS_RSC_STAGE_DIR;
const previousStage = process.env.LIMITLESS_RSC_PREVIOUS_STAGE_DIR;
const stateRoot = process.env.LIMITLESS_RSC_STATE_DIR;
if (!currentStage || !previousStage || !stateRoot) {
  throw new Error("Both staged asset roots and a local Wrangler state directory are required.");
}

const workers = [
  {
    name: "previous",
    config: previousStage + "/.github/prototypes/wrangler.rsc-predecode.jsonc",
    port: 4173,
    inspectorPort: 9231,
  },
  {
    name: "current",
    config: currentStage + "/.github/prototypes/wrangler.rsc-predecode.jsonc",
    port: 4174,
    inspectorPort: 9232,
  },
];

const children = [];
let shuttingDown = false;

function stopWorkers() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed) child.kill("SIGTERM");
  }
}

process.on("SIGINT", () => { stopWorkers(); process.exit(130); });
process.on("SIGTERM", () => { stopWorkers(); process.exit(143); });
process.on("exit", stopWorkers);

async function waitForReady(worker) {
  const url = "http://127.0.0.1:" + worker.port + "/probability/";
  const deadline = Date.now() + 60_000;
  let lastError;
  while (Date.now() < deadline) {
    if (shuttingDown) throw new Error("Wrangler startup was interrupted.");
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(1500) });
      if (response.ok) {
        process.stdout.write(worker.name + " Worker ready at " + url + "\n");
        return;
      }
      lastError = new Error(worker.name + " Worker returned " + response.status);
    } catch (error) {
      lastError = error;
    }
    await delay(300);
  }
  throw new Error("Timed out waiting for " + worker.name + " Worker: " + String(lastError));
}

async function startWorker(worker) {
  const state = stateRoot + "/" + worker.name;
  const child = spawn("npx", [
    "--yes", "wrangler@4.175.0", "dev",
    "--config", worker.config,
    "--ip", "127.0.0.1",
    "--port", String(worker.port),
    "--inspector-port", String(worker.inspectorPort),
    "--local",
    "--persist-to", state,
  ], { stdio: "inherit", env: process.env });
  child.name = worker.name;
  children.push(child);
  child.on("exit", (code, signal) => {
    if (!shuttingDown) {
      process.stderr.write(worker.name + " Wrangler exited unexpectedly: " + code + " " + signal + "\n");
      stopWorkers();
      process.exitCode = 1;
    }
  });
  await waitForReady(worker);
}

// Start the two Wrangler CLIs sequentially. This avoids racing their shared
// npx cache while retaining independent Workers, asset roots and inspector ports.
for (const worker of workers) await startWorker(worker);

process.stdout.write("Previous and current local Workers are ready with separate asset roots.\n");
await new Promise((resolve) => {
  process.once("SIGINT", resolve);
  process.once("SIGTERM", resolve);
});
stopWorkers();
