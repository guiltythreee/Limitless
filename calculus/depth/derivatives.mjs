/** Deep-dive for "Derivatives": first-principles derivations, rules with proofs, linearisation, option delta/gamma, numerical differentiation. */
const r = String.raw;
export default {
html: r`
<h3>1. The derivative from first principles</h3>
<p>The derivative of \(f\) at \(a\) is \(f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}\), the limit of slopes of secant lines. If the limit exists, \(f\) is <b>differentiable</b> at \(a\). Three derivations to do by hand at least once:</p>
<p><b>Powers.</b> For a positive integer \(n\), the binomial theorem gives \((x+h)^n=x^n+nx^{n-1}h+\binom n2x^{n-2}h^2+\cdots\). Subtract \(x^n\), divide by \(h\), let \(h\to0\): every term except the first vanishes, so \((x^n)'=nx^{n-1}\).</p>
<p><b>Sine.</b> \(\frac{\sin(x+h)-\sin x}{h}=\sin x\cdot\frac{\cos h-1}{h}+\cos x\cdot\frac{\sin h}{h}\). From the limits lesson, \(\frac{\cos h-1}{h}\to0\) and \(\frac{\sin h}h\to1\), so \((\sin x)'=\cos x\).</p>
<p><b>Exponential.</b> \(\frac{e^{x+h}-e^x}{h}=e^x\cdot\frac{e^h-1}{h}\). The number \(e\) is exactly the base for which \(\frac{e^h-1}{h}\to1\), so \((e^x)'=e^x\). The function equals its own rate of change, which is why it models continuous growth.</p>
<p><b>Differentiable implies continuous, not the converse.</b> If \(\frac{f(a+h)-f(a)}h\) has a limit, then \(f(a+h)-f(a)=h\cdot\frac{f(a+h)-f(a)}h\to0\cdot f'(a)=0\). The function \(|x|\) is continuous at 0 but has slope \(-1\) from the left and \(+1\) from the right, so no derivative there. Price paths from Brownian motion are continuous but nowhere differentiable, which is why calculus has to be modified for stochastic processes.</p>

<h3>2. The rules, with the reasons</h3>
<p><b>Product rule.</b> \(\frac{f(x+h)g(x+h)-f(x)g(x)}{h}\): add and subtract \(f(x+h)g(x)\) to get \(f(x+h)\frac{g(x+h)-g(x)}h+g(x)\frac{f(x+h)-f(x)}h\). As \(h\to0\), continuity of \(f\) gives \(f(x+h)\to f(x)\), so \((fg)'=fg'+f'g\).</p>
<p><b>Chain rule.</b> If \(y=f(u)\) and \(u=g(x)\), then a small change \(\Delta x\) changes \(u\) by about \(g'(x)\Delta x\), which changes \(y\) by about \(f'(u)\cdot g'(x)\Delta x\). Rates multiply: \(\frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}\). Example: \(\frac d{dx}\sin(x^2)=2x\cos(x^2)\).</p>
<p><b>Quotient rule</b> follows from the product and chain rules applied to \(f\cdot g^{-1}\): \(\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}\).</p>
<p><b>Inverse functions.</b> If \(y=f^{-1}(x)\), then \(f(y)=x\). At points where \(f\) is differentiable and \(f'(y)\ne0\), differentiating gives \(f'(y)\,y'=1\), so \(y'=\frac1{f'(y)}\). For the principal inverse sine, \((\arcsin x)'=\frac1{\sqrt{1-x^2}}\) for \(-1<x<1\); the derivative is not finite at the endpoints. For the inverse tangent, \((\arctan x)'=\frac1{1+x^2}\) for every real \(x\). For the natural logarithm, \((\ln x)'=\frac1x\) for \(x>0\). These are instances of the inverse-function rule, with the relevant domains stated explicitly.</p>
<p><b>Logarithmic differentiation.</b> For real-valued \(y=x^x\), work on the domain \(x>0\), so that \(\ln x\) is defined. Take logs: \(\ln y=x\ln x\). Differentiate: \(\frac{y'}y=\ln x+1\), so \(y'=x^x(\ln x+1)\). At \(x=2\) this is \(4(\ln2+1)=6.7726\). The method works whenever the variable appears in both base and exponent, or in a long product.</p>

<h3>3. Linear approximation and error</h3>
<p>Near \(a\), \(f(a+h)\approx f(a)+f'(a)h\): the tangent line is the best straight-line fit. Example: \(\sqrt{4.1}\), with \(f=\sqrt x\), \(f'(4)=\frac14\): \(\sqrt{4.1}\approx2+\frac{0.1}{4}=2.025\). The true value is 2.02485, an error of about 0.00015, which is proportional to \(h^2\). The error is controlled by the second derivative: for the curve bending away from the tangent, \(f(a+h)-[f(a)+f'(a)h]\approx\frac12f''(a)h^2\). Here \(f''(4)=-\frac1{32}\), and \(\frac12\cdot(-\frac1{32})\cdot0.01=-0.000156\), which matches (the tangent overestimates a concave function).</p>

<h3>4. Quant connection: delta, gamma and hedging</h3>
<p>Let \(C(S)\) be the price of an option as a function of the stock price \(S\). Its first derivative is the <b>delta</b>, \(\Delta=C'(S)\): the number of shares that offsets a small move. Its second derivative is the <b>gamma</b>, \(\Gamma=C''(S)\), which measures how fast delta itself changes. The two-term expansion is exactly what the previous section predicts: \(C(S+h)\approx C(S)+\Delta h+\tfrac12\Gamma h^2\).</p>
<p>Take a one-year at-the-money call, spot 100, strike 100, zero rate, volatility 20%. Black–Scholes gives price 7.9656, \(\Delta=0.5398\), \(\Gamma=0.01985\). If spot jumps to 102 (\(h=2\)), the true new price is 9.0845. The delta-only estimate is \(7.9656+2(0.5398)=9.0452\), an error of 0.039. Adding gamma gives \(9.0452+\tfrac12(0.01985)(4)=9.0849\), an error of 0.0004. A trader who hedges only delta is exposed to the \(\tfrac12\Gamma h^2\) term: it is positive for a long option whichever way the stock moves. That is what “long gamma” means.</p>

<h3>5. Numerical differentiation</h3>
<p>When a formula for \(f'\) is unavailable, estimate it from function values. The forward difference \(\frac{f(a+h)-f(a)}h\) has error of order \(h\). The central difference \(\frac{f(a+h)-f(a-h)}{2h}\) has error of order \(h^2\), because the \(h^2\) terms from the two sides cancel. For \(f=e^x\) at \(a=1\) (true value 2.718282): with \(h=0.1\) the forward error is 0.1406, the central error 0.00453. With \(h=0.01\): 0.01364 and \(4.53\times10^{-5}\). With \(h=0.001\): 0.001360 and \(4.53\times10^{-7}\). Shrinking \(h\) by 10 divides the forward error by 10 and the central error by 100. In floating-point arithmetic \(h\) cannot be taken too small: subtracting nearly equal numbers loses digits, so \(h\) around \(10^{-5}\) is typical for the central formula.</p>

<h3>6. Tangent lines and related rates</h3>
<p><b>Tangent line.</b> At the point \((a,f(a))\) the tangent is \(y=f(a)+f'(a)(x-a)\). For \(f(x)=x^3-2x\) at \(a=2\): \(f(2)=4\), \(f'(x)=3x^2-2\), \(f'(2)=10\), so the tangent is \(y=4+10(x-2)=10x-16\). The normal line is perpendicular, with slope \(-\frac1{10}\).</p>
<p><b>Related rates.</b> When two quantities are tied by an equation, their rates are tied by the derivative of it with respect to time. A 5 m ladder leans on a wall: with foot at distance \(x\) from the wall and top at height \(y\), \(x^2+y^2=25\). Differentiate in \(t\): \(2x\,x'+2y\,y'=0\). If the foot slides out at \(x'=0.6\) m/s at the moment \(x=3\) (so \(y=4\)), then \(y'=-\frac{x}{y}x'=-\frac34(0.6)=-0.45\) m/s: the top slips down at 0.45 m/s. The procedure is always the same: write the relation, differentiate with respect to time, substitute the instant's values <i>after</i> differentiating.</p>
<h3>7. Higher derivatives</h3>
<p>The second derivative is the rate of change of the slope. For position \(s(t)\), \(s'\) is velocity and \(s''\) is acceleration. For graphs, \(f''>0\) means the curve bends upward (convex), \(f''<0\) means it bends downward (concave). The same sign pattern will decide whether a critical point is a maximum or minimum in the next lesson.</p>

<h3>Habits to build</h3>
<p>When you meet a rule, know where it comes from. Identify the outermost operation before differentiating (it tells you which rule to use first). When a result is only needed approximately, use the tangent line and track the \(h^2\) error. Check any derivative by plugging in a number with a central difference.</p>`,
practice: [
[r`Differentiate from the definition: \(f(x)=x^2+3x\).`, r`\(\frac{(x+h)^2+3(x+h)-x^2-3x}{h}=2x+h+3\to2x+3\).`],
[r`Differentiate \(f(x)=x^2e^{3x}\).`, r`Product and chain rules: \(2xe^{3x}+3x^2e^{3x}=xe^{3x}(2+3x)\).`],
[r`Differentiate \(f(x)=\frac{\sin x}{1+x^2}\).`, r`Quotient rule: \(\frac{\cos x(1+x^2)-2x\sin x}{(1+x^2)^2}\).`],
[r`Differentiate \(y=x^x\) and evaluate at \(x=2\).`, r`\(y'=x^x(\ln x+1)\). At 2: \(4(\ln2+1)\approx6.7726\).`],
[r`Use implicit differentiation to find \(y'\) on \(x^2+y^2=25\), and the tangent slope at \((3,4)\). State where the formula applies.`, r`\(2x+2yy'=0\Rightarrow y'=-x/y\), valid where \(y\ne0\). At \((3,4)\): \(-\frac34\). At \((\pm5,0)\), the tangent is vertical, so \(dy/dx\) is not finite.`],
[r`Use a linear approximation to estimate \(\sqrt{99}\) and compare with the true value.`, r`Take \(a=100\), \(h=-1\), \(f'(100)=\frac1{20}\): \(10-0.05=9.95\). True: \(9.94987\). The error is about \(1.3\times10^{-4}\).`],
[r`Show that \((\ln x)'=1/x\) using the inverse-function rule.`, r`With \(y=\ln x\), \(e^y=x\). Differentiating: \(e^yy'=1\), so \(y'=1/e^y=1/x\).`],
[r`On the circle \(x^2+y^2=25\), why does \(y'=-x/y\) not give a finite slope at \((5,0)\)?`, r`The formula requires \(y\ne0\). At \((5,0)\), the tangent is vertical; the circle is locally better written as \(x=\sqrt{25-y^2}\), not as a differentiable function \(y(x)\) with finite slope.`],
[r`Show that \(f(x)=|x|\) is not differentiable at 0 but is continuous there.`, r`Continuity: \(|x|\to0=f(0)\). The difference quotient \(\frac{|h|}h\) is \(+1\) for \(h>0\) and \(-1\) for \(h<0\), so no limit exists.`],
[r`A call has price 7.9656, delta 0.5398, gamma 0.01985. Estimate its price if spot moves down by 3, using delta and gamma.`, r`\(7.9656+(-3)(0.5398)+\tfrac12(0.01985)(9)=7.9656-1.6194+0.0893=6.4355\). (The exact Black–Scholes value is 6.4366.)`],
[r`For \(f(x)=e^x\) at \(x=0\), the central difference with \(h=0.1\) gives what, and why is it so accurate?`, r`\(\frac{e^{0.1}-e^{-0.1}}{0.2}=\frac{2\sinh0.1}{0.2}=1.001668\). The error is only about \(1.7\times10^{-3}\) because the first error terms cancel, leaving an \(h^2\) term (\(h^2/6=0.00167\)).`],
],
};
