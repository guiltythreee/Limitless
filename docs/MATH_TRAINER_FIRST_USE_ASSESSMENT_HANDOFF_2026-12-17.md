# Maths Trainer first-use assessment — handoff

**Date:** 2026-12-17 (IST)  
**Issue:** [#572 — Build evidence-based adaptive training for Maths Trainer](https://github.com/guiltythreee/Limitless/issues/572)  
**Repository:** `guiltythreee/Limitless`  
**Status:** First-use screening PR #622 and calibrated learner evidence PR #640 are both merged. Current main `282a25c481496880832830f906c8a78c847cc2dd` includes the documentation reconciliation; deployed application commit `526ba3fb79c8f69759672c58f9ef13f189d52915` passed Cloudflare run #50071865448.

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
- The calibrated learner evidence model was added separately in [PR #640](https://github.com/guiltythreee/Limitless/pull/640); it consumes Phase 1 attempt metadata and leaves this assessment flow, `assessment.js`, storage keys and scored-run streams intact.
- The latest Cloudflare deployment after PR #640, [#50071865448](https://github.com/guiltythreee/Limitless/actions/runs/50071865448), passed all production checks on application commit `526ba3fb79c8f69759672c58f9ef13f189d52915`.
- Manual browser interaction, responsive-layout and accessibility review were explicitly waived by the owner for this delivery. They were not performed and are not claimed as automated coverage.

## Reconciliation and preservation

Phase 1 remains the owner of evidence metadata and conservative weakness safeguards. PR #622 adds the first-use flow on top of those contracts; PR #640 adds a read-only calibrated evidence API without replacing the assessment flow or adding persistence. The original assessment branches remain preserved as recovery sources. No existing progress key or learner record was deleted or migrated. Adaptive planning and delayed-retention progression remain separate future phases.

PR #647 (open) adds an optional response-level evidence array to newly completed confirmation summaries so the calibrated learner model can combine those independent responses with later training attempts. This is additive: old imported summaries without response rows remain valid and are not reverse-engineered into synthetic outcomes. The planner itself is separate from this assessment flow and does not change its screening/confirmation thresholds.
