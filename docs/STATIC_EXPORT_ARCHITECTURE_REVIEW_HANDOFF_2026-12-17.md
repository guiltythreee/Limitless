# Static export architecture review — project handoff

**Status:** Source/export inventory and architecture comparison complete; PR #707 merged; export refreshes #716, #718, #719 and #720 merged; post-merge Cloudflare deployment #50113428828 succeeded after the Logical Reasoning export refresh merged. Publisher simplification is the recommended first migration; build-at-deploy remains a non-production prototype candidate.  
**Created:** 17 December 2026  
**Repository baseline:** `main` at `275a86e9abd1703a9ada4e52358bc222161a1436`

## Purpose

Determine whether Limitless should continue maintaining separately generated static exports for its learning modules, simplify the current export pipeline, or move to a different integration/deployment model.

Recent stale-export deployment blocks exposed the operational cost of source/export drift. They do not, by themselves, prove that static exports are the wrong architecture. The immediate release requirement is to keep the current freshness checks and publishing workflow correct; this project is a separate, deliberate architecture review—not permission to bypass those checks.

## Current understanding (to verify)

The repository appears to use independently maintained module workspaces and generated static assets consumed by the main Limitless deployment. Generated exports appear to be part of the production delivery contract, with freshness markers and CI/deployment validation. This is a working hypothesis, not a complete architecture audit.

Do not assume every export is unnecessary or that every module is consumed in the same way. Establish the actual build and runtime graph before proposing a replacement.

## Questions the review must answer

1. Which module source workspaces exist, and exactly which generated export directories/files are published?
2. Which production routes, iframes, navigation entries, search indexes, registries, workers, or static asset URLs consume each export?
3. Which workflow generates each export, from which source commit, with which runtime/toolchain, and where is freshness recorded?
4. Why is each export separate: framework/runtime isolation, static hosting, route compatibility, build cost, security boundary, content pipeline, or historical reasons?
5. What breaks when source and export markers differ? Are the checks precise, understandable, and appropriately scoped?
6. Can shared build orchestration remove duplication without coupling independently owned modules or making deployments less reliable?
7. Could modules be served directly from their source build outputs, or should exports remain immutable release artifacts?
8. What are the maintenance, CI-time, artifact-size, cache, rollback, developer-experience and operational costs of each option?

## Required investigation

- Map all module workspaces, export paths, consumers, route contracts and deployment upload rules.
- Trace every export from source commit through build, validation, publication and Cloudflare deployment.
- Inspect freshness markers, generated-file ownership, workflow triggers, PR publishers, failure logs and recovery procedures.
- Compare at least three options:
  - **A — Keep:** retain separate exports and harden the current generation/publication workflow.
  - **B — Simplify:** keep static artifacts but consolidate duplicated orchestration, metadata and validation where safe.
  - **C — Replace:** serve module outputs through a unified build/deployment model, only if route/runtime compatibility and independent ownership remain sound.
- Reuse existing workflows and tooling; do not introduce a second registry or build framework merely to document the same facts.
- Record a clear **Take / Borrow / Build / Blocked / Needs human approval** decision with concrete repository evidence.

## Acceptance criteria

- [ ] Complete source → build → export → consumer → production map for every module.
- [ ] Identify which exports are required, optional, redundant, or legacy, with evidence.
- [ ] Compare the options against reliability, maintainability, deployment safety, performance, caching, rollback and CI cost.
- [ ] Recommend a target architecture and explain why alternatives were rejected.
- [ ] Define a migration sequence with small reversible steps, owners, dependencies and rollback points.
- [ ] Preserve all existing production routes, static asset URLs or provide tested compatibility adapters.
- [ ] Preserve course content, question IDs, learner progress, localStorage/IndexedDB contracts, account state and Supabase data; no learner-data migration unless separately justified and approved.
- [ ] Keep freshness validation fail-closed until the replacement contract is implemented and verified.
- [ ] Add regression tests proving source changes reach the exact assets served in production.
- [ ] Validate affected module builds, navigation/search/route contracts, Cloudflare asset publication and rollback.
- [ ] Obtain human approval before removing an export, changing public asset paths, combining module release boundaries or altering learner-data contracts.

## Explicit non-goals

- Do not expand or rewrite Probability or any other curriculum as part of this review.
- Do not regenerate exports by hand or edit generated output as source.
- Do not bypass export-freshness checks to make a deployment green.
- Do not combine module source ownership or learner-data stores just to reduce directories.
- Do not migrate production hosting away from the current Supabase + Cloudflare arrangement as an incidental consequence.

## Execution plan

1. **Inventory:** inspect repository tree, workspace manifests, build scripts, workflows, generated markers, route consumers and latest deployment logs.
2. **Trace:** document each module's complete delivery path and why its export exists.
3. **Measure:** collect build durations, artifact sizes, workflow duplication, failure modes and recovery effort where evidence is available.
4. **Compare:** evaluate Keep / Simplify / Replace against the acceptance criteria.
5. **Decide:** record the recommended architecture and obtain approval for any material migration.
6. **Implement incrementally:** create small reversible PRs, preserve a known-good release path, run exact-head tests and verify Cloudflare production after each step.
7. **Close:** update this handoff and `docs/PROJECT_TRACKER.md` with the resulting architecture, evidence and remaining maintenance work.


