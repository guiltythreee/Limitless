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


### Full-route asset closure and synthetic version-skew gate — 18 December 2026

**Implementation branch:** `rebase/static-export-asset-closure` (based on main `5229744421eec24f1ebd6118f4b5692bb5948c8f`). Exact-head validation is pending; no production deployment is involved.

The earlier staging verifier checked ten required module route roots and their direct module/shared asset references. It did not recursively inspect every HTML route in the complete assembled root asset tree. This follow-up closes that verification gap:

1. `scripts/static-export-asset-closure.mjs` walks every HTML file in a staged release and resolves local `src`, `href`, `poster`, `srcset`, inline CSS, linked CSS imports/URLs, and local JavaScript imports / asset-path literals.
2. It follows CSS and JavaScript dependencies recursively. Because Next.js can request route-level chunks after hydration, all files under each module's `_next/static/chunks/` directory are included in the conservative module asset closure.
3. `scripts/verify-static-export-stage.mjs` now requires zero missing references across all HTML pages, CSS files and discovered JS dependencies, while preserving the existing required-route, root-asset and source-exclusion checks.
4. `scripts/compare-static-export-releases.mjs <previous-dir> <next-dir>` compares two immutable release trees in both directions. It reports previous-release assets missing from the next release, next-release assets missing from the previous release, missing same-release references, and changed bytes under a shared referenced path.
5. Seven synthetic Node tests exercise recursive closure, missing assets, bidirectional version skew, a compatibility-union release, and changed bytes at a shared path. They are added to the existing site-navigation contract workflow and the non-production staging workflow.

**Interpretation:** A compatibility-union release passes only when both release trees retain all assets required by pages from either release. The checker is deliberately conservative for module chunks; it may flag a release that would happen to work for a particular set of open pages, but it will not silently assume that a lazy-loaded chunk is unused.

**Limitations:** Static parsing cannot prove every URL assembled at runtime from arbitrary JavaScript values, network API response, or user-generated content. It does not model Cloudflare's actual request routing or deployment propagation. A passing local compatibility comparison is necessary evidence, not proof of a safe production rollback. No compatibility-union publishing mechanism is implemented here.

**Preservation:** No committed export, source marker, public route, learner content/progress, localStorage/IndexedDB contract, Supabase state, Cloudflare production config, custom domain, R2 bucket, Service Worker, or hosting target is changed. The current fail-closed freshness guard remains unchanged.

**Next gates:** exact-head unit/CI checks; run the expanded verifier against a fresh complete staging artifact; run the release comparator against the two previously captured immutable staging artifacts; deliberately mutate a copied release tree to confirm the detector fails; and only then write a separate, reviewed proposal for any production compatibility strategy. Do not deploy or roll back production as part of these tests.


### Asset-closure verifier correction and existing exceptions — 18 December 2026

The first full staging run on the asset-closure branch built all five modules and passed its seven synthetic tests, but the full-tree verifier assertion failed. The GitHub Actions step nevertheless continued through Wrangler dry-run and artifact upload because the verifier was piped through `tee` without `set -o pipefail`. **That workflow-level green result is not a valid asset-verifier pass.** The staging step now enables `set -euo pipefail` so a verifier failure stops the job.

The initial parser also mixed navigation links and inline-script strings with fetched resources. The corrected parser limits HTML checks to resource-bearing tags, strips inline script bodies before HTML parsing, decodes HTML entities in attributes, follows CSS/JS dependencies, and only treats literal local fetch/import paths as static dependencies. It no longer mistakes Next.js runtime suffixes such as `base + "/index.txt"` or `base + "/book.json"` for root assets.

The actual static-tree audit found 23 pre-existing missing references, now recorded as exact-path exceptions in `scripts/static-export-asset-closure-allowlist.json`:
- 1 intentional optional resource: `codeforces-red/contests.json`; its consumer explicitly handles the absent data file and disables only the unpublished rating-band simulation panel.
- 16 missing PDF.js viewer icons under `tools/lectern/vendor/images/`; `tools/lectern/vendor/pdf_viewer.css` references them, but the image set is absent from the repository.
- 6 Bookkeys background paths under `tools/typing-next-preview/backgrounds/`; the generated Bookkeys CSS still points at the retired preview path, while the actual files are exported under `tools/typing/bookkeys-app/backgrounds/`. Bookkeys recovery remains intentionally deferred.

The verifier fails on every unapproved missing path and on stale allowlist entries. The exceptions are visible in stage metrics; they are not treated as resolved assets.

