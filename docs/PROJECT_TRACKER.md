# Limitless project tracker

**Last register setup:** 2026-12-14  
**Repository:** [guiltythreee/Limitless](https://github.com/guiltythreee/Limitless)  
**Production target:** [Cloudflare Worker](https://limitless.beyondthelimits.workers.dev)

> This is the cross-project entry point for every new development session. The register below is an inventory of known work areas, not a claim that their current branches, PRs or deployments have been verified. Complete the baseline audit before relying on any status. Update this file after each material milestone.

## Current operating baseline

- Default branch: `main`.
- Production source of truth: Cloudflare deployment from the repository's main-branch workflow.
- Do not assume the live site equals current `main`; verify the deployment workflow and affected production route.
- Root instructions: [`AGENTS.md`](../AGENTS.md).
- Full process: [Engineering operating system](ENGINEERING_OPERATING_SYSTEM.md).

## Cross-project inventory

Use one row per independently deployable or maintainable subsystem. Add or remove rows only after checking the repository and related repositories.

| Work area | Main source / known location | Project handoff / reference | Current status |
| --- | --- | --- | --- |
| Hub, navigation and deployment | `index.html`, `tools.js`, `worker.js`, `wrangler.jsonc`, `.github/workflows/` | Repository README | Baseline audit required |
| Bookkeys | `tools/typing/` | README test instructions; relevant migration handoff/PRs must be located | Baseline audit required |
| Lectern | Locate current source and assets before changing | Locate existing handoff, branches and PRs | Baseline audit required |
| Probability | `probability-source/`; generated `probability/` export | Existing Probability handoff and workflow history | Baseline audit required |
| Metallurgy | `metallurgy-source/`; generated `metallurgy/` export | Existing Metallurgy handoff and workflow history | Baseline audit required |
| Competitive Programming | `codeforces-red/` | Issue [#297](https://github.com/guiltythreee/Limitless/issues/297) is a historical integration reference; recheck current state | Baseline audit required |
| Quant Trading | `quant-trading/` | Quant Trading topic/resource registry and related PRs | Baseline audit required |
| Humanities | `humanities/` | [Humanities implementation handoff](HUMANITIES_IMPLEMENTATION_HANDOFF.md) | Reconcile handoff against current main |
| Content discovery and global search | `scripts/content-engine.mjs`, `content-engine.config.json`, generated registries | Issue [#311](https://github.com/guiltythreee/Limitless/issues/311); [content-engine handoff](CONTENT_ENGINE_HANDOFF.md) | Reconcile handoff against current main |
| Shared Studies UI and design system | `shared/studies/`, `studies-design-system/` | [Studies visual system](STUDIES_VISUAL_SYSTEM.md) | Baseline audit required |
| Account sync and data integrity | `supabase/` | Issue [#290](https://github.com/guiltythreee/Limitless/issues/290) is a historical risk/acceptance reference; recheck current state | Baseline audit required |
| Shared learning/player/reward infrastructure | `shared/` | Find canonical contracts and active dependents before editing | Baseline audit required |

## Required baseline audit

This audit is the first cross-project task after establishing this operating system.

1. Capture the current `main` SHA and date.
2. Enumerate every open PR, including drafts; record head/base SHA, changed paths, checks, reviews and mergeability.
3. Enumerate active feature branches that have no open PR, plus old branches with meaningful unmerged work.
4. Compare each open PR and salvageable branch with current `main`; identify stale bases, conflicts, duplicate implementations and PR dependency chains.
5. Inspect currently queued/running/failed workflows and map each to its exact commit. Separate active validation from obsolete/stuck runs.
6. Verify the latest Cloudflare deployment and compare it with current main. Record affected production routes and any deployment mismatch.
7. Read all project handoffs and mark stale claims. Recover abandoned project work before opening replacement implementations.
8. Search for suitable upstream repositories, libraries and concrete UI references for active unfinished work.
9. Produce a prioritised recovery/integration queue. Prioritise user/data safety, production breakage, mergeable work, blocked dependencies and work that unlocks several projects.

Do not report the audit as complete until each item has evidence or an explicit access limitation.

## Project status template

For each active project, record:

- **Goal / user-facing outcome:**
- **Last verified main SHA and date:**
- **Source paths / canonical implementation:**
- **Active branch(es):**
- **Open PR(s), head/base SHA and dependency links:**
- **Salvageable abandoned work:**
- **Reusable upstream projects / libraries / visual references:**
- **Last known-good commit:**
- **Tests and exact results:**
- **Cloudflare deployment / production verification:**
- **Data and compatibility risks:**
- **Blockers / decisions needed:**
- **Next concrete action:**

## Session closeout checklist

- [ ] Update this tracker with the current verified state and date.
- [ ] Update the target project's detailed handoff and any linked issue.
- [ ] Record commits, branch/PR links, exact test results and deployment evidence.
- [ ] Preserve the last known-good implementation before extending it.
- [ ] Leave one explicit next action so another session can resume immediately.
