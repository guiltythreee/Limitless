# Quant-mathematics source integration ledger

**Updated:** 2026-12-27  
**Purpose:** Coordinate the seven-repository quant-mathematics source programme with the existing Limitless Mathematics content and question-bank work. This is an internal engineering/audit record, not learner-facing curriculum or a study plan.

## Governing decision — strict separation of the two workflows

**The seven-repository programme belongs to Quant Trading.** Its implementation output is Quant Trading lessons, applied problem banks, interview exercises, notebooks, computational demonstrations and financial case studies. The repositories are research/reference inputs for that Quant Trading work; they are not an additional Mathematics content pipeline.

**The Mathematics quality programme is independent.** It continues improving the existing Mathematics lessons, explanations and question banks under the Mathematics Content Standard. It does not receive learner-facing additions merely because a concept was discovered in one of the seven quant repositories. Its work is not blocked by, subordinated to, or silently modified by the repository programme.

When Quant Trading needs a general mathematical foundation:
- link to the canonical Mathematics lesson if it is genuinely available and sufficiently complete;
- if it is not available, teach only the minimum local prerequisite needed to make the Quant application intelligible, label its scope, and record the gap without pretending that this is a canonical Mathematics course;
- do not copy or migrate the general Mathematics lesson into Quant Trading as a parallel full course;
- do not open a Mathematics content change from this repository programme. Any later Mathematics improvement must be independently selected and owned by the Mathematics quality workflow, with its own review and acceptance.

Mixed topics are split at the learner-outcome boundary: Mathematics owns general theory; Quant Trading owns financial interpretation, market assumptions, pricing/hedging use, implementation, trading constraints and market-facing exercises. Cross-links are preferred to duplicated foundations.

This decision supersedes earlier destination suggestions in this ledger that assigned source-derived material directly to Mathematics. The topic mappings below are audit/reference classifications, not authorization to modify Mathematics.

## Existing work that must be preserved and reconciled

