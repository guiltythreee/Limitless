import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("../codeforces-red/index.html", import.meta.url), "utf8");
const catalogue = readFileSync(new URL("../codeforces-red/codeforces-problems.js", import.meta.url), "utf8");
const practice = readFileSync(new URL("../codeforces-red/codeforces-practice.js", import.meta.url), "utf8");
const execution = readFileSync(new URL("../codeforces-red/codeforces-execution.js", import.meta.url), "utf8");
const offline = readFileSync(new URL("../codeforces-red/codeforces-offline.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../codeforces-red/codeforces-problems.css", import.meta.url), "utf8");
const serviceWorker = readFileSync(new URL("../codeforces-red/codeforces-offline-sw.js", import.meta.url), "utf8");
const storageUi = readFileSync(new URL("../codeforces-red/storage-health-ui.js", import.meta.url), "utf8");
const productionVerifier = readFileSync(new URL("../scripts/verify-static-assets-production.mjs", import.meta.url), "utf8");
assert.match(catalogue, /data-practice-key/, "catalogue rows expose an in-place practice action");
assert.match(catalogue, /data-offline-select/, "catalogue rows expose selectable offline-download checkboxes");
assert.match(catalogue, /data-offline-download/, "catalogue rows expose individual offline-download buttons");
assert.match(catalogue, /cf-offline-download-selected/, "the selected-problem bulk action is wired");
assert.match(catalogue, /catalogueTier/, "the catalogue labels each row's Core/Popular/Recent/Niche curation tier");
assert.match(catalogue, /sortProblemRows\(rows, sort\)/, "default ordering retains curation priority instead of sorting ties alphabetically");
assert.match(catalogue, /RECENT_CONTEST_WINDOW = 220/, "freshness follows a rolling contest window");
assert.match(html, /Core → Popular → Recent → Niche/, "the catalogue explains the within-rating progression");
assert.match(css, /cf-curation-guide/, "curation guidance has a dedicated readable style");
const ratingStart = html.indexOf('<select id="cf-rating-preset">');
const ratingEnd = html.indexOf('</select>', ratingStart);
assert.ok(ratingStart >= 0 && ratingEnd > ratingStart, "the catalogue exposes rating brackets");
const ratingPreset = html.slice(ratingStart, ratingEnd);
const ratingValues = [...ratingPreset.matchAll(/<option value="([^"]+)"/g)].map(match => match[1]);
assert.ok(ratingValues.includes("1200-1399") && ratingValues.includes("1800-1999"),
  "ratings above 1200 use 200-point brackets until 2000");
assert.ok(ratingValues.includes("2000-2099") && ratingValues.includes("3400-3499") && ratingValues.includes("3500-plus"),
  "ratings from 2000 upward use 100-point brackets");
assert.ok(!ratingValues.some(value => ["800-1200", "1200-1600", "1600-2000", "2000-3500"].includes(value)),
  "the obsolete broad rating presets are removed");
