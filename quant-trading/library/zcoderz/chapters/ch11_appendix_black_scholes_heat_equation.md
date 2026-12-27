# Appendix 11.A: Black-Scholes Closed Form via the Heat Equation

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 11](ch11_black_scholes_model_via_replication.md) | [Ch 12 →](ch12_option_greeks_hedging_strategies.md)

**⏱️ Reading Time**: 60-90 minutes  
**📊 Difficulty**:
- Conceptual: ⭐⭐⭐☆☆ (many transforms; each has a purpose)
- Mathematical: ⭐⭐⭐⭐☆ (PDE manipulations + Gaussian integrals)
- Implementation: ⭐⭐☆☆☆ (closed form at the end)
- Production: ⭐☆☆☆☆ (derivation appendix; not a desk playbook)

---

## Table of Contents

- [Fast Path (10 minutes)](#appendix-11-a-fast-path)
- [Why This Appendix Exists](#appendix-11-a-why-this-exists)
- [Notation and the Change-of-Variables Map](#appendix-11-a-notation)
- [Setup: PDE and Terminal Condition](#appendix-11-a-setup)
- [Step 1: Flip the Time Arrow](#appendix-11-a-module-a)
- [Step 2: Undiscount the Price](#appendix-11-a-module-b)
- [Step 3: Switch to Log-Moneyness](#appendix-11-a-module-c)
- [Step 4: Ride the Drift](#appendix-11-a-module-d)
- [Step 5: Solve the Heat Equation](#appendix-11-a-module-e)
- [Step 6: Evaluate the Gaussian Integrals](#appendix-11-a-module-f)
- [Step 7: Undo the Substitutions](#appendix-11-a-module-g)
- [Sanity Checks](#appendix-11-a-sanity-checks)
- [Common Mistakes](#appendix-11-a-common-mistakes)
- [References](#appendix-11-a-references)

---

<a id="appendix-11-a-fast-path"></a>
## Fast Path (10 minutes)

- Start point (no dividends): the Black-Scholes PDE for a European call $C(S,t)$ with terminal payoff $(S-K)^+$.
- Reverse time: set $\tau = T-t$ so the terminal condition becomes an initial condition at $\tau=0$.
- Discount away the $-rC$ term: set $u(S,\tau)=e^{r\tau}C(S,T-\tau)$.
- Log-moneyness: set $y=\ln(S/K)$ and rewrite $u(S,\tau)=w(y,\tau)$ to make coefficients constant.
- Drift shift: set $x=y+(r-\tfrac12\sigma^2)\tau$ and rewrite $w(y,\tau)=v(x,\tau)$ to remove the first-derivative term.
- Result: $v$ solves the heat equation $v _ \tau=(\sigma^2/2)v _ {xx}$ with initial data $v(x,0)=K(e^x-1)^+$.
- Solve heat equation by Gaussian convolution; define $s=\sigma\sqrt{\tau}$.
- Evaluate the two Gaussian integrals; define $d _ 2 = \frac{\ln(S/K)+(r-\tfrac12\sigma^2)(T-t)}{\sigma\sqrt{T-t}}$ and $d _ 1 = d _ 2 + \sigma\sqrt{T-t}$.
- Final closed form: $C(S,t)=S\Phi(d _ 1)-K e^{-r(T-t)}\Phi(d _ 2)$.

---

<a id="appendix-11-a-why-this-exists"></a>
## Why This Appendix Exists

Chapter 11 derives the Black-Scholes PDE by replication. This appendix does the remaining (mostly-calculus) step: solve that PDE with the European call terminal payoff.

Concretely, this is the standard “physics route”:

1. Black-Scholes PDE
2. Change of variables to the heat equation
3. Solve by Gaussian convolution (Green's function)
4. Evaluate the integrals to obtain $\Phi(d _ 1)$ and $\Phi(d _ 2)$

If you only need the final formula to compute prices/Greeks, you can skim the Fast Path and jump to the end. If you're learning *why* the normal CDF appears, read the full chain: the key idea is that the heat equation solution is a Gaussian average of the payoff.

---

> **🔗 Where This Fits in Chapter 11**
>
> - The PDE itself comes from replication: [Ch 11, §11.4](ch11_black_scholes_model_via_replication.md#section-11-4-deriving-the-black-scholes-pde).
> - Boundary conditions and the final closed form are stated (and used in practice): [Ch 11, §11.5.1–§11.5.2](ch11_black_scholes_model_via_replication.md#section-11-5-1-boundary-conditions).
> - The interpretation of $d _ 1$ vs $d _ 2$ (delta vs exercise probability) lives here: [Ch 11, §11.5.3](ch11_black_scholes_model_via_replication.md#section-11-5-3-understanding-the-formula).
> - The risk-neutral expectation viewpoint is here: [Ch 11, §11.6.1](ch11_black_scholes_model_via_replication.md#section-11-6-1-risk-neutral-pricing-interpretation) (and Chapter 16 generalizes this via Feynman-Kac).

---

<a id="appendix-11-a-notation"></a>
## Notation and the Change-of-Variables Map

This appendix introduces several *new variables* and *new names for the same function*. That is the main reason PDE derivations feel “algebra-heavy” the first time you see them.

Here is the mental model that keeps everything grounded:

- The object we care about economically is always the same: the call price $C(S,t)$.
- Every time we introduce a new function ($u$, $w$, $v$), we are **not** inventing a new payoff or a new market model.
- We are only expressing the same price in a new coordinate system so the PDE becomes simpler.

### A quick symbol dictionary

- $S$: stock price, $S\gt 0$.
- $t$: calendar time, $0\le t\le T$.
- $T$: maturity.
- $K$: strike.
- $\tau:=T-t$: time-to-maturity (so $\tau=0$ at expiry).
- $r$: constant risk-free rate.
- $\sigma$: constant volatility.
- $\Phi(\cdot)$: standard normal CDF (same function some texts write as `N`).
- $s:=\sigma\sqrt{\tau}$: “vol times root time” (the standard deviation scale that keeps appearing).

### The coordinate map (the whole derivation in one picture)

We will transform variables in this order:

- Time: $(S,t)\mapsto(S,\tau)$ with $\tau=T-t$.
- Price scaling: $C\mapsto u$ with $u=e^{r\tau}C$ (remove discounting inside the PDE).
- Log-moneyness: $S\mapsto y$ with $y=\ln(S/K)$ (turn $S$-coefficients into constants).
- Drift shift: $y\mapsto x$ with $x=y+(r-\tfrac12\sigma^2)\tau$ (remove the first-derivative drift term).

And we rename the same function along the way:

- $u(S,\tau)$ is $C(S,t)$ expressed in $(S,\tau)$ and scaled by $e^{r\tau}$.
- $w(y,\tau)$ is $u(S,\tau)$ expressed in $(y,\tau)$ with $S=K e^y$.
- $v(x,\tau)$ is $w(y,\tau)$ expressed in the shifted variable $x=y+a\tau$.

### Step map (how the derivation is broken into chunks)

This is the full “module map” for the derivation. Each step takes the output of the previous step and removes one source of complexity.

| Step | What changes | What it accomplishes | Output |
| --- | --- | --- | --- |
| Start | Take the replication PDE as given (Ch 11, §11.4) | We begin with a terminal-value PDE for `C(S,t)` | (11.A.1)–(11.A.2) |
| Step 1 | Define `tau = T - t` | Terminal condition becomes an initial condition | (11.A.5) |
| Step 2 | Define `u = exp(r tau) * C` | Removes the `-rC` term (undiscount the price) | (11.A.8) |
| Step 3 | Define `y = ln(S/K)` and rewrite `u` as `w(y,tau)` | Turns `S`-dependent coefficients into constants | (11.A.13) |
| Step 4 | Define `x = y + (r - 0.5 sigma^2) tau` and rewrite `w` as `v(x,tau)` | Removes the drift/first-derivative term | Heat equation (11.A.19) |
| Step 5 | Solve heat equation using the Gaussian kernel | Converts PDE into a Gaussian average (convolution); compare to the general PDE ↔ expectation bridge in [Ch 16, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-black-scholes-via-feynman-kac) | (11.A.25) |
| Step 6 | Evaluate the two Gaussian integrals | Produces the two CDF terms `Phi(d1)` and `Phi(d2)` | (11.A.36) |
| Step 7 | Undo substitutions back to `(S,t)` | Returns to the Black-Scholes formula for `C(S,t)` | (11.A.41)–(11.A.43) |

If you ever feel lost, return to this map and ask one simple question:

- “What is the *input* to the function right now: $S$, $y$, or $x$?”

---

<a id="appendix-11-a-setup"></a>
## Setup: PDE and Terminal Condition

We assume (same assumptions as Chapter 11): constant risk-free rate $r$, constant volatility $\sigma\gt 0$, frictionless trading, continuous trading, no arbitrage, no dividends.

This appendix takes the PDE as the starting point. (If you want to see where it comes from economically, start with [Ch 11, §11.4](ch11_black_scholes_model_via_replication.md#section-11-4-deriving-the-black-scholes-pde).)

Let $C(S,t)$ be the price of a European call with strike $K$ and maturity $T$. The Black-Scholes PDE is

**(11.A.1)**

$$
\frac{\partial C}{\partial t}
+\frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2}
+rS\frac{\partial C}{\partial S}
-rC
=0,
\qquad S\gt 0,\quad t\lt T.
$$

Terminal condition (payoff at expiry):

**(11.A.2)**

$$
C(S,T)=(S-K)^+ := \max(S-K,0).
$$

---

> **💡 Mental Model — Why PDE → Heat Equation?**
>
> The Black-Scholes PDE has variable coefficients in $S$ and $S^2$. In log-space, those become constants, and after a drift shift you get a pure diffusion equation. The heat equation is the canonical “diffusion smooths an initial shape” PDE, and its solution is a Gaussian average. That Gaussian is where the normal CDF $\Phi$ enters.

---

> **🗺️ Roadmap — Remove One Annoyance at a Time**
>
> Think of the Black-Scholes PDE as having four “annoyances”:
>
> - A terminal condition at $t=T$ (awkward for forward-time PDE solving)
> - A discount/decay term $-rC$
> - Variable coefficients in $S$ and $S^2$ in front of derivatives
> - A first-derivative drift term (after taking logs)
>
> The coming substitutions remove them in exactly that order. Nothing mystical is happening: we are just simplifying the PDE until it becomes the heat equation.

---

<a id="appendix-11-a-module-a"></a>
## Step 1: Flip the Time Arrow (reverse time)

**Goal**: turn a terminal condition at $t=T$ into an initial condition at $\tau=0$.

If you have only seen differential equations in a first course, you have probably seen the “initial value” format:

- you know the function at time $0$, and
- you evolve it forward in time.

Options arrive “backwards”: you know the payoff at expiry $t=T$, and you want the value earlier. The standard trick is to define a new time variable that counts *time-to-maturity*.

Define time-to-maturity

**(11.A.3)**

$$
\tau := T-t.
$$

As $t$ increases towards $T$, the time-to-maturity $\tau$ decreases towards $0$. That is why the next derivative has a minus sign.

Think of $C$ as $C(S,T-\tau)$. Holding $S$ fixed, the chain rule in $t = T - \tau$ gives

**(11.A.4)**

$$
\frac{\partial C}{\partial t} = -\frac{\partial C}{\partial \tau}.
$$

**Notational convention (used everywhere below).** From here on we recycle the letter $C$ for the same call price expressed in either time variable: when the second argument is $\tau$, $C(S,\tau)$ denotes $C(S,T-\tau)$ in the original variables. The two functions agree numerically; only the labelling of the second slot differs. The same recycling applies to every function we define below ($u$, $w$, $v$).

Substitute (11.A.4) into (11.A.1). The PDE becomes an *evolution equation* in $\tau$:

**(11.A.5)**

$$
\frac{\partial C}{\partial \tau}
= \frac{1}{2}\sigma^2 S^2\frac{\partial^2 C}{\partial S^2}
+rS\frac{\partial C}{\partial S}
-rC,
\qquad C(S,0)=(S-K)^+.
$$

Read (11.A.5) as: “start at $\tau=0$ with the payoff shape, then evolve it forward as $\tau$ increases.” The initial condition $C(S,0)=(S-K)^+$ is just $C(S,T)=(S-K)^+$ written in the new convention.

**What changed?** A terminal-value problem in $t$ became an initial-value problem in $\tau$. The economics did not change; this is just a relabeling that makes the PDE feel like the standard “initial value” problems you have seen before.

**Common pitfall**: forgetting the minus sign in (11.A.4).

---

<a id="appendix-11-a-module-b"></a>
## Step 2: Undiscount the Price (remove the -rC term)

**Goal**: remove the $-rC$ term by working with an undiscounted value.

If you stare at the PDE (11.A.5), the term $-rC$ is the one that “does not look like diffusion.” It is a deterministic decay term: if nothing else happened, it would push values down at rate $r$.

That is exactly what discounting does. So we “undo” that effect by multiplying by $e^{r\tau}$.

Define

**(11.A.6)**

$$
u(S,\tau) := e^{r\tau}C(S,\tau),
\qquad\text{equivalently}\qquad
C(S,\tau)=e^{-r\tau}u(S,\tau).
$$

You can interpret $u$ as the option price written in *future value* units rather than present value units.

Now differentiate $C=e^{-r\tau}u$ (this is just the product rule in $\tau$):

**(11.A.7)**

$$
\frac{\partial C}{\partial \tau}
=e^{-r\tau}\Bigl(\frac{\partial u}{\partial \tau}-ru\Bigr),
\qquad
\frac{\partial C}{\partial S}
=e^{-r\tau}\frac{\partial u}{\partial S},
\qquad
\frac{\partial^2 C}{\partial S^2}
=e^{-r\tau}\frac{\partial^2 u}{\partial S^2}.
$$

Plug (11.A.7) into (11.A.5) and cancel the factor $e^{-r\tau}$:

**(11.A.8)**

$$
\frac{\partial u}{\partial \tau}
= \frac{1}{2}\sigma^2 S^2\frac{\partial^2 u}{\partial S^2}
+rS\frac{\partial u}{\partial S},
\qquad
u(S,0)=(S-K)^+.
$$

**What changed?** The “$-rC$ decay term” disappeared. This is exactly the PDE analogue of “work with the undiscounted value”.

**Connection to Chapter 11**: in the replication argument, you enforce that a locally riskless hedged portfolio grows at rate $r$. The discounting transform is the “PDE version” of pulling that deterministic growth out of the equation.

**Unit check**: $r\tau$ is dimensionless, so $u$ has the same currency units as $C$.

---

<a id="appendix-11-a-module-c"></a>
## Step 3: Switch to Log-Moneyness (constant coefficients)

**Goal**: turn the $S$-dependent coefficients into constants by moving to log-moneyness.

At this point the PDE (11.A.8) still has “messy” coefficients: $S^2$ multiplies the second derivative and $S$ multiplies the first derivative. These $S$ factors are the main obstacle to using the standard heat-equation toolkit.

The fix is to use a variable where multiplicative changes in $S$ become additive changes. That variable is the logarithm.

Set

**(11.A.9)**

$$
y := \ln(S/K)
\qquad\Longleftrightarrow\qquad
S=K e^y.
$$

The variable $y$ is **log-moneyness**:

- $y=0$ means $S=K$ (at-the-money),
- $y\gt 0$ means $S\gt K$ (in-the-money for a call),
- $y\lt 0$ means $S\lt K$ (out-of-the-money for a call).

Define $w(y,\tau)$ by

**(11.A.10)**

$$
w(y,\tau) := u(K e^y,\tau).
$$

We need $S u _ S$ and $S^2 u _ {SS}$ in terms of $w$.

Think of this as: “$u$ is the same function as $w$, but the input is $y=\ln(S/K)$ instead of $S$.”

Since $y=\ln(S/K)$, we have $\mathrm d y/\mathrm d S = 1/S$. By the chain rule:

**(11.A.11)**

$$
\frac{\partial u}{\partial S}
=\frac{\partial w}{\partial y}\frac{\partial y}{\partial S}
=\frac{1}{S}\frac{\partial w}{\partial y}
\qquad\Rightarrow\qquad
S\frac{\partial u}{\partial S}=\frac{\partial w}{\partial y}.
$$

Differentiate once more (product + chain rules):

**(11.A.12)**

$$
\frac{\partial^2 u}{\partial S^2}
=\frac{\partial}{\partial S}\Bigl(\frac{1}{S}w _ y\Bigr)
=-\frac{1}{S^2}w _ y + \frac{1}{S}\Bigl(w _ {yy}\frac{\partial y}{\partial S}\Bigr)
=\frac{w _ {yy}-w _ y}{S^2},
\qquad\Rightarrow\qquad
S^2\frac{\partial^2 u}{\partial S^2}=w _ {yy}-w _ y.
$$

If you only remember one thing from this module, remember the pattern:

$$
S u _ S = w _ y,
\qquad
S^2 u _ {SS} = w _ {yy}-w _ y.
$$

This is the exact reason log-space is so convenient: the $S$ and $S^2$ factors disappear.

Substitute (11.A.11)–(11.A.12) into (11.A.8):

**(11.A.13)**

$$
\frac{\partial w}{\partial \tau}
=\frac{1}{2}\sigma^2\frac{\partial^2 w}{\partial y^2}
+\Bigl(r-\frac{1}{2}\sigma^2\Bigr)\frac{\partial w}{\partial y}.
$$

Initial condition: at $\tau=0$, we have $u(S,0)=(S-K)^+$, hence

**(11.A.14)**

$$
w(y,0)=u(K e^y,0)=(K e^y-K)^+=K(e^y-1)^+.
$$

**What changed?** The $S$-dependent coefficients became constants, at the cost of introducing a first-derivative (drift) term in $y$.

**Common pitfall**: missing the $-w _ y$ term in (11.A.12).

---

<a id="appendix-11-a-module-d"></a>
## Step 4: Ride the Drift (remove the first derivative)

**Goal**: remove the first-derivative term by shifting into a “moving” coordinate frame.

After Step 3, the PDE (11.A.13) has the shape

$$
w _ \tau = \text{(diffusion)} + \text{(drift)}.
$$

This is the same structure as “heat equation + wind.” A standard trick from PDEs is to move into a coordinate frame traveling with the wind so that only diffusion remains.

Let

**(11.A.15)**

$$
a := r-\frac{1}{2}\sigma^2.
$$

---

> **💡 Connection to Chapter 11: Why the Combination $r-\tfrac12\sigma^2$ Appears**
>
> In [Ch 11, §11.6.1](ch11_black_scholes_model_via_replication.md#section-11-6-1-risk-neutral-pricing-interpretation) you'll see the risk-neutral terminal stock price written as $S _ T = S\exp\bigl((r-\tfrac12\sigma^2)\tau + \sigma\sqrt{\tau}Z\bigr)$ with $Z\sim\mathcal N(0,1)$.
>
> The drift of $\ln(S _ T/K)$ is exactly $a=r-\tfrac12\sigma^2$. The change of variables $x=y+a\tau$ is the PDE analogue of “remove the deterministic drift so what remains is pure Gaussian spreading”.

---

Define the shifted space variable

**(11.A.16)**

$$
x := y + a\tau
\qquad\Longleftrightarrow\qquad
y=x-a\tau.
$$

Define $v(x,\tau)$ by “relabeling” $w$:

**(11.A.17)**

$$
v(x,\tau) := w(x-a\tau,\tau).
$$

This definition is easy to misunderstand the first time you see it. Read it as:

- you give me a point $(x,\tau)$,
- I convert it back to $y=x-a\tau$,
- and I evaluate the old function $w(y,\tau)$ there.

So $v$ is not a new financial quantity; it is $w$ viewed in the shifted coordinate.

Derivatives:
- Holding $\tau$ fixed, $\partial x/\partial y = 1$, so $w _ y=v _ x$ and $w _ {yy}=v _ {xx}$.
- Holding $y$ fixed, $x=y+a\tau$ changes with $\tau$, so $\partial x/\partial \tau\vert _ y=a$, giving

**(11.A.18)**

$$
w _ \tau
=v _ \tau + a v _ x.
$$

Plug $w _ \tau=v _ \tau + a v _ x$, $w _ y=v _ x$, $w _ {yy}=v _ {xx}$ into (11.A.13):

**(11.A.19)**

$$
v _ \tau + a v _ x
=\frac{1}{2}\sigma^2 v _ {xx} + a v _ x
\qquad\Rightarrow\qquad
v _ \tau = \frac{1}{2}\sigma^2 v _ {xx}.
$$

Initial condition: at $\tau=0$, we have $x=y$, so from (11.A.14):

**(11.A.20)**

$$
v(x,0)=K(e^x-1)^+.
$$

---

> **🧠 Picture in Your Head: “Diffuse the Kink”**
>
> The initial condition $v(x,0)=K(e^x-1)^+$ is a piecewise function:
>
> - for $x\le 0$ (out-of-the-money): value $0$,
> - for $x\gt 0$ (in-the-money): value $K(e^x-1)$.
>   At $x=\ln(S/K)$ this equals $S-K$.
>
> It has a kink at $x=0$. The heat equation for $\tau\gt 0$ smooths that kink by averaging nearby values with a Gaussian weight. The Gaussian tail integrals you compute are exactly normal CDFs, which is the real reason $\Phi$ shows up in the closed form.

---

**What changed?** We moved to a coordinate frame traveling with the drift $a$. The PDE is now the pure heat equation.

**Common pitfall**: forgetting the extra $a v _ x$ term in (11.A.18).

---

<a id="appendix-11-a-module-e"></a>
## Step 5: Solve the Heat Equation (Gaussian convolution)

**Goal**: solve the heat equation using the standard Gaussian kernel (the fundamental solution).

We have now reached the “nice” PDE:

- the coefficient in front of $v _ {xx}$ is constant,
- there is no first derivative term,
- and the initial condition is a known payoff-shaped function.

This is exactly the classical heat equation from physics/mathematical methods courses. The only reason it appears in finance is that, after the right change of variables, the Black-Scholes PDE has the same structure as diffusion.

We now solve

**(11.A.21)**

$$
v _ \tau = \frac{1}{2}\sigma^2 v _ {xx},
\qquad
v(x,0)=f(x):=K(e^x-1)^+.
$$

For $\tau\gt 0$, the heat kernel (Green's function) for diffusion coefficient $\sigma^2/2$ is

**(11.A.22)**

$$
G(z,\tau)=\frac{1}{\sigma\sqrt{2\pi\tau}}
\exp\Bigl(-\frac{z^2}{2\sigma^2\tau}\Bigr).
$$

Two facts about $G$ are worth keeping in mind:

- $G(\cdot,\tau)$ is nonnegative and integrates to $1$ (so it behaves like a probability density).
- as $\tau\downarrow 0$, $G(\cdot,\tau)$ concentrates at $0$ (so the convolution recovers the initial condition).

It is convenient to define

**(11.A.23)**

$$
s := \sigma\sqrt{\tau},
\qquad\text{so}\qquad
\sigma^2\tau=s^2.
$$

This is the same $\sigma\sqrt{\tau}$ scale you see in [Ch 11, §11.6.1](ch11_black_scholes_model_via_replication.md#section-11-6-1-risk-neutral-pricing-interpretation): it is the standard deviation of the Brownian increment over time $\tau$.

Then

**(11.A.24)**

$$
G(z,\tau)=\frac{1}{\sqrt{2\pi}s}\exp\Bigl(-\frac{z^2}{2s^2}\Bigr).
$$

The convolution solution is

**(11.A.25)**

$$
v(x,\tau)=\int_{-\infty}^{\infty} G(x-\xi,\tau)f(\xi)\mathrm d\xi.
$$

---

> **💡 Intuition: The Heat Kernel Is a Normal Density**
>
> The function $G(\cdot,\tau)$ is a Gaussian density with variance $\sigma^2\tau$.
>
> If $Z\sim\mathcal N(0,1)$ and $s=\sigma\sqrt{\tau}$, then $x+sZ$ has density $\xi\mapsto G(x-\xi,\tau)$, so you can read the convolution as an expectation:
>
> $v(x,\tau)=\mathbb E\bigl[f(x+sZ)\bigr]$.
>
> This is why the normal CDF must appear at the end. It is also the bridge to:
>
> - the risk-neutral expectation viewpoint in [Ch 11, §11.6.1](ch11_black_scholes_model_via_replication.md#section-11-6-1-risk-neutral-pricing-interpretation), and
> - the general PDE $\leftrightarrow$ expectation equivalence in [Ch 16, §16.2](ch16_feynman_kac_computational_pricing.md#section-16-2-black-scholes-via-feynman-kac).

---

**What changed?** The PDE problem became an integral: $v(x,\tau)$ is a Gaussian-weighted average of the initial payoff shape.

**Common pitfall**: using $s=\sigma\tau$ instead of $s=\sigma\sqrt{\tau}$.

---

<a id="appendix-11-a-module-f"></a>
## Step 6: Evaluate the Gaussian Integrals (where Phi(d1), Phi(d2) appear)

**Goal**: evaluate the Gaussian integrals explicitly (this is where $\Phi(d _ 1)$ and $\Phi(d _ 2)$ appear).

Before doing any integration, it helps to say out loud what we are computing.

From Step 5 we have the expectation form

$$
v(x,\tau)=\mathbb E\bigl[f(x+sZ)\bigr],
\qquad
Z\sim\mathcal N(0,1),
\qquad
s=\sigma\sqrt{\tau}.
$$

Now plug in the payoff-shaped initial condition $f(\xi)=K(e^{\xi}-1)^+$.

Define the normal random variable

$$
\Xi := x+sZ
\qquad\Rightarrow\qquad
\Xi\sim\mathcal N(x,s^2).
$$

Then

$$
v(x,\tau)
=K \mathbb E\bigl[(e^{\Xi}-1)^+\bigr]
=K \mathbb E\bigl[(e^{\Xi}-1)\mathbf 1 _ {(\Xi\gt 0)}\bigr]
=K\Bigl(\mathbb E\bigl[e^{\Xi}\mathbf 1 _ {(\Xi\gt 0)}\bigr]-\mathbb P(\Xi\gt 0)\Bigr).
$$

So the “two terms” in Black-Scholes come from a very simple split:

- one term is a probability $\mathbb P(\Xi\gt 0)$ (this will become the `Phi(d2)` term),
- the other is a value-weighted expectation $\mathbb E[e^{\Xi}\mathbf 1 _ {(\Xi\gt 0)}]$ (this will become the `Phi(d1)` term).

The rest of this step is just computing those two quantities for a normal distribution.

Since $f(\xi)=K(e^{\xi}-1)^+$ vanishes for $\xi\le 0$, the integral (11.A.25) becomes

**(11.A.26)**

$$
v(x,\tau)
=K\int_{0}^{\infty}G(x-\xi,\tau)(e^{\xi}-1)\mathrm d\xi
=K\Bigl(I _ 1-I _ 2\Bigr),
$$

where

**(11.A.27)**

$$
I _ 1:=\int_{0}^{\infty}G(x-\xi,\tau)e^{\xi}\mathrm d\xi,
\qquad
I _ 2:=\int_{0}^{\infty}G(x-\xi,\tau)\mathrm d\xi.
$$

These two integrals are the integral form of the two expectation pieces above: $I _ 1=\mathbb E[e^{\Xi}\mathbf 1 _ {(\Xi\gt 0)}]$ (the value-weighted leg) and $I _ 2=\mathbb P(\Xi\gt 0)$ (the probability leg). The next two subsections evaluate them.

---

> **🔗 Tie-In: “Stock Leg” vs “Strike Leg” (Chapter 11)**
>
> In Chapter 11 the closed form is written as $C=S\Phi(d _ 1)-K e^{-r\tau}\Phi(d _ 2)$ and interpreted as:
>
> - a value-weighted “stock leg”: $S\Phi(d _ 1)$, minus
> - a probability-weighted “strike leg”: $K e^{-r\tau}\Phi(d _ 2)$.
>
> In this appendix, the same split shows up as $I _ 1-I _ 2$:
>
> - $I _ 2$ has no extra factor and becomes a pure Gaussian tail probability $\Phi(d _ 2)$.
> - $I _ 1$ has an $e^{\xi}$ weight, and that “value-weighting” is exactly what shifts the cutoff from $d _ 2$ to $d _ 1$.

---

### F1) Compute I2 (a standard normal CDF)

Write the kernel using $s$:

**(11.A.28)**

$$
I _ 2
=\int_{0}^{\infty}\frac{1}{\sqrt{2\pi}s}
\exp\Bigl(-\frac{(x-\xi)^2}{2s^2}\Bigr)\mathrm d\xi.
$$

Substitute $z=(x-\xi)/s$. Then $\xi=x-sz$ and $\mathrm d\xi=-s\mathrm d z$. When $\xi=0$, $z=x/s$; when $\xi\to\infty$, $z\to-\infty$. Therefore

**(11.A.29)**

$$
I _ 2
=\int_{-\infty}^{x/s}\frac{1}{\sqrt{2\pi}}e^{-z^2/2}\mathrm d z
=\Phi\Bigl(\frac{x}{s}\Bigr).
$$

Interpretation: since $\Xi\sim\mathcal N(x,s^2)$, the event $\Xi\gt 0$ is the same as a standard normal being below $x/s$. So $x/s$ is simply a **z-score**. We will later name it $d _ 2$.

(Recall $\Phi$ is the standard normal CDF, $\Phi(a):=\int_{-\infty}^{a}\frac{1}{\sqrt{2\pi}}e^{-z^2/2}\mathrm d z$.)

### F2) Compute I1 (complete the square)

Start from

**(11.A.30)**

$$
I _ 1
=\int_{0}^{\infty}\frac{1}{\sqrt{2\pi}s}
\exp\Bigl(-\frac{(x-\xi)^2}{2s^2}+\xi\Bigr)\mathrm d\xi.
$$

What makes $I _ 1$ look harder than $I _ 2$ is the extra factor $e^{\xi}$. But you should expect it to still simplify cleanly, because:

- $G(x-\xi,\tau)$ is a Gaussian density in $\xi$,
- and “Gaussian density times $e^{\xi}$” is the classic situation where completing the square shifts the mean.

The algebraic goal is to rewrite the exponent as “negative square plus constant,” i.e.

$$
\xi-\frac{(x-\xi)^2}{2s^2}
=-\frac{(\xi-m)^2}{2s^2}+\mathrm{const}.
$$

for some constant $m$ that we will determine below. Once you do that, the integral becomes (a constant) times (a normal tail probability), which is exactly a $\Phi(\cdot)$.

If you haven't completed the square in a while, the core pattern is:

$$
-\frac{1}{2s^2}\bigl(\xi^2-2m\xi\bigr)
=-\frac{(\xi-m)^2}{2s^2}+\frac{m^2}{2s^2}.
$$

To find $m$, expand $(x-\xi)^2=x^2-2x\xi+\xi^2$ and rearrange so the $\xi$-quadratic matches the pattern $\xi^2-2m\xi$ above:

$$
-\frac{(x-\xi)^2}{2s^2}+\xi
= -\frac{1}{2s^2}\bigl(\xi^2-2(x+s^2)\xi\bigr) + \text{(constant in }\xi\text{)}.
$$

Matching the $-2m\xi$ coefficient gives $m=x+s^2$. Applying the pattern with this $m$:

**(11.A.31)**

$$
\xi-\frac{(x-\xi)^2}{2s^2}
=-\frac{(\xi-(x+s^2))^2}{2s^2}+x+\frac{s^2}{2}.
$$

Substituting (11.A.31) into (11.A.30) pulls out the constant factor:

**(11.A.32)**

$$
I _ 1
=e^{x+s^2/2}\int_{0}^{\infty}\frac{1}{\sqrt{2\pi}s}
\exp\Bigl(-\frac{(\xi-(x+s^2))^2}{2s^2}\Bigr)\mathrm d\xi.
$$

Now substitute $z=(\xi-(x+s^2))/s$. Then $\mathrm d\xi=s\mathrm d z$. When $\xi=0$, $z=-(x+s^2)/s$; when $\xi\to\infty$, $z\to\infty$. Hence

**(11.A.33)**

$$
I _ 1
=e^{x+s^2/2}\int_{-(x+s^2)/s}^{\infty}\frac{1}{\sqrt{2\pi}}e^{-z^2/2}\mathrm d z
=e^{x+s^2/2}\Phi\Bigl(\frac{x+s^2}{s}\Bigr).
$$

Interpretation: compared to $I _ 2$, the cutoff moved from $x/s$ to $(x+s^2)/s$. That shift by $s$ is exactly the $d _ 1=d _ 2+s$ relationship you see in the final formula.

> **🧠 Shortcut (intuition, not a proof)**:
>
> Multiplying a Gaussian density of variance $s^2$ by $e^{\xi}$ reweights it: completing the square shows the product is *another* Gaussian, same width but with mean shifted upward by exactly $s^2$. The standard name for this reweighting is **exponential tilting**; the rule of thumb is "tilt rate times variance equals mean shift." That mean shift by $s^2$ is what becomes the shift by $s$ in the z-score $d _ 1=d _ 2+s$.

### F3) Combine and define d1, d2

From (11.A.26), (11.A.29), (11.A.33):

**(11.A.34)**

$$
v(x,\tau)
=K\Biggl[
e^{x+s^2/2}\Phi\Bigl(\frac{x+s^2}{s}\Bigr)
-\Phi\Bigl(\frac{x}{s}\Bigr)
\Biggr].
$$

Define

**(11.A.35)**

$$
d _ 2 := \frac{x}{s},
\qquad
d _ 1 := \frac{x+s^2}{s}=d _ 2+s,
\qquad
s=\sigma\sqrt{\tau}.
$$

Then

**(11.A.36)**

$$
v(x,\tau)=K\Bigl[e^{x+s^2/2}\Phi(d _ 1)-\Phi(d _ 2)\Bigr].
$$

---

<a id="appendix-11-a-module-g"></a>
## Step 7: Undo the Substitutions (back to C(S,t))

**Goal**: translate the heat-equation solution back into the original variables $(S,t)$.

At this point, all the “hard PDE work” is done. What remains is bookkeeping:

- express $x$ and $s$ in terms of $(S,t)$,
- simplify the prefactor in (11.A.36),
- then undo the discounting transform to return from $u$ back to $C$.

Recall the chain of definitions:

- $\tau=T-t$
- $u(S,\tau)=e^{r\tau}C(S,\tau)$
- $y=\ln(S/K)$ and $w(y,\tau)=u(K e^y,\tau)$
- $x=y+a\tau$ with $a=r-\tfrac12\sigma^2$, and $v(x,\tau)=w(x-a\tau,\tau)$

So $u(S,\tau)=v(x,\tau)$ with

**(11.A.37)**

$$
x=\ln(S/K)+\Bigl(r-\frac12\sigma^2\Bigr)\tau.
$$

### G1) Simplify the prefactor K e^{x+s^2/2}

This is the “satisfying cancellation” step. The drift shift used $r-\tfrac12\sigma^2$, while the heat kernel contributed $s^2/2=\tfrac12\sigma^2\tau$. When you add them, the $\pm\tfrac12\sigma^2\tau$ terms cancel, leaving only $r\tau$.

Compute

**(11.A.38)**

$$
x+\frac{s^2}{2}
=\ln(S/K)+\Bigl(r-\frac12\sigma^2\Bigr)\tau+\frac12\sigma^2\tau
=\ln(S/K)+r\tau.
$$

Therefore

**(11.A.39)**

$$
K e^{x+s^2/2}
=K e^{\ln(S/K)+r\tau}
=S e^{r\tau}.
$$

Plug (11.A.39) into (11.A.36):

**(11.A.40)**

$$
u(S,\tau)
=S e^{r\tau}\Phi(d _ 1)-K\Phi(d _ 2).
$$

Finally, $C=e^{-r\tau}u$, so

**(11.A.41)**

$$
C(S,t)
=S\Phi(d _ 1)-K e^{-r\tau}\Phi(d _ 2),
\qquad\tau=T-t.
$$

This is the same closed form stated in [Ch 11, §11.5.2](ch11_black_scholes_model_via_replication.md#section-11-5-2-the-closed-form-solution---the-black-scholes-formula); the only difference is that here you have seen exactly how the two $\Phi(\cdot)$ terms arise from smoothing the kinked payoff with a Gaussian.

### G2) Express d1, d2 in terms of (S,t)

From (11.A.35), $d _ 2=x/s$ with $x$ from (11.A.37) and $s=\sigma\sqrt{\tau}$:

**(11.A.42)**

$$
d _ 2
=\frac{\ln(S/K)+\bigl(r-\tfrac12\sigma^2\bigr)(T-t)}{\sigma\sqrt{T-t}}.
$$

Also $d _ 1=d _ 2+\sigma\sqrt{T-t}$, so equivalently

**(11.A.43)**

$$
d _ 1
=\frac{\ln(S/K)+\bigl(r+\tfrac12\sigma^2\bigr)(T-t)}{\sigma\sqrt{T-t}}.
$$

Equations (11.A.41)–(11.A.43) are the Black-Scholes closed form.

---

<a id="appendix-11-a-sanity-checks"></a>
## Sanity Checks (quick consistency)

1. **Expiry limit**: as $\tau\downarrow 0$, $C(S,t)\to (S-K)^+$.
2. **Spot limits**: as $S\downarrow 0$, $C\to 0$; as $S\to\infty$, $C\sim S-K e^{-r\tau}$.
3. **Units**: $d _ 1$ and $d _ 2$ are dimensionless; $\Phi(\cdot)\in[0,1]$; both terms in (11.A.41) have currency units.
4. **Ordering**: $d _ 1-d _ 2=\sigma\sqrt{\tau}\gt 0$, hence $\Phi(d _ 1)\gt\Phi(d _ 2)$ for $\tau\gt 0$.

---

<a id="appendix-11-a-common-mistakes"></a>
## Common Mistakes (what usually breaks the derivation)

- Using $s=\sigma\tau$ instead of $s=\sigma\sqrt{\tau}$.
- Losing the sign in $\partial C/\partial t =-\partial C/\partial \tau$.
- Forgetting the product rule in $C=e^{-r\tau}u$ (missing the $-ru$ term).
- Dropping the $-w _ y$ term when converting $S^2 u _ {SS}$ to log-space.
- Forgetting that $w _ \tau$ at fixed $y$ becomes $v _ \tau+a v _ x$ after the drift shift.

---

> **🔗 Back to Chapter 11 (What to Do Next)**
>
> - For the boundary conditions and practical option-price bounds: [Ch 11, §11.5.1](ch11_black_scholes_model_via_replication.md#section-11-5-1-boundary-conditions).
> - For interpretation of $d _ 1$ vs $d _ 2$ (and the “two legs” intuition): [Ch 11, §11.5.3](ch11_black_scholes_model_via_replication.md#section-11-5-3-understanding-the-formula).
> - For worked numerical examples and sanity-check computations: [Ch 11, §11.5.4](ch11_black_scholes_model_via_replication.md#section-11-5-4-worked-examples).

---

<a id="appendix-11-a-references"></a>
## References

- *Black-Scholes lecture notes* (MCP library) — Black-Scholes PDE setup and standard transformations.
- *Introduction to Stochastic Differential Equations for Finance* (MCP library), “The Black-Scholes Call Option Formula” — lognormal distribution under $\mathbb Q$ and the closed form.
- *Foundations of Reinforcement Learning with Applications in Finance* (MCP library), “E.3. Solution of the Black-Scholes Equation for Call/Put Options” — explicit PDE-to-heat-equation variable transform and Green's function solution form.
- Brandimarte, *Numerical Methods in Finance and Economics* (MCP library), Ch. 5 “Explicit and implicit methods for the heat equation” — PDE viewpoint, boundary conditions, and numerical context.
- Wilmott, *Paul Wilmott on Quantitative Finance* — PDE/heat-equation intuition and practitioner framing.
