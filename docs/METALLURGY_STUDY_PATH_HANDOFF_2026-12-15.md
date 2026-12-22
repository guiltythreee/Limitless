# Metallurgy Study Path — handoff (15 December 2026)

## User outcome

A guided Metallurgical and Materials Engineering learning programme now exists in Limitless, separate from the CGPA Degree Planner and separate from the Career Pathways page.

**Production route:** https://limitless.beyondthelimits.workers.dev/metallurgy/study-path/

**Source of truth:** `metallurgy-source/app/study-path/page.tsx` and `metallurgy-source/app/study-path/study-path.css`.

## Learning architecture

The route is a cross-course curriculum layer, not a new course engine. It sequences the existing native courses, provides missing cross-course teaching explanations, points to supplemental open learning resources, and reads existing activity records without creating or rewriting learner progress data.

The seven study units are:

1. **Atomic structure, crystals and defects** — bonding, BCC/FCC/HCP, point/line/planar defects, dislocation motion and strengthening. Equations include Hall–Petch and resolved shear stress. Strong native MT202 lesson coverage exists across bonding, crystal structures, defects, deformation and strengthening.
2. **Thermodynamics and phase equilibria** — Gibbs energy, chemical potential, phase stability, phase diagrams, lever rule and Gibbs phase rule. MT201 supplies a 17-chapter/379-question bank, but does not yet have native theory lessons. The study-path explanation and linked open lectures bridge that gap for now.
3. **Diffusion, kinetics and phase transformations** — Arrhenius diffusivity, Fick's laws, nucleation/growth, JMAK/Avrami and heat-treatment/phase-transformation concepts. Links existing MT202 solidification/diffusion and MT201 kinetics materials.
4. **Mechanical behaviour, testing and failure** — engineering/true stress, tensile response, yielding, fatigue, creep, fracture and evidence-based failure analysis. Links MT200, WO200 and relevant MT202 material.
5. **Extractive metallurgy and process engineering** — beneficiation; pyrometallurgy, hydrometallurgy and electrometallurgy; ironmaking/steelmaking routes; secondary refining; continuous casting; transport phenomena; heat/mass balances and process/environmental trade-offs.
6. **Characterisation, corrosion and advanced materials** — optical/SEM/TEM, EDS, XRD, Bragg's law, corrosion, electrochemical degradation, polymers, ceramics, composites, coatings and measurement uncertainty. Links MT202/MT203 where native material exists.
7. **Computational materials science** — physical baselines, numerical models, CALPHAD, finite-element/phase-field methods, scientific Python, material-property datasets, validation, uncertainty and leakage control.

Each unit contains a physical question, why it matters, native-course coverage note, prerequisite statement, core explanatory lesson, governing equations where relevant, worked reasoning, self-check questions, course/resource links and a practical study output.

## Learning alongside Quant Trading

Mathematical theory stays in the canonical Mathematics section. The Metallurgy path has a crosswalk showing how to apply shared tools to materials problems:

- Calculus and ODE/PDE → diffusion, heat transfer, mass transport and transformation kinetics.
- Linear algebra and numerical methods → stress transformations, phase-equilibrium calculations and finite-element/phase-field methods.
- Probability and statistics → experimental scatter, uncertainty, reliability, fatigue and process control.
- Optimization → alloy composition, heat-treatment schedules and energy/yield/quality trade-offs.
- Scientific programming → material-data pipelines, numerical solvers and reproducible microscopy analysis.

Quant Trading remains its own pathway. Shared mathematical foundations are linked, not copied; Metallurgy uses different physical models, datasets and validation criteria.

## Existing course and progress ownership

- MT202 remains the strongest native physical-metallurgy theory route.
- MT201 remains a question-bank/practice route until native thermodynamics theory lessons are authored.
- MT200, WO200 and MT203 remain their respective subject owners.
- The study path reads `METALLURGY_STUDIES_REGISTRATION.readProgress()` and uses only IDs present in its existing registration. It adds no new local/cloud storage key, progress schema, course registry, Supabase table or learner-data migration.
- The displayed signal means recorded practice activity, not proven lesson completion or mastery.

## Curriculum-source limitations

The supplied NITK programme structure is a course/catalogue and credit listing; it does not assign all courses to Semesters 4–8. The study path is therefore ordered by prerequisites and learning dependencies, not by invented semester allocations. Students must follow their actual IRIS registration and batch regulations for semester scheduling and CGPA policy.

The page explicitly distinguishes native Limitless lessons, practice-only banks, and NITK courses/topics that are not yet separate native course routes. NPTEL and software/data links are supplemental study resources, not substitutes for NITK lectures, labs or official assessments.

## Key implementation files

