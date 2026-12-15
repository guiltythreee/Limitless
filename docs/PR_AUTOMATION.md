# Verified pull-request automation

The `Verified PR auto-merge` workflow checks open pull requests every ten minutes and after each completed check suite. It merges eligible work without requiring a separate merge request in chat.

## Automatic merge policy

A PR is merged with **squash** only when all of the following are true:

- It targets `main`, is not a draft, and was opened by the repository owner.
- Its head branch belongs to this repository (fork PRs are never auto-merged).
- Its base SHA is the current `main` SHA; a conflict-free stale branch is updated through GitHub's non-force branch-update operation, then held until checks rerun on the new head.
- GitHub reports the PR as mergeable with no conflicts.
- The latest review from every reviewer does not request changes.
- Every check run in the latest check suite for each workflow on the exact head SHA is completed successfully (a deliberately skipped job is allowed). This keeps duplicate job names in separate workflows distinct and ignores superseded reruns.
- The `Agent PR evidence` check specifically passed.
- Every legacy commit status is successful.
- No manual hold label is present (`hold`, `manual-review`, `needs-human-review`, `needs-visual-review`, or `do-not-merge`).
- The merge API accepts the exact checked head SHA, preventing a check/merge race.

A failed, pending, conflicted, draft, forked, change-requested, or manually held PR remains open. A stale but conflict-free PR is safely updated against main and rechecked before it can merge. The workflow does not bypass checks, dismiss reviews, rewrite branches, or delete source branches. It does not treat an unrelated failed check as ignorable: all latest checks on the PR head must pass.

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

This automation is a repository-owner convenience, not a substitute for code review. It enforces the repository's existing PR evidence gate and every exact-head check, and stops on explicit change requests. The existing `Agent PR evidence` check validates the PR description's evidence structure; it does not prove implementation quality. Keep the review and testing standards in `AGENTS.md` and `docs/ENGINEERING_OPERATING_SYSTEM.md`. To hold a PR for direct visual acceptance or other owner review, apply one of the manual hold labels listed above; remove the label only after acceptance.

GitHub branch-protection settings could not be changed by the connected integration (the protection endpoint returned 403). This workflow therefore performs its own strict pre-merge checks and does not claim that branch protection has been updated. Keep issue #413 open until an administrator configures and verifies required status checks in repository settings.
