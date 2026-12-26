# Stochastic Processes — Lesson 8 checkpoint solution audit

**Status:** internal mathematical verification. These solutions are not registered, routed, published, or exposed to learners.  
**Scope:** all twelve checkpoints in Lesson 8, “Martingale Pricing Foundations”.  
**Scope limitation:** the finite-state results are derived directly. The continuous-time FTAP is stated with its semimartingale and admissibility hypotheses; a full proof of that functional-analytic theorem is not attempted here.

---

## 1. Strictly positive martingale measure rules out finite-state arbitrage

Let \(h\) be a zero-cost portfolio, so \(h^\top S_0=0\), and suppose its terminal payoff is nonnegative in every state and strictly positive in at least one state. If \(Q\) assigns strictly positive probability to every state, then
\[
E_Q[h^\top S_1]
=\sum_{j=1}^nq_j h^\top S_1(\omega_j)
>0.
\]
But the martingale-measure condition gives
\[
E_Q[h^\top S_1]=h^\top E_Q[S_1]=h^\top S_0=0,
\]
a contradiction. Strict positivity is used to ensure that a payoff strictly positive in even one state has strictly positive expectation. If a state has \(Q\)-probability zero, this argument cannot rule out a payoff that is positive only in that omitted state. Including the cash numeraire in the traded vector makes the zero-cost formulation equivalent to the usual non-positive-cost arbitrage convention.

## 2. Three states and one risky asset

Let the risky asset's terminal values be \(s_1,s_2,s_3\), its initial price be \(s_0\), and let the cash numeraire have price and terminal payoff one. An EMM vector satisfies
\[
q_1+q_2+q_3=1,\qquad
q_1s_1+q_2s_2+q_3s_3=s_0,\qquad
q_j>0.
\]
There are two linear equalities in three unknowns. Unless the second equation is redundant, their solution set is an affine line; its intersection with the probability simplex is empty, a point on the boundary, or a line segment. A nonempty line segment that intersects the interior gives multiple strictly positive EMMs. A singleton intersection can occur only at the boundary, so at least one state weight is zero and the measure is not equivalent to a full-support physical measure.

With three states, two linearly independent risky payoff constraints in addition to the cash constraint are needed to pin down a unique probability vector. More generally, for \(n\) states the state-payoff constraints must have rank \(n\) when the cash constraint is included.

## 3. Why strict positivity is necessary

Let \(\Omega=\{\omega_1,\omega_2\}\), with physical probabilities \(P(\omega_1)=P(\omega_2)=1/2\). Consider a traded claim with initial price zero and terminal payoff \(H=(0,1)\). The nonnegative state-price vector \(q=(1,0)\) gives \(E_Q[H]=0\), so the martingale-price equality holds under this candidate measure. But \(q\) is not equivalent to \(P\): it assigns zero weight to \(\omega_2\), which has positive physical probability. The claim is a zero-cost arbitrage under \(P\), because it never pays negatively and pays positively in \(\omega_2\). Thus a merely nonnegative state-price vector cannot rule out arbitrage; strict positivity is essential.

## 4. Physical versus pricing probability: numerical application

The one-period EMM up probability is determined by
\[
S_0=\frac1R\left(quS_0+(1-q)dS_0\right),
\]
so
\[
q=\frac{R-d}{u-d}
=\frac{1.05-0.9}{1.2-0.9}
=\frac12.
\]
The digital claim pays \(10\) in the up state and \(0\) in the down state. Its no-arbitrage price is
\[
V_0=\frac1R(10q)
=\frac{5}{1.05}
=\frac{100}{21}\approx4.7619.
\]
Under the physical probability \(p=0.7\), its expected payoff is \(10p=7\), and its discounted physical expected payoff is \(7/1.05\approx6.6667\). If \(p\) changes to \(0.4\), the physical expected payoff becomes \(4\), with discounted value \(4/1.05\approx3.8095\).

The EMM probability \(q=0.5\) and the no-arbitrage price \(100/21\) do not change because \(S_0,u,d,R\) and the claim's state payoffs have not changed. The physical expectation changes because the real-world state probabilities changed. The discounted physical expectation is not generally the no-arbitrage price: pricing is determined by an equivalent martingale measure, not by simply discounting the physical expected payoff.

