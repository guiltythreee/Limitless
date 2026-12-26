import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("../codeforces-red/index.html", import.meta.url), "utf8");
const dashboardCss = readFileSync(new URL("../codeforces-red/codeforces-red.css", import.meta.url), "utf8");
const catalogue = readFileSync(new URL("../codeforces-red/codeforces-problems.js", import.meta.url), "utf8");
const submissionState = readFileSync(new URL("../codeforces-red/codeforces-submission-state.mjs", import.meta.url), "utf8");
const practice = readFileSync(new URL("../codeforces-red/codeforces-practice.js", import.meta.url), "utf8");
const stress = readFileSync(new URL("../codeforces-red/codeforces-stress.js", import.meta.url), "utf8");
const stressGenerators = readFileSync(new URL("../codeforces-red/codeforces-stress-generators.js", import.meta.url), "utf8");
const stressWorkbench = readFileSync(new URL("../codeforces-red/codeforces-stress-workbench.js", import.meta.url), "utf8");
const execution = readFileSync(new URL("../codeforces-red/codeforces-execution.js", import.meta.url), "utf8");
const offline = readFileSync(new URL("../codeforces-red/codeforces-offline.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../codeforces-red/codeforces-problems.css", import.meta.url), "utf8");
const serviceWorker = readFileSync(new URL("../codeforces-red/codeforces-offline-sw.js", import.meta.url), "utf8");
const storageUi = readFileSync(new URL("../codeforces-red/storage-health-ui.js", import.meta.url), "utf8");
const storageHealthCss = readFileSync(new URL("../codeforces-red/storage-health.css", import.meta.url), "utf8");
const storageHealthCore = readFileSync(new URL("../codeforces-red/storage-health-core.js", import.meta.url), "utf8");
const browserAudit = readFileSync(new URL("../tooling/web-quality/audit-codeforces-practice.mjs", import.meta.url), "utf8");
const productionVerifier = readFileSync(new URL("../scripts/verify-static-assets-production.mjs", import.meta.url), "utf8");
assert.match(catalogue, /workspace\.html\?problem=/, "catalogue rows open an independent problem workspace");
assert.match(catalogue, /import\('\.\/codeforces-submission-state\.mjs'\)/, "the catalogue imports its official submission-state classifier");
assert.match(serviceWorker, /codeforces-submission-state\.mjs/, "the submission-state module is cached in the offline app shell");
assert.ok(productionVerifier.includes('"/codeforces-red/codeforces-submission-state.mjs"'), "the production verifier checks the published submission-state module");
assert.match(submissionState, /submission\.verdict === 'OK'/, "the cached state module uses official Accepted verdicts only");
assert.match(catalogue, /data-offline-select/, "catalogue rows expose selectable offline-download checkboxes");
assert.match(catalogue, /data-offline-download/, "catalogue rows expose individual offline-download buttons");
assert.match(catalogue, /cf-offline-download-selected/, "the selected-problem bulk action is wired");
assert.match(catalogue, /bulkSelected: new Set\(\)/, "bulk selections survive catalogue rerenders");
assert.match(catalogue, /state\.bulkSelected\.has\(key\)/, "selected problems are restored after a catalogue rerender");
assert.match(catalogue, /state\.bulkSelected\.add\(key\)/, "bulk selection changes are recorded independently of the rendered DOM");
assert.match(catalogue, /catalogueTier/, "the catalogue labels each row's Core/Popular/Recent/Niche curation tier");
assert.match(catalogue, /sortProblemRows\(rows, sort\)/, "default ordering retains curation priority instead of sorting ties alphabetically");
assert.match(catalogue, /RECENT_CONTEST_WINDOW = 220/, "freshness follows a rolling contest window");
assert.doesNotMatch(html, /Within each rating bracket: Core → Popular → Recent → Niche/, "internal curation ordering is not learner-facing copy");
assert.doesNotMatch(html, /cf-curation-guide/, "curation guidance is not rendered in the problem explorer");
const ratingStart = html.indexOf('<select id="cf-rating-preset"');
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
assert.match(offline, /const DB_VERSION = 3/, "offline database adds durable drafts through an additive v3 schema migration");
assert.match(offline, /const DRAFT_STORE = 'drafts'/, "drafts reuse the existing Codeforces offline database");
assert.match(offline, /let offlineListRenderGeneration = 0/, "offline library list rendering has a monotonic generation");
assert.match(offline, /generation !== offlineListRenderGeneration \|\| !host\.isConnected/, "a stale IndexedDB list completion cannot replace a newer or detached library view");
assert.match(offline, /let offlineOpenGeneration = 0/, "offline problem opening has a monotonic request generation");
assert.match(offline, /openGeneration !== offlineOpenGeneration \|\| !open\.isConnected/, "a delayed saved-problem read cannot open a stale catalogue item");
assert.match(offline, /offlineOpenGeneration\+\+;\s*const id = removeButton\.dataset\.offlineRemove/, "removing a saved problem invalidates pending open requests");
assert.ok(offline.includes("createIndex('draftId', 'draftId'"), "draft versions and conflicts are indexed by their owning draft");
assert.ok(offline.includes("async function saveDraft("), "drafts are persisted through the existing IndexedDB adapter");
assert.ok(offline.includes("currentRevision !== baseRevision"), "draft writes use compare-and-swap revision checks");
assert.ok(offline.includes("kind: 'conflict'"), "concurrent edits are preserved as explicit conflict records");
assert.ok(offline.includes("async function listDraftVersions("), "previous draft versions can be listed and restored");
assert.ok(offline.includes("async function listDraftConflicts("), "draft conflicts remain recoverable");
assert.ok(offline.includes("async function createDraftVersion("), "learners can save explicitly named checkpoints");
assert.ok(offline.includes("const DRAFT_CONFLICT_LIMIT = 10"), "persisted conflict copies have a hard retention bound");
assert.ok(offline.includes("slice(0, DRAFT_CONFLICT_LIMIT)"), "conflict recovery reads stay bounded");
assert.ok(practice.includes("async function saveNamedDraftVersion("), "the editor can create named draft checkpoints");
assert.ok(practice.includes("data-draft-conflict-open"), "persisted conflicts can be reopened after a reload");
assert.ok(practice.includes("draftInputGeneration !== inputAtStart"), "a late IndexedDB read cannot overwrite text typed while the draft is loading");
assert.ok(practice.includes("if (editor) editor.disabled = true;"), "the editor stays locked until the initial durable draft hydration and migration finish");
assert.ok(practice.includes("if (!draftConflict && editor) editor.disabled = false;"), "the editor unlocks only after hydration completes without a pending conflict");
assert.ok(practice.includes("await flushDraftSave()"), "problem switches and closing wait for pending draft writes");
assert.ok(practice.includes("draftMirrorAvailable = typeof mirror?.sourceCode === 'string' || legacy !== ''"), "recovery availability is recalculated per problem rather than inherited from the previous problem");
assert.ok(practice.includes("editor.disabled = Boolean(draftConflict)"), "failed navigation cannot unlock the editor while a conflict is unresolved");
assert.ok(practice.includes("if (sourceCode === draftSavedSource && draftLastSaveStatus === 'saved' && !draftConflict) return;"), "unchanged editor input does not create a spurious draft revision");
assert.ok(practice.includes("const saved = await flushDraftSave();"), "restoring a version first checkpoints pending edits");
assert.ok(practice.includes("writeDraftMirror(problem, current.sourceCode, draftSavedAt)"), "reloading an unchanged draft aligns the recovery timestamp with its durable revision");
assert.ok(practice.includes("sourceCode === draftSavedSource && draftLastSaveStatus === 'saved'"), "closing an unchanged draft does not create a spurious revision");
assert.ok(practice.includes("window.addEventListener('beforeunload'"), "the browser warns when neither durable storage nor a recovery copy is available");
assert.ok(html.includes('id="cf-practice-draft-version-name"') && html.includes('id="cf-practice-draft-save-version"'), "named version controls are progressively disclosed in draft history");
assert.ok(storageHealthCore.includes('typeof input.message === "string"'), "storage-health reports can explain when a local recovery copy exists");
assert.match(storageHealthCore, /diagnostic: typeof input\.diagnostic === "string"[\s\S]*?errorDetails\(input\.error\)/,
  "the shared storage-health core preserves the original browser error details");