assert.match(offline, /LimitlessStorageHealth\?\.reportFailure/, "IndexedDB failures are reported through the existing CP storage-health banner");
assert.match(offline, /const DB_VERSION = 2/, "offline database uses an additive v2 schema migration");
assert.match(offline, /const CUSTOM_TEST_STORE = 'customTests'/, "custom tests have a separate IndexedDB store");
assert.match(offline, /createIndex\('problemId', 'problemId'/, "custom tests are indexed by their owning Codeforces problem");
assert.match(offline, /async function saveCustomTest\(/, "custom tests can be saved independently of offline problem packages");
assert.match(offline, /async function listCustomTests\(/, "custom tests can be listed per problem");
assert.match(offline, /async function removeCustomTest\(/, "custom tests can be removed independently");
assert.match(html, /id="cf-offline-protect-storage"/, "offline library exposes an explicit storage-protection action");
assert.match(offline, /LimitlessStorageHealthUI\?\.requestStorageProtection/, "offline library reuses the shared storage-protection request");
assert.match(storageUi, /window\.LimitlessStorageHealthUI = Object\.freeze\(\{ requestStorageProtection \}\)/, "storage health UI exposes its existing persistent-storage request for reuse");
assert.match(offline, /reportStorageRecovered\(/, "successful IndexedDB operations clear storage-health issues");
assert.match(offline, /dbPromise = null/, "a failed IndexedDB open clears its rejected promise so the learner can retry");
assert.match(offline, /retrySave\(pack\)/, "a retried package write refreshes the offline library and status");
assert.match(offline, /Partial copy/, "packages with unavailable statement images are not presented as complete offline copies");
assert.match(offline, /const DB_VERSION = 2/, "offline database uses an additive v2 schema migration");
assert.match(offline, /const CUSTOM_TEST_STORE = 'customTests'/, "custom tests have a separate IndexedDB store");
assert.match(offline, /createIndex\('problemId', 'problemId'/, "custom tests are indexed by their owning Codeforces problem");
assert.match(offline, /async function saveCustomTest\(/, "custom tests can be saved independently of offline problem packages");
assert.match(offline, /async function listCustomTests\(/, "custom tests can be listed per problem");
assert.match(offline, /async function removeCustomTest\(/, "custom tests can be removed independently");
assert.match(offline, /function validatePackage\(pack\)/, "saved packages have one canonical structural validator");
assert.match(offline, /await transact\('readonly', store => store\.getAll\(\)\)/, "offline library reads wait for IndexedDB transaction completion");
assert.match(offline, /await transact\('readonly', store => store\.get\(id\)\)/, "saved problem reads wait for IndexedDB transaction completion");
assert.match(offline, /data-offline-refresh/, "saved problem packages expose a per-problem refresh action");
assert.match(offline, /Refresh failed; your previous offline copy was kept/, "a failed package refresh preserves and reports the last-known-good copy");
assert.match(offline, /Problem statement wrapper is missing/, "incomplete statement packages are rejected before IndexedDB writes");
assert.match(practice, /LimitlessCodeforcesOffline\?\.validatePackage/, "offline workspace opening reuses the package validator");
assert.match(catalogue, /LimitlessCodeforcesPractice\.open\(problem\)/, "catalogue action opens the selected problem");
assert.match(html, /id="cf-practice-workspace"/, "the practice workspace is part of the existing CP view");
assert.match(html, /id="cf-practice-custom-tests"/, "the workspace includes a collapsed custom-test panel");
assert.match(practice, /async function runCustomTests\(/, "saved custom tests can be executed through the provider interface");
assert.match(practice, /const records = await store\.listCustomTests\(problemAtStart\);[\s\S]*?if \(activeProblem !== problemAtStart\) return;/, "a problem switch during the IndexedDB read cannot run stale custom tests against the new problem");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart\) setCustomStatus/, "a stale custom-test read error cannot overwrite the newly selected problem status");
assert.match(practice, /async function saveCustomTestFromForm\(/, "custom test form persists locally");
assert.match(practice, /provider\.requiresNetwork/, "execution availability follows the selected provider network requirement");
assert.match(practice, /executionProviderFor/, "sample and custom tests select a provider through the shared interface");
assert.match(serviceWorker, /limitless-codeforces-shell-v4/, "offline shell cache version changes when cached practice assets change");
assert.match(serviceWorker, /codeforces-execution\.js/, "the provider interface is included in the offline app shell");
assert.match(html, /codeforces-practice\.js/, "the practice controller is loaded");
assert.match(html, /codeforces-execution\.js/, "the provider registry loads before the practice controller");
assert.match(execution, /registerProvider/, "local and remote execution adapters can register through one interface");
assert.match(execution, /selectProvider/, "the workspace can select a compatible execution provider");
assert.match(execution, /id: "judge0-ce"/, "Judge0 remains the default remote provider");
assert.match(execution, /requiresNetwork: true/, "the Judge0 adapter declares its network requirement");
assert.ok(html.includes('katex.min.css'), 'Codeforces statement workspace loads the shared KaTeX stylesheet');
assert.ok(html.includes('auto-render.min.js'), 'Codeforces statement workspace loads KaTeX auto-render');
assert.ok(practice.includes('left: ' + String.fromCharCode(39) + String.fromCharCode(36).repeat(3) + String.fromCharCode(39)), 'Codeforces triple-dollar math delimiters are recognised');
assert.ok((practice.match(/renderStatementMath\(\$\('cf-practice-statement'\)\)/g) || []).length >= 2, 'online and offline statements both invoke the math renderer');
assert.match(practice, /return \{ html: clone\.outerHTML, samples: tests \}/, "saved statements retain the wrapper required by the offline package builder");
assert.match(practice, /embeddedImage = node\.tagName === .IMG./, "only base64 image data URLs survive offline statement re-sanitization");
assert.match(practice, /const sanitized = sanitizeStatement\(pack\.statementHtml\)/, "offline statements are sanitized again before insertion");
assert.match(practice, /catch \(error\) \{\s*\/\/ A failed older request[\s\S]*?if \(activeProblem !== problem\) return;/, "a stale failed request cannot overwrite a newer problem selection");
assert.match(practice, /const testsToRun = testCases\.slice\(\)/, "sample and custom execution use a stable snapshot of the selected problem");
assert.match(practice, /activeProblem !== problemAtStart/, "sample execution stops writing results after the learner switches problems");
assert.match(practice, /passed === testsToRun\.length/, "sample/custom summary cannot report success from a cleared or replaced test list");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart && executionGeneration === generationAtStart\)/, "an old sample-run error cannot overwrite the new problem status or a newer execution");
assert.match(practice, /\.problem-statement/, "the official Codeforces statement is extracted");
assert.match(practice, /sample-test/, "sample tests are parsed from the official statement");
assert.match(practice, /normalizeSampleOutput\(result\.stdout\)/, "sample comparison ignores insignificant output whitespace");
assert.match(practice, /provider\.execute\(/, "execution is delegated to the selected provider");
assert.match(practice, /signal: controller\.signal/, "provider execution can be cancelled when the learner switches problems or closes the workspace");
assert.match(practice, /cancelActiveExecution\(\)/, "stale provider work is aborted before a new problem is opened");
assert.match(practice, /executionGeneration !== generationAtStart/, "stale runs cannot overwrite a reopened problem or a newer execution");
assert.ok(practice.includes("compilerOptions: '-std=gnu++17'"), "the workspace requests GNU++17 without coupling to provider-specific language IDs");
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
assert.ok(productionVerifier.includes("codeforces-execution.js"), "the production smoke checks the execution provider registry asset");
function executionApi(configured) {
  const window = {
    location: { origin: "https://limitless.example" },
    document: {
      querySelector(selector) {
        assert.equal(selector, 'meta[name="limitless-code-execution-base-url"]');
        return configured == null ? null : { content: configured };
      }
    },
    fetch: async () => { throw new Error("fetch should not run during endpoint tests"); },
    events: [],
    CustomEvent: class CustomEvent { constructor(type) { this.type = type; } },
    dispatchEvent(event) { this.events.push(event.type); },
    setTimeout,
    clearTimeout
  };
  runInNewContext(execution, { window, URL, DOMException });
  return { api: window.LimitlessCodeforcesExecution, events: window.events };
}
assert.equal(executionApi("https://judge0.example").api.getJudge0Endpoint(), "https://judge0.example/submissions");
assert.equal(executionApi("https://judge0.example/gateway/").api.getJudge0Endpoint("abc-123"), "https://judge0.example/gateway/submissions/abc-123");
assert.equal(executionApi("/api/judge0").api.getJudge0Endpoint(), "https://limitless.example/api/judge0/submissions");
assert.equal(executionApi("").api.getJudge0Endpoint(), "https://ce.judge0.com/submissions");
assert.throws(() => executionApi("http://judge0.example").api.getJudge0Endpoint(), /HTTPS/);
assert.throws(() => executionApi("https://user:pass@judge0.example").api.getJudge0Endpoint(), /credentials/);
assert.throws(() => executionApi("https://judge0.example/?token=secret").api.getJudge0Endpoint(), /credentials/);
const { api: registry, events } = executionApi("https://judge0.example");
assert.equal(registry.selectProvider({ language: "cpp17" })?.id, "judge0-ce", "the default provider supports C++17");
assert.equal(registry.selectProvider({ language: "cpp17" })?.requiresNetwork, true, "unknown providers default to network-required for safety");
assert.equal(registry.selectProvider({ language: "rust" }), null, "unsupported languages have no accidental provider");
const unregister = registry.registerProvider({ id: "local-test", label: "Local test", priority: 10, requiresNetwork: false, canExecute: (context) => context.language === "cpp17" && context.sourceCode === "local", execute: async () => ({ status: "Accepted", stdout: "" }) });
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "local-test", "higher-priority local providers take precedence");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.requiresNetwork, false, "local providers must explicitly opt into offline execution");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "remote" })?.id, "judge0-ce", "unsupported local source falls back to Judge0");
assert.ok(events.includes("limitless:execution-providers-changed"), "provider registration notifies the workspace to refresh availability");
unregister();
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "judge0-ce", "provider unregister removes its adapter");
assert.ok(events.filter((event) => event === "limitless:execution-providers-changed").length >= 3, "provider registration and removal both dispatch change notifications");

process.stdout.write("PASS Codeforces integrated practice UI contracts\n");
,[\s\S]*?right: '\$\$\
assert.match(practice, /return \{ html: clone\.outerHTML, samples: tests \}/, "saved statements retain the wrapper required by the offline package builder");
assert.match(practice, /embeddedImage = node\.tagName === .IMG./, "only base64 image data URLs survive offline statement re-sanitization");
assert.match(practice, /const sanitized = sanitizeStatement\(pack\.statementHtml\)/, "offline statements are sanitized again before insertion");
assert.match(practice, /catch \(error\) \{\s*\/\/ A failed older request[\s\S]*?if \(activeProblem !== problem\) return;/, "a stale failed request cannot overwrite a newer problem selection");
assert.match(practice, /const testsToRun = testCases\.slice\(\)/, "sample and custom execution use a stable snapshot of the selected problem");
assert.match(practice, /activeProblem !== problemAtStart/, "sample execution stops writing results after the learner switches problems");
assert.match(practice, /passed === testsToRun\.length/, "sample/custom summary cannot report success from a cleared or replaced test list");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart && executionGeneration === generationAtStart\)/, "an old sample-run error cannot overwrite the new problem status or a newer execution");
assert.match(practice, /\.problem-statement/, "the official Codeforces statement is extracted");
assert.match(practice, /sample-test/, "sample tests are parsed from the official statement");
assert.match(practice, /normalizeSampleOutput\(result\.stdout\)/, "sample comparison ignores insignificant output whitespace");
assert.match(practice, /provider\.execute\(/, "execution is delegated to the selected provider");
assert.match(practice, /signal: controller\.signal/, "provider execution can be cancelled when the learner switches problems or closes the workspace");
assert.match(practice, /cancelActiveExecution\(\)/, "stale provider work is aborted before a new problem is opened");
assert.match(practice, /executionGeneration !== generationAtStart/, "stale runs cannot overwrite a reopened problem or a newer execution");
assert.ok(practice.includes("compilerOptions: '-std=gnu++17'"), "the workspace requests GNU++17 without coupling to provider-specific language IDs");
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
assert.ok(productionVerifier.includes("codeforces-execution.js"), "the production smoke checks the execution provider registry asset");
function executionApi(configured) {
  const window = {
    location: { origin: "https://limitless.example" },
    document: {
      querySelector(selector) {
        assert.equal(selector, 'meta[name="limitless-code-execution-base-url"]');
        return configured == null ? null : { content: configured };
      }
    },
    fetch: async () => { throw new Error("fetch should not run during endpoint tests"); },
    events: [],
    CustomEvent: class CustomEvent { constructor(type) { this.type = type; } },
    dispatchEvent(event) { this.events.push(event.type); },
    setTimeout,
    clearTimeout
  };
  runInNewContext(execution, { window, URL, DOMException });
  return { api: window.LimitlessCodeforcesExecution, events: window.events };
}
assert.equal(executionApi("https://judge0.example").api.getJudge0Endpoint(), "https://judge0.example/submissions");
assert.equal(executionApi("https://judge0.example/gateway/").api.getJudge0Endpoint("abc-123"), "https://judge0.example/gateway/submissions/abc-123");
assert.equal(executionApi("/api/judge0").api.getJudge0Endpoint(), "https://limitless.example/api/judge0/submissions");
assert.equal(executionApi("").api.getJudge0Endpoint(), "https://ce.judge0.com/submissions");
assert.throws(() => executionApi("http://judge0.example").api.getJudge0Endpoint(), /HTTPS/);
assert.throws(() => executionApi("https://user:pass@judge0.example").api.getJudge0Endpoint(), /credentials/);
assert.throws(() => executionApi("https://judge0.example/?token=secret").api.getJudge0Endpoint(), /credentials/);
const { api: registry, events } = executionApi("https://judge0.example");
assert.equal(registry.selectProvider({ language: "cpp17" })?.id, "judge0-ce", "the default provider supports C++17");
assert.equal(registry.selectProvider({ language: "cpp17" })?.requiresNetwork, true, "unknown providers default to network-required for safety");
assert.equal(registry.selectProvider({ language: "rust" }), null, "unsupported languages have no accidental provider");
const unregister = registry.registerProvider({ id: "local-test", label: "Local test", priority: 10, requiresNetwork: false, canExecute: (context) => context.language === "cpp17" && context.sourceCode === "local", execute: async () => ({ status: "Accepted", stdout: "" }) });
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "local-test", "higher-priority local providers take precedence");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.requiresNetwork, false, "local providers must explicitly opt into offline execution");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "remote" })?.id, "judge0-ce", "unsupported local source falls back to Judge0");
assert.ok(events.includes("limitless:execution-providers-changed"), "provider registration notifies the workspace to refresh availability");
unregister();
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "judge0-ce", "provider unregister removes its adapter");
assert.ok(events.filter((event) => event === "limitless:execution-providers-changed").length >= 3, "provider registration and removal both dispatch change notifications");

