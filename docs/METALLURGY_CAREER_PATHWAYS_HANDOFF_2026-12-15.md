# Metallurgy Career Pathways Handoff — 2026-12-15

## Status

Implementation branch: \`metallurgy/career-pathways-2026-12-15\`

Base: \`fd9c12f8b7ed44cc7dbe47fcc3757d23b4f2bc11\` (main after generated-export refreshes #455–#459).

This is a new user-facing Career Pathways route inside the existing Metallurgy application. It is not merged or deployed until its exact-head checks, static export and Cloudflare production workflow pass.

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

Added \`npm run test:career-pathways\` to check route content, recruitment thresholds, accessibility state, source-resource links, the non-invented semester placement rule and the static-export route. The Metallurgy regression workflow runs this test and asserts \`out/career-pathways/index.html\`.

Required exact-head evidence before merge:
- Agent PR evidence.
- Metallurgy regression workflow: all existing ingestion, course, progress, cloud-sync, degree-planner tests plus the new career-pathways test.
- TypeScript / Next.js production static-export build.
- Static export contains the career-pathways route.
- Cloudflare preview build.

Required post-merge acceptance:
- Production route opens from the Metallurgy programme and Degree Planner on desktop and mobile.
- Dark and light themes remain consistent.
- All four pathway selectors and official links work.
- The BARC/GATE/DRDO/ESE caveats are readable at mobile widths.
- No existing course progress or Degree Planner record is reset or altered.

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
- Latest CP/ICPC production follow-up: issue #424 remains open until the latest main deployment and direct CP route/search verification pass.