| Workstream | Current owner / PR | Integration rule |
|---|---|---|
| Probability Chapter 1 entry/progress | `probability-source/`, draft PR [#1582](https://github.com/guiltythreee/Limitless/pull/1582) | Preserve the chapter-entry and All Questions progress fixes; source-content work must not regress them. |
| Probability Chapter 2 question batch | `probability-source/`, draft PR [#1589](https://github.com/guiltythreee/Limitless/pull/1589) | Preserve the new conditional-probability/Bayes practice and IDs; deduplicate any source-inspired additions against this batch. |
| Probability curated expansion | `probability-source/`, draft PR [#1558](https://github.com/guiltythreee/Limitless/pull/1558) | Preserve the isolated curated content slice and its answer validation. |
| Probability broad curation and standard | `probability-source/`, draft PR [#1542](https://github.com/guiltythreee/Limitless/pull/1542) | Treat its curated bank, stable IDs, lesson work and independent answer checks as a major working baseline, but reconcile against #1558, #1582 and #1589 before calling any branch canonical. Do not bulk-add duplicate questions or edit these branches without refreshing their heads and bases. |
| Combinatorics | `combinatorics/`, draft PR [#1618](https://github.com/guiltythreee/Limitless/pull/1618) | Continue the independent lesson/problem audit. Source integration may add genuinely missing mathematical coverage, but must preserve lesson/question IDs and not count Probability's combinatorial examples as a replacement for this subject. |
| Stochastic Processes / Calculus | Draft research and lesson evidence in [#1557](https://github.com/guiltythreee/Limitless/pull/1557) | Keep #1557 as internal source-audit and verification evidence. Do not register or integrate its lesson drafts into Mathematics through the seven-repository programme. Use the verified material to author Quant Trading applications and link to existing Mathematics foundations. |
| Mathematics-wide content standard and roadmap removal | [#1604](https://github.com/guiltythreee/Limitless/pull/1604) | Preserve the mandatory standard and no-learner-roadmap rule. Reconcile with the latest main/PR head before touching shared taxonomy or registration. |
| Calculus content/figures | `calculus/`, draft PR [#1180](https://github.com/guiltythreee/Limitless/pull/1180) | Keep the existing Calculus lesson/figure work intact; source integration must be additive and mathematically scoped, not a competing course rewrite. |
| Linear Algebra | `linear-algebra-source/`; withdrawn source-driven draft [#1619](https://github.com/guiltythreee/Limitless/pull/1619) | Existing Mathematics work continues under its independent quality workflow. #1619 is withdrawn because repository-derived learner-facing changes must not be applied to Mathematics by the Quant source programme. If Quant Trading needs numerical-stability material, author the finance-facing application in Quant Trading and link to canonical Mathematics when available. |
| Statistics | `statistics-source/` | Preserve the current canonical Statistics source and reconcile its active work before adding material. Distinguish mathematical-statistics foundations from Quant Trading's applied data diagnostics. |
| Quant Trading | `quant-trading/`; first learner-facing source batch in draft PR [#1621](https://github.com/guiltythreee/Limitless/pull/1621) | Keep all seven-repository implementation here. PR #1621 adds a finance-facing volatility-surface construction/calibration lesson to Options & Derivatives, with static-arbitrage checks and an applied project extension. Link to Mathematics for reusable theory; do not copy canonical academic lessons. |

PR heads and branch bases are snapshots, not a substitute for refreshing exact current heads before each code change. No PR is implicitly approved for merge or production publication by this ledger.

## Seven-repository disposition and topic-reference map

The destinations in the following table identify the general academic concepts that a source discusses; they are **not implementation destinations for this repository programme**. The seven-repository work product remains Quant Trading. Do not interpret a Mathematics topic name in this table as permission to edit that subject.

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
3. **Keep repository-driven implementation in Quant Trading.** Author the quant-specific interpretation, financial assumptions, pricing/hedging use, trading constraints, model validation, backtesting, coding and market-facing exercises there. Link to Mathematics for general theory. Do not create Mathematics PRs from this repository programme; any Mathematics changes belong to its separate quality workflow.
4. **Use permitted copying correctly.** MIT material may be copied/adapted only with the required copyright and licence notices and clear attribution. AGPL material is not copied by default; obtain an explicit compatibility decision first. No-licence material is not copied absent permission. Public availability is not a licence.
5. **Verify independently.** Re-derive claims, state hypotheses and edge cases, solve exercises independently, check numerical values, and test code. Reject false source claims rather than patching them cosmetically. A simulation is evidence about an implementation, not a proof.
6. **Reconcile question banks.** Preserve current IDs, learner progress, grading and source-owned schemas. Deduplicate by mathematical task, not merely by wording. Add or replace questions only when they improve distinct cognitive demand and coverage; remove weak items rather than padding the bank.
7. **Keep one canonical explanation.** Where Probability already teaches a foundation, a later course links back and teaches only the genuinely new continuous-time or advanced layer. Quant Trading links to the academic owner and teaches the financial application.
8. **Validate the exact resulting head.** Run the owning subject tests, independent answer checks, build, navigation/search, guideline and relevant shared-engine checks. Record passed, failed, skipped and unrun checks separately. Keep work in draft PRs until evidence is complete.
9. **Do not publish by implication.** No merge, taxonomy activation, assessment migration, learner-progress migration or production deployment without the appropriate explicit authorization and completed acceptance.

## Quant Trading implementation queue

**Active implementation:** [PR #1621](https://github.com/guiltythreee/Limitless/pull/1621) contains two linked Quant Trading batches: volatility-surface construction/calibration/static-arbitrage controls and options market-making with volatility quotes, Greek-bucket inventory, hedging and event/stale-data controls, plus a reproducible Python lab for tick-valid quoting and expiry-bucket scenario P&L. It is still draft and must pass exact-head review/CI before any merge or publish.

| Quant Trading owner / topic family | Source families to compare | Required Quant Trading outcome |
|---|---|---|
| Stochastic pricing and derivatives | Zcoderz; The Quant Prep; Patrick and Carlos-CaMa as computational references | Build finance-facing lessons on risk-neutral valuation, replication/hedging, model assumptions, Greeks, pricing PDE interpretation and limitations. Link to canonical probability/calculus foundations. Do not register the nine internal Mathematics drafts from #1557. |
| Market making and microstructure | The Quant Prep; permitted Zcoderz material where relevant | Develop order-book, spread, inventory, adverse-selection, queue and execution exercises with explicit market assumptions and reproducible calculations. |
| Portfolio construction and risk | The Quant Prep; Zcoderz; reference-only computational leads | Develop covariance/factor/portfolio applications, constraints, risk decomposition, stress testing and estimation-risk cases. Link to Mathematics for linear algebra, probability, statistics and optimization foundations. |
| Numerical pricing and calibration | Zcoderz; The Quant Prep; Patrick and Carlos-CaMa; cwzx as reference-only | Write original, tested Quant Trading notebooks and applied lessons for pricing, calibration, simulation and numerical error budgets. Do not copy AGPL notebooks/code without an explicit compatibility decision. |
| Quantitative research and validation | The Quant Prep; Zcoderz; permitted computational references | Develop financial time-series, volatility, factor research, statistical validation, backtesting, leakage and multiple-testing content. Keep general inference theory linked to Mathematics. |
| Quant interview practice | The Quant Prep; independently checked problem patterns from permitted sources | Build original interview-style problems with complete solutions, hints and distractor analysis under the Quant Authoring Rulebook. Do not transplant generic Mathematics question banks or duplicate their canonical exercises. |
| Computational foundations | The Quant Prep; reference-only notebooks where useful | Build quant-oriented Python/C++/data workflows, reproducible experiments and performance-aware examples within existing Quant Trading owners. |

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

The present ledger coordinates a Quant Trading source programme; it does not claim that all seven repositories' content has already been incorporated into learner-facing Quant Trading lessons. Mathematics content work remains a separate workflow.

## Current-main status reconciliation — 2027-01-02

This section supersedes earlier statements that the following pull requests were still active:

- **#1619 — Linear Algebra numerical-stability integration:** closed unmerged on 2026-12-26. It is not an active implementation path and must not be described as integrated.
- **#1621 — Quant Trading derivatives, execution and quantitative-finance expansion:** merged on 2026-12-28. Its applied Quant Trading changes are now part of the canonical Quant Trading workspace.
- **#1749 — Autonomous Dealer course and RFQ sandbox:** current draft implementation, separate from this Mathematics source-audit record. It remains unmerged and unpublished pending official participant-kit verification and independent review.

The nine Stochastic Processes lesson files in this ledger remain internal drafts. Their checkpoint-solution audits do not establish publication readiness: the full problem-bank cognitive-demand target, remaining source/edition checks, and independent whole-course review remain open. No learner-facing Mathematics registration, route, assessment bank, progress record, or deployment is created by this audit PR.
