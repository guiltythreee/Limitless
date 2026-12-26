## Same-origin Judge0 gateway implementation — 25 December 2026

- PR #1529: [Route Judge0 through the existing same-origin Cloudflare Worker](https://github.com/guiltythreee/Limitless/pull/1529).
- Implementation branch: `fix/codeforces-judge0-same-origin-proxy-20261225`; current implementation checkpoint before this handoff update: `9566ec7a2ae3193f1ae7ae6385ee3fd4cf8440be`.
- Confirmed root cause remains the historical production CORS failure on Judge0 `POST /submissions`. Both embedded and standalone Codeforces workspaces now target `/api/code-execution`; the Worker proxies the existing Judge0 CE provider server-to-server.
- Worker request bounds: GNU++17 only (language ID 54), fixed `-std=gnu++17`, source ≤100,000 bytes, stdin ≤1,000,000 bytes, CPU 2 s + 1 s extra, memory 256,000 KB; upstream response ≤64 KiB and 15 s timeout. Same-origin browser context and token format are validated. No source, input, token or result persistence/cache.
- Exact-head checks already passed: Codeforces practice browser acceptance (run #51768126678), P6 learning player contracts including Codeforces practice/offline contracts (run #51768126738), Content Processing Engine (run #51768126766), development dashboard security/contracts (run #51768126693), guideline checks (run #51768126659), and Site navigation contract (run #51768126698).
- Remaining checks: Open-source tooling validation and non-production static export build are still running. Agent PR evidence gate needs a fresh exact-head run after its evidence-section formatting correction.
- No production deployment or live Judge0 request has been made. Merge only after all required checks pass; then use the existing manual release gate and verify a real production sample/custom run.

---

## Judge0 browser CORS recovery — 25 December 2026

- The learner-facing Codeforces workspace previously sent C++17 submissions directly from the browser to `https://ce.judge0.com`. The production integration history records that Judge0's `POST /submissions` response omitted `Access-Control-Allow-Origin`; the browser rejected the response as `Failed to fetch`, even though the upstream could have accepted the request.
- The previous origin denylist covered only the `workers.dev` hostname, so a custom production hostname could still select the broken direct-browser route.
- Recovery adapts the existing Cloudflare Worker and existing provider abstraction: both embedded and standalone workspaces now call the same-origin `/api/code-execution/submissions` route. The Worker makes the existing Judge0 CE request server-to-server and exposes only the token/result fields needed by the existing provider.
- The proxy accepts only same-origin browser requests, GNU++17 language ID 54, bounded source/input sizes, fixed compiler options and server-enforced CPU/memory ceilings. It validates polling tokens, restricts upstream URLs to the fixed Judge0 CE host, bounds response size and timeout, and does not cache or persist source code, input, tokens or results.
- No new hosted service, paid dependency, credential, database, execution provider, or compiler is introduced. Judge0 remains the existing optional online provider; the local compiler remains first priority when installed.
- Reuse decision: **Borrow** the current Worker routing, bounded-response helper, provider registry and existing Codeforces worker test suite. No separate proxy service or new test runner.
- Validation: added worker contract tests for submit/poll, same-origin enforcement, size/language/flag limits, method/token validation, fixed execution ceilings, rate-limit and upstream failure handling; updated provider and integrated workspace endpoint contracts. Exact-head CI and production route verification are required before deployment.
- No production deployment initiated by this change.

---

## Offline saved-read regression seam — 23 December 2026

- The browser audit's delayed-read test patched the existing public `LimitlessCodeforcesOffline.get()` method, but the delegated click handler called the same private function directly. The production stale-read guard was present; the test could not reach it.
- The click handler now obtains the package through the existing public API method. This preserves behavior while allowing the existing Playwright test to hold and release the real saved-package read, then verify that a newer navigation wins.
- Backup: `backup/codeforces-phase5-before-offline-read-test-seam-20261223`.
- Implementation commit: `f6ac09ced8760b5b7c5aca71dbbd8e79f6092ae1`. Exact-head browser acceptance is pending.

---

## Offline status after saved-package open — 23 December 2026

- Cold offline tabs may not receive an `offline` event after the workspace registers its listeners. The saved-package load path now applies the same runnability check after restoring the statement, so the offline execution limitation is visible even when the page starts offline.
- The browser audit already checks the live status region and editor help after cold offline open. This closes the initialization-order gap without changing package contents or execution-provider behavior.
- Backup: `backup/codeforces-phase5-before-offline-load-status-guard-20261223`.
- Implementation commit: `0b64a4cee3f61b904a6cf9b0dec6fdcd1f3988ed`. Exact-head validation remains pending.

---

## Offline provider availability guard — 23 December 2026

- The first offline guidance correction was too narrow: the provider registry can still select Judge0 while offline because provider capability and current network reachability are separate checks.
- The final guard now checks `providerCanRun()`, not only whether a provider was selected. A network-required Judge0 provider therefore produces the explicit offline-runtime status even though its capability probe still succeeds.
- The editor help also reports that a compatible local C++ runtime is required for offline execution and none is currently available. The existing Judge0 provider and offline data boundary are unchanged.
- Backup before this correction: `backup/codeforces-phase5-before-offline-provider-capability-guard-20261223`.
- Exact implementation commit: `b7472c2cfc9186097d369d2763d18fc872b3edd7`. Exact-head browser validation is pending.

---

## Offline execution availability correction — 23 December 2026

- The integrated browser acceptance run reached the cold-offline workspace and found that the execution limitation was not clearly communicated. The run buttons were disabled, but the status and editor help still showed the generic online Judge0 description.
- The workspace now explicitly reports that offline execution requires a compatible local C++ runtime, and that none is currently available; reconnecting restores the Judge0 CE route. The message is surfaced in the live status region and the editor's associated help text.
- The browser acceptance assertion now checks both locations. Existing provider selection and execution boundaries are unchanged; this is a user-facing availability correction, not a new runtime implementation.
- Backup before this correction: `backup/codeforces-phase5-before-offline-runtime-message-20261223`.
- Implementation commit: `f8360420c15be0a226280229d235184d3340beef`; acceptance assertion commit: `88b841537e225448dbcae4b54b27be5ec74ff09c`. Exact-head CI is pending.

---

## Refresh/remove race correction — 23 December 2026

- The exact-head browser audit exposed a real race: a refresh that had already started could still commit a replacement after the learner requested removal.
- The per-problem mutation queue preserved final operation order but did not invalidate the active refresh before its save. Removal now advances a per-package mutation generation immediately; refresh captures the generation and checks it after asynchronous package preparation and before opening the IndexedDB write transaction.
- The existing per-problem queue remains in place, so an already-started transaction completes before the queued removal. No new store, queue, dependency or persistence layer was introduced.
- Backup before the correction: `backup/codeforces-phase5-before-refresh-remove-race-guard-20261223`.
- Fix commit: `bd20e9f98ab9d601f079f4c63b353e63ca30df1e`. Exact-head browser and repository-wide CI are running; do not merge until they pass and manual keyboard/screen-reader review is complete.

---

# Current checkpoint — Codeforces workspace implementation reconciled — 23 December 2026


## Phase 5 recovery continuation — current-main integration (23 December 2026)

- Current main base: `a2b75706a3503eb6c9161d006f4f561102d7d27b`.
- Integrated branch head: `ac0ee6cd5d5ca8752f691cda0f9b5ad4b4dab350` (two-parent merge preserving current main plus the existing workspace branch).
- The provider-aware offline guard preserves local execution across disconnects; remote execution is cancelled and clearly reported.
- Custom-test and draft-history asynchronous operations now ignore stale completions after problem switches.
- Backup before the recovery corrections: `backup/codeforces-phase5-before-offline-provider-guard-20261223`.
- Tests remain unrun until the implementation batch is complete. No merge or deployment.

## Merged implementation

- Durable candidate drafts: PR #1250, merge commit 820c3873afa3bfbe7bfd8192b502ac094ff8202b. Per-problem drafts, version history, recovery and conflict handling use the existing offline IndexedDB database.
- Differential stress workbench: PR #1247, merge commit 43779bc23165ff65b6beb799e8576e7ee3d21de5. Candidate/reference controls, guided generators, bounded deterministic settings, mismatch display and custom-test counterexample replay are integrated into the existing workspace.
- Official submission history: PR #1241, merge commit bb0ea93d00107ed33762c17363948deaf859d1e9.
- Verdict-aware analytics: PR #1245, merge commit a344a053b0110335e65989b5f11d17f7c2c19f5a.
- #1191 is closed as completed. #1192 remains open pending a validated local execution provider and end-to-end stress acceptance. #1194 remains open for integrated workspace acceptance.

## Stress-workbench persistence and execution boundary

- The workbench persists reference code, generator parameters, seed, iteration/time limits and comparison mode in versioned per-problem localStorage keys. Settings survive reloads in the same browser profile; they are not cross-device synchronized.
- Confirmed counterexamples use the existing saveStressCounterexample API and per-problem customTests IndexedDB store. Automatic shrinking remains outstanding.
- Stress execution remains disabled unless a provider is local and declares dedicated-worker isolation, abort termination, hard output enforcement and hard memory enforcement. These claims must be backed by provider tests.
- Judge0 is a one-off remote execution provider only; it is never used for repeated stress loops.

## Compiler status — Phase 6, last

PR #1251 remains an isolated draft prototype, not a production provider. Its pinned Clang/WASI asset set is 43,830,819 bytes (41.80 MiB): clang.wasm.gz 18,587,745 bytes, wasm-ld.wasm.gz 10,853,545 bytes, and sysroot.tar.gz 14,389,529 bytes. The compiler/linker WASM cap is 1 GiB. Full GNU++17/sysroot compatibility, practical low-memory-device behavior, licensing/redistribution and final browser/offline acceptance are unresolved. The exact-head browser audit #51167525229 failed on the first portable fixture: bits/stdc++.h reaches the WASI signal.h hard error through csignal unless _WASI_EMULATED_SIGNAL is defined and -lwasi-emulated-signal is linked; std::thread is unavailable because WASI threads are disabled. Native GNU++17 reference fixtures passed in that run, but browser C++ compilation did not. Do not register or merge the prototype based on its header inventory or source guards alone.

## Phase 5 — offline/reconnect and browser recovery

PR #1271 extends the existing workspace lifecycle:

- Offline during online sample/custom execution aborts the active provider request. The running result card is marked cancelled; the existing execution-generation guard ignores late provider responses. The learner is told to reconnect and rerun. A cancelled execution is not represented as Accepted or as an official verdict.
- Offline during saved counterexample replay aborts that replay. Local-only differential stress runs remain independent of network state.
- An in-flight Codeforces statement fetch is aborted on disconnect. The existing request-generation guard prevents stale problem responses from rendering; the learner sees an offline-specific state, and the statement automatically retries on reconnect. Opening a saved offline package cancels the pending online fetch and clears its retry state.
- Reconnect refreshes provider availability in the existing practice/workbench controllers.
- Existing local problem packages, IndexedDB drafts/custom tests, localStorage settings/history and service-worker cache ownership are unchanged. No new connectivity manager, storage, cache or provider was introduced.
- Reuse decision: Borrow the existing execution controller/generation guard, replay AbortController, provider registry and online/offline events.

## Accessibility and Judge0 availability integration

- The accessibility changes originally proposed in PR #1263 are carried into #1271: editor instructions and custom-test explanations are programmatically associated, the editor panel has a heading, and the results container is a named region. Both embedded and standalone pages are covered by a contract test.
- The confirmed production-origin Judge0 POST CORS failure from PR #1066 is guarded in the existing provider adapter on https://limitless.beyondthelimits.workers.dev. PR #1266's availability explanation is carried into #1271; no source or input is sent to Judge0 on that origin. The disclosure changes when a local provider is selected.
- Original branches for #1263 and #1266 remain preserved. Their overlapping changes should not be merged independently after the integrated #1271 changes are validated.

## Remaining integrated acceptance

The final Phase 5 pass must cover desktop/mobile first-use and returning-user journeys, keyboard/screen-reader review, offline/reconnect behavior, quota/interrupted-write recovery, cancellation and stale results after problem switches/navigation, and both embedded/standalone entry points. Tests are deliberately unrun until this implementation batch is complete. No merge or deployment is authorized by this checkpoint.

---

## Codeforces submission-state and Unsubmitted queue — 22 December 2026 (merged and validated)

[PR #1230](https://github.com/guiltythreee/Limitless/pull/1230) merged as `91e7029926ccbaa72ed6eebfa1e940b16d85b236`; [issue #1190](https://github.com/guiltythreee/Limitless/issues/1190) is closed. The implementation extends the existing Codeforces explorer and does not create a second catalogue or learner-progress store.

- Root causes in the prior explorer: the linked-account query stopped at 10,000 submissions; `TESTING` and null verdicts were ignored and could be mislabelled as no submission; unavailable/signed-out account state could make every problem appear Unsolved; and Attempted included already-solved problems.
- Linked-account history uses the existing `fetchAllCodeforcesSubmissions` client (1,000-item pages, stable-overlap verification, existing request throttling, 100-page safety cap and bounded abort). Only a completed full-history snapshot may establish Unsubmitted.
- Snapshot v2 persists `submittedKeys`. Legacy v1 snapshots are partial: known positive Attempted/Solved evidence remains available with a stale label, but Unsubmitted stays disabled. Without a linked account or usable history, status is Unknown; no problem is falsely marked Unsubmitted.
- State meanings: Unsubmitted = no submission in a complete history; Attempted = at least one submission but no current official Accepted verdict (including pending/TESTING); Solved = Codeforces `OK`; Revisit = explicit learner flag; Bookmarked = existing saved-problem flag. Fresh full sync recalculates current verdicts, so rejudges are reflected. Local compiler/test results never affect these states.
- Revisit is stored alongside bookmarks in the existing cloud-synced `limitless.competition.codeforces-problemset.v2` record. Existing rating, topic, difficulty, catalogue-tier, practice-session, draft, custom-test and note flows remain intact.
- Online reconnect and linked-account changes trigger a fresh history sync. Browser acceptance covers desktop/mobile tabs, keyboard activation, ARIA state, pending submissions, multiple attempts, rejudges, signed-out state, legacy partial snapshots, stale complete snapshots and reconnect refresh.
- **Exact-head validation passed** on PR head `d1a6fb16a6aaed5d87a43b2be69e1e11b7128b51`: P6 contracts/builds, Codeforces Core rating integrity, Open-source tooling/browser acceptance (including the submission-status audit), static export asset assembly, read-only production smoke, Agent PR evidence, site navigation, dashboard security/contracts, virtual-contest browser acceptance and Content Processing Engine.
- The production deployment job was skipped; no production deployment was made. The read-only production smoke passed against the existing Worker. After a separately approved deployment, the manual smoke workflow can verify the new module using `include_codeforces_submission_state_asset` and the exact deployed Worker version.
- **Remote Judge0 status:** production-origin POST CORS remains blocked in [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066). No further diagnostic POSTs were sent. Do not claim remote execution works from the deployed browser until the provider response CORS policy is fixed. Browser-local compiler implementation is delegated separately and was not changed in this work.
- **Next workspace phase:** durable coding drafts and recovery, issue #1191. Keep compiler integration at Phase 6 of the delivery roadmap.

# Historical compiler research checkpoint — 22 December 2026

**Current Limitless main at the submission-state merge:** `91e7029926ccbaa72ed6eebfa1e940b16d85b236`  

> **Compiler-workstream boundary:** compiler implementation is delegated separately. Candidate comparisons below are retained as historical research, not current implementation instructions. Do not reopen broad candidate research or pull compiler work forward; follow Phase 6 of `docs/CODEFORCES_WORKSPACE_DELIVERY_ROADMAP.md` and the current compiler-agent handoff.

**Compiler evaluation:** [issue #1057](https://github.com/guiltythreee/Limitless/issues/1057)  
**Existing CPPBolt prototype:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059), still draft and not suitable for wholesale synchronization.  
**Prior compiler-audit PR:** [#1215](https://github.com/guiltythreee/Limitless/pull/1215) was based on an older main and is superseded by this current-main documentation update.

## Memory-limit refinement — guest cap proven; compiler cap needs reduction

A follow-up inspection of the archived [YoWASP/clang build recipe](https://github.com/YoWASP/clang/blob/develop/build.sh) found that its Clang/LLVM WebAssembly tools are linked with `-Wl,--max-memory=4294967296` (4 GiB). Correct the earlier shorthand that no compiler memory ceiling exists: the upstream recipe appears to set a hard 4 GiB linear-memory maximum, but that is not a practical per-run browser budget, and the exact pinned `@yowasp/clang@21.1.4-3` binaries' memory sections have not yet been inspected. A lower-cap rebuild is a possible experiment, subject to real compiler workload measurements.

Guest programs have a direct link-time cap path: append `-Wl,--max-memory=<bytes>` to the guest link. I tested the mechanism with the installed Clang 17/wasm-ld toolchain: a freestanding module linked with a 1 MiB maximum grew from 128 KiB to exactly 1 MiB; the next page-growth request returned `-1` and memory remained at 1 MiB. This validates generic wasm-ld behavior, not the exact Clang 21/WASI binary. The cpp·forge worker does not currently pass a per-run guest memory limit, so it still does not satisfy Limitless' provider contract.
Implementation ownership remains at the existing Codeforces execution-provider owner/boundary: adapt the cpp·forge Worker/WASI runtime behind that provider contract, pass the merged stress engine's memory budget through the existing execution context, and keep the current editor and `customTests` store unchanged.

**Updated resource disposition:** guest memory enforcement appears straightforward to prototype and test; compiler memory is currently capped at a generous 4 GiB by the upstream build recipe, pending verification of the exact pinned binaries and a lower-cap rebuild experiment. The independent compile/download timeout and unbounded pre-cap diagnostic buffer remain blockers. Output must be bounded before every append/decode/postMessage, not only at the final emit function.

## New candidate: cpp·forge / Clang-in-browser

- Re-audited [nothing12-glitch/cpp-forge](https://github.com/nothing12-glitch/cpp-forge) at source commit `d06d569694fec9360d97eef6f95c1f57b0f27023`. The MIT-licensed project vendors the MIT-licensed `devtoolry/clang-in-browser` worker and `devtoolry/tiny-wasi-host` runtime. It runs both Clang compilation and guest execution in one dedicated browser Worker. Unlike WASM-OJ's browser host, it does not require site-wide COOP/COEP headers.
- This is a better integration starting point than CPPBolt: compile is already off the UI thread and the guest has a minimal WASI host with no filesystem or network access. It is not a production-ready provider and its safety claims are incomplete.
- **Timeout gap:** the demo's 15-second timer is armed only after the Worker reports `ready`, so normal runs have no automatic compile/download deadline. The Stop control terminates the Worker, but user interaction is not a hard provider guarantee. The multi-case challenge path arms a timer earlier, but that does not fix the ordinary run path. Limitless must enforce an outer deadline from before Worker creation/postMessage through compile and execution, and terminate the Worker on expiry/abort.
- **Output gap:** the worker has a nominal 200,000-character `emit()` cap, but compiler output is first accumulated by `lineBuffered()` in a `pending` string until a newline arrives. A very long unterminated diagnostic can therefore grow without bound before the cap is applied. A hard byte budget must be enforced before every append, decode, buffer, and postMessage; stdout/stderr need one shared budget.
- **Memory gap:** the worker does not currently pass a per-run guest memory cap. Guest memory can be limited through `-Wl,--max-memory=<bytes>`; this was validated with local Clang 17/wasm-ld at 1 MiB (growth beyond the declared maximum returned `-1`). The archived YoWASP build recipe links the compiler tools with a 4 GiB maximum, but the exact pinned 21.1.4-3 binaries still need inspection and a lower-cap build must be benchmarked. Worker isolation alone is not a memory ceiling.
- **Toolchain/offline gap:** it downloads approximately 23 MB compressed from jsDelivr on first use, pinned to `@yowasp/clang@21.1.4-3`. The browser uses ordinary HTTP cache; no content-digest verification or Limitless service-worker/offline-library integration was found. The precompiled-header manifest checks compiler version consistency but not SHA-256. Limitless must pin and verify every compiler/runtime asset and cache it through its existing offline package/service-worker architecture.
- **Compatibility gap:** the project selects `-std=c++20`, not GNU++17. Its generated `bits/stdc++.h` shim covers a useful set of standard headers, but it is Clang/libc++ targeting WASI rather than GCC/libstdc++; GNU PBDS and other GCC-specific behavior remain unsupported until proven. The candidate has no dedicated automated test script/test suite in its package manifest. Run the exact Limitless GNU++17 corpus against native GCC and classify unsupported constructs explicitly.
- **License:** cpp·forge and its vendored worker/WASI host are MIT according to its repository notices. Its notices identify the downloaded YoWASP Clang package as ISC and LLVM/Clang/LLD as Apache-2.0 with LLVM exception, with libc++/WASI sysroot carrying additional licenses. npm currently presents conflicting license metadata: the package README says Apache-2.0 while the package sidebar says ISC; the upstream YoWASP repository is archived. Treat the package-level rights and bundled component notices as a release gate; do not redistribute the toolchain until the exact package contents and licenses are reconciled. This remains distinct from the MIT license on the wrapper project.
- **Disposition:** highest-priority isolated prototype candidate so far. Borrow the Worker/WASI integration pattern, not its editor, UI, task model, or storage. A Limitless spike must implement complete-operation timeout, hard output limits, enforceable compiler/guest memory ceilings, content-digest verification, existing offline-cache integration, and GNU++17 compatibility evidence before registering the provider.

## Existing alternatives — disposition unchanged

- **CPPBolt** at upstream `41257b1ca152d5f78ba386adf21389610e4b1540`: compile runs synchronously on the caller thread; output accumulation and memory ceilings are not safe; standard-library and GNU PBDS gaps remain. Not production-ready.
- **WASM-OJ / forge** at source tree `64c9665037e001f36e3ead976a658ea4adda8dc7`: strongest explicit deterministic resource-metering architecture, but browser deployment requires COOP `same-origin`, COEP `require-corp` and CORP `same-origin`; current Limitless worker/wrangler configuration does not supply them. Its package Node engine and Clang/libc++ WASI profile also require compatibility work. Borrow selectively; do not adopt its full SDK or storage model.
- **YoWASP** licensing discrepancy remains unresolved as described above. No paid or hosted compiler infrastructure is approved or provisioned.

## Product and architecture constraints

- Keep the agreed hybrid direction: browser-local WASM for offline practice, optional Judge0-compatible remote execution for online use.
- Reuse the existing `codeforces-execution.js` provider boundary, existing editor and `customTests` IndexedDB store, existing service-worker/offline-package architecture, and merged stress engine. Do not add a second editor, progress store, custom-test store, provider registry, or hosted service.
- The merged stress engine requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits. Capability declarations are a gate, not proof.
- No compiler runtime, production route, dependency, learner-facing UI, or new infrastructure was added by this evaluation. Judge0 POST CORS blocker [#1066](https://github.com/guiltythreee/Limitless/pull/1066) remains independent and unresolved; do not send more diagnostic submissions while it is open.

## Next acceptance gate

Build a disposable, non-production provider spike from the cpp·forge worker/WASI approach. First implement an outer deadline covering download, compilation and execution; bounded streaming output; and a defensible compiler/guest memory limit. Then pin/checksum all assets, integrate with existing offline caching, and run the full GNU++17/native-GCC differential corpus in supported browsers. If memory cannot be enforced in the browser, fail closed or use the approved optional remote provider for those runs; never claim the provider satisfies the stress contract.

---

# Differential stress counterexample persistence — reconciled with provider safety gate — 22 December 2026

**Implementation branch:** `reconcile/codeforces-stress-counterexamples-mainline-safety-20261222`
**Merged PR:** [#1210](https://github.com/guiltythreee/Limitless/pull/1210)
**Merge commit:** `f4b30e7368281b6953be8cecd25d7707ed7ead93`
**Base:** `6a920a717e14282870c54841b5d81e3e0aa805c4`
**Preserved source branch:** `reconcile/codeforces-stress-counterexamples-current-main-20261222`
**Preserved original branch:** `feat/codeforces-stress-counterexample-persistence-20261222`
**Known-good backup:** `backup/codeforces-stress-persistence-pre-20261222`

- Reconciles the counterexample-persistence work onto current `main` after the stress engine added mandatory provider safety capabilities. This PR does not alter or bypass those engine safeguards.
- Current mainline stress execution now rejects providers that do not declare dedicated-worker isolation, termination on abort, hard output caps and hard memory caps. No local compiler provider is registered yet.
- Reuses `codeforces-red/codeforces-offline.js` and the existing per-problem `customTests` IndexedDB store. `saveStressCounterexample(problem, result)` accepts only a confirmed mismatch with a valid uint32 seed, an iteration index within the 0–999 engine hard range, supported comparison mode, exact input and distinct expected/actual output.
- Stores the exact failing input and reference output as a normal custom test. The existing custom-test list/edit/run path replays it; exact-versus-token comparison mode is preserved. An explicitly empty expected output remains a comparison target, including after opening and saving the counterexample in the editor, until the learner changes that field.
- Extends the existing P6 practice contracts and Chromium practice/offline-library audit. Browser acceptance covers per-problem persistence, empty-output edit preservation, invalid receipts, out-of-range iterations, exact-mode replay and cleanup.
- No new store, database version, runtime dependency, compiler, remote request or learner-facing stress UI is introduced. Mainline deployment [#51066198814](https://github.com/guiltythreee/Limitless/actions/runs/51066198814) succeeded with Worker version `65318364-f8ab-4c2d-8483-6219ed7ade9d`; the persistence API is published but dormant until a learner-facing stress UI and a validated local compiler exist.
- **Validation:** merged exact implementation head passed P6 Codeforces practice contracts (run `51065396390`), Chromium practice/offline-library acceptance and open-source tooling checks (run `51065397196`), all five non-production static exports plus Cloudflare asset-tree assembly (run `51065396428`), and development-dashboard security/contract tests (run `51065396499`). The Agent PR evidence gate passed on run `51065438038`.
- **Reuse decision — Borrow:** preserve the merged provider-neutral stress engine and current provider-safety contract; extend only the existing custom-test persistence adapter and its established tests.

---

# Current checkpoint — Codeforces differential stress engine merged — 22 December 2026

**Merged PR:** [#1197](https://github.com/guiltythreee/Limitless/pull/1197)  
**Merge commit:** `5632f03ae6237cd152cabede47efdc700b3ac045`  
**Exact tested PR head:** `c874ac0b3174477a09c3a3545ee443b6824b79b3`  
**Scope:** dormant provider-neutral differential stress engine, structured generators and hard-resource provider contract; no learner UI or compiler runtime integration.

- Merged the seeded candidate/reference stress orchestrator and bounded array, matrix, string, tree and graph generator templates. The engine uses the existing provider contract, runs both programs through the same provider, rejects network providers before sending source/input, and returns a replayable first mismatch.
- The capability declaration is a gate, not proof: the future local provider must independently test actual worker termination, output truncation and memory-ceiling enforcement before advertising these guarantees.
- [PR #1206](https://github.com/guiltythreee/Limitless/pull/1206) merged the hard-resource contract: a local stress provider must declare dedicated-worker isolation, termination on abort, output-cap enforcement and memory-cap enforcement. The engine now passes each reference/candidate run its time, output and memory budgets (256 MiB default memory; 512 MiB hard ceiling). The first exact-head P6 run exposed a cross-realm array assertion in the test harness; after normalizing with `Array.from`, the exact-head P6, Agent PR evidence and repository-wide browser-quality, workflow-security, OSV and integration-health checks passed.
- **Test evidence:** documentation-only change; exact two-file diff and readback were verified. No application tests are applicable because no runtime or source behavior changed.
- Exact-head P6 contract tests passed, including stress-engine and generator tests. Repository-wide browser-quality, workflow-security, OSV, Python verifier and integration-health checks passed on the PR head.
- The Agent PR evidence gate did not pass for #1197: the draft run skipped, post-merge run [#51061080342](https://github.com/guiltythreee/Limitless/actions/runs/51061080342) failed on missing evidence sections, and run [#51061384069](https://github.com/guiltythreee/Limitless/actions/runs/51061384069) failed because substantive validation prose was absent. The amended PR body cannot retroactively pass those runs.
- Mainline deployment [run #51061137520](https://github.com/guiltythreee/Limitless/actions/runs/51061137520) completed successfully, including static export freshness, asset exclusion, deployed Codeforces provider/routes, Maths Trainer production experience and production search-index checks. This deployment publishes the merged mainline revision; it does not enable stress testing in the learner workspace.
- The feature is not yet usable by learners: no candidate/reference editor controls, generator builder UI, saved stress-session history, counterexample persistence/shrinking, or browser acceptance for the complete flow.
- The production workspace still has Judge0 CE as its only registered provider. Its actual browser-origin POST is blocked by a missing CORS response header ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)); do not use remote Judge0 for bulk stress loops. The browser-local compiler prototype [#1059](https://github.com/guiltythreee/Limitless/pull/1059) remains draft due unresolved package redistribution/licensing scope and real-device storage/eviction validation.
- Next integration must use a local provider that can guarantee worker termination on cancellation/timeouts and enforce output/memory limits, add the learner-facing workflow to the existing editor, and persist failing inputs through the existing `customTests` IndexedDB store. No parallel storage, public remote stress loop, paid service, or new hosted infrastructure is authorized.

Related product work: [#1192](https://github.com/guiltythreee/Limitless/issues/1192), integrated roadmap [#1194](https://github.com/guiltythreee/Limitless/issues/1194), compiler/provider boundary [#1057](https://github.com/guiltythreee/Limitless/issues/1057), draft durability [#1191](https://github.com/guiltythreee/Limitless/issues/1191).

---


# Codeforces Practice Workspace and Offline Problem Library

## Current catalogue curation and production state — 22 December 2026

**Merged:** [PR #1138](https://github.com/guiltythreee/Limitless/pull/1138). **Latest production release:** source commit `44f148b743cdc9cfc344f42071c8420351ac33e8`, Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699). That exact-version release verified the Codeforces execution-provider asset.

- The catalogue now has **189 unique pinned Core problem keys** after PR #1150, with a one-to-one deterministic rating fixture and no duplicate identities.
- Ordering remains **Core → Popular → Recent → Niche**. Core entries are ordered by current live solve count, then dynamic Popular/Recent selections and progressively more niche, topic-balanced entries.
- Rating buckets remain 100 points below 1200, 200 points from 1200 through 1999, and 100 points from 2000 onward.
- Core coverage is enforced in every exact 100-point rating band from 900 through 3500: at least five standards per exact rating. PR #1150 closed the 900–999 gap by adding 1850-D and 1883-B (both 900-rated). The 2900 band has six; every 3000–3500 band has at least five. This provides at least ten Core entries in each 200-point 1200–1999 bracket.
- The 900-rated Core additions are 1850-D and 1883-B.
- The curated 2900–3500 standards include:
  - 2900: 741-D, 2152-G, 2115-D, 2152-H1, 19-E, 364-D.
  - 3000: 526-F, 739-E, 914-F, 618-F, 1446-D2.
  - 3100: 2101-E, 2127-H, 765-F, 896-E, 438-E.
  - 3200: 487-E, 573-E, 1037-H, 1017-G, 1810-G.
  - 3300: 2122-G, 576-E, 700-E, 2135-E1, 1063-F.
  - 3400: 1491-H, 843-D, 1827-E, 1630-F, 1119-F.
  - 3500: 2159-E, 1305-G, 1264-F, 2129-F1, 1707-E.
- Popular quota (40), Recent quota (30), 250-per-rating cap, rolling freshness and topic-balanced Niche selection remain unchanged. Current Codeforces API ratings/tags determine each problem's actual bracket; the pins are stable identities, not hard-coded rating overrides.
- Exact-head P6 [#51030012347](https://github.com/guiltythreee/Limitless/actions/runs/51030012347), Open Source tooling [#51030012823](https://github.com/guiltythreee/Limitless/actions/runs/51030012823) and Agent evidence [#51030051574](https://github.com/guiltythreee/Limitless/actions/runs/51030051574) all passed before merge.
- The earlier production release [#51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082) verified the Codeforces catalogue, practice, execution-provider, offline-library, service-worker and CSS assets and 19 routes. The latest release [#51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699) explicitly verified `/codeforces-red/codeforces-execution.js` against Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9` and verified the published Lectern viewer assets.

**Editorial note:** solved count is a popularity proxy, not a substitute for expert judgement. The Core tier is a stable curated shortlist; the runtime still uses current problem ratings/tags and live solve counts.

**Status:** The integrated workspace, offline problem library, package hardening, browser-storage protection, configurable Judge0 endpoint and learner-authored custom tests are merged. Relevant implementations: [PR #1011](https://github.com/guiltythreee/Limitless/pull/1011), [#1040](https://github.com/guiltythreee/Limitless/pull/1040), [#1042](https://github.com/guiltythreee/Limitless/pull/1042), [#1049](https://github.com/guiltythreee/Limitless/pull/1049), [#1052](https://github.com/guiltythreee/Limitless/pull/1052) and the [GNU++17 reference corpus in PR #1058](https://github.com/guiltythreee/Limitless/pull/1058). The latest verified production release was built from source commit `44f148b743cdc9cfc344f42071c8420351ac33e8`; Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699).

**Current implementation:** PR #1011 provides the integrated Codeforces workspace and selected-problem offline library; PR #1040 hardens package validation, IndexedDB transaction handling, corruption recovery and refresh; PR #1042 exposes browser persistent-storage protection; PR #1049 makes the Judge0 CE base configurable; PR #1052 adds learner-authored custom tests in a separate IndexedDB store. The production editor still uses Judge0 CE for execution.

**Superseded candidate:** [PR #972 — Integrated Codeforces Practice Workspace](https://github.com/guiltythreee/Limitless/pull/972) is closed unmerged; its branch is preserved. Do not merge both implementations.

**Related existing work:** [PR #992 — Virtual contest storage recovery](https://github.com/guiltythreee/Limitless/pull/992) is supporting storage reliability work, not the coding-workspace deliverable.

## Implementation status (2026-12-22)

Validated implementation:
- Existing Codeforces catalogue rows launch the integrated workspace for standard and Gym problems.
- Sanitized statement rendering, public sample extraction, C++17 editor, problem-local browser drafts, asynchronous Judge0 CE sample execution, and manual Codeforces submission handoff.

### Statement math and production acceptance

The online renderer was merged in PR #1173 (`cbd99c2aa9034c263920a06535029370a7220e44`). Cold-offline dependency closure was added in PR #1195 (`beba9369e5dc7f568f8bc641f27d96d2e0db326c`) and deployed to Worker `70756ce2-ebb5-4a70-8461-242edc7c2782` in deployment run [#51056088625](https://github.com/guiltythreee/Limitless/actions/runs/51056088625). Production verification checked the Codeforces practice route, execution-provider asset and offline service worker with `LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER=1`; the 19-route static smoke passed. Exact-head Chromium acceptance verifies KaTeX stylesheet/font caching and cold offline statement reopening.
- Statement math uses the existing KaTeX 0.16.9 renderer and triple-dollar delimiters. The Codeforces service worker precaches the renderer, auto-render extension, stylesheet and all referenced fonts, so saved statements retain formatted math on a cold offline reopen. The pinned CDN requests use CORS-enabled tags, and only the KaTeX 0.16.9 asset prefix is intercepted; unrelated cross-origin traffic is unchanged.
- IndexedDB problem packages, individual catalogue downloads, selectable rows, bulk download for the current catalogue page, and a **My Offline Problems** library with open/remove/refresh actions.
- Statement images are fetched through a same-origin Worker endpoint. It accepts HTTPS `*.codeforces.com` hosts only, rejects redirects and unsupported MIME types, and streams at most 1 MiB per image. Packages cap embedded images at 4 MiB total; unavailable images are reported rather than silently omitted.
- A scoped service worker caches the Codeforces app shell and serves the cached page on navigation failure. The learner must visit the Codeforces page online once so the worker can install and populate its cache.
- PR #1040's canonical package validator retains malformed records as removable repair items, waits for IndexedDB transaction completion, closes late connections after blocked opens, and adds online-only per-problem refresh. Failed refreshes preserve the previous good package.
- PR #1042 reuses the existing storage-health UI to request persistent storage and show quota estimates. A grant cannot prevent manual site-data clearing, profile loss or device failure.
- PR #1049 makes the Judge0 CE submissions base configurable; the public `https://ce.judge0.com` remains the default. Submission creation and token polling share the same validated resolver.
- PR #1052 adds custom tests per Codeforces problem in a separate `customTests` IndexedDB object store, indexed by `problemId`. The additive database v1-to-v2 migration creates that store without deleting existing v1 problem packages. Custom tests can be created, edited, removed and run through the existing Judge0 path. They remain local to this device; running them sends source and inputs to the configured Judge0 service and requires internet.
- PR #1058 adds six portable GNU++17 fixtures, a PBDS remote-only fixture, and compile-error/timeout/output-limit harness cases. The native GNU++17 runner is a reference baseline for local-compiler evaluation, not a browser compiler.
- Exact-head validation for the merged workspace and storage changes includes cold-offline Playwright acceptance, package restoration, image embedding, draft restoration, transaction abort/corruption recovery, refresh failure/success, storage-protection grant/denial, and the v1-to-v2 custom-test migration preserving an existing downloaded package.
- Production release [run #50909621610](https://github.com/guiltythreee/Limitless/actions/runs/50909621610) deployed main `3f0068461be92714757ad6f0656cc841860dc006` as Worker `788efd15-5fec-4d4e-8c2c-54a08903a232`. It verified the Codeforces route and six Codeforces assets, all 18 published routes, the four central Downloads assets, excluded source/build paths, Open Source tooling, Maths Trainer browser/progress checks and the 353-document search index.

## Execution provider boundary — 22 December 2026

The practice workspace now delegates each sample/custom-test execution through `codeforces-red/codeforces-execution.js` instead of owning the Judge0 submission and polling lifecycle.

- `window.LimitlessCodeforcesExecution.registerProvider(provider)` registers an adapter with a stable `id`, `label`, numeric `priority`, `canExecute(context)` capability check, `execute(context)` method and optional `requiresNetwork` flag. Providers default to network-required; a local runtime must explicitly set `requiresNetwork: false` before its controls are enabled offline. Lower priority values are considered first.
- The default `judge0-ce` adapter remains the remote fallback. It maps the workspace's provider-independent `language: "cpp17"` context to Judge0 language ID 54, submits the C++17 compiler options, polls the submission token and returns normalized `status`, `stdout`, `stderr`, `compileOutput`, `time` and `memory` fields.
- A future browser-local WASM adapter can register at a higher priority and return `requiresNetwork: false`. The workspace selects a provider per test case; if the local adapter's capability check declines unsupported syntax (for example PBDS), the Judge0 adapter is selected. Runtime failures are surfaced rather than silently re-running the same source remotely.
- The run controls remain available offline when the selected provider does not require a network connection. Provider registration/removal dispatches a workspace event so availability is recalculated.
- The browser acceptance audit registers a deterministic mock local provider, proves supported source is routed locally without a Judge0 request, then proves unsupported source falls back to the remote adapter. This validates the routing contract, **not** the WASM compiler itself.
- The existing production editor still uses Judge0 CE because no local WASM provider is registered in production. The provider asset was verified against the exact deployed Worker version by [deployment run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699); this confirms publication and availability of the registry script, not successful execution against the external Judge0 API. The isolated WASM prototype in PR #1059 remains unmerged and unintegrated pending package-license clarification and real-device persistent-storage/eviction validation. PR #1066's direct production-origin Judge0 POST acceptance still has a CORS failure; do not claim the remote fallback is verified from the live browser origin until that check passes.
- This provider-boundary change does not provision a new service, proxy, API key, paid infrastructure or production compiler deployment.


## Live problem catalogue curation — 22 December 2026

The Codeforces explorer is a live API catalogue, not a committed list of problem IDs. It requests `problemset.problems` on every page load and explicit Sync. The optional `scripts/build-codeforces-catalogue.mjs` output is for deterministic virtual-contest generation; it is not the explorer's production data source, and `codeforces-red/catalogue.json` is not a committed production catalogue.

### Audit findings

- The selector already read Codeforces' current `problem.rating`, `tags` and aligned `problemStatistics[].solvedCount`, but its final display sort reordered same-rating problems alphabetically. That discarded the selector's popularity ranking.
- Freshness previously depended on fixed contest-ID cutoffs from 2021/2023 and applied only to ratings 800–1200. Higher ratings could keep arbitrarily old non-core problems.
- The preset filters were too broad (800–1200, 1200–1600, 1600–2000 and 2000+), so learners could not work through the requested progression.

### New selection and ordering contract

- Pin a small hand-curated set of canonical Codeforces staples by stable `contestId-index`. A pin is included only when present in the live API. Its current API rating and tags determine where it appears; a re-rating moves it automatically. The fixed `lord_limitless` replacement process does not remove a pinned core problem.
- For each exact rating, keep at most 250 problems: pinned **Core** problems first; then the 40 most-solved non-core problems as **Popular**; then up to 30 additional problems from the newest contests as **Recent**; finally fill remaining places with topic-balanced **Niche** problems. Popularity uses the current Codeforces solve count, and tie-breaks use contest recency and problem name.
- Compute the latest regular contest ID and latest Gym contest ID separately from the current API response because Gym uses a distinct 100000+ ID namespace. Each namespace gets its own rolling 220-contest recent-priority window and 650-contest maximum non-core history. Older non-core problems are excluded, while pinned regular-contest staples remain available. These thresholds roll forward without code edits or another API request.
- In each selected rating bracket, order all Core → Popular → Recent → Niche rows before moving to the next bracket. Easiest/hardest ordering remains available within a bracket, and explicit name sort remains available. Each row displays its curation tier.
- The fixed-handle personal replacement remains limited to ratings 800–1000 and exact rating + complete tag-set matches. Replacements must come from the eligible rolling history; an unavailable match is dropped rather than silently changing topics.

### Rating bracket progression

| Rating range | Bracket width |
|---|---:|
| 800–899, 900–999, 1000–1099, 1100–1199 | 100 |
| 1200–1399, 1400–1599, 1600–1799, 1800–1999 | 200 |
| 2000–2099 through 3400–3499 | 100 |
| 3500+ | Open-ended |

The default view is 800–899. “Any rating” and the advanced custom range remain available.

### Validation boundary

The catalogue is refreshed from Codeforces at runtime, so current solve counts, contest IDs and ratings—not a manually copied static snapshot—drive ranking. The selection contract tests use deterministic fixtures to verify tier caps, per-bracket ordering, dynamic freshness, pinned old staples, stale-problem exclusion, uniqueness and exact-tag replacement. The browser acceptance workflow continues to exercise the real catalogue page and integrated practice workspace against a controlled API response.

### Statistics identity integrity — PR #1114

The selector builds the authoritative popularity map using the composite `contestId-index` identity. It retains a compatibility fallback to the parallel `problemStatistics[index]` row only when that row has no complete identity or its identity matches the problem. When a positional row explicitly identifies a different problem, the selector ignores that row and assigns no positional solve-count fallback to the current problem; it cannot borrow another problem's popularity count.

- Regression fixture: a rating-900 problem has no matching keyed statistics record, while its same-position row explicitly identifies a different problem with 900 solves. The first problem receives 0 fallback solves; the second still receives its 900 solves from the keyed map.
- Existing fixtures remain for reordered keyed statistics and identity-free positional fallback.
- Exact PR head `ff37389f6857a19faa88048a54e19a260644ac5c`: the P6 selector contracts passed in both workspace matrix jobs; Codeforces UI/Worker contracts passed; real Chromium Codeforces practice/offline-library and Virtual Contests recovery audits passed; the Agent PR evidence gate passed.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) merged as `b2cae84c78f7f02eaef4aadc38b150262969f874`. The merged change is included in verified production main `98b76c4b93856a5411772aa64cc774ebb3ac99cd`, deployed as Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7` by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452). The exact Worker smoke verified `/codeforces-red/` and its `codeforces-problems.js`, practice, offline, service-worker and CSS assets.

This validates the identity guard and shipped assets, not a manual editorial review of the current live problem feed. The feed could not be retrieved item-by-item in this audit environment.

### Partial statistics identity correction — PR #1123

Codeforces documents `ProblemStatistics.contestId` as optional while `index` remains present. The positional compatibility path must therefore reject any contradictory identity component it can observe, not only a complete `contestId-index` pair.

- The selector rejects a positional row when its string `index` differs from the problem's string `index`, even if the statistics row omits `contestId`.
- It also rejects a positional row when both rows supply contest IDs and the numeric IDs differ.
- It still accepts a positional fallback when no available identity component contradicts; a complete keyed `contestId-index` match remains authoritative.
- Regression fixture: a rating-900 problem `2900-A` has no keyed statistics row, while its same-position partial statistics row is `{index:"B", solvedCount:900}`. The problem receives zero positional solves; `2901-B` retains its 900 solves via its full keyed record.
- Exact-head P6 [#51011922282](https://github.com/guiltythreee/Limitless/actions/runs/51011922282), Open-source tooling/browser acceptance [#51011922969](https://github.com/guiltythreee/Limitless/actions/runs/51011922969) and Agent PR evidence [#51011922394](https://github.com/guiltythreee/Limitless/actions/runs/51011922394) passed on head `f575cc67768c0ed60e6841f359b503deb377295b`.
- [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) merged as `a9d25683561e7f701246337e58d1f84c982b3acf`. Production deployment [#51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658) completed successfully and smoke-verified Worker version `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`, including the live Codeforces catalogue route and its problem/practice/offline assets.

This closes statistics-identity misattribution for the available identity fields. It does not constitute a manual editorial review of the current live problem feed or every rating bracket.




### Durable Core rating-integrity gate — merged in PR #1159

The Core seed and deterministic fixture contain 189 unique `contestId-index` identities after merged PR #1150. The fixture is a selector-test input, not an authority for ratings: Codeforces' live `problemset.problems` response is authoritative.

- The dedicated audit script checks one-to-one seed/fixture identity parity, duplicate keys, live problem presence, exact fixture-vs-API ratings, and confirms the production selector retains each pin in its Core tier.
- The dedicated workflow runs the deterministic selector test and live API audit for PRs touching the Core seed, fixture, audit script or workflow; it also runs weekly and supports manual dispatch. API retrieval failures fail closed after bounded retries.
- No runtime selection logic or production data changes are intended.
- [PR #1159](https://github.com/guiltythreee/Limitless/pull/1159) merged as `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b` after exact-head validation.
- Exact-head live rating/Core-placement audit passed [run #51040755173](https://github.com/guiltythreee/Limitless/actions/runs/51040755173); dashboard contracts [#51040755132](https://github.com/guiltythreee/Limitless/actions/runs/51040755132), Agent PR evidence [#51041219290](https://github.com/guiltythreee/Limitless/actions/runs/51041219290), static export staging [#51040755098](https://github.com/guiltythreee/Limitless/actions/runs/51040755098), and Open Source tooling/browser validation [#51040755597](https://github.com/guiltythreee/Limitless/actions/runs/51040755597) also passed.
- The gate is CI-only and does not alter production selector behavior or require deployment.

### Canonical Core coverage and rating-fixture correction — PRs #1129 and #1131

PR #1129 expanded the existing `CORE_PROBLEM_KEYS` set to 80 unique stable `contestId-index` keys. It includes the 40 most-solved 800-rated classics from the Codeforces rating-ascending problemset, plus canonical older problems across additional rating levels. Each pin is still included only when present in the live API; the problem's live API rating and tags determine its displayed bracket. No static snapshot or parallel catalogue source was created.

PR #1129's deterministic `auditedCore` fixture originally assigned four canonical problems to the wrong ratings. PR #1131 corrected those fixture values:
- [313-B — Ilya and Queries](https://codeforces.com/problemset/problem/313/B): **1100**, not 1200.
- [456-A — Laptops](https://codeforces.com/problemset/problem/456/A): **1100**, not 1200.
- [1056-D — Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D): **1600**, not 1800.
- [13-E — Holes](https://codeforces.com/problemset/problem/13/E): **2700**, not 1900.

These corrections affect the synthetic test fixture only. Production reads current ratings from Codeforces; no runtime selector, learner data or API contract changed in PR #1131.

- [PR #1129](https://github.com/guiltythreee/Limitless/pull/1129) merged as `81a8f3343db0302313651e63cb2518e1273de2e3`; it introduced the expanded Core set and moved `catalogue-selection.test.mjs` into the owning P6 Codeforces contract job.
- [PR #1131](https://github.com/guiltythreee/Limitless/pull/1131) merged as `1afc5ec42fa743b9e137686a3b66980cd7079988`; its only changed file was `codeforces-red/catalogue-selection.test.mjs`.
- Exact-head P6 [#51019589796](https://github.com/guiltythreee/Limitless/actions/runs/51019589796), Agent PR evidence [#51019589530](https://github.com/guiltythreee/Limitless/actions/runs/51019589530), and Open-source tooling/browser acceptance [#51019590183](https://github.com/guiltythreee/Limitless/actions/runs/51019590183) passed on `403a663448490b6974e221cae6d3f912b41bcec3`. The selector test and integrated practice UI contracts passed; the browser suite also passed the Codeforces practice/offline-library and Virtual Contests recovery audits.
- Production deployment [#51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750) deployed main `1afc5ec42fa743b9e137686a3b66980cd7079988` as Worker `aefe5d20-f7dd-4795-aa10-a64c7a74955e`. It verified the published Codeforces route and its six explorer/workspace assets.

**Remaining editorial work:** tests assert Popular and Recent tiers in every 100-point band from 2000 through 3500, but the explicit Core fixture does not contain a separately curated standard for every one of those bands. The current live feed has not received a full manual, item-by-item audit across every rating bracket. Do not describe the current Core list as a complete editorial catalogue; keep popularity ordering separate from an expert judgement of canonical importance.

## Remaining release checks and limitations

- **Compiler/runtime:** no production compiler is integrated or bundled in the browser. Online C++17 sample and custom-test execution uses the external Judge0 CE endpoint. Offline reading, drafts and custom-test storage work; compiling/running code still requires internet. Hidden Codeforces tests are not downloaded, and passing local samples/custom cases is not an official verdict.
- **Judge0 live-origin validation (blocked):** [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066) ran the real Chromium workspace flow against production with a fixed program that reads `21` and prints `42`. `OPTIONS /submissions` returned HTTP 200 and allowed the deployed origin; `GET /languages` returned HTTP 200. The actual browser `POST /submissions` response omitted `Access-Control-Allow-Origin`, so Chromium blocked it and the workspace showed `Failed to fetch`; no token was exposed to the browser, no result polling occurred and no compilation result was received. This is a CORS response-header failure, not evidence of a compiler defect. The read-only `/config_info` endpoint reports `enable_wait_result: false`, so `wait=true` is not an available fallback. Do not repeat live POSTs until the response CORS policy is corrected; the upstream may process a POST even though the browser cannot read the response.
- **Local WASM evaluation:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) is an isolated Clang/WASI prototype using the shared compatibility corpus. It is not integrated into the production editor, is not an offline-first compiler, and does not establish full GNU++17/libstdc++ parity. Keep its route and toolchain assets out of production until compatibility, size, security, license, offline-cache and weak-device gates pass.
- **Execution architecture:** the agreed direction is hybrid and provider-independent: browser-local WebAssembly compilation/execution for offline practice, plus an optional remote Judge0-compatible provider for online execution. The remote provider may remain external or be moved under Limitless control in a later infrastructure decision. Do not self-host Judge0, provision paid/hosted infrastructure or change provider requirements without explicit approval.
- **Storage schemas:** the IndexedDB database is v2 with a separate `customTests` store; the downloadable problem-package schema remains v1. Do not conflate the database version with the package version or destructively rewrite saved packages.
- Browser persistent storage is best-effort. Quota failures surface through the existing CP storage-health banner with a retry; browsers may decline persistent storage.
- The offline library and Virtual Contests are siblings of the initially hidden practice workspace, not descendants. Preserve this navigation behavior.
- The image proxy rejects credential-bearing URLs and URLs longer than 2,048 characters in addition to enforcing HTTPS Codeforces hostnames, supported image MIME types, redirect rejection and byte limits.

Keep these implementation facts current as the workspace evolves.

## Product goal

Build an integrated Codeforces practice environment inside Limitless. A learner should be able to open a problem from the existing Codeforces catalogue, read it, write and run C++17 code, save their work, and practise without being forced to switch between Limitless and Codeforces for the normal practice loop.

Extend that same workspace with an offline problem library: while online, learners select and download individual problems or sets; later, they can browse downloaded problems, read statements, open the coding workspace, save drafts, and create or edit custom tests without an internet connection. Running code still requires the configured online Judge0 service until a validated local runtime is shipped.

Do not create a parallel Codeforces catalogue or a second coding workspace. Extend the existing Codeforces Red / Practice experience and preserve its current navigation and visual language.

## Core online workspace

The intended flow is:

1. Learner opens a problem from the existing catalogue.
2. Learner selects **Solve here** and enters the integrated workspace.
3. The workspace displays the problem statement and extracted public sample tests.
4. Learner writes C++17 in the in-page editor.
5. Learner runs the sample tests and sees compilation status, output, expected output, and errors.
6. Drafts are saved locally and restored for the same problem.
7. When ready, learner can use a deliberate handoff to the official Codeforces submission form. Do not silently submit or automate account login/submission.

### Existing implementation direction

PR #1011 is the merged implementation baseline, extended by PR #1040's storage hardening. PR #972 is the superseded candidate; do not merge both. The shipped architecture includes:

- Problem launch from the existing catalogue, including standard and Gym problems.
- Statement retrieval through the existing same-origin Worker boundary and safe rendering/sanitization.
- Public sample extraction.
- C++17 editor.
- Sample execution through Judge0 CE.
- Local per-problem drafts.
- Manual final-submission handoff to Codeforces.
- Stale-request/run isolation so output from a previous problem cannot overwrite the currently selected problem's state.

Before changing this work, inspect the current PR branch and current `main`, repository instructions, existing routes and tests. Reconcile the PR with current `main` without discarding unrelated current-main Worker functionality. Preserve working implementation and create a backup ref before risky rebases or edits.

## Offline problem library

### User-facing capabilities

- Add a clear **Download** action to a problem and a way to select/download a set of problems from the existing catalogue.
- Add a **My Offline Problems** view within the existing Codeforces experience.
- Show download state and allow learners to open, remove, or refresh a downloaded package.
- Open a downloaded problem with no network connection.
- Keep the statement readable, including images and formatting where practical.
- Store problem metadata, constraints and public sample inputs/outputs in the problem package. Store learner-authored custom tests separately in the `customTests` IndexedDB object store.
- Open the same coding workspace from an offline problem.
- Save and restore drafts locally while offline.
- Run available tests offline only when an actual local/browser execution runtime is installed and supported; otherwise clearly distinguish saved/offline workspace availability from execution availability.

### Problem package contents

A downloaded package should contain, at minimum:

- Stable Codeforces problem identity (contest ID, index, and problem type where applicable).
- Canonical problem URL and package schema version.
- Problem title, rating/tags when available, time and memory limits, and statement language/content.
- Statement assets required for offline rendering, with safe relative references.
- Public sample tests.
- Download timestamp and source/update metadata.
- Do not embed learner-authored custom tests in the source problem package; they have a separate local store and lifecycle.

Use stable IDs and versioned package formats. Downloads must be atomic: a partially downloaded or invalid package must not appear as a usable offline problem. Refreshing a package must preserve learner drafts and custom tests. Removing a package must not silently remove drafts or unrelated progress.

### Offline storage and caching

- Inventory existing storage abstractions and offline-related work before selecting a mechanism.
- Prefer a browser-supported durable store appropriate for larger structured packages and assets (likely IndexedDB) rather than putting statement bodies/assets into localStorage.
- Use a service worker/Cache Storage only where it materially supports application shell and static asset availability; do not introduce a second competing cache system.
- Reuse existing storage-health, quota and recovery conventions where compatible. Check available storage and surface quota failures clearly.
- Keep downloaded problem packages and learner-authored drafts local-first. Do not add them to Supabase/cloud-sync allowlists without an explicit product decision.
- Handle interrupted downloads and quota exhaustion gracefully. Corrupt packages are identified and removable; list/get wait for transaction completion; refresh preserves the last-known-good package. Schema upgrades and browser storage eviction remain follow-up work.
- Never claim a problem is available offline until all required package assets have been stored and verified.
- Do not download the whole Codeforces archive by default. Downloads are explicitly selected by the learner.

## Offline code execution: separate decision

Offline problem access and offline compilation are separate features.

The current online workspace uses a hosted Judge0 CE service. That service cannot execute code when the learner is disconnected. Do not imply that saving a problem makes Judge0 execution available offline.

Possible future approaches:
- Browser-local C++ compilation/execution through a WebAssembly-based toolchain, if bundle size, browser compatibility, performance, and sandbox limitations are acceptable.
- An installable/local native toolchain or companion application, if a browser runtime is too large or restrictive.
- Optional future online backend: Judge0 CE operated under Limitless control. This remains an infrastructure decision requiring explicit approval and does not provide offline execution.

Do not bundle a large compiler/runtime into the first offline problem-download release without an explicit decision. First deliver problem packages, offline statement access, offline workspace/drafts, and public/custom test storage. Keep the execution provider behind a configurable adapter so hosted Judge0 can later be replaced with Limitless-operated Judge0 without rewriting the editor.

## Test cases and Codeforces limitations

- Public sample tests can be extracted and included in downloaded packages.
- Learners can create, edit and save custom test cases while offline; executing them still uses Judge0 and requires internet until a validated local runtime is shipped.
- Do not promise hidden tests: Codeforces does not generally expose hidden judge test data for arbitrary problems.
- Clearly label sample tests as samples; passing samples does not imply accepted status.
- Offline execution results must not be represented as official Codeforces verdicts.

## Execution infrastructure direction

The current online integration uses an externally hosted Judge0 CE endpoint. This means online execution currently depends on that provider's availability, rate limits, CORS/configuration, and service policies.

**Agreed target: a hybrid, provider-independent execution interface.** Keep the existing remote Judge0-compatible provider as the optional online path and evaluate a browser-local WebAssembly toolchain for offline practice. The current production editor still uses external Judge0 CE; the Clang/WASI prototype is not integrated.

Target architecture:
- Limitless workspace -> one provider-independent execution contract.
- Remote adapter -> configured Judge0-compatible endpoint for online compilation/execution.
- Browser-local adapter -> optional WebAssembly compiler/runtime for offline practice, loaded only after compatibility, size, browser-support and sandbox acceptance.
- Both adapters return a common normalized result contract, while online and offline execution remain visibly distinct.
- Final Codeforces submission remains a deliberate manual handoff; neither sample execution path is an official Codeforces verdict.

Keep offline problem packages independent of runtime availability. Preserve the provider adapter so remote execution providers can be changed without rewriting the Codeforces workspace. Do not self-host Judge0 or provision paid/hosted infrastructure without explicit approval.

## Scope and sequencing

1. **Complete and integrate the existing workspace (PR #1011).** Validate the exact head against current `main`, retain all working functionality, and make the real workspace usable.
2. **Add selected problem downloads and My Offline Problems.** Store complete, versioned packages atomically.
3. **Make downloaded statements, public samples, local drafts and custom-test storage/editing usable offline.** Keep code execution explicitly online until a local runtime passes validation.
4. **Evaluate offline execution separately.** Compare WebAssembly compiler/runtime download size and browser support against an installable local toolchain. Ask for a product decision if trade-offs are material.
5. **Keep the remote online provider optional and configurable.** Evaluate any self-hosted Judge0 migration as a separate infrastructure decision requiring explicit approval; do not make the first offline package release depend on it.

Do not delay steps 2–3 while waiting for self-hosted Judge0. Do not delay the online workspace while designing a full compiler platform.

## Acceptance criteria

### Online workspace
- A learner can launch a standard or Gym problem from the existing catalogue.
- Statement and public samples render correctly and safely.
- C++17 code can be edited and sample-run.
- Compilation/runtime errors and output are understandable.
- Drafts survive refresh and are isolated by problem.
- Switching problems during a pending run cannot display stale output as the current problem's result.
- Final submission remains a deliberate manual Codeforces handoff.

### Offline library
- Learner can download one problem and a selected set.
- Download progress/failure is clear; incomplete packages are not listed as ready.
- Downloaded problems open with network disabled, including statement assets and samples.
- Drafts and custom tests can be created, saved, reopened and edited offline. The UI must clearly state that Judge0 execution requires internet.
- Refreshing a package preserves learner work.
- Removing a package has clearly defined effects and does not silently delete drafts/progress.
- Quota/corruption/upgrade errors are recoverable and never silently reset data.
- UI clearly distinguishes offline availability from offline code-execution capability.

### Execution
- Online execution works through the configured provider.
- Offline execution is only advertised if a real local runtime is present and validated.
- Online and offline execution results are clearly distinguished; neither is represented as an official Codeforces verdict.
- Resource and sandbox boundaries are enforced by the execution provider.

## Agent operating instructions

- Read `CHATGPT.md`, `AGENTS.md`, `docs/PRODUCT_EXPERIENCE_STANDARD.md`, `docs/ENGINEERING_OPERATING_SYSTEM.md`, and `docs/PROJECT_TRACKER.md` before substantial implementation.
- Treat this handoff as the shared product intent; update it when scope or decisions change.
- Inspect current `main`, active PRs, branches, CI and existing code before editing. Search for reusable open-source implementations and existing Limitless storage/service-worker patterns before building new infrastructure.
- Prefer extending PR #1011's workspace over creating a parallel implementation. Keep PR #972 preserved until the replacement is validated, then close it as superseded.
- Do not add broad audits, duplicated CI frameworks, or infrastructure checks that do not unblock a stated acceptance criterion.
- Focus on shipping user-visible functionality. Run the smallest relevant tests that establish the changed behavior, then fix and validate actual failures.
- Preserve existing user data. Back up a successfully compiling/working version before further risky changes.
- Do not deploy production, change secrets, apply database migrations, or make destructive data changes without explicit authorization.
- Do not assume GitHub Copilot access or depend on Copilot services.
- Keep the browser-local compiler evaluation isolated from production until bundle-size, GNU++17 compatibility, sandbox, offline-cache and weak-device acceptance pass. Do not provision a paid or hosted runtime without explicit approval.


# Phase 2 — learner-facing differential stress workbench — PR #1247

**PR:** [#1247](https://github.com/guiltythreee/Limitless/pull/1247) (draft; exact-head checks passed, Agent PR evidence gate pending).  
**Issue:** [#1192](https://github.com/guiltythreee/Limitless/issues/1192)  
**Merge sequence:** hold until durable drafts in [PR #1238](https://github.com/guiltythreee/Limitless/pull/1238) pass exact-head acceptance and merge.

## Reused architecture

- #1197 provides the deterministic differential stress engine, structured generators, seed replay, cancellation and hard resource limits.
- #1135 provides the provider-independent execution registry.
- #1210 persists a confirmed mismatch through the existing per-problem custom-test store.
- The existing Codeforces editor remains the candidate editor. The workbench adds only a reference editor and guided controls; no new engine, provider registry, database or custom-test store.

## Learner workflow

- Enter candidate and reference implementations.
- Select array, matrix, string, tree or simple-graph generation and configure seed, case count and time/execution budgets.
- Choose exact or token comparison, start/cancel the bounded local run, inspect the first mismatch and replay/save the confirmed counterexample through the existing custom-test flow.

## Execution and security boundary

- Stress runs require a provider declaring `requiresNetwork: false` and all four capabilities: dedicated-worker isolation, abort termination, output-limit enforcement and memory-limit enforcement.
- Judge0 is excluded from repeated stress loops. Remote stress orchestration is intentionally out of scope.
- The browser audit uses a deterministic test-only provider; it does not prove C++ compilation. The production run control remains disabled until the #1057 local compiler provider passes its own security and compatibility acceptance.
- Automatic shrinking and durable reference/generator configuration are not included in this slice.

## Validation and deployment

- Current-main P6 contracts, Codeforces practice browser audit, static-asset policy, read-only production smoke, site navigation, dashboard security/contracts, virtual-contest browser acceptance and Content Processing Engine checks passed.
- Agent PR evidence is skipped while the PR is draft; it must pass after ready-for-review.
- No production deployment was performed. Do not enable production stress execution through this UI-only PR.
## Stress workspace recovery follow-up

The existing workbench now restores the reference solution, generator options, seed and budgets per problem in browser storage. It resets the form when switching problems and ignores late results from a cancelled run or replay. Saved counterexamples continue to use the existing custom-test store. Candidate draft history remains the responsibility of the durable-drafts work.

This recovery copy uses browser local storage and has a 200,000-character reference limit. Storage failures are shown in the workbench. It does not provide reference version history or cross-device recovery. Browser storage can be cleared or evicted.

The focused Node tests cover per-problem restoration, invalid records, storage failures, and switching during a run. A compatible local compiler remains a separate dependency. No repeated Judge0 requests or browser compiler execution are enabled by this change.

The same workbench is also wired into the standalone coding workspace. Online and downloaded problems both restore their settings when opened.



# Phase 1 — durable Codeforces drafts — 22 December 2026

**Implementation PR:** [#1238](https://github.com/guiltythreee/Limitless/pull/1238) (ready for review; exact-head revalidation pending). PR #1234 was closed as superseded.  
**Implementation branch:** `feat/codeforces-durable-drafts-verified-20261222`  
**Base:** current main after #1241 and #1245 merges (`a344a053b0110335e65989b5f11d17f7c2c19f5a`)  
**Backup:** `backup/codeforces-durable-drafts-pr1238-pre-port-20261222`  
**Issue:** [#1191](https://github.com/guiltythreee/Limitless/issues/1191)

## Corrected storage baseline

The editor's existing per-problem draft is a localStorage string at `limitless.codeforces.practice-draft.v1.<contest>-<index>`, not an IndexedDB record. The existing `limitless-codeforces-offline` IndexedDB database is version 2 and owns `problems` and `customTests`.

The implementation extends that same database to version 3 with a `drafts` object store and a `draftId` index. The old localStorage key remains a recovery mirror and migration source. No second database, editor, custom-test store or cloud-sync key is introduced. Cross-device synchronization remains explicitly out of scope; PR #920 is a separate draft and is not activated by this work.

## Required learner behavior

- Autosave per-problem GNU++17 source locally.
- Keep a timestamped local recovery copy while durable IndexedDB writes are pending.
- Preserve the last good durable record when a transaction aborts or quota is exceeded.
- Provide automatic snapshots, explicitly named checkpoints and restore as a new current revision.
- Use compare-and-swap revisions so stale tabs cannot silently overwrite one another.
- Persist conflict copies and make them recoverable after reload; let the learner choose the latest saved copy or promote their own copy.
- Notify other tabs through BroadcastChannel; never replace dirty editor contents without an explicit resolution.
- Flush pending writes before switching problems or closing the workspace. Warn before leaving if neither durable storage nor a recovery copy exists.
- Keep the current draft and history in the existing offline database; do not put source code into Supabase/cloud-sync allowlists.
- Keep all source code local unless the learner explicitly invokes an execution provider. Remote Judge0 execution remains separately subject to the production CORS blocker.

## Validation gates

- Additive v2-to-v3 migration preserves existing offline problem packages and custom-test records.
- Legacy localStorage drafts migrate without losing source.
- Browser reload/restart and cold offline reopen restore the latest saved source.
- Named and automatic snapshots restore exact source text.
- Real two-tab stale-write tests preserve both copies and exercise both conflict-resolution choices.
- Interrupted and quota-failed writes retain the previous good IndexedDB record, expose the recovery mirror and recover on the next successful open.
- Close/switch navigation flushes pending debounce writes; unchanged reloads do not create spurious revisions.
- The earlier cross-tab test could allow the first tab's 450 ms debounce to save before the remote write. The audit now explicitly cancels that pending debounce to create the intended stale-write race.
- A later run found the offline workspace was not active when the test edited the first tab. The offline-open handler now awaits the asynchronous load and surfaces blocked-draft failures; the audit asserts the expected active problem and reports workspace/status diagnostics on failure.
- Exact-head P6, browser-quality, Open-source tooling, Agent PR evidence and static-export validation must pass after the current-main sync.
- No production deployment before all acceptance gates pass. The PR remains unmerged; the current-main exact-head validation is pending.

**Independent blocker:** Judge0 CE's deployed browser-origin POST response still lacks `Access-Control-Allow-Origin` ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)). Do not send further diagnostic submissions until the upstream CORS response is corrected. Compiler implementation is delegated separately and remains the final roadmap phase.


## Standalone workspace integration

Draft history and conflict recovery are available in the standalone coding workspace. Navigation waits for offline draft switching and updates the URL after a successful close. The browser compiler remains separate from this draft work.


## Current integration status

PR #1250 supplies candidate draft recovery and should merge before PR #1247. The stress panel is connected to the standalone coding workspace and stores reference code and settings in browser local storage. This copy has no version history or cross-device recovery. The existing compiler prototype remains separate. Actual browser compilation and repeated execution are not enabled by these changes. Revalidate both PRs at their final heads.

## Differential stress run history — 23 December 2026

**Implementation:** [PR #1271](https://github.com/guiltythreee/Limitless/pull/1271) — open draft, current-main branch `feat/codeforces-stress-run-history-current-main-20261223`.

- Adds a per-problem history of the most recent 20 differential stress outcomes, including status, seed, compared-case count, elapsed time when supplied, comparison mode, provider and timestamp.
- Learners can restore the generator settings and budgets from a prior run. Restore is blocked during an active stress run, and the UI reports whether the restored settings were actually persisted. The current candidate and reference must be reviewed before rerunning; source snapshots are not duplicated into run history.
- History is appended to the existing per-problem stress-settings localStorage record. No new database, IndexedDB store, cloud-sync record or compiler/provider is introduced.
- Candidate and reference source are excluded from history snapshots. The reference continues to live only in the existing per-problem local settings record; history itself remains browser-profile-local.
- The same history view is added to embedded and standalone workspace entry points. Execution outcomes retain distinct reference/candidate errors and timeouts.
- The existing stress comparison engine now provides Unicode-safe first-difference segments. Both normal sample/custom-test results and differential stress results highlight the first differing character; an explicit end marker identifies the shorter output. Dark/light theme styles are included.
- Sample/custom-test result cards and saved counterexample replays now include provider exit code, execution time in seconds and memory in kilobytes when the provider supplies them. Replay mismatches reuse the shared Unicode-safe output highlighting. The Judge0 adapter passes through its existing `exit_code` response field.
- The existing stress-settings test suite is extended for the 20-entry bound, malformed/future records, preservation across settings saves, source exclusion, failure-status retention, Unicode segmentation, practice UI wiring and diagnostic metadata. Tests are deferred until the implementation batch is complete.
- No production deployment. Local stress execution remains disabled until the validated local compiler provider is available.
## Judge0 CORS availability and accessibility reconciliation — 23 December 2026

- The confirmed production-origin Judge0 POST CORS failure is now blocked in the existing provider adapter on https://limitless.beyondthelimits.workers.dev. The practice UI exposes the exact reason and changes its disclosure when a local provider is selected. No proxy or new infrastructure is introduced.
- The editor instructions, custom-test explanation associations, editor-panel heading and test-results region are applied to both embedded and standalone practice entry points. Contract tests cover both templates.
- These changes are carried into PR #1271 alongside the Phase 5 disconnect recovery work. The original #1263 and #1266 branches remain preserved; do not merge their overlapping versions separately.
- Automated tests are present but intentionally unrun until the implementation batch is complete.

# Current checkpoint — Codeforces workspace implementation reconciled — 23 December 2026

## Merged implementation

- **Durable candidate drafts:** [PR #1250](https://github.com/guiltythreee/Limitless/pull/1250), merge commit `820c3873afa3bfbe7bfd8192b502ac094ff8202b`. Per-problem drafts, version history, recovery and conflict handling use the existing offline IndexedDB database.
- **Differential stress workbench:** [PR #1247](https://github.com/guiltythreee/Limitless/pull/1247), merge commit `43779bc23165ff65b6beb799e8576e7ee3d21de5`. Candidate/reference controls, guided generators, bounded deterministic settings, mismatch display and custom-test counterexample replay are integrated into the standalone workspace.
- **Official submission history:** [PR #1241](https://github.com/guiltythreee/Limitless/pull/1241), merge commit `bb0ea93d00107ed33762c17363948deaf859d1e9`.
- **Verdict-aware analytics:** [PR #1245](https://github.com/guiltythreee/Limitless/pull/1245), merge commit `a344a053b0110335e65989b5f11d17f7c2c19f5a`.
- **Durable-drafts tracker issue:** #1191 is closed as completed. #1192 remains open because the local execution provider is not integrated and validated. #1193 remains open for remaining integrated acceptance.

## Stress-workbench persistence and execution boundary

- `codeforces-red/codeforces-stress-workbench.js` persists reference code, generator parameters, seed, iteration/time limits and comparison mode in versioned per-problem `localStorage` keys. It restores those settings when the problem is reopened and writes them on input/change. This survives reloads in the same browser profile; it is not cross-device synchronization.
- Confirmed counterexamples are saved through the existing `saveStressCounterexample` API into the existing per-problem `customTests` IndexedDB store and can be replayed through the custom-test workflow.
- Automatic counterexample shrinking is not implemented.
- The stress-run control remains disabled unless the selected provider is local and declares dedicated-worker isolation, abort termination, hard output enforcement and hard memory enforcement. These declarations must be backed by actual provider tests before the provider can be trusted.
- Judge0 remains a one-off remote execution option only; it is never used for repeated stress loops. Production-origin POST CORS remains a known blocker, so deployed browser execution must not be represented as available until that exact-origin flow passes.

## Compiler status

[PR #1251](https://github.com/guiltythreee/Limitless/pull/1251) is an isolated draft prototype, not a production provider. Its pinned Clang/WASI assets, licence inventory, download/cache lifecycle and resource guards are preserved for the final compiler phase. The exact staged asset set is 43,830,819 bytes (41.80 MiB): clang.wasm.gz 18,587,745 bytes, wasm-ld.wasm.gz 10,853,545 bytes, and sysroot.tar.gz 14,389,529 bytes. The compiler/linker WASM cap is 1 GiB. Full GNU++17/sysroot compatibility, practical low-memory-device behavior and the final browser/offline acceptance have not been established. The recorded exact-head browser audit (#51167525229) failed on its first portable fixture: the generated `bits/stdc++.h` includes `<csignal>`, which reaches the WASI `signal.h` hard error unless `_WASI_EMULATED_SIGNAL` is defined and `-lwasi-emulated-signal` is linked. The same compile emitted a warning that `std::thread` is unavailable because the WASI threads option is disabled. The native GNU++17 reference corpus passed in that run, but browser/WASI C++ compilation did not pass. This is a concrete compatibility blocker, not a missing-header-count issue. Do not merge or register the prototype based on its header inventory or source guards alone.

The compiler work remains behind the existing provider registry. Do not create a second editor, draft store, custom-test store, stress engine, compiler service or compiler-candidate research workstream.

## Remaining integrated acceptance

The remaining workspace work is tracked by #1192 and #1194: exact-head desktop/mobile first-use and returning-user journeys, keyboard/screen-reader review, offline/reconnect behavior, quota/interrupted-write recovery, worker cancellation/cleanup, and truthful provider availability. Local candidate/reference execution and repeated local stress runs remain unavailable until a validated provider satisfies the hard-resource contract.


---

## Codeforces submission-state and Unsubmitted queue — 22 December 2026 (merged and validated)

[PR #1230](https://github.com/guiltythreee/Limitless/pull/1230) merged as `91e7029926ccbaa72ed6eebfa1e940b16d85b236`; [issue #1190](https://github.com/guiltythreee/Limitless/issues/1190) is closed. The implementation extends the existing Codeforces explorer and does not create a second catalogue or learner-progress store.

- Root causes in the prior explorer: the linked-account query stopped at 10,000 submissions; `TESTING` and null verdicts were ignored and could be mislabelled as no submission; unavailable/signed-out account state could make every problem appear Unsolved; and Attempted included already-solved problems.
- Linked-account history uses the existing `fetchAllCodeforcesSubmissions` client (1,000-item pages, stable-overlap verification, existing request throttling, 100-page safety cap and bounded abort). Only a completed full-history snapshot may establish Unsubmitted.
- Snapshot v2 persists `submittedKeys`. Legacy v1 snapshots are partial: known positive Attempted/Solved evidence remains available with a stale label, but Unsubmitted stays disabled. Without a linked account or usable history, status is Unknown; no problem is falsely marked Unsubmitted.
- State meanings: Unsubmitted = no submission in a complete history; Attempted = at least one submission but no current official Accepted verdict (including pending/TESTING); Solved = Codeforces `OK`; Revisit = explicit learner flag; Bookmarked = existing saved-problem flag. Fresh full sync recalculates current verdicts, so rejudges are reflected. Local compiler/test results never affect these states.
- Revisit is stored alongside bookmarks in the existing cloud-synced `limitless.competition.codeforces-problemset.v2` record. Existing rating, topic, difficulty, catalogue-tier, practice-session, draft, custom-test and note flows remain intact.
- Online reconnect and linked-account changes trigger a fresh history sync. Browser acceptance covers desktop/mobile tabs, keyboard activation, ARIA state, pending submissions, multiple attempts, rejudges, signed-out state, legacy partial snapshots, stale complete snapshots and reconnect refresh.
- **Exact-head validation passed** on PR head `d1a6fb16a6aaed5d87a43b2be69e1e11b7128b51`: P6 contracts/builds, Codeforces Core rating integrity, Open-source tooling/browser acceptance (including the submission-status audit), static export asset assembly, read-only production smoke, Agent PR evidence, site navigation, dashboard security/contracts, virtual-contest browser acceptance and Content Processing Engine.
- The production deployment job was skipped; no production deployment was made. The read-only production smoke passed against the existing Worker. After a separately approved deployment, the manual smoke workflow can verify the new module using `include_codeforces_submission_state_asset` and the exact deployed Worker version.
- **Remote Judge0 status:** production-origin POST CORS remains blocked in [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066). No further diagnostic POSTs were sent. Do not claim remote execution works from the deployed browser until the provider response CORS policy is fixed. Browser-local compiler implementation is delegated separately and was not changed in this work.
- **Next workspace phase:** durable coding drafts and recovery, issue #1191. Keep compiler integration at Phase 6 of the delivery roadmap.

# Historical compiler research checkpoint — 22 December 2026

**Current Limitless main at the submission-state merge:** `91e7029926ccbaa72ed6eebfa1e940b16d85b236`  

> **Compiler-workstream boundary:** compiler implementation is delegated separately. Candidate comparisons below are retained as historical research, not current implementation instructions. Do not reopen broad candidate research or pull compiler work forward; follow Phase 6 of `docs/CODEFORCES_WORKSPACE_DELIVERY_ROADMAP.md` and the current compiler-agent handoff.

**Compiler evaluation:** [issue #1057](https://github.com/guiltythreee/Limitless/issues/1057)  
**Existing CPPBolt prototype:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059), still draft and not suitable for wholesale synchronization.  
**Prior compiler-audit PR:** [#1215](https://github.com/guiltythreee/Limitless/pull/1215) was based on an older main and is superseded by this current-main documentation update.

## Memory-limit refinement — guest cap proven; compiler cap needs reduction

A follow-up inspection of the archived [YoWASP/clang build recipe](https://github.com/YoWASP/clang/blob/develop/build.sh) found that its Clang/LLVM WebAssembly tools are linked with `-Wl,--max-memory=4294967296` (4 GiB). Correct the earlier shorthand that no compiler memory ceiling exists: the upstream recipe appears to set a hard 4 GiB linear-memory maximum, but that is not a practical per-run browser budget, and the exact pinned `@yowasp/clang@21.1.4-3` binaries' memory sections have not yet been inspected. A lower-cap rebuild is a possible experiment, subject to real compiler workload measurements.

Guest programs have a direct link-time cap path: append `-Wl,--max-memory=<bytes>` to the guest link. I tested the mechanism with the installed Clang 17/wasm-ld toolchain: a freestanding module linked with a 1 MiB maximum grew from 128 KiB to exactly 1 MiB; the next page-growth request returned `-1` and memory remained at 1 MiB. This validates generic wasm-ld behavior, not the exact Clang 21/WASI binary. The cpp·forge worker does not currently pass a per-run guest memory limit, so it still does not satisfy Limitless' provider contract.
Implementation ownership remains at the existing Codeforces execution-provider owner/boundary: adapt the cpp·forge Worker/WASI runtime behind that provider contract, pass the merged stress engine's memory budget through the existing execution context, and keep the current editor and `customTests` store unchanged.

**Updated resource disposition:** guest memory enforcement appears straightforward to prototype and test; compiler memory is currently capped at a generous 4 GiB by the upstream build recipe, pending verification of the exact pinned binaries and a lower-cap rebuild experiment. The independent compile/download timeout and unbounded pre-cap diagnostic buffer remain blockers. Output must be bounded before every append/decode/postMessage, not only at the final emit function.

## New candidate: cpp·forge / Clang-in-browser

- Re-audited [nothing12-glitch/cpp-forge](https://github.com/nothing12-glitch/cpp-forge) at source commit `d06d569694fec9360d97eef6f95c1f57b0f27023`. The MIT-licensed project vendors the MIT-licensed `devtoolry/clang-in-browser` worker and `devtoolry/tiny-wasi-host` runtime. It runs both Clang compilation and guest execution in one dedicated browser Worker. Unlike WASM-OJ's browser host, it does not require site-wide COOP/COEP headers.
- This is a better integration starting point than CPPBolt: compile is already off the UI thread and the guest has a minimal WASI host with no filesystem or network access. It is not a production-ready provider and its safety claims are incomplete.
- **Timeout gap:** the demo's 15-second timer is armed only after the Worker reports `ready`, so normal runs have no automatic compile/download deadline. The Stop control terminates the Worker, but user interaction is not a hard provider guarantee. The multi-case challenge path arms a timer earlier, but that does not fix the ordinary run path. Limitless must enforce an outer deadline from before Worker creation/postMessage through compile and execution, and terminate the Worker on expiry/abort.
- **Output gap:** the worker has a nominal 200,000-character `emit()` cap, but compiler output is first accumulated by `lineBuffered()` in a `pending` string until a newline arrives. A very long unterminated diagnostic can therefore grow without bound before the cap is applied. A hard byte budget must be enforced before every append, decode, buffer, and postMessage; stdout/stderr need one shared budget.
- **Memory gap:** the worker does not currently pass a per-run guest memory cap. Guest memory can be limited through `-Wl,--max-memory=<bytes>`; this was validated with local Clang 17/wasm-ld at 1 MiB (growth beyond the declared maximum returned `-1`). The archived YoWASP build recipe links the compiler tools with a 4 GiB maximum, but the exact pinned 21.1.4-3 binaries still need inspection and a lower-cap build must be benchmarked. Worker isolation alone is not a memory ceiling.
- **Toolchain/offline gap:** it downloads approximately 23 MB compressed from jsDelivr on first use, pinned to `@yowasp/clang@21.1.4-3`. The browser uses ordinary HTTP cache; no content-digest verification or Limitless service-worker/offline-library integration was found. The precompiled-header manifest checks compiler version consistency but not SHA-256. Limitless must pin and verify every compiler/runtime asset and cache it through its existing offline package/service-worker architecture.
- **Compatibility gap:** the project selects `-std=c++20`, not GNU++17. Its generated `bits/stdc++.h` shim covers a useful set of standard headers, but it is Clang/libc++ targeting WASI rather than GCC/libstdc++; GNU PBDS and other GCC-specific behavior remain unsupported until proven. The candidate has no dedicated automated test script/test suite in its package manifest. Run the exact Limitless GNU++17 corpus against native GCC and classify unsupported constructs explicitly.
- **License:** cpp·forge and its vendored worker/WASI host are MIT according to its repository notices. Its notices identify the downloaded YoWASP Clang package as ISC and LLVM/Clang/LLD as Apache-2.0 with LLVM exception, with libc++/WASI sysroot carrying additional licenses. npm currently presents conflicting license metadata: the package README says Apache-2.0 while the package sidebar says ISC; the upstream YoWASP repository is archived. Treat the package-level rights and bundled component notices as a release gate; do not redistribute the toolchain until the exact package contents and licenses are reconciled. This remains distinct from the MIT license on the wrapper project.
- **Disposition:** highest-priority isolated prototype candidate so far. Borrow the Worker/WASI integration pattern, not its editor, UI, task model, or storage. A Limitless spike must implement complete-operation timeout, hard output limits, enforceable compiler/guest memory ceilings, content-digest verification, existing offline-cache integration, and GNU++17 compatibility evidence before registering the provider.

## Existing alternatives — disposition unchanged

- **CPPBolt** at upstream `41257b1ca152d5f78ba386adf21389610e4b1540`: compile runs synchronously on the caller thread; output accumulation and memory ceilings are not safe; standard-library and GNU PBDS gaps remain. Not production-ready.
- **WASM-OJ / forge** at source tree `64c9665037e001f36e3ead976a658ea4adda8dc7`: strongest explicit deterministic resource-metering architecture, but browser deployment requires COOP `same-origin`, COEP `require-corp` and CORP `same-origin`; current Limitless worker/wrangler configuration does not supply them. Its package Node engine and Clang/libc++ WASI profile also require compatibility work. Borrow selectively; do not adopt its full SDK or storage model.
- **YoWASP** licensing discrepancy remains unresolved as described above. No paid or hosted compiler infrastructure is approved or provisioned.

## Product and architecture constraints

- Keep the agreed hybrid direction: browser-local WASM for offline practice, optional Judge0-compatible remote execution for online use.
- Reuse the existing `codeforces-execution.js` provider boundary, existing editor and `customTests` IndexedDB store, existing service-worker/offline-package architecture, and merged stress engine. Do not add a second editor, progress store, custom-test store, provider registry, or hosted service.
- The merged stress engine requires dedicated-worker isolation, termination on abort, hard output limits and hard memory limits. Capability declarations are a gate, not proof.
- No compiler runtime, production route, dependency, learner-facing UI, or new infrastructure was added by this evaluation. Judge0 POST CORS blocker [#1066](https://github.com/guiltythreee/Limitless/pull/1066) remains independent and unresolved; do not send more diagnostic submissions while it is open.

## Next acceptance gate

Build a disposable, non-production provider spike from the cpp·forge worker/WASI approach. First implement an outer deadline covering download, compilation and execution; bounded streaming output; and a defensible compiler/guest memory limit. Then pin/checksum all assets, integrate with existing offline caching, and run the full GNU++17/native-GCC differential corpus in supported browsers. If memory cannot be enforced in the browser, fail closed or use the approved optional remote provider for those runs; never claim the provider satisfies the stress contract.

---

# Differential stress counterexample persistence — reconciled with provider safety gate — 22 December 2026

**Implementation branch:** `reconcile/codeforces-stress-counterexamples-mainline-safety-20261222`
**Merged PR:** [#1210](https://github.com/guiltythreee/Limitless/pull/1210)
**Merge commit:** `f4b30e7368281b6953be8cecd25d7707ed7ead93`
**Base:** `6a920a717e14282870c54841b5d81e3e0aa805c4`
**Preserved source branch:** `reconcile/codeforces-stress-counterexamples-current-main-20261222`
**Preserved original branch:** `feat/codeforces-stress-counterexample-persistence-20261222`
**Known-good backup:** `backup/codeforces-stress-persistence-pre-20261222`

- Reconciles the counterexample-persistence work onto current `main` after the stress engine added mandatory provider safety capabilities. This PR does not alter or bypass those engine safeguards.
- Current mainline stress execution now rejects providers that do not declare dedicated-worker isolation, termination on abort, hard output caps and hard memory caps. No local compiler provider is registered yet.
- Reuses `codeforces-red/codeforces-offline.js` and the existing per-problem `customTests` IndexedDB store. `saveStressCounterexample(problem, result)` accepts only a confirmed mismatch with a valid uint32 seed, an iteration index within the 0–999 engine hard range, supported comparison mode, exact input and distinct expected/actual output.
- Stores the exact failing input and reference output as a normal custom test. The existing custom-test list/edit/run path replays it; exact-versus-token comparison mode is preserved. An explicitly empty expected output remains a comparison target, including after opening and saving the counterexample in the editor, until the learner changes that field.
- Extends the existing P6 practice contracts and Chromium practice/offline-library audit. Browser acceptance covers per-problem persistence, empty-output edit preservation, invalid receipts, out-of-range iterations, exact-mode replay and cleanup.
- No new store, database version, runtime dependency, compiler, remote request or learner-facing stress UI is introduced. Mainline deployment [#51066198814](https://github.com/guiltythreee/Limitless/actions/runs/51066198814) succeeded with Worker version `65318364-f8ab-4c2d-8483-6219ed7ade9d`; the persistence API is published but dormant until a learner-facing stress UI and a validated local compiler exist.
- **Validation:** merged exact implementation head passed P6 Codeforces practice contracts (run `51065396390`), Chromium practice/offline-library acceptance and open-source tooling checks (run `51065397196`), all five non-production static exports plus Cloudflare asset-tree assembly (run `51065396428`), and development-dashboard security/contract tests (run `51065396499`). The Agent PR evidence gate passed on run `51065438038`.
- **Reuse decision — Borrow:** preserve the merged provider-neutral stress engine and current provider-safety contract; extend only the existing custom-test persistence adapter and its established tests.

---

# Current checkpoint — Codeforces differential stress engine merged — 22 December 2026

> Historical implementation checkpoint before the learner-facing workbench in PR #1247. The statements below describe the state at the #1197 engine merge and are superseded by the current checkpoint and merged #1247 section above.

**Merged PR:** [#1197](https://github.com/guiltythreee/Limitless/pull/1197)  
**Merge commit:** `5632f03ae6237cd152cabede47efdc700b3ac045`  
**Exact tested PR head:** `c874ac0b3174477a09c3a3545ee443b6824b79b3`  
**Scope:** dormant provider-neutral differential stress engine, structured generators and hard-resource provider contract; no learner UI or compiler runtime integration.

- Merged the seeded candidate/reference stress orchestrator and bounded array, matrix, string, tree and graph generator templates. The engine uses the existing provider contract, runs both programs through the same provider, rejects network providers before sending source/input, and returns a replayable first mismatch.
- The capability declaration is a gate, not proof: the future local provider must independently test actual worker termination, output truncation and memory-ceiling enforcement before advertising these guarantees.
- [PR #1206](https://github.com/guiltythreee/Limitless/pull/1206) merged the hard-resource contract: a local stress provider must declare dedicated-worker isolation, termination on abort, output-cap enforcement and memory-cap enforcement. The engine now passes each reference/candidate run its time, output and memory budgets (256 MiB default memory; 512 MiB hard ceiling). The first exact-head P6 run exposed a cross-realm array assertion in the test harness; after normalizing with `Array.from`, the exact-head P6, Agent PR evidence and repository-wide browser-quality, workflow-security, OSV and integration-health checks passed.
- **Test evidence:** documentation-only change; exact two-file diff and readback were verified. No application tests are applicable because no runtime or source behavior changed.
- Exact-head P6 contract tests passed, including stress-engine and generator tests. Repository-wide browser-quality, workflow-security, OSV, Python verifier and integration-health checks passed on the PR head.
- The Agent PR evidence gate did not pass for #1197: the draft run skipped, post-merge run [#51061080342](https://github.com/guiltythreee/Limitless/actions/runs/51061080342) failed on missing evidence sections, and run [#51061384069](https://github.com/guiltythreee/Limitless/actions/runs/51061384069) failed because substantive validation prose was absent. The amended PR body cannot retroactively pass those runs.
- Mainline deployment [run #51061137520](https://github.com/guiltythreee/Limitless/actions/runs/51061137520) completed successfully, including static export freshness, asset exclusion, deployed Codeforces provider/routes, Maths Trainer production experience and production search-index checks. This deployment publishes the merged mainline revision; it does not enable stress testing in the learner workspace.
> At this historical #1197 checkpoint, the learner-facing UI had not yet been added. PR #1247 subsequently delivered the reference/generator workbench and replay UI; the remaining blocker is the validated local execution provider.
- At this historical checkpoint, Judge0 CE was the only registered provider and its browser-origin POST was blocked by CORS ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)); do not use remote Judge0 for bulk stress loops. The earlier compiler prototype [#1059](https://github.com/guiltythreee/Limitless/pull/1059) was later closed as superseded by the isolated Clang/WASI prototype [#1251](https://github.com/guiltythreee/Limitless/pull/1251). The current #1251 status and its observed WASI compatibility failure are recorded at the top of this handoff.
- Next integration must use a local provider that can guarantee worker termination on cancellation/timeouts and enforce output/memory limits, add the learner-facing workflow to the existing editor, and persist failing inputs through the existing `customTests` IndexedDB store. No parallel storage, public remote stress loop, paid service, or new hosted infrastructure is authorized.

Related product work: [#1192](https://github.com/guiltythreee/Limitless/issues/1192), integrated roadmap [#1194](https://github.com/guiltythreee/Limitless/issues/1194), compiler/provider boundary [#1057](https://github.com/guiltythreee/Limitless/issues/1057), draft durability [#1191](https://github.com/guiltythreee/Limitless/issues/1191).

---


# Codeforces Practice Workspace and Offline Problem Library

## Current catalogue curation and production state — 22 December 2026

**Merged:** [PR #1138](https://github.com/guiltythreee/Limitless/pull/1138). **Latest production release:** source commit `44f148b743cdc9cfc344f42071c8420351ac33e8`, Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699). That exact-version release verified the Codeforces execution-provider asset.

- The catalogue now has **189 unique pinned Core problem keys** after PR #1150, with a one-to-one deterministic rating fixture and no duplicate identities.
- Ordering remains **Core → Popular → Recent → Niche**. Core entries are ordered by current live solve count, then dynamic Popular/Recent selections and progressively more niche, topic-balanced entries.
- Rating buckets remain 100 points below 1200, 200 points from 1200 through 1999, and 100 points from 2000 onward.
- Core coverage is enforced in every exact 100-point rating band from 900 through 3500: at least five standards per exact rating. PR #1150 closed the 900–999 gap by adding 1850-D and 1883-B (both 900-rated). The 2900 band has six; every 3000–3500 band has at least five. This provides at least ten Core entries in each 200-point 1200–1999 bracket.
- The 900-rated Core additions are 1850-D and 1883-B.
- The curated 2900–3500 standards include:
  - 2900: 741-D, 2152-G, 2115-D, 2152-H1, 19-E, 364-D.
  - 3000: 526-F, 739-E, 914-F, 618-F, 1446-D2.
  - 3100: 2101-E, 2127-H, 765-F, 896-E, 438-E.
  - 3200: 487-E, 573-E, 1037-H, 1017-G, 1810-G.
  - 3300: 2122-G, 576-E, 700-E, 2135-E1, 1063-F.
  - 3400: 1491-H, 843-D, 1827-E, 1630-F, 1119-F.
  - 3500: 2159-E, 1305-G, 1264-F, 2129-F1, 1707-E.
- Popular quota (40), Recent quota (30), 250-per-rating cap, rolling freshness and topic-balanced Niche selection remain unchanged. Current Codeforces API ratings/tags determine each problem's actual bracket; the pins are stable identities, not hard-coded rating overrides.
- Exact-head P6 [#51030012347](https://github.com/guiltythreee/Limitless/actions/runs/51030012347), Open Source tooling [#51030012823](https://github.com/guiltythreee/Limitless/actions/runs/51030012823) and Agent evidence [#51030051574](https://github.com/guiltythreee/Limitless/actions/runs/51030051574) all passed before merge.
- The earlier production release [#51032525082](https://github.com/guiltythreee/Limitless/actions/runs/51032525082) verified the Codeforces catalogue, practice, execution-provider, offline-library, service-worker and CSS assets and 19 routes. The latest release [#51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699) explicitly verified `/codeforces-red/codeforces-execution.js` against Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9` and verified the published Lectern viewer assets.

**Editorial note:** solved count is a popularity proxy, not a substitute for expert judgement. The Core tier is a stable curated shortlist; the runtime still uses current problem ratings/tags and live solve counts.

**Status:** The integrated workspace, offline problem library, package hardening, browser-storage protection, configurable Judge0 endpoint and learner-authored custom tests are merged. Relevant implementations: [PR #1011](https://github.com/guiltythreee/Limitless/pull/1011), [#1040](https://github.com/guiltythreee/Limitless/pull/1040), [#1042](https://github.com/guiltythreee/Limitless/pull/1042), [#1049](https://github.com/guiltythreee/Limitless/pull/1049), [#1052](https://github.com/guiltythreee/Limitless/pull/1052) and the [GNU++17 reference corpus in PR #1058](https://github.com/guiltythreee/Limitless/pull/1058). The latest verified production release was built from source commit `44f148b743cdc9cfc344f42071c8420351ac33e8`; Worker version `dee0e06d-67a5-4f6d-a5af-da861869cdc9`, deployed by [run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699).

**Current implementation:** PR #1011 provides the integrated Codeforces workspace and selected-problem offline library; PR #1040 hardens package validation, IndexedDB transaction handling, corruption recovery and refresh; PR #1042 exposes browser persistent-storage protection; PR #1049 makes the Judge0 CE base configurable; PR #1052 adds learner-authored custom tests in a separate IndexedDB store. The production editor still uses Judge0 CE for execution.

**Superseded candidate:** [PR #972 — Integrated Codeforces Practice Workspace](https://github.com/guiltythreee/Limitless/pull/972) is closed unmerged; its branch is preserved. Do not merge both implementations.

**Related existing work:** [PR #992 — Virtual contest storage recovery](https://github.com/guiltythreee/Limitless/pull/992) is supporting storage reliability work, not the coding-workspace deliverable.

## Implementation status (2026-12-22)

Validated implementation:
- Existing Codeforces catalogue rows launch the integrated workspace for standard and Gym problems.
- Sanitized statement rendering, public sample extraction, C++17 editor, problem-local browser drafts, asynchronous Judge0 CE sample execution, and manual Codeforces submission handoff.

### Statement math and production acceptance

The online renderer was merged in PR #1173 (`cbd99c2aa9034c263920a06535029370a7220e44`). Cold-offline dependency closure was added in PR #1195 (`beba9369e5dc7f568f8bc641f27d96d2e0db326c`) and deployed to Worker `70756ce2-ebb5-4a70-8461-242edc7c2782` in deployment run [#51056088625](https://github.com/guiltythreee/Limitless/actions/runs/51056088625). Production verification checked the Codeforces practice route, execution-provider asset and offline service worker with `LIMITLESS_INCLUDE_CODEFORCES_EXECUTION_PROVIDER=1`; the 19-route static smoke passed. Exact-head Chromium acceptance verifies KaTeX stylesheet/font caching and cold offline statement reopening.
- Statement math uses the existing KaTeX 0.16.9 renderer and triple-dollar delimiters. The Codeforces service worker precaches the renderer, auto-render extension, stylesheet and all referenced fonts, so saved statements retain formatted math on a cold offline reopen. The pinned CDN requests use CORS-enabled tags, and only the KaTeX 0.16.9 asset prefix is intercepted; unrelated cross-origin traffic is unchanged.
- IndexedDB problem packages, individual catalogue downloads, selectable rows, bulk download for the current catalogue page, and a **My Offline Problems** library with open/remove/refresh actions.
- Statement images are fetched through a same-origin Worker endpoint. It accepts HTTPS `*.codeforces.com` hosts only, rejects redirects and unsupported MIME types, and streams at most 1 MiB per image. Packages cap embedded images at 4 MiB total; unavailable images are reported rather than silently omitted.
- A scoped service worker caches the Codeforces app shell and serves the cached page on navigation failure. The learner must visit the Codeforces page online once so the worker can install and populate its cache.
- PR #1040's canonical package validator retains malformed records as removable repair items, waits for IndexedDB transaction completion, closes late connections after blocked opens, and adds online-only per-problem refresh. Failed refreshes preserve the previous good package.
- PR #1042 reuses the existing storage-health UI to request persistent storage and show quota estimates. A grant cannot prevent manual site-data clearing, profile loss or device failure.
- PR #1049 makes the Judge0 CE submissions base configurable; the public `https://ce.judge0.com` remains the default. Submission creation and token polling share the same validated resolver.
- PR #1052 adds custom tests per Codeforces problem in a separate `customTests` IndexedDB object store, indexed by `problemId`. The additive database v1-to-v2 migration creates that store without deleting existing v1 problem packages. Custom tests can be created, edited, removed and run through the existing Judge0 path. They remain local to this device; running them sends source and inputs to the configured Judge0 service and requires internet.
- PR #1058 adds six portable GNU++17 fixtures, a PBDS remote-only fixture, and compile-error/timeout/output-limit harness cases. The native GNU++17 runner is a reference baseline for local-compiler evaluation, not a browser compiler.
- Exact-head validation for the merged workspace and storage changes includes cold-offline Playwright acceptance, package restoration, image embedding, draft restoration, transaction abort/corruption recovery, refresh failure/success, storage-protection grant/denial, and the v1-to-v2 custom-test migration preserving an existing downloaded package.
- Production release [run #50909621610](https://github.com/guiltythreee/Limitless/actions/runs/50909621610) deployed main `3f0068461be92714757ad6f0656cc841860dc006` as Worker `788efd15-5fec-4d4e-8c2c-54a08903a232`. It verified the Codeforces route and six Codeforces assets, all 18 published routes, the four central Downloads assets, excluded source/build paths, Open Source tooling, Maths Trainer browser/progress checks and the 353-document search index.

## Execution provider boundary — 22 December 2026

The practice workspace now delegates each sample/custom-test execution through `codeforces-red/codeforces-execution.js` instead of owning the Judge0 submission and polling lifecycle.

- `window.LimitlessCodeforcesExecution.registerProvider(provider)` registers an adapter with a stable `id`, `label`, numeric `priority`, `canExecute(context)` capability check, `execute(context)` method and optional `requiresNetwork` flag. Providers default to network-required; a local runtime must explicitly set `requiresNetwork: false` before its controls are enabled offline. Lower priority values are considered first.
- The default `judge0-ce` adapter remains the remote fallback. It maps the workspace's provider-independent `language: "cpp17"` context to Judge0 language ID 54, submits the C++17 compiler options, polls the submission token and returns normalized `status`, `stdout`, `stderr`, `compileOutput`, `time` and `memory` fields.
- A future browser-local WASM adapter can register at a higher priority and return `requiresNetwork: false`. The workspace selects a provider per test case; if the local adapter's capability check declines unsupported syntax (for example PBDS), the Judge0 adapter is selected. Runtime failures are surfaced rather than silently re-running the same source remotely.
- The run controls remain available offline when the selected provider does not require a network connection. Provider registration/removal dispatches a workspace event so availability is recalculated.
- The browser acceptance audit registers a deterministic mock local provider, proves supported source is routed locally without a Judge0 request, then proves unsupported source falls back to the remote adapter. This validates the routing contract, **not** the WASM compiler itself.
- The existing production editor still uses Judge0 CE because no local WASM provider is registered in production. The provider asset was verified against the exact deployed Worker version by [deployment run #51037830699](https://github.com/guiltythreee/Limitless/actions/runs/51037830699); this confirms publication and availability of the registry script, not successful execution against the external Judge0 API. The isolated WASM prototype in PR #1059 remains unmerged and unintegrated pending package-license clarification and real-device persistent-storage/eviction validation. PR #1066's direct production-origin Judge0 POST acceptance still has a CORS failure; do not claim the remote fallback is verified from the live browser origin until that check passes.
- This provider-boundary change does not provision a new service, proxy, API key, paid infrastructure or production compiler deployment.


## Live problem catalogue curation — 22 December 2026

The Codeforces explorer is a live API catalogue, not a committed list of problem IDs. It requests `problemset.problems` on every page load and explicit Sync. The optional `scripts/build-codeforces-catalogue.mjs` output is for deterministic virtual-contest generation; it is not the explorer's production data source, and `codeforces-red/catalogue.json` is not a committed production catalogue.

### Audit findings

- The selector already read Codeforces' current `problem.rating`, `tags` and aligned `problemStatistics[].solvedCount`, but its final display sort reordered same-rating problems alphabetically. That discarded the selector's popularity ranking.
- Freshness previously depended on fixed contest-ID cutoffs from 2021/2023 and applied only to ratings 800–1200. Higher ratings could keep arbitrarily old non-core problems.
- The preset filters were too broad (800–1200, 1200–1600, 1600–2000 and 2000+), so learners could not work through the requested progression.

### New selection and ordering contract

- Pin a small hand-curated set of canonical Codeforces staples by stable `contestId-index`. A pin is included only when present in the live API. Its current API rating and tags determine where it appears; a re-rating moves it automatically. The fixed `lord_limitless` replacement process does not remove a pinned core problem.
- For each exact rating, keep at most 250 problems: pinned **Core** problems first; then the 40 most-solved non-core problems as **Popular**; then up to 30 additional problems from the newest contests as **Recent**; finally fill remaining places with topic-balanced **Niche** problems. Popularity uses the current Codeforces solve count, and tie-breaks use contest recency and problem name.
- Compute the latest regular contest ID and latest Gym contest ID separately from the current API response because Gym uses a distinct 100000+ ID namespace. Each namespace gets its own rolling 220-contest recent-priority window and 650-contest maximum non-core history. Older non-core problems are excluded, while pinned regular-contest staples remain available. These thresholds roll forward without code edits or another API request.
- In each selected rating bracket, order all Core → Popular → Recent → Niche rows before moving to the next bracket. Easiest/hardest ordering remains available within a bracket, and explicit name sort remains available. Each row displays its curation tier.
- The fixed-handle personal replacement remains limited to ratings 800–1000 and exact rating + complete tag-set matches. Replacements must come from the eligible rolling history; an unavailable match is dropped rather than silently changing topics.

### Rating bracket progression

| Rating range | Bracket width |
|---|---:|
| 800–899, 900–999, 1000–1099, 1100–1199 | 100 |
| 1200–1399, 1400–1599, 1600–1799, 1800–1999 | 200 |
| 2000–2099 through 3400–3499 | 100 |
| 3500+ | Open-ended |

The default view is 800–899. “Any rating” and the advanced custom range remain available.

### Validation boundary

The catalogue is refreshed from Codeforces at runtime, so current solve counts, contest IDs and ratings—not a manually copied static snapshot—drive ranking. The selection contract tests use deterministic fixtures to verify tier caps, per-bracket ordering, dynamic freshness, pinned old staples, stale-problem exclusion, uniqueness and exact-tag replacement. The browser acceptance workflow continues to exercise the real catalogue page and integrated practice workspace against a controlled API response.

### Statistics identity integrity — PR #1114

The selector builds the authoritative popularity map using the composite `contestId-index` identity. It retains a compatibility fallback to the parallel `problemStatistics[index]` row only when that row has no complete identity or its identity matches the problem. When a positional row explicitly identifies a different problem, the selector ignores that row and assigns no positional solve-count fallback to the current problem; it cannot borrow another problem's popularity count.

- Regression fixture: a rating-900 problem has no matching keyed statistics record, while its same-position row explicitly identifies a different problem with 900 solves. The first problem receives 0 fallback solves; the second still receives its 900 solves from the keyed map.
- Existing fixtures remain for reordered keyed statistics and identity-free positional fallback.
- Exact PR head `ff37389f6857a19faa88048a54e19a260644ac5c`: the P6 selector contracts passed in both workspace matrix jobs; Codeforces UI/Worker contracts passed; real Chromium Codeforces practice/offline-library and Virtual Contests recovery audits passed; the Agent PR evidence gate passed.
- [PR #1114](https://github.com/guiltythreee/Limitless/pull/1114) merged as `b2cae84c78f7f02eaef4aadc38b150262969f874`. The merged change is included in verified production main `98b76c4b93856a5411772aa64cc774ebb3ac99cd`, deployed as Worker `aef38dd8-c207-4099-afd8-f7d2fa7e0bc7` by [run #51010260452](https://github.com/guiltythreee/Limitless/actions/runs/51010260452). The exact Worker smoke verified `/codeforces-red/` and its `codeforces-problems.js`, practice, offline, service-worker and CSS assets.

This validates the identity guard and shipped assets, not a manual editorial review of the current live problem feed. The feed could not be retrieved item-by-item in this audit environment.

### Partial statistics identity correction — PR #1123

Codeforces documents `ProblemStatistics.contestId` as optional while `index` remains present. The positional compatibility path must therefore reject any contradictory identity component it can observe, not only a complete `contestId-index` pair.

- The selector rejects a positional row when its string `index` differs from the problem's string `index`, even if the statistics row omits `contestId`.
- It also rejects a positional row when both rows supply contest IDs and the numeric IDs differ.
- It still accepts a positional fallback when no available identity component contradicts; a complete keyed `contestId-index` match remains authoritative.
- Regression fixture: a rating-900 problem `2900-A` has no keyed statistics row, while its same-position partial statistics row is `{index:"B", solvedCount:900}`. The problem receives zero positional solves; `2901-B` retains its 900 solves via its full keyed record.
- Exact-head P6 [#51011922282](https://github.com/guiltythreee/Limitless/actions/runs/51011922282), Open-source tooling/browser acceptance [#51011922969](https://github.com/guiltythreee/Limitless/actions/runs/51011922969) and Agent PR evidence [#51011922394](https://github.com/guiltythreee/Limitless/actions/runs/51011922394) passed on head `f575cc67768c0ed60e6841f359b503deb377295b`.
- [PR #1123](https://github.com/guiltythreee/Limitless/pull/1123) merged as `a9d25683561e7f701246337e58d1f84c982b3acf`. Production deployment [#51012596658](https://github.com/guiltythreee/Limitless/actions/runs/51012596658) completed successfully and smoke-verified Worker version `4a76e8aa-c5a9-4ce5-b298-152e4922b1e2`, including the live Codeforces catalogue route and its problem/practice/offline assets.

This closes statistics-identity misattribution for the available identity fields. It does not constitute a manual editorial review of the current live problem feed or every rating bracket.




### Durable Core rating-integrity gate — merged in PR #1159

The Core seed and deterministic fixture contain 189 unique `contestId-index` identities after merged PR #1150. The fixture is a selector-test input, not an authority for ratings: Codeforces' live `problemset.problems` response is authoritative.

- The dedicated audit script checks one-to-one seed/fixture identity parity, duplicate keys, live problem presence, exact fixture-vs-API ratings, and confirms the production selector retains each pin in its Core tier.
- The dedicated workflow runs the deterministic selector test and live API audit for PRs touching the Core seed, fixture, audit script or workflow; it also runs weekly and supports manual dispatch. API retrieval failures fail closed after bounded retries.
- No runtime selection logic or production data changes are intended.
- [PR #1159](https://github.com/guiltythreee/Limitless/pull/1159) merged as `4f81a9b66a396b4e25f7d0a1ec5e025495c33a4b` after exact-head validation.
- Exact-head live rating/Core-placement audit passed [run #51040755173](https://github.com/guiltythreee/Limitless/actions/runs/51040755173); dashboard contracts [#51040755132](https://github.com/guiltythreee/Limitless/actions/runs/51040755132), Agent PR evidence [#51041219290](https://github.com/guiltythreee/Limitless/actions/runs/51041219290), static export staging [#51040755098](https://github.com/guiltythreee/Limitless/actions/runs/51040755098), and Open Source tooling/browser validation [#51040755597](https://github.com/guiltythreee/Limitless/actions/runs/51040755597) also passed.
- The gate is CI-only and does not alter production selector behavior or require deployment.

### Canonical Core coverage and rating-fixture correction — PRs #1129 and #1131

PR #1129 expanded the existing `CORE_PROBLEM_KEYS` set to 80 unique stable `contestId-index` keys. It includes the 40 most-solved 800-rated classics from the Codeforces rating-ascending problemset, plus canonical older problems across additional rating levels. Each pin is still included only when present in the live API; the problem's live API rating and tags determine its displayed bracket. No static snapshot or parallel catalogue source was created.

PR #1129's deterministic `auditedCore` fixture originally assigned four canonical problems to the wrong ratings. PR #1131 corrected those fixture values:
- [313-B — Ilya and Queries](https://codeforces.com/problemset/problem/313/B): **1100**, not 1200.
- [456-A — Laptops](https://codeforces.com/problemset/problem/456/A): **1100**, not 1200.
- [1056-D — Decorate Apple Tree](https://codeforces.com/problemset/problem/1056/D): **1600**, not 1800.
- [13-E — Holes](https://codeforces.com/problemset/problem/13/E): **2700**, not 1900.

These corrections affect the synthetic test fixture only. Production reads current ratings from Codeforces; no runtime selector, learner data or API contract changed in PR #1131.

- [PR #1129](https://github.com/guiltythreee/Limitless/pull/1129) merged as `81a8f3343db0302313651e63cb2518e1273de2e3`; it introduced the expanded Core set and moved `catalogue-selection.test.mjs` into the owning P6 Codeforces contract job.
- [PR #1131](https://github.com/guiltythreee/Limitless/pull/1131) merged as `1afc5ec42fa743b9e137686a3b66980cd7079988`; its only changed file was `codeforces-red/catalogue-selection.test.mjs`.
- Exact-head P6 [#51019589796](https://github.com/guiltythreee/Limitless/actions/runs/51019589796), Agent PR evidence [#51019589530](https://github.com/guiltythreee/Limitless/actions/runs/51019589530), and Open-source tooling/browser acceptance [#51019590183](https://github.com/guiltythreee/Limitless/actions/runs/51019590183) passed on `403a663448490b6974e221cae6d3f912b41bcec3`. The selector test and integrated practice UI contracts passed; the browser suite also passed the Codeforces practice/offline-library and Virtual Contests recovery audits.
- Production deployment [#51020352750](https://github.com/guiltythreee/Limitless/actions/runs/51020352750) deployed main `1afc5ec42fa743b9e137686a3b66980cd7079988` as Worker `aefe5d20-f7dd-4795-aa10-a64c7a74955e`. It verified the published Codeforces route and its six explorer/workspace assets.

**Remaining editorial work:** tests assert Popular and Recent tiers in every 100-point band from 2000 through 3500, but the explicit Core fixture does not contain a separately curated standard for every one of those bands. The current live feed has not received a full manual, item-by-item audit across every rating bracket. Do not describe the current Core list as a complete editorial catalogue; keep popularity ordering separate from an expert judgement of canonical importance.

## Remaining release checks and limitations

- **Compiler/runtime:** no production compiler is integrated or bundled in the browser. Online C++17 sample and custom-test execution uses the external Judge0 CE endpoint. Offline reading, drafts and custom-test storage work; compiling/running code still requires internet. Hidden Codeforces tests are not downloaded, and passing local samples/custom cases is not an official verdict.
- **Judge0 live-origin validation (blocked):** [PR #1066](https://github.com/guiltythreee/Limitless/pull/1066) ran the real Chromium workspace flow against production with a fixed program that reads `21` and prints `42`. `OPTIONS /submissions` returned HTTP 200 and allowed the deployed origin; `GET /languages` returned HTTP 200. The actual browser `POST /submissions` response omitted `Access-Control-Allow-Origin`, so Chromium blocked it and the workspace showed `Failed to fetch`; no token was exposed to the browser, no result polling occurred and no compilation result was received. This is a CORS response-header failure, not evidence of a compiler defect. The read-only `/config_info` endpoint reports `enable_wait_result: false`, so `wait=true` is not an available fallback. Do not repeat live POSTs until the response CORS policy is corrected; the upstream may process a POST even though the browser cannot read the response.
- **Local WASM evaluation:** [PR #1059](https://github.com/guiltythreee/Limitless/pull/1059) is an isolated Clang/WASI prototype using the shared compatibility corpus. It is not integrated into the production editor, is not an offline-first compiler, and does not establish full GNU++17/libstdc++ parity. Keep its route and toolchain assets out of production until compatibility, size, security, license, offline-cache and weak-device gates pass.
- **Execution architecture:** the agreed direction is hybrid and provider-independent: browser-local WebAssembly compilation/execution for offline practice, plus an optional remote Judge0-compatible provider for online execution. The remote provider may remain external or be moved under Limitless control in a later infrastructure decision. Do not self-host Judge0, provision paid/hosted infrastructure or change provider requirements without explicit approval.
- **Storage schemas:** the IndexedDB database is v2 with a separate `customTests` store; the downloadable problem-package schema remains v1. Do not conflate the database version with the package version or destructively rewrite saved packages.
- Browser persistent storage is best-effort. Quota failures surface through the existing CP storage-health banner with a retry; browsers may decline persistent storage.
- The offline library and Virtual Contests are siblings of the initially hidden practice workspace, not descendants. Preserve this navigation behavior.
- The image proxy rejects credential-bearing URLs and URLs longer than 2,048 characters in addition to enforcing HTTPS Codeforces hostnames, supported image MIME types, redirect rejection and byte limits.

Keep these implementation facts current as the workspace evolves.

## Product goal

Build an integrated Codeforces practice environment inside Limitless. A learner should be able to open a problem from the existing Codeforces catalogue, read it, write and run C++17 code, save their work, and practise without being forced to switch between Limitless and Codeforces for the normal practice loop.

Extend that same workspace with an offline problem library: while online, learners select and download individual problems or sets; later, they can browse downloaded problems, read statements, open the coding workspace, save drafts, and create or edit custom tests without an internet connection. Running code still requires the configured online Judge0 service until a validated local runtime is shipped.

Do not create a parallel Codeforces catalogue or a second coding workspace. Extend the existing Codeforces Red / Practice experience and preserve its current navigation and visual language.

## Core online workspace

The intended flow is:

1. Learner opens a problem from the existing catalogue.
2. Learner selects **Solve here** and enters the integrated workspace.
3. The workspace displays the problem statement and extracted public sample tests.
4. Learner writes C++17 in the in-page editor.
5. Learner runs the sample tests and sees compilation status, output, expected output, and errors.
6. Drafts are saved locally and restored for the same problem.
7. When ready, learner can use a deliberate handoff to the official Codeforces submission form. Do not silently submit or automate account login/submission.

### Existing implementation direction

PR #1011 is the merged implementation baseline, extended by PR #1040's storage hardening. PR #972 is the superseded candidate; do not merge both. The shipped architecture includes:

- Problem launch from the existing catalogue, including standard and Gym problems.
- Statement retrieval through the existing same-origin Worker boundary and safe rendering/sanitization.
- Public sample extraction.
- C++17 editor.
- Sample execution through Judge0 CE.
- Local per-problem drafts.
- Manual final-submission handoff to Codeforces.
- Stale-request/run isolation so output from a previous problem cannot overwrite the currently selected problem's state.

Before changing this work, inspect the current PR branch and current `main`, repository instructions, existing routes and tests. Reconcile the PR with current `main` without discarding unrelated current-main Worker functionality. Preserve working implementation and create a backup ref before risky rebases or edits.

## Offline problem library

### User-facing capabilities

- Add a clear **Download** action to a problem and a way to select/download a set of problems from the existing catalogue.
- Add a **My Offline Problems** view within the existing Codeforces experience.
- Show download state and allow learners to open, remove, or refresh a downloaded package.
- Open a downloaded problem with no network connection.
- Keep the statement readable, including images and formatting where practical.
- Store problem metadata, constraints and public sample inputs/outputs in the problem package. Store learner-authored custom tests separately in the `customTests` IndexedDB object store.
- Open the same coding workspace from an offline problem.
- Save and restore drafts locally while offline.
- Run available tests offline only when an actual local/browser execution runtime is installed and supported; otherwise clearly distinguish saved/offline workspace availability from execution availability.

### Problem package contents

A downloaded package should contain, at minimum:

- Stable Codeforces problem identity (contest ID, index, and problem type where applicable).
- Canonical problem URL and package schema version.
- Problem title, rating/tags when available, time and memory limits, and statement language/content.
- Statement assets required for offline rendering, with safe relative references.
- Public sample tests.
- Download timestamp and source/update metadata.
- Do not embed learner-authored custom tests in the source problem package; they have a separate local store and lifecycle.

Use stable IDs and versioned package formats. Downloads must be atomic: a partially downloaded or invalid package must not appear as a usable offline problem. Refreshing a package must preserve learner drafts and custom tests. Removing a package must not silently remove drafts or unrelated progress.

### Offline storage and caching

- Inventory existing storage abstractions and offline-related work before selecting a mechanism.
- Prefer a browser-supported durable store appropriate for larger structured packages and assets (likely IndexedDB) rather than putting statement bodies/assets into localStorage.
- Use a service worker/Cache Storage only where it materially supports application shell and static asset availability; do not introduce a second competing cache system.
- Reuse existing storage-health, quota and recovery conventions where compatible. Check available storage and surface quota failures clearly.
- Keep downloaded problem packages and learner-authored drafts local-first. Do not add them to Supabase/cloud-sync allowlists without an explicit product decision.
- Handle interrupted downloads and quota exhaustion gracefully. Corrupt packages are identified and removable; list/get wait for transaction completion; refresh preserves the last-known-good package. Schema upgrades and browser storage eviction remain follow-up work.
- Never claim a problem is available offline until all required package assets have been stored and verified.
- Do not download the whole Codeforces archive by default. Downloads are explicitly selected by the learner.

## Offline code execution: separate decision

Offline problem access and offline compilation are separate features.

The current online workspace uses a hosted Judge0 CE service. That service cannot execute code when the learner is disconnected. Do not imply that saving a problem makes Judge0 execution available offline.

Possible future approaches:
- Browser-local C++ compilation/execution through a WebAssembly-based toolchain, if bundle size, browser compatibility, performance, and sandbox limitations are acceptable.
- An installable/local native toolchain or companion application, if a browser runtime is too large or restrictive.
- Optional future online backend: Judge0 CE operated under Limitless control. This remains an infrastructure decision requiring explicit approval and does not provide offline execution.

Do not bundle a large compiler/runtime into the first offline problem-download release without an explicit decision. First deliver problem packages, offline statement access, offline workspace/drafts, and public/custom test storage. Keep the execution provider behind a configurable adapter so hosted Judge0 can later be replaced with Limitless-operated Judge0 without rewriting the editor.

## Test cases and Codeforces limitations

- Public sample tests can be extracted and included in downloaded packages.
- Learners can create, edit and save custom test cases while offline; executing them still uses Judge0 and requires internet until a validated local runtime is shipped.
- Do not promise hidden tests: Codeforces does not generally expose hidden judge test data for arbitrary problems.
- Clearly label sample tests as samples; passing samples does not imply accepted status.
- Offline execution results must not be represented as official Codeforces verdicts.

## Execution infrastructure direction

The current online integration uses an externally hosted Judge0 CE endpoint. This means online execution currently depends on that provider's availability, rate limits, CORS/configuration, and service policies.

**Agreed target: a hybrid, provider-independent execution interface.** Keep the existing remote Judge0-compatible provider as the optional online path and evaluate a browser-local WebAssembly toolchain for offline practice. The current production editor still uses external Judge0 CE; the Clang/WASI prototype is not integrated.

Target architecture:
- Limitless workspace -> one provider-independent execution contract.
- Remote adapter -> configured Judge0-compatible endpoint for online compilation/execution.
- Browser-local adapter -> optional WebAssembly compiler/runtime for offline practice, loaded only after compatibility, size, browser-support and sandbox acceptance.
- Both adapters return a common normalized result contract, while online and offline execution remain visibly distinct.
- Final Codeforces submission remains a deliberate manual handoff; neither sample execution path is an official Codeforces verdict.

Keep offline problem packages independent of runtime availability. Preserve the provider adapter so remote execution providers can be changed without rewriting the Codeforces workspace. Do not self-host Judge0 or provision paid/hosted infrastructure without explicit approval.

## Scope and sequencing

1. **Complete and integrate the existing workspace (PR #1011).** Validate the exact head against current `main`, retain all working functionality, and make the real workspace usable.
2. **Add selected problem downloads and My Offline Problems.** Store complete, versioned packages atomically.
3. **Make downloaded statements, public samples, local drafts and custom-test storage/editing usable offline.** Keep code execution explicitly online until a local runtime passes validation.
4. **Evaluate offline execution separately.** Compare WebAssembly compiler/runtime download size and browser support against an installable local toolchain. Ask for a product decision if trade-offs are material.
5. **Keep the remote online provider optional and configurable.** Evaluate any self-hosted Judge0 migration as a separate infrastructure decision requiring explicit approval; do not make the first offline package release depend on it.

Do not delay steps 2–3 while waiting for self-hosted Judge0. Do not delay the online workspace while designing a full compiler platform.

## Acceptance criteria

### Online workspace
- A learner can launch a standard or Gym problem from the existing catalogue.
- Statement and public samples render correctly and safely.
- C++17 code can be edited and sample-run.
- Compilation/runtime errors and output are understandable.
- Drafts survive refresh and are isolated by problem.
- Switching problems during a pending run cannot display stale output as the current problem's result.
- Final submission remains a deliberate manual Codeforces handoff.

### Offline library
- Learner can download one problem and a selected set.
- Download progress/failure is clear; incomplete packages are not listed as ready.
- Downloaded problems open with network disabled, including statement assets and samples.
- Drafts and custom tests can be created, saved, reopened and edited offline. The UI must clearly state that Judge0 execution requires internet.
- Refreshing a package preserves learner work.
- Removing a package has clearly defined effects and does not silently delete drafts/progress.
- Quota/corruption/upgrade errors are recoverable and never silently reset data.
- UI clearly distinguishes offline availability from offline code-execution capability.

### Execution
- Online execution works through the configured provider.
- Offline execution is only advertised if a real local runtime is present and validated.
- Online and offline execution results are clearly distinguished; neither is represented as an official Codeforces verdict.
- Resource and sandbox boundaries are enforced by the execution provider.

## Agent operating instructions

- Read `CHATGPT.md`, `AGENTS.md`, `docs/PRODUCT_EXPERIENCE_STANDARD.md`, `docs/ENGINEERING_OPERATING_SYSTEM.md`, and `docs/PROJECT_TRACKER.md` before substantial implementation.
- Treat this handoff as the shared product intent; update it when scope or decisions change.
- Inspect current `main`, active PRs, branches, CI and existing code before editing. Search for reusable open-source implementations and existing Limitless storage/service-worker patterns before building new infrastructure.
- Prefer extending PR #1011's workspace over creating a parallel implementation. Keep PR #972 preserved until the replacement is validated, then close it as superseded.
- Do not add broad audits, duplicated CI frameworks, or infrastructure checks that do not unblock a stated acceptance criterion.
- Focus on shipping user-visible functionality. Run the smallest relevant tests that establish the changed behavior, then fix and validate actual failures.
- Preserve existing user data. Back up a successfully compiling/working version before further risky changes.
- Do not deploy production, change secrets, apply database migrations, or make destructive data changes without explicit authorization.
- Do not assume GitHub Copilot access or depend on Copilot services.
- Keep the browser-local compiler evaluation isolated from production until bundle-size, GNU++17 compatibility, sandbox, offline-cache and weak-device acceptance pass. Do not provision a paid or hosted runtime without explicit approval.


# Phase 2 — learner-facing differential stress workbench — PR #1247 (merged)

**Merged PR:** [#1247](https://github.com/guiltythreee/Limitless/pull/1247)  
**Merge commit:** `43779bc23165ff65b6beb799e8576e7ee3d21de5`  
**Issue:** [#1192](https://github.com/guiltythreee/Limitless/issues/1192) remains open until a validated local provider enables end-to-end execution and stress acceptance.

## Reused architecture

- #1197 provides the deterministic differential stress engine, structured generators, seed replay, cancellation and hard resource limits.
- #1135 provides the provider-independent execution registry.
- #1210 persists a confirmed mismatch through the existing per-problem custom-test store.
- #1250 provides durable candidate drafts. The stress reference and generator settings remain separately scoped per problem.

## Learner workflow

- Enter candidate and reference implementations.
- Select array, matrix, string, tree or simple-graph generation and configure seed, case count and time/execution budgets.
- Choose exact or token comparison, inspect the first mismatch and replay/save the confirmed counterexample through the existing custom-test flow.

## Execution and security boundary

- Stress runs require a provider declaring `requiresNetwork: false` and all four capabilities: dedicated-worker isolation, abort termination, output-limit enforcement and memory-limit enforcement.
- Judge0 is excluded from repeated stress loops. Remote stress orchestration is intentionally out of scope.
- The browser acceptance used a deterministic test-only provider; it does not prove C++ compilation. The production run control remains disabled until the #1057 local compiler provider passes its own security and compatibility acceptance.
- Automatic counterexample shrinking is not implemented.
- Per-problem reference/generator settings are persisted in versioned localStorage and restored when the problem is reopened, including across reloads in the same browser profile. This is not cross-device synchronization.

## Validation and deployment

- PR #1247 is merged. Its UI, settings, generator and replay integration are present on current main.
- The local provider gate remains closed. Do not infer real browser C++ compilation or safe repeated stress execution from the UI acceptance provider.
- The current mainline production release has published the Codeforces stress-workbench assets, but the stress-run button remains unavailable until a qualifying local provider is registered.
- No production local compiler or stress provider is claimed.

## Stress workspace recovery follow-up

The existing workbench now restores the reference solution, generator options, seed and budgets per problem in browser storage. It resets the form when switching problems and ignores late results from a cancelled run or replay. Saved counterexamples continue to use the existing custom-test store. Candidate draft history remains the responsibility of the durable-drafts work.

This recovery copy uses browser local storage and has a 200,000-character reference limit. Storage failures are shown in the workbench. It does not provide reference version history or cross-device recovery. Browser storage can be cleared or evicted.

The focused Node tests cover per-problem restoration, invalid records, storage failures, and switching during a run. A compatible local compiler remains a separate dependency. No repeated Judge0 requests or browser compiler execution are enabled by this change.

The same workbench is also wired into the standalone coding workspace. Online and downloaded problems both restore their settings when opened.



# Phase 1 — durable Codeforces drafts — 22 December 2026

**Implementation PR:** [#1238](https://github.com/guiltythreee/Limitless/pull/1238) (ready for review; exact-head revalidation pending). PR #1234 was closed as superseded.  
**Implementation branch:** `feat/codeforces-durable-drafts-verified-20261222`  
**Base:** current main after #1241 and #1245 merges (`a344a053b0110335e65989b5f11d17f7c2c19f5a`)  
**Backup:** `backup/codeforces-durable-drafts-pr1238-pre-port-20261222`  
**Issue:** [#1191](https://github.com/guiltythreee/Limitless/issues/1191)

## Corrected storage baseline

The editor's existing per-problem draft is a localStorage string at `limitless.codeforces.practice-draft.v1.<contest>-<index>`, not an IndexedDB record. The existing `limitless-codeforces-offline` IndexedDB database is version 2 and owns `problems` and `customTests`.

The implementation extends that same database to version 3 with a `drafts` object store and a `draftId` index. The old localStorage key remains a recovery mirror and migration source. No second database, editor, custom-test store or cloud-sync key is introduced. Cross-device synchronization remains explicitly out of scope; PR #920 is a separate draft and is not activated by this work.

## Required learner behavior

- Autosave per-problem GNU++17 source locally.
- Keep a timestamped local recovery copy while durable IndexedDB writes are pending.
- Preserve the last good durable record when a transaction aborts or quota is exceeded.
- Provide automatic snapshots, explicitly named checkpoints and restore as a new current revision.
- Use compare-and-swap revisions so stale tabs cannot silently overwrite one another.
- Persist conflict copies and make them recoverable after reload; let the learner choose the latest saved copy or promote their own copy.
- Notify other tabs through BroadcastChannel; never replace dirty editor contents without an explicit resolution.
- Flush pending writes before switching problems or closing the workspace. Warn before leaving if neither durable storage nor a recovery copy exists.
- Keep the current draft and history in the existing offline database; do not put source code into Supabase/cloud-sync allowlists.
- Keep all source code local unless the learner explicitly invokes an execution provider. Remote Judge0 execution remains separately subject to the production CORS blocker.

## Validation gates

- Additive v2-to-v3 migration preserves existing offline problem packages and custom-test records.
- Legacy localStorage drafts migrate without losing source.
- Browser reload/restart and cold offline reopen restore the latest saved source.
- Named and automatic snapshots restore exact source text.
- Real two-tab stale-write tests preserve both copies and exercise both conflict-resolution choices.
- Interrupted and quota-failed writes retain the previous good IndexedDB record, expose the recovery mirror and recover on the next successful open.
- Close/switch navigation flushes pending debounce writes; unchanged reloads do not create spurious revisions.
- The earlier cross-tab test could allow the first tab's 450 ms debounce to save before the remote write. The audit now explicitly cancels that pending debounce to create the intended stale-write race.
- A later run found the offline workspace was not active when the test edited the first tab. The offline-open handler now awaits the asynchronous load and surfaces blocked-draft failures; the audit asserts the expected active problem and reports workspace/status diagnostics on failure.
- Exact-head P6, browser-quality, Open-source tooling, Agent PR evidence and static-export validation must pass after the current-main sync.
- No production deployment before all acceptance gates pass. The PR remains unmerged; the current-main exact-head validation is pending.

**Independent blocker:** Judge0 CE's deployed browser-origin POST response still lacks `Access-Control-Allow-Origin` ([#1066](https://github.com/guiltythreee/Limitless/pull/1066)). Do not send further diagnostic submissions until the upstream CORS response is corrected. Compiler implementation is delegated separately and remains the final roadmap phase.


## Standalone workspace integration

Draft history and conflict recovery are available in the standalone coding workspace. Navigation waits for offline draft switching and updates the URL after a successful close. The browser compiler remains separate from this draft work.


## Current integration status

PR #1250 supplies candidate draft recovery and should merge before PR #1247. The stress panel is connected to the standalone coding workspace and stores reference code and settings in browser local storage. This copy has no version history or cross-device recovery. The existing compiler prototype remains separate. Actual browser compilation and repeated execution are not enabled by these changes. Revalidate both PRs at their final heads.


## Draft storage quota and stale-operation recovery — 23 December 2026

- Candidate source remains owned by the existing IndexedDB v3 `drafts` store, with the existing timestamped localStorage recovery mirror. No new database, store, or sync layer was added.
- Draft-save failures now distinguish browser quota exhaustion from other storage failures. When the recovery mirror exists, the UI states that the latest code is preserved there and that the previous durable revision is unchanged. When neither write succeeds, the UI explicitly warns that the latest code exists only in the open tab and must be copied before navigation.
- The quota guidance tells learners to free browser site-storage space and retry, and explicitly warns against clearing Limitless site data while the draft is unsaved.
- Late failures from conflict resolution, version restore, named checkpoint creation, and cross-tab draft reconciliation are ignored after the learner changes problems. They can no longer replace the newly selected problem's status.
- Existing behavior remains: switching/closing flushes the current draft; if a recovery mirror exists, the learner may continue with that recoverable copy while durable saving is unavailable. If no recovery copy exists, navigation remains blocked.
- Targeted static contract assertions were added to `scripts/test-codeforces-stress-settings.cjs`. They have not been run yet, in accordance with the instruction to defer validation until the implementation batch is complete.


## Phase 5 browser acceptance expansion — 23 December 2026

- Extended the existing Playwright browser audit rather than creating another runner or harness.
- Added a real in-flight local-provider disconnect scenario: local execution must finish after the browser loses network connectivity.
- Added an in-flight remote Judge0 disconnect scenario: the active request must be aborted, the result card marked interrupted, and no late result published after the route is released.
- Added quota-failure browser scenarios for named draft checkpoints and custom-test saves. They verify the prior durable version, existing custom tests, and editor draft remain unchanged, and the UI explains the recovery state.
- Existing browser audit coverage already exercises draft quota exhaustion, interrupted IndexedDB transactions, offline reload/restart, stale sample results after problem switching, concurrent-tab conflicts, and offline custom-test creation.
- The browser audit and static UI contract were extended only; they have not been executed yet. Exact-head desktop/mobile and keyboard/screen-reader acceptance remains pending.
- Backup before these browser-audit changes: `backup/codeforces-phase5-before-browser-recovery-acceptance-20261223`.


## Same-problem navigation generation guards — 23 December 2026

- A close/reopen of the same Codeforces problem can reuse the same problem object. Object-identity checks alone are therefore insufficient to reject old IndexedDB completions.
- Draft-history and custom-test list rendering now capture the current draft generation and ignore both successful and failed reads from earlier workspace sessions.
- Saved-version restore checks the generation after the pending draft flush and after loading the selected version, before it can write into the current draft.
- Named checkpoint creation, conflict removal/listing, cross-tab reconciliation, and custom-test save/edit/remove operations recheck the generation after each asynchronous boundary.
- Custom-test suite loading also captures the execution generation, so a delayed list request from a previous session cannot start tests after the same problem is reopened.
- The existing generation counters and IndexedDB stores are reused; no additional state store or request coordinator was introduced.
- Static regression assertions were added. Browser and unit tests remain deferred until the implementation batch is complete.


## Same-problem session-generation acceptance — 23 December 2026

- Reconciled the current implementation: custom-test list/history reads, custom-test save/edit/remove, custom-test suite loading, draft restore/checkpoint actions, and cross-tab updates already carry the relevant draft or execution generation guards. No duplicate guard layer was added.
- Extended the Playwright audit to hold custom-test and draft-history IndexedDB reads, reopen the same problem object as a new workspace session, then release the older failures. The older session must not replace the new session's custom-test list or draft history.
- This closes the same-object identity gap that a simple active-problem object-identity check cannot detect.
- The new browser scenario and static contract assertion are committed but remain unrun pending the final implementation batch.


## Current-main reconciliation — 23 December 2026

- Main advanced with PR #1276 during Phase 5 acceptance work. The Phase 5 branch was reconciled with current main using a two-parent commit, preserving the complete current-main tree and all Codeforces Phase 5 changes.
- Current main includes the Competition offline workspace manifest, service worker, app wiring, browser audit and dedicated workflow from #1276. No Competition files were overwritten.
- Branch comparison after reconciliation: 107 ahead / 0 behind.
- Backup: `backup/codeforces-phase5-before-main-1276-integration-20261223`.


## Closed-session asynchronous completion guards — 23 December 2026

- Cross-tab draft notifications now verify both the active problem and the draft generation after the IndexedDB read. A notification that began before closing the workspace cannot update the status or editor after the same problem is reopened.
- The clipboard handoff to Codeforces captures the initiating problem and draft generation. A delayed clipboard success or failure is ignored if the learner closes or switches the workspace before it completes; opening the external submission page remains synchronous.
- The existing Playwright audit now holds a cross-tab IndexedDB read and clipboard write, closes and reopens the same problem object, then releases the old completions and verifies the new workspace is unchanged.
- Added static regression assertions for both guards. No additional state store, event bus, or browser dependency was introduced.
- Backup before this change: `backup/codeforces-phase5-before-clipboard-cross-tab-stale-guards-20261223`.
- Validation remains deferred until the implementation batch is complete.


## Dedicated browser acceptance workflow — 23 December 2026

- Added `.github/workflows/test-codeforces-practice-browser.yml` to run the existing Playwright audit on relevant Codeforces changes.
- It reuses the repository's existing Playwright dependency installation and static HTTP server, then executes the existing browser audit against the local app shell. No new browser test harness or app server implementation was added.
- The workflow runs static Codeforces contracts and the full browser acceptance, including IndexedDB quota/interrupted writes, custom-test/checkpoint recovery, local/remote disconnect behavior, stale same-problem reads, cold offline restart, and keyboard navigation in both entry points.
- The workflow has not completed yet; exact-head Actions status is being checked.


## Stress-workbench session lifecycle — 23 December 2026

- The stress workbench now treats every problem-open event as a new workspace session, including reopening the same problem ID. It preserves the in-memory reference/settings when the same problem is reopened, but invalidates pending reads and cancels any prior stress/replay operation.
- The problem-closed event increments the workbench generation and aborts active stress/replay controllers. A provider's late progress/result callback is ignored.
- Saved-counterexample reads capture the workspace generation as well as the problem ID, so a delayed IndexedDB read from a closed session cannot overwrite the reopened same-problem list.
- Stress-run cleanup is tied to the controller instance that started the run. A late finally from an earlier run cannot clear a newer run's busy state.
- Added deterministic Node regression coverage for closing/reopening the same problem during a pending counterexample read and during an active stress run.
- Reuse decision: extend the existing workspaceGeneration, AbortControllers, local custom-test store and Node test harness. No additional session manager, store or provider.
- Backup: backup/codeforces-phase5-before-stress-session-lifecycle-guards-20261223-current.
- Runtime tests remain deferred until the implementation batch is complete.


## Stress-workbench close/reopen generation acceptance — 23 December 2026

- The current branch now invalidates the stress-workbench generation when a problem closes or opens, aborts active stress/replay controllers, and ignores late progress/results from earlier sessions.
- Extended the existing Playwright audit with a bounded fake local provider that holds an in-flight stress execution, closes the workspace, reopens the same problem object, then releases the old provider result. The old result must not enter stress history or overwrite the paused status.
- The fake provider exists only inside the browser audit; no production stress provider was enabled. The production stress gate still requires a validated worker-backed provider with hard output/memory limits and abort termination.
- This scenario is committed but remains unrun pending exact-head Actions completion.


- Browser acceptance additionally holds a test-only local stress provider across problem close/reopen, then verifies the late provider completion neither changes the paused status nor appends a stress-history record. This remains a browser fixture; it does not enable production stress execution.


## Keyboard focus return after closing — 23 December 2026

- The embedded workspace captures the control that opened the session and restores focus to it after a successful close. If that opener is no longer available, it focuses the first available problem/offline-list control.
- The standalone workspace retains its existing problem-ID-field focus restoration through its close-event listener.
- Browser acceptance now verifies focus restoration for both embedded catalogue and standalone offline entry points. No focus trap or additional UI framework was added.


## Standalone workspace navigation recovery — 23 December 2026

- Browser back from a standalone problem URL now calls the practice controller's normal draft-preserving close operation rather than hiding the workspace directly. A failed draft flush restores the problem URL and keeps the editor open.
- Offline package opens and their error/status messages are generation-guarded after asynchronous completion. Saved-offline-list rendering has its own generation to reject out-of-order IndexedDB reads.
- A multi-problem offline-save operation stops starting further downloads after navigation changes and cannot hide a newer workspace in its final cleanup.
- Added Playwright browser-back acceptance and static contracts for stale offline opens, saved-list rendering and safe close.
- Reuse: existing workspace navigation generation, practice close/flush pipeline, IndexedDB offline store and Playwright audit. No new router or state manager.
- Backup: backup/codeforces-phase5-before-standalone-navigation-races-20261223.
- Runtime tests remain deferred until the implementation batch is complete.


## Offline library navigation race guards — 23 December 2026

- Offline-library rendering now uses a monotonically increasing render generation. Only the newest IndexedDB list read may update the library DOM; stale successes and failures are ignored, including after the host is detached.
- Opening a saved offline problem captures an open-request generation and the initiating button/record ID. A delayed IndexedDB read cannot open an older selection after a newer open request or after its button has been removed.
- Removing a saved problem invalidates pending open requests before the delete begins.
- This is UI/session protection only: the existing IndexedDB operations and durable package writes are unchanged. No new store or request framework was added.
- Backup: `backup/codeforces-phase5-before-offline-open-render-guards-20261223`.
- Static regression assertions added; runtime tests remain deferred.


## Offline-library navigation and mutation ordering — 23 December 2026

- Online problem navigation and external/standalone offline opens announce navigation start before asynchronous draft/storage work. The offline-library open handler identifies its own source so it does not invalidate itself; all other navigation and close events invalidate a pending saved-package read.
- Offline library rendering and open requests use separate monotonic generations. Detached/replaced buttons and stale IndexedDB reads cannot open or repaint an obsolete item.
- Per-problem offline package mutations are serialized in memory across download, refresh and remove. Removing a problem during refresh now queues after the refresh commit, so the refresh cannot resurrect the removed package. Storage-retry saves/removes use the same queue.
- Added Playwright coverage for a saved-package read completing after newer navigation and for remove-during-refresh ordering, plus static contracts.
- Reuse: existing IndexedDB adapter, current workspace navigation event and DOM generations. The mutation chain is in-memory only; no second database or persistent queue was added.
- Backup: backup/codeforces-phase5-before-standalone-navigation-races-20261223.
- Runtime tests remain deferred until the implementation batch is complete.


## Offline-library navigation and mutation guards — 23 December 2026

- Implemented the previously documented offline-library guards in `codeforces-offline.js`: list renders reject stale/detached IndexedDB completions; saved-problem opens are invalidated by newer requests, removal, online navigation and workspace close; library-origin opens are source-tagged so they do not invalidate themselves.
- Downloads, refreshes, storage-retry saves and removals now share a per-problem promise chain. A removal queued while refresh is fetching a replacement executes after that refresh and leaves the package deleted instead of allowing a late save to resurrect it.
- Reused the existing IndexedDB package adapter and workspace navigation events. No schema change, second store, or new dependency.
- Static contracts and the existing Playwright remove-during-refresh fixture were already present and now match the implementation. Runtime tests remain deferred until the implementation batch is complete.
- Backup before these changes: `backup/codeforces-phase5-before-offline-list-guards-20261223`.
- Current branch head: `25d2776c894936bd44bbc1b56113d25a932ebfb6`; current `main` base: `1d3bef537c35c519f591a44a824495e3b4b4875e`; comparison: 171 ahead / 0 behind.


## Offline-library guard implementation follow-through — 23 December 2026

- The implementation is committed in `codeforces-offline.js` at source commit `25d2776c894936bd44bbc1b56113d25a932ebfb6`; the subsequent handoff/tracker commits preserve that implementation.
- The current-main base at integration is `1d3bef537c35c519f591a44a824495e3b4b4875e`. The implementation branch remains 0 commits behind main.
- Runtime tests remain intentionally deferred until the implementation batch is complete. No merge or deployment.


## Bulk offline-save UI ownership guard — 23 December 2026

- Fixed a stale cleanup race in the standalone workspace's multi-problem offline-save flow. A completed older save can no longer hide, unlock or re-enable controls owned by a newer save/workspace.
- The active bulk-save operation now owns a small in-memory UI-lock token. Navigation can invalidate its result while its own finalizer still releases its lock; a newer save's lock is left untouched.
- Added static regression contracts in the existing Codeforces practice UI test. Runtime tests remain deferred.
- Backup before this change: `backup/codeforces-phase5-before-bulk-save-finally-guard-20261223`.


## Phase 5 merge and post-merge verification — 23 December 2026

- PR [#1271](https://github.com/guiltythreee/Limitless/pull/1271) is merged into `main` by squash commit `199a4c1023409e7342ed885af325b9a6fb5b3c25`.
- Merged source head: `23dd086dff5636557c0c9c8275e1bf2bd63d1997`.
- Post-merge push workflows passed, including the dedicated Codeforces Practice Browser Acceptance, site navigation, Virtual Contests browser acceptance, dashboard security/contract tests, and open-source tooling validation.
- Automated keyboard/accessibility assertions passed before merge. Manual screen-reader review is still outstanding and must be tracked separately; no screen-reader acceptance is claimed.
- The merge freshness gate automatically dispatched the existing Cloudflare production release workflow. Deployment run [#1851](https://github.com/guiltythreee/Limitless/actions/runs/51288992648) completed successfully. Deployed Worker version: `a7589a95-1c16-4bfa-9261-a10794d3693d`. The deployment verified published Codeforces assets, study routes, production search, Maths Trainer and open-source tooling assets. Production stress execution remains disabled until the worker-backed provider safety requirements are met.
- Older status notes in this handoff that say tests are pending or the PR remains draft are historical checkpoints; this section is authoritative for current merge status.

## 2026-12-26: restore the optional online-provider boundary

PR #1566 removed the built-in remote provider and Worker proxy. That removed more than the public Judge0 dependency and did not supersede the existing hybrid execution decision.

- The browser-local compiler remains the preferred provider for offline practice and all stress testing.
- A Judge0-compatible online provider is optional and registers only when the same-origin Worker config endpoint reports that an owner-configured endpoint is available.
- The Worker reads `JUDGE0_BASE_URL` from its environment. It is unset by default; there is no hard-coded public Judge0 endpoint, no hosted service provisioned by this change, and no production environment setting is changed.
- The configured base URL must be HTTPS and must not contain credentials, a query string or a fragment. The Worker bounds source/input sizes, fixes GNU++17 resource limits, rejects cross-origin browser requests and does not follow upstream redirects.
- The local compiler stays first priority. If it returns a compilation error and an online endpoint is configured, the learner can explicitly retry the suite online. The UI states that source code and test input will be sent before the retry action.
- If no local compiler is ready, sample/custom tests offer a separate “Run with online runner” action; the online provider is never selected implicitly. The action states that source code and test input will be sent to the configured service before the learner chooses it. Stress testing remains local-only and never sends repeated candidate/reference runs to the online service.

Reuse: restore the existing provider adapter and bounded Worker proxy from the pre-#1566 implementation, adapting endpoint selection to an opt-in environment binding. No compiler implementation, new dependency, database, paid service or learner-data store is added.
