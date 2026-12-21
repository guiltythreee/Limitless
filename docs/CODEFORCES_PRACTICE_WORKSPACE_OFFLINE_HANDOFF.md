# Codeforces Practice Workspace and Offline Problem Library

**Status:** The Codeforces workspace and offline-library implementation is merged through [PR #1011](https://github.com/guiltythreee/Limitless/pull/1011) at `0c01bee82e198bbbae4d01ab69990a1f75a7317d`; storage hardening is merged through [PR #1040](https://github.com/guiltythreee/Limitless/pull/1040) at `f9b427c0f1fc7b82315905fa3af2856e66ad93f5`. Mainline deployment run [#50882761579](https://github.com/guiltythreee/Limitless/actions/runs/50882761579) succeeded and published Worker version `7932ff72-17c5-45ac-86a8-d90c37cba3df`. Its production smoke passed; a Codeforces-specific live-browser/Judge0 CORS acceptance remains outstanding.

**Current implementation:** PR #1011 provides the integrated Codeforces workspace and offline problem library; PR #1040 hardens its IndexedDB reads, corrupt-record handling and refresh flow. Both are merged and extend the existing Codeforces catalogue and Practice experience.

**Superseded candidate:** [PR #972 — Integrated Codeforces Practice Workspace](https://github.com/guiltythreee/Limitless/pull/972) is closed unmerged; its branch is preserved. Do not merge both implementations.

**Related existing work:** [PR #992 — Virtual contest storage recovery](https://github.com/guiltythreee/Limitless/pull/992) is supporting storage reliability work, not the coding-workspace deliverable.

## Implementation status (2026-12-22)

Implemented and validated on final PR head `ccfc1f3ed2c9dcf48e6c4da6e691deef53b9aa09`:
- Existing Codeforces catalogue rows launch the integrated workspace for standard and Gym problems.
- Sanitized statement rendering, public sample extraction, C++17 editor, problem-local browser drafts, asynchronous Judge0 CE sample execution, and manual Codeforces submission handoff.
- IndexedDB problem packages, individual catalogue downloads, selectable rows, bulk download for the current catalogue page, and a **My Offline Problems** library with open/remove/refresh actions.
- Statement images are fetched through a same-origin Worker endpoint. The endpoint accepts HTTPS `*.codeforces.com` hosts only, rejects redirects and unsupported MIME types, and streams at most 1 MiB per image. The package caps embedded images at 4 MiB total. Unavailable images are reported; the package can still be saved with the remaining content.
- A scoped service worker caches the Codeforces app shell and serves the cached page on navigation failure. The learner must visit the Codeforces page online once so the worker can install and populate its cache.
- Worker/UI contracts, P6 contracts, site navigation, Content Processing Engine, shared study engine, all five static exports, Cloudflare asset-tree assembly, Virtual Contests browser acceptance, and open-source tooling validation passed on the final PR head.
- The Playwright cold-offline acceptance passed: a new tab opened with the browser context offline, restored the IndexedDB problem package and local draft, displayed public samples, and rendered the embedded statement image.
- PR #1040 adds one canonical package validator (v1 format), preserves malformed records as removable repair items, waits for IndexedDB transaction completion for list/get, closes a late database connection after a blocked open, and adds an online-only per-problem refresh action. Failed refreshes preserve the previous good package; successful refreshes replace it only after the new package is prepared. Browser acceptance covers aborted reads, corrupt records, refresh failure/success, and offline refresh disablement.
- Shared Studies/registry CI blockers were fixed by merged [PR #1029](https://github.com/guiltythreee/Limitless/pull/1029): Statistics readiness is correctly partial, generated Studies and curriculum-evidence projections are current, the live audit no longer invents an empty-workspace registration, and Linear Algebra coverage matches its 30 authored lessons.

## Remaining release checks and limitations

- **Compiler/runtime:** no compiler is integrated or bundled in the browser. Online C++17 sample execution uses a Judge0 CE-compatible endpoint configured by the `limitless-code-execution-base-url` meta tag (default: `https://ce.judge0.com`). The adapter appends `/submissions` and preserves any configured path prefix. Offline code execution is not implemented; compilation and sample execution require internet access. Hidden Codeforces tests are not downloaded, so a local sample pass is not a Codeforces verdict.
- **Judge0 live-origin validation:** the public endpoint's `/languages` resource is reachable, but browser CORS, submission availability, rate limits, and privacy/retention have not been verified from the deployed Limitless origin. The mainline deployment did not submit code to Judge0; keep this acceptance check open.
- Self-hosted Judge0 CE remains a later backend migration. WebAssembly/local compilation is a separate product decision.
- Schema upgrades, browser storage eviction/persistence, and learner-authored custom tests remain follow-up work. The database and package schemas remain at version 1; PR #1040 made no destructive migration.
- IndexedDB quota failures surface through the existing CP storage-health banner and expose a retry that re-saves and refreshes the library; the Playwright audit simulates `QuotaExceededError`.
- The offline library and Virtual Contests are siblings of the initially hidden practice workspace, not descendants; browser/UI contracts guard against hiding the library until a problem is opened.
- The image proxy rejects credential-bearing URLs and URLs longer than 2,048 characters in addition to enforcing HTTPS Codeforces hostnames, supported image MIME types, redirect rejection, and byte limits.

Keep these implementation facts current as the workspace evolves.

## Product goal

Build an integrated Codeforces practice environment inside Limitless. A learner should be able to open a problem from the existing Codeforces catalogue, read it, write and run C++17 code, save their work, and practise without being forced to switch between Limitless and Codeforces for the normal practice loop.

Extend that same workspace with an offline problem library: while online, learners select and download individual problems or sets; later, they can browse those downloaded problems, read statements, open the coding workspace, and use available test cases without an internet connection.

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
- Store problem metadata, constraints, public sample inputs/outputs, and any learner-added test cases.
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
- Optional learner-authored tests, stored without overwriting source samples.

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
- Self-hosted Judge0 CE for reliable online execution under Limitless control; this still does not provide offline execution.

Do not bundle a large compiler/runtime into the first offline problem-download release without an explicit decision. First deliver problem packages, offline statement access, offline workspace/drafts, and public/custom test storage. Keep the execution provider behind a configurable adapter so hosted Judge0 can later be replaced with Limitless-operated Judge0 without rewriting the editor.

## Test cases and Codeforces limitations

- Public sample tests can be extracted and included in downloaded packages.
- Learners can add their own test cases for offline use.
- Do not promise hidden tests: Codeforces does not generally expose hidden judge test data for arbitrary problems.
- Clearly label sample tests as samples; passing samples does not imply accepted status.
- Offline execution results must not be represented as official Codeforces verdicts.

## Execution infrastructure direction

The current online integration uses an externally hosted Judge0 CE endpoint. This means online execution currently depends on that provider's availability, rate limits, CORS/configuration, and service policies.

The agreed longer-term direction is to self-host the open-source Judge0 CE execution system on infrastructure controlled by Limitless, rather than writing a compiler or execution engine from scratch. This is a separate infrastructure milestone from the first offline library release.

**Deployment constraint discovered:** At Judge0 CE commit `9d2da0a864c8d31ff2effe2606b42e27688664e9` (Dockerfile version `1.13.1`), the official Dockerfile uses `judge0/compilers:1.4.0`; that image at `90fa29c444d10130e68a03a2ede2a946b8c7a8a7` pins the `judge0/isolate` fork to `ad39cc4d0fbb577fb545910095c9da5ef8fc9a1a` (2020). The pinned Isolate manual requires Linux namespaces and mounted cgroup controllers, but does not establish compatibility with current cgroup v2. Judge0's official Compose also runs both API and worker containers with `privileged: true` ([pinned Compose](https://github.com/judge0/judge0/blob/9d2da0a864c8d31ff2effe2606b42e27688664e9/docker-compose.yml)). Separately, current upstream IOI Isolate documentation says container managers often fail to delegate cgroups correctly and discourages containerized execution without that setup ([current Isolate installation requirements](https://github.com/ioi/isolate/blob/ab9bd12ab3679e6e9bd7cd9997a874c1511ff31d/isolate.1.txt#L1803-L1849)); this newer Isolate version is not the one pinned by Judge0 v1.13.1. Do not assume Cloudflare Containers or a generic managed container host can run the pinned Judge0 stack safely. Verify the exact image's sandbox behavior and cgroup delegation on a disposable Linux VM before production; a dedicated Linux VM is the conservative candidate. No VM provider or paid infrastructure has been selected or provisioned.

Target architecture:
- Limitless workspace -> configurable execution API adapter.
- Limitless-controlled API/queue and isolated execution workers.
- Judge0 CE compiles and runs submitted source in a sandbox with resource limits.
- Infrastructure includes the dependencies required by the chosen Judge0 deployment (for example queue/database components).
- Submitted code must not gain unrestricted network access or access to application secrets, user data, or other executions.

The workspace reads its Judge0 CE base URL from the `limitless-code-execution-base-url` meta tag, defaulting to the public CE endpoint. A self-hosted endpoint must expose the compatible `/submissions` API and permit requests from the deployed Limitless origin (CORS). Do not put an `X-Auth-Token` or other server secret in page metadata; if the selected instance requires authentication, add a server-side proxy with rate limiting and abuse controls rather than exposing the credential in the browser. Do not make offline package functionality depend on self-hosting being completed.

## Scope and sequencing

1. **Complete and integrate the existing workspace (PR #1011).** Validate the exact head against current `main`, retain all working functionality, and make the real workspace usable.
2. **Add selected problem downloads and My Offline Problems.** Store complete, versioned packages atomically.
3. **Make downloaded statements, public samples, local drafts and learner-added tests usable offline.**
4. **Evaluate offline execution separately.** Compare WebAssembly compiler/runtime download size and browser support against an installable local toolchain. Ask for a product decision if trade-offs are material.
5. **Move online execution to self-hosted Judge0 CE.** Preserve the execution adapter so this is a backend/configuration migration, not a workspace rewrite.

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
- Drafts and custom tests can be created, saved, reopened, and edited offline.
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
- Do not install or self-host a compiler as part of the initial offline-library milestone.
