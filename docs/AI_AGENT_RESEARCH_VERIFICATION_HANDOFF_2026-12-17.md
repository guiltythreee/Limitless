# Independent AI-agent research verification — handoff

**Date:** 2026-12-17  
**Issue:** [#715 — Add independent research and reuse verification for AI-agent PRs](https://github.com/guiltythreee/Limitless/issues/715)  
**Branch:** `feat/independent-agent-research-verification-20261217`  
**Base main:** `59dcece38f922558d5c313dd48b30920c486f329`  
**Project:** Limitless Engineering Backlog #1 — Todo

## Goal

Reduce routine owner intervention by making substantial AI-agent research and implementation independently verifiable. Do not require the owner to manually inspect every ordinary PR. Escalate only consequential decisions, missing authorization, or evidence that remains unresolved after independent checks.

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
- `.github/PULL_REQUEST_TEMPLATE.md`: adds a verifier report section that must be completed by someone other than the author.
- `docs/PROJECT_TRACKER.md`: updated the observed main SHA and registered this work with next steps and current board-reconciliation evidence.

## Still required

1. Implement deterministic source-provenance validation in the existing Agent PR evidence workflow. It should validate pinned refs, required receipt fields and source-link resolution where feasible, without pretending that URL resolution proves semantic truth.
2. Add adversarial tests: fabricated/mutable refs, missing license/manifest/implementation/test evidence, incompatible runtime declarations, stale test evidence, and diff/decision mismatch; include valid local-reuse/no-external-search cases.
3. Produce a machine-readable or structured independent-verification report tied to the exact PR head and primary evidence.
4. Verify the verifier itself using independent review and exact-head CI.
5. Reconcile all checks and required branch-protection status names before calling the gate enforced.

## Risk policy

- Routine low-risk, reversible changes: no owner intervention when the independent verifier and required CI pass.
- Escalate material architecture, security, privacy, licensing, financial, user-data-loss, irreversible or authorization decisions, and unresolved contradictions.
- No automatic merge/deploy authorization is granted by this work.

## Verification state

The four policy/template edits and tracker update were committed to the feature branch via GitHub Contents API. No application code or runtime behaviour changed. No CI has yet run on this branch. Do not describe this handoff or policy update as a completed verification gate.

## Project board reconciliation

The existing intake workflow does not backfill older open issues. Nine of fourteen open-issue status requests were confirmed by successful removal of their temporary markers: #715 Todo, #699 In Progress, #697 Todo, #672 Todo, #536 Blocked, #433 Todo, #428 Backlog, #421 Backlog, #419 Backlog. Five remain pending: #535, #418, #414, #394 and #311. Verify workflow outcomes and clear temporary markers only after successful status application.