### Independent replication check for Problem 4

The digital claim's price can also be obtained without the EMM expectation. Let \(\Delta\) shares and \(b\) units of the risk-free asset replicate its payoffs:
\[
120\Delta+1.05b=10,\qquad 90\Delta+1.05b=0.
\]
Subtracting gives \(\Delta=1/3\), and then \(b=-200/7\). The initial cost is
\[
100\Delta+b=\frac{100}{3}-\frac{200}{7}
=\frac{100}{21},
\]
which agrees with the EMM price. This is an independent finite-state replication verification and does not depend on the physical up probability.



## 5. Conditional pricing rule from a true-martingale wealth process

Let a self-financing strategy replicate \(H\) at time \(T\), and write \(\widetilde V_t=V_t/B_t\) for its discounted wealth. If \(\widetilde V\) is a true \(Q\)-martingale, then
\[
\widetilde V_t=E_Q[\widetilde V_T\mid\mathcal F_t].
\]
Replication gives \(\widetilde V_T=H/B_T\), hence
\[
V_t=B_tE_Q[H/B_T\mid\mathcal F_t].
\]
Attainability is used to identify the terminal wealth with the claim. The true-martingale condition is used to invoke the conditional-expectation identity. A local-martingale property alone is not sufficient.

## 6. Rank, null spaces and EMM uniqueness

Let \(A\in\mathbb R^{n\times d}\) be the matrix whose columns are the terminal payoff vectors of the \(d\) traded assets, including the cash numeraire. Let \(p_0\in\mathbb R^d\) be their time-zero price vector. A martingale-measure probability vector \(q\in\mathbb R^n\) satisfies
\[
A^\top q=p_0,\qquad q_j>0\quad(j=1,\ldots,n).
\]
Assume one strictly positive solution \(q_0\) exists.

If \(\operatorname{rank}(A)<n\), rank-nullity gives a nonzero \(z\in\ker(A^\top)\). Since the cash payoff is the all-ones column of \(A\),
\[
\mathbf1^\top z=0.
\]
For sufficiently small \(\varepsilon>0\), both
\[
q_+=q_0+\varepsilon z,\qquad q_-=q_0-\varepsilon z
\]
remain strictly positive. They satisfy
\[
A^\top q_\pm=A^\top q_0\pm\varepsilon A^\top z=p_0,
\]
so they are distinct EMM probability vectors. Taking the claim payoff \(H=z\in\mathbb R^n\),
\[
E_{Q_+}[H]-E_{Q_-}[H]
=q_+^\top z-q_-^\top z
=2\varepsilon\|z\|^2>0.
\]
Thus an unspanned claim can have different expectations under distinct EMMs.

If \(\operatorname{rank}(A)=n\), then \(\ker(A^\top)=\{0\}\), so the linear EMM constraints have at most one solution. Under the assumed existence of a strictly positive solution, the EMM is unique. The traded payoff columns span the full \(n\)-dimensional state-claim space, so every state-contingent claim is attainable: the market is complete. This proves the finite-state rank/uniqueness relationship without relying on a second worked example.
 
## 7. Robust price interval in a three-state incomplete market

Let \(q=(q_1,q_2,q_3)\) be an equivalent martingale measure. The constraints are
\[
q_1+q_2+q_3=1,
\qquad
0.8q_1+q_2+1.3q_3=1.05,
\qquad q_i>0.
\]
Set \(q_3=t\). Substituting \(q_2=1-q_1-t\) into the pricing constraint gives
\[
-0.2q_1+0.3t=0.05,
\qquad
q_1=1.5t-0.25,
\qquad
q_2=1.25-2.5t.
\]
Strict positivity of all three probabilities is equivalent to
\[
\frac16<t<\frac12.
\]
The claim expectation is
\[
E_q[H]=q_2+4q_3
=1.25+1.5t.
\]
Since the time-one cash numeraire is \(R=1.05\), the no-arbitrage time-zero prices are
\[
V_0=\frac{1.25+1.5t}{1.05},
\qquad \frac16<t<\frac12,
\]
so the price set is the open interval
\[
\boxed{\frac{10}{7}<V_0<\frac{40}{21}.}
\]
The endpoints are limiting prices as one state probability tends to zero; they are not attained by an equivalent martingale measure because equivalence requires \(q_i>0\) in every state.

