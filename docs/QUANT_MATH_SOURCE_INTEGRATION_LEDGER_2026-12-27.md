# Quant-mathematics source integration ledger

**Updated:** 2026-12-27  
**Purpose:** Coordinate the seven-repository quant-mathematics source programme with the existing Limitless Mathematics content and question-bank work. This is an internal engineering/audit record, not learner-facing curriculum or a study plan.

## Governing decision

The repositories are sources for improving the existing Mathematics curriculum, not a second curriculum and not a bulk-import target. Integrate material into the canonical subject owner that teaches the underlying mathematics. Keep financial-market conventions, trading interpretation, model use and trading-specific exercises in Quant Trading.

The active Mathematics lesson/question-bank work continues in parallel. Repository integration must enrich and reconcile with that work; it must not replace, reset, duplicate, or silently overwrite it.

## Existing work that must be preserved and reconciled

| Workstream | Current owner / PR | Integration rule |
|---|---|---|
| Probability Chapter 1 entry/progress | `probability-source/`, draft PR [#1582](https://github.com/guiltythreee/Limitless/pull/1582) | Preserve the chapter-entry and All Questions progress fixes; source-content work must not regress them. |
| Probability Chapter 2 question batch | `probability-source/`, draft PR [#1589](https://github.com/guiltythreee/Limitless/pull/1589) | Preserve the new conditional-probability/Bayes practice and IDs; deduplicate any source-inspired additions against this batch. |
| Probability curated expansion | `probability-source/`, draft PR [#1558](https://github.com/guiltythreee/Limitless/pull/1558) | Preserve the isolated curated content slice and its answer validation. |
| Probability broad curation and standard | `probability-source/`, draft PR [#1542](https://github.com/guiltythreee/Limitless/pull/1542) | Treat its curated bank, stable IDs, lesson work and independent answer checks as a major working baseline, but reconcile against #1558, #1582 and #1589 before calling any branch canonical. Do not bulk-add duplicate questions or edit these branches without refreshing their heads and bases. |
| Combinatorics | `combinatorics/`, draft PR [#1618](https://github.com/guiltythreee/Limitless/pull/1618) | Continue the independent lesson/problem audit. Source integration may add genuinely missing mathematical coverage, but must preserve lesson/question IDs and not count Probability's combinatorial examples as a replacement for this subject. |
| Stochastic Processes / Calculus | Draft research and lesson evidence in [#1557](https://github.com/guiltythreee/Limitless/pull/1557) | Convert independently checked drafts into the canonical Mathematics owner only after confirming taxonomy/registration and existing route work. Reuse existing Probability foundations by linking stable lesson IDs; do not duplicate Brownian motion, martingale or change-of-measure introductions. |
| Mathematics-wide content standard and roadmap removal | [#1604](https://github.com/guiltythreee/Limitless/pull/1604) | Preserve the mandatory standard and no-learner-roadmap rule. Reconcile with the latest main/PR head before touching shared taxonomy or registration. |
| Calculus content/figures | `calculus/`, draft PR [#1180](https://github.com/guiltythreee/Limitless/pull/1180) | Keep the existing Calculus lesson/figure work intact; source integration must be additive and mathematically scoped, not a competing course rewrite. |
| Linear Algebra | `linear-algebra-source/`, first source-integration batch in draft PR [#1619](https://github.com/guiltythreee/Limitless/pull/1619) | Existing 30 lesson IDs and coverage areas remain canonical. The coverage ledger currently marks all 14 areas starter; deepen the existing owners rather than create duplicate linear-algebra courses. PR #1619 adds conditioning-versus-stability teaching and a worked residual/forward-error example to the existing `lu-elementary` lesson; exact-head CI is pending. |
| Statistics | `statistics-source/` | Preserve the current canonical Statistics source and reconcile its active work before adding material. Distinguish mathematical-statistics foundations from Quant Trading's applied data diagnostics. |
| Quant Trading | `quant-trading/` | Keep finance-facing applications here; link to Mathematics for reusable theory rather than reproducing entire academic lessons. |

PR heads and branch bases are snapshots, not a substitute for refreshing exact current heads before each code change. No PR is implicitly approved for merge or production publication by this ledger.

## Seven-repository disposition and destinations

| Repository | Licence / reuse status from pinned audit | Canonical destinations | Integration disposition |
|---|---|---|---|
| [zcoderz/quant-finance-practice-and-theory](https://github.com/zcoderz/quant-finance-practice-and-theory) | MIT; retain licence and attribution notices for any copied/adapted expressive material | Probability; Stochastic Processes / Stochastic Calculus; Mathematical Finance foundations; Quant Trading for pricing applications | Primary deep-theory reference. Adapt and, where useful, copy licence-permitted explanations/examples after independent derivation and correctness review. Its stochastic-integration, Itô, martingale, Girsanov and pricing chapters are priority source families. |
| [FerCorcuera/mit-quant-finance](https://github.com/FerCorcuera/mit-quant-finance) | No licence found in pinned audit; reference-only absent permission | Probability, Statistics, Linear Algebra/Optimization and computational-finance demonstrations | Use only as a topic/approach reference. Do not copy text, notebook code, figures or assignments without permission. Independently recreate any useful demonstration. |
| [muntazirabidi/quant-finance](https://github.com/muntazirabidi/quant-finance) | No licence found; reference-only absent permission | Probability and mathematical-statistics coverage audit | Low-trust breadth index only. The inspected Brownian zero-count/intersection note contains major errors and is rejected. Do not reuse its expressive content or mathematical claims. |
| [shreejitverma/The-Quant-Prep](https://github.com/shreejitverma/The-Quant-Prep) | MIT; retain licence and attribution notices for any copied/adapted expressive material | Probability, Statistics, Linear Algebra, Optimization, Stochastic Calculus; Quant Trading for market making, derivatives and role-specific applications | Primary breadth/syllabus cross-check and permitted source for carefully selected explanations/examples/problem structures. Verify each source file and solution independently; do not import card volume or its self-tracking structure. |
| [patrick-t98/quantitative-finance-notebooks](https://github.com/patrick-t98/quantitative-finance-notebooks) | AGPL-3.0; no code/notebook copying in the current plan; any future reuse requires explicit compatibility review | Probability, Statistics, Stochastic Processes and Numerical Methods | Computational-example discovery and independent numerical cross-check only. Write original Limitless explanations and code unless a deliberate AGPL reuse decision is made. |
| [cwzx/mqf](https://github.com/cwzx/mqf) | No licence found; reference-only absent permission | Linear Algebra, Numerical Methods, Statistics and computational finance | Historical implementation lead only. Do not copy code or text. Its age and work-in-progress status make it unsuitable as a correctness authority. |
| [Carlos-CaMa/Quant_Finance_Notebooks](https://github.com/Carlos-CaMa/Quant_Finance_Notebooks) | AGPL-3.0; no notebook/code copying in the current plan; review compatibility before any future reuse | Numerical Methods, Stochastic Processes, PDEs, derivatives, calibration and portfolio applications | Advanced computational gap reference. Re-derive theory and create original implementations; keep finance-specific pricing/calibration applications in Quant Trading. |

## Integration rules for every subject batch

1. **Start from the live owner.** Fetch the current main and active PR heads, inspect canonical lessons, question banks, stable IDs, tests and coverage metadata. Do not assume an older audit snapshot is current.
2. **Classify each source item.** Record exact repository, pinned commit, path, licence, source kind (theorem, explanation, worked example, exercise, code, figure), intended Limitless owner, and whether it is copy-permitted, reference-only, or rejected.
3. **Check placement before authoring.** General mathematics goes into its canonical Mathematics subject. Quant Trading retains market-specific conventions, pricing interpretation, trading constraints, backtest validation and market-facing exercises. Split mixed material at that boundary.
4. **Use permitted copying correctly.** MIT material may be copied/adapted only with the required copyright and licence notices and clear attribution. AGPL material is not copied by default; obtain an explicit compatibility decision first. No-licence material is not copied absent permission. Public availability is not a licence.
5. **Verify independently.** Re-derive claims, state hypotheses and edge cases, solve exercises independently, check numerical values, and test code. Reject false source claims rather than patching them cosmetically. A simulation is evidence about an implementation, not a proof.
6. **Reconcile question banks.** Preserve current IDs, learner progress, grading and source-owned schemas. Deduplicate by mathematical task, not merely by wording. Add or replace questions only when they improve distinct cognitive demand and coverage; remove weak items rather than padding the bank.
7. **Keep one canonical explanation.** Where Probability already teaches a foundation, a later course links back and teaches only the genuinely new continuous-time or advanced layer. Quant Trading links to the academic owner and teaches the financial application.
8. **Validate the exact resulting head.** Run the owning subject tests, independent answer checks, build, navigation/search, guideline and relevant shared-engine checks. Record passed, failed, skipped and unrun checks separately. Keep work in draft PRs until evidence is complete.
9. **Do not publish by implication.** No merge, taxonomy activation, assessment migration, learner-progress migration or production deployment without the appropriate explicit authorization and completed acceptance.

## Subject-level integration queue

| Subject owner | Source families to compare | Required integration outcome |
|---|---|---|
| Probability | Zcoderz; The Quant Prep; FerCorcuera and muntazirabidi as reference-only checks; Patrick notebooks as computational reference | Reconcile source coverage with the active Probability bank and its 63 lesson IDs. Keep the current curation/cold-solve work intact; integrate only missing derivations, assumptions, counterexamples and distinct reasoning tasks. |
| Combinatorics | The Quant Prep breadth index; relevant counting/probability material in permitted Zcoderz chapters | Continue the active Combinatorics audit. Do not import interview-puzzle volume or duplicate Probability counting questions. Add source-informed material only where it improves the canonical discrete-mathematics treatment. |
| Linear Algebra | The Quant Prep; Zcoderz where relevant; FerCorcuera and cwzx as reference-only computational leads | Deepen the existing 14 coverage areas and 30 lesson IDs. First batch: add conditioning-versus-stability, backward-error interpretation, residual limitations and structure-aware solver selection to `lu-elementary` in draft PR #1619. Next compare PCA/covariance, least-squares and SVD content for genuine gaps; do not duplicate already-taught material. |
| Statistics | The Quant Prep; Zcoderz probability/statistics foundations; FerCorcuera/P​​atrick as reference-only computational leads | Audit mathematical statistics, inference, asymptotics, dependence, resampling and tail methods against the canonical Statistics lessons. Keep financial-data diagnostics and backtest integrity in Quant Trading. |
| Calculus / Optimization | The Quant Prep; Zcoderz where theorem-level analysis is relevant | Compare existing Calculus coverage and identify the canonical Mathematics owner for general optimization before adding content. Keep portfolio objectives and trading constraints in Quant Trading. |
| Stochastic Processes / Stochastic Calculus | Zcoderz; The Quant Prep; Patrick and Carlos-CaMa as computational references | Build the missing continuous-time theory on existing Probability foundations: Itô integral/isometry, Itô formula, SDE solution concepts, continuous-time martingales, Girsanov and theorem conditions. The current draft work is not yet a registered/published course. |
| Numerical Methods / Computational Finance | Zcoderz; The Quant Prep; Patrick and Carlos-CaMa; cwzx as reference-only implementation lead | Establish canonical mathematical methods and error/convergence analysis first; use original, tested implementations. Keep pricing/calibration/market-specific implementations in Quant Trading. |
| Quant Trading | All relevant sources, with the licence constraints above | Retain market-making, derivatives, pricing/hedging, portfolio/risk, calibration, microstructure and backtest applications. Replace duplicated general theory only after a complete canonical Mathematics lesson exists and the cross-link is verified. |

## Completion reporting

Do not report “the seven repositories have been integrated” merely because they have been audited or mapped. Report separately:
- repository/commit/licence audit;
- topic-to-owner mapping;
- source files inspected;
- material actually copied/adapted with compliant attribution;
- independently authored material prompted by reference-only sources;
- mathematical and answer verification;
- question-bank changes and IDs preserved;
- exact-head CI evidence;
- remaining gaps.

The present ledger coordinates the work; it does not claim that all seven repositories' content has already been incorporated into learner-facing Mathematics lessons.
