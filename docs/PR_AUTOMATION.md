# Verified pull-request automation

The `Verified PR auto-merge` workflow checks open pull requests every ten minutes and after each completed check suite. It merges eligible work without requiring a separate merge request in chat.

## Automatic merge policy

A PR is merged with **squash** only when all of the following are true:

- It targets `main`, is not a draft, was opened by the repository owner, and its head belongs to this repository.
- Its PR body contains the explicit opt-in marker `<!-- limitless-automerge: true -->`.
- Its changed files pass the conservative path policy in `.github/scripts/pr-automerge-policy.cjs`.
- The change is documentation-only (excluding protected operating documents) or every non-documentation source path has an explicit mapped validator.
- UI/visual files, generated HTML exports, `.github/**`, `shared/**`, infrastructure, package/lock files, security/authentication, database/migrations, learner-state/storage/progress, protected policy documents and unmapped source paths require manual review.
- For routine source changes, every mapped module validator is present and successful on the exact PR head. All other latest check runs must also be successful (a deliberately skipped job is allowed).
- The `Agent PR evidence` check specifically passed, all legacy commit statuses are successful, and no latest reviewer decision requests changes.
- Its base SHA is current `main`; a safe stale branch update uses GitHub's non-force update and waits for checks to rerun.
- GitHub reports the PR as mergeable with no conflicts, and the merge API accepts the exact checked head SHA.

A failed, pending, conflicted, draft, forked, change-requested, unopted-in, UI/visual, high-risk, or unmapped PR remains open for manual review. A stale but conflict-free and policy-eligible PR is safely updated against main and rechecked before it can merge. The workflow does not bypass checks, dismiss reviews, rewrite branches, or delete source branches. It does not treat an unrelated failed check as ignorable: all latest checks on the PR head must pass.

To opt in a routine PR, add this exact hidden marker to its body:

`<!-- limitless-automerge: true -->`

To keep any PR manual, do not add the marker or leave the PR as a draft. Manual hold labels are also recognized when present. Generated-export PRs stay manual until their source-run provenance and freshness checks are explicitly integrated into this single controller; do not assume the old publisher markers alone prove freshness.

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

## Important boundary

This automation is a repository-owner convenience, not a substitute for code review. The file-path classifier is deliberately fail-closed: application code and visual assets do not become merge-eligible merely because a build passes, and unknown paths remain manual. The `Agent PR evidence` check validates PR-description evidence structure; it does not prove implementation quality. Keep the review and testing standards in `AGENTS.md` and `docs/ENGINEERING_OPERATING_SYSTEM.md`. For direct visual acceptance or other owner review, leave the PR as draft or omit the opt-in marker. Recognized manual labels are an additional hold mechanism, not the primary safety boundary.

GitHub branch-protection settings could not be changed by the connected integration (the protection endpoint returned 403). This workflow therefore performs its own strict pre-merge checks and does not claim that branch protection has been updated. Keep issue #413 open until an administrator configures and verifies required status checks in repository settings.