The claim is not replicable. A payoff generated by cash and the risky asset must have the form \(a+b u_i\), where \(u=(0.8,1.0,1.3)\). The slopes between the first two and last two state-payoff points would have to agree, but
\[
\frac{1-0}{1.0-0.8}=5,
\qquad
\frac{4-1}{1.3-1.0}=10.
\]
No affine function of the risky gross return matches all three claim payoffs. Thus the market is incomplete for the full three-state claim space, and the non-singleton EMM price interval is consistent with non-replicability.

## 8. Why a local martingale does not automatically give a pricing expectation

An ELMM makes discounted traded prices local martingales, not necessarily true martingales. A nonnegative local martingale is a supermartingale and can lose expectation. A sufficient condition for
\[
\widetilde S_t=E_Q[\widetilde S_T\mid\mathcal F_t]
\]
is that \(\widetilde S\) is a true \(Q\)-martingale on the interval; uniform integrability/class-D conditions are a standard sufficient route for the relevant family. For a claim, one additionally needs an admissible replicating strategy and the corresponding discounted wealth process to be a true martingale. Local-martingale status alone is insufficient.

## 9. Continuous-time FTAP hypotheses and NFLVR definition

Let \(S\) be an \(\mathbb R^d\)-valued semimartingale on the time interval \([0,\infty)\). Since gains depend on \(dS\), take \(S_0=0\) without loss of generality. For \(a>0\), an \(a\)-admissible predictable strategy \(H\) is \(S\)-integrable, has \(H_0=0\), satisfies
\[
(H\cdot S)_t> -a\quad\text{for all }t\ge0,
\]
and has an almost-sure terminal limit \((H\cdot S)_\infty\) that is finite almost surely. A strategy is admissible if it is \(a\)-admissible for some finite \(a>0\). Define
\[
K=\{(H\cdot S)_\infty:H\text{ admissible}\},
\qquad
C=(K-L_+^0)\cap L^\infty.
\]
In this formulation, NFLVR means
\[
\overline C^{\,\|\cdot\|_\infty}\cap L_+^\infty=\{0\}.
\]
The closure is in the \(L^\infty\) norm; replacing it by an unspecified topology changes the theorem.

The general Delbaen–Schachermayer theorem states that NFLVR is equivalent to existence of an equivalent probability measure \(Q\sim P\) under which \(S\) is a sigma-martingale. In the locally bounded semimartingale case, the equivalent measure can be chosen so that \(S\) is a local martingale. The locally bounded result is the stronger ELMM formulation; without local boundedness, the general theorem cannot be stated with an ELMM in place of an equivalent sigma-martingale measure in full generality.

This theorem is about the specified semimartingale and admissible strategy class. It does not by itself prove completeness or unique prices for every measurable payoff. Those conclusions require a specified claim space, attainable/replicable claims, and the corresponding second fundamental theorem hypotheses. A finite-horizon version must state its terminal horizon and admissibility convention explicitly; the definition above is the cited infinite-horizon formulation.

The theorem statement and scope are checked against Delbaen–Schachermayer's general unbounded-process theorem (Main Theorem 1.1) and their locally bounded result. This is not a full proof of the functional-analytic separation theorem.

## 10. Girsanov workflow before declaring an EMM

A drift cancellation is only a formal candidate. The independent checks are:
1. specify a strictly positive numeraire and form discounted traded prices;
2. derive the drift that each discounted asset must have under the candidate measure;
3. use a consistent Girsanov sign convention to obtain the candidate density process;
4. establish that the stochastic exponential is a true martingale with expectation one on the full horizon;
5. establish strict positivity of the terminal density when equivalence is required;
6. verify that every discounted traded asset is a local martingale under the resulting measure;
7. for a claim, separately verify attainability/admissibility and any true-martingale condition needed for the expectation formula.

## 11. Change-of-numeraire density and Bayes calculation

