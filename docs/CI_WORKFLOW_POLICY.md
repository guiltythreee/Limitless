# CI workflow policy

## Pull-request validation

- Each workflow has an independent concurrency group keyed by workflow name and pull-request number.
- A newer commit on the same pull request supersedes its older run. Runs for different pull requests do not cancel one another.
- Cancellation is enabled for newer commits on the same pull request and for pushes to non-main branches. Main-branch builds and generated-site publishing jobs are allowed to finish.
- Validation jobs have explicit time limits so a pathological scan or stalled process cannot occupy a runner indefinitely.

## Main-branch builds and deployment

- Build workflows that publish generated static assets must not cancel an active main-branch build.
- Cloudflare production deployment keeps its separate, serialized concurrency group with cancellation disabled.
- A deployment triggered after a successful generated-site workflow must deploy the latest main-branch state, not an intermediate PR preview.

## Content processing

- Relationship generation uses an inverted topic index and evaluates only document pairs sharing an eligible topic.
- Search-index generation builds the registry and search index without regenerating the separate relationship graph.
- Relationship behavior is covered by a focused unit test for topic eligibility, scoring metadata, symmetric edges, and page exclusion.

## Operational rule

A queued job is not a code failure. A running job that remains on one step is a runtime/performance issue. A completed job with a failing assertion is a code or test-contract failure. Diagnose these categories separately before rerunning or merging.

## Verified PR auto-merge

Routine pull requests may be merged automatically by the single trusted-main controller in `.github/workflows/verified-pr-auto-merge.yml`. This is a narrow opt-in path, not a general replacement for review:

- The controller evaluates pull requests after completed check suites and on its ten-minute schedule. It considers only non-draft, same-repository pull requests opened by the repository owner and targeting `main`.
- The pull-request description must contain the exact opt-in marker documented in [PR automation](PR_AUTOMATION.md): `<!-- limitless-automerge: true -->`.
- The changed paths must be documentation-only (excluding protected operating documents), or every source path must have an explicit validator mapping in `.github/scripts/pr-automerge-policy.cjs`.
- The latest check rollup must be entirely successful or deliberately skipped, and **Agent PR evidence must pass**. Every mapped validator must pass on the exact pull-request head; legacy commit statuses must also be successful.
- The pull request must have no merge conflict, no latest change-requested review, and a base that is current with `main`. The controller refreshes an eligible stale branch non-destructively, then waits for its checks to rerun.
- Immediately before merging, the controller rechecks the pull-request head, base, mergeability and path-policy decision. GitHub receives the exact validated head SHA in a squash-merge request.

Publisher-generated export PRs are eligible under the rules in PR_AUTOMATION.md. UI/visual changes, shared contracts, infrastructure, security/authentication, dependencies, database changes, persistence, learner state, protected policy documents, and unmapped paths remain manual-review work. Drafts, forks, unopted pull requests and PRs carrying a manual-hold label are not auto-merged. A green controller run with no eligible PRs is not evidence that a merge occurred; verify the merge event and resulting commit separately. The [detailed automation policy](PR_AUTOMATION.md) is the source of truth for token setup, opt-in and exclusions.
