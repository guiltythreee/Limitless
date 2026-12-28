# Learning Paths

One curriculum, several traversals. This page is the routing layer — pick a
track, read the must-haves, skim the rest, skip what doesn't serve you on a
first pass.

For chapter-by-chapter prerequisites, the source of truth is
[`../chapters/CHAPTER_OUTLINE.md`](../chapters/CHAPTER_OUTLINE.md). For a
calendar that turns a track into weeks, see [PACING_GUIDE.md](PACING_GUIDE.md).

## The book in 8 parts (43 chapters)

The textbook is `ch01–ch32`; the interview track is `ch33–ch43` (where `ch33`
is the index landing page and `ch34–ch43` are subject-focused chapters).
A track is a choice about which parts to read carefully and which to skim.

| Part | Chapters | Theme |
| --- | --- | --- |
| I — Foundations | Ch 1–6 | Calculus review, distributions, σ-algebras, conditional expectation, filtrations, martingales. |
| II — Brownian motion & stochastic integration | Ch 7–9 | BM path properties, stochastic integration, Itô's lemma. |
| III — SDEs & Black–Scholes | Ch 10–13 | SDEs, replication, BS PDE, Greeks, American options. |
| IV — Risk-neutral pricing & measure theory | Ch 14–16 | Girsanov, FTAP, Feynman–Kac. |
| V — Jump processes, volatility, advanced implementation | Ch 17–21 | Finite differences, advanced Monte Carlo, transforms, jump diffusions, stochastic vol. |
| VI — Model risk & multi-asset | Ch 22–23 | SVI surface engineering, multi-stage calibration playbooks. |
| VII — Empirical volatility & hedging | Ch 24–26 | Time-series / ML for vol, options data engineering, hedging backtests. |
| VIII — Monitoring, risk, foundations | Ch 27–32 | SR 11-7 governance, portfolio risk, cross-asset survey, rigorous foundations, advanced numerics. |
| Interview track | Ch 33–43 | Index (`ch33`) routing to 10 subject chapters (`ch34–ch43`): foundations I/II, BS & Greeks, vol surface, MC, PDE/transform, calibration, American & exotics, risk/jumps/XVA, rates & cross-asset. |

## Dependency block

Read down. A part to the right depends on the parts to its left in the same row.

```
Part I (Ch 1–6)  →  Part II (Ch 7–9)  →  Part III (Ch 10–13)  →  Part IV (Ch 14–16)
                                                      |                 |
                                                      v                 v
                                              Part V (Ch 17–21) <-------+
                                                      |
                                                      v
                                              Part VI (Ch 22–23)
                                                      |
                                                      v
                                              Part VII (Ch 24–26)
                                                      |
                                                      v
                                              Part VIII (Ch 27–32)
                                              (Ch 30 loops back to Part I rigour)

Interview track (Ch 33–43)  ──  references all of the above
```

Ch 30 (rigorous foundations) is a re-read of Parts I–IV with measure-theoretic
depth — optional unless you're a researcher. Ch 31–32 are advanced numerics
(convergence, AAD, stochastic control) — optional unless you're optimizing
production code.

## Role tracks

### Quant Trader Track

**Focus**: pricing intuition, Greeks, vol dynamics, hedging, production failure modes.

