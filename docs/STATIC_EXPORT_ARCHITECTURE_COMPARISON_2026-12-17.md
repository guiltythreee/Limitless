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

Current prototype run: [#50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597).

- Probability, Logical Reasoning, Statistics, Linear Algebra and Metallurgy build/test jobs passed.
- Statistics clean repeat-build comparison passed byte-for-byte.
- Compressed module artifacts total approximately 29.1 MB: Probability 26.0 MB, Metallurgy 2.12 MB, Logical Reasoning 0.36 MB, Linear Algebra 0.35 MB, Statistics 0.21 MB. These are GitHub artifact ZIP sizes, not Cloudflare upload size.
- The module matrix completed in approximately 29–45 seconds per job, with the five jobs running in parallel.
- Earlier staging attempts exposed two pipeline assumptions: Studies catalogue generation imports source workspaces, and the content engine reads configured source content roots. The current prototype generates the catalogue before staging, overlays fresh module outputs into the workspace root for content-engine generation/registration validation, then copies the generated content registry, search index and relationships into the isolated stage tree.
- The final stage assembly, source/cache exclusion check and Wrangler dry-run have not yet passed; the stage job is queued.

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


### Latest checkpoint — 19 December 2026: asset-version compatibility

**Prototype completion:** PR #736 is merged. The exact build-and-stage run [#50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597) passed all five module builds, Statistics repeat-build comparison, isolated stage assembly, route/content/search validation, exclusion checks and Wrangler dry-run. It did not deploy to Cloudflare.

**Reproduced version-skew defect:** comparing the Probability export immediately before and after generated-export PR #870 (parent `bbcd5996cd9781f22695779d11f8ac20925ebf36`, export merge `b827b905433a3da80656e1f596ce12600ffd106b`) shows five prior `probability/_next/static` files absent from the new export. The old Book 01 HTML references `_next/static/chunks/2lwywzvzh897x.js`; the old Book 02 HTML references `_next/static/chunks/1wi426lu3h1wi.js`. Both files are absent from the new asset tree. The old build-ID manifest files are also absent. The publisher's `rsync --delete` explains the removal. This is a concrete stale-page failure path, not a hypothetical cache concern.

**Platform behaviour:** Cloudflare documents that each Worker version has its own asset manifest; a request handled by a version that does not include a path treats it as missing even if another version previously cached it. This applies to `env.ASSETS.fetch()`, older open pages, deployment propagation and rollback. See [Cloudflare — Version skew and static assets](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/).

**Current implementation branch:** `fix/static-export-asset-retention-20261219`. It adds a shared, dependency-free merge helper used by the Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy publishers and the isolated staging prototype. The incoming build replaces HTML, route data and `.source-commit`; only the prior `_next/static` tree is unioned into the new export. Conflicting bytes at the same hashed path fail closed. Unit tests cover old-asset retention, new-content replacement, first publication and collision rollback. All five module build workflows run the same contract test and include the helper in their source-freshness inputs. Publisher-only helper changes are excluded from production deployment triggers.

**Scope limitation:** this protects an older page requesting its old chunks from a newer version, because the newer asset manifest now retains them. It does **not** fully solve the reverse propagation case (new HTML reaches a location still serving an older version) or rollback after new HTML has been served. Cloudflare's documented bridge strategy is to deploy the existing HTML with both releases' assets, then deploy the new HTML while keeping both asset sets. That two-phase production rollout is not part of this change and remains a required isolated test before changing deployment architecture.

**Production status:** PR #870 refreshed the Probability export marker to source commit `bbcd5996cd9781f22695779d11f8ac20925ebf36`. Its normal Cloudflare deployment run [#50462461533](https://github.com/guiltythreee/Limitless/actions/runs/50462461533) completed successfully. Worker version `006b7329-02e6-443d-8934-8dcbe85fc6a9` was deployed, and the post-deploy study-route, Bookkeys, Maths Trainer and search smoke tests all passed. No deployment was initiated by the asset-retention branch.


**Immediate remediation:** [PR #871](https://github.com/guiltythreee/Limitless/pull/871) restored the five exact prior Probability assets (the two old book chunks and three build-ID manifests) from the immediately preceding export. It merged as `cd6e7f9993830bcb6f3c9d77122dee0f22672d9c`; its production deployment and post-deploy smoke tests are tracked separately. The durable publisher helper in this branch prevents the next export from deleting them again.

**Current-main reconciliation:** The asset-retention change was rebuilt on top of the post-#871 main commit `cd6e7f9993830bcb6f3c9d77122dee0f22672d9c`. The previous feature head is preserved at `backup/static-export-retention-pre-871-sync-20261219`. The refreshed head is `d84201a17adafaed452020c8ef88c47a776d5b2d`; all 12 intended paths were transplanted onto the latest main tree without reverting the five restored Probability assets.

**Asset-count constraint:** The current tracked module exports contain 197 files under their five `_next/static` trees (Probability 32, Logical Reasoning 21, Statistics 14, Linear Algebra 21, Metallurgy 109). Cloudflare documents a per-Worker-version static asset limit of 20,000 files on Workers Free and 100,000 on Workers Paid ([platform limits](https://developers.cloudflare.com/workers/platform/limits/)). This helper deliberately retains all prior hashed assets and does not prune them; that preserves old-page compatibility but creates unbounded growth over successive exports. The current count is well below the documented limits, but a bounded retirement/monitoring policy remains a separate operational requirement before the asset tree approaches those limits.