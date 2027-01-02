# Stochastic-calculus reference deep audit

**Audit date:** 2026-12-26  
**Limitless baseline:** ce590c1472c5295515717d8d9c1e2593bba42d70 (main)  
**External snapshots:** zcoderz 2e3d11fb055d67411d49db2c3a5eb2e355d4afdb; The Quant Prep 2df12ba64e4a280e75793216a9dc883a783a9355.  
**Scope:** Independent mathematical checks of representative Itô-integral, Itô-formula, SDE and Girsanov claims, plus assumption review of selected external notes. This is not a chapter-by-chapter certification.

## Executive result

The external references are valuable, but even the strongest notes compress a condition that Limitless must state precisely: **adaptedness alone is not a sufficient general integrability condition for an Itô integrand**. Use predictable (or an appropriate progressively measurable) integrands, together with the relevant square-integrability condition. The zcoderz Chapter 8 explicitly calls out this distinction; The Quant Prep's Itô note uses “adapted” too broadly in its summary and extension statement.

This is exactly the level of assumption discipline the Limitless course should enforce.

## 1. Itô integral — independently checked

Let W be Brownian motion with filtration (F_t). For a simple predictable process that takes the F_{t_i}-measurable value H_i over (t_i,t_{i+1}], define

I_T = Σ_i H_i (W_{t_{i+1}} − W_{t_i}).

Because each increment is independent of F_{t_i}, has conditional mean zero and conditional variance Δt_i:

- E[I_T] = 0.
- Cross terms vanish by conditioning on the information immediately before the later increment.
- E[I_T²] = Σ_i E[H_i²] Δt_i = E[∫₀ᵀ H_t² dt].

This is the Itô isometry. Completing the simple predictable processes in the norm E[∫₀ᵀ H_t²dt] gives the square-integrable Itô integral. In this setting M_t = ∫₀ᵗ H_s dW_s is a square-integrable martingale, E[M_t]=0, and its quadratic variation is [M]_t = ∫₀ᵗ H_s²ds.

**Important boundary:** if only ∫₀ᵀ H_t²dt is finite almost surely, the integral may exist as a local martingale without being a true square-integrable martingale; its expectation need not be zero. The distinction between an expected-energy condition and pathwise finite energy must not be collapsed.

### External-source check

- zcoderz, chapters/ch08_stochastic_integration.md, constructs the integral from simple predictable processes and L² limits. Its detailed text explicitly says the standard measurability condition is predictable or progressively measurable, and separately states the square-integrability condition.
- The Quant Prep, 04-Stochastic-Calculus/02-Ito-Integral-and-Ito-Lemma.md, correctly presents the left-endpoint construction and Itô isometry, and later distinguishes square-integrable martingales from local martingales. However, its TL;DR and one extension sentence say “adapted H” where the general theorem requires predictable/progressively measurable integrands (or another precisely stated admissible class). Limitless should not repeat that shorthand.

## 2. Itô formula — independently checked

For an Itô process

dX_t = μ_t dt + σ_t dW_t

and a function f(t,x) with the required C¹,² regularity, the local Itô formula is

df(t,X_t) = [f_t + μ_t f_x + ½σ_t² f_xx]dt + σ_t f_x dW_t.

The formula also requires the process and coefficient integrability conditions needed to define the stochastic and finite-variation integrals; in general statements, localization is used where only local conditions hold. For multiple Brownian drivers, the second-order terms must include the covariations, not just the individual variances.

Two checks:

1. With f(x)=x² and X=W, Itô gives d(W_t²)=2W_t dW_t+dt. Integrating from 0 to T gives ∫₀ᵀ W_t dW_t = ½(W_T²−T). The correction −T/2 is necessary.
2. With f(x)=x⁴, d(W_t⁴)=4W_t³dW_t+6W_t²dt. Taking expectations gives E[W_t⁴]=6∫₀ᵗ E[W_s²]ds=6∫₀ᵗ s ds=3t².

The representative examples in The Quant Prep's Itô note and zcoderz Chapter 9 agree with these checks. Limitless's current Brownian lesson explains quadratic variation as the source of the correction, but the inspected source does not yet teach the Itô integral or state the full Itô formula as a dedicated lesson.

## 3. SDEs — assumptions and representative solutions

