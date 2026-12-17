# Dependency security and upstream drift

**Scope:** Maintain the existing Limitless toolchain. These controls report vulnerabilities and release drift and create review work; they do not modify source pins or merge dependency updates.

## Canonical update mechanism

No Dependabot or Renovate configuration existed on the audited mainline. This change introduces Dependabot as the sole version-update bot.

| Ecosystem | Coverage | Cadence | Grouping |
|---|---|---|---|
| GitHub Actions | All repository workflows and reusable workflow references | Weekly, Monday 08:15 UTC | Patch/minor grouped; majors separate |
| npm | linear-algebra-source, logical-reasoning-source, metallurgy-source, probability-source, statistics-source, tooling/web-quality, tools/lectern/tests, tools/typing-next-source, tools/typing/tests | Monthly, 08:15 UTC | Patch/minor grouped per project; majors separate |
| pip | tooling/document_ingestion, tooling/labs/jupyterlite, tooling/labs/manim, tooling/math_verification | Monthly, 08:15 UTC | Patch/minor grouped per project; majors separate |

Dependabot opens review PRs only. The trusted-main automation does not auto-merge dependency, parser, container, workflow or security-boundary changes. The document-ingestion directory also contains nonstandard requirements-docling.txt and requirements-markitdown.txt files. OSV scans both through explicit parser hints; Dependabot discovery for these filenames has not been verified, so they remain a manual-update coverage item until discovery is confirmed or the filenames are normalized. Owning functional tests and Limitless contract tests must pass before manual merge. Major updates remain isolated for review; Lean and Mathlib are treated as a compatible toolchain pair.

All nine npm project directories have checked-in package-lock.json files after the JS toolchain refresh. The regression suite verifies that each configured npm directory has both package.json and package-lock.json, and that all pip directories are present in Dependabot configuration.

## Vulnerability scanning

The existing open-source tooling workflow uses the OSV-Scanner v2.8.0 reusable workflow pinned to commit a2b667c3c1f146327c5e3ec33cc24173895ae77e.

| Scan | Trigger | Behaviour |
|---|---|---|
| Full source scan | Main pushes, weekly/monthly scheduled runs, manual dispatch | Recursive scan of tracked lockfiles and requirements; SARIF uploaded to GitHub Code Scanning; known findings are non-blocking review signals |
| Differential PR scan | Same-repository pull requests | Compares target-branch and proposed-code results; fails on newly introduced vulnerabilities; SARIF upload disabled in PR context |
| OpenHands image scan | Monthly, first day 06:47 UTC; manual dispatch | Scans ghcr.io/openhands/agent-canvas:1.54.0; findings are reported, not automatically fixed |

The source scan uses --include-git-root so the repository root is not silently skipped. It recursively discovers npm package-lock files and Python requirements, with explicit parser declarations for tooling/document_ingestion/requirements-docling.txt and requirements-markitdown.txt.

The Python scan uses --no-resolve because the current pinned torchvision 0.4.1.post2 caused the upstream resolver to fail. Consequently, Python requirements are checked as declared direct package pins; npm lockfiles provide their resolved transitive dependency trees. Python transitive coverage remains a known limitation until Python lockfiles are adopted.

The baseline scan after the JS toolchain refresh reported two remaining advisory IDs across two lockfiles:
- glob 7.2.3 (GHSA-c6wh-w8c3-cv3g), through chrome-launcher 0.13.4 / rimraf 3.0.2.
- ws 8.22.0 (GHSA-37g9-w4hg-h9qr), through jsdom 26.1.0.

These are tracked remediation candidates. Do not force dependency upgrades without checking the owning browser/build contracts.

## Manual upstream release drift

The registry's update_monitor field defines update ownership:

- dependabot: npm/pip/GitHub Actions dependency; Dependabot creates review PRs and the release watcher avoids duplicate alerts.
- github_release_watch: manually pinned CLI, CDN, local-tool or container release; the weekly watcher compares the current pin with the latest stable GitHub release.
- pilot_release_watch: unmerged Lean pilot; release drift is informational and cannot clear the expert-review gate.

