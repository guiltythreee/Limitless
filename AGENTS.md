# Agent instructions for Limitless

Before changing code, read this file, [the engineering operating system](docs/ENGINEERING_OPERATING_SYSTEM.md), [the project tracker](docs/PROJECT_TRACKER.md), and the handoff for the target module if one exists.

## Core rule

Treat the **Limitless ecosystem and its deployed user experience** as the unit of progress, not an isolated task or pull request. Do not start implementing until you know what already exists, what is in progress, and whether existing work can be reused.

## Required preflight

1. Read the relevant project handoff and tracker entry. Treat old chat summaries and old handoff claims as leads, not current truth.
2. Inspect current `main`, its latest commit, the target files and their callers, relevant open PRs, related branches, recent merges, and CI runs. Check whether the production Cloudflare deployment contains the current main state when deployment matters.
3. Search this repository and the user's related repositories for existing implementations, shared modules, utilities, tests, assets, and previous attempts.
4. Search for maintained open-source projects and libraries before building substantial functionality. Review license, maintenance, security, framework compatibility, dependencies, test quality, and extraction/integration cost. Reuse or adapt suitable work; do not copy blindly.
5. For UI work, inspect the current production interface and established design system. When useful, propose concrete external websites as visual references for the user to inspect rather than inventing a design direction in isolation.

## Salvage before restart

A restart is prohibited until the existing work has been audited. Inspect relevant branches and PRs, commit history, merge bases against current `main`, changed files, implementation quality, assets, documentation, and tests. Classify each part as reusable, adaptable, superseded, or unsafe. Preserve original branches and working commits. Prefer a small reconciliation branch based on current `main` over wholesale merging or copying a stale branch. Never delete or force-update existing work as a shortcut.

## Integration and change control

- Check for overlapping PRs, duplicate implementations, shared infrastructure opportunities, dependency order, and conflicting edits before creating another PR.
- Prefer one coherent integration over multiple competing implementations. Do not create a parallel subsystem when an existing canonical module can be extended.
- Work from a branch based on current `main`. Do not push directly to `main`.
- Preserve a known-good compiling/tested checkpoint before extending it. Do not discard user data, local progress, IndexedDB books/annotations, Supabase records, or account state.
- Do not edit generated exports or generated registries by hand; modify their source and run the generator.
- Keep unrelated features and modules out of a PR unless a shared change genuinely requires them.
- Avoid browser automation for repository work. Use GitHub code inspection, diffs, workflow logs, and executable tests.

## Validation and release

- Select tests based on the actual change and its dependency surface. Run focused tests first, then affected module builds and shared-contract/regression tests.
- Diagnose the root cause of CI failures. Distinguish relevant failures from unrelated or stale queued workflows, but never describe a required failing check as passing.
- A green PR is not proof that the production site is correct. Verify the Cloudflare deployment workflow and the actual production route/behaviour where feasible.
- Cloudflare is the production deployment target for Limitless. Do not treat Vercel as the source of truth.
- Report exactly what was tested, what passed/failed, what was deployed, and what remains unverified.

## End-of-session requirement

After every meaningful milestone, update the central [project tracker](docs/PROJECT_TRACKER.md) and the target project's handoff. Record the current main base, branch/PR, last known-good commit, completed work, tests, deployment result, blockers, dependencies, and the next concrete action. A new session must be able to resume from repository documentation without relying on chat history.