Let \(B,N\) be strictly positive numeraires and \(Q^B\) the measure associated with \(B\). Assume
\[
Z_t:=\frac{N_t/B_t}{N_0/B_0}
\]
is a true \(Q^B\)-martingale with \(Z_0=1\). Define \(Q^N\) on each \(\mathcal F_t\) by
\[
\left.\frac{dQ^N}{dQ^B}\right|_{\mathcal F_t}=Z_t.
\]
The true-martingale property gives \(E_{Q^B}[Z_t]=1\) and consistency across times; strict positivity gives equivalence on each finite horizon.

For a traded asset \(S\), suppose \(S/B\) is a true \(Q^B\)-martingale. Bayes' formula yields
\[
\begin{aligned}
E_{Q^N}\!\left[\frac{S_T}{N_T}\middle|\mathcal F_t\right]
&=\frac{E_{Q^B}[Z_T(S_T/N_T)\mid\mathcal F_t]}{Z_t}\\
&=\frac{E_{Q^B}[(S_T/B_T)/(N_0/B_0)\mid\mathcal F_t]}
{(N_t/B_t)/(N_0/B_0)}\\
&=\frac{E_{Q^B}[S_T/B_T\mid\mathcal F_t]}{N_t/B_t}\\
&=\frac{S_t/B_t}{N_t/B_t}
=\frac{S_t}{N_t}.
\end{aligned}
\]
Thus \(S/N\) is a true \(Q^N\)-martingale under the stated assumptions. The true-martingale property of \(N/B\) normalizes and consistently defines the new measure; strict positivity supplies equivalence; the true-martingale property of \(S/B\) supplies the conditional-expectation identity. If either process is only a local martingale, the Bayes calculation does not automatically give the required expectation identity or a probability density of mean one.

## 12. Completeness is relative to a claim space

Completeness means every claim in a specified claim space can be replicated by a strategy in a specified admissible class. A market may be complete for a restricted collection (for example, constants) while failing to replicate arbitrary state-contingent payoffs. The finite-state equivalence “complete iff unique EMM” uses the full state-contingent claim space and the usual full-support/admissibility assumptions. If the claim space is restricted, the relevant completeness statement must say which claims are included; a theorem about all measurable payoffs cannot be silently applied to a smaller space or vice versa.

---

## Verification record

- All twelve checkpoint solutions independently derived.
- The finite-state no-arbitrage argument uses strict positivity of state weights and explicitly includes the cash numeraire.
- The three-state/one-risky-asset constraints cannot yield a unique strictly positive EMM; a singleton can only occur on the boundary.
- The former binomial replication checkpoint has been removed to avoid duplicating the Quant Trading options curriculum; the revised audit checks strict positivity, conditional pricing, completeness and the continuous-time theorem scope.
- The continuous-time FTAP is stated with its semimartingale, admissibility, sigma-martingale and local-boundedness distinctions; its full proof remains outside this solution audit.
- Local-martingale versus true-martingale pricing requirements are kept separate.
- No external text, exercises, solutions, code or figures are copied.


## FTAP admissibility-convention source check

The strategy convention is now written as
\[
(H\cdot S)_t>-a\quad\text{for every }t\ge0,
\]
with \(H_0=0\), predictable \(S\)-integrability, and an almost-sure terminal limit. This strict lower-bound convention matches the Delbaen–Schachermayer admissibility formulation reproduced in their later joint paper. Since the admissible class takes the union over all finite \(a\), using \(\ge-a\) instead gives the same union of strategies after increasing the bound (a process bounded below by \(-a\) is strictly above \(-(a+1)\)). The \(L^\infty\)-norm closure convention for NFLVR and the infinite-horizon terminal-gain setup are retained.

The authors' 1998 paper, Main Theorem 1.1, states the general semimartingale result with an equivalent sigma-martingale measure and explicitly says that local boundedness allows the local-martingale formulation. It also gives an example showing why the sigma-martingale distinction is necessary without local boundedness. The 1994 publication record is confirmed as *Mathematische Annalen* 300 (1994), no. 2, pp. 463–520. The original 1994 full text was not directly available in the inspected source set, so no unverified theorem number or page-level pinpoint is asserted here.

## Independent price-interval verification by subhedging and superhedging