An SDE is shorthand for the integral equation

X_t = X₀ + ∫₀ᵗ a(s,X_s)ds + ∫₀ᵗ b(s,X_s)dW_s.

A standard sufficient condition for existence and pathwise uniqueness of a strong solution is that the coefficients are measurable in time and globally Lipschitz in the state variable, with at most linear growth (along with the usual initial-condition and filtration setup). These are sufficient conditions, not necessary conditions for every model.

Representative checks:

- GBM: applying Itô to log S gives S_t = S₀ exp((μ−σ²/2)t+σW_t), with E[S_t]=S₀e^{μt}.
- OU: the integrating-factor solution gives mean θ+(X₀−θ)e^(−κt) and variance σ²(1−e^(−2κt))/(2κ).
- CIR: the square-root diffusion coefficient is not globally Lipschitz at zero. It needs a separate existence/uniqueness and boundary analysis; the Feller condition 2κθ≥σ² (with positive parameters and r₀>0) makes zero inaccessible.

The Quant Prep SDE note correctly distinguishes the CIR case from the globally Lipschitz theorem and gives the standard Euler–Maruyama/Milstein convergence orders. Those orders must always be accompanied by the regularity assumptions under which they hold; they are not universal guarantees for arbitrary coefficients or payoffs.

## 4. Girsanov — sign and true-martingale condition

For a predictable process θ with finite energy, define the stochastic exponential

Z_t = exp(−∫₀ᵗ θ_s dW_s − ½∫₀ᵗ θ_s²ds).

If Z is a true martingale with E^P[Z_T]=1, define Q on F_T by dQ=Z_T dP. Under a suitable theorem setup, W^Q_t = W_t+∫₀ᵗθ_sds is Brownian motion under Q. A common sufficient condition ensuring the required true-martingale property is Novikov's condition:

E^P[exp(½∫₀ᵀθ_t²dt)] < ∞.

Adding a finite-variation drift does not change Brownian quadratic variation. Under the convention above, if dS/S=μdt+σdW under P and θ=(μ−r)/σ, then the Q drift becomes r.

The sign convention is consistent across the sampled notes. The key teaching requirement is to distinguish “the stochastic exponential is a positive local martingale” from “it is a true martingale and therefore defines a probability measure.” Positivity alone does not establish E[Z_T]=1.

### External-source check

- The Quant Prep's Girsanov note states the exponential density and Novikov condition, but calls θ adapted in one theorem setup. The integrand class should be stated precisely as predictable/progressively measurable.
- zcoderz Chapter 14's quick reference says predictable θ and identifies Novikov as a sufficient condition. A later detailed formulation uses “adapted” in a general statement; that wording should be reconciled with the precise stochastic-integral measurability requirement before relying on it.

## 5. Limitless implications

The inspected current-main sources establish the following:

- Probability already teaches Brownian motion, quadratic variation, discrete-time martingales, measure-theoretic foundations and a first change-of-measure/Girsanov example.
- The current Girsanov lesson is an introductory summary: it does not develop the density process, Novikov condition or a proof.
- The current stochastic-processes course teaches Brownian motion/diffusion but has no dedicated Itô-integral or SDE-solution lesson.
- The current Options & Derivatives course teaches binomial replication, Black–Scholes and Greeks, but does not derive the continuous-time pricing result through Itô's formula and the pricing PDE.

Therefore the P0 stochastic-calculus gap in the gap register is confirmed by direct source inspection, not just by comparing repository topic lists.

## 6. Required corrections in any Limitless authoring

1. Never write “adapted integrand” as the complete general condition for Itô integration. State predictable/progressive measurability or the exact admissible process class.
2. Distinguish expected square-integrability from pathwise finite energy, and true martingales from local martingales.
3. State the regularity and integrability assumptions for Itô's formula and SDE existence/uniqueness results.
4. State Novikov (or another sufficient true-martingale condition) when using a stochastic exponential to define a changed probability measure.
5. State the coefficient regularity assumptions behind strong/weak numerical convergence orders.
6. Include multidimensional covariation terms explicitly.

No external prose, exercises, solutions, code or figures have been copied. No learner-facing course, lesson ID, question bank, pathway, progress record or production deployment has been changed.
