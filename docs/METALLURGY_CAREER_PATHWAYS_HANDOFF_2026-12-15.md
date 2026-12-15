# Metallurgy Career Pathways Handoff — 2026-12-15

## Status

Source PR [#461](https://github.com/guiltythreee/Limitless/pull/461) delivered the four Career Pathways routes. Cross-discipline links were added in [PR #466](https://github.com/guiltythreee/Limitless/pull/466), exported in [PR #467](https://github.com/guiltythreee/Limitless/pull/467), and are covered by production-smoke PR [#465](https://github.com/guiltythreee/Limitless/pull/465), extended by #466.

The integrated learning experience was added separately by source PR [#469](https://github.com/guiltythreee/Limitless/pull/469) and published by generated export [#473](https://github.com/guiltythreee/Limitless/pull/473). It adds seven substantive units in the same Metallurgy application; it does not replace Career Pathways or create another progress store.

**Current main:** `8f19f1931a316e20fec644bad9fa7e54cc72a9a2`. This is one CI/automation commit ahead of the last successful production deployment. **Current deployed application commit:** `356b6d9b5731073e9274646008df7bc52961e0f5`.

Production deployment [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) succeeded on the deployed commit. It passed five-export freshness, Bookkeys build/staging, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, Bookkeys route/assets, iframe Playwright and production search smoke. That production search smoke rechecks Career Pathways content and both canonical cross-links. The Study Path was included in the fresh generated export and deployment, but the current smoke script does not yet make a direct HTTP assertion against `/metallurgy/study-path/`.

The subsequent PR [#474](https://github.com/guiltythreee/Limitless/pull/474) changed only CI/automation and documentation. Its publishers now require the dedicated `LIMITLESS_AUTOMERGE_TOKEN` secret. The secret is absent: the five source workflows passed tests/builds but failed at the publish step with an empty token; deployment [#49479115248](https://github.com/guiltythreee/Limitless/actions/runs/49479115248) blocked on stale Probability export freshness before uploading anything. Thus the successful #494787 deployment remains live; do not claim current main `8f19f193` has been deployed.

## Automation blocker

The application release deployed successfully in #49478700914 attempt 2. Current main later advanced to `8f19f193` through CI-only PR #474. Its five discipline source workflows passed tests and static builds but failed in their publication steps because the repository secret `LIMITLESS_AUTOMERGE_TOKEN` is not configured. The main deployment attempt #49479115248 then stopped before upload because the Probability export marker is stale. The Worker still serves the successful #494787 export.

Owner action: configure the fine-grained repository token described in [PR automation](PR_AUTOMATION.md), then rerun all five publishers and deploy only after their generated exports have passed validation and merged. Do not bypass source freshness.
## User outcome

The learner can compare four realistic routes from NITK Metallurgical and Materials Engineering:

1. DAE / BARC Scientific Officer through OCES or DGFS.
2. DRDO Scientist B in materials/metallurgy when a matching RAC vacancy is advertised.
3. PSU and core-industry roles in steel, non-ferrous, mining/mineral processing, production, quality, corrosion and reliability.
4. M.Tech./M.S./PhD research, with computational materials science as the mathematics-heavy specialization.

The route selector displays entry mechanisms, selection constraints, relevant NITK course codes, skills, a preparation sequence and official links. Supporting sections map course foundations, laptop-scale research project directions, semester-4-onward milestones, current eligibility facts and open computational tools.

## Architecture and reuse decision

**Decision: Build a bounded career-guidance experience; borrow the existing Metallurgy shell and design system.**

- Reuses the existing Next.js Metallurgy source app, shared `SiteHeader`, `loadTheme` / `saveTheme`, semester layout, course catalogue, and Degree Planner link.
- Career content is a route within the existing Metallurgy discipline, not a new Studies discipline or parallel course registry.
- Mathematical theory remains owned by the canonical Mathematics section; this page only maps mathematical methods to materials applications.
- No new learner-progress key, local-storage schema, Supabase table, cloud-sync registration, curriculum registry or course-semester assignment is introduced.
- The supplied NITK curriculum lists course names and credits but does not assign them to semesters. The career page explicitly treats its course map as subject-to-career guidance and tells the learner to use the Degree Planner only for courses actually registered.

## Source-backed recruitment facts encoded in the page

- **BARC OCES/DGFS 2027:** Metallurgical and Materials Engineering is explicitly listed as an eligible qualifying degree for Metallurgical Engineering screening. The notice specifies 60% aggregate; 6.0/10 is the fallback only if the university has no CGPA-to-percentage conversion ordinance. Screening may use the BARC CBT and/or GATE 2025/2026/2027, followed by interview. Degree requirements must be completed before 31 July 2027; applications close 12 January 2027. The 2027 notice lists a ₹74,000 monthly training stipend, Level 10 basic pay ₹56,100, approximately ₹1,37,000 monthly emoluments for a Mumbai posting at joining (allowances/increments affect the figure), and a three-year post-training DAE service bond.
- **DRDO RAC Advertisement 156 (2025):** included a Material Engineering / Materials Science / Metallurgical Engineering post requiring at least a First Class B.E./B.Tech. in Metallurgy and accepting GATE MT or XE, followed by interview. Future vacancies and exact criteria remain advertisement-dependent.
- **GATE 2027:** B.E./B.Tech. candidates must be in the third year or higher. A learner currently in Semester 4 should not treat GATE 2027 as an eligible attempt; re-check the rules for the next cycle.
- **UPSC ESE 2027:** exam categories are Civil, Mechanical, Electrical and Electronics & Telecommunication; there is no Metallurgical Engineering paper. The general engineering-degree entry rule does not make it a metallurgy-specific recruitment route. Service-specific requirements must be checked.
- **PSU recruitment:** GATE qualification does not guarantee a PSU job. Recruitment, accepted paper, degree nomenclature, CGPA threshold and selection stages vary by employer and cycle.

The BARC 2027 Employment News notification was consulted via a document mirror; the page links learners to BARC's official recruitment page and application portal for the authoritative live notice. All candidates must re-check the official advertisement before applying.

## Research project directions

The page offers three laptop-scale directions rather than promising publication:

- Quantitative phase-transformation kinetics using published datasets, physically justified JMAK/Avrami or alternative models, uncertainty and independent validation.
- Reproducible microstructure image analysis using openly available micrographs, segmentation and validated descriptors.
- Computational phase stability / materials-data modelling with careful dataset provenance and model comparison.

Tool links include pycalphad, Materials Project API, Matbench, ImageJ/Fiji and SciPy. The page warns that CALPHAD needs a suitable thermodynamic database and that Materials Project / Matbench are not substitutes for alloy-specific datasets.

## Validation

Completed exact-head validation:

- PR #461 Agent evidence, Metallurgy regression, TypeScript/Next.js static-export build, route verification and Cloudflare preview checks passed.
- The source regression included all existing ingestion, course, progress, cloud-sync and Degree Planner tests plus `npm run test:career-pathways`.
- Generated export PR #464 carried `metallurgy/career-pathways/index.html`; its `.source-commit` marker matched the exact Metallurgy source commit.
- PR #465 added a post-deploy route/content check for all four pathways, research project directions, recruitment facts and open tools.
- Cloudflare production run #49474619133 passed after #467 published the new cross-links; the updated production smoke verifies the page, both exact routes and the ownership explanation.
- After Study Path source/export merge, Cloudflare [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) passed all deployment, static-asset, Bookkeys iframe and production search checks on commit `356b6d9b`. The smoke reasserted Career Pathways and its links; it does not yet perform a direct GET assertion for `/metallurgy/study-path/`.
- Main's later CI-only PR #474 introduced the missing `LIMITLESS_AUTOMERGE_TOKEN` dependency. The five publisher source workflows passed their module tests/builds but failed during publish because `GH_TOKEN` was empty. Cloudflare run #49479115248 refused deployment at the Probability export-freshness gate; it uploaded nothing. The successful #494787 deployment remains live until fresh exports can be published.
- Issue #424 is closed after production CP/ICPC verification in run #49473570679.

Cross-discipline source/export validation for PRs #466 and #467 is complete:

- PR #466's exact-head Metallurgy regression verifies the Mathematics and Quant Trading links and explicit curriculum/progress ownership explanation.
- Site-wide Search Validation and the generated Metallurgy export PR #467 passed; the exported HTML contains both canonical links.
- Production run #49474619133 verified the deployed HTML contains both canonical links after export publication.

Remaining acceptance:

- Direct manual visual inspection of both Career Pathways and Study Path on desktop/mobile and dark/light themes remains outstanding; review pathway selectors, recruitment caveats, unit navigation, equations and linked course routes before treating the experience as visually accepted.
- The Mathematics and Quant Trading links are live and covered by the production smoke; no separate manual visual acceptance is implied by that route/content test.
- No existing course progress or Degree Planner record may be reset or altered.

## Integrated Metallurgy Study Path

Source PR [#469](https://github.com/guiltythreee/Limitless/pull/469) and generated export PR [#473](https://github.com/guiltythreee/Limitless/pull/473) are merged.

The route `/metallurgy/study-path/` sequences seven substantive units: atomic structure/crystals/defects; thermodynamics and phase equilibria; diffusion/kinetics/phase transformations; mechanical behaviour/testing/failure; extractive metallurgy/process engineering; characterisation/corrosion/advanced materials; and computational materials science. It supplies explanations, equations, worked reasoning, self-checks, prerequisites, deliverables and links to existing MT200/MT201/MT202/MT203/WO200 content.

The implementation reuses the existing Metallurgy Next.js app, shared header/theme/static exporter and course routes. It reads existing activity snapshots only; it does not create another progress key, learner-state store or database migration. Mathematical theory remains owned by Mathematics, and quantitative-finance applications remain in Quant Trading.

Validation:
- Source PR #469 exact-head regression/static build passed in [run #49477925507](https://github.com/guiltythreee/Limitless/actions/runs/49477925507).
- Merged-main Metallurgy regression, including `npm run test:study-path`, production build and static route verification passed on `c4f977a5` in [run #49478200059](https://github.com/guiltythreee/Limitless/actions/runs/49478200059).
- Export PR #473 published `metallurgy/study-path/index.html`, route metadata and updated nav with a `.source-commit` marker matching that source commit.
- Cloudflare [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) deployed successfully. The Study Path was included in the export; a direct production GET/content assertion remains to be added to a future production smoke.
## Files

- `metallurgy-source/app/study-path/page.tsx`
- `metallurgy-source/app/study-path/study-path.css`
- `metallurgy-source/scripts/test-study-path.mjs`
- `metallurgy-source/app/career-pathways/page.tsx`
- `metallurgy-source/app/career-pathways/career-pathways.css`
- `metallurgy-source/app/layout.tsx`
- `metallurgy-source/app/page.tsx`
- `metallurgy-source/app/degree-planner/page.tsx`
- `metallurgy-source/scripts/test-career-pathways.mjs`
- `metallurgy-source/package.json`
- `.github/workflows/test-metallurgy.yml`

## Related work

- Degree Planner source: PR #447; existing handoff `docs/METALLURGY_DEGREE_PLANNER_HANDOFF_2026-12-15.md`.
- CP/ICPC production follow-up: issue #424 is closed after the six lessons, route, controller and shared Competition persistence contract passed the production smoke.
