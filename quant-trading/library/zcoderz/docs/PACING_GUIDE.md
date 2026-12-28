# Pacing Guide

Three plans. Pick the one that matches your time budget. All three cover the
entire book — they differ in how deep you go in each part. Your role track
from [LEARNING_PATHS.md](LEARNING_PATHS.md) decides which chapters you read
carefully and which you skim within whichever plan you pick.

| Plan | Total time | Use case |
| --- | --- | --- |
| [4-week sprint](#4-week-sprint-interview-weighted) | ~80 hours, ~20 h/week | Interview in 4 weeks; you already have the undergrad math. |
| [12-week balanced](#12-week-balanced) | ~150 hours, ~12 h/week | Self-study with a job; want most of the book. |
| [24-week deep](#24-week-deep) | ~300 hours, ~12 h/week | Career transition; want everything including the rigour passes. |

## Which plan?

- Pick **4 weeks** if there's a calendar deadline (interview, conversion
  deadline, internship start). It's interview-weighted by design and
  deliberately skips the foundations chapters, the data/empirical block,
  and the cross-asset and depth chapters. Read the skipped-list note in
  the 4-week section so you know what you're trading away.
- Pick **12 weeks** if there's no deadline but a real job. This is the
  default: it covers Ch 1–28 plus an interview pass, with Ch 24–25
  (empirical / data) read selectively and Ch 30–32 deferred.
- Pick **24 weeks** if you're mid-career-transition and want every part
  of the book, including the rigorous foundations (Ch 30) and the
  advanced numerics pair (Ch 31–32). This is the only plan that touches
  those three chapters — if rigorous proofs and convergence/AAD theory
  matter for the seat you're targeting, you want this plan.
- If your horizon is multiple years and your background already
  includes 10+ years on the buy- or sell-side, look at the
  *Recommended Chapter Sequence for Experienced Practitioners* in
  [`../chapters/CHAPTER_OUTLINE.md`](../chapters/CHAPTER_OUTLINE.md)
  before committing to one of the three plans here — it interleaves
  chapter reading with a build-along implementation project.

## 4-week sprint (interview-weighted)

**Goal**: be fluent in the most-asked topics; whiteboard the core derivations
under interview pressure.

| Week | Read | Drill |
| --- | --- | --- |
| 1 | Ch 3–4 (probability, conditional expectation), Ch 6 (martingales), Ch 7–9 (BM, Itô integral, Itô's lemma) | Top 30 from `ch33` §33.2; `ch34` (foundations I) follow-ups |
| 2 | Ch 10–12 (SDEs, BS, Greeks), Ch 14 (Girsanov), Ch 15–16 (FTAP, Feynman–Kac) | `ch35` (pricing theory), `ch36` (BS & Greeks) |
| 3 | Ch 21 (stoch vol), Ch 22–23 (surface + calibration), skim Ch 17 (numerics) | `ch37` (vol surface), `ch40` (calibration), `ch38` (Monte Carlo) |
| 4 | Ch 26 (hedging), Ch 28 (portfolio risk), skim Ch 19–20 (jumps), skim Ch 27 (governance) | `ch42` (risk/jumps/XVA), `ch41` (American & exotic), Top 30 review |

**Skipped on this plan**: Ch 1–2 (calculus / stats review — assumed), Ch 5
(filtrations — covered implicitly via Ch 6), Ch 13 (American — covered via
`ch41`), Ch 18 (transforms — covered via `ch39`), Ch 24–25 (empirical /
data), Ch 29–32 (cross-asset, foundations, advanced numerics). If any of
these are weak spots, drop a less critical day and read the Fast Path.

**Daily routine** (5 days/week, ~4 hours):

- 90 min reading (Fast Path + targeted Deep Dive).
- 60 min exercises from the chapter.
- 60 min interview chapter — read 1–2 full entries from `ch34–ch43`
  (each is an intuition-first study note, not a flashcard) and drill
  their follow-up questions cold.
- 30 min review of yesterday's misses.

**Weekly self-check** (must answer cold without notes):

- **Week 1**: state and prove Itô's lemma in 1D.
- **Week 2**: derive the BS PDE via replication; explain why μ vanishes under ℚ.
- **Week 3**: explain Heston's smile dynamics in 60 seconds; identify three calibration failure modes.
- **Week 4**: walk through CVA for an uncollateralized swap; explain VaR vs. ES.

**Catch-up rule**: if you fall a day behind, drop the day's exercises (not
the reading) and pick up tomorrow.

## 12-week balanced

**Goal**: cover the core curriculum end-to-end with enough exercises to
retain it.

| Week | Read | Notes |
| --- | --- | --- |
| 1 | Ch 1–2 (calculus, distributions) | Light week — review |
| 2 | Ch 3–4 (measure theory, conditional expectation) | Hardest week of the foundations |
| 3 | Ch 5–6 (filtrations, martingales) | |
| 4 | Ch 7–8 (Brownian motion, stochastic integration) | |
| 5 | Ch 9–10 (Itô's lemma, SDEs) | |
| 6 | Ch 11–12 (BS, Greeks) | The "why this book exists" milestone |
| 7 | Ch 13–14 (American options, Girsanov) | |
| 8 | Ch 15–16 (FTAP, Feynman–Kac) | |
| 9 | Ch 17–18 (FDM, MC, transforms) | |
| 10 | Ch 19–21 (jumps + stoch vol) | |
| 11 | Ch 22–23 (surface + calibration) + Ch 26 (hedging) | |
| 12 | Ch 27–28 (governance + risk) + interview pass via `ch33` → `ch34–ch43` | Light final week |

**Lighter coverage on this plan**:

- Ch 24–25 (empirical / data) — read selectively if relevant to your role.
- Ch 29 (cross-asset survey) — read if relevant; the interview track's `ch43` covers the desk-level picture.
- Ch 30–32 (rigorous foundations / advanced numerics) — defer to the 24-week plan or read on demand when proofs in Ch 14–16 stall you.

**Weekly routine**: 3 days reading + 3 days exercises + 1 day review (~12
hours/week).

**Self-check milestones**:

- After Week 2: state the Radon–Nikodym theorem and what it gives you.
- After Week 4: prove Brownian motion's quadratic variation is *t*.
- After Week 6: derive Black–Scholes without the textbook.
- After Week 8: state and explain Girsanov; explain why "risk-neutral" is a measure choice, not a real-world claim.
- After Week 10: write down Heston's SDE; identify three calibration failure modes.
- After Week 12: walk a stranger through the BS → calibration → hedging → governance pipeline in 5 minutes.

**Catch-up rule**: if you fall a week behind, drop the empirical/data weeks
(Ch 24–25) and condense Ch 17–18 into one week.

## 24-week deep

**Goal**: cover everything, including the rigorous foundations and advanced
numerics, with full exercise practice.

This is the 12-week plan slowed down to 18 weeks, plus 6 additional weeks
for the depth chapters and the full interview pass.

| Week | Read |
| --- | --- |
| 1–2 | Ch 1–2 (calculus, distributions) |
| 3–4 | Ch 3–4 (measure theory, conditional expectation) |
| 5 | Ch 5 (filtrations) |
| 6 | Ch 6 (martingales) |
| 7 | Ch 7 (Brownian motion) |
| 8 | Ch 8 (stochastic integration) |
| 9 | Ch 9 (Itô's lemma) |
| 10 | Ch 10 (SDEs) |
| 11 | Ch 11 (Black–Scholes) |
| 12 | Ch 12 (Greeks) |
| 13 | Ch 13–14 (American options, Girsanov) |
| 14 | Ch 15–16 (FTAP, Feynman–Kac) |
| 15 | Ch 17 (FDM, advanced MC) |
| 16 | Ch 18 (transforms) |
| 17 | Ch 19–20 (Poisson, jump diffusion) |
| 18 | Ch 21 (stochastic volatility) |
| 19 | Ch 22 (SVI surface engineering) |
| 20 | Ch 23 (calibration playbooks) |
| 21 | Ch 24–26 (empirical vol, data engineering, hedging backtests) |
| 22 | Ch 27–28 (governance, portfolio risk) |
| 23 | Ch 29–30 (cross-asset survey, rigorous foundations) |
| 24 | Ch 31–32 (advanced numerics) + interview pass via `ch33` → `ch34–ch43` |

**Coverage**: all 43 chapters, with proofs and exercises.

**Weekly routine**: 4 days reading + 2 days exercises + 1 day review and
write a 1-page chapter summary in your own words. The summary is the
deliverable each week — at the end of 24 weeks you'll have a 24-page
condensed version of the book in your own voice.

**Self-check milestones** (every 6 weeks):

- After Week 6: prove the optional sampling theorem.
- After Week 12: derive Black–Scholes three ways (replication, Feynman–Kac under ℚ, transform).
- After Week 18: calibrate a Heston model end-to-end on synthetic data; identify what the fit doesn't tell you.
- After Week 24: walk through a model validation memo for a Bates pricer, including jump-tail stress and CVA implications.

**Catch-up rule**: if you fall behind, drop the weekly summary first; drop
exercises second; never drop the reading. The summary can be reconstructed;
the reading sequence cannot.

## How many exercises per chapter

| Plan | Per-chapter exercise target |
| --- | --- |
| 4-week sprint | 3–5 (focus on derivations under time pressure) |
| 12-week balanced | 5–10 |
| 24-week deep | 10+ (do everything in the chapter) |

Across all plans, do 2–3 "hard" exercises per week from earlier chapters for
spaced-repetition retention.

## Pairing with a learning path

Your plan tells you *when*; your [learning path](LEARNING_PATHS.md) tells you
*which chapters within the plan get deep reading vs. skim*. A Trader on the
12-week plan reads Ch 22–23 carefully but skims Ch 17–21; a Developer
reverses that. Same calendar, different depth allocation.

Last reviewed: April 30, 2026.