## Initial repository inventory — 17 December 2026

**Inspection baseline:** `main` at `99f4a3233639e99b34279d71b9ffc724384405a0`. Read-only inspection; no application or deployment behavior changed.

### 1. Source-to-export mapping

| Module | Source workspace | Generated production directory | Build/publish workflow |
|---|---|---|---|
| Probability | `probability-source/` | `probability/` | `.github/workflows/build-probability.yml` |
| Logical Reasoning | `logical-reasoning-source/` | `logical-reasoning/` | `.github/workflows/build-logical-reasoning.yml` |
| Statistics | `statistics-source/` | `statistics/` | `.github/workflows/build-statistics.yml` |
| Linear Algebra | `linear-algebra-source/` | `linear-algebra/` | `.github/workflows/build-linear-algebra.yml` |
| Metallurgy | `metallurgy-source/` | `metallurgy/` | `.github/workflows/test-metallurgy.yml` (despite its name, it also builds and publishes the static export) |

All five source apps use Next.js static export (`output: "export"`) with module-specific base paths and trailing-slash routes. Their build output is `out/`. The Metallurgy workflow is a full source regression/build/publish pipeline, not just a test job.

### 2. Why the generated directories are currently needed

- `wrangler.jsonc` sets the Cloudflare Workers Static Assets directory to the repository root (`assets.directory: "."`).
- `worker.js` sends ordinary non-API requests to `env.ASSETS.fetch(request)`; the Worker therefore serves the checked-in module directories as static assets.
- Each app's Next config sets its base path to its production directory (for example `/probability`, `/linear-algebra`, `/metallurgy`).
- `shared/studies/registrations.ts` imports each module's source-owned registration. `scripts/generate-studies-catalog.mjs` generates `studies-catalog.js`; root `index.html` loads that catalogue and `home-dashboard.js`. The generated catalogue supplies the Studies-directory links to the module routes. Metallurgy also has a direct home-page route.
- Probability, Logical Reasoning, Linear Algebra and Metallurgy layouts load shared root-level Supabase scripts by absolute path. The exports are not completely self-contained; they rely on other root assets remaining available.

**Important distinction:** static build output is required by the current Worker asset-serving contract. This does **not** yet prove that the generated output must be committed to Git. CI could potentially stage build outputs into a deployment asset directory, but that would need to preserve the rest of the root site, shared assets, all module routes and atomic deployment behavior.

### 3. Existing build and publication pipeline

Each module workflow:
1. Checks out the repository and installs that module's dependencies.
2. Runs module-specific tests/validation (scope differs by module).
3. Runs the Next.js production build and verifies expected output files/routes.
4. Uploads a short-lived GitHub Actions artifact (one-day retention).
5. On a main-branch push or manual dispatch, downloads the artifact, stamps `.source-commit`, checks that the module's source inputs have not changed during the build, copies the output into the root production directory, and pushes a generated-output branch.
6. Opens or updates a narrow export-only PR; protected `main` is not pushed directly.

The publisher logic is substantially repeated across the five workflows. Their test/build portions are appropriately module-specific, but the artifact transfer, source-SHA race check, generated branch and PR creation mechanics are nearly the same. This is a concrete simplification candidate; do not combine module tests or source ownership merely to deduplicate the publisher.

The deploy workflow separately checks all five markers against their declared source-input path sets and fails closed on stale output. It ignores module source changes so those changes cannot deploy before their matching generated export is published. After freshness passes, it builds Bookkeys/content indexes, deploys the Worker plus root static assets, and runs production checks for Bookkeys, Open Source tooling and search. It does not currently show a dedicated post-deploy smoke check for each of the five study-module route roots.

### 4. Freshness and current production state

All five `.source-commit` files currently contain `300c0ccd1db2dc98dbbb499603aa6c3838ddb684`. Comparing that source commit with current `main` `99f4a3233639e99b34279d71b9ffc724384405a0` showed nine later commits and 282 changed files, but no changes in the five modules' declared source-input path sets. The markers therefore still match the current source inputs under the deploy workflow's existing rule.

