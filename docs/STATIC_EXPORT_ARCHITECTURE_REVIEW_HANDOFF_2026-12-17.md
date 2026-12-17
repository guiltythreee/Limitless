# Static export architecture review — project handoff

**Status:** Initial read-only inventory in progress  
**Created:** 17 December 2026  
**Repository baseline:** `main` at `fea8cc64681268036add2ac0b567ff6bb41c688b`

## Purpose

Determine whether Limitless should continue maintaining separately generated static exports for its learning modules, simplify the current export pipeline, or move to a different integration/deployment model.

Recent stale-export deployment blocks exposed the operational cost of source/export drift. They do not, by themselves, prove that static exports are the wrong architecture. The immediate release requirement is to keep the current freshness checks and publishing workflow correct; this project is a separate, deliberate architecture review—not permission to bypass those checks.

## Current understanding (to verify)

The repository appears to use independently maintained module workspaces and generated static assets consumed by the main Limitless deployment. Generated exports appear to be part of the production delivery contract, with freshness markers and CI/deployment validation. This is a working hypothesis, not a complete architecture audit.

Do not assume every export is unnecessary or that every module is consumed in the same way. Establish the actual build and runtime graph before proposing a replacement.

## Questions the review must answer

1. Which module source workspaces exist, and exactly which generated export directories/files are published?
2. Which production routes, iframes, navigation entries, search indexes, registries, workers, or static asset URLs consume each export?
3. Which workflow generates each export, from which source commit, with which runtime/toolchain, and where is freshness recorded?
4. Why is each export separate: framework/runtime isolation, static hosting, route compatibility, build cost, security boundary, content pipeline, or historical reasons?
5. What breaks when source and export markers differ? Are the checks precise, understandable, and appropriately scoped?
6. Can shared build orchestration remove duplication without coupling independently owned modules or making deployments less reliable?
7. Could modules be served directly from their source build outputs, or should exports remain immutable release artifacts?
8. What are the maintenance, CI-time, artifact-size, cache, rollback, developer-experience and operational costs of each option?

## Required investigation

- Map all module workspaces, export paths, consumers, route contracts and deployment upload rules.
- Trace every export from source commit through build, validation, publication and Cloudflare deployment.
- Inspect freshness markers, generated-file ownership, workflow triggers, PR publishers, failure logs and recovery procedures.
- Compare at least three options:
  - **A — Keep:** retain separate exports and harden the current generation/publication workflow.
  - **B — Simplify:** keep static artifacts but consolidate duplicated orchestration, metadata and validation where safe.
  - **C — Replace:** serve module outputs through a unified build/deployment model, only if route/runtime compatibility and independent ownership remain sound.
- Reuse existing workflows and tooling; do not introduce a second registry or build framework merely to document the same facts.
- Record a clear **Take / Borrow / Build / Blocked / Needs human approval** decision with concrete repository evidence.

## Acceptance criteria

- [ ] Complete source → build → export → consumer → production map for every module.
- [ ] Identify which exports are required, optional, redundant, or legacy, with evidence.
- [ ] Compare the options against reliability, maintainability, deployment safety, performance, caching, rollback and CI cost.
- [ ] Recommend a target architecture and explain why alternatives were rejected.
- [ ] Define a migration sequence with small reversible steps, owners, dependencies and rollback points.
- [ ] Preserve all existing production routes, static asset URLs or provide tested compatibility adapters.
- [ ] Preserve course content, question IDs, learner progress, localStorage/IndexedDB contracts, account state and Supabase data; no learner-data migration unless separately justified and approved.
- [ ] Keep freshness validation fail-closed until the replacement contract is implemented and verified.
- [ ] Add regression tests proving source changes reach the exact assets served in production.
- [ ] Validate affected module builds, navigation/search/route contracts, Cloudflare asset publication and rollback.
- [ ] Obtain human approval before removing an export, changing public asset paths, combining module release boundaries or altering learner-data contracts.

## Explicit non-goals

- Do not expand or rewrite Probability or any other curriculum as part of this review.
- Do not regenerate exports by hand or edit generated output as source.
- Do not bypass export-freshness checks to make a deployment green.
- Do not combine module source ownership or learner-data stores just to reduce directories.
- Do not migrate production hosting away from the current Supabase + Cloudflare arrangement as an incidental consequence.

## Execution plan

1. **Inventory:** inspect repository tree, workspace manifests, build scripts, workflows, generated markers, route consumers and latest deployment logs.
2. **Trace:** document each module's complete delivery path and why its export exists.
3. **Measure:** collect build durations, artifact sizes, workflow duplication, failure modes and recovery effort where evidence is available.
4. **Compare:** evaluate Keep / Simplify / Replace against the acceptance criteria.
5. **Decide:** record the recommended architecture and obtain approval for any material migration.
6. **Implement incrementally:** create small reversible PRs, preserve a known-good release path, run exact-head tests and verify Cloudflare production after each step.
7. **Close:** update this handoff and `docs/PROJECT_TRACKER.md` with the resulting architecture, evidence and remaining maintenance work.

## First next action

Start with a read-only inventory of all module workspace manifests, export directories, `.source-commit` markers, build/publish workflows and production asset consumers. Do not change build or deployment behavior during this inventory.