assert.match(storageHealthCore, /function errorDetails\(error\)/, "storage diagnostics normalize browser Error and DOMException objects");
assert.match(storageUi, /issue\.diagnostic/, "the storage banner renders captured technical diagnostics");
assert.match(storageUi, /Technical details/, "technical diagnostics are available in a progressively disclosed section");
assert.match(storageUi, /technical\.open = true/, "technical diagnostics are expanded automatically so the browser error is immediately visible");
assert.match(storageUi, /cf-storage-health__diagnostic/, "technical diagnostics use a readable preformatted block");
assert.match(storageHealthCss, /\.cf-storage-health__diagnostic/, "technical diagnostics remain readable and wrap long browser error messages");
function storageHealthApi() {
  const window = {
    events: [],
    CustomEvent: class CustomEvent { constructor(type, options) { this.type = type; this.detail = options?.detail; } },
    dispatchEvent(event) { this.events.push(event); }
  };
  runInNewContext(storageHealthCore, { window, CustomEvent: window.CustomEvent });
  return window.LimitlessStorageHealth;
}
const storageHealth = storageHealthApi();
storageHealth.reportFailure({ owner: "Codeforces offline library", key: "test-db", operation: "read", error: { name: "InvalidStateError", message: "The database connection is closing.", code: 11 } });
assert.equal(storageHealth.getIssues()[0].diagnostic, "InvalidStateError: The database connection is closing. (code 11)",
  "the storage-health core preserves browser exception name, message and numeric code");
