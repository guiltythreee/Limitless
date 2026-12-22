# Guesstimation section — handoff

**Date:** 2026-12-19  
**Original patch base:** `f7061f1`; recovered and reapplied onto current `main` `ae41f27249db8bedf18b87b3cf07d45adede950f` on 2026-12-20.  
**Branch:** `feat/guesstimation-section-recovered-20261220` (recovered source branch; PR #994)  
**Owner route:** `/guesstimation/` under Mathematics → Applied Mathematics (Branch 09)

## Learner outcome
A learner can estimate an unknown quantity by splitting it into factors, state the answer as a number with a typical error factor, check it by units, scale and a second route, and see how far off they were.

## Placement and reuse decision
- **Placement:** general theory, so it belongs in Mathematics (placement rule: a learner who never trades still needs it). Quant Trading only links to it.
- **Reuse decision: Borrow.** The Combinatorics architecture was reused unchanged: `lessons.mjs`, `figures.mjs`, `curriculum-data.mjs` (internal), `registration.ts`, taxonomy entry, Studies registration, catalogue and navigation generators, nav sync, content engine and search. No new curriculum engine, registry, progress store or build step.
- **Quant bridge:** one `guesstimation` area in `quant-trading/math-links.mjs`, referenced (purpose `recommended`) from `quant-interview-prep`. No Quant content was copied.
- Prior work inspected: no Guesstimation branch or PR existed; closed Math Trainer PRs on "estimation" concern unrelated rounding tolerance.

## Design record (outcome → teaching → practice)
| Outcome (observable) | Lesson | Core / canonical / mastery problems |
| --- | --- | --- |
| Write and multiply numbers in scientific notation; round to one digit; check units | powers-of-ten | pt-1, pt-2, pt-3 (seconds in a year), pt-4 |
| Decompose an unknown into a unit-consistent chain; use top-down and bottom-up | decomposition | de-1 (tea), de-2 (golf balls), de-3 |
| Choose rate, area or volume and convert units | rates-areas-volumes | rv-1 … rv-4 |
| Bound a quantity, take a geometric mean, express error as a ratio | bounds-and-error | be-1, be-2, be-3; be-4 is Challenge (piano tuners, not gating) |
| Size a market with a funnel, segments and a second route | market-sizing | ms-1 … ms-4 |
| Combine independent error factors and decide where to improve | estimation-under-uncertainty | eu-1 … eu-4 |

Each non-challenge problem states the anchors it needs, has three progressive hints, a full solution and one fresh variant (`variants.mjs`) offered after a solution is viewed. Reference answers are computed from the stated anchors, not from official statistics.

## Frameworks applied (what changed a decision)
- Constructive alignment (CMU Eberly): each outcome above has a lesson, worked examples and scored practice.
- How People Learn II: hints before solution, a fresh variant after a viewed solution, mixed problems in later lessons (ms-4, eu-4).
- CAST UDL: diagrams carry text labels and an `aria-label`; meaning is not colour-only.
- Not applied: LOCF/ABET/CS2023 were not used as syllabus sources; scope was set by the placement rule and standard estimation texts' common problem families (seconds in a year, golf balls, piano tuners, market sizing). **No edition-level reference audit was recorded; this is a gap.**

## Validation run (local, 2026-12-19)
Passed: `guesstimation/scoring.test.mjs` (23 problems, 22 variants, figures), taxonomy, mathematics hub, learner-facing boundary, quant-trading, reference-registrations, registry, curriculum-integrity, quality contract/dependencies, content-engine build/validate/test, content-registration validator, search-index build/test, academic navigation `--check`, nav sync `--check`.

## Not done (stated honestly)
- No independent subject-matter review and no cold-solvability review by a second person; answers were checked arithmetically only.
- Page not exercised in a real browser. The page script was run once in a simulated DOM (jsdom, scratch test not committed because the repo has no `package.json`): topic switching, input parsing, scoring bands, three hints, solution, one fresh variant per problem, challenge card and figures behaved as designed. Layout, theme colours, focus order and KaTeX rendering (including ₹) remain unverified.
- Scoring bands (1.5×, 3×, 10×) and the quadrature error model are editorial teaching choices, stated as such in the lessons.
- No persisted progress; no reward or Math Trainer integration.
- Full CI on the PR head and Cloudflare production were not run.
- Readiness is `partial`: six lessons, no assessment beyond scored practice.

## Manual first-use checklist (real browser)
1. Open `/guesstimation/`; all six lessons appear in the sidebar and the first lesson shows with its figure and maths rendered (no raw `\(` text).
2. Type `1.7e9`, `1,700,000,000` and `1.7 x 10^9` in a problem; each is accepted. Type `abc`; a plain message appears.
3. Use Hint three times, then Show solution; the Try a new version button appears once, and a second solution does not offer another.
4. Switch theme (dark/light) and confirm figures, input, buttons and hint boxes stay readable.
5. Narrow the window to phone width; the row of buttons wraps and nothing scrolls sideways.
6. Tab through a problem with the keyboard: input, Check, Hint, Show solution, Try a new version are reachable, and Enter in the input checks.
7. Open `/mathematics/` and `/quant-trading/` (Quant interview prep); the Guesstimation links resolve.

## Next actions
1. Independent review of every Core problem and solution.
2. Browser check of `/guesstimation/` in light and dark themes and on a narrow screen.
3. Decide whether to connect practice results to the existing progress/rewards contracts.


## Current-main recovery and curriculum evidence — 20 December 2026

- The seven-commit patch archive was extracted into the actual source files and reapplied on a fresh branch from current `main`; the original upload branch and patch archive were left untouched.
- The source-owned `GUESSTIMATION_COVERAGE` ledger in `guesstimation/curriculum-data.mjs` now maps all six published outcomes to their lesson, named worked examples, practice IDs and mastery evidence. `guesstimation/scoring.test.mjs` checks that every published lesson is represented and every referenced problem exists.
- The Studies registration now exposes the six published topics and their lesson records, following the existing Combinatorics registration contract. Internal/unpublished outline topics remain excluded.
- Two ambiguous division expressions in the book-sizing and golf-ball worked solutions were parenthesised so the arithmetic reads unambiguously. The crowd-density example now labels its density as an illustrative calculation and explicitly avoids presenting it as a safe-capacity standard.
- Reference basis: Weinstein and Adam, *Guesstimation: Solving the World's Problems on the Back of a Cocktail Napkin* (Princeton University Press, 2008; publisher overview describes order-of-magnitude estimation, decomposition into manageable quantities, multiple solution paths and hints); Sanjoy Mahajan, *Street-Fighting Mathematics* (MIT Press, 2010; MIT OpenCourseWare materials cover dimensional analysis, easy cases, lumping, pictorial reasoning, successive approximation and analogy). These references informed scope and methods; no textbook problem wording or solutions were copied. See [Princeton University Press](https://press.princeton.edu/books/ebook/9781400824441/guesstimation-0), [MIT Press](https://mitpress.mit.edu/9780262514293/street-fighting-mathematics/) and [MIT OpenCourseWare](https://www.ocw.mit.edu/courses/18-098-street-fighting-mathematics-january-iap-2008/resources/mit18_098iap08_text_pdf/).
- Framework application: constructive alignment (CMU Eberly) is implemented through the outcome-to-lesson/example/practice ledger; *How People Learn II* informs staged hints, retrieval and fresh variants; CAST UDL informs text-labelled, aria-labelled diagrams and non-colour-only meaning. UGC LOCF, ABET and CS2023 are not claimed as accreditation or as universal subject syllabi.
- Automated validation and browser checks have not yet run against this recovered exact head. The earlier 2026-12-19 local results remain historical and are not current CI evidence. No independent subject-matter/cold-solvability review or real-browser accessibility/theme review is claimed.
- Curriculum readiness remains `partial`; the page has six lessons and 23 scored problems (22 non-challenge variants). Practice progress is not persisted or connected to rewards/Math Trainer.


## Exact-head integration follow-up — 20 December 2026

- The outcome ledger's worked-example labels are now checked against the actual lesson HTML by `guesstimation/scoring.test.mjs`, in addition to checking every lesson, practice ID and mastery ID.
- `docs/PARITY.md` was regenerated from the updated 15-course Studies catalogue. Its contents were independently compared with the output of the repository generator logic and matched byte-for-byte.
- PR #994's evidence sections were corrected to the repository's required headings and fields after the first evidence-gate run rejected the initial format.
- The first Site navigation run found the stale capability matrix; that generated-file defect is corrected. Current-head CI still needs to rerun after these follow-up commits. No pass is claimed until it does.


## Published-topic boundary correction — 20 December 2026

- The first Content Processing Engine run caught a real boundary regression: the registration imported the internal `GUESSTIMATION_TOPICS` outline directly, which the learner-facing curriculum boundary test correctly rejects.
- Added `guesstimation/published-topics.mjs`, which derives published topic IDs from actual `LESSONS` and requires metadata for every published lesson. The Studies registration now consumes this explicit published-topic list; internal stages/coverage remain outside the learner page and registration.
- Extended the boundary test to assert that published topic IDs exactly match the six actual lessons and that both topic and lesson records are registered. This keeps the course catalogue accurate without exposing internal stage outlines.