The watcher checks actionlint, zizmor, EPUBCheck, DAISY Ace, Pyodide, JSXGraph, OpenRefine, OpenHands Agent Canvas, Lean 4, Mathlib and lean-action. It writes upstream-drift.json and upstream-drift.md, tied to the exact commit and run. On mainline pushes, weekly schedules and manual dispatch, newer or uncomparable releases create one issue titled **Review upstream release drift — manually pinned integrations**. Later runs add deduplicated comments. The issue is not auto-closed; a maintainer closes it after review.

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
6. OSV findings are review work. Full scans publish SARIF; PR scans fail only when the proposed change introduces a new known vulnerability.
7. A missing lockfile, skipped scan, failed upstream API request or unrun check is never reported as healthy. A Healthy row means the mapped scan/report completed successfully; it does not mean the SARIF or release-drift report contains zero findings. Findings remain explicit review work.

## References

- [OSV-Scanner v2 usage](https://google.github.io/osv-scanner/usage/)
- [OSV-Scanner source scanning and custom lockfiles](https://google.github.io/osv-scanner/usage/scan-source)
- [OSV-Scanner container image scanning](https://google.github.io/osv-scanner/usage/scan-image)
- [OSV-Scanner GitHub reusable workflow](https://google.github.io/osv-scanner/github-action/)
- [Dependabot configuration options](https://docs.github.com/code-security/dependabot/dependabot-version-updates/configuration-options-for-the-dependabot.yml-file)
- [Cloudflare Wrangler Action v4.1.3 action metadata](https://github.com/cloudflare/wrangler-action/blob/v4.1.3/action.yml)


## Remediation and verification closeout — 17 December 2026

The initial full OSV scan identified two vulnerable resolved packages:
- `ws@8.22.0`, GHSA-37g9-w4hg-h9qr, in `tools/typing/tests/package-lock.json`.
- `glob@7.2.3`, GHSA-c6wh-w8c3-cv3g, in `tooling/web-quality/package-lock.json`.

Both were removed from the resolved dependency trees:
- [PR #675](https://github.com/guiltythreee/Limitless/pull/675) updated the Typing test harness to jsdom 31.3.0. The new lockfile contains no `ws` package entry. Bookkeys regression and TypeScript migration tests passed.
- [PR #679](https://github.com/guiltythreee/Limitless/pull/679) updated Lighthouse CI to 0.17.0 and synchronized the integration registry. The new lockfile contains no `glob` package entry. Browser interaction, axe-core and Lighthouse checks passed.

The fresh full mainline OSV scan on commit `eda4b622c2f9867aa817582dda3f4414f0688b17`, run [#50110947991](https://github.com/guiltythreee/Limitless/actions/runs/50110947991), completed successfully and uploaded SARIF with **zero results**. This is the post-remediation verification; the earlier two findings are no longer present in the scanned dependency tree.

Other reviewed updates merged:
- #673 fake-indexeddb patch, #674/#677 postcss patches.
- #682 Math-Verify 0.9.0, with its registry source pin synchronized.
- #687 Metallurgy and #688 Probability patch/minor dependency groups.
- #710 Dependabot-only evidence and project-board failure handling.
- #717 `actions/add-to-project@v2.0.1`, pinned to the immutable upstream SHA.

Major framework/runtime candidates remain separate and unmerged: TypeScript 7, Node type-definition 26, jsdom 31.3 in other course workspaces, pdfjs-dist 6.5, and Wrangler Action v4. TypeScript 7 builds failed in Logical Reasoning and Linear Algebra; do not merge those candidates without a dedicated compatibility fix. Wrangler Action v4.1.3 still declares Node 20, so a major bump alone does not resolve the runtime deprecation.

The first scheduled health report is still pending. Push-triggered health artifacts do not satisfy the weekly Monday 06:17 UTC first-run gate. Keep registry health at `scheduled_pending_first_run` until scheduled evidence is produced.
