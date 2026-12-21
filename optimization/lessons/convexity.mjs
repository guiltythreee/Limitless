/** Optimisation lesson 3: convex sets and convex functions. */
const r = String.raw;
export default {
html: r`
<h3>1. Convex sets</h3>
<p>A set \(C\) is <b>convex</b> if the straight segment between any two of its points stays inside it: \(x,y\in C\) and \(0\le t\le1\) imply \((1-t)x+ty\in C\). A disc is convex; a ring (annulus) is not, because a segment across the hole leaves the set. Basic convex sets: a <b>hyperplane</b> \(\{a^\top x=b\}\), a <b>half-space</b> \(\{a^\top x\le b\}\), a <b>ball</b> \(\{\|x-c\|\le r\}\), and a <b>polyhedron</b> \(\{Ax\le b\}\), which is an intersection of finitely many half-spaces. The <b>intersection of any family of convex sets is convex</b>, so a feasible set defined by several convex constraints is convex. The union is not: two separate discs form a nonconvex set. The set \(\{(x,y):x^2+y^2\ge1\}\) (outside a disc) is also not convex.</p>

<h3>2. Convex functions</h3>
<p>A function \(f\) is <b>convex</b> on a convex set if \(f\big((1-t)x+ty\big)\le(1-t)f(x)+tf(y)\) for all \(x,y\) and \(t\in[0,1]\): the chord lies above the graph. It is <b>strictly convex</b> if the inequality is strict for \(x\neq y\) and \(0<t<1\). Three equivalent tests for a differentiable function:</p>
<p>(i) <b>First-order:</b> \(f(y)\ge f(x)+\nabla f(x)^\top(y-x)\) for all \(x,y\): the function lies above every tangent plane. (ii) <b>Second-order:</b> the Hessian \(\nabla^2f(x)\) is positive semidefinite everywhere. (iii) <b>Along every line:</b> the one-variable function \(\phi(t)=f(x+td)\) has \(\phi''\ge0\). Test (ii) is the one used in practice.</p>
<p><b>Examples.</b> \(x^2\), \(e^{x}\), \(|x|\), \(\max(x,0)\), \(-\ln x\) (on \(x>0\)), \(x\ln x\) (on \(x>0\), since \(f''=\frac1x>0\)) and any norm \(\|x\|\) are convex. \(x^3\) is not convex on \(\mathbb R\) (\(f''=6x<0\) for \(x<0\)), and \(\sin x\) is not. For two variables, test the Hessian eigenvalues: \(f=x^2+xy+y^2\) has Hessian \(\begin{pmatrix}2&1\\1&2\end{pmatrix}\) with eigenvalues 1 and 3: convex (even strictly). \(f=x^2+3xy+y^2\) has \(\begin{pmatrix}2&3\\3&2\end{pmatrix}\), eigenvalues \(-1\) and 5: not convex (saddle shape). \(f=x^2+2xy+... \) any quadratic \(\tfrac12x^\top Qx\) is convex exactly when \(Q\) is positive semidefinite.</p>

<h3>3. Operations that preserve convexity</h3>
<p>A nonnegative multiple or a sum of convex functions is convex. The <b>maximum</b> of convex functions is convex (so \(\max(0,x)\) and \(\max_i(a_i^\top x+b_i)\) are convex). If \(f\) is convex then \(x\mapsto f(Ax+b)\) is convex (composition with an affine map). If \(f\) is convex and nondecreasing and \(g\) is convex, then \(f(g(x))\) is convex: for instance \(e^{g(x)}\) with \(g\) convex. These rules let you certify convexity of a complicated expression by breaking it into pieces, without computing a Hessian.</p>

<h3>4. The big payoff: local minima are global</h3>
<p><b>Theorem.</b> If \(f\) is convex on a convex feasible set, every local minimiser is a global minimiser. <b>Proof.</b> Suppose \(x^*\) is a local minimiser and some feasible \(y\) has \(f(y)<f(x^*)\). For \(t\in(0,1]\), the point \(z_t=(1-t)x^*+ty\) is feasible and, by convexity, \(f(z_t)\le(1-t)f(x^*)+tf(y)<f(x^*)\). As \(t\to0\), \(z_t\) approaches \(x^*\), so there are points arbitrarily close to \(x^*\) with a strictly lower value, contradicting local minimality. \(\square\)</p>
<p>Two more consequences. For a differentiable convex \(f\) with no constraints, \(\nabla f(x^*)=0\) is not only necessary but <b>sufficient</b> for a global minimum (by the first-order test, \(f(y)\ge f(x^*)+0\)). And if \(f\) is strictly convex the minimiser is unique, because two different minimisers would have a midpoint with a strictly lower value. This is why problems are modelled as convex whenever possible: an algorithm that finds any local minimum has solved the problem.</p>

<h3>5. Jensen's inequality</h3>
<p>For convex \(f\) and a random variable \(X\): \(E[f(X)]\ge f(E[X])\). It follows from the first-order test applied at \(x=E[X]\): \(f(X)\ge f(E X)+f'(E X)(X-E X)\); take expectations and the last term vanishes. For concave \(f\) the inequality reverses. For instance, \(E[X^2]\ge(E X)^2\), which is the statement that variance is nonnegative.</p>

<h3>6. Quant connection: convexity in portfolios and options</h3>
<p><b>Portfolio variance is convex.</b> \(\sigma^2(w)=w^\top\Sigma w\) has Hessian \(2\Sigma\), and a covariance matrix is positive semidefinite. So minimising variance subject to linear constraints is a convex problem: its solution can be trusted as the global minimum. <b>Option prices are convex in the underlying.</b> A call payoff \(\max(S-K,0)\) is convex in \(S\); and the Black–Scholes value has gamma \(\Gamma=C''(S)>0\) (for the at-the-money call with \(S=K=100\), \(\sigma=20\%\), one year, \(\Gamma=0.01985\)). By Jensen, \(E[C(S_T)]\ge C(E[S_T])\): uncertainty raises the value of a convex payoff, which is why a long option position benefits from volatility.</p>
<p><b>Risk measures: VaR is not convex, CVaR is.</b> Take two independent bonds, each losing 100 with probability 4% and 0 otherwise. The 95% Value-at-Risk of one bond is 0, since the chance of a loss (4%) is below 5%. A 50/50 portfolio loses 50 if one bond defaults; the chance that at least one defaults is \(1-0.96^2=7.84\%>5\%\), so its 95% VaR is 50, which is greater than the average of the two individual VaRs (0). Diversification appears to <i>increase</i> risk: VaR is not a convex function of the portfolio weights, so optimising it can have many local minima. The Conditional VaR (expected loss beyond the VaR level) is convex in the weights, and it can be minimised as a linear program (Rockafellar–Uryasev); this is a major reason it is preferred for portfolio optimisation.</p>

<h3>Common mistakes</h3>
<p>Calling a function convex because it looks like a bowl in one direction (check all directions through the Hessian). Forgetting that the <i>difference</i> of convex functions need not be convex. Confusing convex functions with convex sets: the epigraph \(\{(x,t):t\ge f(x)\}\) of a convex function is a convex set, and the sublevel set \(\{f\le c\}\) is convex, but a nonconvex function can also have convex sublevel sets. Maximising a convex function (that is a hard problem; the maximum sits on the boundary).</p>

<h3>Habits to build</h3>
<p>Before running any solver, decide whether the problem is convex: objective convex, inequality constraints convex, equality constraints affine. If it is, trust the output. If it is not, use several starting points and report the best local solution.</p>`,
quiz: [
[r`Which function is not convex on \(\mathbb R\)?`, ["\\(e^{x}\\)", "\\(|x|\\)", "\\(x^3\\)", "\\(x^2+1\\)"], 2, r`\(f''(x)=6x\) is negative for \(x<0\), so \(x^3\) is not convex on all of \(\mathbb R\).`],
[r`The quadratic \(x^2+3xy+y^2\) is`, ["convex, since the diagonal entries are positive", "not convex: the Hessian has eigenvalues \\(-1\\) and \\(5\\)", "strictly convex", "concave"], 1, r`The Hessian \(\begin{pmatrix}2&3\\3&2\end{pmatrix}\) has eigenvalues \(-1\) and 5, so it is indefinite: a saddle.`],
[r`For a convex problem, a local minimiser`, ["may be worse than the global one", "is always a global minimiser", "does not exist", "is always unique"], 1, r`Convexity makes every local minimiser global (but not necessarily unique unless strictly convex).`],
],
practice: [
[r`Is the set \(\{(x,y):x^2+y^2\le4\}\) convex? Is \(\{x^2+y^2\ge4\}\)?`, r`The disc is convex. The outside of the disc is not convex: the segment between \((-3,0)\) and \((3,0)\) passes through the origin, which is not in the set.`],
[r`Is \(f(x)=x\ln x\) convex on \(x>0\)?`, r`\(f'=\ln x+1\), \(f''=\frac1x>0\) on \(x>0\). Yes, strictly convex.`],
[r`Decide whether \(f(x,y)=x^2+4xy+y^2\) is convex.`, r`Hessian \(\begin{pmatrix}2&4\\4&2\end{pmatrix}\), eigenvalues \(-2\) and 6. Not convex.`],
[r`Decide whether \(f(x,y)=3x^2+2xy+3y^2\) is convex.`, r`Hessian \(\begin{pmatrix}6&2\\2&6\end{pmatrix}\), eigenvalues 4 and 8, both positive. Strictly convex.`],
[r`Show \(\max(x,0)\) is convex using the operations that preserve convexity.`, r`It is the maximum of the two convex (affine) functions \(0\) and \(x\), and the maximum of convex functions is convex.`],
[r`Prove that the set \(\{x:Ax\le b\}\) is convex.`, r`It is an intersection of half-spaces \(\{a_i^\top x\le b_i\}\). Each half-space is convex, and an intersection of convex sets is convex. (Directly: if \(Ax\le b\), \(Ay\le b\), then \(A((1-t)x+ty)\le(1-t)b+tb=b\).)`],
[r`Use Jensen's inequality to show \(E[e^X]\ge e^{E[X]}\), and evaluate both sides for \(X\) equal to \(\pm1\) with probability \(\tfrac12\) each.`, r`\(e^x\) is convex. \(E[e^X]=\frac{e+e^{-1}}2=1.543\ge e^0=1\).`],
[r`Why is minimising portfolio variance \(w^\top\Sigma w\) subject to \(\mathbf 1^\top w=1\) a convex problem?`, r`The objective has Hessian \(2\Sigma\), which is positive semidefinite (a covariance matrix); the constraint is linear. Convex objective and affine constraint give a convex problem.`],
[r`Two independent bonds each lose 100 with probability 4%. Compute the 95% VaR of one bond and of a 50/50 portfolio, and explain what it says.`, r`One bond: 0. Portfolio: the probability of a loss of at least 50 is \(1-0.96^2=7.84\%>5\%\), so VaR is 50. VaR of the diversified portfolio exceeds the average of the individual VaRs: VaR is not subadditive or convex.`],
[r`A call has gamma 0.01985 at the money. Using the second-order expansion, estimate the extra value from a random move \(\pm5\) in the underlying with equal probability, ignoring delta.`, r`\(E[\tfrac12\Gamma h^2]=\tfrac12(0.01985)(25)=0.248\). The convexity (gamma) makes the expected value higher than the value at the mean.`],
[r`Prove that a strictly convex function has at most one minimiser.`, r`If \(x\ne y\) were both minimisers with value \(m\), then \(f(\tfrac{x+y}2)<\tfrac12f(x)+\tfrac12f(y)=m\), contradicting minimality.`],
],
};
