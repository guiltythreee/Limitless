# Limitless static-export architecture comparison — 17 December 2026

## Executive decision

**Keep the current production deployment architecture for now.** Adopt the improvements already validated—shared export publisher and deterministic Statistics build IDs—but do not remove committed module exports or the production freshness guard yet.

The CI build-and-stage alternative is being tested in [PR #736](https://github.com/guiltythreee/Limitless/pull/736). Its five-module build matrix and Statistics repeat-build gate pass. The final staging assembly and Wrangler dry-run are still queued in [run #50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597), so end-to-end feasibility is not yet proven.

A production deployment after the Statistics refresh passed completely: [run #50122391969](https://github.com/guiltythreee/Limitless/actions/runs/50122391969), Worker version `c4a1a2ff-4f96-442e-b16e-08c15319e485`.

## Options compared

### A. Existing pipeline: independent module builds with committed exports

Each study has its own source workspace and build/test workflow. Generated static output is committed under the deployed module directory, with a `.source-commit` marker. The Cloudflare deploy workflow refuses to deploy if a guarded source input is newer than its export marker.

**Advantages**
- Source ownership and module-specific regression suites remain clear.
- Generated output changes are visible in reviewable PRs.
- The production deployment consumes a single committed tree and retains its existing rollback/version behavior.
- Freshness checks fail closed instead of silently publishing stale module output.

**Costs**
- Every generated export needs a PR and merge.
- Build/publisher logic was duplicated between module workflows.
- A build-only change could produce noisy export diffs when Next.js generated a new random build ID.
- The freshness guard needs accurate per-module input pathspecs.

### B. Shared publisher with committed exports

[PR #729](https://github.com/guiltythreee/Limitless/pull/729) extracted the Statistics publication mechanics into a reusable workflow; [PR #737](https://github.com/guiltythreee/Limitless/pull/737) corrected its immutable workflow reference.

**Result:** Adopted. Module-specific builds and tests remain independent, while artifact provenance, freshness-race checks, generated branch handling and PR creation are centralized. This reduces workflow duplication but deliberately retains generated-export PRs and markers.

### C. CI build-and-stage, with no committed module exports

The [PR #736 prototype](https://github.com/guiltythreee/Limitless/pull/736) builds all five module outputs from one exact source commit, builds Bookkeys, regenerates the Studies catalogue, assembles a temporary copy of the root static site, regenerates content/search indexes against fresh module outputs, validates the resulting tree and invokes Wrangler with `--dry-run`.

**Potential advantages**
- One source SHA and one CI artifact set for the complete deployment.
- No generated-export PRs or per-module freshness markers would be needed after a fully validated migration.
- Module builds can run in parallel; the current matrix completed all five builds and module-specific regression suites.
- The prototype has no production credentials and no deploy step.

**Costs and risks**
- The content engine needs source content adapters such as `probability-source/app/content`. A deployable asset tree cannot simply omit all source workspaces before content generation. The current prototype solves this by overlaying fresh module exports into the workspace root for content-index generation, then copying the generated registry/search outputs into the isolated stage tree.
- The staging tree and Wrangler asset manifest still need a successful end-to-end run.
- A dry-run does not prove cache behavior, old-page/new-asset version skew, or rollback after an actual Worker version change.
- Artifact transfer and staging add CI orchestration and failure-handling complexity.

## Verified evidence

### Publisher and deterministic builds

- PR #729: reusable publisher merged.
- PR #749: deterministic Statistics build ID and repeat-build guard merged.
- The build ID is derived from Git tree hashes for the Statistics workspace, shared workspace, build workflow, publisher workflow and publisher contract test. It does not depend on unrelated repository commits.
- The first repeat-build experiment reproduced the random build-ID churn. After PR #749, two clean Statistics builds produced identical file-hash manifests.
- The old nondeterministic Statistics export PR #748 and duplicate build-ID PR #751 were closed without merging.
- The deterministic Statistics refresh [PR #754](https://github.com/guiltythreee/Limitless/pull/754) merged automatically.

### Production deployment

Run [#50122391969](https://github.com/guiltythreee/Limitless/actions/runs/50122391969) passed:
- all five published-export freshness checks;
- static asset exclusion policy;
- Bookkeys production build and route checks;
- content registry and search-index validation;
- Studies/navigation interoperability;
- deployed study routes and excluded source/cache assets;
- Bookkeys iframe browser verification;
- Open Source lab assets;
- Maths Trainer experience and progress-backup round-trip;
- production search-index verification.

All five export markers were checked against their production pathspecs and are current after PR #754. The deployed Worker version was `c4a1a2ff-4f96-442e-b16e-08c15319e485`.

### Build-and-stage prototype

**Full staging proof:** [run #50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597) passed all five module build/test jobs, Statistics clean repeat-build comparison, final isolated stage assembly, root/module asset validation and Wrangler 4.175.0 `deploy --dry-run`. The workflow did not deploy.

- The stage verifier reported 1,024 regular files / 69,172,246 bytes, 10 required module routes, 24 root assets, 7 excluded source workspaces, and no Next.js cache or source-marker files.
- The uploaded staging artifact was 47,356,712 bytes. It includes the root site, shared runtime, generated content registry/search index/relationships, Bookkeys export and all five fresh module exports.
- The five compressed module artifacts total approximately 29.1 MB: Probability 26.0 MB, Metallurgy 2.12 MB, Logical Reasoning 0.36 MB, Linear Algebra 0.35 MB, Statistics 0.21 MB. These are GitHub artifact ZIP sizes, not Cloudflare upload size.
- Module build/test jobs took 29–45 seconds each and ran concurrently; the final assembly/verification/dry-run job took 47 seconds.
- The stage artifact was downloaded and independently checked with the same stage verifier; all 1,024 files, 10 routes, 24 root assets and exclusion assertions passed.

**Current-main revalidation:** PR [#736](https://github.com/guiltythreee/Limitless/pull/736) was rebased onto `bca5ee264f5f478c4f6d8b07fe150fa957a6b760` and now changes only the isolated prototype workflow and verifier. Current-main run [#50124209465](https://github.com/guiltythreee/Limitless/actions/runs/50124209465) passed all five module build/test jobs. Its Statistics repeat-build evidence manifests are byte-identical. The final stage assembly/Wrangler job remains queued; do not claim current-main end-to-end staging until that job completes.

**Recommendation unchanged:** retain independent source workspaces and the reusable publisher; do not remove committed exports or production freshness markers. The successful prototype is feasibility evidence only. Cache/version skew, interrupted assembly and rollback still require isolated Worker tests before a production migration.
## Recommendation

1. **Keep** independent source workspaces and module-specific regression suites.
2. **Keep** the reusable publisher and exact-source freshness checks.
3. **Keep** deterministic Statistics build IDs and the repeat-build regression gate.
4. **Do not remove committed exports or freshness markers yet.** The production pipeline is stable and has just passed a full deployment.
5. Complete PR #736's stage assembly and Wrangler dry-run. If they pass, use the result as a feasibility proof—not as authorization to switch production.
6. Before any production migration, test an isolated Cloudflare staging Worker for:
   - old HTML requesting assets after a new Worker version is activated;
   - cache headers and immutable chunk behavior;
   - interrupted/partial artifact assembly;
   - rollback to the previous Worker version and its asset set.
7. Only after those tests pass should a migration PR replace committed exports with CI-generated deployment artifacts.

## Safety and automation notes

- The prototype has read-only repository permissions, no production secrets, and no Cloudflare deploy action.
- PR #736 remains open for review because the repository auto-merge policy treats every `.github/` path as high-risk infrastructure. This is an explicit policy hold, not a failed test.
- PR #754 was automatically merged after its required checks passed, confirming low-risk generated-export PR auto-merge is functioning.
- No curriculum content, question IDs, learner progress, Supabase records or user-uploaded Bookkeys files were modified by this architecture work. Bookkeys uploads remain client-local; the CI build only packages application code.
