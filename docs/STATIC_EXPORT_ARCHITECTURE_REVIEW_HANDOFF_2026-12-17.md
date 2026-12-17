# Static export architecture review — project handoff

**Status:** Initial inventory recorded; asset-filter remediation merged and production-verified; exact-version production verification PR #707 in progress; architecture comparison in progress  
**Created:** 17 December 2026  
**Repository baseline:** `main` at `420c9f0dc777bcaa66aff1e095eb144cb35e95fa`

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

### Next investigation

1. Complete exact-version production verification in PR #707; if the Linear Algebra source path remains in the new version's manifest, correct the ignore rule and rerun the smoke. Keep all five module routes passing.
2. Reconcile each module's build/test/publish path filters with actual imports and the deploy freshness guard.
3. Prototype a CI build-and-stage deployment into one temporary asset directory without changing production configuration.
4. Compare that prototype with a reusable publisher-only workflow/action extraction; include build time, artifact size, root-site completeness, version skew and rollback tests.
5. Only then recommend Keep / Simplify / Replace. Do not remove current generated exports before a complete alternative passes the acceptance gates.