The EMM parameterisation above can be checked by a separate finite-state linear-programming argument. Write a terminal portfolio payoff as an affine function of the risky gross return,
\[
\ell(u)=\alpha+\beta u,
\]
where its initial cost is
\[
C(\alpha,\beta)=\frac{\alpha}{R}+\beta,
\qquad R=1.05.
\]
The claim values at \(u=(0.8,1,1.3)\) are \(H=(0,1,4)\).

A subhedge is a portfolio with \(\ell(u_i)\le H_i\) in every state. The line
\[
\ell_-(u)=10u-9
\]
has values \((-1,1,4)\), so it is a valid subhedge. Its initial cost is
\[
C_-=10-\frac9{1.05}=\frac{10}{7}.
\]
A superhedge is a portfolio with \(\ell(u_i)\ge H_i\) in every state. The line
\[
\ell_+(u)=8u-6.4
\]
has values \((0,1.6,4)\), so it is a valid superhedge. Its initial cost is
\[
C_+=8-\frac{6.4}{1.05}=\frac{40}{21}.
\]

For any EMM \(q\), \(E_q[u]=R\). Taking expectations of the statewise subhedge and superhedge inequalities and dividing by \(R\) gives
\[
\frac{10}{7}\le \frac{E_q[H]}R\le\frac{40}{21}.
\]
The two portfolios attain the corresponding limiting bounds. The lower subhedge is tight in states 2 and 3, corresponding to the limiting EMM with \(q_1=0\); the upper superhedge is tight in states 1 and 3, corresponding to the limiting EMM with \(q_2=0\). Those endpoint measures are not equivalent because one state receives zero probability. Therefore the attainable prices under equivalent martingale measures remain exactly the open interval
\[
\left(\frac{10}{7},\frac{40}{21}\right).
\]
This dual portfolio argument independently verifies both endpoints and explains why they are limits rather than admissible EMM prices. It does not replace the earlier direct solution of the EMM constraints.


## Independent verification of Problem 12 by payoff-space duality

Consider a one-period, three-state market with zero-interest cash payoff \(\mathbf 1=(1,1,1)\), initial risky-asset price \(S_0=1\), and terminal risky payoff
\[
u=(1/2,1,3/2).
\]
The attainable terminal-payoff space is
\[
\mathcal A=\operatorname{span}\{\mathbf 1,u\}
=\{(\alpha+\tfrac12\beta,\alpha+\beta,\alpha+\tfrac32\beta):\alpha,\beta\in\mathbb R\},
\]
which has dimension two. If the declared claim space is \(\mathcal C=\mathcal A\), every claim in \(\mathcal C\) is attainable by construction, so the market is complete relative to that restricted claim space.

For the full state-contingent claim space \(\mathbb R^3\), the claim \(H=(0,1,0)\) is not attainable. Indeed, the first and third coordinates of an affine payoff in \(u\) can both be zero only if \(\alpha=\beta=0\), which forces the middle coordinate to be zero as well. Thus the market is incomplete for \(\mathbb R^3\).

The equivalent martingale-measure constraints are
\[
q_1+q_2+q_3=1,\qquad
\tfrac12q_1+q_2+\tfrac32q_3=1,\qquad q_i>0.
\]
Subtracting the first equation from the second gives \(q_1=q_3\). Hence
\[
(q_1,q_2,q_3)=(t,1-2t,t),\qquad 0<t<\tfrac12,
\]
so there are infinitely many equivalent martingale measures. Nevertheless, every attainable claim \(X=\alpha\mathbf1+\beta u\) has the same discounted expectation under all of them:
\[
E_q[X]=\alpha+\beta E_q[u]=\alpha+\beta.
\]
This explicitly verifies that restricted-claim completeness does not imply uniqueness of the EMM.

The dual linear-algebra explanation is that martingale measures are normalized positive linear functionals that annihilate zero-cost attainable gains. They agree on the attainable payoff subspace, while their differences lie in its orthogonal complement. When the attainable span is a proper subspace of \(\mathbb R^n\), that complement can support distinct EMMs even though all claims in a smaller declared claim space are replicable. In the finite-state full-claim model with a strictly positive EMM, completeness is equivalent to the attainable payoff matrix having full row rank, which is equivalent to uniqueness of the EMM. The example checks both directions of the lesson's claim-space qualification without treating a restricted claim space as the full state space.
