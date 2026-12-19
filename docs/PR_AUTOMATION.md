# Verified pull-request automation

The `Verified PR auto-merge` workflow checks open pull requests every ten minutes. A separate low-privilege dispatcher also requests a trusted-main recheck after configured PR validation workflows complete. Eligible low-risk work is auto-merged by default after exact-head validation; no per-PR owner opt-in is required. Every open `main` PR is included in the controller's run summary with a status and explicit reason if it does not merge.

## Event-driven re-evaluation

The lightweight `.github/workflows/dispatch-verified-pr-auto-merge.yml` workflow dispatches the trusted-main controller after relevant PR validation workflows complete. This closes the stale-branch recheck loop: when the controller updates an eligible branch against current `main`, the new head's validation runs complete and trigger another controller evaluation without waiting for the periodic schedule.

The controller's scheduled queue scan also backfills semantic reviews for already-open PRs. It performs this exact-head check before source-path classification, so a high-risk PR can still receive an independent semantic assessment while remaining ineligible for automatic merge under the existing policy. A check already present on the exact head prevents another dispatch; missing checks are dispatched through the existing workflow using the controller's existing automation token.

The dispatcher:
- listens only for completion of the explicitly listed repository validation workflows;
- proceeds only when the completed run was triggered by the repository owner on a pull request whose head repository is this repository;
- uses only the built-in token's `actions: write` permission to dispatch `verified-pr-auto-merge.yml` on `main`;
- ignores a semantic-review run that ends in `startup_failure` before creating jobs, preventing an immediate reviewer → dispatcher → controller → reviewer loop; the controller's ten-minute schedule remains the retry path;
- does not check out pull-request code, download workflow artifacts, execute PR scripts, or receive the merge token.

The `zizmor/dangerous-triggers` suppression is intentionally narrow and documented at the trigger. The privileged controller is not run from PR context. The dispatcher only invokes the existing trusted-main workflow, consumes no PR artifact, and has no contents or pull-request write permission. The controller independently rechecks every merge precondition.

All merge decisions remain in the trusted-main controller. It independently re-reads the open PR, author, title, changed paths, labels, base/head SHAs, reviews, exact-head checks and commit statuses; it updates stale branches non-force and waits for their new checks. The ten-minute schedule remains a fallback for external status changes or missed workflow events.

## Independent semantic review

Owner-authored PRs targeting main also require the exact-head check-run named **Independent semantic review**. The separate .github/workflows/independent-semantic-review.yml workflow runs on pull_request_target, checks out trusted main only, and retrieves PR metadata, diffs and cited source files through the GitHub API. It never checks out or executes pull-request code. The Copilot CLI runs with read/write/shell/URL/memory tools and built-in MCPs disabled, in a temporary isolated home directory.

The trusted workflow uses contents/read, pull-requests/read, checks/write and copilot-requests/write permissions. The explicit check-run is attached to the PR head SHA; the auto-merge controller refuses owner-authored PRs when this check is missing, pending, skipped or failed. The dispatcher reevaluates the queue after this workflow completes. Dependabot retains its scoped dependency-only validator; fork and third-party PRs remain outside automatic merge and privileged model inference.

Copilot usage is billed to the repository owner's Copilot entitlement. The reviewer workflow uses the built-in `GITHUB_TOKEN` for read-only PR evidence and check-run publication; the trusted-main merge controller uses the already-configured `LIMITLESS_AUTOMERGE_TOKEN` to dispatch the reviewer workflow. No additional secret is required. If the entitlement, quota, inference service or review output is unavailable, the check fails closed. The initial workflow rollout required a one-time bootstrap because pull_request_target executes only the version already on main. That bootstrap is complete (PR #799 merged). The trusted-main controller now backfills missing reviews for existing open PRs, so stale PRs do not depend on receiving another pull-request event.

### Branch-protection boundary

The existing classic branch-protection rule is owner-confirmed to require Agent PR evidence. The connected GitHub integration returns HTTP 403 for branch-protection read/write, so this change cannot add Independent semantic review to that rule. The trusted-main auto-merge controller independently requires the new check-run for owner-authored PRs; this protects the automated merge path. A manual merge could still bypass that controller-only requirement until the repository owner adds Independent semantic review as a required status check in Settings. Do not manually merge owner PRs outside the trusted controller after this rollout.

## Automatic merge policy

A PR is merged with **squash** only when all of the following are true:

