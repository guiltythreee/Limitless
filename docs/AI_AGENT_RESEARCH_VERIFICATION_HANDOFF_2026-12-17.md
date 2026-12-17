# Independent AI-agent research verification — handoff

**Date:** 2026-12-17  
**Issue:** [#715 — Add independent research and reuse verification for AI-agent PRs](https://github.com/guiltythreee/Limitless/issues/715)  
**Branch:** `feat/independent-agent-research-verification-current-main`  
**Base main:** `2192bf43e1b889a91f535b530f122fef6555eaae`  
**Project:** Limitless Engineering Backlog #1 — Todo

## Goal

Reduce routine owner intervention by making substantial AI-agent research and implementation independently verifiable. Routine, low-risk and reversible work should not require the owner to manually inspect every research receipt. Escalate only consequential decisions, missing authorization, or evidence that remains unresolved after independent checks.

## Existing architecture inspected

- `AGENTS.md`, `CHATGPT.md`, `docs/ENGINEERING_OPERATING_SYSTEM.md` and the vendored `.agents/skills/reuse-before-build/SKILL.md` already require local-first reuse research and a Take/Borrow/Build/Blocked/Needs human approval decision.
- `.github/workflows/agent-pr-evidence.yml` validates required PR-description sections and minimum structure. Its success message explicitly says this is not proof of implementation truth.
- `.github/PULL_REQUEST_TEMPLATE.md` is the existing PR evidence entry point.
- `.github/workflows/add-to-engineering-backlog.yml` is the existing Project #1 intake/status automation. Do not create a second project-sync mechanism.
- Issue #413 records the owner's confirmation that **Agent PR evidence** is a required main-branch check; this is owner-confirmed, not independently API-readable by the connected GitHub integration.

## Reuse decision

**Borrow.** Extend the existing skill entry points, PR template and evidence workflow. No second skill, framework, external service, AI API credential or application runtime dependency is justified.

## Implemented on this branch

- `AGENTS.md`: substantial work now requires an independent verifier separate from the authoring agent, with explicit source, license, compatibility, test and exact-head checks.
- `CHATGPT.md`: ChatGPT operating procedure now requires an independent verification pass and a risk-based escalation boundary.
- `docs/ENGINEERING_OPERATING_SYSTEM.md`: adds the verification protocol, evidence expectations and autonomy boundary.
- `.github/PULL_REQUEST_TEMPLATE.md`: adds a verifier report section and a pinned-revision receipt format for external candidates.
- `.github/scripts/verify-reuse-evidence.mjs`: validates the declared candidate identity, immutable commit, same-revision artifact/manifest/implementation/test/license links, and fetchability of the exact commit and four cited source files. Local-only decisions do not require irrelevant external research; explicitly unverified candidates cannot be selected for adoption.
- `.github/scripts/verify-reuse-evidence.test.mjs`: covers local-only decisions, valid receipts, mutable refs, mismatched revisions, missing license evidence, missing source files, candidate-count bounds and unverified candidates.
- `.github/workflows/agent-pr-evidence.yml`: runs the verifier tests and pinned-source checks within the existing **Agent PR evidence** job.
- `docs/PROJECT_TRACKER.md` and this handoff record the current branch/base and remaining work.

## Important limitation

The deterministic CI verifier proves provenance and retrievability, not semantic truth. A separate verifier must read the fetched primary source contents and inspect the actual diff to decide whether the implementation, compatibility, license and test claims are correct. The author cannot self-certify this step. Do not describe the CI fetch check as a complete independent AI review.

## Still required

1. Run the new tests and workflow on the exact PR head; fix any syntax, parser, network or compatibility failures.
2. Add or refine adversarial fixtures based on actual CI findings.
3. Complete an independent semantic review of candidate source contents and the actual implementation diff.
4. Verify the verifier itself and confirm branch protection still requires the intended check. Issue #413's status is owner-confirmed, not independently API-read.
5. Decide whether a second independent model can be invoked through existing agent infrastructure without introducing a secret/API dependency; until then, the coordinating agent performs the independent primary-source review and records it.
6. Reconcile the five pending Project #1 issue status markers (#535, #418, #414, #394 and #311).

## Risk policy

- Routine low-risk, reversible changes: no owner intervention when independent verification and required CI pass.
- Escalate material architecture, security, privacy, licensing, financial, user-data-loss, irreversible or authorization decisions.
- No automatic merge/deploy authorization is granted by this work.

## Verification state

Policy/template changes, verifier script/tests and workflow integration are on this feature branch. Exact-head CI has not yet run. No application runtime or user data changes are included. This is an implementation-in-progress, not a completed verification gate.

## Project board reconciliation

The existing intake workflow does not backfill older open issues. Nine of fourteen open-issue status requests were confirmed by successful removal of their temporary markers: #715 Todo, #699 In Progress, #697 Todo, #672 Todo, #536 Blocked, #433 Todo, #428 Backlog, #421 Backlog and #419 Backlog. Five remain pending: #535, #418, #414, #394 and #311. Verify workflow outcomes and clear temporary markers only after successful status application.
