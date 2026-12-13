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
