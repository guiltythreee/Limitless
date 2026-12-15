# Metallurgy Career Pathways Handoff — 2026-12-15

## Status

Source PR [#461](https://github.com/guiltythreee/Limitless/pull/461) merged the Career Pathways route. Generated export PR [#464](https://github.com/guiltythreee/Limitless/pull/464) published it, and production-smoke PR [#465](https://github.com/guiltythreee/Limitless/pull/465) added live route/content assertions.

Current deployed main: \`8094778bdb8922dbd08ea6a136d420b4316f3555\`.

Production deployment [#49473623288](https://github.com/guiltythreee/Limitless/actions/runs/49473623288) succeeded. Its post-deploy smoke verified the Career Pathways route and content alongside the CP/ICPC route/search assertions, five-export freshness, Bookkeys iframe and the full site registry/navigation checks.

Follow-up PR [#466](https://github.com/guiltythreee/Limitless/pull/466) adds direct links to the canonical Mathematics and Quant Trading sections and extends the source/production tests. Those two links are not in the current production export until #466 and its generated-export refresh merge.

## User outcome

The learner can compare four realistic routes from NITK Metallurgical and Materials Engineering:

1. DAE / BARC Scientific Officer through OCES or DGFS.
2. DRDO Scientist B in materials/metallurgy when a matching RAC vacancy is advertised.
3. PSU and core-industry roles in steel, non-ferrous, mining/mineral processing, production, quality, corrosion and reliability.
4. M.Tech./M.S./PhD research, with computational materials science as the mathematics-heavy specialization.

The route selector displays entry mechanisms, selection constraints, relevant NITK course codes, skills, a preparation sequence and official links. Supporting sections map course foundations, laptop-scale research project directions, semester-4-onward milestones, current eligibility facts and open computational tools.

## Architecture and reuse decision

**Decision: Build a bounded career-guidance experience; borrow the existing Metallurgy shell and design system.**

- Reuses the existing Next.js Metallurgy source app, shared \`SiteHeader\`, \`loadTheme\` / \`saveTheme\`, semester layout, course catalogue, and Degree Planner link.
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
- The source regression included all existing ingestion, course, progress, cloud-sync and Degree Planner tests plus \`npm run test:career-pathways\`.
- Generated export PR #464 carried \`metallurgy/career-pathways/index.html\`; its \`.source-commit\` marker matched the exact Metallurgy source commit.
- PR #465 added a post-deploy route/content check for all four pathways, research project directions, recruitment facts and open tools.
- Cloudflare production run #49473623288 passed. The Career Pathways route and its expected content were reachable in production.
- Issue #424 is closed after production CP/ICPC verification in run #49473570679.

Follow-up validation for PR #466:

- Exact-head source regression verifies the Mathematics and Quant Trading route links and the explicit curriculum/progress ownership explanation.
- Site-wide Search Validation syntax-checks the extended production smoke.
- After #466 merges, regenerate the Metallurgy export, publish it through a narrow generated-export PR and verify both cross-links in a new Cloudflare production run.

Remaining acceptance:

- Direct manual desktop/mobile and dark/light visual inspection of the Career Pathways page.
- Confirm the cross-links added by #466 after their export is deployed.
- No existing course progress or Degree Planner record may be reset or altered.

## Files

- \`metallurgy-source/app/career-pathways/page.tsx\`
- \`metallurgy-source/app/career-pathways/career-pathways.css\`
- \`metallurgy-source/app/layout.tsx\`
- \`metallurgy-source/app/page.tsx\`
- \`metallurgy-source/app/degree-planner/page.tsx\`
- \`metallurgy-source/scripts/test-career-pathways.mjs\`
- \`metallurgy-source/package.json\`
- \`.github/workflows/test-metallurgy.yml\`

## Related work

- Degree Planner source: PR #447; existing handoff \`docs/METALLURGY_DEGREE_PLANNER_HANDOFF_2026-12-15.md\`.
- CP/ICPC production follow-up: issue #424 is closed after the six lessons, route, controller and shared Competition persistence contract passed the production smoke.
