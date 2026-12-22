# Codeforces Workspace Delivery Roadmap

**Owner decision — 22 December 2026**

This is the single execution order for completing the Limitless Codeforces workspace. Follow the phases in order. Do not start later phases early, reopen compiler-candidate research, or add adjacent features unless a verified blocker requires it.

## Product outcome

A learner opens a Codeforces problem in Limitless, writes C++17, saves work, runs tests, diagnoses failures, stress-tests a candidate against a reference, and submits deliberately through Codeforces. The workspace should not require local PC setup. After the final local compiler assets have been downloaded and cached once, local compilation and execution must work without internet and without an external compiler website or server.

## Non-negotiable scope decisions

- Keep the existing Codeforces catalogue, practice session, editor, offline problem library, IndexedDB custom-test store, execution-provider registry and stress engine. Do not build parallel systems.
- Do not build a compiler, compiler distribution, cloud compiler server, VPS, or new paid service.
- Do not make compiler selection or compiler memory tuning a prerequisite for the workspace work below.
- Do not add another compiler candidate or start another compiler comparison. The existing Clang/WASM work is parked as the final integration candidate; inspect it only when Phase 6 begins.
- Use Judge0 only as an optional, explicitly disclosed one-off online execution provider while it is available. It is not the final architecture and must not be used for repeated stress loops.
- Current production-browser Judge0 POST validation has a CORS blocker. Do not claim online execution is working from the deployed browser until that exact-origin POST flow passes. Do not repeatedly send diagnostic submissions while the CORS blocker remains.
- Never silently transmit source code or custom input. Never treat local or remote practice results as official Codeforces verdicts.
- No paid hosting, self-hosting, new external service, or production deployment without the required approval and validation.
- Keep compiler assets separate from downloadable problem packages and keep the compiler out of production exports until Phase 6 acceptance passes.

## Existing work to reuse

| Existing work | Decision |
|---|---|
| Codeforces catalogue, integrated editor, problem statement and sample extraction, draft foundation, offline problem library | Reuse; do not replace |
| `codeforces-red/codeforces-execution.js` provider registry | Reuse as the only execution boundary |
| Judge0 CE adapter | Reuse for optional one-off online runs after exact-origin CORS validation |
| PR #1197 differential stress engine and structured generators | Reuse; do not rewrite |
| PR #1210 persisted mismatch/counterexample replay through `customTests` | Reuse |
| PR #1206 hard-resource contract | Treat as mandatory for local stress-capable providers |
| Issue #1190 unsubmitted queue and submission-state work | Complete current implementation before starting the next phase |
| Issue #1191 durable drafts and offline recovery | Next owned workstream |
| Issue #1192 testing workbench and stress UX | Build on existing engine and storage |
| Issue #1193 verdict-aware analytics | Implement only after reliable submission state and test history exist |

## Strict delivery sequence

### Phase 0 — Reconcile the current workspace baseline

**Purpose:** finish or explicitly resolve work already in flight before creating more.

1. Revalidate current `main`, production routes, relevant open PRs, exact-head CI and the Codeforces handoff.
2. Finish the current implementation for issue #1190 (Unsubmitted queue and submission states) or record its concrete blocker. Do not start duplicate queue work.
3. Resolve the existing production-origin Judge0 CORS issue only if it can be fixed within the already-configured provider without introducing new hosting or paid services. Otherwise keep remote execution visibly unavailable and continue with compiler-independent work.
4. Reconcile the compiler research PRs and retain one parked implementation candidate. Close or mark redundant research only after checking its evidence and preserving useful results.
5. Confirm the current provider registry, custom-test store, offline problem package and stress engine contracts with focused tests.

**Exit gate:** one accurate baseline; no duplicate Codeforces workspace implementation; current open work has an explicit owner/next action; Judge0 status is accurately labelled. No compiler integration work in this phase.

### Phase 1 — Durable coding workspace

**Primary tracker issue:** #1191.

1. Complete per-problem draft autosave using the existing draft/storage implementation.
2. Preserve drafts through refresh, browser restart and offline periods.
3. Add safe version history and restore.
4. Handle quota/write failures without overwriting the last good draft.
5. Detect stale-tab/concurrent-edit conflicts and preserve both versions.
6. Verify that source code stays local unless the learner explicitly chooses a remote run.

**Exit gate:** browser restart, offline edit, reconnect, failed write and conflict tests prove no silent draft loss. No new datastore.

### Phase 2 — Complete the testing workbench

**Primary tracker issue:** #1192.

1. Connect the existing sample/custom-test storage to one coherent test panel.
2. Add expected-versus-actual output comparison, exact/whitespace modes and first-difference highlighting.
3. Present compiler diagnostics, stdout, stderr, exit status and duration where supplied by the selected provider.
4. Add candidate/reference solution slots and the existing structured generator builder.
5. Connect the already-merged differential stress engine to the workbench, including bounded iterations, deterministic seeds, cancellation, mismatch capture, persistence and replay.
6. Reuse the existing counterexample store and replay path. Add shrinking only if it is a small, independently testable extension after the core flow works.
7. Keep the provider capability gate: remote Judge0 must not be used for repeated stress runs; a provider cannot enter stress mode without verified hard resource enforcement.

