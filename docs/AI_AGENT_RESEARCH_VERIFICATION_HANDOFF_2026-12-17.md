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

## Historical: hosted semantic reviewer implementation — 18 December 2026 (retired 19 December)

> Historical record only. PR #849 removed this Copilot-dependent workflow and implementation on 19 December 2026. It is not part of the current CI or merge policy. Deterministic Agent PR evidence, exact-head validators and explicit human-review holds remain; no Copilot token, entitlement or permission is required.

- PR #799 adds a separate trusted-main `.github/workflows/independent-semantic-review.yml` workflow and exact-head check-run. Existing deterministic `.github/workflows/agent-pr-evidence.yml` remains intact as a distinct gate.
- The workflow checks out `main` only, retrieves PR content as API data, and never checks out or executes PR-controlled code. Permissions are contents/read, pull-requests/read, checks/write and copilot-requests/write; no contents-write permission, PAT or new repository secret is used.
- The reviewer uses official Copilot CLI `@github/copilot@1.0.128` on Node 22. It runs in an isolated temporary home, disables built-in MCPs, denies read/write/shell/URL/memory tools, and passes `--available-tools=__none__` rather than an empty allowlist. The empty form was avoided after a reported CLI fallback issue; actual behavior of the pinned hosted runtime remains to be verified by the first dispatch.
- PR evidence is assembled from the captured exact head, patches/full file contents where available, cited local sources and immutable external receipts. Pattern-based secret redaction blocks inference when it detects a match; this is not an exhaustive secret scanner. Partial evidence, malformed output, unknown/failing review dimensions, severe findings and unavailable Copilot access fail closed.
- The workflow and tests were inspected independently. The reviewer test suite passed 15/15 and the five PR workflow groups passed on pre-sync head `16bfcf979efbec3bedfe7d39880f19a0760ca27e`; these results must be rerun after synchronization.
- Current main at synchronization: `0327bd2feab1a60e2158a1993d97c5847926ba31`. Dashboard curriculum-explorer files already match current main and are preserved from main rather than overwritten by the stale branch. The project tracker is reconciled by retaining the current-main dashboard record and adding this reviewer status.
- One-time bootstrap remains manual: the introducing `pull_request_target` workflow cannot run until its definition is on main. After the protected/manual bootstrap, dispatch the workflow for PR #799 and verify its check-run SHA and schema-valid PASS. The actual hosted Copilot request and billing entitlement are not yet verified.
- The existing classic branch-protection rule requires Agent PR evidence only; the trusted-main auto-merge controller additionally requires Independent semantic review for automatic merges. Manual merges can bypass that controller-only condition until the owner adds the new check to branch protection.
- The reviewer validates supplied receipts but does not perform broad discovery of unlisted alternatives. Its verdict is a semantic signal, not proof; high-impact security, privacy, licensing, data-loss, architecture and irreversible decisions remain escalated.