- `metallurgy-source/app/study-path/page.tsx` — seven-unit curriculum and UI.
- `metallurgy-source/app/study-path/study-path.css` — responsive desktop/mobile styling on the existing Metallurgy theme.
- `metallurgy-source/scripts/test-study-path.mjs` — curriculum, resource, course-route, canonical-ownership, registration-ID and static-export tests.
- `metallurgy-source/app/page.tsx` — programme hub entry point.
- `metallurgy-source/app/career-pathways/page.tsx` — navigation to study path.
- `metallurgy-source/app/degree-planner/page.tsx` — navigation to study path.
- `metallurgy-source/app/layout.tsx` — stylesheet load.
- `metallurgy-source/package.json` — `test:study-path`.
- `.github/workflows/test-metallurgy.yml` — runs the study-path regression and requires `out/study-path/index.html`.

## Current release blocker

The last successful deployed application commit is `356b6d9b` (Cloudflare run #49478700914 attempt 2). Main is now `8be31d96`; it includes later CI/publisher changes, Quant Trading source changes and documentation/deploy-filter closeout, but has not been redeployed. The blocker is the missing repository Actions secret `LIMITLESS_AUTOMERGE_TOKEN`, documented in [`docs/PR_AUTOMATION.md`](PR_AUTOMATION.md). The five source publishers completed their tests/builds but failed to create/update export PRs because the secret was empty. Cloudflare freshness checks then correctly blocked deployment on stale Probability output.

Owner action: create a fine-grained PAT scoped to `guiltythreee/Limitless` with Contents read/write, Pull requests read/write, Checks read and Commit statuses read; save it under Actions secrets as `LIMITLESS_AUTOMERGE_TOKEN`. Then rerun all five publishers, merge only validated generated exports and require a fresh successful Cloudflare deploy. Do not bypass the export freshness gate.
## Validation and publication

- Source PR [#469](https://github.com/guiltythreee/Limitless/pull/469) merged as `c4f977a5a44e28940113930643b7e95d7a0cb43a`.
- Exact source and static-export validation: [Metallurgy Regression run #49477925507](https://github.com/guiltythreee/Limitless/actions/runs/49477925507) passed the full suite including the new study-path checks and production static build. Related question-quality, shared study-engine, Site navigation and P6 contract checks passed.
- Main-push source validation and generated export staging: [run #49478200059](https://github.com/guiltythreee/Limitless/actions/runs/49478200059) passed and generated the static export.
- Export PR [#473](https://github.com/guiltythreee/Limitless/pull/473) merged as `356b6d9b5731073e9274646008df7bc52961e0f5`. It publishes the generated `metallurgy/study-path/index.html`, route data and required static chunks/CSS.
- Cloudflare production deploy: [run #49478700914 attempt 2](https://github.com/guiltythreee/Limitless/actions/runs/49478700914) passed on application commit `356b6d9b5731073e9274646008df7bc52961e0f5`. It passed the five-export freshness gate, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, deployed Bookkeys assets, production iframe Playwright and search-index checks. The first deployment attempt hit a transient 404 in the Bookkeys CSS asset verifier; the retry passed without a source/data change.
- Cloudflare Worker version deployed: `8de316b1-9636-45fb-9ea3-6e1aec790c56`.
- Current main advanced to `8be31d9678ff7fe5f16fe59995eae9ba43623b09` through publisher/auto-merge wiring #474, Quant Trading cross-links #475, handoff reconciliation #476/#478 and documentation/deploy-trigger closeout #479. The application changes after `356b6d9b` have not been deployed.
- After #474, the five publisher jobs passed their Metallurgy/Probability/Statistics/Logical Reasoning/Linear Algebra build and regression stages but failed publication because `LIMITLESS_AUTOMERGE_TOKEN` is not configured. Cloudflare deploys #49479115248, #49479726667, #49480017616 and #49480478179 stopped at the export-freshness gate (Probability stale) before upload. The deployed application at `356b6d9b` remains live.
- The current production test suite does not include a direct HTTP GET/content assertion for `/metallurgy/study-path/`. The route is present in the merged static export, passed the source export assertion, and was included in #49478700914; this direct production check is still outstanding. The web fetch and direct network checks available in this session could not access the Cloudflare Worker URL, so that route has not been independently fetched here.

## Remaining acceptance and next steps

1. Add a direct production GET/content smoke for `/metallurgy/study-path/`, then manually inspect the live route at desktop/mobile widths and light/dark themes, including long equations/paragraphs and all seven unit accordions.
2. The study route's content is a guided first version. Expand the canonical native course teaching content rather than turning this overview into a competing course platform. Highest-value content gap: build native MT201 thermodynamics/phase-equilibria theory; then deepen transport/process metallurgy, heat treatment/phase transformations, and characterisation/corrosion courses according to the NITK catalogue and course ownership.
3. Convert each unit's self-checks into assessed practice only after matching the existing Metallurgy question-quality standard and linking questions to the canonical course/topic records.
4. If account-wide progress or explicit mastery is required, extend the shared study contract deliberately; do not infer completion from practice activity or add an independent progress key.

## Preservation

No existing course question IDs/content, degree-planner records, career-pathway records, learning-progress records, cloud-sync keys, local storage or Supabase rows were deleted, reset or migrated by this feature. The page only reads the existing activity snapshots.