- It targets `main`, is not a draft, and its head belongs to this repository. Owner-authored PRs use the mapped source/test policy; Dependabot PRs use the separate dependency-only scope validator.
- No per-PR opt-in is required: low-risk, mapped changes are eligible by default.
- Its changed files pass the conservative path policy in `.github/scripts/pr-automerge-policy.cjs`.
- The owner-authored change is documentation-only (excluding protected operating documents) or every non-documentation source path has an explicit mapped validator. A Dependabot change must pass `.github/scripts/validate-dependabot-pr.cjs` and require `Open-source tooling validation` plus any owning module build validator.
- Unmapped UI assets and generated HTML exports, `.github/**`, `shared/**`, infrastructure, package/lock files, security/authentication, database/migrations, learner-state/storage/progress, protected policy documents and unmapped source paths remain held. UI/visual files remain held with `VALIDATION_MISSING` until a verified exact-head browser regression validator is mapped; a build or unit-test pass alone is not treated as browser acceptance.
- For routine source changes, every mapped module validator is present and successful on the exact PR head. All other latest check runs must also be successful (a deliberately skipped job is allowed).
- The `Agent PR evidence` check and the `Independent semantic review` check both passed on the exact PR head for owner-authored PRs; Dependabot retains its scoped exception. All legacy commit statuses are successful, and no latest reviewer decision requests changes.
- Its base SHA is current `main`; a safe stale branch update uses GitHub's non-force update and waits for checks to rerun.
- GitHub reports the PR as mergeable with no conflicts, and the merge API accepts the exact checked head SHA.

A failed, pending, conflicted, draft, forked, change-requested, high-risk, or unmapped PR remains open with a reason in the queue report. Dependabot updates are limited to dependency manifests/lockfiles, workflow pins and the canonical tooling integration registry; their Agent evidence gate, OSV differential scan, Open-source tooling validation and applicable module build must pass. A stale but conflict-free and policy-eligible PR is safely updated against main and rechecked before it can merge. The workflow does not bypass checks, dismiss reviews, rewrite branches, or delete source branches. It does not treat an unrelated failed check as ignorable: all latest checks on the PR head must pass.

To keep a PR out of automatic merging, leave it as a draft or apply a recognized manual hold label (`hold`, `manual-review`, `needs-human-review`, `needs-visual-review`, `do-not-merge`, `blocked`, or `requires-user-acceptance`). High-risk and unmapped paths remain fail-closed. Generated-export PRs stay manual until their source-run provenance and freshness checks are explicitly integrated into this single controller; do not assume the old publisher markers alone prove freshness.

Each controller run writes a queue table to the GitHub Actions job summary. Statuses include `MERGED`, `WAITING_FOR_CHECKS`, `CHECKS_FAILED`, `BRANCH_OUT_OF_DATE`, `MERGE_CONFLICT`, `VALIDATION_MISSING`, `HUMAN_REVIEW_REQUIRED`, and `AUTOMATION_ERROR`. The reason column identifies the blocker and next action. Dependabot PRs are evaluated by the scoped dependency-only policy; other third-party PRs are reported and held. No PR is silently omitted.

## One-time repository setup

Create a fine-grained personal access token scoped only to `guiltythreee/Limitless`, with:

- **Contents:** Read and write
- **Pull requests:** Read and write
- **Checks:** No personal-token permission required; the workflow reads check runs with its built-in Actions token (`checks: read`).
- **Commit statuses:** Read
- **Metadata:** Read (automatically included)

Add it under **Repository → Settings → Secrets and variables → Actions → New repository secret**:

- Name: `LIMITLESS_AUTOMERGE_TOKEN`
- Value: the fine-grained token

The same secret is also used by the five generated-export publishers when they create or update export PRs. This is important: PRs created with the default `GITHUB_TOKEN` do not trigger the normal pull-request validation workflows. The publisher still pushes its generated branch through the existing protected-main path, but the PR itself must be created/edited with `LIMITLESS_AUTOMERGE_TOKEN` so the Agent PR evidence and module checks run automatically.

The workflow remains idle and reports the missing setup in its run summary until this secret is added; publishers fail their publish step with an explicit configuration error rather than creating an unvalidated PR. It deliberately does not fall back to `GITHUB_TOKEN`. A token-backed merge emits the normal `main` push event, allowing the existing Cloudflare deployment and generated-export workflows to run. A merge made with the default Actions token can suppress downstream workflow triggers.