**Additional version-skew finding:** the two captured staging artifacts have identical module chunk path sets and identical bytes for all 161 shared `_next/static` paths, but they differ in 12 build-ID-scoped manifest paths (three manifests each in Probability, Logical Reasoning, Linear Algebra and Metallurgy). Statistics' manifest paths remain stable. The old and new manifest files have identical contents under different build-ID directories. The release comparator now includes all module `_next/static/` files, not only chunks, and therefore reports these manifest paths as old-only/new-only. This corrects the earlier narrower statement that chunk compatibility alone established full static compatibility. The deterministic build-ID change avoids this churn for identical source inputs; a real source change can still create a new build-ID namespace and requires a separate compatibility strategy.

**Current status:** 9/9 synthetic tests passed; non-production stage run #50311300044 passed five module builds, checked 67 HTML pages and 362 resource references, recorded 23 exact allowlisted existing gaps, found zero unapproved or stale exceptions, and completed Wrangler dry-run without deployment. The stage run was executed on implementation head `8b8aaef`; the only subsequent workflow change removed the temporary validation-branch trigger. No production deployment or rollback was performed.

- **Bookkeys:** six stale preview-background URLs are recorded against existing issue [#394](https://github.com/guiltythreee/Limitless/issues/394); no Bookkeys UI/storage fix is included here.
- **Lectern:** 16 missing vendored PDF.js viewer icons are tracked in [issue #787](https://github.com/guiltythreee/Limitless/issues/787), with exact-version upstream asset reuse required.


### GitHub HTML language-share root cause — 18 December 2026

The tracked tree contains 63 HTML files totalling 6,433,752 bytes. `tools/typing/bookkeys-legacy.html` alone is 5,472,293 bytes (85.1% of all tracked HTML bytes). It is a self-contained legacy/offline Bookkeys application with embedded font data and bundled PDF.js, JSZip and epub.js code; it is retained as a preservation and test baseline.

The active Bookkeys shell at `tools/typing/index.html` loads the exported React app under `bookkeys-app/`, and `tools/typing/bookkeys.html` redirects to that app. The legacy file is excluded from content indexing, but `.assetsignore` does not exclude it, so the direct legacy URL remains part of the published static tree. Do not delete it, mark it as generated, or remove it from deployment without a separate compatibility decision: old direct links and migration tests may depend on it.

This explains the unusually large HTML language share much better than the number of hand-authored HTML pages. It does not indicate that the application is primarily implemented in HTML.


### Independent asset-closure verifier review — 18 December 2026

An independent code inspection found one concrete parser gap in the JavaScript resource scanner: static side-effect imports such as `import "./polyfills.js"` have no `from` clause and were not included in the original closure. The scanner now handles literal side-effect imports separately from dynamic imports and named imports. A dedicated fixture proves the imported local file enters the closure. The CSS `@import` scanner is preserved unchanged.

- Regression run [#50324035332](https://github.com/guiltythreee/Limitless/actions/runs/50324035332) passed all 10 synthetic cases on implementation head `fa90ea2`, including the new side-effect-import case.
- The five module source-build jobs and isolated staging/Wrangler dry-run passed on current-main staging run [#50324860108](https://github.com/guiltythreee/Limitless/actions/runs/50324860108). It checked 67 HTML pages, 362 resource references and 23 documented existing exceptions; the staged tree contained 1,028 files / 69,468,902 bytes and Wrangler 4.175.0 dry-run succeeded. The artifact was uploaded for inspection; no deployment occurred.
- The PR was rebased onto current main `39f4d8fe70013bfb8a7e3a3b878ffbeee5c72f90`. The intervening Probability curriculum changes did not overlap the PR's 22 changed paths; the pre-rebase head is preserved in `backup/static-export-release-safety-before-main-sync-20261218`.
- No production deployment, rollback, asset migration, Worker configuration change, or learner-data change occurred.


### Consolidated static-export release-safety checkpoint — 18 December 2026

PR #784 now integrates the deterministic build-ID implementation previously carried by PR #777 with the full static-asset closure and release-comparison verifier. The two changes share the static export staging workflow and were consolidated to avoid conflicting edits to the same workflow, tracker and architecture handoff.

- **Current-main prototype run:** [#50326265070](https://github.com/guiltythreee/Limitless/actions/runs/50326265070) passed all five module builds and clean byte-for-byte rebuild comparisons (Probability, Logical Reasoning, Statistics, Linear Algebra and Metallurgy).
- **Staging:** the same run passed Bookkeys build/staging, Studies/navigation generation, content registry/search-index validation, all 10 required module routes, root assets, and the complete closure verifier. It checked 67 HTML pages, 362 resource references and 23 documented pre-existing exceptions; the assembled tree contained 1,052 files / 69,478,018 bytes.
- **Wrangler:** version 4.175.0 dry-run passed against the isolated staged directory. Artifact size was 47,452,015 bytes. No deployment.
- **Regression tests:** the asset-closure suite is 10/10, including side-effect JavaScript imports. The build-ID contract suite runs in each module build and passed.
- The temporary branch trigger was removed before the final branch update. Exact-head PR CI remains the final validation gate.
- PR #777's code is preserved in backup branch `backup/deterministic-build-id-before-integration-20261218`; it is being superseded by the consolidated PR #784. PR #784's pre-integration version is preserved in `backup/asset-closure-before-deterministic-build-id-integration-20261218`.
- No production deployment, rollback, hosting migration, Worker configuration change, generated-export publication, learner-data migration, or Bookkeys/Lectern data change occurred.

### Latest exact-head, staging and release-order status — 18 December 2026

PR [#784](https://github.com/guiltythreee/Limitless/pull/784) is based on current main `39f4d8fe70013bfb8a7e3a3b878ffbeee5c72f90`, latest code head `601a4e8d0477a0b40fedb1df846d5a5c2b7e3c8f`. The earlier implementation head is preserved in `backup/static-export-release-safety-after-root-asset-fix-20261218`.

- **Exact-head CI passed:** Agent PR evidence #50339337891; Site navigation #50339103748 (11/11); P6 #50339103668; shared engine #50339103933; dashboard contracts #50339103648; project status sync #50339338236; all five module builds (#50339103895, #50339103740, #50339104096, #50339103753, #50339103671); Open-source tooling validation #50339104426. Browser, Python, workflow security, OSV differential, EPUB, JupyterLite and integration-health checks passed. The Cloudflare validation job passed and the deploy job was skipped.
- **Fresh staging passed:** [#50339128538](https://github.com/guiltythreee/Limitless/actions/runs/50339128538), run from a no-op validation commit with the exact same tree as PR head `601a4e8`. All five modules passed deterministic build-ID contract tests and byte-identical clean rebuild comparisons. The complete staged tree passed: 1,054 files / 69,673,597 bytes; 67 HTML pages; 364 referenced assets; 23 exact existing exceptions; zero unapproved missing references; zero stale allowlist entries.
- **Wrangler:** 4.175.0 dry-run succeeded; generated 31.39 KiB Worker upload bundle (9.07 KiB gzip). The staged asset artifact was 47,490,482 bytes with SHA-256 `e8342ad8d92d3b2d027527e0a391eaade109d6cad8a23209ead5d2003f9964ad`. No production deployment.
- **Root asset compatibility:** an independent review found the comparator only checked changed bytes under Next.js static paths. It now checks every shared referenced non-HTML resource, including root JavaScript/CSS/media. The new root-JavaScript mutation regression passed in the 11-case suite.
- **Release order:** current published export markers all point to `34f4bfd3be9afc2f3cec3aa2a6974171a0abbc79`. Refresh PRs #830–#834 were built against `39f4d8f` and have been annotated: after #784 merges, its new build-ID helper becomes a freshness input, so those exports must be regenerated against post-#784 main before any deployment.
- **Merge hold:** no failed or pending exact-head tests remain. The trusted auto-merge policy still holds the PR because it changes `.github/**` and protected `docs/PROJECT_TRACKER.md`; this is a high-risk/manual-review boundary, not a CI failure. Do not bypass it. PR #777 remains closed as superseded; its original implementation is preserved in `backup/deterministic-build-id-before-integration-20261218`.

No production deployment, rollback, Worker configuration change, hosting migration, generated-export publication, learner-data migration, or Bookkeys/Lectern data change occurred.


### Current-main synchronization — 19 December 2026

- **Current main at synchronization:** `7dc05129ff51d02abcafa8b5abec6135bcea3060`. The previous static-export checkpoint `d9780cc85e836bf8ac45b186505c04b3027e91ee` is preserved at `backup/static-export-release-safety-pre-sync-20261219-2`.
- **Mainline changes retained:** PR #849 retires the unavailable Copilot semantic-review dependency; PR #828 consolidates browser-storage recovery; the latest main commit adds Supabase progress-sync recovery after connectivity loss. No files from these changes are overwritten.
- **Merge analysis:** the common ancestor is `18794300450af576518e69540655ef3f9f7aa722`. Main changed 44 paths and this feature changed 22 paths; only `docs/PROJECT_TRACKER.md` overlaps. The synchronized tree is constructed from current main plus the static-export branch's 21 non-overlapping paths and a reconciled tracker. No generated export directory is included in this overlay.
- **Validation status:** all previously reported CI and staging results are historical. Run the full exact-head checks and a new isolated staging build from this synchronized tree, including all five module clean-rebuild comparisons, complete asset closure, and Wrangler dry-run. Production deployment remains disabled.
- **Review status:** retain the high-risk independent human-review requirement. Copilot is not a valid dependency and no review-policy bypass is permitted.
- **Release order:** merge only after exact-head validation and independent approval; regenerate all five exports against the post-merge deterministic build-ID contract; verify publisher freshness; production deployment requires separate authorization.

### Synchronized implementation validation completed — 19 December 2026

**Validated commit:** 036d0afcf30828ee64582960e4929fa701182058; **staging run:** [#50458001165](https://github.com/guiltythreee/Limitless/actions/runs/50458001165).

- All five module clean rebuilds passed: Probability, Logical Reasoning, Statistics, Linear Algebra and Metallurgy.
- The final isolated asset-tree assembly and verification passed. The 11-case asset-closure/version-skew suite passed 11/11; 1,067 files / 69,869,117 bytes were staged; 372 asset references were checked; 23 exact documented exceptions remained; 24 root assets were verified.
- Static-asset exclusion policy passed. Wrangler 4.175.0 dry-run succeeded and read 1,229 files. The 47,547,604-byte staging artifact uploaded successfully.
- Exact-head PR checks completed: 37 success, 17 conditional skips, zero failures. This includes all five module build/regression workflows, site navigation, shared engine, P6 contracts, dashboard contracts, Agent PR evidence, Open-source Tooling Validation and static-asset policy validation. The production deploy job was skipped.
- No production deployment or export publication occurred. The five existing export refreshes (#830–#834) must be regenerated after #784 merges under the deterministic build-ID contract.
- PR #784 remains unmerged pending genuine independent human approval. Copilot is retired and must not be reintroduced as a dependency.

**Release gate:** merge only after independent approval; regenerate and freshness-validate all five exports; production deployment requires separate authorization.


### Post-refresh deployment and homepage guard — 19 December 2026


## Static-export safety — post-refresh deployment and page-quality guard, 19 December 2026

**Current implementation head at this checkpoint:** `4336731f4ddb581e0560bfa35ee3c5b380337cbd`. **Current main:** `883f1c83c3904e32270182a0d1813dd05de73a46`.

- The earlier export refreshes #830–#834 were superseded by #853–#857. All five current module output trees are now merged into main. Their `.source-commit` values were compared with current main; no relevant module source/input paths changed after the respective build commits.
- All five current root HTML files were inspected: each has its module title and real visible body content; none renders a visible Next.js 404 document.
- The existing main-push deploy workflow ran after the export PR merges. Run [#50459449630](https://github.com/guiltythreee/Limitless/actions/runs/50459449630) succeeded and deployed Worker version `4140b6ff-0bcb-4b28-bb21-46665636de0b`. The export-freshness gate, 11 production route checks, 12 excluded-path checks, Bookkeys route/iframe smoke, Maths Trainer smoke, Open Source tooling smoke and search-index smoke all passed. This was triggered by existing main-push automation after the export merges, not initiated by PR #784 validation.
- Those five refreshed exports predate the deterministic build-ID contract; `scripts/derive-static-export-build-id.mjs` is not yet on main. After #784 merges, the five module build workflows must regenerate outputs under the deterministic build-ID contract and verify the source markers/asset closure before any later deployment.
- Added `scripts/verify-static-export-pages.mjs` and five tests. All five module build workflows reject visibly rendered 404 homepages; isolated staging verifies all five assembled roots; production route smoke applies the same content check to all five live module roots. The helper strips script/style/comment payloads before inspection so Next.js Flight-serialized not-found templates on valid pages are not false positives.
- The deployment workflow runs the homepage-guard unit tests for relevant PRs and ignores changes to validation-only scripts in main-push deployment path filters. The production verifier imports the same homepage guard.
- Local Node test execution passed 5/5. Exact-head GitHub CI and the fresh isolated staging run are queued/running on PR head `4336731f4ddb581e0560bfa35ee3c5b380337cbd`; previous green runs on `036d0af` and `68d5df4` remain historical only.
- PR #784 is synchronized with main (0 behind at this checkpoint), mergeable, open and unmerged. No independent human review is recorded. Do not bypass the high-risk review gate or reintroduce Copilot.
- No export was published by this validation work. The production deployment noted above came from existing automation after separate export PR merges.

**Next action:** finish exact-head CI and isolated staging, then obtain genuine independent human approval. After merge, regenerate all five deterministic exports and verify them. Any further production release follows the existing deployment workflow.
