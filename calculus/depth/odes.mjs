/** Deep-dive for "Differential equations": solving techniques, numerical methods, mean reversion and half-life. */
const r = String.raw;
export default {
html: r`
<h3>1. What a solution is, and why initial conditions matter</h3>
<p>A differential equation relates a function to its derivatives. A <b>solution</b> is a function that satisfies it identically. The general solution of an \(n\)-th order equation contains \(n\) arbitrary constants; an <b>initial-value problem</b> fixes them with \(n\) conditions at a starting point. The simplest case, \(y'=ky\), says that the rate of growth is proportional to the current size, with solution \(y=y_0e^{kt}\). With \(k=r=7\%\), the doubling time solves \(e^{rt}=2\): \(t=\frac{\ln2}{r}=9.90\) years. For decay (\(k<0\)), the half-life is \(\frac{\ln2}{|k|}\).</p>

<h3>2. First-order equations: separable, linear, exact</h3>
<p><b>Separable:</b> \(y'=g(x)h(y)\) becomes \(\frac{dy}{h(y)}=g(x)\,dx\), then integrate both sides. Newton's law of cooling, \(T'=-k(T-T_{\text{env}})\), separates into \(\frac{dT}{T-T_{\text{env}}}=-k\,dt\) giving \(T=T_{\text{env}}+(T_0-T_{\text{env}})e^{-kt}\). Coffee at 90 °C in a 20 °C room with \(k=0.1\) per minute reaches \(20+70e^{-1}=45.75\) °C after 10 minutes. Logistic growth, \(y'=ry\left(1-\frac yK\right)\), is also separable (partial fractions), and its solution levels off at the carrying capacity \(K\).</p>
<p><b>Linear:</b> \(y'+p(x)y=q(x)\). Multiply by the <b>integrating factor</b> \(\mu=e^{\int p\,dx}\), which makes the left side \((\mu y)'\). Example: \(y'+2y=e^{-t}\), \(y(0)=0\). Here \(\mu=e^{2t}\), \((e^{2t}y)'=e^{t}\), so \(e^{2t}y=e^t+C\). From \(y(0)=0\): \(C=-1\), and \(y=e^{-t}-e^{-2t}\). Check: \(y'=-e^{-t}+2e^{-2t}\), and \(y'+2y=e^{-t}\) ✓.</p>
<p><b>Exact:</b> \(M\,dx+N\,dy=0\) with \(M_y=N_x\) means \(M=F_x\), \(N=F_y\) for some \(F\), and the solutions are the level curves \(F=C\). Example: \((2xy+3)\,dx+(x^2+4y)\,dy=0\): \(M_y=2x=N_x\), \(F=x^2y+3x+2y^2\). This is the conservative-field condition from vector calculus.</p>

<h3>3. Second-order linear equations with constant coefficients</h3>
<p>For \(ay''+by'+cy=0\), try \(y=e^{rt}\): this gives the characteristic equation \(ar^2+br+c=0\). Two distinct real roots \(r_1,r_2\) give \(y=c_1e^{r_1t}+c_2e^{r_2t}\); a repeated root gives \((c_1+c_2t)e^{rt}\); complex roots \(\alpha\pm i\beta\) give \(e^{\alpha t}(c_1\cos\beta t+c_2\sin\beta t)\). Example: \(y''+4y'+5y=0\) has roots \(-2\pm i\), so \(y=e^{-2t}(c_1\cos t+c_2\sin t)\). With \(y(0)=1\), \(y'(0)=0\): \(c_1=1\) and \(-2c_1+c_2=0\), so \(c_2=2\), giving \(y=e^{-2t}(\cos t+2\sin t)\): an oscillation (from the imaginary part) inside a decaying envelope (from the real part). The sign of the real part decides stability: negative means the solution decays to 0.</p>
<p><b>Forced equations.</b> The general solution is the homogeneous solution plus any particular solution \(y_p\). For a forcing term \(\cos\omega t\), try \(A\cos\omega t+B\sin\omega t\). If the forcing frequency matches a natural frequency, this fails and one multiplies by \(t\): for \(y''+4y=\cos2t\), \(y_p=\frac t4\sin2t\), whose amplitude grows without bound. That is <b>resonance</b>. Check: \(y_p''=\cos2t-t\sin2t\) and \(y_p''+4y_p=\cos2t\) ✓.</p>

<h3>4. Numerical solution: Euler's method</h3>
<p>When no formula exists, step forward using the slope: \(y_{n+1}=y_n+h\,f(t_n,y_n)\). For \(y'=y\), \(y(0)=1\), the exact value at \(t=1\) is \(e=2.71828\). Euler with \(h=0.1\) is \((1.1)^{10}=2.5937\); with \(h=0.01\) it is \((1.01)^{100}=2.7048\). These are the compound-interest approximations from the limits lesson: Euler's method with \(n\) steps is exactly \((1+\frac1n)^n\), and the error shrinks in proportion to \(h\) (first-order accuracy). The improved Euler (midpoint) method uses the slope halfway across the step: for this equation \(y_{n+1}=y_n\left(1+h+\frac{h^2}2\right)\), and with \(h=0.1\) gives \(1.105^{10}=2.7141\), much closer. <b>Stability.</b> For \(y'=-50y\) the true solution decays fast, but Euler with \(h=0.05\) multiplies by \(1-50(0.05)=-1.5\) each step, so the numerical solution blows up. Step size must respect the fastest timescale.</p>

<h3>5. Equilibria and stability without solving</h3>
<p>For an autonomous equation \(y'=f(y)\), the <b>equilibria</b> are the zeros of \(f\). An equilibrium \(y^*\) is stable if \(f'(y^*)<0\) (nearby solutions move back towards it) and unstable if \(f'(y^*)>0\). For the logistic equation with \(r=1\), \(K=1\): \(f(y)=y(1-y)\), \(f'(y)=1-2y\). At \(y=0\), \(f'=1>0\): unstable. At \(y=1\), \(f'=-1<0\): stable. So any positive starting value is carried up to the carrying capacity 1. The mean-reversion equation \(m'=\kappa(\theta-m)\) has the single equilibrium \(m=\theta\) with \(f'=-\kappa<0\), stable exactly when \(\kappa>0\). Reading stability from the sign of \(f'\) is the quickest check on whether a model is sensible.</p>
<h3>6. Quant connection: mean reversion</h3>
<p>Interest rates, volatilities and spreads tend to be pulled back towards a long-run level \(\theta\). The deterministic part of the model is \(\frac{dm}{dt}=\kappa(\theta-m)\), a linear first-order equation with solution \(m(t)=\theta+(m_0-\theta)e^{-\kappa t}\). In the Ornstein–Uhlenbeck and Vasicek models, this is the formula for the <i>expected</i> value. With \(\theta=3\%\), \(r_0=5\%\), \(\kappa=0.5\) per year, the expected rate in two years is \(0.03+0.02e^{-1}=3.736\%\). The <b>half-life</b> of a deviation is \(\frac{\ln2}{\kappa}\): for \(\kappa=5\) per year it is 0.139 years, about 35 trading days. A pairs trader estimates \(\kappa\) from the spread and uses the half-life to decide holding periods: too long a half-life means capital is tied up and the signal is weak. The stochastic version adds a noise term, \(dX=\kappa(\theta-X)dt+\sigma\,dW\), whose mean obeys exactly the equation above.</p>

<h3>Common mistakes</h3>
<p>Dividing by a function that may be zero (losing constant solutions, such as \(y=0\) for \(y'=y^2\)). Forgetting the integrating factor on the right-hand side. Using the wrong form of \(y_p\) when the forcing already solves the homogeneous equation. Applying the initial condition before adding the particular solution. Quoting an Euler result without checking that halving \(h\) changes it by about half the error.</p>

<h3>Habits to build</h3>
<p>Classify the equation first (separable, linear, exact, constant-coefficient). Substitute the final answer back into the equation. Use initial conditions only after the general solution is complete. For numerical methods, halve the step and see how the answer changes.</p>`,
practice: [
[r`A quantity grows at rate 7% per year, continuously. Find its doubling time.`, r`\(y=y_0e^{0.07t}\); \(e^{0.07t}=2\) gives \(t=\frac{\ln2}{0.07}=9.90\) years.`],
[r`Solve \(y'=ky\) with \(y(0)=5\), and find \(k\) if \(y(2)=10\).`, r`\(y=5e^{kt}\). \(e^{2k}=2\), so \(k=\frac{\ln2}{2}=0.3466\).`],
[r`Coffee at 90 °C is placed in a 20 °C room, \(k=0.1\) per minute. Find the temperature after 10 minutes.`, r`\(T=20+70e^{-0.1t}\); at \(t=10\): \(20+70e^{-1}=45.75\) °C.`],
[r`Solve \(y'+2y=e^{-t}\), \(y(0)=0\).`, r`\(\mu=e^{2t}\), \((e^{2t}y)'=e^t\), \(y=e^{-t}+Ce^{-2t}\); \(C=-1\). So \(y=e^{-t}-e^{-2t}\).`],
[r`Solve the separable equation \(y'=xy\) with \(y(0)=2\).`, r`\(\frac{dy}{y}=x\,dx\), so \(\ln y=\frac{x^2}2+C\); \(y=2e^{x^2/2}\).`],
[r`Show that \((2xy+3)\,dx+(x^2+4y)\,dy=0\) is exact and find its solution.`, r`\(M_y=2x=N_x\). \(F=x^2y+3x+2y^2\), so \(x^2y+3x+2y^2=C\).`],
[r`Solve \(y''+4y'+5y=0\), \(y(0)=1\), \(y'(0)=0\).`, r`Roots \(-2\pm i\). \(y=e^{-2t}(\cos t+2\sin t)\).`],
[r`Solve \(y''-3y'+2y=0\).`, r`Roots 1 and 2: \(y=c_1e^t+c_2e^{2t}\).`],
[r`Why does \(y''+4y=\cos2t\) show resonance? State \(y_p\).`, r`The forcing frequency 2 equals the natural frequency of \(y''+4y=0\) (roots \(\pm2i\)). The particular solution is \(\frac t4\sin2t\), with amplitude growing like \(t\).`],
[r`Apply Euler's method to \(y'=y\), \(y(0)=1\) with \(h=0.5\) up to \(t=1\) and compare with \(e\).`, r`\(y_1=1.5\), \(y_2=2.25\). The exact value is 2.718, so the error is 0.47; with \(h=0.1\) it is 0.125.`],
[r`Euler's method on \(y'=-50y\) with \(h=0.05\): what factor multiplies \(y\) each step, and what does it imply?`, r`\(1-50(0.05)=-1.5\). The magnitude exceeds 1, so the numerical solution oscillates and grows although the true solution decays: the step is too large for stability.`],
[r`A spread mean-reverts with \(\kappa=5\) per year. Find its half-life, and the expected deviation after 0.1 years if it starts 2 units above \(\theta\).`, r`Half-life \(\frac{\ln2}{5}=0.139\) years. Deviation \(2e^{-0.5}=1.213\).`],
],
};