- **Must-read**: Ch 7–12 (BM → Itô → BS → Greeks), Ch 14–16 (measure change, FTAP, Feynman–Kac), Ch 22–23 (surface + calibration playbooks), Ch 26 (hedging backtests under cost), Ch 28 (portfolio risk + scenarios).
- **Skim**: Ch 17–21 (numerics + jumps + stoch vol — know what they are; you won't implement them).
- **Skip on first pass**: Ch 30–32 (rigorous foundations + advanced numerical infrastructure), Ch 24 (time-series ML — return if you do systematic vol).
- **Companion books**: Hull for conventions; Gatheral for the surface.
- **Rough effort**: 80–120 hours over 8–12 weeks.

**Day in the life.** A trader sees a smile lurch on the open. They open Ch 22
(SVI parametrization) to confirm the smile is still arb-free, jump to Ch 23 §3
(multi-stage calibration) to check the desk's calibration playbook, then back
to Ch 12 (Greeks) to recompute cross-Greeks under the new surface. Total: 25
minutes, three chapters touched.

### Quant Researcher Track

**Focus**: modelling assumptions, theoretical correctness, extensions.

- **Must-read**: Ch 3–10 (measure theory → martingales → SDEs), Ch 14–16 (measure change, FTAP, Feynman–Kac), Ch 17–21 (numerics + jumps + stoch vol), Ch 30 (rigorous foundations).
- **Deep-skim**: Ch 22–28 (production work — know enough to defend a paper from desk pushback).
- **Skip on first pass**: Ch 24–26 (empirical vol / hedging) unless your research is empirical.
- **Companion books**: Shreve II for Ch 1–16; Karatzas & Shreve for Ch 30; Glasserman for Ch 17–18.
- **Rough effort**: 200–300 hours over 6–12 months.

**Day in the life.** A researcher proposes a Heston extension with a
stochastic correlation block. They open Ch 21 (Heston specification +
characteristic function) to confirm the extension's transform structure, Ch
18 (transform pricing) to check pricing tractability, and Ch 14 (Girsanov) to
verify the change-of-measure under the proposed dynamics. They write a draft
and route it to validation, where it'll meet Ch 27.

### Quant Developer Track

**Focus**: building pricers, calibrators, and risk systems with correct math
and correct guardrails.

- **Must-read** (skim proofs, keep definitions): Ch 7–12 (BM → BS → Greeks), Ch 14–16 (measure / FTAP / Feynman–Kac), Ch 17–18 (FDM, MC, transforms), Ch 22–25 (surfaces, calibration, data engineering), Ch 27 (validation/monitoring).
- **Skim**: Ch 19–21 (jump and stoch vol — know specifications, defer derivations).
- **Skip on first pass**: Ch 30 (rigorous foundations), Ch 31–32 (advanced numerics — return when you're optimizing).
- **Companion books**: Joshi for code patterns; Glasserman for MC; Andersen & Piterbarg for rates production.
- **Rough effort**: 120–180 hours over 4–6 months.

**Day in the life.** A developer is asked to add Bates calibration to the
existing Heston pricer. They re-read Ch 23 §4 (multi-stage SVI → Heston →
Bates), Ch 19–20 (jump components for the Bates piece), and Ch 25 (data QA
— what the calibration input pipeline must guarantee). They implement, write
golden-value tests against published Bates prices, and route through Ch 27's
validation framework before going live.

### Model Risk / Validation Track

**Focus**: assumptions, limitations, testing, monitoring, governance.

- **Must-read**: Ch 11–16 (pricing foundations + measure change), Ch 22–23 (surface/calibration failure modes), Ch 27 (SR 11-7 validation/monitoring/governance), Ch 28 (portfolio risk + scenarios), Ch 32 (tail risk + infrastructure).
- **Deep-skim**: Ch 17–21 (numerics — failure modes you'll see in validation), Ch 25 (data engineering and QA — the most common source of model failures).
- **Skip on first pass**: Ch 1–6 (foundations) — return when proofs in Ch 14–15 stall you.
- **Companion books**: McNeil/Frey/Embrechts for Ch 28, 32; SR 11-7 + Basel/FRTB primary sources.
- **Rough effort**: 100–150 hours over 4–6 months.

**Day in the life.** A validator gets a new pricer for review. They open
Ch 27 §2 (validation framework), pull the model docs, then walk through Ch
22–23 to identify the calibration's known failure modes, Ch 25 to question
the data feed, and Ch 28 to check whether the portfolio-level scenarios
stress what the pricer's assumptions imply. They write findings and route
to the model risk committee.

### Career-Switcher / Math-Refresher Track

**Focus**: rebuild the math first so the pricing chapters land, then route
into one of the four role tracks above.

This is the track for the audience the others don't cover well: a working
engineer, CS person, or applied-quant adjacent reader whose calculus and
probability are real but rusty, and who hasn't seen measure-theoretic
probability before. The other tracks assume you can move through Ch 1–6 in
~3 weeks; this one budgets two months and treats the early chapters as
*the* curriculum rather than as prerequisites.

- **Phase 1 — Rebuild the math (6–8 weeks)**: Ch 1 (calculus + bounded /
  quadratic variation), Ch 2 (distributions you'll use), then Ch 3–4
  (measure theory + conditional expectation) read *slowly*, with the
  worked solutions, including the four-part Ch 3 solutions
  (`ch03_solutions_a..d`). Do not race. Ch 4 conditional expectation is
  the single most under-respected chapter in the book — every later
  pricing argument will lean on it.
- **Phase 2 — Stochastic calculus core (4–6 weeks)**: Ch 5 (filtrations),
  Ch 6 (martingales), Ch 7–9 (Brownian motion → Itô → Itô's lemma). At
  this point you have the machinery for everything in Parts III–IV.
- **Phase 3 — Black–Scholes block (3–4 weeks)**: Ch 10 (SDEs), Ch 11 (BS
  via replication), Ch 12 (Greeks). This is the first time the book
  delivers on the "pricing" promise.
- **Phase 4 — Pick a track**: once Ch 11–12 are solid, switch to one of
  the four role tracks above starting from Ch 14 (Girsanov). At this
  point you've earned the right to skim.

**What to expect.** Phases 1–3 are roughly four months at 10 hrs/week.
The first six weeks are the hardest; nothing about Ch 3–4 looks like the
"quantitative finance" the marketing promised. Stick with it — every
remaining chapter pays off the investment.

**Companion books**: Ross *Introduction to Probability Models* for a
gentler probability re-warm-up; Shreve II once you reach Phase 3.

### A deeper, longer plan: experienced practitioners

If you're 10+ years into a risk / systems / engineering role and the goal
is a multi-year transition into research, portfolio management, or a
specialised credit / rates seat, the textbook outline carries a
phase-by-phase 24-month plan that interleaves chapter reading with a
build-along "QuantKit" implementation project. It lives at
[`../chapters/CHAPTER_OUTLINE.md`](../chapters/CHAPTER_OUTLINE.md) under
*Recommended Chapter Sequence for Experienced Practitioners*. The plan
includes a derivatives-trader fast-track and on-the-job extension lists
for different desk types. Treat it as an alternative to the 24-week deep
plan in [PACING_GUIDE.md](PACING_GUIDE.md) when your horizon is years,
not months.

## Interview track

The interview track is its own pass through the material. Start at
[`../chapters/ch33_interview_index.md`](../chapters/ch33_interview_index.md)
— the landing page that routes to the 10 subject chapters `ch34–ch43`. Use
the Top 30 list and master topic index to triage; each entry cross-links into
its full home in `ch34–ch43`, which in turn links back to the textbook chapter
where the topic lives in full.

The `ch34–ch43` entries are written as intuition-first study notes, not
flashcards. Each question gets a metadata block, a definition, a picture
or properties table, a worked example, common pitfalls, a memory hook,
a board sketch where useful, and follow-ups. Plan reading time for the
entries you need rather than just review time.

For interview-specific cadence, see [PACING_GUIDE.md](PACING_GUIDE.md). The
4-week sprint plan there is interview-weighted.

## Minimal Working Set (~12 chapters)

If you can only read a fraction:

- Ch 3–4 (probability + conditional expectation).
- Ch 6–9 (martingales, Brownian motion, Itô integral, Itô's lemma).
- Ch 10–12 (SDEs, Black–Scholes, Greeks).
- Ch 14–16 (Girsanov, FTAP, Feynman–Kac).
- Ch 22–23, 27–28 (calibration + governance + risk).

This is enough to defend most quant interviews and most model-risk reviews.
It is not enough for production calibration work or research.

## Switching tracks

Tracks aren't religions. Common switches:

- **Researcher → Trader**: add Ch 22–23 (calibration), Ch 26 (hedging), Ch 28 (portfolio risk). Drop Ch 30 if time is short.
- **Trader → Researcher**: add Ch 3–6 (foundations) and Ch 30 (rigorous foundations). Re-read Ch 14–16 with the new machinery.
- **Developer → Validation**: add Ch 27 (governance) end-to-end and Ch 28 (scenarios). Re-read Ch 22–23 from a "what can break" angle.
- **Validation → Researcher**: add Ch 3–6 and Ch 30. Re-read the chapters you've already validated for what's *being claimed*, not what's being failed.

Last reviewed: April 30, 2026.
