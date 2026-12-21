import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("../codeforces-red/index.html", import.meta.url), "utf8");
const catalogue = readFileSync(new URL("../codeforces-red/codeforces-problems.js", import.meta.url), "utf8");
const practice = readFileSync(new URL("../codeforces-red/codeforces-practice.js", import.meta.url), "utf8");
const offline = readFileSync(new URL("../codeforces-red/codeforces-offline.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../codeforces-red/codeforces-problems.css", import.meta.url), "utf8");
const serviceWorker = readFileSync(new URL("../codeforces-red/codeforces-offline-sw.js", import.meta.url), "utf8");
const productionVerifier = readFileSync(new URL("../scripts/verify-static-assets-production.mjs", import.meta.url), "utf8");
assert.match(catalogue, /data-practice-key/, "catalogue rows expose an in-place practice action");
assert.match(catalogue, /data-offline-select/, "catalogue rows expose selectable offline-download checkboxes");
assert.match(catalogue, /data-offline-download/, "catalogue rows expose individual offline-download buttons");
assert.match(catalogue, /cf-offline-download-selected/, "the selected-problem bulk action is wired");
assert.match(offline, /LimitlessStorageHealth\?\.reportFailure/, "IndexedDB failures are reported through the existing CP storage-health banner");
assert.match(offline, /reportStorageRecovered\(/, "successful IndexedDB operations clear storage-health issues");
assert.match(offline, /dbPromise = null/, "a failed IndexedDB open clears its rejected promise so the learner can retry");
assert.match(offline, /retrySave\(pack\)/, "a retried package write refreshes the offline library and status");
assert.match(offline, /Partial copy/, "packages with unavailable statement images are not presented as complete offline copies");
assert.match(offline, /function validatePackage\(pack\)/, "saved packages have one canonical structural validator");
assert.match(offline, /await transact\('readonly', store => store\.getAll\(\)\)/, "offline library reads wait for IndexedDB transaction completion");
assert.match(offline, /await transact\('readonly', store => store\.get\(id\)\)/, "saved problem reads wait for IndexedDB transaction completion");
assert.match(offline, /data-offline-refresh/, "saved problem packages expose a per-problem refresh action");
assert.match(offline, /Refresh failed; your previous offline copy was kept/, "a failed package refresh preserves and reports the last-known-good copy");
assert.match(offline, /Problem statement wrapper is missing/, "incomplete statement packages are rejected before IndexedDB writes");
assert.match(practice, /LimitlessCodeforcesOffline\?\.validatePackage/, "offline workspace opening reuses the package validator");
assert.match(catalogue, /LimitlessCodeforcesPractice\.open\(problem\)/, "catalogue action opens the selected problem");
assert.match(html, /id="cf-practice-workspace"/, "the practice workspace is part of the existing CP view");
assert.match(html, /codeforces-practice\.js/, "the practice controller is loaded");
assert.match(practice, /sanitizeStatement/, "external statement markup is sanitized before insertion");
assert.match(practice, /return \{ html: clone\.outerHTML, samples: tests \}/, "saved statements retain the wrapper required by the offline package builder");
assert.match(practice, /embeddedImage = node\.tagName === .IMG./, "only base64 image data URLs survive offline statement re-sanitization");
assert.match(practice, /const sanitized = sanitizeStatement\(pack\.statementHtml\)/, "offline statements are sanitized again before insertion");
assert.match(practice, /catch \(error\) \{\s*\/\/ A failed older request[\s\S]*?if \(activeProblem !== problem\) return;/, "a stale failed request cannot overwrite a newer problem selection");
assert.match(practice, /const samplesToRun = samples\.slice\(\)/, "sample execution uses a stable snapshot of the selected problem");
assert.match(practice, /activeProblem !== problemAtStart/, "sample execution stops writing results after the learner switches problems");
assert.match(practice, /passed === samplesToRun\.length/, "sample summary cannot report success from a cleared or replaced sample list");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart\)/, "an old sample-run error cannot overwrite the new problem status");
assert.match(practice, /\.problem-statement/, "the official Codeforces statement is extracted");
assert.match(practice, /sample-test/, "sample tests are parsed from the official statement");
assert.match(practice, /normalizeSampleOutput\(result\.stdout\)/, "sample comparison ignores insignificant output whitespace");
assert.match(practice, /ce\.judge0\.com/, "sample execution uses the declared Judge0 endpoint");
assert.match(practice, /wait=false/, "sample execution creates asynchronous Judge0 submissions");
assert.ok(practice.includes("compiler_options: '-std=gnu++17'"), "sample execution uses GNU++17 mode");
assert.match(practice, /navigator\.clipboard\.writeText/, "submission flow copies the local solution");
assert.match(practice, /window\.open\(destination/, "submission flow opens the corresponding Codeforces form");
assert.ok(practice.includes("https://codeforces.com/problemset/submit?contestId="), "standard problems open the preselected Codeforces submission form");
assert.match(practice, /DRAFT_PREFIX/, "editor drafts use an isolated local-only key");
assert.match(serviceWorker, /await Promise\.all\(SHELL\.map/, "service-worker installation waits for every required shell asset");
assert.match(serviceWorker, /Required offline shell asset unavailable/, "a missing shell asset fails installation instead of silently enabling an incomplete offline shell");
assert.doesNotMatch(serviceWorker, /Promise\.allSettled\(SHELL\.map/, "required shell assets cannot be silently skipped");
assert.match(css, /Integrated Codeforces practice session/, "workspace has dedicated responsive styling");
const practiceMarkup = html.indexOf('<section id="cf-practice-workspace"');
const virtualContestMarkup = html.indexOf('id="cf-vc-section"');
const offlineLibraryMarkup = html.indexOf('<section id="cf-offline-library"');
const workspaceClose = html.lastIndexOf("</section>", offlineLibraryMarkup);
assert.ok(workspaceClose > practiceMarkup && html.slice(workspaceClose + "</section>".length, offlineLibraryMarkup).trim() === "", "the offline library is outside the initially hidden practice workspace");
assert.ok(offlineLibraryMarkup > workspaceClose && virtualContestMarkup > offlineLibraryMarkup, "offline library and virtual contests follow the workspace as visible catalogue sections");
assert.ok(practiceMarkup >= 0 && virtualContestMarkup > practiceMarkup, "workspace stays between the problem catalogue and virtual contests");

assert.match(html, /name="limitless-code-execution-base-url"/, "the execution provider is configurable without changing the editor");
assert.ok(productionVerifier.includes('"/codeforces-red/"'), "the production smoke includes the Codeforces route");
assert.ok(productionVerifier.includes("codeforces-practice.js"), "the production smoke checks the integrated practice controller asset");
assert.match(practice, /function judge0SubmissionsUrl\(token\)/, "sample execution resolves through a Judge0-compatible endpoint adapter");
assert.match(practice, /judge0SubmissionsUrl\(created\.token\)/, "submission polling uses the same configured provider");
assert.doesNotMatch(practice, /const JUDGE0 =/, "the practice controller does not hard-code the provider URL");
function executionEndpoint(configured) {
  const window = { location: { origin: "https://limitless.example" } };
  const document = {
    readyState: "loading",
    querySelector(selector) {
      assert.equal(selector, 'meta[name="limitless-code-execution-base-url"]');
      return configured == null ? null : { content: configured };
    },
    addEventListener() {},
  };
  runInNewContext(practice, { window, document, URL });
  return window.LimitlessCodeforcesPractice.executionEndpoint;
}
assert.equal(executionEndpoint("https://judge0.example")(), "https://judge0.example/submissions");
assert.equal(executionEndpoint("https://judge0.example/gateway/")("abc-123"), "https://judge0.example/gateway/submissions/abc-123");
assert.equal(executionEndpoint("/api/judge0")(), "https://limitless.example/api/judge0/submissions");
assert.equal(executionEndpoint("")(), "https://ce.judge0.com/submissions");
assert.throws(() => executionEndpoint("http://judge0.example")(), /HTTPS/);
assert.throws(() => executionEndpoint("https://user:pass@judge0.example")(), /credentials/);
assert.throws(() => executionEndpoint("https://judge0.example/?token=secret")(), /credentials/);
process.stdout.write("PASS Codeforces integrated practice UI contracts\n");
