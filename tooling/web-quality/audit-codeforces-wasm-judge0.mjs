import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile("codeforces-red/wasm-compat/fixtures.json", "utf8"));
const configured = process.env.LIMITLESS_JUDGE0_BASE_URL || "https://ce.judge0.com";
const base = new URL(configured);
assert.equal(base.protocol, "https:", "Judge0 differential endpoint must use HTTPS.");
assert.equal(base.username, "", "Judge0 endpoint cannot contain credentials.");
assert.equal(base.password, "", "Judge0 endpoint cannot contain credentials.");
assert.equal(base.search, "", "Judge0 endpoint cannot contain query parameters.");
assert.equal(base.hash, "", "Judge0 endpoint cannot contain fragments.");
const basePath = base.pathname.replace(/\/+$/, "");
const submissionsUrl = new URL(basePath + "/submissions", base.origin).toString();
const cases = [...manifest.portableRequired, ...manifest.remoteOnly];

function fixtureStdin(item) {
  if (!item.stdinGenerator) return item.stdin || "";
  const generator = item.stdinGenerator;
  assert.equal(generator.type, "sequence", item.id + " has an unsupported stdin generator");
  const count = Number(generator.count);
  const start = Number(generator.start ?? 1);
  const step = Number(generator.step ?? 1);
  assert.ok(Number.isSafeInteger(count) && count >= 0 && count <= 200000, item.id + " generator count is invalid");
  assert.ok(Number.isSafeInteger(start) && Number.isSafeInteger(step), item.id + " generator range is invalid");
  const values = Array.from({ length: count }, (_, index) => String(start + index * step));
  return count + "\n" + values.join(" ") + "\n";
}

function normalize(value) {
  return String(value ?? "").replace(/\r\n?/g, "\n").trim().split(/\s+/).filter(Boolean).join(" ");
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class Judge0UnavailableError extends Error {}

async function request(url, init, label) {
  let lastError;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    let response;
    try {
      response = await fetch(url, { ...init, signal: AbortSignal.timeout(20000) });
    } catch (error) {
      lastError = error;
      if (attempt < 3) { await delay(1000 * (attempt + 1)); continue; }
      throw new Judge0UnavailableError(label + " could not reach Judge0 after retries: " + (error?.message || String(error)));
    }
    if (response.status === 429 || response.status >= 500) {
      lastError = new Error("HTTP " + response.status);
      if (attempt < 3) { await delay(1000 * (attempt + 1)); continue; }
      throw new Judge0UnavailableError(label + " received " + lastError.message + " after retries.");
    }
    if (!response.ok) throw new Error(label + " returned HTTP " + response.status + ".");
    return response;
  }
  throw new Judge0UnavailableError(label + " failed after retries: " + (lastError?.message || String(lastError)));
}

async function runOnJudge0(item) {
  const response = await request(submissionsUrl + "?base64_encoded=false&wait=false", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      source_code: item.source,
      language_id: 54,
      compiler_options: "-std=gnu++17",
      stdin: fixtureStdin(item),
      cpu_time_limit: 2,
      cpu_extra_time: 1,
      memory_limit: 256000,
    }),
  }, "Judge0 submission for " + item.id);
  const created = await response.json();
  assert.ok(created.token, "Judge0 did not return a token for " + item.id);

  let result;
  for (let attempt = 0; attempt < 45; attempt += 1) {
    await delay(800);
    const poll = await request(
      submissionsUrl + "/" + encodeURIComponent(created.token)
        + "?base64_encoded=false&fields=stdout,stderr,compile_output,status,time,memory,token",
      { headers: { Accept: "application/json" } },
      "Judge0 poll for " + item.id,
    );
    result = await poll.json();
    if (result.status && result.status.id > 2) break;
  }
  assert.ok(result?.status && result.status.id > 2, "Judge0 remained queued for " + item.id);
  assert.equal(result.status.id, 3, item.id + " did not receive Accepted: "
    + JSON.stringify({ status: result.status, compile_output: result.compile_output, stderr: result.stderr }));
  assert.equal(normalize(result.stdout), normalize(item.stdout), item.id + " Judge0 output differs from the corpus expectation.");
  process.stdout.write("PASS Judge0/" + item.id + " (" + result.time + "s, " + result.memory + " KB)\n");
}

try {
  for (const item of cases) await runOnJudge0(item);
  process.stdout.write("PASS — Judge0 differential matched " + cases.length + " GNU++17 fixtures.\n");
} catch (error) {
  if (!(error instanceof Judge0UnavailableError)) throw error;
  process.stdout.write("::warning::External Judge0 CE is unavailable; local GNU++17 reference and WASM browser corpus remain the required compatibility checks.\n");
  process.stdout.write("SKIP — Judge0 differential could not run: " + error.message + "\n");
}
