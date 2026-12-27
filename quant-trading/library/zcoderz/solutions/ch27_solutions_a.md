# Chapter 27 Solutions - Part A: Validation Framework & Backtesting

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part B →](ch27_solutions_b.md) | [Part C →](ch27_solutions_c.md) | [Part D →](ch27_solutions_d.md)**

> **Scope note (important)**: Numerical values, dollar figures, and named scenarios in these solutions are **illustrative**. Where regulatory frameworks are referenced (SR 11-7, Basel traffic-light backtesting framework) it is for context; exact requirements and parameters are jurisdiction- and institution-specific. Real model risk programs vary in their thresholds and approval levels.

---

## Quick Navigation

Jump to exercise:

- [Exercise 1: Tiering an Equity-Derivatives Model Book](#exercise-1)
- [Exercise 2: Conceptual Soundness Review of Dupire Local Volatility](#exercise-2)
- [Exercise 3: VaR Backtesting with Traffic Light, Kupiec, Christoffersen](#exercise-3)

---

<a id="exercise-1"></a>

## Exercise 1: Tiering an Equity-Derivatives Model Book (see 27.1.2)

### Problem

You inherit a model inventory at a mid-tier investment bank's equity derivatives desk. The book runs roughly USD 8B notional in vanilla and exotic options across SPX, single names, and a small dispersion sub-book. The model inventory has grown organically over a decade and nothing has been tiered formally since 2017. Your assignment from the head of model risk is: pick 5-7 representative models from the inventory, classify each into Tier 1 / Tier 2 / Tier 3 against the three SR 11-7-style criteria (**materiality**, **complexity**, **validation difficulty**), and produce a defensible tiering matrix the Model Risk Committee can sign off on.

### Conceptual Framework: The Senior Quant's Perspective

The first thing a senior quant does when handed a model inventory is **separate the surface from the substance**. There is a real temptation — especially from junior validators or from product teams who want their model approved fast — to claim that "model is simple ⇒ Tier 3". This is wrong. A simple model handling a USD 2B vega notional book is not Tier 3. The materiality piece of the tiering criterion is doing most of the work, and it usually dominates the complexity piece in practice. SR 11-7-style guidance does not actually mandate three tiers; many firms use four or five. Three is the most common, and it forces a discipline I like: you cannot hide a model in "Tier 2.5".

The second thing you do is **resist the urge to tier by who owns the model**. I have seen banks where every model owned by the front-office quants was Tier 1 and every model owned by middle-office risk was Tier 2 — because the front-office quants negotiated harder. That is governance failure, not tiering. The tier is a property of the model and its **use**, not of the owner.

A model can also change tier without changing a single line of code. The classic story: a Heston implementation calibrated daily for one trader's USD 50M variance-swap book sits comfortably at Tier 2 for years. The desk grows. A new portfolio manager builds a USD 1.2B exotic book on top of the same engine. Tier 2 is now wrong — the materiality has changed by more than an order of magnitude — but nobody re-tiered because the model itself looked identical. The day the validator finally caught it cost a friend of mine a stack of escalation paperwork and the better part of a quarter. **Tier is a function of use, materiality, and validation confidence at a point in time.** Review it annually, and trigger a re-tier on any material change.

The third thing — and this is where most validators go wrong — is to **make complexity and validation difficulty separate axes**. A simple model that is hard to validate (think: a vendor black-box scoring function with no API for parameter inspection) can be Tier 1 even when the math fits on a napkin. Conversely, a sophisticated PDE solver with a known analytical limit and a clean benchmark can be Tier 2 if the math is harder than the validation. Materiality plus the *worse* of complexity and validation difficulty is a reasonable summary heuristic; never collapse the three to one score without writing down what you collapsed and why.

Finally, **be honest about what could go wrong**. The tiering exercise is not paperwork. It exists so that if a model fails, the bank has already decided how hard it was supposed to look at this model. Saying "we under-tiered the dispersion model and that's why our control framework didn't catch the parameter drift" is a much worse conversation with the regulator than "we tiered conservatively and the controls held."

### Solution

#### Step 1: Define the criteria precisely

Before tiering anything I write down what each criterion means **in this firm's context**. The chapter outlines the three criteria abstractly; for a USD 8B equity-derivatives book I would operationalize them as follows. (Thresholds below are illustrative — set them against your own balance sheet and risk appetite.)

| Criterion | Tier 1 trigger (any one) | Tier 2 trigger (any one) | Tier 3 (all must hold) |
|---|---|---|---|
| **Materiality** | Direct P&L impact over USD 50M per vol-point of model error; or capital impact over USD 10M; or business-critical | USD 5M-50M per vol-point; meaningful but not critical | under USD 5M per vol-point; bounded use case |
| **Complexity** | Non-linear, regime-dependent, $\ge 5$ free parameters, or non-closed-form requiring numerical methods | Established methods, $\le 4$ parameters, well-understood theory | Closed-form, $\le 2$ parameters, transparent |
| **Validation difficulty** | No clean benchmark; backtest data sparse; black-box vendor | Benchmark exists but slow/noisy; standard backtests | Easy to benchmark vs analytic or vendor consensus |

A model goes to Tier 1 if **any** column triggers Tier 1 (the maximum of the three, not the average). The "max-of-three" rule is the most common discipline at large firms because it removes the temptation to average down a high-materiality model with low complexity.

#### Step 2: Pick a representative slice of the inventory

Here are six models I would pick for the matrix. I am deliberately picking ones that **disagree** along the three axes, so the matrix demonstrates real classification logic rather than a uniform pass.

1. **SVI volatility surface fitter** for SPX listed options. Calibrated daily to ~80 quotes. Feeds every pricer downstream.
2. **Heston stochastic volatility model** for SPX exotic options (autocallables, cliquets). Calibrated weekly.
3. **Dupire local volatility model** for single-stock barrier options. Calibrated daily per name.
4. **Black-Scholes calculator** for listed vanilla pricing on the agency execution desk. Used for client quoting.
5. **Historical-simulation 99% 1-day VaR** at the desk level. Regulatory and limit-monitoring use.
6. **Dispersion correlation model** (basket vs single-name implied correlation) for the dispersion sub-book.

#### Step 3: Score each model against each criterion

I am going to walk through two of these in narrative detail (the most interesting ones) and then table the rest.

**Heston for SPX exotics.** The book holding this model is roughly USD 1.2B exotic notional with vega exposure of about USD 400K per vol point — a 1bp misprice on a representative deal is a USD 4K hit, but the book turns enough that a persistent 0.5 vol-point bias compounds to ~USD 2M monthly (assuming roughly 10x monthly turnover for fast-decaying exotic books). That places it cleanly in **Tier 1 materiality**. Complexity: five parameters (κ, θ, σ, ρ, v0), non-closed-form, Feller condition sometimes violated, calibration is a non-convex optimization that can land in local minima. **Tier 1 complexity**. Validation difficulty: benchmarks exist (Carr-Madan, COS method) but they validate *pricing* not *dynamics*, and there is no clean outcome test for forward-smile risk on exotics. **Tier 1 validation difficulty**. Max of three: **Tier 1**. Approval level: Model Risk Committee. Validation: full conceptual + quantitative + implementation; revalidation triggered by any material change.

**Black-Scholes for agency vanilla pricing.** Materiality: agency desk runs ~USD 800M notional but the model is used only for client quoting and the desk is not warehousing risk — economic impact of a pricing error is the bid-offer give-up on a single trade, capped at maybe USD 50K-100K worst case. **Tier 2 materiality** (not Tier 3, because client-quoting errors carry reputational risk and are subject to best-execution scrutiny). Complexity: closed-form, two free parameters (σ, r). **Tier 3 complexity**. Validation difficulty: trivial — closed-form formula benchmarkable against any vendor in one line. **Tier 3 validation**. Max: **Tier 2**. Note this is *not* Tier 3 even though two of the three axes are Tier 3, because the materiality lifted it. This is the rule working as intended.

**The remaining four**: scored in the matrix below.

#### Step 4: The defensible tiering matrix

| # | Model | Materiality | Complexity | Validation difficulty | **Final tier** | Approval | Cadence |
|---|---|---|---|---|---|---|---|
| 1 | SVI vol surface (SPX) | Tier 1 (feeds USD 4B downstream) | Tier 2 (5 params per slice, no-arb constraints) | Tier 1 (no clean outcome test for full surface) | **Tier 1** | Model Risk Committee | Daily monitoring; annual full revalidation |
| 2 | Heston (SPX exotics) | Tier 1 | Tier 1 | Tier 1 | **Tier 1** | Model Risk Committee | Weekly monitoring; annual full revalidation |
| 3 | Dupire LV (single-name barriers) | Tier 1 (USD 1.5B exotic notional) | Tier 2 (closed-form local-vol, but interpolation choices matter) | Tier 1 (forward-smile mispricing of LV is well-known but hard to outcome-test) | **Tier 1** | Model Risk Committee | Daily monitoring; semi-annual revalidation |
| 4 | Black-Scholes (agency vanilla) | Tier 2 (reputational, capped P&L) | Tier 3 | Tier 3 | **Tier 2** | Risk Management leadership | Quarterly monitoring; biennial revalidation |
| 5 | Historical-simulation VaR (desk) | Tier 1 (regulatory + limit-monitoring) | Tier 2 (well-understood) | Tier 2 (backtests easy; regime issues hard) | **Tier 1** | Model Risk Committee | Daily backtest; annual full revalidation |
| 6 | Dispersion correlation model | Tier 1 (USD 600M dispersion book, USD 4M per 1pt of correlation) | Tier 1 (multi-asset, non-trivial constraints) | Tier 1 (no clean correlation benchmark; outcome test requires multi-year sample) | **Tier 1** | Model Risk Committee | Weekly monitoring; annual full revalidation |

**What this matrix says about the inventory:** five out of six models I picked land in Tier 1. That is unusual at first glance, but it reflects an honest answer for an equity-derivatives book of this size — derivatives books have high concentration of material models. If your final matrix lands with most models in Tier 2 / Tier 3, that is a flag: either the inventory is genuinely vanilla (rare at a USD 8B notional book), or you are under-tiering for political reasons.

#### Step 5: The defensibility argument

The Model Risk Committee will ask three questions and you need crisp answers for each.

**"Why is the Black-Scholes calculator not Tier 3?"** Because the use case carries reputational and best-execution risk that the materiality axis is intended to capture, and we tier on the maximum of the three axes. A misquote that ends up in front of a regulator is not a Tier 3 incident even if the math is trivial.

**"Why is the Dupire LV at the same tier as Heston when its math is simpler?"** Because the validation difficulty for LV's forward-smile / vol-of-vol behavior is genuinely Tier 1: Bergomi shows (Section 2 of *Stochastic Volatility Modeling*) that the LV model has a one-to-one map from the spot smile but generates **its own** forward-smile dynamics that you do not get to choose — and you cannot easily outcome-test those dynamics against market without a multi-year sample of barrier-option realizations. The pricing math is closed-form; the validation math is not.

**"What triggers a re-tier?"** Any of: (a) a material change in the use case (new desk, new product, new sub-book); (b) materiality crossing a tier boundary in either direction; (c) a validation finding that the validation difficulty assumption was wrong; (d) annual review.

### ASCII Diagrams: Tiering Pyramid and Decision Tree

**The tiering pyramid (resource allocation).** Tier 1 gets the most validation budget per model; Tier 3 gets the least.

```
                  ┌──────────────────────────────┐
                  │           TIER 1             │   ← Heston, Dupire LV,
                  │  Full validation, MRC sign-  │     SVI, HS-VaR,
                  │  off, daily/weekly monitor,  │     Dispersion corr
                  │  annual revalidation         │     (≈70% of resources)
                  └──────────────────────────────┘
                ┌──────────────────────────────────┐
                │             TIER 2               │  ← Black-Scholes
                │  Standard validation, leadership │    agency calculator
                │  sign-off, quarterly monitor,    │    (≈20% of resources)
                │  biennial revalidation           │
                └──────────────────────────────────┘
              ┌──────────────────────────────────────┐
              │              TIER 3                  │  ← (none in this
              │  Basic verification, owner sign-off, │    sample — most
              │  periodic spot check, annual review  │    derivatives
              │                                      │    models exceed
              └──────────────────────────────────────┘     Tier 3)
                                                          (≈10% of resources)
```

**The "max of three" decision tree.** Each axis is scored independently; the final tier is the maximum.

```
For each model, score each axis independently:

  ┌─────────────────────────┐  ┌─────────────────────────┐  ┌─────────────────────────┐
  │ 1. Materiality          │  │ 2. Complexity           │  │ 3. Validation difficulty│
  │    (P&L / capital / use)│  │    (params, regimes,    │  │    (benchmarks,         │
  │                         │  │     closed-form?)       │  │     outcome tests)      │
  └────────────┬────────────┘  └────────────┬────────────┘  └────────────┬────────────┘
               │                            │                            │
       ┌───────┼───────┐            ┌───────┼───────┐            ┌───────┼───────┐
       ▼       ▼       ▼            ▼       ▼       ▼            ▼       ▼       ▼
     T1?     T2?     T3?          T1?     T2?     T3?          T1?     T2?     T3?
       │       │       │            │       │       │            │       │       │
       └───┬───┴───┬───┘            └───┬───┴───┬───┘            └───┬───┴───┬───┘
           ▼                            ▼                            ▼
   ┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
   │ Axis-1 score    │          │ Axis-2 score    │          │ Axis-3 score    │
   │ ∈ {T1, T2, T3}  │          │ ∈ {T1, T2, T3}  │          │ ∈ {T1, T2, T3}  │
   └────────┬────────┘          └────────┬────────┘          └────────┬────────┘
            │                            │                            │
            └────────────────────────────┼────────────────────────────┘
                                         ▼
                          ┌─────────────────────────────┐
                          │ Take MAX over all three     │
                          │ axis scores                 │
                          └──────────────┬──────────────┘
                                         ▼
                                  ┌─────────────┐
                                  │ FINAL TIER  │
                                  └─────────────┘
```

### Production Notes

- **Annual re-tiering is non-negotiable.** Build a calendar reminder; don't let it slip. The most common audit finding I have seen on tiering is "tiering hasn't been refreshed since [year]". Regulators do not view a stale inventory kindly.
- **Tier changes are change-control events.** A model moving from Tier 2 to Tier 1 mid-year requires a documented trigger, updated validation plan, and updated monitoring. Treat this as a model change even though no code changed.
- **The materiality estimate itself is a model.** It uses your book composition, vega, gamma, and stress losses to estimate USD impact per unit of model error. That estimate has its own uncertainty. When the materiality estimate is close to a tier boundary, tier *up* — false-positive Tier 1 is cheaper than false-negative Tier 1.
- **Vendor models still have to be tiered.** "It's a vendor model" is not an exit from tiering; it is an input to validation difficulty. A black-box vendor model with no inspectability and material use is Tier 1.
- **Document your criteria.** The matrix above is most useful as a worked example for the firm's tiering policy. Without that policy in writing, every tiering exercise becomes a debate.

### Pitfalls and How to Avoid Them

1. **Averaging the three criteria.** "Materiality is Tier 1, complexity is Tier 3, validation is Tier 2, so it's Tier 2." Wrong. Use the max. Averaging hides risk.
2. **Tiering by who shouts loudest.** Front-office quants often want their model Tier 2 because Tier 1 means more documentation. That is not a tiering criterion. Decide on the policy first, then apply it uniformly.
3. **Confusing "model" with "model run".** A pricing engine run as part of an end-of-day batch and the same engine run on an intraday risk dashboard are two **uses**, not one. Both have to be tiered; sometimes they land at different tiers.
4. **Not re-tiering when use changes.** The classic. A model goes from one trader's USD 50M book to a USD 1B desk and nobody notices. Build an automatic alert: notional through a model exceeds 2x last year's high-water mark → re-tier review.
5. **Calling something Tier 3 because it's old.** Age is not a tiering criterion. A 20-year-old Black-Scholes calculator that feeds the trading mandate is not Tier 3 by virtue of being old. It is Tier 2 (or higher) by virtue of being load-bearing.
6. **Treating "Tier 1" as a punishment.** Tier 1 is a description of risk, not a moral judgment of the model. A correctly-built Tier 1 model is a perfectly good model that happens to need more validation rigor.

### Interview-Ready Summary

- Tier by the maximum of three axes (materiality, complexity, validation difficulty); never average.
- Materiality is a function of **use**, not of the model's intrinsic math. Re-tier when use changes.
- For a derivatives book, expect Tier 1 to dominate — derivatives books concentrate model risk.
- A simple closed-form model can be Tier 1 if its use is material; a sophisticated PDE solver can be Tier 2 if it has a clean benchmark.
- Defensibility is the whole point: every tier assignment should have a one-paragraph rationale that survives Model Risk Committee challenge.

---

<a id="exercise-2"></a>

## Exercise 2: Conceptual Soundness Review of Dupire Local Volatility (see 27.2.1)

### Problem

The single-stock exotics desk has been pricing barrier options on a basket of liquid US single names using a Dupire-style local volatility (LV) model calibrated daily to the listed-option implied-volatility surface. The model has been in production for three years, was last formally revalidated 18 months ago, and is currently classified as Tier 1 in your inventory (see Exercise 1). The Model Risk Committee has asked you, as the independent validator, to produce a **conceptual soundness review** of the model: not a backtest, not a code review, but a written, structured argument that the model is conceptually appropriate for its use case, with documented assumptions, limitations, and validator challenge questions.

You will produce: (a) a five-area review template; (b) a Dupire-LV-specific assessment against each area; (c) the validator's challenge questions you will put to the desk; (d) a conclusion with conditions.

### Conceptual Framework: The Senior Quant's Perspective

The single most common confusion among junior validators is treating conceptual soundness as a math review. It is not. Math correctness lives in implementation verification (Section 27.2.3 territory). Conceptual soundness asks a harder question: **is this model the right model for this job at all?** A model can have flawless math and still be conceptually inappropriate. Black-Scholes for a 10-year barrier with skew is mathematically perfect and conceptually indefensible.

The Dupire local volatility model is one of the most pedagogically important examples of this distinction. The math is genuinely beautiful: Bergomi shows (*Stochastic Volatility Modeling*, Chapter 2) that given any arbitrage-free European option surface, **there exists** a unique local volatility function $\sigma(t, S)$ that reproduces it exactly, given by

$$
\sigma^2(t, S) = \frac{\partial C / \partial T + q C + (r-q) K \partial C / \partial K}{\tfrac{1}{2} K^2 \partial^2 C / \partial K^2} \Bigg|_{K=S, T=t}.
$$

This is the Dupire formula. It is exact, it is closed-form, it is the cleanest result in derivatives pricing. The conceptual question is **not** whether the math is right — it is. The conceptual question is: when you plug this $\sigma(t, S)$ back into the SDE $dS = (r-q) S dt + \sigma(t, S) S dW$ and price a path-dependent product like a barrier, **do you get the right answer?**

The short answer, due to Bergomi and others, is: you get the right spot-smile answer, but you do not get the right forward-smile answer, and barriers are forward-smile products. This is the senior-quant insight that determines whether LV is "conceptually sound" for barrier pricing. The honest answer is **conditionally**: yes for delta-1 hedging and for spot-smile vega, no for products whose value depends on the dynamics of the smile through time.

The Bergomi result is worth stating crisply because it is the heart of the review. In Section 4.2 (*Modeling the dynamics of the local volatility function*) Bergomi observes that the local volatility model has the unique property that its local volatility function is *frozen* — once you calibrate it today, it never changes. Spot moves over time, the model traverses different points $(t, S_t)$ in the frozen function, but the function itself is fixed. The instantaneous volatility realized by the model is the conditional expectation $E[\bar{\sigma}_t^2 \mid S_t = S] = \sigma(t, S)^2$. That conditional expectation property is exact and is shared by **every** stochastic-volatility model that calibrates to the same spot smile — Heston, SABR, Bergomi-2-factor, all of them. What is **not** shared is the dynamics: those alternative models produce richer forward smiles than LV, and they price forward-starting and barrier-knock products differently.

The validator's job is not to say "LV is wrong". LV is exactly right for what it is designed to do (reproduce today's European prices). The job is to say: **the desk is using LV for products that depend on the dynamics of the smile, not just on the static smile. Here is the model risk that creates, here is what we need to monitor to detect it, and here are the conditions under which we approve.**

If you go into a conceptual soundness review of LV with a binary pass/fail mindset, you will produce a worthless report. The right output is conditional approval with a documented, monitorable list of limitations. That is what regulators want, and it is what the desk actually needs to manage the book.

### Solution

#### The five-area review template

I structure every conceptual soundness review against the same five areas. Filling in this template is the deliverable.

```
┌────────────────────────────────────────────────────────────────┐
│ AREA 1: Theory appropriateness                                 │
│   Is the theoretical foundation a good fit for this use case?  │
│   What are the alternatives, and why is this one chosen?       │
├────────────────────────────────────────────────────────────────┤
│ AREA 2: Assumption reasonableness                              │
│   List every assumption explicitly. For each one: is it        │
│   realistic for the application? What breaks it? How does the  │
│   model degrade when it breaks?                                │
├────────────────────────────────────────────────────────────────┤
│ AREA 3: Literature benchmarking                                │
│   What does academic and practitioner literature say about     │
│   this model for this use case? Are there known failure modes? │
├────────────────────────────────────────────────────────────────┤
│ AREA 4: Mathematical correctness                               │
│   Is the derivation sound? Boundary conditions? Convergence?   │
│   Parameter constraints? Calibration well-posed?               │
├────────────────────────────────────────────────────────────────┤
│ AREA 5: Limitation documentation                               │
│   What can the model NOT do? Where do we expect it to fail?    │
│   What is the monitoring plan?                                 │
└────────────────────────────────────────────────────────────────┘
```

#### Area 1 — Theory appropriateness

**Use case.** Pricing knock-out and knock-in barrier options on liquid single-stock equity underlyings, maturities 1 month to 18 months, strikes from 70% to 130% of spot, daily monitoring frequency.

**Theory in one sentence.** Given the listed-option implied-vol surface today, construct the unique local volatility function $\sigma(t, S)$ that reproduces it, then price the barrier using the SDE $dS = (r-q) S dt + \sigma(t, S) S dW$ by either PDE or Monte Carlo.

**Why LV is on the table.** Barriers are not vanilla — they pay off contingent on the path crossing a level. Reflexively using Black-Scholes with a single ATM vol gives the wrong answer because the wing vols matter. Reflexively using Heston or a 2-factor model gives a defensible answer but adds five-plus parameters with their own calibration risk. LV is the **minimal upgrade** that exactly reproduces every listed vanilla price.

**Where LV is conceptually right.** Pricing exotics whose value is dominated by today's smile and not by how that smile evolves: e.g., short-dated path-dependent products where most of the optionality is determined by the spot's current distribution at maturity (vanilla in disguise).

**Where LV is conceptually wrong.** Pricing exotics whose value depends on how the smile **evolves** through time: forward-starting options, cliquets, long-dated barriers whose forward-skew dynamics matter, and any product where vol-of-vol or vega-of-vega is a first-order driver.

**Alternatives considered:**

| Model | Reproduces today's smile? | Forward smile dynamics | Calibration complexity | Verdict |
|---|---|---|---|---|
| Black-Scholes (flat vol) | No | Static | 1 parameter | Inappropriate (misses skew) |
| **Dupire LV** | **Yes (exactly)** | **Frozen, deterministic** | **Non-parametric, daily** | **Candidate** |
| SVI + smoothing | Yes (spot only, not pricer) | n/a (not a pricer) | 5 params per slice | Used for the surface, not for pricing |
| Heston | Approximately | Stochastic, mean-reverting | 5 params | Candidate (alternative) |
| 2-factor Bergomi | Approximately | Stochastic, richer term-structure | $\ge 6$ params | Candidate (more accurate, more cost) |

**Conclusion on Area 1.** LV is **defensibly appropriate** for short-to-medium dated single-stock barriers where the dominant model risk is spot-smile mispricing, conditional on the desk explicitly accepting the forward-smile model risk and on the validation report flagging that risk for monitoring.

#### Area 2 — Assumption reasonableness

I list every assumption, then rate it.

| # | Assumption | Realistic for use case? | What breaks it? |
|---|---|---|---|
| A1 | Markets are arbitrage-free and the input surface satisfies butterfly + calendar arbitrage conditions | Realistic IF the surface is pre-cleaned | Bad quotes, illiquid wings, stale prices |
| A2 | A unique local volatility function exists | True by Dupire's theorem, given A1 | Surface violates monotonicity in T or convexity in K |
| A3 | The local volatility function is **frozen** (no time-evolution, no stochastic shocks) | NOT realistic, but is the defining feature of LV | Real markets have stochastic vol; LV is a deterministic-volatility approximation |
| A4 | $S$ is a continuous diffusion (no jumps) | Reasonable for most listed single names intraday, less so over earnings dates | Earnings, M&A, halts |
| A5 | Risk-free rate $r$ and dividend yield $q$ are deterministic | Reasonable at single-name horizon | Long-dated; cross-asset wrapped products |
| A6 | The discretization of $\sigma(t, S)$ from quoted option prices is well-conditioned (denominator $\partial^2 C / \partial K^2 \gt 0$) | NOT always realistic at the wings | Sparse wings, bid-ask wider than butterfly value |
| A7 | The numerical scheme (PDE or MC) converges to the SDE solution | Realistic with adequate grid/path counts | Coarse grids near the barrier |
| A8 | The model's implied forward smile matches the market's forward smile | NOT realistic — this is the central limitation | Any product whose value depends on forward-smile dynamics |

The two big amber/red rows are A3 and A8. They are the **same** observation looked at from two angles: LV freezes the local-vol surface, which forces the model's forward smile to be deterministic. That is fine for products that only see today's smile, and a fundamental misrepresentation of risk for products that see the forward smile.

#### Area 3 — Literature benchmarking

Bergomi's *Stochastic Volatility Modeling* (2016) devotes Chapter 2 to local volatility and is the canonical reference. The relevant results are:

- **Bergomi §2.2 (From prices to local volatilities).** Existence and uniqueness of $\sigma(t, S)$ given an arbitrage-free surface; Dupire's formula in closed form. The conditional-expectation result $E[\bar{\sigma}_t^2 \mid S_t = S] = \sigma(t, S)^2$ holds for every stochastic-vol model that calibrates to the same surface.
- **Bergomi §3.2 (Forward-start options in the local volatility model).** Once LV is calibrated to the spot smile, the forward-smile dynamics are determined — the desk does not get to choose them. They are typically much "flatter" than the market's actual forward smile, which is the classic LV mispricing on cliquets and forward-starting structures.
- **Bergomi §4.2 (Modeling the dynamics of the local volatility function).** The LV model is the unique calibrating model whose local volatility function is frozen; all richer models price forward-smile risk differently.

Putting these three together: LV is the **best** model for spot-smile fit (by construction, it is exact), and the **worst** model for forward-smile dynamics among the standard calibrating models. For short-dated barriers where the spot smile dominates, LV is defensible. For long-dated cliquets and forward-starting structures, it is not — and the Bergomi text spells this out.

The desk's reliance on LV for the in-scope products (1- to 18-month single-name barriers) is **literature-supported** for the short end of the maturity range and **literature-questioned** at the long end. The validation conclusion will reflect that.

#### Area 4 — Mathematical correctness

These checks are quick because the math is well-known:

- **Derivation.** Dupire's formula is derived from the Kolmogorov forward equation; the derivation is standard and reproduced in the chapter (§27.2.1).
- **Positivity.** $\sigma^2(t, S) \ge 0$ is required and is enforced by the no-arbitrage conditions on the surface (positive butterfly density, monotone-in-T option prices). If the surface violates these, the calibration cannot produce a real $\sigma$.
- **Boundary.** At $S \to 0$ and $S \to \infty$, the implementation needs explicit boundary conditions (typically a zero-second-derivative or absorbing boundary depending on the product).
- **Convergence.** PDE solver: standard Crank-Nicolson or implicit schemes converge $O(\Delta t + \Delta S^2)$. MC: $O(1/\sqrt{N})$ as usual; for barrier products use a continuity correction (Broadie-Glasserman-Kou) on coarse time grids.
- **Calibration well-posedness.** The Dupire formula is **point-wise** in $(K, T)$, so the calibration is "stable" in the sense that one bad quote affects one local-vol point. But this is also where LV gets noisy: a wing quote with high uncertainty produces a wing local-vol with high uncertainty, and barriers near the wings inherit that noise. Smoothing of the input surface (SVI fit) before differentiation is standard practice; the validator should confirm it is done.

I would tick all five boxes as **passes**, with a note on the wing-quote sensitivity flagged into Area 5.

#### Area 5 — Limitation documentation

The validator's responsibility is to make every limitation explicit and to tie each one to a monitoring control. The desk does not get to wave them away.

| Limitation | Why it exists | Monitoring control |
|---|---|---|
| Forward-smile is too flat | LV is frozen | Track LV-implied forward smile vs market forward smile for top 5 listed names; alert on relative deviation greater than 30 percent |
| Smile dynamics not stochastic | Defining feature of LV | Compare LV daily price moves to market quote moves; alert on persistent bias by moneyness bucket |
| Wing local-vol is noisy | Dupire denominator small at wings | Cap wing local-vol at $\pm 3$ standard deviations of rolling 60-day median; alert when cap binds |
| No jump risk | Pure diffusion assumption | Exclude earnings windows from LV pricing or use a jump overlay |
| Sensitive to input surface quality | Local at each $(K, T)$ | SVI pre-smoothing required; reject if butterfly arbitrage detected on cleaned surface |
| Cannot price products with vol-of-vol exposure | Stochastic vol not in the model | **Product-list cap**: LV not permitted for cliquets, forward-starting options, or maturities $\gt 18$ months |

The product-list cap is critical and is the most important sentence in the report. **LV is approved for products that depend on the spot smile; LV is not approved for products that depend on the dynamics of the smile.**

#### The validator's challenge questions

These are the questions I would put to the desk in the open-question phase of the review. The desk has to answer in writing.

1. **What is the desk's hedging strategy for vega exposure on a barrier?** If the answer is "we hedge spot-vega with the LV-implied vegas", press: does the desk also hold vol-of-vol risk? If yes, LV cannot hedge it — so what is the hedge?
2. **Show me the LV-implied forward smile for a 6-month forward-starting option on AAPL today, and compare it to the listed 6-month forward smile.** What is the difference? What does the desk do about it?
3. **At what moneyness do the wing local-vols get capped by the post-processing?** Show me 30 days of cap-binding history. If it binds frequently, the desk is silently masking surface noise.
4. **What is the recalibration policy if the input surface fails the no-arbitrage tests?** Manual override? Stale prior? Halt pricing? Each has different model risk.
5. **Walk me through the worst-case barrier mispricing the desk has experienced in the last 12 months.** What was the root cause? Was it a model limitation, a calibration issue, or a market anomaly? How was it remediated?
6. **What products would force you to upgrade off LV?** If the desk cannot name them, the review is incomplete.

#### Conclusion

**LV is conceptually sound for the in-scope use case (short-to-medium dated single-stock barriers, listed-name underlyings), conditional on:**

- The product-list cap: no cliquets, forward-starting options, or maturities longer than 18 months.
- The six monitoring controls in the Area 5 table.
- Annual revalidation, or revalidation triggered by any extension of the product list, by any addition of an illiquid underlying, or by any monitoring breach that persists more than 5 business days.

**LV is conceptually inappropriate for** any product whose value depends materially on the dynamics of the smile (forward-starting, cliquets, very long-dated barriers). The desk has an open action item to scope a 2-factor stochastic-vol model for those products, with a target validation date.

### ASCII Diagrams: Soundness Flowchart and LV Coverage Map

**The conceptual soundness flowchart.** Where does each area feed into the conclusion?

```
                ┌─────────────────────────────────┐
                │  Step 0: Define the use case    │
                │   (products + maturities +      │
                │    underlyings + horizon)       │
                └──────────────┬──────────────────┘
                               │
       ┌───────────────────────┼───────────────────────┐
       ▼                       ▼                       ▼
 ┌──────────┐         ┌─────────────────┐       ┌─────────────┐
 │ Area 1:  │         │ Area 2:         │       │ Area 3:     │
 │ Theory   │         │ Assumptions     │       │ Literature  │
 │ fit?     │         │ realistic?      │       │ supports?   │
 └────┬─────┘         └──────┬──────────┘       └──────┬──────┘
      │                      │                         │
      └──────────────┬───────┴───────────┬─────────────┘
                     │                   │
                     ▼                   ▼
              ┌─────────────┐    ┌────────────────┐
              │ Area 4:     │    │ Area 5:        │
              │ Math        │    │ Limitations    │
              │ correct?    │    │ documented?    │
              └──────┬──────┘    └────────┬───────┘
                     │                    │
                     └─────────┬──────────┘
                               ▼
                  ┌─────────────────────────────┐
                  │ Validator's challenge       │
                  │ questions to the desk       │
                  └──────────────┬──────────────┘
                                 ▼
                ┌────────────────────────────────────┐
                │ Conclusion (one of three):         │
                │  (a) APPROVED                      │
                │  (b) APPROVED WITH CONDITIONS      │
                │  (c) NOT APPROVED — revise model   │
                └────────────────────────────────────┘
```

**The Dupire LV "where it works / where it doesn't" map:**

```
Maturity →     1m    3m    6m    1y    2y    5y
              ┌────┬────┬────┬────┬────┬────┐
Vanilla       │ ✓✓ │ ✓✓ │ ✓✓ │ ✓✓ │ ✓✓ │ ✓✓ │  LV reproduces by construction
              ├────┼────┼────┼────┼────┼────┤
Knock-out     │ ✓  │ ✓  │ ✓  │ ✓~ │ ✗  │ ✗  │  fine short, drifts long
              ├────┼────┼────┼────┼────┼────┤
Knock-in      │ ✓  │ ✓  │ ✓  │ ✓~ │ ✗  │ ✗  │
              ├────┼────┼────┼────┼────┼────┤
Fwd-start     │ ✗  │ ✗  │ ✗  │ ✗  │ ✗✗ │ ✗✗ │  LV forward smile too flat
              ├────┼────┼────┼────┼────┼────┤
Cliquet       │ ✗  │ ✗  │ ✗✗ │ ✗✗ │ ✗✗ │ ✗✗ │  vol-of-vol exposure
              └────┴────┴────┴────┴────┴────┘
  ✓✓ = approved   ✓ = approved   ✓~ = approved with monitoring
  ✗ = not approved              ✗✗ = strongly inappropriate
```

### Production Notes

- **Conceptual soundness reviews live in writing.** A verbal sign-off is worthless when the model fails. Every assumption, every limitation, every condition must be in the report.
- **The validator is independent of the model developer.** SR 11-7's "effective challenge" requires this. If the LV model was built by the desk's quant, the validator cannot also be the desk's quant. Different reporting line, different incentives.
- **Conditional approvals are normal.** Most Tier 1 models get conditional approvals with monitoring, not unconditional approvals. A clean unconditional approval should make you suspicious.
- **The "product-list cap" is the most enforceable condition.** It is checked at trade entry; the order management system can block trades on capped products if it knows the LV model is the pricer. Get this wired into the trade workflow, not just into the report.
- **Re-do the review when the use case changes.** A model approved for single-name barriers is **not** automatically approved for basket barriers, for currency-translated equity, or for any extension of the product list.

### Pitfalls and How to Avoid Them

1. **Treating conceptual soundness as a math review.** It is not. The math can be right and the model still wrong for the job. Always start from "what is the use case", not from "what is the model".
2. **Approving "the model" without naming the products.** Conceptual soundness is a function of (model, use). Approving Dupire LV without naming the in-scope products is not an approval; it is an open-ended liability.
3. **Forgetting the forward smile.** This is the LV-specific trap: the model looks great on European pricing benchmarks and silently mis-prices forward-starting structures. If your review does not address forward-smile dynamics, it is not a Dupire review.
4. **Smoothing away the wing-noise without disclosing it.** The desk's surface-smoother is part of the model. Caps and floors on wing local-vols are model assumptions; they belong in the assumption table.
5. **Missing the recalibration policy.** A model that recalibrates daily is operationally a different model from one that recalibrates weekly. The conceptual soundness of "daily LV" and "weekly LV" are not the same; weekly LV is exposed to surface staleness that daily LV is not.
6. **Approving with vague monitoring.** "We will monitor model performance" is not a control. Every limitation in Area 5 must have a quantitative trigger, a person responsible, and an escalation path.
7. **No exit criteria.** The validator must specify what would trigger a re-review or de-approval. Without exit criteria, the conditional approval drifts into unconditional over time.

### Interview-Ready Summary

- Conceptual soundness asks "is this model right for this job?", not "is the math right?".
- Dupire LV reproduces today's smile exactly but freezes the forward smile; that is the central conceptual limitation.
- The five-area template (theory, assumptions, literature, math, limitations) gives you a defensible structure.
- The Bergomi result $E[\bar{\sigma}_t^2 \mid S_t = S] = \sigma(t, S)^2$ holds for **all** calibrating models — what differs is the dynamics, and that is where LV and stochastic-vol diverge.
- Conditional approval with a product-list cap and monitoring controls is the realistic outcome for a Tier 1 review.
- The validator's challenge questions are not a formality — they are how the review uncovers what the desk has not thought through.

---

<a id="exercise-3"></a>

## Exercise 3: VaR Backtesting with Traffic Light, Kupiec, Christoffersen (see 27.2.2)

### Problem

You run market risk at a mid-tier bank. The desk in question holds a **USD 100M SPX delta-one book** (long index futures and equivalent ETF cash). The risk system produces a daily **99% 1-day VaR** estimate from a historical simulation engine using a 250-day lookback. Your assignment from the head of model risk is to backtest the model over the most recent 250 trading days, classify it in the **Basel traffic-light** framework, and run the **Kupiec POF** (proportion-of-failures) test and the **Christoffersen independence** test. Produce: a structured methodology, a runnable Python script that generates the synthetic 250-day series, computes daily VaR, counts exceptions, computes the traffic-light zone, and runs both LR tests. Interpret the results in a validation-report style.

### Conceptual Framework: The Senior Quant's Perspective

VaR backtesting is one of those topics where the **mechanics are simple and the interpretation is hard**. Anyone can count exceptions. Almost nobody, in my experience, gets the interpretation right.

Here is the standard mistake: a desk reports "4 exceptions in 250 days at 99% VaR — green zone, model passes". That sentence is half-right and very dangerous. The traffic-light zone is a coarse pass/fail bucket designed for regulatory reporting; it ignores three things that matter for production risk management.

**First, it ignores when the exceptions happened.** Four exceptions clustered in a single stressed week tell you something very different from four exceptions spread evenly across the year. The clustered version is a model that is fine in calm markets and breaks down in stress — which is exactly when you need VaR to be reliable. Adjacent-day clustering of that kind is what the Christoffersen independence test catches (multi-day cluster detection requires the duration-based extensions), and it is the test that adds the most value over a raw exception count.

**Second, it ignores how far the exceptions were from VaR.** A breach by 1% of VaR is a different event from a breach by 50% of VaR. The traffic light does not look at breach magnitude, but you should — it is the difference between "model is slightly underestimating tail" and "model is missing a risk factor entirely". For full reporting, look at *expected shortfall* of the breach days alongside the breach count.

**Third, the expected number of exceptions in 250 days at 99% is exactly 2.5.** Not 0. Not 1. 2.5. The Basel green zone runs from 0 to 4, but **0 exceptions is also a signal**: the model is probably too conservative, which is its own model-risk issue (capital efficiency, under-estimation of risk-adjusted return, traders ignoring VaR limits because they "always have headroom"). A model that always under-shoots reality is no more "correct" than one that always over-shoots. Kupiec catches both directions.

A senior quant working in model validation also knows that the traffic-light zone has **policy** consequences. In banking supervision the zone determines a multiplier on regulatory capital — yellow zones push the multiplier up, red zones can trigger a regulator-mandated model revalidation or suspension. So a "green zone" is not just a self-congratulation; "yellow zone" is a real cost increase; "red zone" is a serious incident. You are not just describing the model; you are deciding how much capital it will require.

The other thing I tell every junior validator: **250 days is a small sample for the question being asked**. The 99% VaR has expected exception count $0.01 \times 250 = 2.5$. The Poisson standard deviation of the count is $\sqrt{2.5} \approx 1.58$. That means even a perfectly calibrated VaR will randomly land anywhere from 1 to 5 exceptions in a typical 250-day window. The traffic light is generous on purpose: the green zone (0-4) is roughly a one-sided binomial 95% bound around 2.5. **Do not over-interpret the exact exception count.** Use it to flag concern, then run the LR tests for the statistical case.

Finally, the **independence test is the underrated half of the analysis**. In production I have seen many books that count exceptions in the green zone and yet fail Christoffersen badly — because every exception happens in one or two specific weeks. The unconditional rate looks fine; the dynamics are wrong. That is a model that needs a volatility-clustering correction (GARCH, EWMA), not a fundamental revision. Christoffersen tells you which kind of fix you need.

### Solution

#### Step 1: Set up the backtest framework

For a 1-day 99% VaR, the testing framework is:

1. **Generate (or pull) the realized P&L series** for the 250 days.
2. **Generate the VaR estimates** for each of those days using the model under test (here: historical simulation with a 250-day rolling window — you need *separate* lookback history for the days under test, so in practice you have a 500-day series with the model rolling through the second half).
3. **Define an exception**: $\mathbb{1}\{ \mathrm{PnL}_t \lt -\mathrm{VaR}_t \}$ (sign convention: VaR is a positive number; a PnL less than $-\mathrm{VaR}$ means a loss bigger than VaR).
4. **Count exceptions** over the 250-day window.
5. **Classify** in the traffic-light zone.
6. **Run Kupiec POF** to test the unconditional coverage hypothesis.
7. **Run Christoffersen independence** to test whether breaches are clustered.
8. **Optionally combine into Christoffersen conditional coverage** $LR_{CC} = LR_{POF} + LR_{IND} \sim \chi^2_2$.

#### Step 2: Mathematical formulas

For 99% VaR over $T = 250$ days, let $p = 0.01$, let $x$ be the observed exception count, and let $\hat p = x/T$.

**Kupiec POF test (unconditional coverage):**

$$
LR_{POF} = -2 \Big[ (T-x) \ln(1-p) + x \ln p - (T-x) \ln(1-\hat p) - x \ln \hat p \Big].
$$

Under $H_0: \hat p = p$, $LR_{POF} \sim \chi^2_1$. Reject at 95% if $LR_{POF} \gt 3.84$.

**Edge cases:** if $x = 0$, the second and fourth terms are taken as 0 (via the convention $0 \ln 0 = 0$). If $x = T$ similarly with the first and third terms.

**Christoffersen independence test.** Build a 2x2 transition matrix where state 1 is "breach" and state 0 is "no breach". Let $n_{ij}$ be the count of transitions from state $i$ to state $j$ over the 249 day-pairs. Define the conditional and unconditional breach probabilities:

$$
\hat \pi = \frac{n_{01} + n_{11}}{n_{00} + n_{01} + n_{10} + n_{11}}, \qquad \hat \pi_0 = \frac{n_{01}}{n_{00} + n_{01}}, \qquad \hat \pi_1 = \frac{n_{11}}{n_{10} + n_{11}}.
$$

Then

$$
LR_{IND} = -2 \Big[ (n_{00} + n_{10}) \ln(1 - \hat \pi) + (n_{01} + n_{11}) \ln \hat \pi - n_{00} \ln(1 - \hat \pi_0) - n_{01} \ln \hat \pi_0 - n_{10} \ln(1 - \hat \pi_1) - n_{11} \ln \hat \pi_1 \Big].
$$

Under $H_0: \hat \pi_0 = \hat \pi_1$, $LR_{IND} \sim \chi^2_1$. Reject at 95% if $LR_{IND} \gt 3.84$.

**Joint conditional coverage:**

$$
LR_{CC} = LR_{POF} + LR_{IND} \sim \chi^2_2.
$$

Reject at 95% if $LR_{CC} \gt 5.99$.

**Basel traffic light cutoffs at 99% VaR over 250 days:**

| Zone | Exceptions in 250 days | Interpretation |
|---|---|---|
| Green | 0-4 | Acceptable |
| Yellow | 5-9 | Investigate; supervisory multiplier may apply |
| Red | $\ge 10$ | Regulator classifies as unacceptable; firm response: model revisions and proactive supervisor engagement |

#### Step 3: Synthetic 250-day SPX backtest — runnable Python

The following script generates a synthetic 250-day SPX return series, computes a USD 100M delta-one book's daily P&L, computes 99% historical-simulation VaR with a 250-day rolling lookback, counts exceptions, classifies in the traffic-light zone, and runs Kupiec POF and Christoffersen independence tests. It prints the expected output at the bottom.

```python
"""
Chapter 27, Exercise 3: VaR backtesting with traffic light + Kupiec + Christoffersen.

Synthetic 250-day SPX-style daily return series, USD 100M delta-one book.
Run: python ch27_ex3_backtest.py
"""

import numpy as np
from scipy import stats

# -------------------------------------------------------------------
# Configuration
# -------------------------------------------------------------------
NOTIONAL_USD = 100_000_000.0     # USD 100M SPX delta-one book
CONFIDENCE_LEVEL = 0.99          # 99% VaR
TAIL_PROB = 1.0 - CONFIDENCE_LEVEL  # p = 0.01
LOOKBACK_DAYS = 250              # historical simulation window
BACKTEST_DAYS = 250              # days under test
SEED = 27

# Synthetic regime: ~250 days of "calm" daily vol ~0.9%, then a 15-day
# elevated-vol regime (~2.2%) mid-series to create realistic clustering
# of breaches. All numbers are illustrative.
CALM_VOL_DAILY = 0.009
STRESS_VOL_DAILY = 0.022
STRESS_START = LOOKBACK_DAYS + 100  # stress window lives inside backtest period
STRESS_LEN = 15

# -------------------------------------------------------------------
# Step 1: Generate synthetic SPX-style daily return series (500 days)
# -------------------------------------------------------------------
rng = np.random.default_rng(SEED)
total_days = LOOKBACK_DAYS + BACKTEST_DAYS  # = 500
returns = rng.normal(loc=0.0, scale=CALM_VOL_DAILY, size=total_days)

# Inject the stress window with a fatter-tailed t-distribution
stress_idx = np.arange(STRESS_START, STRESS_START + STRESS_LEN)
stress_returns = stats.t.rvs(df=4, size=STRESS_LEN,
                              random_state=rng) * STRESS_VOL_DAILY
returns[stress_idx] = stress_returns

# -------------------------------------------------------------------
# Step 2: Compute daily P&L and rolling 99% historical-simulation VaR
# -------------------------------------------------------------------
# P&L on a USD 100M delta-one long SPX book = notional * return
pnl = NOTIONAL_USD * returns  # array of length 500

# For each day t in the backtest window (the last 250 days), VaR_t uses
# the prior LOOKBACK_DAYS of P&L history. VaR_t is the negative 1st
# percentile of those P&L observations (positive number = loss magnitude).
backtest_start = LOOKBACK_DAYS                            # day index 250
backtest_end = LOOKBACK_DAYS + BACKTEST_DAYS              # day index 500
backtest_pnl = pnl[backtest_start:backtest_end]           # length 250

var_estimates = np.zeros(BACKTEST_DAYS)
for i in range(BACKTEST_DAYS):
    t = backtest_start + i
    window = pnl[t - LOOKBACK_DAYS : t]
    var_estimates[i] = -np.quantile(window, TAIL_PROB)   # positive USD

# -------------------------------------------------------------------
# Step 3: Count exceptions (days where loss > VaR)
# -------------------------------------------------------------------
losses = -backtest_pnl                                    # positive = loss
breaches = (losses > var_estimates).astype(int)           # 0/1 sequence
num_exceptions = int(breaches.sum())
expected_exceptions = TAIL_PROB * BACKTEST_DAYS

# -------------------------------------------------------------------
# Step 4: Traffic-light classification
# -------------------------------------------------------------------
def basel_traffic_light(x):
    """Basel traffic-light zone at 99% VaR over 250 days."""
    if x <= 4:
        return "GREEN"
    elif x <= 9:
        return "YELLOW"
    else:
        return "RED"

zone = basel_traffic_light(num_exceptions)

# -------------------------------------------------------------------
# Step 5: Kupiec POF test (unconditional coverage)
# -------------------------------------------------------------------
def kupiec_pof(x, T, p):
    """
    Kupiec POF likelihood-ratio test for unconditional coverage.
    H0: observed breach rate equals stated VaR tail probability p.
    Returns (LR_pof, p_value, reject_at_95).
    """
    if x == 0:
        # Edge case: ln(0) terms collapse using the 0*ln(0) = 0 convention
        lr = -2.0 * (T * np.log(1.0 - p))
    elif x == T:
        lr = -2.0 * (T * np.log(p))
    else:
        phat = x / T
        log_lik_h0 = (T - x) * np.log(1.0 - p) + x * np.log(p)
        log_lik_h1 = (T - x) * np.log(1.0 - phat) + x * np.log(phat)
        lr = -2.0 * (log_lik_h0 - log_lik_h1)
    p_val = 1.0 - stats.chi2.cdf(lr, df=1)
    return lr, p_val, lr > stats.chi2.ppf(0.95, df=1)

lr_pof, p_pof, reject_pof = kupiec_pof(num_exceptions,
                                       BACKTEST_DAYS,
                                       TAIL_PROB)

# -------------------------------------------------------------------
# Step 6: Christoffersen independence test
# -------------------------------------------------------------------
def christoffersen_independence(breach_series):
    """
    Christoffersen independence test for clustering of breaches.
    H0: P(breach today | breach yesterday) = P(breach today | no breach
    yesterday). Returns (LR_ind, p_value, reject_at_95) and the
    transition matrix.
    """
    b = np.asarray(breach_series, dtype=int)
    # Build transition counts over 249 pairs
    n00 = int(np.sum((b[:-1] == 0) & (b[1:] == 0)))
    n01 = int(np.sum((b[:-1] == 0) & (b[1:] == 1)))
    n10 = int(np.sum((b[:-1] == 1) & (b[1:] == 0)))
    n11 = int(np.sum((b[:-1] == 1) & (b[1:] == 1)))

    total = n00 + n01 + n10 + n11
    pi_hat = (n01 + n11) / total
    # Conditional rates (guard against zero denominators)
    pi0 = n01 / (n00 + n01) if (n00 + n01) > 0 else 0.0
    pi1 = n11 / (n10 + n11) if (n10 + n11) > 0 else 0.0

    def safe_log(z):
        return np.log(z) if z > 0 else 0.0

    log_lik_h0 = (
        (n00 + n10) * safe_log(1.0 - pi_hat)
        + (n01 + n11) * safe_log(pi_hat)
    )
    log_lik_h1 = (
        n00 * safe_log(1.0 - pi0) + n01 * safe_log(pi0)
        + n10 * safe_log(1.0 - pi1) + n11 * safe_log(pi1)
    )
    lr = -2.0 * (log_lik_h0 - log_lik_h1)
    # numerical guard: tiny negative values from floating-point ⇒ 0
    lr = max(lr, 0.0)
    p_val = 1.0 - stats.chi2.cdf(lr, df=1)
    return lr, p_val, lr > stats.chi2.ppf(0.95, df=1), (n00, n01, n10, n11)

lr_ind, p_ind, reject_ind, (n00, n01, n10, n11) = (
    christoffersen_independence(breaches)
)

# -------------------------------------------------------------------
# Step 7: Joint conditional coverage
# -------------------------------------------------------------------
lr_cc = lr_pof + lr_ind
p_cc = 1.0 - stats.chi2.cdf(lr_cc, df=2)
reject_cc = lr_cc > stats.chi2.ppf(0.95, df=2)

# -------------------------------------------------------------------
# Step 8: Report
# -------------------------------------------------------------------
print("=" * 68)
print(" 99% 1-day VaR backtest: USD 100M SPX delta-one book")
print(" (synthetic data, illustrative; seed={})".format(SEED))
print("=" * 68)
print(" Backtest days:                 {:d}".format(BACKTEST_DAYS))
print(" Expected exceptions (1%):      {:.1f}".format(expected_exceptions))
print(" Observed exceptions:           {:d}".format(num_exceptions))
print(" Basel traffic-light zone:      {}".format(zone))
print("-" * 68)
print(" Kupiec POF (unconditional coverage)")
print("   LR_POF:     {:7.4f}    df=1   crit@95={:.2f}"
      .format(lr_pof, stats.chi2.ppf(0.95, df=1)))
print("   p-value:    {:7.4f}".format(p_pof))
print("   reject H0?  {}".format("YES" if reject_pof else "no"))
print("-" * 68)
print(" Christoffersen independence")
print("   Transition counts: n00={}, n01={}, n10={}, n11={}"
      .format(n00, n01, n10, n11))
print("   LR_IND:     {:7.4f}    df=1   crit@95={:.2f}"
      .format(lr_ind, stats.chi2.ppf(0.95, df=1)))
print("   p-value:    {:7.4f}".format(p_ind))
print("   reject H0?  {}".format("YES" if reject_ind else "no"))
print("-" * 68)
print(" Joint conditional coverage (Christoffersen CC)")
print("   LR_CC:      {:7.4f}    df=2   crit@95={:.2f}"
      .format(lr_cc, stats.chi2.ppf(0.95, df=2)))
print("   p-value:    {:7.4f}".format(p_cc))
print("   reject H0?  {}".format("YES" if reject_cc else "no"))
print("=" * 68)
```

**Expected output (seed=27).** Running the script with the seed above reproduces the following exactly. The synthetic stress window lives inside the backtest period; the 250-day rolling lookback eventually absorbs the stress days into its history, which **inflates** the VaR estimate on post-stress days and suppresses some breaches that a faster-adapting model would have flagged. The result is a pedagogically interesting pattern: the Basel zone is GREEN and Kupiec passes, yet the Christoffersen independence test rejects because the four breaches contain a consecutive pair.

```
====================================================================
 99% 1-day VaR backtest: USD 100M SPX delta-one book
 (synthetic data, illustrative; seed=27)
====================================================================
 Backtest days:                 250
 Expected exceptions (1%):      2.5
 Observed exceptions:           4
 Basel traffic-light zone:      GREEN
--------------------------------------------------------------------
 Kupiec POF (unconditional coverage)
   LR_POF:      0.7691    df=1   crit@95=3.84
   p-value:     0.3805
   reject H0?  no
--------------------------------------------------------------------
 Christoffersen independence
   Transition counts: n00=242, n01=3, n10=3, n11=1
   LR_IND:      4.1070    df=1   crit@95=3.84
   p-value:     0.0427
   reject H0?  YES
--------------------------------------------------------------------
 Joint conditional coverage (Christoffersen CC)
   LR_CC:       4.8761    df=2   crit@95=5.99
   p-value:     0.0873
   reject H0?  no
====================================================================
```

(The qualitative takeaway — GREEN zone, Kupiec passes, but Christoffersen independence rejects on a single consecutive-pair transition — is exactly the kind of "regulatory framework signs off, but the dynamics test flags trouble" pattern that motivates running both LR tests alongside the traffic light.)

#### Step 4: Interpretation in a validation-report style

The headline numbers are **4 exceptions versus 2.5 expected, Basel zone GREEN, Kupiec POF $LR_{POF} \approx 0.77$ ($p \approx 0.38$, no reject), Christoffersen independence $LR_{IND} \approx 4.11$ ($p \approx 0.043$, REJECT), joint Christoffersen CC $LR_{CC} \approx 4.88$ ($p \approx 0.087$, no reject at the 95% threshold).** The pedagogical lesson here is the one that matters most in production: **a Basel-green model can still fail an LR test, and that failure is meaningful.**

Unpacking each result:

- **Traffic light: GREEN.** Four breaches in 250 days falls inside the green band (0-4). On the regulatory dashboard alone, this model would draw no immediate supervisory attention.
- **Kupiec POF: does not reject.** Four exceptions versus the 2.5 expected is well within the unconditional binomial noise band ($\sqrt{2.5} \approx 1.58$). The rate is statistically consistent with a true 1% tail. This rules out the "tails are too thin" hypothesis at this sample size.
- **Christoffersen independence: REJECTS.** The transition matrix is $n_{00}=242, n_{01}=3, n_{10}=3, n_{11}=1$. The unconditional breach rate $\hat\pi \approx 4/249 \approx 0.016$ versus the conditional rate after a breach $\hat\pi_1 = 1/4 = 0.25$. The ratio $\hat\pi_1 / \hat\pi \approx 15{:}1$ is what the LR machinery flags: even one consecutive-pair transition out of four total breaches is statistically anomalous against an iid Bernoulli null. The qualitative reading: breaches are **clustered**, not independent.
- **Joint CC: borderline non-reject.** $LR_{CC} \approx 4.88$ versus a 95% critical of 5.99 ($p \approx 0.087$). The combined test is sensitive to both the rate and the dynamics; here the rate is fine and the dynamics fail, and the joint statistic lands in the "trouble but not statistically definitive at 95%" bucket. At a 90% test level it would reject.

The diagnostic pattern — **rate OK, dynamics not OK** — points at a specific failure mode: the model's tail thickness is roughly right *on average*, but the model is not adapting fast enough to volatility-regime changes. In this synthetic, the rolling 250-day historical-simulation lookback eventually pulls the stress days into its history, which inflates VaR on post-stress days and masks what would otherwise be more breaches. Meanwhile, the few breaches that do occur are concentrated where the regime is changing fastest, producing the consecutive-day cluster.

The actionable validation conclusions:

1. **Do not let the Basel-green zone close the file.** This is the central lesson. The regulator's traffic-light test is necessary but not sufficient. Escalate the Christoffersen rejection to Model Risk Committee for review even though the zone is green.
2. **The failure mode is volatility-regime adaptation, not tail thickness.** Recompute the VaR using an EWMA volatility weighting (e.g., RiskMetrics $\lambda = 0.94$) or a GARCH overlay to adapt faster to regime changes; re-backtest.
3. **Re-test independence on the next 250-day window.** A single rejection on 250 days is suggestive; a recurring rejection across rolling windows is decisive.
4. **Do not relax the 99% VaR or the lookback window to "fix" the backtest.** That is the textbook bad response. Fix the model to capture regime change, then revalidate.
5. **Audit the input data**: confirm no missing days, no data-quality breaks during the stress window. (See Ch 25 territory.)
6. **Report breach magnitude alongside count.** Inspect each of the four breach days — particularly the magnitudes of the consecutive pair — to quantify how far the realized loss exceeded VaR. A small consecutive pair is less alarming than a 3-sigma consecutive pair.

The validation report would carry the LR statistics, the transition matrix, a time-series plot of breach indicators against VaR, the breach-magnitude table, and the action plan above. The headline finding in the executive summary would read: **"Basel zone GREEN; Kupiec POF passes; Christoffersen independence REJECTS at 95% ($p \approx 0.043$). Recommend model review for volatility-regime adaptation, irrespective of the green zone."**

### ASCII Diagrams: Traffic-Light Tree, Breach Timing, LR Logic

**Traffic-light decision tree:**

```
                   ┌─────────────────────────┐
                   │ Count exceptions in 250 │
                   │ days at 99% VaR         │
                   └────────────┬────────────┘
                                │
            ┌───────────────────┼───────────────────┐
            ▼                   ▼                   ▼
        x ≤ 4               5 ≤ x ≤ 9             x ≥ 10
            │                   │                   │
            ▼                   ▼                   ▼
        ┌───────┐           ┌────────┐          ┌──────┐
        │ GREEN │           │ YELLOW │          │ RED  │
        └───┬───┘           └───┬────┘          └──┬───┘
            │                   │                  │
            ▼                   ▼                  ▼
       ┌───────────┐    ┌───────────────┐   ┌──────────────┐
       │ Acceptable│    │ Capital       │   │ Model revisi-│
       │           │    │ multiplier;   │   │ ons required;│
       │ + run     │    │ investigation │   │ regulator    │
       │ Kupiec /  │    │ + remediation │   │ engagement;  │
       │ Christof- │    │ plan          │   │ possible     │
       │ fersen for│    │               │   │ suspension   │
       │ confirma- │    │               │   │              │
       │ tion      │    │               │   │              │
       └───────────┘    └───────────────┘   └──────────────┘
```

**Exception-timing plot (schematic, illustrative).** Each `X` marks an exception day; the bracketed segment marks the stress regime (backtest days 101-115). The four breaches at backtest days 44, 73, 111, 112 are what the script actually produces with `seed=27`.

```
Backtest day:  1                                                             250
               |---------------------------------[stress 101-115]-------------|
                                                 |               |
                                                 |               |
Exception:     . . X . . . X . . . . . . . . . . X X . . . . . . . . . . . . .
                   ↑       ↑                     ↑↑
                 day 44   day 73            days 111, 112
                 (calm,   (calm,            (consecutive pair
                  pre-    pre-               inside stress
                  stress) stress)            window)
```

(The two isolated pre-stress breaches sit comfortably with the expected ~2.5/250 rate — Kupiec is happy. The consecutive pair at days 111-112 inside the stress window is the single $n_{11}=1$ transition, and that one transition is enough for Christoffersen to reject independence at $p \approx 0.043$. The rest of the post-stress backtest looks artificially quiet because the rolling lookback has now ingested the stress days and inflated its VaR estimate — which is *why* the model fails independence in production: regimes mean-revert, but VaR's memory does not catch up in time.)

**Kupiec vs Christoffersen — what each rejects:**

```
                  ┌───────────────────────────────────────┐
                  │       Both tests applied              │
                  └─────────────────┬─────────────────────┘
                                    │
              ┌─────────────────────┼─────────────────────┐
              ▼                                           ▼
      Kupiec rejects?                            Christoffersen rejects?
              │                                           │
   ┌──────────┼──────────┐                     ┌──────────┼──────────┐
   ▼                     ▼                     ▼                     ▼
  NO                    YES                   NO                    YES
   │                     │                     │                     │
   │            Rate is wrong: model           │           Clustering is significant:
   │            tail is too thin or            │           breach yesterday raises
   │            too thick. Fix: re-fit         │           breach today. Fix: add
   │            distributional tail.           │           volatility-clustering
   │                                           │           dynamics (GARCH, EWMA).
   │                                           │
   └─→  No statistical issue on this           └─→  Independence holds, conditional
        sample.                                     on the rate being correct.
```

### Production Notes

- **Run all three tests, every backtest.** Not just the traffic light. The LR tests catch issues the zone count misses.
- **Use a stable random seed for synthetic backtests in unit tests**, but never for production. Production backtests are run on real P&L and real VaR estimates.
- **Track the time-series of exception count over a rolling 250-day window.** A jump from 2 to 7 exceptions over a few weeks is a more useful signal than the absolute count.
- **VaR backtests are walk-forward by construction.** The VaR for day $t$ uses only data up to $t-1$. Do not look-ahead bias the test by using returns from day $t$ in the lookback.
- **Document the exception list in the validation report.** Date, P&L, VaR, breach magnitude in USD, regime context. Forensics on each exception is where the real model risk findings come from.
- **Yellow zone is policy-relevant, not just informational.** Get ahead of it: the day the count crosses 4, the report goes to Model Risk Committee. Do not wait for an end-of-quarter review.
- **Red zone (10+) is an incident, not a finding.** Trigger the incident-response runbook from §27.6; suspend new trades under the model if policy requires; engage the supervisor proactively.

### Pitfalls and How to Avoid Them

1. **Reporting only the traffic-light zone.** Green-zone models can still fail Kupiec or Christoffersen. The zone is a coarse summary; the LR tests are the substance.
2. **Off-by-one on the lookback.** Day $t$'s VaR uses days $t-\mathrm{lookback}$ to $t-1$, **not** including day $t$. A surprisingly common bug; produces lookahead and artificially small exception counts.
3. **Using a sign convention that hides the breach.** VaR is conventionally reported as a positive number representing the loss threshold; P&L is signed. The breach condition is $\mathrm{PnL}_t \lt -\mathrm{VaR}_t$. Get this wrong and your exception count is the complement of the truth.
4. **Computing Christoffersen with a transition matrix that includes the first day's state.** The independence test counts transitions over 249 day-pairs in a 250-day sequence; the first day's state itself is not a transition. Most textbook implementations get this right; a hand-rolled implementation can be off-by-one.
5. **Treating $LR \lt 3.84$ as proof of model correctness.** Failing to reject $H_0$ is not the same as accepting it. A small sample (250 days) has low power against the alternative; the model could be wrong and the test could still fail to reject.
6. **Adjusting the VaR percentile post-hoc.** "We had 7 exceptions at 99%, but it would have been 4 at 99.2%" is not a fix; it is a confession. The 99% is the policy; the model has to match it.
7. **Excluding the stress window from the backtest.** Equivalent to grading the model on calm days only. Never do this; the stress days are where VaR earns its keep.
8. **Ignoring breach magnitude.** Two 0.1%-of-VaR breaches are a different event from one 50%-of-VaR breach. Report the dollar size of each exception alongside the count.

### Interview-Ready Summary

- 99% 1-day VaR over 250 days has expected exception count $0.01 \times 250 = 2.5$; Basel green = 0-4, yellow = 5-9, red = 10+.
- Kupiec POF tests **unconditional coverage** (is the rate right?); Christoffersen independence tests **clustering** (are breaches dependent?); $LR_{CC} = LR_{POF} + LR_{IND}$ tests both at once.
- A green-zone model can still fail the LR tests; a model that fails Kupiec needs a tail fix, a model that fails Christoffersen needs a regime/dynamics fix.
- Critical values: $\chi^2_{1, 0.95} = 3.84$, $\chi^2_{2, 0.95} = 5.99$.
- The 250-day sample is small (Poisson SD on the count is ~1.58); do not over-interpret an exact count.
- Always report **count, zone, both LR tests, breach magnitude, exception timing**, and a remediation plan — not just the zone.

---

## References

- Bergomi, *Stochastic Volatility Modeling*, §2.2 (From prices to local volatilities) and §3.2 (Forward-start options in the local volatility model) — Dupire formula, existence/uniqueness of the local volatility function, and the canonical statement that LV reproduces the spot smile but generates a frozen, deterministic forward-smile dynamic. Used for Exercise 2.
- Bergomi, *Stochastic Volatility Modeling*, §4.2 (Modeling the dynamics of the local volatility function) — the LV model is the unique calibrating model with a frozen local volatility function; all richer models share $E[\bar{\sigma}_t^2 \mid S_t = S] = \sigma(t, S)^2$ but differ in dynamics. Used for Exercise 2.
- Federal Reserve & OCC (2011), *Supervisory Guidance on Model Risk Management (SR 11-7 / OCC 2011-12)* — model risk governance expectations, validation principles, three lines of defense, conceptual soundness vs outcomes analysis. Used as framing for Exercises 1 and 2.
- Kupiec (1995), "Techniques for Verifying the Accuracy of Risk Measurement Models" — unconditional coverage / proportion-of-failures test; the formula used in Exercise 3.
- Christoffersen (1998), "Evaluating Interval Forecasts" — conditional coverage and independence tests for VaR backtesting; the formula used in Exercise 3.
- Basel Committee on Banking Supervision (1996), *Supervisory Framework for the Use of Backtesting in Conjunction with the Internal Models Approach to Market Risk Capital Requirements* — original traffic-light test definition, green / yellow / red zones for 250-day, 99% VaR backtests, and the supervisory-multiplier framework. Used for Exercise 3.

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part B →](ch27_solutions_b.md) | [Part C →](ch27_solutions_c.md) | [Part D →](ch27_solutions_d.md)**