## Confirmed enforcement and strict-policy runtime proof — 2026-12-17

The repository owner confirmed the GitHub Settings change for the classic branch-protection rule targeting `main`:

- Pull requests are required before merging to `main`.
- The exact status check **Agent PR evidence** is selected as required.
- Branches must be up to date before merging.

The connected integration still receives HTTP 403 from the branch-protection read endpoint, so this setting is owner-confirmed from the GitHub UI rather than independently API-read. Issue [#413](https://github.com/guiltythreee/Limitless/issues/413) was closed after the owner confirmed the save.

The stricter post-#487 automatic-merge policy has now completed a positive real PR merge:

- PR [#543](https://github.com/guiltythreee/Limitless/pull/543) opted in using the exact marker and changed only `docs/CI_WORKFLOW_POLICY.md`, which the classifier permits as documentation-only work.
- The exact-head [Agent PR evidence gate](https://github.com/guiltythreee/Limitless/actions/runs/50001590741) passed.
- Controller [run #50001613530](https://github.com/guiltythreee/Limitless/actions/runs/50001613530) passed all 8 classifier tests (8 passed, 0 failed), rechecked the PR's eligibility and exact head, and automatically squash-merged it.
- Validated PR head: `ba28394b5769456ce28d414b617a64e33a47be78`. Merge commit on `main`: `8072fa89864f038aa712da79b9ea973c00faa668`.

This is proof of the strict documentation-only auto-merge path. The deliberately manual exclusions and source-validator mappings are unchanged; it does not authorize automatic merging of UI, visual, shared, infrastructure, security, persistence, learner-state, generated-export or unmapped changes.

## Important boundary

This automation is a repository-owner convenience, not a substitute for code review. The file-path classifier is deliberately fail-closed: application code and visual assets do not become merge-eligible merely because a build passes, and unknown paths remain manual. The `Agent PR evidence` check validates PR-description evidence structure; it does not prove implementation quality. Keep the review and testing standards in `AGENTS.md` and `docs/ENGINEERING_OPERATING_SYSTEM.md`. For direct visual acceptance or other owner review, leave the PR as draft or apply a manual hold label. Recognized manual labels are an additional hold mechanism, not the primary safety boundary.

The repository owner confirmed that GitHub Settings now requires pull requests and the exact **Agent PR evidence** status check for `main`; see the confirmation and readback limitation above. The connected integration still cannot independently read the protection endpoint (HTTP 403), so the setting is recorded as owner-confirmed. Issue #413 is closed. The successful strict-policy merge of PR #543 provides an end-to-end example of the controller enforcing the exact-head evidence gate. The default-eligible policy and queue reason reporting are introduced in the current automation update.

Protected operating documents (including `AGENTS.md`, `CHATGPT.md`, `docs/PROJECT_TRACKER.md`, `docs/PR_AUTOMATION.md`, and the core product/engineering standards) are deliberately excluded from the automatic-merge classifier. Changes to these files use the normal PR evidence and validation checks but require a human-controlled merge; the default-eligibility policy and any legacy opt-in marker cannot bypass this boundary.

## Test-only validator coverage expansion — PR #547 — 2026-12-17

PR [#547](https://github.com/guiltythreee/Limitless/pull/547) extended the exact-path allowlist in `.github/scripts/pr-automerge-policy.cjs` and its unit tests. It reused each existing regression workflow; it did not add a new workflow, runner, test framework or application implementation.

The new explicitly mapped test paths are:

- **Maths Trainer Regression Tests:** 14 selected `tools/math/tests/` files, including engine, input validation, difficulty, estimation, drill, coach and skill-coverage checks.
- **Bookkeys Regression Tests:** eight selected `tools/typing/tests/` files for boot, blocks, EPUB, navigation, production entry, sections and theme.
- **Lectern Tests:** `test-detect.mjs`, `test-lectern-rename.mjs`, `test-viewer-math.mjs` and `test-pdf-read.mjs`.
- **P6 Learning Player Contract Types:** nine selected CP/competition/metadata/learning-intelligence tests.
- **Overlapping validators:** `probability-source/app/lib/learning-intelligence.test.mjs` requires both **Build Probability** and **P6 Learning Player Contract Types**; `metallurgy-source/scripts/test-mt203-learning-intelligence.mjs` requires both **Metallurgy Regression Tests** and **P6 Learning Player Contract Types**.

The policy now gathers **all** matching validator rules for a changed path rather than taking only the first match. Test-shaped filenames do not qualify by themselves: every path must be explicitly allowlisted and covered by its exact-head workflow. Sensitive reward/progress, backup, live metadata, sync, helper and all UI/visual files remain outside the automatic boundary until their owning exact-head browser regression validator is mapped.

**Evidence:** PR #547 exact-head policy run [#50015780747](https://github.com/guiltythreee/Limitless/actions/runs/50015780747) passed 14/14 tests; refreshed Agent PR evidence [#50016047269](https://github.com/guiltythreee/Limitless/actions/runs/50016047269) passed; Cloudflare Workers Builds passed; production deployment [#50016105163](https://github.com/guiltythreee/Limitless/actions/runs/50016105163) succeeded after merge.

**Runtime proof status:** PR #547 changed the trusted policy itself and was therefore merged manually. PR #543 established the documentation-only path. The expanded test-only path is now independently proven by PRs #566 and #560, described below; both were automatically squash-merged by the trusted-main controller after their exact-head mapped Maths Trainer suite and Agent PR evidence passed.

## Positive end-to-end test-only auto-merge proof — 2026-12-17

The expanded Maths Trainer test-only path is no longer merely a unit-tested classifier mapping. Two owner-authored, same-repository PRs with the explicit opt-in marker were automatically merged by the trusted-main controller after their exact-head mapped validator and Agent PR evidence passed.

### PR #566 — input normalization tests

- Changed only `tools/math/tests/test-math-input-validation.cjs`.
- Added coverage for pasted grouped integers and negative fractions with leading/trailing whitespace. The existing parser's `String(...).trim()` behavior is now locked down by the regression suite; application/parser code was not changed.
- Exact-head Maths Trainer Regression Tests: [run #50041179909](https://github.com/guiltythreee/Limitless/actions/runs/50041179909) — passed.
- Exact-head Agent PR evidence: [run #50041179910](https://github.com/guiltythreee/Limitless/actions/runs/50041179910) — passed.
- Trusted-main controller: [run #50041199926](https://github.com/guiltythreee/Limitless/actions/runs/50041199926) — passed; the controller re-ran all 14 policy tests (14 passed, 0 failed), logged `Policy approved: routine`, and merged validated head `18339168dbc8ae3d575d78443e62b1940333c52e`.
- Squash merge commit: `f675c55aa1aa676e7551cc992675f262677dd002`. The subsequent Cloudflare production verification [#50041289606](https://github.com/guiltythreee/Limitless/actions/runs/50041289606) completed successfully.

### PR #560 — answer grading regression tests

- Changed only `tools/math/tests/test-math-answer-validation.cjs`.
- Exact-head Maths Trainer Regression Tests: [run #50042110667](https://github.com/guiltythreee/Limitless/actions/runs/50042110667) — passed.
- Exact-head Agent PR evidence: [run #50042110783](https://github.com/guiltythreee/Limitless/actions/runs/50042110783) — passed.
- Trusted-main controller: [run #50042098268](https://github.com/guiltythreee/Limitless/actions/runs/50042098268) — passed; it classified the PR as routine and logged merging validated head `4a6641f9c6a81b6924662dfe09b9fa9f2040ce1b`.
- Squash merge commit on `main`: `3e9d2e3c5d6a9474176c253ff4430eecf12b9cbe`.

These are two separate successful positive runtime demonstrations of the new exact-path Maths Trainer test mapping. They do not imply that every mapped Bookkeys, Lectern, P6, Probability or Metallurgy path has already been exercised end to end.

## Dispatcher implementation choice

PR [#564](https://github.com/guiltythreee/Limitless/pull/564) is the canonical event-driven re-evaluation implementation. It uses a separate low-privilege `.github/workflows/dispatch-verified-pr-auto-merge.yml` dispatcher with `actions: write` only. It dispatches the trusted controller on `main` after enumerated same-repository owner PR validators complete. It does not check out PR code, download artifacts, execute PR scripts or receive the merge PAT. The trusted controller remains the only component that reads merge eligibility and can merge.

The earlier direct `workflow_run` proposal in PR #562 was closed unmerged in favor of #564 to keep the privileged merge workflow isolated from PR-triggered events. Its branch remains preserved.
