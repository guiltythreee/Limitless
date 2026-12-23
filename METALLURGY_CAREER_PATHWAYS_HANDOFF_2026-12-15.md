# Metallurgy Career Pathways Handoff — 2026-12-15

## Status

Source PR [#461](https://github.com/guiltythreee/Limitless/pull/461) delivered the Career Pathways route. Cross-discipline links were added by [PR #466](https://github.com/guiltythreee/Limitless/pull/466) and published by [PR #467](https://github.com/guiltythreee/Limitless/pull/467). Production-smoke PR [#465](https://github.com/guiltythreee/Limitless/pull/465), extended by #466, verifies the career route, four pathway options and canonical cross-links.

**Current main:** `8be31d9678ff7fe5f16fe59995eae9ba43623b09` (documentation/deploy-filter closeout PR #479 merged). **Current deployed application commit:** `356b6d9b5731073e9274646008df7bc52961e0f5`.

Cloudflare deployment [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) succeeded on `356b6d9b`. It passed five-export freshness, Bookkeys build/staging, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, Bookkeys production assets/iframe Playwright and production search smoke. That smoke verifies the Career Pathways content and the Mathematics/Quant Trading links in the deployed export.

The Metallurgy Study Path is a separate, complementary route, delivered by source PR [#469](https://github.com/guiltythreee/Limitless/pull/469), export PR [#473](https://github.com/guiltythreee/Limitless/pull/473) and handoff PR [#476](https://github.com/guiltythreee/Limitless/pull/476). See [Metallurgy Study Path handoff](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md); the Career Pathways page remains a career decision experience, not a curriculum replacement.

PR [#474](https://github.com/guiltythreee/Limitless/pull/474) later connected all five source/export publishers to the required repository secret `LIMITLESS_AUTOMERGE_TOKEN`. The secret is absent: each publisher passed its subject tests/build but failed at its final publish step with an empty `GH_TOKEN`. Subsequent Cloudflare runs [#49479115248](https://github.com/guiltythreee/Limitless/actions/runs/49479115248), [#49479726667](https://github.com/guiltythreee/Limitless/actions/runs/49479726667), [#49480017616](https://github.com/guiltythreee/Limitless/actions/runs/49480017616) and [#49480478179](https://github.com/guiltythreee/Limitless/actions/runs/49480478179) stopped at the Probability export-freshness check before uploading assets. The successful #494787 deployment remains live; later main commits, including Quant Trading Mathematics links from #475, are not yet confirmed in production.

PR [#478](https://github.com/guiltythreee/Limitless/pull/478) updated the academic audit handoff and tracker baseline; it did not change the Career Pathways implementation. PR [#479](https://github.com/guiltythreee/Limitless/pull/479) then reconciled the Metallurgy handoffs and added `docs/**` to Cloudflare `paths-ignore`; the docs-only merge did not trigger a Cloudflare deployment.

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
- Later Cloudflare [#49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) deployed the Study Path export and passed the same Career Pathways route/content/cross-link smoke.
- After PR #474, all five publishers passed subject build/test stages but failed publication because `LIMITLESS_AUTOMERGE_TOKEN` is not configured. Cloudflare deploys #49479115248, #49479726667, #49480017616 and #49480478179 all stopped at stale Probability export freshness; none uploaded assets. The last successful application deployment remains #49478700914 on `356b6d9b`.
- Issue #424 is closed after production CP/ICPC verification in run #49473570679.

Cross-discipline source/export validation for PRs #466 and #467 is complete:

- PR #466's exact-head Metallurgy regression verifies the Mathematics and Quant Trading links and explicit curriculum/progress ownership explanation.
- Site-wide Search Validation and the generated Metallurgy export PR #467 passed; the exported HTML contains both canonical links.
- Production run #49474619133 verified the deployed HTML contains both canonical links after export publication.

Remaining acceptance:

- Direct manual visual inspection of the Career Pathways page on desktop/mobile and dark/light themes remains outstanding; review selector behaviour, recruitment caveats and links before treating the interface as visually accepted. The Study Path has a separate manual visual and direct-route smoke checklist in the linked Study Path handoff.
- The Mathematics and Quant Trading links are live and covered by the production smoke; no separate manual visual acceptance is implied by that route/content test.
- No existing course progress or Degree Planner record may be reset or altered.

## Files

- `metallurgy-source/app/career-pathways/page.tsx`
- `metallurgy-source/app/career-pathways/career-pathways.css`
- `metallurgy-source/app/layout.tsx`
- `metallurgy-source/app/page.tsx`
- `metallurgy-source/app/degree-planner/page.tsx`
- `metallurgy-source/scripts/test-career-pathways.mjs`
- `metallurgy-source/package.json`
- `.github/workflows/test-metallurgy.yml`

## Related work

- Metallurgy Study Path source/export: PRs #469/#473; project handoff PR #476. See [Metallurgy Study Path handoff](METALLURGY_STUDY_PATH_HANDOFF_2026-12-15.md).

- Degree Planner source: PR #447; existing handoff `docs/METALLURGY_DEGREE_PLANNER_HANDOFF_2026-12-15.md`.
- CP/ICPC production follow-up: issue #424 is closed after the six lessons, route, controller and shared Competition persistence contract passed the production smoke.
