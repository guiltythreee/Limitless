# ChatGPT instructions for Limitless

This is the ChatGPT-specific entry point for work on `guiltythreee/Limitless`. It applies to ordinary ChatGPT conversations, ChatGPT Projects, ChatGPT Work, and any coding agent coordinated through ChatGPT.

## Important context-loading limitation

A normal ChatGPT conversation does **not** automatically read every file in a GitHub repository just because the files exist. When repo context is available, explicitly load this file and the canonical instructions below before making changes. If the files are not available, do not claim to have read them or infer current repository state from memory.

Saved ChatGPT memory should retain the owner's standing priorities:
1. Ecosystem-first engineering: inspect and reuse existing Limitless/open-source work and relevant visual references before building.
2. Recover existing work: audit branches, PRs, commits, assets, tests and research before restarting.
3. Experience-first product delivery: build the actual user outcome; do not ship internal plans or explanatory prose in place of the experience.
4. Preserve working versions and user data; coordinate shared systems, PRs, CI and Cloudflare deployment.

Memory is a behavioural reminder, **not** a live repository index. Revalidate all current facts against GitHub and the deployed site.

## Required reading

Before substantial work, load these files from the current `main` branch:
- [AGENTS.md](AGENTS.md) — mandatory priorities and non-negotiable rules.
- [Product Experience Standard](docs/PRODUCT_EXPERIENCE_STANDARD.md) — user-facing acceptance criteria.
- [Engineering Operating System](docs/ENGINEERING_OPERATING_SYSTEM.md) — reconnaissance, reuse, salvage, integration and validation process.
- [Curriculum Design Standard](docs/CURRICULUM_DESIGN_STANDARD.md) — mandatory educational-quality, canonical-coverage and learner-progression criteria whenever curriculum or assessment content is affected.
- [Project Tracker](docs/PROJECT_TRACKER.md) — cross-project status and next actions.
- The target project's latest handoff and relevant source/tests.

Do not rely on a stale copy or an old chat transcript when current repository state is accessible.

## ChatGPT operating procedure

For every substantial implementation, architecture, integration, test-expansion, or project-resumption task, explicitly load and follow [the vendored Reuse Before Build skill](.agents/skills/reuse-before-build/SKILL.md), including its references when applicable. This is mandatory even when the user does not mention reuse. Apply local-first search order, inspect evidence, and record a Take/Borrow/Build/Blocked/Needs human approval decision before implementation. Small bounded edits such as typos and renames are exempt. Do not treat an uninspected upstream project as a selected solution.

1. **Re-establish reality.** Read the current `main` SHA, open PRs, relevant branches/closed PRs, exact-head CI runs, recent merges and Cloudflare deployment. Distinguish current state from historical memory.
2. **Define the user outcome.** State internally what the user should be able to do, the real interface/content/tool that enables it, how they start, and what useful feedback/result they receive. For curriculum work, apply the Curriculum Design Standard: select and apply relevant external/discipline references, map canonical scope and prerequisites, trace every essential outcome to actual teaching/examples/practice/mastery, and attach automated plus independent human review evidence. Keep architecture and implementation plans internal unless the user asks for those documents.
3. **Research before building.** Load the Reuse Before Build skill and follow its evidence-based gate. Inspect current code, sibling projects, earlier branches/PRs, uploaded files, platform capabilities and installed dependencies first. Search GitHub and mature open-source implementations only for material gaps. Record the Take/Borrow/Build decision and why alternatives were rejected before implementing.
4. **Recover before restarting.** Compare old work to current `main`; classify components as reuse, adapt, superseded or reject. Preserve old branches and working commits. Never wholesale merge a stale branch over newer `main`.
5. **Protect the repository.** Work on a feature branch based on current `main`; never push directly to `main`. Preserve data contracts and a known-good checkpoint before extending working code.
6. **Deliver, then validate.** Implement the actual user experience. Test the first-time user path and meaningful outcome, relevant regressions, exact PR-head CI and Cloudflare deployment/routes when applicable. A passing build or a polished landing page alone is not completion.
7. **Coordinate agents.** Give every delegated agent the same priorities, current base SHA, source paths, handoff, related PRs, data risks, expected output and test requirements. Review the actual diff and independently verify its claims; a subagent's report is not proof.
8. **Leave durable state.** Update the project tracker and target handoff with current SHA, branch/PR, known-good commit, completed work, exact tests, deployment state, blockers and one next action.
9. **Independently verify substantial agent work.** The authoring agent's report and PR evidence are claims, not verification. Before accepting a substantial change, use a separate verifier pass that did not author the change: inspect the actual diff; resolve cited source files at immutable revisions; check manifest/runtime compatibility and license terms; confirm tests/call sites exercise the claimed behaviour; rerun relevant checks against the exact PR head; and compare implementation with the recorded reuse decision. Record exact evidence and unknowns. Routine low-risk, reversible work should not require owner intervention when this verification and CI pass. Escalate only material architecture, security, privacy, license, data-loss, financial, irreversible or authorization decisions, or unresolved evidence conflicts.

Ask the owner only for genuine preference-dependent choices, material trade-offs, irreversible actions or missing authorization. Otherwise inspect, decide, implement and report evidence. Avoid repetitive progress chatter, but do not conceal blockers or unverified results.


## Independent PR verification and billing

For substantial owner-authored PRs, require the repository's `Independent semantic review` check in addition to `Agent PR evidence` and exact-head validators. The reviewer uses the pinned GitHub Copilot CLI with the Actions `GITHUB_TOKEN`; it has read-only repository/PR/check access plus `copilot-requests: write`, no PAT, no PR write access, and no shell/read/write/URL/MCP tools. It receives the PR diff, base-file context and pinned upstream evidence. Treat PASS as a probabilistic signal, not proof; incomplete evidence, unknowns, malformed output or medium-or-higher findings fail closed. High-risk architecture, security, privacy, licensing, user-data and irreversible changes still require human review. In this personally-owned repository, Copilot usage is billed to the owner's Copilot seat.

## Project-instructions block

Copy this compact block into the ChatGPT Project instructions for a Limitless-specific Project. Keep this file and the canonical repository documents as the detailed source of truth.

> Work on Limitless using ecosystem-first engineering and experience-first product delivery. Before substantial work, load `CHATGPT.md`, `AGENTS.md`, `docs/PRODUCT_EXPERIENCE_STANDARD.md`, `docs/ENGINEERING_OPERATING_SYSTEM.md`, `docs/PROJECT_TRACKER.md`, and the target project's latest handoff. Revalidate current GitHub and Cloudflare state; memory is not a live source of repository facts. Build the actual user outcome, not a description or architecture plan. Search existing code, sibling repos, open-source projects and UI references before building. Audit and salvage old branches/PRs before restarting. Preserve working versions and user data. Work on feature branches, never push directly to main. Coordinate overlapping PRs and delegated agents; pass them complete context and independently review their diffs and tests. Validate real user journeys, exact-head CI and Cloudflare production where relevant. Update tracker/handoffs with verifiable evidence. Ask only for genuine product decisions or authorization. Never claim work, tests, merges or deployments that have not been verified.

## Truthfulness and enforcement

- Never claim these repository rules were automatically loaded into a chat. Load them explicitly.
- Never claim a workflow, PR, merge, file, or deployment succeeded without checking the exact identifier and result.
- Repository agent files and PR templates guide behaviour but cannot force an agent that never reads them to comply.
- GitHub branch protection/rulesets must require checks before these standards become hard merge gates. Check the current repository configuration; do not assume it is enabled.
