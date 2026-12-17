# Maths Trainer first-use assessment — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**Repository:** `guiltythreee/Limitless`  
**Status:** Phase 2 merged and included in the successful Cloudflare production deployment.

## User outcome

A learner can start an untimed baseline check-in from the Math Trainer menu, answer or skip screening questions, pause and resume, review observations, and explicitly complete targeted confirmation for possible gaps. This is separate from scored runs and rewards.

## Reuse decision

**Borrow and extend.** The existing `tools/math/engine.js` generator and `skill-taxonomy.js` taxonomy remain the owners of question generation and skill identity. The existing `storage.js` adapter remains the sole persistence owner; the assessment uses two additive keys. The existing `game.js` screen/navigation and `index.html` entry point own the interaction. No second generator, learner model, or storage abstraction is introduced. The local architecture already supplies the required generator, taxonomy and persistence boundaries.

## Diagnostic safeguards

- Screening covers 18 taxonomy skills. A single wrong response is only an observation and creates a confirmation candidate; it is never a weakness diagnosis.
- Confirmation requires three independent responses to three distinct prompt fingerprints.
- A provisional concern requires at least two incorrect responses across at least two distinct question families.
- Two or more correct responses with no more than one miss produce “no concern observed”, not a mastery claim.
- Same-family-only, repeated-prompt, assisted, mixed, or incomplete evidence remains inconclusive.
- Skips are recorded as unmeasured, not wrong. Unparseable input is not recorded.
- Inconclusive skills remain eligible for a later explicit confirmation.

## Data and compatibility

- Adds `limitless.math.v1.assessments` and `limitless.math.v1.assessmentDraft`.
- Assessment attempts are not written into ordinary run attempts, coach statistics, XP, rank, streaks, or rewards.
- Progress export/import includes completed assessment history and the unfinished draft additively; importing a draft preserves a newer local draft.
- No account, Supabase, or server-side schema is changed.

## Merge and validation

- **PR:** [#622](https://github.com/guiltythreee/Limitless/pull/622), merged to `main` as `0a9e8d2f60f79abf930ab7ebdb36602c379e58bb`.
- **Exact PR head:** `00e96ecbdf158f6799f7626cead83d4b64c7c825`.
- **CI:** all seven associated PR workflow runs passed: Maths Trainer Regression Tests, both Agent PR evidence gate runs, Site navigation contract, Content Processing Engine and both Engineering Backlog sync runs.
- **Cloudflare:** initial run [#50069509074](https://github.com/guiltythreee/Limitless/actions/runs/50069509074) stopped safely because the Probability export was stale. The normal publisher merged Probability export PR #608. Subsequent deployment [#50071275926](https://github.com/guiltythreee/Limitless/actions/runs/50071275926) passed on main `f4d36c07ce3a8bde10fb2d6fa4e81b55aeba7327`.
- The successful deploy passed all five export-freshness checks, Bookkeys build/staging, content registry/routes, Studies/navigation, search compatibility, Worker/static assets, Bookkeys production routes, Open Source tooling assets, Bookkeys production iframe browser test and production search-index verification.
- Wrangler serves root static assets via the Worker. The deployed asset tree includes `tools/math/index.html` and `tools/math/assessment.js`.
- Manual browser interaction, responsive-layout and accessibility review were explicitly waived by the owner for this delivery. They were not performed and are not claimed as automated coverage.

## Reconciliation and preservation

Phase 1 remains the owner of evidence metadata and conservative weakness safeguards. Phase 2 adds the first-use flow on top of those contracts. The original assessment branches remain preserved as recovery sources. No existing progress key or learner record was deleted or migrated.