storageHealth.reportFailure({ owner: "Codeforces offline library", key: "test-db-2", operation: "read", error: "browser storage failure without a named exception" });
assert.equal(storageHealth.getIssues()[1].diagnostic, "browser storage failure without a named exception",
  "the storage-health core preserves string errors even when no exception name is available");
assert.ok(browserAudit.includes("launchPersistentContext"), "browser acceptance simulates an actual browser-process restart");
assert.ok(browserAudit.includes("reloadDraftDeadline"), "browser acceptance waits for IndexedDB draft hydration after a page reload");
assert.ok(browserAudit.includes("restartContext.setOffline(true)"), "browser acceptance reopens the saved draft with networking disabled after restart");
assert.ok(browserAudit.includes("listener-registered"), "browser diagnostics confirm the editor autosave listener is actually attached");
assert.ok(browserAudit.includes("timer-fired"), "browser diagnostics confirm the debounced autosave timer fires");
assert.ok(browserAudit.includes("listener-enter"), "browser diagnostics trace the autosave listener execution");
assert.ok(browserAudit.includes("timer-scheduled"), "browser diagnostics trace debounce scheduling");
assert.equal((browserAudit.match(/window\.__draftAuditTrace = \[\];/g) || []).length, 1, "browser diagnostics are not reset after listener registration");
assert.match(offline, /const CUSTOM_TEST_STORE = 'customTests'/, "custom tests have a separate IndexedDB store");
assert.match(offline, /createIndex\('problemId', 'problemId'/, "custom tests are indexed by their owning Codeforces problem");
assert.match(offline, /async function saveCustomTest\(/, "custom tests can be saved independently of offline problem packages");
assert.ok(offline.includes('async function saveStressCounterexample('), 'differential mismatches can be saved through the existing custom-test store');
assert.ok(offline.includes('result.iteration >= 1000'), 'counterexample iteration indices stay within the stress engine hard limit');
assert.ok(offline.includes("test.comparisonMode !== 'exact' && test.comparisonMode !== 'tokens'"), 'custom tests validate their output comparison mode');
assert.ok(offline.includes("comparisonMode: test.comparisonMode === 'exact' ? 'exact' : 'tokens'"), 'custom tests preserve exact versus token comparison semantics');
assert.ok(practice.includes("comparisonMode: test.comparisonMode || 'tokens'"), 'the custom-test runner restores the saved comparison mode');
assert.ok(practice.includes("comparisonMode: existing?.comparisonMode || 'tokens'"), 'editing a saved stress counterexample preserves its comparison mode');
assert.ok(practice.includes("preserveEmptyExpected"), 'editing a saved counterexample preserves an explicitly empty expected output until the learner changes the field');
assert.ok(practice.includes("String(value == null ? '' : value).replace(/\\r\\n?/g, '\\n')"), 'exact custom-test comparisons normalize line endings without trimming output');
assert.ok(offline.includes("typeof test.expectedOutput === 'string' ? test.expectedOutput : null"), 'an explicitly empty expected output remains a real comparison target');
assert.match(offline, /async function listCustomTests\(/, "custom tests can be listed per problem");
assert.match(offline, /async function removeCustomTest\(/, "custom tests can be removed independently");
assert.match(html, /id="cf-offline-protect-storage"/, "offline library exposes an explicit storage-protection action");
assert.match(offline, /LimitlessStorageHealthUI\?\.requestStorageProtection/, "offline library reuses the shared storage-protection request");
assert.match(storageUi, /window\.LimitlessStorageHealthUI = Object\.freeze\(\{ requestStorageProtection \}\)/, "storage health UI exposes its existing persistent-storage request for reuse");
assert.match(offline, /reportStorageRecovered\(/, "successful IndexedDB operations clear storage-health issues");
assert.match(offline, /dbPromise = null/, "a failed IndexedDB open clears its rejected promise so the learner can retry");
assert.match(offline, /db\.onclose = \(\) => \{[\s\S]*?closedDatabases\.add\(db\)/, "an unexpectedly closed IndexedDB connection is evicted from the cached connection");
assert.match(offline, /error\?\.name === 'InvalidStateError'/, "a closed-connection read retries once through a fresh IndexedDB connection");
assert.match(offline, /mode !== 'readonly' \|\| !retryClosedRead/, "automatic closed-connection recovery never replays a write transaction");
assert.match(offline, /Browser detail: ' \+ detail/, "read failures expose the browser diagnostic without weakening the no-overwrite guard");
assert.ok(browserAudit.includes("simulated closed Codeforces database connection") && browserAudit.includes("this.close()"),
  "browser acceptance closes the cached IndexedDB connection and verifies that the offline library reopens it for a read");
assert.ok(browserAudit.includes("simulated IndexedDB failure <img") && browserAudit.includes("storage-health banner did not expose the original browser error"),
  "browser acceptance verifies real browser-error details are displayed as safe text in the storage banner");
assert.match(offline, /retrySave\(pack\)/, "a retried package write refreshes the offline library and status");
assert.match(offline, /Partial copy/, "packages with unavailable statement images are not presented as complete offline copies");
assert.match(offline, /const DB_VERSION = 3/, "offline database adds durable drafts through an additive v3 schema migration");
assert.match(offline, /const DRAFT_STORE = 'drafts'/, "drafts reuse the existing Codeforces offline database");
assert.ok(offline.includes("createIndex('draftId', 'draftId'"), "draft versions and conflicts are indexed by their owning draft");
assert.ok(offline.includes("async function saveDraft("), "drafts are persisted through the existing IndexedDB adapter");
assert.ok(offline.includes("currentRevision !== baseRevision"), "draft writes use compare-and-swap revision checks");
assert.ok(offline.includes("kind: 'conflict'"), "concurrent edits are preserved as explicit conflict records");
assert.ok(offline.includes("async function listDraftVersions("), "previous draft versions can be listed and restored");
assert.ok(offline.includes("async function listDraftConflicts("), "draft conflicts remain recoverable");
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
assert.ok(practice.includes("getDraft?.(problem, 'cpp17')"), "the editor restores its durable IndexedDB draft");
assert.ok(practice.includes("persistDraft("), "editor changes are debounced into durable draft storage");
assert.ok(practice.includes("showDraftConflict("), "concurrent edits are surfaced instead of silently overwritten");
assert.ok(practice.includes("restoreDraftVersion("), "saved draft versions can be restored as new revisions");
assert.ok(practice.includes("new BroadcastChannel('limitless-codeforces-drafts-v1')"), "separate tabs coordinate draft updates");
assert.ok(html.includes('id="cf-practice-draft-history"'), "the editor exposes saved draft history");
assert.ok(html.includes('data-draft-conflict-choice="current"'), "the learner can choose the latest saved draft");
assert.ok(html.includes('data-draft-conflict-choice="mine"'), "the learner can preserve and promote their own conflicting draft");
assert.ok(serviceWorker.includes("limitless-codeforces-shell-v20"), "the offline shell version changes for durable draft UI");
assert.match(catalogue, /LimitlessCodeforcesPractice\.open\(problem\)/, "catalogue action opens the selected problem");
assert.match(catalogue, /workspace\.html\?problem=' \+ encodeURIComponent\(String\(p\.contestId\) \+ String\(p\.index\)\)/, "catalogue action opens the selected problem in the workspace");
assert.match(html, /id="cf-practice-workspace"/, "the practice workspace is part of the existing CP view");
assert.match(html, /id="cf-practice-custom-tests"/, "the workspace includes a collapsed custom-test panel");
assert.match(practice, /async function runCustomTests\(/, "saved custom tests can be executed through the provider interface");
assert.match(practice, /const records = await store\.listCustomTests\(problemAtStart\);[\s\S]*?if \(activeProblem !== problemAtStart \|\| executionGeneration !== generationAtStart\) return;/, "a problem switch or same-problem reopen during the IndexedDB read cannot run stale custom tests");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart && executionGeneration === generationAtStart\) setCustomStatus/, "a stale custom-test read error cannot overwrite the current workspace session status");
assert.match(practice, /async function saveCustomTestFromForm\(/, "custom test form persists locally");
assert.match(practice, /provider\.requiresNetwork/, "execution availability follows the selected provider network requirement");
assert.match(practice, /executionProviderFor/, "sample and custom tests select a provider through the shared interface");
assert.match(serviceWorker, /limitless-codeforces-shell-v20/, "offline shell cache version changes when cached practice assets change");
assert.ok(serviceWorker.includes("const KATEX_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/'"), "the Codeforces offline shell pins the existing KaTeX release");
assert.ok(serviceWorker.includes("const KATEX_SCRIPTS = [KATEX_BASE + 'katex.min.js', KATEX_BASE + 'contrib/auto-render.min.js']"), "the offline shell preloads both KaTeX renderer scripts");
assert.match(serviceWorker, /katexCss\.matchAll/, "the offline shell discovers every font referenced by the KaTeX stylesheet");
assert.match(serviceWorker, /url\.startsWith\(KATEX_BASE\)/, "only pinned KaTeX CDN assets are admitted to the offline cache");
assert.match(serviceWorker, /(?:caches|cache)\.match\(request\)/, "KaTeX CDN requests are served from the versioned offline shell cache first");
assert.match(serviceWorker, /codeforces-execution\.js/, "the provider interface is included in the offline app shell");
assert.match(serviceWorker, /codeforces-stress-workbench\.js/, "the stress workbench is included in the offline app shell");
assert.match(html, /id="cf-stress-workbench"/, "the integrated practice editor exposes the stress workbench");
assert.match(html, /id="cf-stress-reference"/, "the learner can provide a brute-force/reference solution");
assert.match(html, /id="cf-stress-generator-type"/, "the guided structured generator builder is available");
assert.match(html, /id="cf-stress-iterations"/, "stress iterations are bounded and configurable");
assert.match(html, /id="cf-stress-save-counterexample"/, "a first mismatch can be saved into the existing custom-test store");
assert.match(html, /codeforces-stress-workbench\.js/, "the workbench controller is loaded after its dependencies");
assert.match(stress, /runDifferentialStress/, "the workbench reuses the merged differential stress engine");
assert.match(stressGenerators, /createInputGenerator/, "the workbench reuses the merged structured generator templates");
assert.match(stressWorkbench, /provider\.requiresNetwork !== false/, "repeated stress execution is restricted to local providers");
assert.match(stressWorkbench, /runDifferentialStress/, "the learner UI invokes the existing differential engine");
assert.match(stressWorkbench, /saveStressCounterexample/, "confirmed mismatches reuse the existing counterexample persistence API");
assert.match(stressWorkbench, /listCustomTests/, "saved counterexamples reuse the per-problem custom-test store");
assert.match(stressWorkbench, /AbortController/, "the learner can cancel an active stress run");
assert.match(html, /codeforces-practice\.js/, "the practice controller is loaded");
assert.match(html, /codeforces-execution\.js/, "the provider registry loads before the practice controller");
assert.match(execution, /registerProvider/, "local and remote execution adapters can register through one interface");
assert.match(execution, /selectProvider/, "the workspace can select a compatible execution provider");
assert.doesNotMatch(execution, /judge0/i, "no remote execution service is registered");
assert.ok(html.includes('katex.min.css') && html.includes('crossorigin="anonymous"'), 'Codeforces statement workspace loads the shared KaTeX stylesheet with CORS enabled for the service-worker cache');
assert.ok(html.includes('auto-render.min.js') && html.includes('crossorigin="anonymous"'), 'Codeforces statement workspace loads KaTeX auto-render with CORS enabled for the service-worker cache');
assert.ok(practice.includes('left: ' + String.fromCharCode(39) + String.fromCharCode(36).repeat(3) + String.fromCharCode(39)), 'Codeforces triple-dollar math delimiters are recognised');
assert.ok(practice.split("renderStatementMath($('cf-practice-statement'))").length - 1 >= 2, "online and offline statements both invoke the math renderer");
assert.match(practice, /sanitizeStatement/, "external statement markup is sanitized before insertion");
assert.match(practice, /return \{ html: clone\.outerHTML, samples: tests \}/, "saved statements retain the wrapper required by the offline package builder");
assert.match(practice, /embeddedImage = node\.tagName === .IMG./, "only base64 image data URLs survive offline statement re-sanitization");
assert.match(practice, /const sanitized = sanitizeStatement\(pack\.statementHtml\)/, "offline statements are sanitized again before insertion");
assert.match(practice, /catch \(error\) \{\s*\/\/ A failed older request[\s\S]*?if \(activeProblem !== problem \|\| switchGeneration !== draftSwitchGeneration\) return false;/, "a stale failed request cannot overwrite a newer workspace generation");
assert.match(practice, /const testsToRun = testCases\.slice\(\)/, "sample and custom execution use a stable snapshot of the selected problem");
assert.match(practice, /activeProblem !== problemAtStart/, "sample execution stops writing results after the learner switches problems");
assert.match(practice, /passed === testsToRun\.length/, "sample/custom summary cannot report success from a cleared or replaced test list");
assert.match(practice, /catch \(error\) \{\s*if \(activeProblem === problemAtStart && executionGeneration === generationAtStart\)/, "an old sample-run error cannot overwrite the new problem status or a newer execution");
assert.match(practice, /\.problem-statement/, "the official Codeforces statement is extracted");
assert.match(practice, /sample-test/, "sample tests are parsed from the official statement");
assert.ok(practice.includes("const normalizeOutput = value => comparisonMode === 'exact'"), "custom exact comparisons use an explicit output normalizer");
assert.ok(practice.includes(": normalizeSampleOutput(value);") && practice.includes("const actual = normalizeOutput(result.stdout);"), "token comparisons continue to ignore insignificant output whitespace");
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
const offlineLibraryMarkup = html.indexOf('<section id="cf-offline-library"');
const workspacePage = readFileSync(new URL("../codeforces-red/workspace.html", import.meta.url), "utf8");
assert.match(dashboardCss, /\.cr-training-launch\{[^}]*flex-wrap:wrap/, "the five CP workspace cards wrap instead of overflowing");
assert.match(html, /class="cr-training-launch-tile cr-launch-catalogues" href="\.\/workspace\.html"/,
  "the CP dashboard exposes the Coding Workspace beside its four existing launch cards");
assert.match(workspacePage, /class="cf-catalogue-hub"/, "the standalone Coding Workspace groups the available catalogues");
for (const href of ["./index.html#codeforces-problems", "https://cses.fi/problemset/", "https://usaco.guide/"]) {
  assert.ok(workspacePage.includes(href), "the catalogue hub exposes " + href);
}
for (const href of ["https://cp-algorithms.com/", "https://cpbook.net/", "https://u.icpc.global/curriculum/"]) {
  assert.ok(workspacePage.includes(href), "the catalogue hub keeps the related reference index " + href);
}
const contestPage = readFileSync(new URL("../codeforces-red/virtual-contests.html", import.meta.url), "utf8");
const workspaceClose = html.lastIndexOf("</section>", offlineLibraryMarkup);
assert.ok(workspaceClose > practiceMarkup && html.slice(workspaceClose + "</section>".length, offlineLibraryMarkup).trim() === "", "the offline library is outside the initially hidden practice workspace");
assert.ok(!html.includes('id="cf-vc-section"') && html.includes('./virtual-contests.html'), "virtual contests open on their own page");
assert.ok(contestPage.includes('id="cf-vc-section"'), "the contest page contains the contest workspace");
assert.ok(workspacePage.includes('id="cf-practice-workspace"') && workspacePage.includes('id="workspace-open-form"'), "the independent workspace can open a problem by ID");
assert.ok(productionVerifier.includes('"/codeforces-red/"'), "the production smoke includes the Codeforces route");
assert.ok(productionVerifier.includes("codeforces-practice.js"), "the production smoke checks the integrated practice controller asset");
assert.ok(productionVerifier.includes("codeforces-execution.js"), "the production smoke checks the execution provider registry asset");
function executionApi() {
  const window = {
    events: [],
    CustomEvent: class CustomEvent { constructor(type) { this.type = type; } },
    dispatchEvent(event) { this.events.push(event.type); }
  };
  runInNewContext(execution, { window });
  return { api: window.LimitlessCodeforcesExecution, events: window.events };
}
const { api: registry, events } = executionApi();
assert.equal(registry.selectProvider({ language: "cpp17" }), null, "nothing runs until the offline compiler registers");
const unregister = registry.registerProvider({ id: "local-test", label: "Local test", priority: 10, requiresNetwork: false, canExecute: (context) => context.language === "cpp17", execute: async () => ({ status: "Accepted", stdout: "" }) });
assert.equal(registry.selectProvider({ language: "cpp17" })?.id, "local-test");
assert.equal(registry.selectProvider({ language: "rust" }), null, "unsupported languages have no accidental provider");
unregister();
assert.equal(registry.selectProvider({ language: "cpp17" }), null, "provider unregister removes its adapter");
assert.equal(events.filter((event) => event === "limitless:execution-providers-changed").length, 2, "registration and removal both notify the workspace");

process.stdout.write("PASS Codeforces integrated practice UI contracts\n");




const standaloneWorkspace = readFileSync(new URL("../codeforces-red/workspace.html", import.meta.url), "utf8");
const workspaceController = readFileSync(new URL("../codeforces-red/workspace.mjs", import.meta.url), "utf8");
assert.ok(standaloneWorkspace.includes('id="cf-practice-draft-history"'), "standalone workspace exposes draft history");
assert.ok(standaloneWorkspace.includes('id="cf-practice-draft-conflict"'), "standalone workspace exposes draft conflict recovery");
assert.match(workspaceController, /await practice\.openOffline\(pack\)/, "offline switching waits for draft recovery");
assert.match(workspaceController, /limitless:codeforces-problem-closed/, "navigation updates after a successful close");
assert.match(workspaceController, /let savedRenderGeneration = 0/, "saved offline-list rendering has its own request generation");
assert.match(workspaceController, /if \(current !== savedRenderGeneration\) return;/, "a stale saved-list read cannot overwrite a newer render");
assert.match(workspaceController, /const opened = await practice\.openOffline\(pack\);[\s\S]*?if \(current !== generation\) return;/, "late offline opens cannot overwrite a newer navigation status");
assert.match(workspaceController, /const closed = await practice\.close\(\);[\s\S]*?if \(closed === false\)/, "browser back closes through the draft-preserving workspace controller");
assert.match(workspaceController, /if \(current === generation\) byId\("cf-practice-workspace"\)\.hidden = true;/, "an old offline save cannot hide a newer workspace");
assert.match(workspaceController, /let bulkSaveOwner = 0/, "bulk offline saves track ownership of their temporary UI lock");
assert.match(workspaceController, /bulkSaveOwner = current/, "each bulk offline save claims its own UI lock");
assert.match(workspaceController, /finally \{\s*if \(bulkSaveOwner === current\) \{[\s\S]*?bulkSaveOwner = 0;[\s\S]*?byId\("cf-practice-workspace"\)\.inert = false;[\s\S]*?button\.disabled = false;\s*\}\s*\}/, "a stale bulk save cannot unlock controls owned by a newer save, but releases its own lock after navigation");
assert.match(practice, /limitless:codeforces-navigation-started/, "online/offline problem navigation announces its start before awaiting storage");
assert.match(offline, /event\.detail\?\.source !== 'offline-library'/, "offline-library opens do not invalidate their own read but other navigation does");
assert.match(offline, /openOffline\(pack, 'offline-library'\)/, "offline-library open requests identify their navigation source");
assert.match(offline, /const packageMutationChains = new Map\(\)/, "offline package mutations share a per-problem serialization chain");
assert.match(offline, /function download\(problem\)[\s\S]*?serializePackageMutation\(idFor\(problem\)/, "offline downloads serialize with refresh and removal for the same problem");
assert.match(offline, /function refresh\(id\)[\s\S]*?serializePackageMutation\(id,/, "offline refresh cannot race a removal for the same problem");
assert.match(offline, /function remove\(id\)[\s\S]*?serializePackageMutation\(id,/, "offline removal is ordered after any active refresh");
assert.match(browserAudit, /Refresh\/remove race fixture/, "browser acceptance verifies a removed problem is not resurrected by a late refresh");
assert.match(browserAudit, /Stale offline package/, "browser acceptance rejects an offline package read completed after a newer navigation");
assert.match(practice, /close\(\) \{ return close\(\); \}/, "standalone navigation can request the draft-safe close operation");
assert.match(practice, /async function close\(\)[\s\S]*?if \(switchGeneration !== draftSwitchGeneration\) return false;[\s\S]*?if \(!flushed\)[\s\S]*?return false;/, "history navigation receives a false result when a close cannot safely complete");
assert.match(practice, /function rememberWorkspaceReturnFocus\(\)/, "practice captures the opener for keyboard focus restoration");
assert.match(practice, /function restoreWorkspaceReturnFocus\(\)/, "practice restores focus after closing the workspace");
assert.match(practice, /Array\.from\(fallbacks\)\.find\(element => !element\.closest\('\[hidden\]'\)\)/, "focus restoration skips catalogue targets hidden by the current view");
assert.match(practice, /function draftStorageFailureMessage\(error, recoveryAvailable\)/, "draft quota failures explain whether the browser recovery copy is available");
assert.match(practice, /function customTestStorageFailureMessage\(error, operation\)/, "custom-test quota failures preserve and explain the existing draft and tests");
assert.match(browserAudit, /Quota-failed checkpoint/, "browser acceptance covers named-checkpoint quota failure without replacing prior versions");
assert.match(browserAudit, /Quota-failed test/, "browser acceptance covers custom-test quota failure without changing saved tests or editor drafts");
assert.match(browserAudit, /localExecutionAcrossDisconnect/, "browser acceptance proves local execution survives a network disconnect");
assert.match(browserAudit, /remoteDisconnectState/, "browser acceptance proves remote execution is cancelled on disconnect");
assert.match(browserAudit, /remoteAfterLateResponse/, "browser acceptance rejects late remote verdicts after disconnect");
assert.match(browserAudit, /keyboard activation of the embedded close control/, "browser acceptance checks keyboard operation in the embedded workspace");
assert.match(browserAudit, /keyboard activation of the standalone close control/, "browser acceptance checks keyboard operation in the standalone offline workspace");
assert.match(browserAudit, /sameProblemReopenState/, "browser acceptance rejects stale IndexedDB completions after reopening the same problem");
assert.match(browserAudit, /stressAfterReopen/, "browser acceptance rejects stale stress completions after closing and reopening a problem");
assert.match(workspaceController, /limitless:codeforces-problem-closed/, "closing a problem notifies the stress workbench to invalidate its run generation");


