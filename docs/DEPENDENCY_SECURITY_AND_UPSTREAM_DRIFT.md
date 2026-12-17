# Dependency security and upstream drift

**Scope:** Maintain the already-adopted Limitless toolchain. This workflow reports vulnerabilities and upstream release drift; it never changes dependency pins or merges dependency PRs.

## Canonical update mechanism

No Dependabot or Renovate configuration existed at the audit baseline. Dependabot is now the only version-update bot.

| Ecosystem | Coverage | Cadence | Grouping |
|---|---|---|---|
| GitHub Actions | All repository workflows and reusable workflow references | Weekly, Monday 08:15 UTC | Patch/minor grouped; majors separate |
| npm | linear-algebra-source, logical-reasoning-source, metallurgy-source, probability-source, statistics-source, tooling/web-quality, tools/lectern/tests, tools/typing-next-source, tools/typing/tests | Monthly, 08:15 UTC | Patch/minor grouped per project; majors separate |
| pip | tooling/document_ingestion, tooling/labs/jupyterlite, tooling/labs/manim, tooling/math_verification | Monthly, 08:15 UTC | Patch/minor grouped per project; majors separate |

Dependabot opens review PRs only. The trusted-main automation does not auto-merge dependency, parser, container, workflow or security-boundary changes. Owning functional tests and Limitless contract tests must pass before manual merge. Major updates remain isolated for review; Lean and Mathlib are treated as a compatible toolchain pair.

## Vulnerability scanning

The repository uses the pinned OSV-Scanner v2.8.0 reusable workflow from commit a2b667c3c1f146327c5e3ec33cc24173895ae77e.

| Scan | Cadence / trigger | Behaviour |
|---|---|---|
| Source full scan | Weekly, Monday 07:31 UTC; main pushes; manual dispatch | Recursive scan of tracked lockfiles and pinned requirements; SARIF uploaded to GitHub Code Scanning; findings do not auto-upgrade or fail the entire mainline run |
| PR differential scan | Same-repository PRs changing dependency manifests, lockfiles, workflow or manual tool pins | Fails on newly introduced vulnerabilities; does not upload SARIF from PR context |
| OpenHands image scan | Monthly, first day 07:47 UTC; manual dispatch | Scans ghcr.io/openhands/agent-canvas:1.54.0; findings are reported, not automatically fixed |

The source scan uses --include-git-root so the repository root is not silently skipped. It recursively discovers npm package-lock.json files and Python requirements.txt files, with explicit parser declarations for tooling/document_ingestion/requirements-docling.txt and requirements-markitdown.txt. The container scan uses OSV-Scanner's scan image mode; the scanner pulls the pinned image through Docker and inspects packages without running the image's application code.

**Coverage limitation:** statistics-source and tools/typing-next-source currently have package.json files but no checked-in package-lock.json. Dependabot can update their direct manifests, but OSV cannot provide complete resolved transitive coverage for those projects until lockfiles are committed. This remains an explicit project To-Do, not a green health claim.

## Manual upstream release drift

The registry's update_monitor field defines ownership:

- dependabot: package-manager dependency; version PRs are owned by Dependabot and excluded from the release-drift issue to avoid duplicate alerts.
- github_release_watch: manually pinned CLI, CDN, local-tool or container release; the weekly watcher compares the pin with the latest stable GitHub release.
- pilot_release_watch: unmerged Lean pilot; drift is informational and cannot clear the expert-review gate.

The watcher checks actionlint, zizmor, EPUBCheck, DAISY Ace, Pyodide, JSXGraph, OpenRefine, OpenHands Agent Canvas, Lean 4, Mathlib and lean-action. It writes upstream-drift.json and upstream-drift.md, tied to the exact commit and run. On mainline schedules/pushes/manual dispatch, newer or uncomparable releases create one issue titled **Review upstream release drift — manually pinned integrations**. Later runs add deduplicated comments to that issue. The issue is not auto-closed; a maintainer closes it after review.

The monitor is read-only. It never edits the registry's current version, source pins, checksums, CDN URLs, container tags or toolchain manifests.

Initial release comparison on 17 December 2026 found:
- OpenRefine pinned at 3.10.0; upstream stable release 3.10.1.
- Lean 4 pilot pinned at 4.37.0; upstream stable release 4.37.1.
- Mathlib remained at 4.37.0, so the Lean update must be evaluated as a compatible pair and is not automatically approved.

OpenHands uses the canonical upstream repository https://github.com/OpenHands/OpenHands. Its release tag is only a proxy for the Agent Canvas container image; verify that the matching GHCR tag exists and rerun the isolated container smoke before changing the image pin.

## Action runtime note

The 17 December Cloudflare production deployment emitted a Node 20 deprecation warning for cloudflare/wrangler-action. The latest upstream release, v4.1.3, still declares runs.using: node20; therefore a simple action-version bump does not remove the warning. Dependabot will surface the major v4 update separately, but it must not be merged until its Wrangler minimum-version requirement is checked against Limitless' pinned Wrangler and the production deployment smoke passes.

## Review and safety rules

1. No automatic dependency or tool version edits.
2. No auto-merge of Dependabot PRs or major updates.
3. Patch/minor groups are scoped to one project directory; they are not cross-course mega-PRs.
4. A parser, mathematical verifier, container, action, security boundary or deployment action requires its own compatibility and functional review.
5. Lean and Mathlib updates must be validated together; independent subject-expert review remains mandatory.
6. OSV findings are review work. The weekly source scan publishes SARIF; PR scans fail only when the proposed change introduces a new known vulnerability.
7. A missing lockfile, skipped scan, failed upstream API request or unreviewed release is never reported as healthy.

## References

- [OSV-Scanner v2 usage](https://google.github.io/osv-scanner/usage/)
- [OSV-Scanner source scanning and custom lockfiles](https://google.github.io/osv-scanner/usage/scan-source)
- [OSV-Scanner container image scanning](https://google.github.io/osv-scanner/usage/scan-image)
- [OSV-Scanner GitHub reusable workflow](https://google.github.io/osv-scanner/github-action/)
- [Cloudflare Wrangler Action v4.1.3 action metadata](https://github.com/cloudflare/wrangler-action/blob/v4.1.3/action.yml)