process.stdout.write("PASS Codeforces integrated practice UI contracts\n");
assert.ok(practice.includes('left: ' + String.fromCharCode(39) + String.fromCharCode(36).repeat(3) + String.fromCharCode(39)), 'Codeforces triple-dollar math delimiters are recognised');
assert.match(practice, /renderStatementMath\(\$\('cf-practice-statement'\)\)\)/g, "online and offline statements both invoke the math renderer");
assert.match(practice, /sanitizeStatement/, "external statement markup is sanitized before insertion");
assert.match(practice, /return \{ html: clone\.outerHTML, samples: tests \}/, "saved statements retain the wrapper required by the offline package builder");
assert.match(practice, /embeddedImage = node\.tagName === .IMG./, "only base64 image data URLs survive offline statement re-sanitization");
assert.match(practice, /const sanitized = sanitizeStatement\(pack\.statementHtml\)/, "offline statements are sanitized again before insertion");
assert.match(practice, /catch \(error\) \{\s*\/\/ A failed older request[\s\S]*?if \(activeProblem !== problem\) return;/, "a stale failed request cannot overwrite a newer problem selection");
assert.match(practice, /const testsToRun = testCases\.slice\(\)/, "sample and custom execution use a stable snapshot of the selected problem");
assert.match(practice, /activeProblem !== problemAtStart/, "sample execution stops writing results after the learner switches problems");
assert.match(practice, /passed === testsToRun\.length/, "sample/custom summary cannot report success from a cleared or replaced test list");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart && executionGeneration === generationAtStart\)/, "an old sample-run error cannot overwrite the new problem status or a newer execution");
assert.match(practice, /\.problem-statement/, "the official Codeforces statement is extracted");
assert.match(practice, /sample-test/, "sample tests are parsed from the official statement");
assert.match(practice, /normalizeSampleOutput\(result\.stdout\)/, "sample comparison ignores insignificant output whitespace");
assert.match(practice, /provider\.execute\(/, "execution is delegated to the selected provider");
assert.match(practice, /signal: controller\.signal/, "provider execution can be cancelled when the learner switches problems or closes the workspace");
assert.match(practice, /cancelActiveExecution\(\)/, "stale provider work is aborted before a new problem is opened");
assert.match(practice, /executionGeneration !== generationAtStart/, "stale runs cannot overwrite a reopened problem or a newer execution");
assert.ok(practice.includes("compilerOptions: '-std=gnu++17'"), "the workspace requests GNU++17 without coupling to provider-specific language IDs");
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
assert.ok(productionVerifier.includes("codeforces-execution.js"), "the production smoke checks the execution provider registry asset");
function executionApi(configured) {
  const window = {
    location: { origin: "https://limitless.example" },
    document: {
      querySelector(selector) {
        assert.equal(selector, 'meta[name="limitless-code-execution-base-url"]');
        return configured == null ? null : { content: configured };
      }
    },
    fetch: async () => { throw new Error("fetch should not run during endpoint tests"); },
    events: [],
    CustomEvent: class CustomEvent { constructor(type) { this.type = type; } },
    dispatchEvent(event) { this.events.push(event.type); },
    setTimeout,
    clearTimeout
  };
  runInNewContext(execution, { window, URL, DOMException });
  return { api: window.LimitlessCodeforcesExecution, events: window.events };
}
assert.equal(executionApi("https://judge0.example").api.getJudge0Endpoint(), "https://judge0.example/submissions");
assert.equal(executionApi("https://judge0.example/gateway/").api.getJudge0Endpoint("abc-123"), "https://judge0.example/gateway/submissions/abc-123");
assert.equal(executionApi("/api/judge0").api.getJudge0Endpoint(), "https://limitless.example/api/judge0/submissions");
assert.equal(executionApi("").api.getJudge0Endpoint(), "https://ce.judge0.com/submissions");
assert.throws(() => executionApi("http://judge0.example").api.getJudge0Endpoint(), /HTTPS/);
assert.throws(() => executionApi("https://user:pass@judge0.example").api.getJudge0Endpoint(), /credentials/);
assert.throws(() => executionApi("https://judge0.example/?token=secret").api.getJudge0Endpoint(), /credentials/);
const { api: registry, events } = executionApi("https://judge0.example");
assert.equal(registry.selectProvider({ language: "cpp17" })?.id, "judge0-ce", "the default provider supports C++17");
assert.equal(registry.selectProvider({ language: "cpp17" })?.requiresNetwork, true, "unknown providers default to network-required for safety");
assert.equal(registry.selectProvider({ language: "rust" }), null, "unsupported languages have no accidental provider");
const unregister = registry.registerProvider({ id: "local-test", label: "Local test", priority: 10, requiresNetwork: false, canExecute: (context) => context.language === "cpp17" && context.sourceCode === "local", execute: async () => ({ status: "Accepted", stdout: "" }) });
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "local-test", "higher-priority local providers take precedence");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.requiresNetwork, false, "local providers must explicitly opt into offline execution");
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "remote" })?.id, "judge0-ce", "unsupported local source falls back to Judge0");
assert.ok(events.includes("limitless:execution-providers-changed"), "provider registration notifies the workspace to refresh availability");
unregister();
assert.equal(registry.selectProvider({ language: "cpp17", sourceCode: "local" })?.id, "judge0-ce", "provider unregister removes its adapter");
assert.ok(events.filter((event) => event === "limitless:execution-providers-changed").length >= 3, "provider registration and removal both dispatch change notifications");

process.stdout.write("PASS Codeforces integrated practice UI contracts\n");