Cloudflare deployment [#50093685852](https://github.com/guiltythreee/Limitless/actions/runs/50093685852) succeeded on `1b9981849ea91b94620ddea85bc1d048ab300339`, after the five export-refresh PRs #662–#666 merged. The later `main` changes through this inspection baseline are documentation-only for this review; no new production deploy is required for this docs checkpoint.

### 5. Checked-out footprint

Git tree metadata at the inspection baseline reports the following tracked files and uncompressed sizes (these are working-tree sizes, not Git packfile storage):

| Export directory | Files | Size |
|---|---:|---:|
| `probability/` | 132 | 29.77 MB |
| `metallurgy/` | 211 | 5.25 MB |
| `logical-reasoning/` | 39 | 1.18 MB |
| `linear-algebra/` | 38 | 1.14 MB |
| `statistics/` | 27 | 0.68 MB |
| **Total** | **447** | **about 38.0 MB** |

The source and generated trees duplicate some public assets byte-for-byte: Probability has 56 identical files (about 24.87 MB), Metallurgy 51 (about 1.84 MB), and Linear Algebra/Logical Reasoning two each (about 23 KB per module). Statistics has no `public/` assets in its source workspace. This is strong evidence of a repository-footprint cost, but not a measure of Git's compressed storage or deployment bandwidth.

### 6. Initial assessment (not the final architecture decision)

- **Established:** static assets must exist in the Worker deployment. Current checked-in export directories are how that contract is satisfied today.
- **Not established:** that generated export files must remain committed in the source repository.
- **Likely low-risk improvement to evaluate first:** extract the repeated publisher mechanics into one reusable workflow/action while leaving module-specific tests, builds, routes and source ownership separate.
- **Higher-impact option to evaluate:** build/stage all required module outputs into the Cloudflare asset tree during a single release pipeline, then deploy the assembled site. This could remove generated output commits and freshness markers, but must be measured for build time, artifact assembly, reproducibility, rollback, atomicity and shared root-asset compatibility.
- **Do not decide yet:** retain the current fail-closed freshness guard and deployment path until alternatives have been prototyped and validated against production route contracts.



### 7. Deployment asset-filtering defect and remediation

The current asset directory is the repository root, so `.assetsignore` is the boundary between build/source inputs and public static assets. The ignore list already excluded `probability-source/` and `metallurgy-source/`, but omitted `linear-algebra-source/`, `logical-reasoning-source/`, `statistics-source/` and the Bookkeys build workspace `tools/typing-next-source/`. It also did not exclude nested Next.js `.next` caches or the five `.source-commit` freshness markers.

Evidence from Cloudflare deployment #50093685852: Wrangler read 31,644 candidate files and its changed-asset list explicitly included `logical-reasoning-source/package.json`, `statistics-source/package.json`, and files under `tools/typing-next-source/.next/cache/` and `tools/typing-next-source/out/`. This shows build-only source/cache files entered the asset upload set. A repository search found no learner-facing links to these source-workspace paths; the actual module routes point to the sibling generated directories.

**Remediation:** PR #704 (asset hygiene) adds all five source-workspace exclusions, excludes nested `.next` directories and `.source-commit` markers, and adds a production verifier for all five module route roots plus forbidden source/cache/marker paths. The verifier checks the ignore policy before deploy and confirms expected 200/404-or-403 responses after deploy. The live URL could not be independently fetched from this execution environment, so the post-deploy check is the required production confirmation.

This is a packaging-boundary correction, not a decision to remove static exports. Keep all current generated module output directories intact.



### Production smoke-test version pinning follow-up

PR #704 merged as `9a10860d7aee1102910a21494bcccd4863425f14`. Cloudflare deployment run #50103626422 successfully published Worker version `0271f491-a81e-40e2-a3e8-77e2e59d3116`. All ten module route checks passed. The first unpinned exclusion smoke returned 404 for the already-excluded Probability and Metallurgy source paths, then observed HTTP 200 for `/linear-algebra-source/package.json` and stopped. The subsequent deployment run #50105110940 passed all ten module routes and all twelve source/cache/marker exclusion checks, confirming that the earlier 200 was a propagation/version-skew observation rather than a persistent ignore failure. Deployment #50106649629 later passed all 20 production deployment steps.

This result was **not conclusive evidence that the new version included that file**: the smoke requests were not pinned to a Worker version, and Cloudflare documents that separate requests can reach different Worker versions during deployment propagation. The subsequent run's twelve 404/403 exclusions confirmed the source path was not persistently included.

PR #707 captures the new Worker version ID from Wrangler's command output and sends the documented `Cloudflare-Workers-Version-Overrides` header on every production smoke request. The verifier retries for up to 40 seconds while the version override propagates. This distinguishes a genuine ignore-pattern failure from a request reaching an older version. Do not relax the exclusion test based only on HTTP 200; inspect the exact-version response first.

References: [Cloudflare version overrides](https://developers.cloudflare.com/workers/versions-and-deployments/version-overrides/) and [version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/).

### 8. Build-time and Cloudflare deployment evidence

The five source build runs on commit `300c0ccd` completed in approximately 48–75 seconds each (Probability 48 s, Statistics 52 s, Linear Algebra 50 s, Logical Reasoning 55 s, Metallurgy 75 s). They ran concurrently. The successful Cloudflare deployment #50093685852 took about 73 seconds. These are single-run observations, not a stable performance benchmark, but they make a parallel build-and-stage prototype plausible enough to measure rather than reject on assumed cost.

Cloudflare's current Workers documentation confirms:
- A Worker can attach only one static-asset collection, but its configured `assets.directory` can point to a chosen folder; this permits a single assembled staging directory containing the root site and all five generated module outputs ([configuration and bindings](https://developers.cloudflare.com/workers/static-assets/binding/)).
- Worker versions include code, configuration and their static assets. Requests use the asset set for the selected version ([versions and deployments](https://developers.cloudflare.com/workers/versions-and-deployments/)).
- During propagation, HTML and subsequent asset requests can reach different versions; old pages can request hashed chunks missing from a new version. Any replacement must explicitly account for version skew and rollback ([version skew and static assets](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/)).

This strengthens the technical feasibility of building into one staging directory, but it does not decide whether that is better than the current committed-export PR flow. Artifact reproducibility, root-site preservation, asset-set completeness, deployment atomicity, cache behavior and rollback remain acceptance gates.

### 9. Architecture comparison and recommendation — 17 December 2026

#### Current evidence

- **Production owner:** `wrangler.jsonc` points the single Cloudflare Workers Static Assets collection at the repository root. `worker.js` delegates ordinary requests to `env.ASSETS.fetch(request)`; `/api/*` is routed through the Worker first.
- **Module contract:** all five source workspaces use Next.js `output: "export"`, module-specific `basePath` values and trailing-slash routes. Their public route roots are `/probability/`, `/logical-reasoning/`, `/statistics/`, `/linear-algebra/` and `/metallurgy/`.
- **Shared dependencies:** the root Studies catalogue links to the five route roots. Probability, Logical Reasoning, Linear Algebra and Metallurgy also load shared root-level Supabase scripts by absolute URL. A replacement must preserve the root site and these shared assets, not merely copy five Next.js `out/` directories.
- **Publisher duplication:** each module workflow keeps its own tests and build, uploads a one-day artifact, then repeats the same publication sequence: trusted-main checkout, artifact download, `.source-commit` stamp, source-input race check, generated branch update, narrow export PR creation/update. Module test/build commands and input path sets differ; publisher mechanics are substantially shared.
- **Tracked export footprint at `main` `275a86e`:** 447 files, 38,025,415 bytes uncompressed. Probability 29,768,254 bytes (132 files); Metallurgy 5,255,195 (211); Logical Reasoning 1,183,526 (39); Linear Algebra 1,141,830 (38); Statistics 676,610 (27). This is checkout size, not Git packfile size or deployment transfer size.
- **Recent source workflow wall-clock durations:** Probability 76 s (run #50110947232), Linear Algebra 210 s (#50109424792), Logical Reasoning 144 s (#50109497366), Metallurgy 58 s (#50110917224). These are single workflow-run observations, not controlled build benchmarks; they include workflow setup/tests/publication, and Statistics has no comparable current run in this sample. The earlier 52 s Statistics measurement remains historical.
- **Current export refreshes and deployment recovery:** #720 Probability, #718 Linear Algebra, #719 Metallurgy and #716 Logical Reasoning are all merged. The first post-#707 deploy (#50111881018) stopped at the then-stale Probability export. After #718–#720 merged, deploy #50113060696 passed Probability freshness but correctly stopped at Logical Reasoning: its marker was still `cb61f80087729b4fe6ea01598baeace78fb3dc1b`, while source commit `5484223ebb9b2f840efe4b54f1121fdb06c44f31` changed `logical-reasoning-source/package.json` and `package-lock.json` for the PostCSS patch. PR #716 published that validated export and merged as `275a86e9abd1703a9ada4e52358bc222161a1436`, updating the marker to `5484223e`. Cloudflare deployment #50113428828 then succeeded on main `275a86e`, including the export freshness check, asset exclusion policy, Bookkeys build and production iframe browser test, Maths Trainer backup/restore browser test, search-index verification and all post-deploy route checks. Wrangler deployed Worker version `3fb5e1aa-63bb-41a1-85d4-4ef7cdb2cb98`.

#### Options

| Dimension | A — Keep current pipeline | B — Simplify publishers | C — Build and stage at deploy |
|---|---|---|---|
| Module ownership | Preserved | Preserved | Can be preserved |
| Module-specific tests/builds | Separate | Separate | Must be reused or rerun in deployment |
| Generated exports in Git | Yes | Yes | Potentially no |
| Freshness markers / export PRs | Retained | Retained | Can be removed only after equivalent build provenance exists |
| CI cost | Builds only affected modules; separate publisher PRs | Similar to A | Every production deploy builds all five modules unless artifacts are safely reused |
| Operational risk | Known release path; duplicated publisher code and stale-export holds | Lowest-risk change; same release and rollback boundary | Highest change surface: artifact assembly, root-site preservation, deploy coupling, cache/version skew and rollback |
| Main benefit | No migration risk | Removes duplicated publication logic without coupling module builds | Eliminates committed-export drift and generated-output PRs |

**A — Keep:** technically sound and preserves independent module release boundaries, but leaves five copies of artifact/publisher logic and the current stale-export recovery burden.

**B — Simplify (recommended first):** extract only the common publisher job into one reusable GitHub Actions workflow (or a small existing-runner script if that is simpler). Keep each module's tests, build, artifact name, input paths, target directory and source ownership in its current workflow. The reusable publisher should accept those as explicit inputs and retain the source-SHA race check and protected-main PR boundary. This is a `Borrow` decision: extend GitHub Actions' existing reusable-workflow capability and the repository's current publisher contract; add no new deployment architecture, datastore, dependency or curriculum registry. It does not eliminate generated exports or freshness markers, but it removes duplicated mechanics with minimal production risk.

**C — Build and stage at deploy:** technically feasible because the Worker needs one static-asset collection, not five. CI could build the five workspaces in parallel, assemble their `out/` directories alongside the root site and shared assets, and deploy that single asset tree. This could remove the tracked export directories and marker-driven export PRs. It also makes every production deployment depend on all five module builds and requires a proven staging/asset-filter contract. Cloudflare documents one asset collection per Worker and a configurable `assets.directory`; its Wrangler `--assets` CLI flag is marked beta, while passing an asset directory positionally is documented as interactive-only, not CI-safe. A prototype should therefore test a generated/explicit Wrangler configuration pointing at an isolated staging directory rather than depending on the beta flag. See [Workers Static Assets configuration](https://developers.cloudflare.com/workers/static-assets/binding/) and [Wrangler deploy command](https://developers.cloudflare.com/workers/wrangler/commands/workers/).

Cloudflare also documents version skew: old HTML can request hashed chunks that are absent from a newer asset version during propagation. PR #707's version-pinned smoke tests make verification deterministic, but a replacement still needs a real-client cache/version-skew and rollback test. See [Workers version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/).

#### Decision and reversible sequence

**Decision: Borrow.** Keep the existing five-module static-export architecture and the current Cloudflare Worker as the sole production asset owner. Implement option B first. Do not remove committed exports or freshness checks as part of publisher extraction.

1. Pilot the reusable publisher with the smallest, least coupled module (Statistics). Compare its generated PR contents, source-SHA race protection, permissions and failure handling against the existing publisher.
2. If parity passes, migrate the other four publisher jobs without changing module-specific tests, build inputs, routes or generated output.
3. Separately create a manual/non-production build-and-stage prototype. Build all five modules in parallel, assemble a complete root asset tree, and verify all five route groups, shared root scripts, Studies/navigation, search, Bookkeys paths, forbidden source/cache paths, and Wrangler's exact asset manifest. Do not deploy it to production.
4. Test cache/version skew, rollback to the previous asset version, interrupted builds and partial artifact availability. Compare actual end-to-end CI time and staged artifact size with option B.
5. Only recommend option C if it is measurably simpler or more reliable and passes every preservation/production gate. Removing exports, markers or independent release boundaries remains a human-approval decision.

**Preservation boundary:** no course content, question IDs, learner attempts, progress records, localStorage/IndexedDB contracts, account state, Supabase data, public route names, production configuration or hosting target has been changed by this review. The current fail-closed freshness guard remains in force.

### Next investigation

1. Pilot the reusable publisher on Statistics, then migrate other module publishers only after exact-output and source-SHA race-check parity passes.
2. Build a manual/non-production CI build-and-stage prototype using an isolated asset directory and explicit Wrangler configuration; do not alter production configuration.
3. Compare actual end-to-end build time, asset manifest/size, root-site completeness, version skew, interrupted-build behavior and rollback.
4. Add regression tests proving source changes reach the exact assets served by Cloudflare.
5. Keep committed exports and freshness checks until a complete alternative passes every acceptance gate and receives human approval.




### Execution checkpoint — build-and-stage prototype (17 December 2026)

**Publisher pilot:** PR #729 has merged. PR #737 corrected the reusable workflow reference to the merged main commit. This completed the initial Statistics publisher extraction, but the new export PR flow exposed a separate reproducibility issue: Statistics refresh PR #748 changes Next.js build IDs and HTML references even though statistics-source/ and shared/ inputs are unchanged. The generated snapshot is being held; do not merge it as build-only churn.

**Prototype implementation:** PR #736 adds a branch-isolated, non-production GitHub Actions workflow and a local staged-tree verifier. The branch was rebased onto current main 0b89118b7ebf6f71a48fd7e9ea429cf6a2a08b91; prototype head at this checkpoint is ce7f255700dca4d250bdc5e64deb1562cd56b204. Its workflow:
- builds Probability, Logical Reasoning, Statistics, Linear Algebra and Metallurgy in parallel, retaining their existing module-specific regression suites and static-export checks;
- builds Bookkeys using the production build command and stages it at its existing route;
- regenerates the Studies catalogue from the current registrations;
- overlays the five fresh module outputs into a temporary copy of the root asset tree;
- builds and validates the content registry/search index after the fresh module outputs have been staged;
- verifies root-site assets, all ten module route roots, module/shared asset references, Bookkeys/Maths Trainer/Open Source tooling assets, and excludes source workspaces, Next.js caches and source markers;
- invokes Wrangler with deploy --dry-run against the temporary directory and retains the staged tree as a short-lived artifact.

**No production path is changed:** the prototype does not invoke the Cloudflare deploy action, use production credentials, change wrangler.jsonc on main, replace committed exports, or remove freshness markers. The five current generated-export directories remain in place.

**Test corrections:** initial run #50117896618 found a module-workspace working-directory mistake in route verification and a Statistics type-check ordering mismatch. The module route step now runs inside each workspace; Statistics type-check now follows next build, matching its existing workflow. The exact-head run https://github.com/guiltythreee/Limitless/actions/runs/50119306240 is queued; no pass is claimed yet.

**Current production freshness:** Probability and Logical Reasoning need refreshed export markers after Supabase input changes (PRs #746 and #744 are open). Statistics needs a marker refresh after its workflow change, but PR #748 is held because build IDs vary between repeat builds. Linear Algebra and Metallurgy are current under the actual deployment pathspecs. Keep the production freshness guard fail-closed.

**Remaining experiment gates:** complete the current CI run; capture module build durations and staged file count/bytes; inspect Wrangler's dry-run bundle/asset manifest; run a clean repeat-build comparison (starting with Statistics); and separately test cache/version skew, interrupted builds and rollback in an isolated environment. Do not remove committed exports or change production deployment architecture until those checks pass and a human approves the migration.


### Latest validation checkpoint — 17 December 2026

**Statistics determinism fixed:** PR #749 is merged. The stable ID is derived from Git tree hashes for statistics-source/, shared/, the Statistics build workflow, reusable publisher workflow and publisher contract test. The main-branch build run #50120967169 passed its repeat-build comparison, TypeScript check, static route verification and artifact upload; the publisher job completed successfully. The generated replacement is PR #754, which updates the Statistics source marker to 4605de4d359b6a78956ac14ae0efb1033ae254fa and uses build ID statistics-c173f41a155097327d4f. It is awaiting the normal PR checks. Superseded PR #748 and duplicate fix PR #751 are closed without merging.

**Prototype evidence:** the first clean-build comparison reproduced the prior random build-ID problem. After rebasing the prototype onto the merged deterministic build contract, the second clean Statistics build produced an identical file-hash manifest. The repeat-build gate now fails the prototype if those manifests differ. The evidence artifact is statistics-repeat-build-evidence-738e916cccd5969592ee5a8cd17207262f297a07.

**Current prototype run:** [#50121579559](https://github.com/guiltythreee/Limitless/actions/runs/50121579559). All five module builds and their module-specific regression suites passed; Statistics repeat-build passed. The final isolated staging job is queued. Its preceding attempt failed because Studies catalogue and registration validators import the source workspaces, which had already been excluded from the staged asset tree. The workflow now generates the catalogue and checks navigation before staging, builds content/search indexes from the staged exports, then copies those indexes back to the workspace for source-registration validation. Await the final stage and Wrangler dry-run results before calling the prototype complete.

**Freshness:** Probability, Logical Reasoning, Linear Algebra and Metallurgy are current under the production freshness pathspecs. Statistics is the only pending export marker and will become current when PR #754 merges. No production deployment has been initiated by the prototype.


### Latest checkpoint — 19 December 2026: asset-version compatibility

**Prototype completion:** PR #736 is merged. The exact build-and-stage run [#50122868597](https://github.com/guiltythreee/Limitless/actions/runs/50122868597) passed all five module builds, Statistics repeat-build comparison, isolated stage assembly, route/content/search validation, exclusion checks and Wrangler dry-run. It did not deploy to Cloudflare.

**Reproduced version-skew defect:** comparing the Probability export immediately before and after generated-export PR #870 (parent `bbcd5996cd9781f22695779d11f8ac20925ebf36`, export merge `b827b905433a3da80656e1f596ce12600ffd106b`) shows five prior `probability/_next/static` files absent from the new export. The old Book 01 HTML references `_next/static/chunks/2lwywzvzh897x.js`; the old Book 02 HTML references `_next/static/chunks/1wi426lu3h1wi.js`. Both files are absent from the new asset tree. The old build-ID manifest files are also absent. The publisher's `rsync --delete` explains the removal. This is a concrete stale-page failure path, not a hypothetical cache concern.

**Platform behaviour:** Cloudflare documents that each Worker version has its own asset manifest; a request handled by a version that does not include a path treats it as missing even if another version previously cached it. This applies to `env.ASSETS.fetch()`, older open pages, deployment propagation and rollback. See [Cloudflare — Version skew and static assets](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/).

**Current implementation branch:** `fix/static-export-asset-retention-20261219`. It adds a shared, dependency-free merge helper used by the Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy publishers and the isolated staging prototype. The incoming build replaces HTML, route data and `.source-commit`; only the prior `_next/static` tree is unioned into the new export. Conflicting bytes at the same hashed path fail closed. Unit tests cover old-asset retention, new-content replacement, first publication and collision rollback. All five module build workflows run the same contract test and include the helper in their source-freshness inputs. Publisher-only helper changes are excluded from production deployment triggers.

**Scope limitation:** this protects an older page requesting its old chunks from a newer version, because the newer asset manifest now retains them. It does **not** fully solve the reverse propagation case (new HTML reaches a location still serving an older version) or rollback after new HTML has been served. Cloudflare's documented bridge strategy is to deploy the existing HTML with both releases' assets, then deploy the new HTML while keeping both asset sets. That two-phase production rollout is not part of this change and remains a required isolated test before changing deployment architecture.

**Production status:** PR #870 refreshed the Probability export marker to source commit `bbcd5996cd9781f22695779d11f8ac20925ebf36`. Its normal Cloudflare deployment run [#50462461533](https://github.com/guiltythreee/Limitless/actions/runs/50462461533) completed successfully. Worker version `006b7329-02e6-443d-8934-8dcbe85fc6a9` was deployed, and the post-deploy study-route, Bookkeys, Maths Trainer and search smoke tests all passed. No deployment was initiated by the asset-retention branch.


**Immediate remediation completed:** [PR #871](https://github.com/guiltythreee/Limitless/pull/871) restored the five exact prior Probability assets (the two old book chunks and three build-ID manifests). The production deployment and post-deploy smoke tests passed in [run #50464674219](https://github.com/guiltythreee/Limitless/actions/runs/50464674219). [PR #872](https://github.com/guiltythreee/Limitless/pull/872) then merged the shared asset-retention publisher helper at `3918e94e3e813a0426f9701349d57800288d691f`; all five module builds, publisher contract tests, asset-policy validation, Agent PR evidence and open-source tooling checks passed on its exact head. No production deployment was triggered by #872.

## Current checkpoint — 19 December 2026: production release completed

**Current main and deployed commit:** `c664bd25089ea47fa0e0bf72fd5d51befbe6c340`. **Production deployment:** [Cloudflare run #50502105529](https://github.com/guiltythreee/Limitless/actions/runs/50502105529) succeeded. **Worker version:** `beae231c-091b-42d3-8621-41fa3f2b65bc`.

### Merged implementation and generated exports

- PR #869 merged deterministic build IDs, publisher/deploy freshness contracts, static asset closure checks, symlink rejection, repeat-build determinism and the non-production stage/Wrangler dry-run.
- PR #872 merged the shared static hashed-asset retention helper.
- PR #881 isolated pull-request validation concurrency from the serialized production release queue. Its comment-only `.assetsignore` change triggered the final production evaluation without changing deployed asset inclusion.
- The five regenerated export PRs all merged: #875 Statistics, #876 Probability, #877 Linear Algebra, #878 Logical Reasoning and #879 Metallurgy. Each marker points to source commit `9b1b4a583b5a90d2c4d8e678e63315ec49fecb96`.

### Validation and production result

The exact-head implementation validation passed all five module builds, publisher/build-ID contract tests, asset-closure checks, repeat-build determinism, the isolated five-module stage, route/content/search validation, and Wrangler dry-run. Workflow-security, Agent PR evidence, OSV and open-source tooling checks passed.

The final production run passed:
- All five export freshness checks and static-asset exclusion policy.
- Bookkeys dependency installation, build and staging.
- Content registry, published-route, Studies/navigation and search compatibility validation.
- Cloudflare Worker/static asset deployment and Worker-version capture.
- Post-deploy study-route and asset-exclusion checks.
- Bookkeys route/static asset checks and production iframe-render smoke.
- Maths Trainer production backup/export/import round-trip and mobile first-use check.
- Production search-index verification: 301 documents, including six searchable CP/ICPC lessons.

The Bookkeys iframe smoke confirms that the route renders; it does not claim that the deferred Bookkeys feature migration is complete. The non-production stage deliberately used placeholders and did not feature-validate Bookkeys.

### Remaining boundaries

- The 17 asset-closure exceptions remain explicit: one optional Codeforces contest-data file and 16 missing PDF.js viewer images (issue #787).
- Bookkeys migration remains separate under issue #394.
- The old/new release compatibility comparator is diagnostic only. A full two-phase production rollout for both directions of version skew and rollback remains a separate release-safety follow-up.
- Broad PR #784 was not merged wholesale; only its static-export safety slice was adapted to current main.

### Next validation sequence

1. Validate the two-phase compatibility and rollback strategy before considering a build-at-deploy migration.
2. Resolve the PDF.js viewer-image exceptions under #787 without broadening the allowlist.
3. Audit PR #880's publisher PR-reconciliation fix and PR #873's Probability partial-content recovery separately, reconciling each to current main before any merge.

### Homepage content-quality guard and publisher PR recovery — current PR #784 (19 December 2026)

**Scope:** close two release-pipeline gaps without changing the production static-export architecture. First, a module homepage can return HTTP 200 and a substantial HTML response while still rendering a visible Next.js 404. Second, a stable generated-export PR can already exist while a publisher's first PR lookup misses it, causing the successful export job to fail with a duplicate-PR error.

**Homepage guard:** the PR adds a small shared inspector that checks the rendered HTML title/body and rejects a visible Next.js 404/not-found page. Script/style/comment payloads are removed before visible-content checks so a serialized, unused not-found boundary in Next.js Flight data does not create a false positive. The contract runs against all five built module outputs, the assembled non-production stage tree, and production route smoke pinned to the exact Worker version. Missing homepage output fails closed.

**Publisher reconciliation:** all five existing publishers (Probability, Linear Algebra, Logical Reasoning, Statistics and Metallurgy) use GitHub REST pulls discovery filtered by the exact repository, automation branch and main base. If the initial lookup misses a PR created concurrently, the publisher queries the same REST endpoint again and updates that PR instead of treating duplicate-PR creation as a failed export build. The existing publisher contract test covers all five workflows. No new dependency, service, database or publisher architecture is added.

**Current integration base:** main cfd7a10ef9d0f943fc7c0bc3e841dbcfbe702316, including PR #882's current production-release tracker/handoff. The PR's pre-handoff-sync head is preserved at backup/static-export-page-quality-before-current-handoff-sync-20261219. The canonical docs/PROJECT_TRACKER.md has been restored byte-for-byte from current main so this PR cannot overwrite the latest release/deployment record.

**Current PR implementation:** branch test/static-export-asset-closure; the branch contains the page guard, five publisher REST/race-recovery changes, the current-main production-queue isolation from #881, and current tracker/handoff docs. The exact head and changed paths are recorded by the PR. The handoff in this branch is based on current main plus this page-quality/publisher-recovery section.

**Validation boundary:** exact-head module builds, visible-404 contract, publisher REST/race contract, non-production five-module staging, Agent evidence and Open-source tooling must all pass. PR validation must skip the actual production deploy job. Human review remains required for deployment/publisher workflow changes. No production deployment, generated export merge or learner-data change is part of this PR. The production deployment already completed successfully on main c664bd25089ea47fa0e0bf72fd5d51befbe6c340 (Worker beae231c-091b-42d3-8621-41fa3f2b65bc); PR validation does not redeploy production.


## Latest checkpoint — 19 December 2026: static-export safety and Lectern asset recovery

**Current main:** `3c58e3137c0bf26ed99c07bf33f9f775ec856f60`. **Latest production deployment:** run [#50510440846](https://github.com/guiltythreee/Limitless/actions/runs/50510440846), Worker version `a901d121-f2ff-47ec-8d93-524926b506bd`.

### Merged Lectern asset recovery — PR #885

The vendored PDF.js main and worker bundles identify version 4.10.38. The 16 local image references in `tools/lectern/vendor/pdf_viewer.css` were restored byte-for-byte from Mozilla PDF.js v4.10.38, tag commit `f9bea397f817100a186d0ced2aa3d4b85813b637`. All copied blob SHAs matched upstream. The Apache 2.0 license was retained, and a regression test pins the main/worker version and exact 16-image set while resolving every local stylesheet resource.

The 16 PDF.js image exceptions were removed from `scripts/static-export-asset-closure-allowlist.json`; only the intentionally optional Codeforces contest-data file remains. PR #885 passed Lectern tests, all five module builds, isolated static staging, asset closure, Wrangler dry-run, Agent PR evidence with pinned-source verification, and open-source validation. It merged and deployed successfully in run #50510440846. Issue #787 is closed.

### Open static-export safety — PR #784

PR [#784](https://github.com/guiltythreee/Limitless/pull/784), branch `test/static-export-asset-closure`, validated implementation checkpoint `a2822267082c3250faec2dba4b9d15c1f664276f`, is based on current main with 2 commits ahead and 0 behind.

It adds:
- Visible-404 homepage guards for all five module exports.
- Exact branch/base REST lookup and race-created PR recovery across all five publishers.
- Fail-closed publisher behavior: if the second lookup finds no PR after create failure, emit an error and exit non-zero.
- Isolated five-module staging, static asset closure, synthetic version-skew tests and Wrangler dry-run.
- Production smoke checks for the Lectern viewer stylesheet and all 16 restored images. These requests use the exact deployed Worker version override and validate HTTP 200, MIME type and non-empty bodies.

The exact implementation checkpoint passed all five module builds/regressions, publisher contracts, all five staged homepage checks, isolated static staging, content registry/search validation, asset closure/version-skew tests, root routes/shared assets/exclusions, Wrangler dry-run and artifact upload. Agent PR evidence, pinned reuse verification, workflow security, OSV differential scan, Python verifiers, JupyterLite, EPUBCheck/Ace, browser quality, upstream drift and integration-health also passed. The Cloudflare PR policy check passed with production deployment skipped.

### Preservation and merge boundary

- Pre-rebase PR branch: `backup/static-export-safety-pre-885-rebase-20261219`.
- Rebased checkpoint: `backup/static-export-safety-rebased-validated-20261219`.
- Production-smoke implementation checkpoint: `backup/static-export-safety-production-smoke-validated-20261219`.
- PR #883 was closed as superseded by #784; the publisher race recovery remains in #784.
- Keep PR #784 open and unmerged pending independent human review of production publisher/deployment workflow changes. Do not auto-merge or bypass review.

### Remaining release-safety work

1. Obtain independent human review for PR #784.
2. After an approved merge, verify publisher race recovery on a real main-branch export publication and the 17-URL Lectern production smoke.
3. Validate two-phase old/new HTML asset compatibility and rollback before any build-at-deploy migration.
4. Keep the single optional Codeforces allowlist exception explicit; do not broaden it.