**Important limitation:** the workbench UI, persistence, comparison, generator configuration, run history and replay can be completed before the final compiler. Actual candidate/reference execution and repeated local stress runs remain gated on a safe local execution provider. Do not fake execution with mocks in the product.

**Exit gate:** all compiler-independent workflows work end-to-end; the UI clearly distinguishes available one-off remote execution from not-yet-available local stress execution; existing stress-engine contract tests pass.

### Phase 3 — Submission state and practice continuity

**Primary tracker issue:** #1190, plus the existing Codeforces account/submission integration.

1. Complete the Unsubmitted, Attempted/Unsolved, official Solved, Revisit and Bookmarked states.
2. Make refresh, pagination, stale data, rate limits and signed-out behaviour reliable.
3. Preserve the selected problem, draft, custom tests and notes when moving between queue and workspace.
4. Only an official Codeforces Accepted verdict can set official Solved state.

**Exit gate:** representative submission histories and rejudge cases produce correct states; local/remote test results never change official solved state.

### Phase 4 — Verdict-aware learning signals

**Primary tracker issue:** #1193.

1. Derive attempt and verdict history from official Codeforces submissions.
2. Add transparent mistake classification and topic/rating summaries using existing learner intelligence.
3. Recommend the next problem using existing catalogue tiers and rating-band policy.
4. Define denominators, missing-data behaviour and assistance attribution; do not infer mastery from one failed attempt.

**Exit gate:** metrics are reproducible from source records, and every recommendation uses existing catalogue/progress contracts. No second analytics database.

### Phase 5 — Integrated workspace and reliability acceptance

**Primary tracker issue:** #1194.

1. Connect the queue, problem view, editor, drafts, custom tests, diagnostics, candidate/reference tools, stress history and official submission state into one practice flow.
2. Verify desktop and mobile first-use and returning-user journeys.
3. Verify offline problem reading, editing, draft persistence and reconnect behaviour.
4. Test storage quota, interrupted writes, stale requests, cancellation, worker cleanup, accessibility and browser recovery.
5. Run exact-head CI and production-asset checks. Deploy only after all applicable acceptance gates pass.

**Exit gate:** the complete compiler-independent workspace is usable, honest about execution availability, and does not lose learner data. No compiler work is pulled forward to unblock unrelated UI or storage work.

### Phase 6 — Final local compiler integration (last)

**This phase starts only after Phases 0–5 pass.**

1. Reopen the single parked prebuilt browser-WASM candidate. Do not restart a broad candidate search.
2. Verify its exact pinned artifacts, licence notices, GNU++17 corpus, browser compatibility, asset sizes and real memory behaviour.
3. If it passes, integrate it through the existing provider registry. Do not alter the editor, test store or stress engine to fit the compiler.
4. Give compiler assets their own explicit download/cache lifecycle with integrity verification, interrupted-download recovery and clear storage usage.
5. Enforce dedicated-worker isolation, compile and guest execution deadlines, cancellation, bounded diagnostics/output, source/input limits and guest memory limits. Prove the actual emitted WASM limits; declarations alone are not evidence.
6. Enable stress mode only after the local provider passes the existing hard-resource contract and real-browser tests.
7. Test cold install, cached offline restart, cache corruption/eviction, quota failure, low-memory devices and representative Codeforces solutions.
8. If the parked candidate fails a hard gate, make one bounded decision: adapt that candidate if the defect is fixable without building compiler infrastructure, or return with the precise blocker and ask for a product decision. Do not silently begin an open-ended compiler project.

**Exit gate:** after a one-time successful compiler download, the learner can compile and run supported GNU++17 locally with networking disabled; stress tests execute locally under verified resource limits; no external compiler website/server is contacted; unsupported features are reported accurately.

## Explicitly out of scope until requested

- New compiler candidates, compiler forks, custom compiler builds or a self-hosted compiler server.
- Paid execution infrastructure or a personal always-on host.
- Bulk remote Judge0 stress testing.
- Hidden Codeforces tests or simulated official verdicts.
- New editor, catalogue, draft, test or analytics databases.
- New AI features, unrelated visual redesigns, labs, or adjacent Codeforces features not required by the phases above.
- Counterexample shrinking before the core testing workbench is complete.

## Change-control rule

Before adding any task, answer all three questions:

1. Is it required to pass the current phase's exit gate?
2. Is there already code, an issue, a PR, a dependency or an upstream implementation that should be reused?
3. What existing work or user outcome would be delayed by adding it?

If the task is not required for the current exit gate, defer it. If it duplicates existing work, do not start it. Change this roadmap only when new evidence reveals a real blocker or the owner changes the product requirement.

## Source-of-truth links

- Parent delivery issue: #1194
- Execution architecture: #1057
- Unsubmitted queue and submission states: #1190
- Durable drafts: #1191
- Testing workbench and stress testing: #1192
- Verdict-aware analytics: #1193
- Existing compiler audit: [CODEFORCES_OFFLINE_CPP_COMPILER_AND_STRESS_TESTING_AUDIT.md](CODEFORCES_OFFLINE_CPP_COMPILER_AND_STRESS_TESTING_AUDIT.md)
- Existing workspace handoff: [CODEFORCES_PRACTICE_WORKSPACE_OFFLINE_HANDOFF.md](CODEFORCES_PRACTICE_WORKSPACE_OFFLINE_HANDOFF.md)
