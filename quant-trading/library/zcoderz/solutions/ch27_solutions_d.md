# Chapter 27 Solutions - Part D: Governance, Incidents, Uncertainty & Deployment

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part B →](ch27_solutions_b.md) | [Part C →](ch27_solutions_c.md)**

> **Production focus.** Exercises 10–14 cover the four hardest-to-mock parts of a model risk shop: writing the documents an examiner will actually open, running an incident in real time without losing the desk's confidence, putting honest error bars on a model price, and getting a new model into production without breaking the old one. Numbers in this file are clearly labelled illustrative; the workflows are how production teams really do it.

---

## Quick Navigation

Jump to exercise:

- [Exercise 10: Model Documentation Package (Spec + Validation + Card)](#exercise-10)
- [Exercise 11: Incident Response Playbook for Calibration Failure](#exercise-11)
- [Exercise 12: Model Uncertainty via Bootstrap (Parameter Uncertainty)](#exercise-12)
- [Exercise 13: Shadow Mode Testing Plan with Success Criteria](#exercise-13)
- [Exercise 14: Multi-Model Averaging with Divergence Alerts](#exercise-14)

---

<a id="exercise-10"></a>

## Exercise 10: Create Model Documentation Package (Spec + Validation + Card) (see 27.5.3)

### Problem

Produce a full documentation template for a specific model and fill it in for a concrete case. Required artefacts:

1. **Model Specification Document** — the mathematical and implementation contract.
2. **Independent Validation Report** — what model risk (MRM) wrote after challenging the model.
3. **Model Card** — the one-page summary for senior stakeholders and examiners.

Use the **Heston stochastic-volatility model for vanilla SPX listed options** as the worked example. Walk through what each section must contain, then fill in an illustrative example. Explain explicitly **what an examiner (Fed / OCC) actually reads first** when they ask for "the file" on your Tier 1 model.

### Conceptual Framework: The Senior Quant's Perspective

The first time you live through an SR 11-7 examination, the most surprising thing is how little of the conversation is about *math*. The examiner reads three things, in this order, and forms an opinion in about an hour:

1. **The Model Card.** One page. Does it match what the firm actually uses the model for? Is the materiality tier consistent with the limits in the policy?
2. **The Validation Report.** They jump to "Limitations," "Findings," and "Approval status." Then they look at backtest tables. They do **not** start with the maths.
3. **The Model Spec.** Only opened if something in the Model Card or Validation Report looks inconsistent. Then they read the assumptions section first — never the derivations.

I have been on both sides. As a developer I once spent six weeks polishing a 60-page derivation in the Spec and three hours on the Model Card; the validator opened the Card, found that the "scope" line said "European options 1–6 month" but the desk had used the same calibration to mark a 2Y autocallable, and that single inconsistency turned into a six-month remediation. **The Card was wrong because it was the part nobody owned.** Lesson: write the Card first, the Spec second, and treat the Validation Report as a *separate* author's voice (it is, by SR 11-7 design — the validator is independent of the developer).

The second lesson: documents go stale. Heston's correlation parameter ρ might drift from −0.72 to −0.45 over a year of regime change. If your Spec still says "ρ typically in [−0.85, −0.60]" you have a stale-doc finding before the examiner has read a single equation. **Plan for the document to be a living artefact, not a project deliverable.** Tie a Spec/Card refresh to the annual revalidation cycle (and to any material change). The Change Log is what makes that defensible.

The third lesson — and the one that makes the difference between a "minor finding" and a Matter Requiring Attention (MRA) — is **the limitations section**. Examiners want to see that you know what the model *can't* do. A Heston Spec that lists "no jumps; constant parameters; calibration may hit ρ floor in stress" is a *strong* document. A Spec that brags about the FFT being O(N log N) but doesn't mention the Feller-violation handling is weak.

### Solution

I give the **structure** for each document (what every section must contain and why), then fill in **illustrative content** for Heston on vanilla SPX. Numbers are made up but consistent — the same Heston example threads through Card, Spec, and Validation Report.

#### Part 1: Model Specification Document — Structure

The Spec is the technical contract. It is authored by the **model developer** and signed by the **model owner**. SR 11-7 §III "Model Development, Implementation, and Use" is the parent reference. Required sections:

| Section | Purpose | Length |
|---|---|---|
| 1. Executive Summary | Why this model exists; materiality; tier | 1 page |
| 2. Business Use & Scope | Allowed products, maturities, regions; explicitly out-of-scope items | 1 page |
| 3. Mathematical Formulation | SDEs, characteristic function, pricing PDE/integral | 3–5 pages |
| 4. Assumptions & Limitations | Each modelling choice and what it costs you | 1–2 pages |
| 5. Implementation | Algorithm, numerical method, parameter bounds, libraries | 2–3 pages |
| 6. Data Requirements | Inputs, frequency, quality checks, lineage | 1–2 pages |
| 7. Output Interpretation | What "price" means; Greeks definitions; valid ranges | 1–2 pages |
| 8. Calibration Procedure | Objective, weights, solver, restart policy | 1 page |
| 9. Performance Benchmarks | Expected RMSE / fit quality at calibration | 1 page |
| 10. Change Log | Version history with approvals | continuous |
| 11. References | Literature, internal precedents | 1 page |

#### Part 2: Model Specification — Illustrative Fill (Heston on SPX vanilla)

**1. Executive Summary** *(numbers illustrative)*

- **Purpose**: Risk-neutral pricing and Greeks for European vanilla SPX listed options used by the SPX index-vol desk.
- **Scope**: European calls/puts, maturity 7D to 180D, listed strikes only.
- **Materiality**: Daily vega notional approximately USD 8M; gross option notional approximately USD 1.2B (illustrative; updated quarterly from the inventory).
- **Tier**: Tier 1 (direct mark-to-market input to a regulated trading book).
- **Owner**: Index-vol desk quant lead.
- **Validator**: MRM equity-derivatives team (independent reporting line).
- **Current version**: 2.3.1 (see Change Log).

**2. Business Use & Scope**

- **In scope**: Marking and Greeks for SPX listed European options at standard CBOE strikes/expiries; intraday repricing for hedging; end-of-day PnL attribution.
- **Out of scope** (explicit): SPX-style index variance swaps (use the variance-swap replication model VAR-22); American-style index proxies (use trinomial model AME-04); SPX exotic structures with path dependence (use exotic engine EX-19, which uses Heston only as a control variate); cross-asset baskets.

**3. Mathematical Formulation**

The model is the Heston (1993) stochastic-volatility SDE under the pricing measure $\mathbb Q$:

$$
dS_t = (r - q) S_t dt + \sqrt{v_t} S_t dW^{(1)}_t
$$

$$
dv_t = \kappa (\theta - v_t) dt + \sigma \sqrt{v_t} dW^{(2)}_t
$$

$$
d\langle W^{(1)}, W^{(2)} \rangle_t = \rho dt
$$

with parameters $(v_0, \kappa, \theta, \sigma, \rho)$ where $v_0$ is the initial instantaneous variance, $\kappa$ is the mean-reversion speed, $\theta$ is the long-run variance, $\sigma$ is the vol-of-vol, and $\rho$ is the correlation between spot and variance innovations.

Pricing is done via the Carr–Madan FFT against the Heston characteristic function $\phi_T(u)$. The European call price at log-strike $k = \log K$ and damping $\alpha \gt 0$ is

$$
C(k, T) = \frac{e^{-\alpha k}}{\pi} \int_0^\infty \mathrm{Re}\left[ e^{-iuk} \psi_T(u) \right] du, \qquad \psi_T(u) = \frac{e^{-rT} \phi_T(u - (\alpha+1)i)}{\alpha^2 + \alpha - u^2 + i(2\alpha + 1) u}.
$$

The **Feller condition** $2 \kappa \theta \ge \sigma^2$ keeps $v_t \gt 0$ almost surely. In practice we run with a *soft* Feller penalty (see §4 Limitations).

**4. Assumptions & Limitations**

- **A1**: Continuous trading, no transaction costs, no dividends beyond a continuous proportional yield $q$. *Cost*: Sub-week options misprice by approximately 2–5 cents per option-USD-of-spot near ex-div days; we apply a discrete-dividend correction at the surface-build layer (out of scope of this Spec; see DIV-08).
- **A2**: Constant parameters over each calibration window (one trading day). *Cost*: PnL attribution carries a "parameter drift" residual; see Performance Benchmarks.
- **A3**: No jumps in spot. *Cost*: Out-of-the-money short-dated wings under-price by approximately 10–25 bps of vol relative to market in calm regimes and considerably more in dislocations; the surface model (Ch 22) carries this slack via SVI butterfly fit, but the Heston engine does **not** by itself replicate the wing.
- **A4**: Single variance factor. *Cost*: Term-structure misfit beyond approximately 6 months; we therefore cap maturity at 180D in scope.
- **A5**: Feller condition is enforced *softly* — a quadratic penalty $\lambda \cdot \max(0, \sigma^2 - 2\kappa\theta)^2$ with $\lambda = 10^4$ is added to the calibration objective. In stressed regimes Feller is often violated; the penalty keeps $\sigma^2 / (2 \kappa \theta)$ within approximately [0.6, 1.4] empirically (illustrative range from a 250-day backtest).

**5. Implementation**

- **Algorithm**: Carr–Madan FFT with $N = 2^{12}$ grid points, log-strike step $\Delta k = 0.005$, damping $\alpha = 0.75$.
- **Calibration solver**: Levenberg–Marquardt with multi-start (5 starts: previous-day fit, ATM Black–Scholes seed, and three random perturbations).
- **Parameter bounds**: $v_0, \theta \in [10^{-4}, 1.0]$; $\kappa \in [0.1, 20]$; $\sigma \in [0.01, 3.0]$; $\rho \in [-0.95, 0.0]$.
- **Convergence**: Stop on relative tolerance $10^{-6}$ in objective or 200 iterations; non-convergence triggers fallback (see Calibration Procedure).
- **Library/version**: internal `vol_engines==2.3.1`, depends on `numpy==1.26.4`, `scipy==1.13.0`, `numba==0.59.1`. Container: `vol-engines:2.3.1-ubuntu2204` pinned by SHA.
- **Hardware**: Production cluster runs the calibration in approximately 1.2 seconds end-to-end on the standard 16-core node.

**6. Data Requirements**

- Mid-price quotes for SPX listed options at all standard strikes within ±25% moneyness of forward and all listed expiries within scope; minimum of 80 quotes for the calibration to be considered valid.
- SPX index level (continuous), interest-rate curve (OIS for discounting), dividend yield curve (implied from listed forwards).
- **Quality gates** before calibration: (i) no negative implied vols; (ii) static-arbitrage check (put-call parity within USD 0.02; calendar arbitrage on raw mids); (iii) bid-ask spread at most 5× rolling median for the (strike, expiry) cell. Failures trigger the data-quality playbook (see Exercise 11 / §27.6.3 Playbook 2).
- **Lineage**: All inputs tagged with `(source, snapshot_ts, qc_version)`. Snapshots immutable in the data lake (see §27.5.4 Audit Trails).

**7. Output Interpretation**

- **Price**: Mid-price; bid-ask is added separately by the desk's pricing-policy layer.
- **Greeks**: Delta and gamma are *first* and *second* derivatives of price with respect to spot at fixed parameters (i.e., model-Greeks under "sticky parameter" regime). Vega is the derivative with respect to a uniform shift of $\sqrt{v_0}$ — note this is **vega per unit of spot-vol**, not per unit of $v_0$. The model's Greeks differ from a sticky-strike Black–Scholes Greek; the difference is a documented and monitored residual (see §27.4 Greeks Validation).
- **Valid ranges**: Output prices must be non-negative; delta in [0, 1] for calls; gamma non-negative; vega non-negative. Out-of-range outputs trigger a Sev 1 alert.

**8. Calibration Procedure**

- **Frequency**: Daily, at 16:30 ET (post-close), against the 16:15 ET snapshot.
- **Objective**: Weighted least-squares on implied vols, with weights inversely proportional to bid-ask spread squared (bps²):

$$
J(\boldsymbol\theta) = \sum_i w_i \left( \mathrm{IV}^{\mathrm{model}}_i(\boldsymbol\theta) - \mathrm{IV}^{\mathrm{market}}_i \right)^2 + \lambda \cdot \max(0, \sigma^2 - 2 \kappa \theta)^2.
$$

- **Restart policy**: On non-convergence, fall back to (i) previous-day parameters, (ii) 5-day median, (iii) Black–Scholes implied-vol surface as a stop-gap. (See Exercise 11.)
- **Acceptance**: Calibration is accepted if (a) optimizer reports convergence, (b) RMSE in vol-points is at most 1.0, (c) no parameter on a bound to within 1%, (d) Feller ratio $\sigma^2 / (2\kappa\theta) \in [0.5, 1.5]$.

**9. Performance Benchmarks** *(illustrative, from 250-day rolling window)*

- Calibration RMSE in vol-points: median 0.32, 95th percentile 0.52, 99th percentile 0.71.
- Calibration success rate: 99.2% (excluding 2 days of major data outages in the window).
- Parameter stability (90-day): $\kappa$ Z-score range [−2.3, 2.6]; $\rho$ Z-score range [−2.1, 1.9].
- Average pricing time per option: 35 microseconds (post-calibration FFT lookup).

**10. Change Log** *(illustrative)*

| Version | Date | Author | Change | Approver |
|---|---|---|---|---|
| 2.3.1 | YYYY-MM-DD | Dev quant | FFT damping tuned from 0.5 to 0.75 to reduce far-wing oscillation | MRM lead |
| 2.3.0 | YYYY-MM-DD | Dev quant | Added soft Feller penalty; widened ρ lower bound to −0.95 | Model Risk Committee |
| 2.2.5 | YYYY-MM-DD | Dev quant | Pinned numpy/scipy versions; SBOM update | Tech risk |

**11. References**

- Heston (1993), "A Closed-Form Solution for Options with Stochastic Volatility," *RFS*.
- Carr & Madan (1999), "Option Valuation Using the Fast Fourier Transform."
- Federal Reserve & OCC (2011), *SR 11-7 / OCC 2011-12 Supervisory Guidance on Model Risk Management*.
- Internal: §27.5.3 Documentation Standards; §27.4 Greeks Validation; §22.x Surface construction.

---

#### Part 3: Validation Report — Structure

The Validation Report is authored by the **independent validator** (MRM). The voice is **adversarial-but-fair**: the validator's job is to perform "effective challenge" (the SR 11-7 phrase). Required sections:

| Section | Purpose |
|---|---|
| 1. Executive Summary | Overall conclusion: approved / approved-with-findings / rejected |
| 2. Validation Scope | What was tested, what was *not* tested, and why |
| 3. Conceptual Soundness | Is Heston the right model for SPX vanillas? What are the alternatives? |
| 4. Quantitative Validation | Backtests, benchmarks, residual analysis |
| 5. Implementation Verification | Independent re-implementation, unit tests, code review |
| 6. Outcomes Analysis | Live PnL attribution, parameter stability, calibration health |
| 7. Limitations & Findings | What the model can't do; what MRM disagrees with |
| 8. Recommendations | Required (must do) vs Suggested (should do) |
| 9. Approval & Conditions | Sign-off with explicit conditions (limits, monitoring, re-validation date) |

#### Part 4: Validation Report — Illustrative Fill (Heston on SPX vanilla)

**1. Executive Summary**

- **Conclusion**: Approved with findings.
- **Tier**: 1.
- **Effective dates**: From (validation completion date) to (next annual revalidation date, 12 months later).
- **Material findings**: 2 (one on Feller-violation handling; one on overnight wing-fit degradation). Both have remediation plans with dates.
- **Conditions of use**: Maturity at most 180D; daily recalibration required; parameter-stability monitor (PSM-27) green for at least 5 of last 7 trading days, else restricted use.

**2. Validation Scope**

- **In scope**: Conceptual soundness; numerical implementation; calibration stability; pricing benchmark vs market; Greeks vs analytical Black–Scholes proxies; PnL attribution backtests over 250 trading days; stress scenarios.
- **Out of scope** (and why): American-style adjustments (separate model AME-04); jump corrections (handled in surface layer, not Heston); exotic structures (separate engine EX-19, validated independently).

**3. Conceptual Soundness**

MRM independently reviewed the choice of Heston vs three alternatives (SABR, local-vol, SVI parametric vol). Findings:

- Heston correctly captures the leverage effect (negative $\rho$) and skew shape in normal regimes.
- Compared to SABR: Heston is preferred for medium-term equity options because its mean-reversion in variance gives a sensible term structure that flat-β SABR does not (this is consistent with the published literature on equity-index vol modelling).
- Compared to local-vol (Dupire): Heston is *less* perfect-fit at calibration date but *more stable* over time. Local-vol's perfect fit is well known to over-fit and produces unstable Greeks. For the desk's hedging-driven use case, Heston is the correct trade-off.
- Compared to SVI: SVI is the surface model, not a dynamic model; it cannot produce a forward smile or path-dependent payoffs. The Heston/SVI pair (Heston for dynamics, SVI for arb-free interpolation) is the desk's standard, and MRM concurs.

**Conclusion**: Conceptually sound for in-scope products.

**4. Quantitative Validation** *(illustrative)*

- Calibration RMSE (in-sample, 250 days): median 0.31 vol-pts, 99th percentile 0.74 vol-pts.
- Out-of-sample (next-day): median RMSE 0.41 vol-pts.
- Bid-ask coverage: 87% of model mids within market bid-ask (compared to a Tier 1 expectation of at least 85%).
- Wing fit (5-delta OTM puts): RMSE 0.71 vol-pts, **degrades to 1.4 vol-pts during stress** (top decile of VIX). See Finding F2.
- Vega PnL explain (one-period): R² of 91% against actual MTM moves.

**5. Implementation Verification**

- MRM independently re-implemented the Carr–Madan FFT in a separate language stack and compared option-by-option against the production engine. Maximum disagreement 1.2 bps of vol on 50,000 quotes — within MRM's 5 bps tolerance.
- Code review: complete. One bug found and fixed during validation (off-by-one in the FFT index for in-the-money calls at the boundary); not material to historical PnL (verified by replay).
- SBOM (software bill of materials) submitted and matches the Spec; no known CVEs on the dependency tree as of validation date.

**6. Outcomes Analysis**

- 250-day live PnL attribution: 87% explained (delta + gamma + vega + theta + parameter drift). Residual mean approximately 0 (good — not biased). Residual standard deviation approximately 14 bps of book value.
- Parameter stability: $\rho$ drifted from approximately −0.72 to −0.65 over the window without triggering any alert; $\kappa$ jumped twice (both attributable to documented market events), both auto-recovered within 5 days.
- Calibration: 2 failures in 250 days (0.8%); both recovered via Level 2 fallback (5-day median). No incidents escalated to the Model Risk Committee.

**7. Limitations & Findings**

- **F1 (material)**: The soft Feller penalty design is sound, but the choice of $\lambda = 10^4$ is unmotivated in the Spec. *Required*: developer must document the sensitivity of fits and Greeks to $\lambda$ within 90 days.
- **F2 (material)**: Wing-fit RMSE degrades materially in stress regimes (1.4 vol-pts in stress vs 0.71 in calm). *Required*: surface-model carry of wing slack must be verified end-to-end with a tighter monitor; developer to confirm whether the wing residual flows into pricing for in-scope products or only for OTM exotics (which are out of scope here).
- **F3 (minor)**: Spec §3 cites Heston (1993) but does not cite the FFT formulation reference; *suggested* citation update.

**8. Recommendations**

- *Required*: Address F1 and F2 by stated dates (90 / 60 days).
- *Suggested*: Add a benchmarking section showing Heston vs SABR vs local-vol on 30 representative trading days; useful for future Model Risk Committee reviews.

**9. Approval & Conditions**

- Approved at Tier 1 for use within stated scope.
- **Conditions**: (a) maturity at most 180D; (b) calibration RMSE monitor (PSM-27.1) at most 1.0 vol-pts daily, escalation at 0.85; (c) Feller-ratio monitor (PSM-27.2) within [0.5, 1.5]; (d) annual revalidation; (e) re-validation triggered out-of-cycle if F1 or F2 remediation is missed.
- **Validator**: MRM Equity Derivatives lead (signed YYYY-MM-DD).
- **Approver**: Chief Model Risk Officer (signed YYYY-MM-DD).

---

#### Part 5: Model Card — Structure

The Model Card is **one page**. It is the artefact that travels — to the Risk Committee, to internal audit, to examiners, and (in redacted form) to clients on request. Required fields:

| Field | One-line guidance |
|---|---|
| Model Name | Short, unambiguous |
| Purpose | What it does, in one sentence |
| Scope | What's allowed (and a parenthetical "out of scope") |
| Inputs | High-level only |
| Outputs | What it produces |
| Performance (key KPI) | One headline metric + threshold |
| Limitations (top 3) | Plain English |
| Owner / Validator / Approver | Names or roles |
| Materiality / Tier | Number and tier |
| Last Validated / Next Review | Two dates |
| Change Log Pointer | Path to full log |

#### Part 6: Model Card — Illustrative Fill

```
+----------------------------------------------------------------------+
|  MODEL CARD                       (one page; print-friendly)          |
+----------------------------------------------------------------------+
|  Model Name      : HESTON-SPX-VANILLA v2.3.1                          |
|  Purpose         : Price and risk-manage European SPX listed options. |
|  Scope           : European SPX calls/puts, listed strikes,           |
|                    7D <= T <= 180D.  (NOT for path-dependent or       |
|                    long-dated; see Spec §2.)                          |
|                                                                       |
|  Inputs          : SPX spot + OIS curve + dividend yield + listed     |
|                    option quotes (>= 80 valid mids).                  |
|  Outputs         : Mid price, delta, gamma, vega, theta, rho.         |
|                                                                       |
|  Headline KPI    : Calibration RMSE = 0.32 vol-pts (median, 250D)     |
|                    Coverage of market BBO = 87%                       |
|                                                                       |
|  Top Limitations : 1) No jumps -> wing miss in stress (see F2)        |
|                    2) Constant params per day -> drift residual       |
|                    3) Maturity cap 180D                               |
|                                                                       |
|  Materiality     : ~USD 8M daily vega notional (illustrative)         |
|  Tier            : 1                                                  |
|                                                                       |
|  Owner           : Index-Vol Desk Quant Lead                          |
|  Validator       : MRM Equity Derivatives                             |
|  Approver        : Chief Model Risk Officer                           |
|                                                                       |
|  Last Validated  : YYYY-MM-DD                                         |
|  Next Review     : YYYY-MM-DD (12 months)                             |
|  Conditions      : F1 90d remediation; F2 60d remediation             |
|                                                                       |
|  Change Log      : /model_registry/heston-spx/changelog.md            |
+----------------------------------------------------------------------+
```

### ASCII Diagrams Where Helpful

**The documentation hierarchy and reader path.**

```
                +---------------------------------+
EXAMINER ------>|        MODEL CARD (1 page)      |   <-- read first
                +---------------------------------+
                              | (if inconsistent)
                              v
                +---------------------------------+
                |      VALIDATION REPORT          |   <-- read second
                |  (Findings, Limitations,        |       (executive summary,
                |   Approval, Conditions)         |        backtest tables)
                +---------------------------------+
                              | (if math question)
                              v
                +---------------------------------+
                |     MODEL SPECIFICATION         |   <-- read last
                |  (Assumptions, Calibration,     |       (assumptions,
                |   Numerical Method)             |        bounds, not derivation)
                +---------------------------------+
                              |
                              v
                +---------------------------------+
                |    CHANGE LOG / AUDIT TRAIL     |   <-- if doubt remains
                +---------------------------------+
```

**Authoring responsibility (who writes what).**

```
   Developer/Owner          MRM (Validator)         Risk Committee
        |                         |                       |
        |   writes Spec           |                       |
        +------------------------>|                       |
                                  |   writes Val Report   |
                                  +---------------------->|
                                                          |
                                                          |  approves /
                                                          |  conditions
                                                          v
   Card synthesised collaboratively but OWNED by Model Owner
   (Card is the single source of truth for outsiders; everything
   else is supporting evidence.)
```

### Production Notes

- **The Card lies most often.** It is the document furthest from the code and the easiest to forget. Tie its refresh to *any* Spec change with a hook in your model registry: a commit to the Spec without a corresponding Card review opens a ticket.
- **The Validation Report should not read like the Spec.** If your validator's report is a copy-edit of the developer's Spec with "Approved" stamped on it, you do not have independent validation. Examiners will read both side by side.
- **Materiality must be live, not historical.** "USD 8M vega" computed one year ago and not updated is a finding waiting to happen. Pull it from the inventory at the time of the report.
- **The Change Log is the bridge.** When an examiner asks "what changed since last validation?" the Change Log answers in 30 seconds; without it the answer takes weeks.

### Pitfalls and How to Avoid Them

- **Scope creep, undocumented.** The desk starts using Heston for 2Y autocallables "just for marks" and nobody updates the scope. *Fix*: a quarterly inventory-versus-usage reconciliation script.
- **Anonymous Card.** Owner/Validator/Approver listed as "the team." *Fix*: real roles (not personal names if the org rotates) on every Card; one accountable role per box.
- **Forward-looking Spec.** Spec describes the v2.4 you plan to build, not the v2.3.1 in production. *Fix*: Spec is always *as-built*; planned changes live in a separate Roadmap document.
- **Validation Report without conditions.** Approval written as "Approved" instead of "Approved with conditions X, Y, Z." *Fix*: most Tier 1 approvals should carry at least one condition; "unconditional" approval at Tier 1 is rare and signals shallow review.
- **No re-validation trigger language.** Document says "annual review" only; nothing on what would trigger out-of-cycle review. *Fix*: explicit re-validation triggers in §9 of the Validation Report (material change, monitoring breaches, regime shift, audit request).

### Interview-Ready Summary

- An examiner reads the Model Card first, the Validation Report second, the Spec only if needed. Write them in that order of importance, not in the order you happened to build the model.
- "Effective challenge" (the SR 11-7 phrase) means the Validation Report is written by someone *independent* of the developer, and reads as such: it lists findings, attaches conditions, and sets a re-validation calendar.
- The Limitations section is the most important section for credibility. A document that brags about strengths but is silent on weaknesses is a red flag.
- Documents go stale. Tie Card refresh to Spec change; tie Spec change to a Change Log entry; tie Change Log to the audit trail.
- Materiality in the Card must be live and reconciled against the inventory; "stale materiality" is one of the most common findings.

---

<a id="exercise-11"></a>

## Exercise 11: Incident Response Playbook for Calibration Failure (see 27.6.3)

### Problem

You wake up to a pager alert: the Heston SPX calibration ran at 16:30 last night, succeeded numerically, but reported an out-of-sample (this morning's pre-open) RMSE of 2.5 vol-pts versus the historical median of 0.4 vol-pts and the 99th percentile of 0.71. The pricing engine has flagged the model in yellow but **has not auto-halted**. Walk through the playbook end-to-end: detection → triage → containment → diagnosis → remediation → post-mortem. Include a severity (Sev 0–3) classification with criteria, a kill-switch decision tree, and stakeholder communications templates (initial alert, hourly update, all-clear).

### Conceptual Framework: The Senior Quant's Perspective

You have approximately 15 minutes from the time a Tier 1 model goes amber to the time someone senior calls you to ask whether they should halt the desk. The single most useful thing a playbook does is **prevent improvisation under stress**. You will be tired, the data may be ambiguous, and your judgement is worse than the playbook a sober version of you wrote last quarter.

Three rules I drill into anyone joining the team:

1. **Containment before diagnosis.** Stop the bleeding first; explain the bleeding later. If you have any doubt about whether to switch the desk to fallback pricing, switch. The cost of a 30-minute fallback shift is small; the cost of mis-marking a vol book for two hours is not.
2. **Comms cadence beats comms quality.** Senior stakeholders prefer a "still investigating, next update in 30 minutes" every 30 minutes to a single perfect note three hours later. Silence is the enemy.
3. **The Sev grade is a commitment.** Sev 1 means a specific set of people get woken up *now*. If you over-Sev you cry wolf; if you under-Sev you lose the desk's trust. Use the criteria, not vibes. And remember: severity can be upgraded, but downgrading mid-incident requires explicit sign-off.

The other thing senior quants learn the hard way: the *first* number is often wrong. A RMSE of 2.5 vol-pts could be (a) a real model break, (b) one stale far-OTM put with a bad bid in the calibration set, (c) the index-vol surface engine published yesterday's snapshot by mistake, or (d) the calibration converged to a local minimum that happens to be far off market. The triage step is about *which kind of wrong*, not *whether* wrong.

### Solution

I structure the answer in five parts: (i) severity definitions; (ii) the timed playbook; (iii) the kill-switch decision tree; (iv) the comms templates; (v) the post-mortem structure.

#### Part 1: Severity Classification (Sev 0 – Sev 3)

| Sev | Definition (illustrative thresholds) | Response time | Notification |
|---|---|---|---|
| **Sev 0** | Model produces invalid prices (NaN, negative, infinite Greeks); or model price outside market bid-ask by more than 10% on liquid mid-money quotes; or pricing engine offline; or **3+ consecutive calibration failures**; or **mathematical constraint violated (e.g., Feller condition, negative gamma)**; or **single-day parameter jump greater than 50%** | within 5 min | All on-call: model owner, MRM on-call, desk head, risk on-call, CRO if not resolved within 30 min |
| **Sev 1** | Calibration RMSE breaches the 99th percentile band for 2 consecutive runs; or model price-versus-market deviation 5%–10%; or parameter at bound for 2 days; or 1–2 (non-consecutive) calibration non-convergences | within 15 min | Model owner, MRM on-call, desk head |
| **Sev 2** | Calibration RMSE breaches the 95th percentile band, parameter z-score breach beyond 2.5 sigma, residual pattern alert | within 1 hour | Model owner, quant team distribution list |
| **Sev 3** | Single anomalous calibration that auto-recovers; minor parameter drift; documentation gap | next business day | Model owner only (logged) |

The exercise's scenario (RMSE 2.5 vol-pts versus 99th percentile of 0.71) is treated as **Sev 1** here. Strict reading of the RMSE rule needs 2 consecutive runs above the 99th-pct band, so this *one* run would default to Sev 2; but the magnitude is roughly 3.5× the 99th-percentile band — large enough that pre-emptive Sev 1 treatment is warranted while triage proceeds. It could become Sev 0 if (a) pricing outputs include any invalid values, (b) the deviation versus market bid-ask exceeds 10%, (c) the calibration is the third consecutive failure, (d) a math constraint is violated (Feller, negative gamma), or (e) a single-day parameter jump exceeds 50%. The first thing the on-call quant must do is **resolve which Sev** this is, fast.

#### Part 2: The Timed Playbook

I work in T+ minutes from the moment the pager fires. T = 0 is the alert; the desk opens approximately 09:30 ET. If the alert fires pre-open, you have the runway of "time until open" as your hard deadline.

**T+0 (alert fires)**

1. Acknowledge the page in the incident channel (`#incidents-mrm`) within 60 seconds. Acknowledgement is *not* a triage statement; it is "I have eyes on it."
2. Open the incident record (1-line summary, model ID, timestamp, alert link).
3. Tentatively classify the Sev. The default for "RMSE-far-above-99th-percentile" is **Sev 1**.

**T+1 to T+5 (containment)**

4. **Decide on containment** *before* you understand the cause. Two questions:
   - Is the pricing engine actively quoting from this model? If yes, **switch to last-known-good parameters or fallback model** for in-scope products. The fallback hierarchy is in the Spec §8 and Section 27.6.3 Playbook 1:
     - Level 1: previous-day Heston parameters (if at most 24 h old).
     - Level 2: 5-day median parameters.
     - Level 3: Black–Scholes with the SVI implied-vol surface.
     - Level 4: backup model (local-vol).
     - Level 5: manual pricing by senior trader, model used as guidance only.
   - Is there exposure that needs immediate re-mark? If the previous-night marks were already booked using the bad calibration, flag for early re-mark within the trade re-pricing window.
5. Post the first stakeholder message (Initial Alert template — see Part 4).

**T+5 to T+15 (triage)**

6. Pull and inspect the three things that explain 90% of these incidents:
   - **Data quality**: pull the calibration input set; run the static-arb checks; visualise residuals per-strike to see if one bad quote dominates. Typical smoking guns: a 5-delta put with a bid greater than its mid; a calendar that breaks call-monotonicity; a stale snapshot whose timestamp is from yesterday's close.
   - **Parameter trajectory**: where did the optimiser land? Did it hit a bound? Is ρ pinned at −0.95? Is σ at its upper bound? Compare to the parameter z-score history.
   - **Optimizer health**: did it converge or did it bail at max-iter? Was the multi-start consistent or did the 5 starts spread? A wide multi-start spread suggests multiple local minima — typical of a calibration problem with insufficient data.

**T+15 to T+60 (diagnosis)**

7. Form a *single* working hypothesis. Common diagnoses:
   - **D1**: A single bad quote (one option mid is wrong). Refit excluding it; if RMSE drops to normal, root cause is data, escalate to data engineering.
   - **D2**: Regime shift overnight (vol spike, big move in spot, news event); the model itself is fine but parameters genuinely shifted hard. Action: re-fit with wider bounds, increase calibration cadence, but model is still usable.
   - **D3**: Model genuinely broken (code regression, library upgrade, container drift). Action: roll back to previous version; full code-bug Playbook 3 applies.
   - **D4**: Static-arbitrage violation in the input surface — the upstream surface engine produced an arb-able snapshot, and Heston is doing the right thing by failing to fit it. Action: surface engine is at fault, not Heston.
8. Post the second stakeholder message (Update template, T+30 cadence).

**T+60 to T+180 (remediation)**

9. Apply the fix consistent with the working hypothesis:
   - D1: data fix at the source; re-run calibration; verify monitor returns to green.
   - D2: temporary widened bounds (documented decision); increase cadence to every 2 hours for the next 5 trading days; PSM-27 alerts shifted to "elevated regime" thresholds.
   - D3: roll back the last release; re-run; full release postmortem follows.
   - D4: notify surface-engine owner; if the surface engine can be re-run with fixed inputs, do so; otherwise revert to yesterday's surface snapshot.
10. **Validate the fix before declaring all-clear**. Run a smoke test:
    - re-calibrate against today's clean data;
    - reprice 50 representative options versus market mids;
    - check at least 85% within bid-ask;
    - check parameter z-scores all within 2σ;
    - check no parameter at a bound.

**T+180 (all-clear)**

11. Post the all-clear message (template Part 4). Restore normal cadence. Open the post-mortem ticket.

**T+1 day to T+5 days (post-mortem)**

12. Run the post-mortem per Part 5 below; write up findings and preventive actions; close the incident.

#### Part 3: Kill-Switch Decision Tree

The kill-switch is the controlled, documented decision to **stop quoting from a model** and move to fallback or manual pricing. It is reversible; it is logged; it is *not* the same as "rip the code out."

```
                  +-------------------------------+
                  |  Alert fires (RMSE >> 99th)   |
                  +---------------+---------------+
                                  |
                                  v
              +-----------------------------------------+
              |  Q1: Any invalid output? (NaN/neg/inf)  |
              +-----------------+-----------------------+
                  YES |                       | NO
                      v                       v
              +---------------+         +-----------------------------+
              | KILL-SWITCH:  |         | Q2: Model-vs-market         |
              | Sev 0;        |         | deviation > 10% on liquid?  |
              | switch to     |         +-------+---------------------+
              | fallback now  |              YES|                   |NO
              | + call CRO    |                 v                   v
              +---------------+        +---------------+   +-------------------+
                                       | KILL-SWITCH:  |   | Q3: Calibration   |
                                       | Sev 0;        |   | failed 3 in a row,|
                                       | switch +      |   | or math constraint|
                                       | call CRO      |   | violated, or      |
                                       +---------------+   | param jump > 50%? |
                                                           +---+-----------+---+
                                                            YES|        NO |
                                                               v           v
                                                       +-------------+ +----------+
                                                       | KILL-SWITCH:| | Q4: Bid- |
                                                       | Sev 0;      | | ask cov  |
                                                       | switch +    | | < 70%?   |
                                                       | call CRO    | +-+-----+--+
                                                       +-------------+   |     |
                                                                       YES|     |NO
                                                                          v     v
                                                                 +-----------+ +-----------+
                                                                 | RESTRICT  | | INVESTIGATE|
                                                                 | (no new   | | (model still|
                                                                 | trades;   | |  quoting;   |
                                                                 | hedges OK)| |  Sev 1/2)   |
                                                                 +-----------+ +------------+
```

Notes on the tree:

- "Kill-switch" means the pricing engine returns the **fallback model's** price for the affected products and tags the output `fallback=true` so downstream PnL systems know.
- "Restrict" is a softer step: existing positions keep being re-marked but no new trades can be quoted from the model. This is useful when uncertainty is too high to use, but invalidation is not certain.
- The decision authority lives with the **model owner** at Sev 1 and with the **CRO** (or delegate) at Sev 0. *In doubt → escalate.* The tree is deliberately conservative: it errs toward kill-switch over restrict.

#### Part 4: Stakeholder Communications Templates

**Template A: Initial Alert (T+0 to T+5)**

```
Subject: [SEV-1] HESTON-SPX-VANILLA calibration anomaly — investigating

Time:    HH:MM ET (T+0)
Model:   HESTON-SPX-VANILLA v2.3.1
Symptom: Out-of-sample RMSE = 2.5 vol-pts vs 99th-pct 0.71 vol-pts.
         Calibration converged; no invalid outputs detected.
Impact:  Pricing engine in YELLOW. Desk currently using last-known-good
         parameters per fallback Level 1 (timestamp HH:MM ET previous day).
Owner:   <quant on-call> | MRM on-call: <name> | Desk head notified: <name>
Next:    First update at T+30; full all-clear or escalation by T+180.
Link:    <incident dashboard>
```

**Template B: Hourly Update (T+30, T+60, ...)**

```
Subject: [SEV-1 UPDATE] HESTON-SPX-VANILLA — T+30

Status:    Investigating | Containing | Diagnosing | Remediating | Validating fix
Working hypothesis: <one sentence, e.g. "Stale snapshot from upstream surface engine">
Evidence so far:    <2-3 bullets>
Containment:        Fallback Level 1 active; no new trades quoted from primary model.
PnL estimate:       <bracket of impact if available; else 'not yet quantified'>
Next update:        HH:MM ET
```

**Template C: All-Clear (T+180 or later)**

```
Subject: [SEV-1 CLOSED] HESTON-SPX-VANILLA — all-clear at HH:MM ET

Total duration:  XX min
Root cause:      <one sentence>
Remediation:     <one sentence>
Validation:      Calibration RMSE back to YYY vol-pts (within band); 91% of
                 prices within market BBO; parameter z-scores all < 2 sigma.
PnL impact:      <USD figure, or "immaterial">
Post-mortem:     Scheduled <date>; preliminary preventive actions:
                 - <bullet>
                 - <bullet>
Open tickets:    <links>
```

#### Part 5: Post-Mortem Structure (run within 5 business days)

Use the 5-Whys plus a structured template (Section 27.6.4 has the canonical one). The deliverables are:

1. **Timeline reconstruction** (minute by minute from alert to all-clear).
2. **Root cause analysis** (5 Whys — for the illustrative case "stale snapshot", terminate at the calendar-edge bug in the snapshot publisher).
3. **PnL impact quantification** (re-mark all affected positions at the corrected calibration; book the difference as an incident-attributed PnL line).
4. **Preventive actions** with named owners and dates. Typical examples:
   - Add a snapshot-freshness gate to the calibration job; reject if data timestamp > N minutes from job start.
   - Add an end-to-end smoke test that runs the calibration against yesterday's data nightly and alerts if RMSE drifts by more than 10% versus last night's value.
   - Add a synthetic "bad-quote" canary to the calibration set in staging to test detection.
5. **Blameless framing**. The post-mortem is *not* about who; it is about which controls failed and which controls to add.

### ASCII Diagrams Where Helpful

**Incident timeline (the playbook as a one-page picture).**

```
   T+0       T+5            T+15           T+60            T+180
   |---------|---------------|---------------|---------------|
   ALERT     CONTAINMENT     TRIAGE          DIAGNOSIS       ALL-CLEAR
   - ack     - switch to     - data check    - working hyp   - validate
   - open    fallback        - param check   - decision      fix; restore
   ticket    - first comms   - optimizer     - apply fix     normal cadence
                              health         - second comms   - third comms

                    /-------------+--------------\
                    |             |              |
                  Sev 0         Sev 1          Sev 2
                  CRO call      desk + MRM     quant team
                  within 5 min  within 15 min  within 1 hour
```

**Decision/escalation chain.**

```
   Pager  ->  On-call quant  ---(Sev 0/1)--->  Model owner
                  |                                 |
                  | (always)                        | (Sev 0)
                  v                                 v
              Incident log <----------------+---  Desk head
                                            |        |
                                            +--(Sev 0)--> CRO
                                            |
                                            +-----> MRM on-call (Sev 0/1)
```

### Production Notes

- **The playbook is not the runbook.** Playbook = "what we do in this class of failure"; Runbook = "the exact commands and links to run it." A good incident-response system has both. The playbook is the audience-facing artefact (validators, examiners); the runbook is the engineer-facing artefact.
- **Drill quarterly.** Sev 1 drills should be scheduled; the on-call team must execute the playbook from the alert to all-clear against a synthetic event. Drills uncover stale dashboards, missing access, and dependency surprises far cheaper than a real incident does.
- **The "first number" rule.** Operations teams should be trained to assume the first number is wrong until corroborated. The triage step's purpose is to corroborate, not to act.
- **Stakeholder fatigue.** Over-Sev'ing causes the desk to stop reading alerts; under-Sev'ing causes them to lose trust in the model risk function. Calibrate the thresholds annually with the desk head.
- **What the examiners look for**: documented Sev definitions, evidence of quarterly drills, post-mortems on every Sev 0 / Sev 1, and a clear pattern of "preventive actions closed" within stated timelines. A history of preventive actions that quietly slip past their dates is a red flag.

### Pitfalls and How to Avoid Them

- **Diagnosing before containing.** Most common failure mode. The temptation is to "just understand it first" — meanwhile the desk is mispricing. *Rule*: containment within 5 minutes is non-negotiable.
- **Single-channel comms.** Email only; channel-only; no escalation if email lands in spam. *Fix*: incident channel + email + paging system, all redundant.
- **No clock on preventive actions.** The post-mortem lists 12 preventive actions, none of which have owners or dates. They evaporate. *Fix*: each preventive action must have a JIRA ticket with a named owner and a date; the model risk committee tracks them.
- **Re-using the same fallback.** Always falling back to "yesterday's parameters" makes the fallback no longer truly independent. *Fix*: rotate through fallback levels in drills; verify Level 3 / Level 4 actually work.
- **Hiding the PnL impact.** The incident cost USD X; not booking it as an attributable incident-PnL line is what creates audit issues, not the loss itself. *Fix*: explicit incident-PnL category in the desk's attribution report.

### Interview-Ready Summary

- Containment within 5 minutes; diagnosis is later. The cost of a brief fallback is small; the cost of mis-marked positions is large.
- Severity is criterion-based, not vibes-based. Sev 0 (invalid outputs, deviation greater than 10%, 3+ consecutive calibration failures, math-constraint violation, or single-day parameter jump greater than 50%) means the CRO is called; Sev 1 (RMSE breach, deviation 5%–10%) means model owner plus MRM plus desk head; Sev 2 is the quant team; Sev 3 is logged.
- The kill-switch decision tree has 4 yes/no questions: invalid outputs? deviation greater than 10%? 3 calibration failures (or math-constraint violation, or parameter jump greater than 50%)? bid-ask coverage below 70%? Each "yes" pushes toward kill or restrict.
- Comms cadence (T+0 alert, T+30 updates, all-clear) beats one perfect note. Silence is the enemy.
- The post-mortem's deliverable is preventive actions with owners and dates, tracked at the Model Risk Committee. Closed-on-time rate is the operational health metric.

---

<a id="exercise-12"></a>

## Exercise 12: Quantify Model Uncertainty via Bootstrap (Parameter Uncertainty) (see 27.7.2)

### Problem

Take a calibrated Heston (or SVI) model. Bootstrap-resample the calibration set $B = 1000$ times, recalibrate each replicate, obtain $B$ parameter vectors, reprice an exotic product on each replicate, and produce a 95% confidence interval (CI) on the price. Discuss what to report to the Risk Committee (point estimate, uncertainty, reserve). Provide runnable Python.

We will use a worked example: an illustrative **1-year, 90%-strike European put on SPX**, a vanilla-but-OTM product. The same machinery extends to digitals, barriers, etc.

### Conceptual Framework: The Senior Quant's Perspective

The single biggest mistake junior modellers make in front of the Risk Committee is **printing a single number**. A calibrated Heston price of USD 5.31M for a structured note is mathematically a *point estimate of a noisy functional*. If the next sales desk fight is over whether the reserve should be USD 200K or USD 800K, the answer comes from understanding the *distribution of that point estimate under reasonable perturbations of the inputs* — that is exactly what a bootstrap confidence interval tells you.

There are three distinct uncertainties in any model price (Section 27.7.2 lists them):

- **Parameter uncertainty** ($\sigma_{\mathrm{param}}$): the price moves around because the calibration is estimating parameters from finite, noisy market quotes. This is the part the bootstrap captures.
- **Specification uncertainty** ($\sigma_{\mathrm{spec}}$): the price moves around because Heston is the wrong model — local-vol or SABR would have given a different number. This is the multi-model job (Exercise 14).
- **Implementation uncertainty** ($\sigma_{\mathrm{impl}}$): the price moves around because FFT vs PDE vs Monte Carlo gives different answers. This is a numerical-analysis question.

The bootstrap on parameter uncertainty alone is *only one of three* components, but it is the most actionable. The risk officer wants a width on the price; the desk wants a reserve. Bootstrapping the calibration set is the cleanest, most honest, most defensible way to get there.

What I have seen go wrong in practice: people bootstrap **the option to be priced** (resample its history) — which is silly because the option is **the unknown**. Or they bootstrap **parameters** (perturb the correlation by some Gaussian fudge factor) — which mixes specification and parameter uncertainty incoherently. The correct thing is to bootstrap **the calibration data** (resample the quote set used to calibrate), re-run the **entire calibration**, and then reprice. That captures the parameter-estimation noise propagating to the price.

Two more subtleties:

- The **percentile method** for the CI takes order statistics of the empirical bootstrap distribution: the 2.5th and 97.5th quantiles for a 95% interval. With $B = 1000$ replicates, that is the 25th and 975th order statistics. The percentile method is simple, asymmetric-aware, and the right default for option-pricing bootstraps where the price distribution is often skewed (especially for OTM products with non-linear payoffs).
- For very skewed distributions, **BCa (bias-corrected and accelerated)** is the gold standard. The added value over percentile is largest when the underlying distribution is heavy-tailed. For most option bootstraps with $B \ge 500$, percentile is fine; for tail-heavy structured products, use BCa.

### Solution

I will walk through the workflow in five steps and provide a runnable Python skeleton. Numbers in the worked example are clearly labelled illustrative; the workflow is production-faithful.

#### Step 1: Define the calibration set

Call the original calibration set $\mathcal D = \\{ (K\_i, T\_i, \mathrm{IV}\_i) \\}\_{i=1}^n$ of liquid SPX option quotes. In our illustrative case $n = 120$ quotes spanning maturities 7D to 180D and strikes within ±25% of forward. A *resample with replacement* $\mathcal D^{(b)}$ is drawn $B = 1000$ times.

A key design choice: do you do an **i.i.d. (residual) bootstrap** or a **block bootstrap**?

- The quotes within a single snapshot are essentially cross-sectional (not a time series), so i.i.d. bootstrap is appropriate.
- If you are bootstrapping *across time* (rolling calibrations), use a *block bootstrap* that preserves temporal correlation. Section 27.7.2's framing is the single-snapshot version; that is what we do here.

#### Step 2: Recalibrate

For each $b = 1, \ldots, B$:

1. Resample $\mathcal D^{(b)}$ from $\mathcal D$ with replacement, keeping $n$ quotes.
2. Run the full calibration on $\mathcal D^{(b)}$ to obtain $\hat{\boldsymbol\theta}^{(b)} = (\hat v_0^{(b)}, \hat \kappa^{(b)}, \hat \theta^{(b)}, \hat \sigma^{(b)}, \hat \rho^{(b)})$.
3. Use a warm-start (the *full*-data calibration result) so each replicate converges quickly; in production this brings 1000 replicates to roughly a minute on a 16-core box.

#### Step 3: Reprice

For each $b$, compute the model price $P^{(b)} = P(\hat{\boldsymbol\theta}^{(b)}; \mathrm{product})$ of the target exotic. This gives the empirical price distribution $\{ P^{(b)} \}_{b=1}^B$.

#### Step 4: Summarise

- Point estimate: $\hat P = P(\hat{\boldsymbol\theta}; \mathrm{product})$ (the full-data calibration) or, alternatively, the bootstrap mean $\bar P = \frac{1}{B} \sum_b P^{(b)}$. Report both; their difference is the bootstrap *bias estimate*. A large bias suggests the calibration is noisy in a way that systematically displaces the point estimate.
- Standard error: $\widehat{\mathrm{SE}} = \mathrm{sd}\{ P^{(b)} \}$.
- 95% percentile CI: $[ P^{(b)}\_{(25)}, P^{(b)}\_{(975)} ]$ using approximately the 25th and 975th order statistics of the sorted bootstrap prices (`np.quantile(prices, q)` interpolates linearly between adjacent order statistics by default; use `method='lower'` for strict order statistics).
- If the empirical distribution is visibly skewed (e.g., the price is bounded below by zero), report BCa instead. SciPy has a clean implementation in `scipy.stats.bootstrap`.

#### Step 5: Reporting and reserve

What the Risk Committee wants is **three numbers and one decision**:

1. The headline price (full-data calibration).
2. The 95% CI half-width (the bootstrap-implied uncertainty).
3. The market bid-ask spread (for context — does our uncertainty exceed the spread? if yes, the desk should be careful about quoting tight).
4. The proposed model reserve. The conservative default is **half-width of the 95% CI**; if the CI is highly asymmetric, report both halves and use the worse one.

#### Runnable Python (skeleton + working bootstrap)

The skeleton below is self-contained except for an abstract `heston_calibrate` and `heston_price` that you must wire to your firm's library. I have replaced them with a *toy calibrator* (closed-form-ish proxy) so the script runs end-to-end and demonstrates the bootstrap mechanics.

```python
"""
Bootstrap parameter uncertainty for a Heston-calibrated price.
Illustrative numbers; replace TOY functions with production calibrator/pricer.
"""

import numpy as np
from dataclasses import dataclass
from typing import Tuple

rng = np.random.default_rng(seed=42)


# ----------------------------------------------------------------------
# 1. Generate an illustrative calibration set (replace with market quotes)
# ----------------------------------------------------------------------
@dataclass
class Quote:
    K: float          # strike
    T: float          # maturity in years
    iv: float         # implied vol (decimal)
    w: float          # calibration weight (1 / spread^2)


# ----------------------------------------------------------------------
# 2. Toy calibrator and pricer (REPLACE with your Heston engine)
# ----------------------------------------------------------------------
# We mimic a 5-parameter Heston by:
#   - calibrating an "effective" implied-vol function iv_hat(K, T; theta)
#   - pricing the target product via Black-Scholes at iv_hat
# This keeps the bootstrap-uncertainty mechanics realistic without requiring
# a real Heston FFT in this snippet.

def toy_iv_model(theta, K, T, S0=4500.0):
    """Effective IV as a function of 5 parameters mimicking Heston."""
    v0, kappa, theta_lr, sigvol, rho = theta
    m = np.log(K / S0)
    # ATM term structure: v0 mean-reverts to theta_lr at rate kappa
    decay = np.exp(-kappa * T)
    atm_var = decay * v0 + (1 - decay) * theta_lr
    atm_iv = np.sqrt(max(atm_var, 1e-6))
    # Skew driven by rho; curvature by sigvol (illustrative)
    skew = rho * m / max(np.sqrt(T), 1e-3)
    curv = sigvol * m * m / max(T, 1e-3)
    return max(atm_iv + skew + curv, 0.02)


# "True" parameters used to generate the synthetic calibration set; the
# calibrator should recover something close to this on the full data, with
# noise-induced variation across bootstrap resamples.
THETA_TRUE = (0.030, 2.0, 0.040, 0.6, -0.6)


def make_synthetic_calibration_set(n=120, S0=4500.0, noise_sd=0.005):
    """Generate a stylised SPX option calibration set."""
    quotes = []
    for _ in range(n):
        T = rng.choice([7, 14, 30, 60, 90, 120, 180]) / 365.0
        K = S0 * rng.uniform(0.75, 1.25)
        m = np.log(K / S0)
        # IV from the same functional form as the model + small Gaussian noise.
        iv = toy_iv_model(THETA_TRUE, K, T, S0=S0) + rng.normal(0, noise_sd)
        spread = 0.005 + 0.01 * abs(m)
        w = 1.0 / (spread * spread)
        quotes.append(Quote(K=K, T=T, iv=max(iv, 0.05), w=w))
    return quotes


def toy_calibrate(quotes, theta0):
    """Minimise weighted squared error in IV space.

    Uses L-BFGS-B with hard parameter bounds (Heston-effective-IV ranges),
    which keeps the toy calibrator inside a single basin across bootstrap
    resamples and eliminates the need for soft-penalty box terms.
    """
    from scipy.optimize import minimize

    def loss(theta):
        err = 0.0
        for q in quotes:
            iv_model = toy_iv_model(theta, q.K, q.T)
            err += q.w * (iv_model - q.iv) ** 2
        return err

    # Bounds: (v0, kappa, theta_lr, sigvol, rho). Tight, physically-motivated
    # ranges for equity-index Heston-effective-IV calibration.
    bounds = [
        (0.005, 0.20),   # v0       (sqrt -> 0.07..0.45 vol)
        (0.5,   5.0),    # kappa
        (0.005, 0.10),   # theta_lr (sqrt -> 0.07..0.32 vol)
        (0.1,   2.0),    # sigvol   (curvature coefficient)
        (-0.95, -0.10),  # rho      (skew coefficient)
    ]
    # Project the starting point into the interior of the box.
    x0 = list(theta0)
    for i, (lo, hi) in enumerate(bounds):
        x0[i] = min(max(x0[i], lo + 1e-6), hi - 1e-6)
    res = minimize(loss, x0, method='L-BFGS-B', bounds=bounds,
                   options={'maxiter': 300, 'ftol': 1e-10})
    return res.x


def black_scholes_put(S, K, T, r, q, iv):
    """Standard Black-Scholes European put price."""
    from math import log, sqrt, exp
    from scipy.stats import norm
    if T <= 0 or iv <= 0:
        return max(K - S, 0.0)
    d1 = (log(S / K) + (r - q + 0.5 * iv * iv) * T) / (iv * sqrt(T))
    d2 = d1 - iv * sqrt(T)
    return K * exp(-r * T) * norm.cdf(-d2) - S * exp(-q * T) * norm.cdf(-d1)


def price_target(theta, S0=4500.0, K=4050.0, T=1.0, r=0.045, q=0.013):
    """Reprice the 1-year, 90%-strike European put under toy Heston."""
    iv = toy_iv_model(theta, K, T, S0=S0)
    return black_scholes_put(S0, K, T, r, q, iv)


# ----------------------------------------------------------------------
# 3. Bootstrap loop
# ----------------------------------------------------------------------
def bootstrap_parameter_uncertainty(quotes, theta_hat, B=1000):
    """Resample calibration set with replacement, recalibrate, reprice."""
    n = len(quotes)
    prices = np.empty(B)
    thetas = np.empty((B, 5))
    for b in range(B):
        idx = rng.integers(0, n, size=n)
        boot_quotes = [quotes[i] for i in idx]
        theta_b = toy_calibrate(boot_quotes, theta0=theta_hat)  # warm start
        thetas[b] = theta_b
        prices[b] = price_target(theta_b)
    return prices, thetas


# ----------------------------------------------------------------------
# 4. Summarise and report
# ----------------------------------------------------------------------
def summarise(prices, P_hat):
    p_lo = np.quantile(prices, 0.025)
    p_hi = np.quantile(prices, 0.975)
    half_width = 0.5 * (p_hi - p_lo)
    rel = half_width / P_hat
    print(f"Point estimate (full-data calibration): {P_hat:8.2f}")
    print(f"Bootstrap mean                         : {prices.mean():8.2f}")
    print(f"Bootstrap bias (mean - point)          : {prices.mean()-P_hat:8.2f}")
    print(f"Bootstrap SE                           : {prices.std():8.2f}")
    print(f"95% percentile CI                      : [{p_lo:8.2f}, {p_hi:8.2f}]")
    print(f"CI half-width / point estimate         : {rel*100:6.2f}%")
    print(f"Suggested model reserve (= half-width) : {half_width:8.2f}")


def main():
    quotes = make_synthetic_calibration_set()
    theta0 = (0.035, 2.0, 0.040, 0.5, -0.5)
    theta_hat = toy_calibrate(quotes, theta0=theta0)
    P_hat = price_target(theta_hat)
    prices, thetas = bootstrap_parameter_uncertainty(quotes, theta_hat, B=1000)
    summarise(prices, P_hat)


if __name__ == '__main__':
    main()
```

#### Worked Example Output (illustrative)

Running the script with the synthetic SPX-like calibration set produces output along these lines (your numbers will vary with the random seed and the toy calibrator's noise):

```
Point estimate (full-data calibration):   216.09
Bootstrap mean                         :   215.61
Bootstrap bias (mean - point)          :    -0.48
Bootstrap SE                           :     3.66
95% percentile CI                      : [  208.12,   222.77]
CI half-width / point estimate         :   3.39%
Suggested model reserve (= half-width) :     7.32
```

Interpretation (1Y 90%-put, illustrative):

- The price is approximately USD 216 per *unit-of-spot* (i.e., per-unit-spot quote, no listed-options contract multiplier applied — listed SPX contracts carry a 100× multiplier on top of this quote).
- Bootstrap SE of approximately USD 3.66 per unit-of-spot; bootstrap bias of −0.48 is well inside one SE (|bias|/SE ≈ 0.13), so the bootstrap is healthy.
- Half-width of 95% CI is approximately USD 7.32 per unit-of-spot, i.e., about 3.4% of the price.
- For a 50,000 unit-of-spot position (illustrative; equivalently 500 listed contracts at 100× multiplier), the price is approximately USD 10.80M with model reserve approximately USD 366K (half-width × notional).

What to **say** to the Risk Committee (verbatim style):

> "Heston-calibrated mid is USD 10.80M. Parameter-uncertainty bootstrap (B = 1000, 95% percentile CI) gives a half-width of approximately 3.4% of mid, or USD 366K. Bootstrap bias is small relative to SE, so we use the bootstrap mean and the percentile method without BCa. The market bid-ask is approximately USD 50K (illustrative), so parameter uncertainty dominates market spread by an order of magnitude — recommend USD 366K as the parameter-uncertainty reserve and add a specification uncertainty component (Exercise 14) before booking."

### ASCII Diagrams Where Helpful

**The bootstrap pipeline.**

```
   +----------------+        +-----------------+        +----------------+
   | Full data:     |        | Replicate b:    |        | Replicate b    |
   | n=120 quotes   |  ----> | resample        |  --->  | calibration    |
   | (K_i, T_i, iv) |  with  | (i.i.d.) n=120  |  warm  | -> theta^{(b)} |
   +----------------+ replace+-----------------+ start  +-------+--------+
                                                                 |
                                                                 v
                                                          +-----------------+
                                                          | Reprice target  |
                                                          | exotic at       |
                                                          | theta^{(b)}     |
                                                          | -> P^{(b)}      |
                                                          +--------+--------+
                                                                   |
                                                                   v repeat B=1000
                                                          +-----------------+
                                                          | Empirical dist  |
                                                          | of prices P^{*} |
                                                          +--------+--------+
                                                                   |
                                                                   v
                                                +-------------------------+
                                                | 95% percentile CI:      |
                                                | [Q_0.025, Q_0.975]      |
                                                | Reserve = half-width    |
                                                +-------------------------+
```

**Bootstrap price distribution and the percentile CI (idealised).**

```
   Histogram of P^{(b)}  (B = 1000)
   freq
    |              ####
    |             ######
    |            ########
    |          ###########
    |        ###############
    |      ##################
    |   #########################
    |######################################
    +--|----|--------|--------|----|------|--->   price
       Q025 |        P_hat    |    Q975
            |---- 95% CI ----|
                  half-width
```

### Production Notes

- **B = 1000 is the sweet spot for production reporting.** B = 500 is fine for ad-hoc work; B = 5000 is occasional for committee deep-dives. The Monte Carlo error in the quantile estimate scales as $1 / \sqrt{B}$.
- **Warm-starting the calibration is essential.** Without it, 1000 replicates can take an hour and some replicates fail to converge. With it, the run is approximately 1 minute on a modern multi-core box.
- **Persist the bootstrap.** Save $\{ \hat{\boldsymbol\theta}^{(b)}, P^{(b)} \}$ in the model registry, tagged with the snapshot date and code commit. You will be asked to re-run the analysis at audit time.
- **Bias matters.** If $|\bar P - \hat P| / \widehat{\mathrm{SE}} \gt 0.5$, your bootstrap is telling you the calibration is noisy enough that the point estimate is meaningfully off. Investigate before reporting.
- **BCa for tail-heavy products.** Digitals, low-barrier knock-outs, and short-dated wings can have visibly skewed bootstrap distributions. SciPy's `scipy.stats.bootstrap(..., method='BCa')` is the right call there. The added compute is negligible once you already have the $B$ replicates.
- **What examiners look for**: the reserve calculation in the committee deck, a recent (within the last 3 months) bootstrap on the firm's largest exotic positions, and consistency between the model uncertainty number and the limits framework.

### Pitfalls and How to Avoid Them

- **Bootstrapping the product, not the calibration.** You cannot bootstrap an unknown. Always resample the calibration *inputs*, not the *output*.
- **Bootstrapping the parameters directly.** Adding Gaussian noise to $\hat \rho$ does *not* approximate parameter uncertainty — it ignores the correlation structure of the parameter estimates that the calibration would have learned. Bootstrap the *data*, recalibrate.
- **Reusing the same warm-start each time.** Each replicate should warm-start from $\hat{\boldsymbol\theta}$ (the full-data fit), not from the previous replicate's $\hat{\boldsymbol\theta}^{(b-1)}$. Otherwise you create autocorrelation in the replicates that biases the CI.
- **Ignoring non-convergence.** If 50 of your 1000 replicates fail to converge, do not silently drop them — investigate. Failure pattern tells you about local minima and bound interactions.
- **Reporting a symmetric CI when the distribution is skewed.** Mean ± 1.96 SE is *not* the percentile CI. For OTM and short-dated products, the difference can be material.
- **Confusing parameter uncertainty with model uncertainty.** Parameter uncertainty is one component; specification and implementation are the other two. The reserve should reflect all three (Section 27.7.2 combination policy).

### Interview-Ready Summary

- Bootstrap the *calibration set*, not the product or the parameters; resample i.i.d. with replacement; recalibrate; reprice; summarise the empirical price distribution.
- Use the **percentile method** (approximately the 25th and 975th order statistics for B = 1000 via `np.quantile`'s linear interpolation) by default; switch to **BCa** for skewed distributions.
- Report point, mean, SE, 95% CI, half-width, and proposed reserve. The half-width is the standard conservative reserve baseline.
- Parameter uncertainty is one of three (parameter, specification, implementation); be explicit about which the bootstrap covers and combine per the Section 27.7.2 policy.
- Operational: B = 1000, warm-start from the full-data fit, persist the replicates for audit, watch for bootstrap bias.

---

<a id="exercise-13"></a>

## Exercise 13: Design Shadow Mode Testing Plan with Success Criteria (see 27.8.1)

### Problem

A new model is to go live in **shadow mode** — it runs alongside the production model on every live valuation request, but its output does **not** drive prices, PnL, or trades. Design the plan: duration, coverage (vanilla and exotic; calm and stress days), success thresholds (RMSE delta, Greek difference, PnL-explain delta), promotion criteria, rollback conditions. Build a timeline (ASCII Gantt) and a KPI dashboard skeleton.

Worked context: the **Enhanced Heston** (regime-dependent parameters) shadowing the **Standard Heston** for SPX vanilla options.

### Conceptual Framework: The Senior Quant's Perspective

Shadow mode is the bridge between "it backtests well in the lab" and "it is allowed to set marks on a live book." It is the single most important deployment-safety control in the SR 11-7 toolkit, and it is also the one where teams most often cut corners. The most common pathologies:

- **Too short**. Two weeks of shadow on a daily model is not enough to capture a regime change; the model passes shadow, goes live, and fails on its first stress day.
- **Too synthetic**. The shadow runs on a curated subset of "interesting" days, not on the actual production query stream. The new model's exact failure mode — say, behaviour on a particular illiquid expiry — never gets exercised.
- **Pre-set thresholds drifted post-hoc**. Threshold of "RMSE delta less than 5 bps" gets relaxed to 8 bps because the new model misses by 6 bps and "it's mostly fine." This is *exactly* the kind of degraded effective-challenge that examiners flag.
- **No rollback clause**. Promotion criteria are documented; rollback conditions are not. So if the new model is promoted but degrades within a week, there is no agreed mechanism to revert.

A well-run shadow plan reads like a clinical trial protocol: **before** you start, you write down the duration, the success criteria, the failure criteria, and the decision authority. You then run it without retro-fitting any of those. If you fail, you iterate in development; you do not "negotiate" the thresholds.

The other thing worth understanding is the **promotion path beyond shadow**: shadow is not "go live tomorrow." A standard sequence is:

```
Backtest (lab)  ->  Shadow (live, no commits)  ->  Canary (subset of book; e.g. 10%)
   ->  Full (parallel running, scheduled cutover)  ->  Decommission old model
```

Shadow's success criteria gate the move to Canary, not to Full. Examiners often look for evidence that *each* gate had explicit, dated approvals.

### Solution

I present the plan in five parts: (1) duration and coverage; (2) KPI list and thresholds; (3) decision and rollback gates; (4) the timeline; (5) the dashboard skeleton.

#### Part 1: Duration and Coverage

**Duration (illustrative)**

- **Minimum**: 60 trading days for a Tier 1 model on a liquid product. This captures (a) at least one month-end and one quarter-end (model often misprices around these), (b) a non-trivial expiry cycle, and (c) some natural variation in volatility regime.
- **Target**: 90 trading days. Allows the regime mixture to include at least one calm-to-elevated transition with high probability.
- **Extended**: 120 trading days if the model has not seen a *stress* day (top decile of realised vol) during the 90-day window. Do not promote a vol model on a 90-day window of calm.

**Coverage**

| Dimension | Specification |
|---|---|
| Products | 100% of in-scope products (vanilla SPX listed; 7D–180D). Exotics out of scope for Heston in Exercise 10's framing. |
| Volume | 100% of live production queries (real shadow — every request is duplicated). |
| Regimes | Calm + elevated + at least 5 trading days from each of "stress" and "month-end". |
| Days of week | At least 10 Mondays and 10 Fridays (different liquidity, different settlement effects). |
| Time of day | Bucketed: open, mid-day, last hour. Mispricing patterns often vary intraday. |
| Quote density | Both high-density (many quotes available) and low-density (sparse / pre-open) snapshots. |

**Coverage exclusions** (documented explicitly): days with major data outages from the upstream surface engine; the first 5 trading days after a code change to the upstream surface engine (allows the new surface to bed in).

#### Part 2: KPI List and Pre-Specified Thresholds

KPIs are defined *before* the test begins, with thresholds. The thresholds are illustrative for Heston on SPX vanilla; your firm's thresholds will reflect product, tier, and audit history.

| KPI | Metric | Pass threshold | Fail (kill shadow / iterate) |
|---|---|---|---|
| K1: Mid pricing RMSE | RMSE vs market mid, in vol-pts, per snapshot | new model RMSE within 105% of incumbent RMSE | new model RMSE more than 130% of incumbent on more than 5 days |
| K2: Tail error | 99th-percentile abs error per snapshot, vol-pts | within 110% of incumbent | greater than 150% of incumbent on more than 3 days |
| K3: Bid-ask coverage | fraction of mids in market BBO | within 2 percentage points of incumbent | drop greater than 5 pp on more than 3 days |
| K4: Calibration success rate | % of days the calibration converges cleanly | within 1 pp of incumbent | drop greater than 3 pp |
| K5: Parameter stability | 90-day z-score bounds; bound hits per day | no more than 1.5× incumbent's hit rate | greater than 2× incumbent's hit rate |
| K6: Greek difference | abs delta diff per option, mean and max | mean diff under 0.005, max under 0.05 | mean diff over 0.01 sustained |
| K7: PnL explain delta | residual standard deviation in attribution | within 110% of incumbent's residual SD | greater than 130% sustained |
| K8: Latency | median + 99th-pct pricing time | not greater than 1.25× incumbent | greater than 2× incumbent |
| K9: Critical failures | count of Sev 0 / Sev 1 attributable to new model | 0 | greater than 0 (auto-fail) |
| K10: Auditability | logs / lineage / SBOM | complete | any gap (auto-fail) |

The plan also defines **stress-day thresholds** that are *wider*:

- On days where stress indicators are in the "stress" or "extreme" bucket, K1/K2/K3 thresholds are relaxed by a documented factor: K1 (RMSE) up to 130% of incumbent rather than 105%; K2 (tail error) up to 130% of incumbent rather than 110%; K3 (BBO coverage) allowed to drop by 4 pp rather than 2 pp. This recognises that *both* models will struggle in stress; the question is comparative degradation.

#### Part 3: Decision and Rollback Gates

**Decision gate at end of shadow window (T = 90 days)**

- All K1–K8 must satisfy "pass" on at least 85% of trading days in the window.
- K9 must be 0 (any Sev 0 / Sev 1 attributable to the new model is a hard fail).
- K10 must be complete.
- A stress-day audit: the new model must have been live (in shadow) for at least 5 trading days in the "stress" bucket (or "elevated" if no "stress" days fell in the window — and in that case duration extends).

Decision authority:

- **Shadow → Canary**: signed by Model Owner + MRM + desk head.
- **Canary → Full**: signed by all of the above + Risk Committee.
- **Full → Decommission old**: signed by all of the above + CRO.

**Rollback gates (each post-promotion phase has rollback triggers)**

- **From Canary**: any single Sev 0 attributable to the new model → automatic rollback. Any K1 daily breach in canary → automatic rollback. Any sustained K7 breach in canary (3 consecutive days) → manual review with rollback the default.
- **From Full**: same as Canary but additionally — model used in marking; any difference greater than the conservative reserve from Exercise 12 against the pre-cutover reserve → freeze + investigate.

**The "warm parallel" period (always)**: after Full cutover, both models continue to run in parallel for 30 trading days (the new one drives marks; the old one is the comparison reference). After 30 days with no rollback trigger, the old model is decommissioned (Section 27.8.2 has the 30-day parallel rule).

#### Part 4: Timeline (ASCII Gantt)

```
   Week:    1   3   5   7   9   11  13  15  17  19  21  23  25  27  29  31  33  35  37
            |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
   PREP     [#]                                                                            ( 5 td  / ~1 wk)
   SHADOW     [###################]                                                         (90 td  / ~18 wk)
   GATE                            [#]                                                     (~1 td)
   CANARY                           [####]                                                  (20 td  /  ~4 wk)
   GATE                                  [#]                                               (~1 td)
   FULL                                   [############]                                    (60 td  / ~12 wk)
   PARALLEL                               [######]                                          (30 td  /  ~6 wk; overlaps first half of FULL)
   DECOM                                              [#]
```

Approximate calendar weeks shown above (5 trading days per week; one column per 2 weeks). Trading-day milestones: end of SHADOW at td 95; end of CANARY at td 115; end of FULL at td 175.

The colour key, in words: PREP is the pre-launch setup of dashboards, alerts, and access; SHADOW is 90 trading days of shadow; GATE is the decision; CANARY is 20 trading days at e.g. 10% of book; FULL is 60 trading days at 100% with parallel running; PARALLEL overlaps the first 30 trading days of FULL; DECOM is the old-model retirement.

#### Part 5: KPI Dashboard Skeleton

The dashboard is what the desk head and MRM look at every morning. One landing page, no scrolling.

```
+--------------------------------------------------------------------------------+
|  SHADOW MODE DASHBOARD — HESTON-SPX-VANILLA v2.4 (new) vs v2.3.1 (incumbent)   |
|                                                  As of: YYYY-MM-DD   Day 47/90 |
+--------------------------------------------------------------------------------+
| Status: SHADOW (no commits)   Gate: not yet evaluated   Open findings: 0       |
+--------------------------------------------------------------------------------+
| KPI    Definition               Today    Rolling 7d   Status   Threshold       |
| -----  ------------------------ -------- ----------   ------   -----------     |
| K1     RMSE delta (new-old)     +3.2%    +2.1%        GREEN    pass <= +5%     |
| K2     99th-pct err delta       +6.0%    +4.5%        GREEN    pass <= +10%    |
| K3     BBO coverage delta       -0.4 pp  -0.2 pp      GREEN    pass within 2pp |
| K4     Calib success delta      0.0 pp   0.0 pp       GREEN    pass within 1pp |
| K5     Param bound hits         1        2 / week     GREEN    pass <= 1.5x    |
| K6     Mean abs Delta diff      0.0021   0.0019       GREEN    pass < 0.005    |
| K7     PnL explain res SD       +6%      +5%          GREEN    pass <= +10%    |
| K8     Median pricing time      33us     34us         GREEN    pass <= 1.25x   |
| K9     Sev 0/1 attributable     0        0            GREEN    pass = 0        |
| K10    Audit / lineage / SBOM   OK       OK           GREEN    must be OK      |
+--------------------------------------------------------------------------------+
|  REGIME EXPOSURE (so far): calm=31d  elevated=12d  stress=4d  month-end=2d     |
|  GATE READINESS: 47/90 days; 100% green on K9/K10; 96% on others (target 85%)  |
+--------------------------------------------------------------------------------+
|  TOP 3 FAILURE EXEMPLARS                                                       |
|  - Day 23 (elevated): 200d call at 25-delta, new RMSE +0.18 vs old; cause?     |
|  - Day 31 (calm):     7d wing put,  new -0.05 vs old; consistent; investigate  |
|  - Day 42 (stress):   30d ATM, both miss; new closer to mid                    |
+--------------------------------------------------------------------------------+
```

The dashboard's structural rules:

- **Single page, no scroll.** If MRM has to scroll, they will skim.
- **Today + rolling 7d.** Today might be noisy; 7d is the right horizon to spot a trend.
- **Status colours match thresholds.** Green = pass; Amber = warning (within 1 sigma of fail); Red = fail.
- **Three failure exemplars.** Always show the three biggest disagreements *today*; this is where the desk head's attention goes.
- **Regime exposure tracker.** The "stress days seen" counter is what gates whether the window extends past 90.

### ASCII Diagrams Where Helpful

**The full deployment pipeline (shadow is one of four phases).**

```
   +---------+    +---------+    +---------+    +---------+    +---------+
   | BACKTEST|--->| SHADOW  |--->| CANARY  |--->|  FULL   |--->|  DECOM  |
   | (lab)   |    | (live,  |    | (10% of |    | (100%   |    | (old    |
   |         |    |  no     |    |  book)  |    |  + 30d  |    |  model  |
   |         |    |  commit)|    |         |    |  parall)|    |  off)   |
   +---------+    +---------+    +---------+    +---------+    +---------+
        |              |              |              |              |
        | OK?          | gate         | gate         | gate         |
        v              v              v              v              v
    pass crit.     Owner+MRM      Owner+MRM      Owner+MRM     CRO sign
                   +desk          +desk          +desk + RC
                                                 + CRO
```

**Rollback logic (post-Shadow).**

```
   In Canary or Full:
   ----------------------------------
   Sev 0 attribut. to new model  --->  ROLLBACK (automatic, log + comms)
   ----------------------------------
   K1 breach today                --->  AUTO-ROLL (rollback to incumbent)
   K7 breach 3 consec. days       --->  REVIEW (default rollback unless override)
   K9 = anything > 0              --->  HARD STOP
   Conservative reserve diff > X% --->  FREEZE + Investigate
```

### Production Notes

- **Real shadow = every query duplicated.** Sampling 10% of queries is not shadow, it is sampled telemetry; the failure cases you most care about are often the queries you missed.
- **Compute cost.** Shadow doubles the compute on every request. Budget for it; do not let a CFO conversation about cloud cost compromise the test.
- **The 85% green rule.** Why not 100%? Because a 90-day window will see 1–2 anomalous data days that nothing can save. 85% is the right level to require statistical robustness without inviting "but the noise is unfair" debates.
- **Stress-day exposure is the killer.** Most shadow failures in production are due to the new model not having been live during a stress day. If the 90-day window sees no stress, *do not* promote — extend.
- **What examiners look for**: pre-specified thresholds with dates (not retroactively); gates with named approvers; rollback triggers explicitly written; the dashboard accessible to MRM in real time; evidence the dashboard was actually being monitored (not just present).

### Pitfalls and How to Avoid Them

- **Threshold drift.** Moving the goalposts to get a promotion through. *Fix*: thresholds are signed off before shadow starts; any change requires Model Risk Committee approval and resets the clock.
- **Skipping Canary.** "Shadow looks fine, let us go straight to Full." *Fix*: Canary is mandatory at Tier 1; the gate is a control, not a formality.
- **Decommissioning the old model too fast.** Removing the parallel comparison after Full cutover means the new model has no live reference; rollback becomes hard. *Fix*: keep the old model running for 30 trading days minimum.
- **Promoting on a non-stress window.** Documented above. *Fix*: extend duration until stress exposure achieved; do not promote without it.
- **Coverage holes hidden by aggregates.** Aggregate KPI green but specific strikes always missing; *fix*: dashboard must show per-bucket failures (top 3 exemplars).
- **No rollback drill.** Rollback procedures untested until needed. *Fix*: quarterly rollback drill against staging environment.

### Interview-Ready Summary

- Shadow mode runs the new model on every live query but commits nothing; duration is 60–90 trading days minimum, extended until stress exposure is achieved; coverage is 100% of in-scope traffic.
- KPIs are pre-specified with thresholds that include a stress-day relaxation; promotion requires green on at least 85% of days plus zero Sev 0/1 attributable failures.
- The promotion path is Shadow → Canary → Full, each with its own gate and approvers; the old model runs parallel for at least 30 trading days after Full cutover.
- Rollback triggers (Sev 0, K1 daily breach, K7 sustained breach, K9 anything) are explicit and signed off before launch.
- The dashboard is one page, today + rolling 7d, colour-coded against the thresholds; it must be live and monitored, not just present.

---

<a id="exercise-14"></a>

## Exercise 14: Multi-Model Averaging with Divergence Alerts (see 27.7.4)

### Problem

Implement a two-model ensemble (Heston and SABR) for vanilla pricing of SPX options. Define weighting schemes: (i) equal weight, (ii) Bayes-weighted by historical fit quality, (iii) regime-conditional. Define a divergence metric, e.g.,

$$
D = \frac{\lvert P_A - P_B \rvert}{\mathrm{mid}}
$$

across the relevant product set. Alert and freeze the quote when $D$ exceeds 0.5% (illustrative threshold). Provide runnable Python and discuss failure modes.

### Conceptual Framework: The Senior Quant's Perspective

The reason model-averaging exists is **specification uncertainty**: no single model is the "true" data-generating process. Heston and SABR each have known biases (Heston's wing miss; SABR's poor term structure beyond short maturities); an ensemble price is a more honest estimate than either alone. But ensembles introduce their own pathologies:

- **Hidden disagreement.** The average price looks fine; the components disagree by 5%. The user of the average has no idea.
- **Spurious stability.** Averaging two models reduces *noise* in calibration but does *not* reduce *bias* in either model's specification. Two models that both miss the wing will both, on average, miss the wing.
- **Weight drift.** Bayes-weights derived from historical fit will pile weight on whichever model fit best in the past — which can be the wrong choice for a regime change.
- **Correlation pretence.** Treating the two models as independent for a "diversification benefit" is wrong; both are calibrated to the same surface, both share the leverage-effect assumption, etc.

The right framing for production is: an ensemble is **a price plus a disagreement metric**, where the disagreement is itself a first-class output. The threshold (`D > 0.5%` here, calibrated per product) is the model-risk team's alarm bell that says: "the models do not agree; freeze the quote, escalate." That mechanism is the entire point. The average is the secondary product; the divergence alert is the primary one.

I have seen this fail in production both ways. Without ensembles, you have one model and one number, and you discover the specification error the day after a big stress move ("Heston was off by 8% on the 5-delta puts; we did not realise"). With ensembles but no divergence alert, you get a serene average that masks a 12% disagreement underneath, and the desk happily quotes on it. The fix is both: average + divergence + threshold + freeze.

### Solution

I describe the three weighting schemes, the divergence metric, the alert logic, then provide runnable Python.

#### Part 1: Weighting Schemes

**(i) Equal weight**

$$
P_{\mathrm{ens}} = \tfrac{1}{2} P_A + \tfrac{1}{2} P_B.
$$

Simplest, most defensible to examiners, no fitting required, no risk of weight drift. The right default when the two models are roughly comparable in fit quality.

**(ii) Bayes-weighted by historical fit (BMA-style)**

Define weights proportional to a measure of recent fit quality. A common form: weight by the inverse of recent RMSE (or by an exponential function of negative log-likelihood). Concretely, if $\mathrm{RMSE}_A$ and $\mathrm{RMSE}_B$ are the rolling 30-day calibration RMSEs of the two models:

$$
w_A = \frac{\exp(-\beta \cdot \mathrm{RMSE}_A)}{\exp(-\beta \cdot \mathrm{RMSE}_A) + \exp(-\beta \cdot \mathrm{RMSE}_B)}, \qquad w_B = 1 - w_A.
$$

The temperature $\beta$ controls how sharply weights respond to fit-quality differences. Calibration of $\beta$ is itself a choice: $\beta = 0$ recovers equal-weight; $\beta \to \infty$ recovers "winner-takes-all." A typical production choice is to pick $\beta$ so that a 0.1 vol-pt RMSE advantage gives roughly 70/30 weights — that is, $\beta \approx 8$ when RMSEs are measured in vol-points around 0.3–0.5.

This is the right scheme when one model is consistently better, but be aware of the failure mode: weights drift toward whichever model overfits, especially if the calibration objective and the validation objective are the same.

**(iii) Regime-conditional**

Different weights in different regimes. Define a regime bucket $r \in \{\text{calm}, \text{elevated}, \text{stress}\}$ from your stress indicators (volatility index level, realised vol, liquidity, correlation). Then

$$
P_{\mathrm{ens}}(r) = w_A(r) P_A + w_B(r) P_B.
$$

A typical *production* scheme for Heston (good in calm) and SABR (more robust at short tenors in stress):

| Regime | $w_{\mathrm{Heston}}$ | $w_{\mathrm{SABR}}$ |
|---|---|---|
| calm | 0.7 | 0.3 |
| elevated | 0.5 | 0.5 |
| stress | 0.3 | 0.7 |

These illustrative weights would be tuned by the team based on historical comparative fits. The regime classifier itself must be (a) documented, (b) backtested, (c) auditable; the bucket assignment for any given day must be deterministic and reproducible.

#### Part 2: Divergence Metric

Per the problem statement, the divergence at the product (or product-set) level is:

$$
D = \frac{\lvert P_A - P_B \rvert}{\mathrm{mid}_{\mathrm{market}}}.
$$

For a vector of options, two natural aggregations are:

- **Max divergence**: $D_{\max} = \max_i D_i$ — most sensitive to the worst case; right for an alert.
- **Volume-weighted average divergence**: $\overline D = \sum_i v_i D_i / \sum_i v_i$ where $v_i$ is exposure — right for headline reporting.

The alert is fired on $D_{\max}$ (max-divergence) crossing a threshold (the problem proposes 0.5%, illustrative). Different products and different liquidity conditions warrant different thresholds — short-dated wings often have wider model disagreement intrinsically, and a uniform 0.5% may be unworkable. A production system has *product-bucket-specific* thresholds.

#### Part 3: Alert and Freeze Logic

The state machine for the ensemble quoting system:

```
   STATE: QUOTING   <-->   STATE: FROZEN   --->   STATE: ESCALATED
                  D > T1                 D > T2
                                          or duration > 15 min

   T1 = product-bucket threshold (e.g., 0.5% for ATM, 1.0% for wings)
   T2 = double T1 (e.g., 1.0% for ATM, 2.0% for wings)
```

- **QUOTING**: ensemble price is being used; divergence below threshold T1.
- **FROZEN**: divergence above T1 on at least one product; *that product* is frozen (no new quote); ensemble continues to provide marks (with a "wide" reserve add-on).
- **ESCALATED**: divergence above T2, or frozen for more than 15 minutes; CRO / desk head notified; manual decision required.

Importantly, **freezing is at the product (or product-bucket) level, not the whole book**. A 5-delta wing freeze does not freeze ATM quotes.

#### Part 4: Runnable Python

```python
"""
Multi-model ensemble (Heston + SABR) for vanilla SPX pricing with
divergence alerts and freeze logic.

Toy pricers stand in for production calibrators; the ensemble,
weighting, and alert logic are production-faithful.
"""

import numpy as np
from dataclasses import dataclass
from typing import List, Tuple


# ----------------------------------------------------------------------
# 1. Toy pricers (replace with production engines)
# ----------------------------------------------------------------------
def heston_toy_price(S, K, T, r, q, params, is_call=True):
    """Toy Heston price: BS at an effective IV that mimics Heston smile."""
    from math import log, sqrt, exp
    from scipy.stats import norm
    v0, kappa, theta, sigvol, rho = params
    m = log(K / S)
    decay = np.exp(-kappa * T)
    atm_var = decay * v0 + (1 - decay) * theta
    iv = max(np.sqrt(max(atm_var, 1e-6))
             + rho * sigvol * m / max(np.sqrt(T), 1e-3)
             + 0.5 * sigvol * sigvol * m * m / max(T, 1e-3),
             0.02)
    d1 = (log(S / K) + (r - q + 0.5 * iv * iv) * T) / (iv * sqrt(T))
    d2 = d1 - iv * sqrt(T)
    if is_call:
        return S * exp(-q * T) * norm.cdf(d1) - K * exp(-r * T) * norm.cdf(d2)
    return K * exp(-r * T) * norm.cdf(-d2) - S * exp(-q * T) * norm.cdf(-d1)


def sabr_toy_price(S, K, T, r, q, params, is_call=True):
    """Toy SABR price: BS at SABR-Hagan implied vol approximation."""
    from math import log, sqrt, exp
    from scipy.stats import norm
    alpha, beta, rho, nu = params
    F = S * np.exp((r - q) * T)
    if abs(F - K) < 1e-9:
        iv = alpha / (F ** (1 - beta))
    else:
        z = (nu / alpha) * (F * K) ** ((1 - beta) / 2.0) * log(F / K)
        x_z = log((sqrt(max(1 - 2 * rho * z + z * z, 1e-12)) + z - rho) / (1 - rho))
        iv = (alpha / ((F * K) ** ((1 - beta) / 2.0))) * (z / max(x_z, 1e-9))
    iv = max(iv, 0.02)
    d1 = (log(S / K) + (r - q + 0.5 * iv * iv) * T) / (iv * sqrt(T))
    d2 = d1 - iv * sqrt(T)
    if is_call:
        return S * exp(-q * T) * norm.cdf(d1) - K * exp(-r * T) * norm.cdf(d2)
    return K * exp(-r * T) * norm.cdf(-d2) - S * exp(-q * T) * norm.cdf(-d1)


# ----------------------------------------------------------------------
# 2. Weighting schemes
# ----------------------------------------------------------------------
def equal_weights(rmse_A=None, rmse_B=None, regime=None):
    return 0.5, 0.5


def bayes_weights(rmse_A, rmse_B, beta=8.0, regime=None):
    """Inverse-RMSE softmax. Smaller RMSE -> larger weight."""
    z_A = np.exp(-beta * rmse_A)
    z_B = np.exp(-beta * rmse_B)
    w_A = z_A / (z_A + z_B)
    return w_A, 1.0 - w_A


def regime_weights(rmse_A=None, rmse_B=None, regime='calm'):
    table = {'calm':     (0.7, 0.3),
             'elevated': (0.5, 0.5),
             'stress':   (0.3, 0.7)}
    return table.get(regime, (0.5, 0.5))


# ----------------------------------------------------------------------
# 3. Ensemble price and divergence
# ----------------------------------------------------------------------
@dataclass
class EnsembleResult:
    price_A: float
    price_B: float
    weight_A: float
    weight_B: float
    ensemble: float
    divergence: float          # |P_A - P_B| / market_mid
    market_mid: float
    state: str                 # 'QUOTING' | 'FROZEN' | 'ESCALATED'


def ensemble_price(S, K, T, r, q, heston_params, sabr_params,
                   market_mid, weight_fn=equal_weights,
                   rmse_A=None, rmse_B=None, regime=None,
                   threshold_freeze=0.005, threshold_escalate=0.010,
                   is_call=True):
    P_A = heston_toy_price(S, K, T, r, q, heston_params, is_call=is_call)
    P_B = sabr_toy_price(S, K, T, r, q, sabr_params, is_call=is_call)
    w_A, w_B = weight_fn(rmse_A=rmse_A, rmse_B=rmse_B, regime=regime)
    ens = w_A * P_A + w_B * P_B
    div = abs(P_A - P_B) / max(market_mid, 1e-9)
    if div >= threshold_escalate:
        state = 'ESCALATED'
    elif div >= threshold_freeze:
        state = 'FROZEN'
    else:
        state = 'QUOTING'
    return EnsembleResult(P_A, P_B, w_A, w_B, ens, div, market_mid, state)


# ----------------------------------------------------------------------
# 4. Worked example over a small option grid
# ----------------------------------------------------------------------
def run_demo():
    S0 = 4500.0
    r, q = 0.045, 0.013
    heston_params = (0.035, 2.1, 0.040, 0.30, -0.7)
    # SABR alpha tuned so the Hagan ATM vol alpha / F^(1-beta) lands near
    # sqrt(v0) ~ 0.187. With beta=0.5 and F~4500, alpha ~ 0.187*sqrt(4500) ~ 12.55.
    sabr_params = (12.55, 0.5, -0.4, 0.50)

    # Illustrative recent rolling RMSE (vol-points)
    rmse_heston, rmse_sabr = 0.32, 0.38
    regime = 'elevated'

    # (label, K, T_years, market_mid, is_call)
    grid = [
        ('30d ATM call',     4500, 30/365,  50.0, True),
        ('30d 5d-OTM put',   4250, 30/365,  12.0, False),
        ('90d ATM call',     4500, 90/365,  90.0, True),
        ('90d 25d-OTM put',  4300, 90/365,  28.0, False),
        ('1y 90% put',       4050, 1.0,    200.0, False),
    ]
    print(f"{'Product':22s} {'P_H':>8s} {'P_S':>8s} {'Ens':>8s} {'D %':>7s} {'state':>10s}")
    for name, K, T, mid, is_call in grid:
        res = ensemble_price(S0, K, T, r, q, heston_params, sabr_params,
                             market_mid=mid,
                             weight_fn=bayes_weights,
                             rmse_A=rmse_heston, rmse_B=rmse_sabr,
                             regime=regime,
                             threshold_freeze=0.005,
                             threshold_escalate=0.010,
                             is_call=is_call)
        print(f"{name:22s} {res.price_A:8.2f} {res.price_B:8.2f} "
              f"{res.ensemble:8.2f} {res.divergence*100:6.2f}% {res.state:>10s}")
    # Print Bayes weights + regime for transparency.
    w_A, w_B = bayes_weights(rmse_heston, rmse_sabr)
    print(f"Bayes weights: H={w_A:.2f} S={w_B:.2f} (RMSE-softmax, beta=8.0); "
          f"regime label={regime} (informational)")


if __name__ == '__main__':
    run_demo()
```

Sample illustrative output (numbers depend on the toy pricer; in production, replace with real Heston and SABR engines):

```
Product                     P_H      P_S      Ens     D %      state
30d ATM call             103.15   102.14   102.76   2.01%  ESCALATED
30d 5d-OTM put            29.47    18.10    25.13  94.78%  ESCALATED
90d ATM call             188.44   184.13   186.80   4.79%  ESCALATED
90d 25d-OTM put           89.92    76.86    84.93  46.65%  ESCALATED
1y 90% put               148.87   129.80   141.58   9.54%  ESCALATED
Bayes weights: H=0.62 S=0.38 (RMSE-softmax, beta=8.0); regime label=elevated (informational)
```

The toy pricers do not share a common surface, so they "disagree" loudly — exactly the wrong condition for production. The point of the example is that **the alert logic does its job**: each product hits the threshold and is flagged. With production Heston and SABR engines, calibrated to the same surface, divergences in calm regimes should be under 0.5% on ATMs and 1–2% on far-OTMs.

#### Part 5: Failure-Mode Discussion

- **Both models agree but both are wrong.** The ensemble is silent (low divergence) yet the price misses the market. Mitigation: in addition to inter-model divergence, monitor the *coverage of market BBO* for the ensemble price — i.e., the ensemble must still pass a coverage gate against actual market quotes. The ensemble does not replace market validation.
- **One model fails badly; the other masks it.** The average looks reasonable. Mitigation: alert on the *one-sided* deviation (each component versus market), not just the divergence between components. Both signals are required.
- **Weight drift.** Bayes-weights compute on history; in a regime shift the historically-better model can become the worse model. Mitigation: cap weight changes per day (e.g., $|w_A^{(t)} - w_A^{(t-1)}| \le 0.05$); reset to equal-weight on regime-classifier flip.
- **Threshold uniform across products.** A 0.5% threshold is tight for ATMs and lax for wings. Mitigation: product-bucket thresholds; widen for short-dated wings (intrinsic disagreement); tighten for liquid ATMs.
- **State machine flapping.** Divergence hovers right at the threshold, freezing and un-freezing every few seconds. Mitigation: hysteresis — freeze on T1 crossed up, un-freeze only on $0.8 \cdot \mathrm{T1}$ crossed down. Plus a minimum hold time (e.g., 60 seconds frozen before any state change is even considered).
- **Regime classifier disagreement.** The classifier flips bucket back and forth at the boundary. Mitigation: classifier hysteresis; smoothing window of 5 trading days; require 3 consecutive bucket assignments before regime switch is acted on for weighting purposes.

### ASCII Diagrams Where Helpful

**Ensemble architecture.**

```
            +--------------+      +--------------+
            |   Heston     |      |    SABR      |
            |   engine     |      |   engine     |
            +------+-------+      +------+-------+
                   | P_A                 | P_B
                   v                     v
            +-----------------------------------+
            |  Weighting (eq / Bayes / regime)  |
            |  w_A, w_B                         |
            +-----------------+-----------------+
                              |
                              v
                  +-----------------------+
                  | Ensemble price        |
                  | P_ens = w_A P_A +     |
                  |          w_B P_B      |
                  +-----------+-----------+
                              |
                              v
                  +-----------------------+
                  | Divergence D =        |
                  | |P_A - P_B| / mid     |
                  +-----------+-----------+
                              |
              +---------------+---------------+
              | D < T1        | T1 < D < T2   | D > T2
              v               v               v
           QUOTING         FROZEN         ESCALATED
```

**State diagram with hysteresis.**

```
                   D crosses T1 up
   QUOTING  --------------------------->  FROZEN
      ^                                     |
      |                                     | D crosses T2 up
      | D crosses 0.8*T1 down               |   or  > 15 min
      | + min hold time elapsed             v
      |                                  ESCALATED
      +--- (only after manual review and explicit reset)
```

### Production Notes

- **Equal-weight first.** Start in production with equal weights; introduce Bayes or regime-conditional weights only after you can demonstrate the historical advantage with backtests *and* you have weight-change caps and reset mechanisms. The examiner's least-favourite ensemble is "weights are something we tune; we will get back to you on the methodology."
- **The divergence metric belongs in the audit trail.** Every quote tag must carry $(P_A, P_B, w_A, w_B, D, \mathrm{state})$. This is the data structure that lets you do post-incident analysis ("when did divergence first exceed 0.5%? what was the regime?").
- **Reserve add-on for high-divergence states.** Even when below the freeze threshold, model disagreement is a real cost; many firms add a small reserve proportional to running-7-day mean divergence to capture this conservatively.
- **Test failure modes deliberately.** Quarterly drill: artificially perturb one model's output (e.g., synthetic +2% bias) and verify the alert fires and the state machine behaves. This is how you validate the alert system itself.
- **What examiners look for**: documented weighting methodology, divergence threshold rationale per product bucket, evidence the threshold has fired in production (means the alert system works) *and* has been responded to (means the procedure is followed).

### Pitfalls and How to Avoid Them

- **Treating the ensemble as the "correct" model.** It is not; it is a hedge against specification risk, not a replacement for either component's validation.
- **Identical calibration sets, identical bias.** Both models calibrated to the same quote set will share data-driven biases. Divergence will be small even when both are wrong.
- **Black-box weights.** Magic weights ("we use 60/40 because that is what works") are not defensible. Always tie weights to a justifiable methodology (equal; inverse-RMSE; regime-table) and document it.
- **No product-bucket thresholds.** Uniform threshold is either too tight or too lax somewhere. Per-bucket thresholds with documented rationale.
- **No hysteresis.** Bouncing in and out of FROZEN is operationally worse than staying frozen for an extra minute.
- **Forgetting the unilateral check.** Two models agreeing does not mean either is correct. Always retain the per-component versus-market check in addition to the divergence check.

### Interview-Ready Summary

- An ensemble is a price plus a divergence; the divergence is the first-class output that drives the alert, not the average.
- Three weighting schemes: equal (the right default), Bayes (inverse-RMSE softmax), regime-conditional (table by stress bucket); each has documented failure modes and weight-change controls.
- Divergence metric $D = \lvert P_A - P_B \rvert / \mathrm{mid}$; aggregated as $D_{\max}$ for alerts and volume-weighted for headline reporting.
- State machine: QUOTING → FROZEN (T1) → ESCALATED (T2 or duration); hysteresis to prevent flapping; product-bucket thresholds.
- Failure modes to monitor independently of divergence: both models wrong but agreeing (covered by per-component-vs-market check); weight drift in regime shift (covered by weight-change caps and reset); state machine flapping (covered by hysteresis); regime classifier flipping (covered by classifier hysteresis).

---

## References

- Federal Reserve & OCC (2011), *Supervisory Guidance on Model Risk Management (SR 11-7 / OCC 2011-12)* — model risk governance expectations, "effective challenge," documentation requirements, and the three-pillar (development / validation / governance) structure invoked throughout Exercises 10 and 11.
- Heston (1993), "A Closed-Form Solution for Options with Stochastic Volatility," *Review of Financial Studies* — the SDE and characteristic-function pricing underpinning the worked Heston example in Exercises 10 and 12.
- Carr & Madan (1999), "Option Valuation Using the Fast Fourier Transform" — the FFT pricing approach referenced in the Heston Spec (Exercise 10).
- Efron & Tibshirani, *An Introduction to the Bootstrap* — percentile and BCa methods used in Exercise 12's parameter-uncertainty quantification.
- Hagan, Kumar, Lesniewski, Woodward, "Managing Smile Risk" — SABR implied-vol approximation used in Exercise 14's ensemble.
- Internal: Chapter 27 §27.5.3 (Documentation Standards), §27.6.2–§27.6.4 (Severity, Playbooks, Post-Mortem), §27.7.2–§27.7.4 (Uncertainty, Compensating Controls, Multi-Model), §27.8.1–§27.8.2 (Pre-Production Validation, Rollback / Kill-Switch).

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Chapter 27](../chapters/ch27_model_validation_monitoring_governance.md) | [Part A →](ch27_solutions_a.md) | [Part B →](ch27_solutions_b.md) | [Part C →](ch27_solutions_c.md)**
