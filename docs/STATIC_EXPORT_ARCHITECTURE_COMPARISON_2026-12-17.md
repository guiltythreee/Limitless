# Limitless static-export architecture comparison — 17 December 2026

## Executive decision

**Keep the current production deployment architecture for now.** Adopt the improvements already validated—shared export publisher and deterministic Statistics build IDs—but do not remove committed module exports or the production freshness guard yet.

The CI build-and-stage alternative was tested in [PR #736](https://github.com/guiltythreee/Limitless/pull/736). All five module builds, the Statistics repeat-build gate, complete isolated staging validation and Wrangler dry-run passed in [run #50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597). This proves build/stage feasibility, not live Cloudflare version-skew or rollback safety.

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

Current prototype run: [#50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597).

- Probability, Logical Reasoning, Statistics, Linear Algebra and Metallurgy build/test jobs passed.
- Statistics clean repeat-build comparison passed byte-for-byte.
- Compressed module artifacts total approximately 29.1 MB: Probability 26.0 MB, Metallurgy 2.12 MB, Logical Reasoning 0.36 MB, Linear Algebra 0.35 MB, Statistics 0.21 MB. These are GitHub artifact ZIP sizes, not Cloudflare upload size.
- The module matrix completed in approximately 29–45 seconds per job, with the five jobs running in parallel.
- Earlier staging attempts exposed two pipeline assumptions: Studies catalogue generation imports source workspaces, and the content engine reads configured source content roots. The current prototype generates the catalogue before staging, overlays fresh module outputs into the workspace root for content-engine generation/registration validation, then copies the generated content registry, search index and relationships into the isolated stage tree.
- The final stage assembly, source/cache exclusion check and Wrangler dry-run all passed. The assembled staging artifact was uploaded at 47,356,712 bytes. This remains a non-production prototype.

## Recommendation

1. **Keep** independent source workspaces and module-specific regression suites.
2. **Keep** the reusable publisher and exact-source freshness checks.
3. **Keep** deterministic Statistics build IDs and the repeat-build regression gate.
4. **Do not remove committed exports or freshness markers yet.** The production pipeline is stable and has just passed a full deployment.
5. Treat PR #736's successful stage assembly and Wrangler dry-run as a feasibility proof—not as authorization to switch production. Before any migration, validate cache/version skew and rollback on an isolated Cloudflare staging Worker.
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


## Latest verification checkpoint — 17 December 2026

- Current main at evidence capture: `bca5ee264f5f478c4f6d8b07fe150fa957a6b760`; the five production export markers all match their declared source-input pathspecs.
- Statistics generated-export PR #754 merged as `c4e4f68b0abb2333449e981582a9205151622fba`. Cloudflare deployment [#50122391969](https://github.com/guiltythreee/Limitless/actions/runs/50122391969) passed all deployment and production verification steps. Worker version: `c4a1a2ff-4f96-442e-b16e-08c15319e485`.
- Build-and-stage run [#50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597) passed all five module build/test jobs, the Statistics byte-identical rebuild, isolated asset-tree assembly, content/search validation, route/exclusion validation and Wrangler dry-run. Artifact: 47,356,712 bytes.
- PR #736 remains open because `.github/` changes are classified as high-risk infrastructure by the repository auto-merge policy. Its successful dry-run is not a human approval to replace the current committed-export release path.
- **Decision remains Borrow / keep current production architecture.** The shared publisher, deterministic build contract and freshness gate are now validated. Build-at-deploy still needs real staging-Worker cache/version-skew and rollback evidence before any migration proposal.


## Latest production/export verification — 17 December 2026

- Main baseline: `9850e35e308b34f90841432c988119f81d48a059`.
- Statistics export marker: `4605de4d359b6a78956ac14ae0efb1033ae254fa`; its deterministic build ID and repeat-build equality were verified before PR #754 merged.
- Probability export marker: `4ba6abee164eebf4b8d53f8b46281a09c828c409`; source run #50125676768 passed the Probability build, Node 26 compatibility and publisher jobs before PR #769 merged.
- Cloudflare deployment run #50127284611 passed on Worker version `8ddf6067-b3a1-48a5-acbb-07fdcc8dcd3b`; the Probability route and all other published module routes were verified.
- The isolated static-export staging prototype from PR #736 passed its five-module build, artifact inspection and Wrangler dry-run (#50122868597). It remains a prototype; no production migration to staged exports has been authorized.
- PR #766's generated-export auto-merge proposal remains unmerged until it is rebased on the current controller and verifies that the PR asset tree matches the exact source-run artifact digest. Non-Statistics generated exports remain fail-closed until their own provenance validators are mapped.
