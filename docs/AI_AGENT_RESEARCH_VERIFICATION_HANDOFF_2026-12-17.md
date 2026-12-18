# Independent AI-agent research verification — handoff

**Date:** 2026-12-17  
**Issue:** [#715 — Add independent research and reuse verification for AI-agent PRs](https://github.com/guiltythreee/Limitless/issues/715)  
**Current branch:** `fix/agent-research-verification-current-main-v3-20261217`  
**Base main:** `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`  
**Superseded branch:** `feat/independent-agent-research-verification-main-20261217` (preserved; original PR #724 must not be merged over current main)

## Goal

Make substantial AI-authored changes auditable without requiring the owner to manually re-check routine research receipts. Reuse the existing Reuse Before Build skill, Agent PR evidence workflow and PR template. Do not create a second evidence system or add an external AI credential/service without a separate approved decision.

## Current implementation

- Add a deterministic Node verifier that parses external-candidate receipts, requires immutable 40-character commit pins, checks same-revision artifact/manifest/implementation/test/license URLs, verifies the commit identity and fetches all four cited source files.
- Permit a clearly documented local-only decision without external network calls. Keep explicitly unverified candidates out of adoption decisions.
- Add adversarial tests for valid local-only and pinned-source receipts, mutable refs, revision mismatch, missing source evidence, candidate-count limits and unverified candidates.
- Extend the existing Agent PR evidence workflow to run the tests and source-fetch verifier under the existing required status-check name.
- Extend the existing PR template and agent instructions with the receipt and the separate semantic verification report/risk escalation boundary.

## Verified defect/fix

The first exact-head run on PR #724 failed the local-only case because the parser did not strip Markdown bold markers around the heading label. The normalization was corrected on the old branch, commit `4a862e48969b0c8de7df601817d73edfb4d7a385`. This current-main branch carries the fix. The previous run is historical failure evidence; the new branch still needs fresh CI.

## What this does not prove

The deterministic CI step proves provenance and retrievability, not semantic correctness. Coordinator inspection confirmed it only checks commit identity and non-empty source retrieval; it does not parse or validate manifest/license contents, compatibility, test semantics, or diff-to-decision alignment. It cannot determine by itself whether a package truly fits the project, whether a test exercises the described behavior, or whether the diff implements the decision. The author must not self-certify. A separate verifier must read the primary sources and actual diff, record the exact PR-head SHA and checks, and leave unknowns explicit. The coordinator review has identified these remaining gaps; no separate model/service is available in this workflow. The available workflow does not yet invoke a separate AI model automatically; no second-model runtime/credential has been added. Until such a runtime is available, the coordinating agent must carry out and record the separate review. This remains a limitation, not a completed hands-free semantic gate.

## Exact validation

- PR #724 exact-head CI at `75a4aaa97d36b80d6cab1c06d11a4f8576efff33`: verifier tests failed 1/9; the initial PR description and old run are not acceptance evidence.
- Current branch base: `3d449b6deccacb228897f3788458515a44257e8e`.
- **Current branch tests:** historical exact-head run on the superseded PR #738 head `11035527b1b0e96988fd61a62e6d88072b5ed6f4` passed 9/9 verifier tests and the Agent PR evidence check. This new current-main branch requires fresh exact-head CI.
- **Independent semantic review:** pending; must be completed against the current PR head, not the original PR.
- **Branch protection:** owner-confirmed in prior settings review; API readback is unavailable through the current integration. Do not claim new check names are required until verified through settings.

## Related backlog issue

[Issue #733 — Backfill and reconcile existing work in Engineering Backlog Project #1](https://github.com/guiltythreee/Limitless/issues/733) owns separate project-card reconciliation. PR #407 does not backfill. Five formerly pending temporary status markers (#535, #418, #414, #394 and #311) are now absent from issue bodies, but actual Project field readback is still needed.

## Safety boundary

No application runtime, learner data, Bookkeys local-first storage, Supabase records, Cloudflare hosting or deployment behavior is changed. Do not auto-merge or deploy based only on provenance checks. Escalate material architecture, security, privacy, licensing, financial, user-data-loss, irreversible or authorization decisions.

## Current-main reconciliation checkpoint

- Rebuilt the nine-file change set on current main `8d4a5c118401fb2cb93e525c286e73cb0047acf1`; the previous stale-base branch is preserved.
- Current replacement commit: `133d05509d791cd9ad77d0698914fd5b1190e01a` before this handoff refresh.
- Historical checks from the old branch are not acceptance evidence for the replacement commit. Fresh exact-head CI and a distinct semantic review remain required.

## Latest integration checkpoint

- PR #757 merged as `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`; trusted-main run #50123823935 completed the Project #1 backfill (46 eligible items, 32 already present, 14 added). Status readback for #535, #418, #414, #394 and #311 remains open under issue #733. This is separate from issue #715.
- PR #760 was based on the prior main and became dirty after #757 merged. Its nine-file change set has been rebuilt on main `bca5ee264f5f478c4f6d8b07fe150fa957a6b760` as branch `fix/agent-research-verification-current-main-v3-20261217`; fresh exact-head CI is required.
- The provenance verifier is a useful fail-closed check for immutable references and retrievability, but it is not an independent semantic verifier. Do not describe this work as hands-free research-quality verification until a separate review mechanism is implemented and validated.

## Independent-review runtime availability

- Existing OpenHands Agent Canvas was inspected as the closest local agent runtime. Its README confirms it is optional local Docker tooling; a model provider must be configured in its local UI. The isolated workspace has no Git remote or GitHub/Cloudflare/Supabase credentials, and CI only smoke-tests the container rather than running a model-backed agent task.
- No hosted model-review endpoint or credential is configured for GitHub Actions. Therefore no second-model reviewer can currently run unattended in CI. Do not weaken the isolation boundary or claim semantic verification from deterministic source-fetch tests.
- Full autonomy remains blocked on an approved hosted model-review runtime and scoped credential, or a deliberately retained coordinator review step. Issue #715 records this limitation.

## Hosted semantic reviewer implementation — 18 December 2026

- Owner authorized the Copilot CLI billing path. Official GitHub documentation confirms GITHUB_TOKEN with copilot-requests: write is supported; in this personally owned repository usage is billed to the owner's Copilot seat. No PAT or repository secret is required.
- PR #799 preserves the existing deterministic .github/workflows/agent-pr-evidence.yml check and adds a separate trusted-main .github/workflows/independent-semantic-review.yml workflow. The new workflow creates an explicit Independent semantic review check-run attached to the exact PR head.
- New .github/scripts/independent-semantic-review.mjs assembles PR head metadata, changed-file patches/content, local paths cited in the PR body, and pinned external candidate primary files. It invokes the official Copilot CLI with read/write/shell/URL/memory tools denied, built-in MCPs disabled, a temporary isolated home directory, and only the short-lived Actions token.
- The privileged workflow checks out main only and fetches PR data through the API; it never executes PR-controlled code. The Actions token has contents/read, pull-requests/read, checks/write and copilot-requests/write, but no contents write permission.
- New tests cover strict response parsing, fail-closed unknown/failing/high-severity results, prompt-injection treatment, recursive secret redaction, same-repository boundary, exact-head context, local/pinned-source retrieval, token separation, denied tools, CLI failure handling, and summary output.
- The older actions/ai-inference@v1 action was rejected after inspecting its pinned implementation: it defaults to the retired GitHub Models endpoint and uses an OpenAI-compatible inference client, not Copilot CLI.
- The official CLI package is pinned to @github/copilot@1.0.128; Node 22 is selected. The public CLI repository does not expose the package manifest, so no claim is made about its internal package implementation.
- Exact-head CI is pending. The new pull_request_target workflow is unavailable to its own introducing PR until merged to main; after the bootstrap merge, run workflow_dispatch for PR #799 and verify its exact-head check-run.
- The existing branch-protection rule only requires Agent PR evidence (the API returns 403); the trusted auto-merge controller additionally requires Independent semantic review, but a manual merge could bypass that controller until the owner adds the new check to branch protection.
- The reviewer does not perform broad independent web/GitHub discovery of unlisted alternatives; it evaluates the supplied pinned receipts and local evidence. Incomplete candidate comparisons escalate. A failure or missing entitlement must block the evidence gate; do not silently skip or merge. The model's result is a semantic signal, not proof. Keep high-impact changes escalated.
