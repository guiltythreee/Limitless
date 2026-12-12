// Worked solutions for the first lab of selected topics. Each script was run and its output recorded here.
// Seeds are fixed, so re-running the code reproduces the output (to the last digit with the same numpy version).
export const QUANT_LAB_SOLUTIONS = {
  "monte-carlo-methods": {
    "language": "Python 3 (numpy, scipy)",
    "code": "import numpy as np\nfrom math import exp, sqrt\nS, K, r, sig, T = 100, 100, 0.05, 0.2, 1.0\nn = 200_000\nrng = np.random.default_rng(1)\nZ = rng.standard_normal(n)\n\ndef payoff(z):\n    ST = S * np.exp((r - sig**2 / 2) * T + sig * sqrt(T) * z)\n    return exp(-r * T) * np.maximum(ST - K, 0), ST\n\nplain, ST = payoff(Z)\nanti = (payoff(Z)[0] + payoff(-Z)[0]) / 2\n# control variate: discounted S_T has known mean S\ncv = exp(-r * T) * ST\nbeta = np.cov(plain, cv)[0, 1] / cv.var(ddof=1)\nctrl = plain - beta * (cv - S)\n\nfor name, x in [(\"plain\", plain), (\"antithetic\", anti), (\"control variate\", ctrl)]:\n    print(f\"{name:16s} mean {x.mean():.4f}  se {x.std(ddof=1)/sqrt(n):.4f}\")\nprint(\"exact Black-Scholes call 10.4506\")",
    "output": "plain            mean 10.3993  se 0.0328\nantithetic       mean 10.4306  se 0.0165\ncontrol variate  mean 10.4361  se 0.0126\nexact Black-Scholes call 10.4506",
    "notice": "Plain Monte Carlo sits about 1.5 standard errors below the exact price, which is normal. Antithetic variates halve the standard error and the control variate cuts it further, because discounted S_T is strongly correlated with the payoff."
  },
  "options-derivatives": {
    "language": "Python 3 (numpy, scipy)",
    "code": "from math import log, sqrt, exp\nfrom scipy.stats import norm\nfrom scipy.optimize import brentq\n\ndef bs(S, K, r, sig, T):\n    d1 = (log(S / K) + (r + sig**2 / 2) * T) / (sig * sqrt(T))\n    d2 = d1 - sig * sqrt(T)\n    call = S * norm.cdf(d1) - K * exp(-r * T) * norm.cdf(d2)\n    put = K * exp(-r * T) * norm.cdf(-d2) - S * norm.cdf(-d1)\n    return call, put, norm.cdf(d1)\n\nS, K, r, sig, T = 100, 100, 0.05, 0.2, 1.0\ncall, put, delta = bs(S, K, r, sig, T)\nprint(f\"call {call:.4f} put {put:.4f} delta {delta:.4f}\")\nprint(f\"C - P = {call - put:.4f}   S - K e^(-rT) = {S - K * exp(-r * T):.4f}\")\niv = brentq(lambda s: bs(S, K, r, s, T)[0] - call, 0.01, 2.0)\nprint(f\"implied vol recovered: {iv:.4f}\")",
    "output": "call 10.4506 put 5.5735 delta 0.6368\nC - P = 4.8771   S - K e^(-rT) = 4.8771\nimplied vol recovered: 0.2000",
    "notice": "Parity holds to four decimals because it is an identity, not an approximation; the implied-volatility solver is just a root finder on the pricing function."
  },
  "position-sizing-kelly": {
    "language": "Python 3 (numpy, scipy)",
    "code": "from math import log\nimport numpy as np\np, b = 0.6, 1.0\nq = 1 - p\nfstar = (b * p - q) / b\ng = lambda f: p * log(1 + f) + q * log(1 - f)\nprint(f\"Kelly f* = {fstar:.2f}\")\nfor label, f in [(\"f*\", fstar), (\"f*/2\", fstar / 2), (\"2f*\", 2 * fstar)]:\n    print(f\"growth at {label:5s} (f={f:.2f}): {g(f):+.5f}\")\n\nrng = np.random.default_rng(0)\nfor f in (0.1, 0.2, 0.3, 0.4):\n    wins = rng.random((1000, 500)) < p\n    wealth = np.cumprod(np.where(wins, 1 + f, 1 - f), axis=1)\n    peak = np.maximum.accumulate(wealth, axis=1)\n    mdd = (1 - wealth / peak).max(axis=1)\n    print(f\"f={f:.1f}: median final wealth {np.median(wealth[:, -1]):10.2f}, median worst drawdown {np.median(mdd):.2f}\")\nprint(\"vol-target leverage:\", 0.10 / 0.20)\nSR, yrs = 1.0, 3\nse = ((1 + SR**2 / 2) / yrs) ** 0.5\nprint(f\"Sharpe SE {se:.2f}, 95% interval {SR - 1.96*se:.1f} to {SR + 1.96*se:.1f}\")",
    "output": "Kelly f* = 0.20\ngrowth at f*    (f=0.20): +0.02014\ngrowth at f*/2  (f=0.10): +0.01504\ngrowth at 2f*   (f=0.40): -0.00245\nf=0.1: median final wealth    1846.32, median worst drawdown 0.67\nf=0.2: median final wealth   23570.63, median worst drawdown 0.93\nf=0.3: median final wealth    1594.46, median worst drawdown 1.00\nf=0.4: median final wealth       0.29, median worst drawdown 1.00\nvol-target leverage: 0.5\nSharpe SE 0.71, 95% interval -0.4 to 2.4",
    "notice": "Full Kelly (f = 0.2) maximises growth but the median worst drawdown is about 93%; at f = 0.3 the median final wealth is already far lower than at 0.2, and at f = 0.4 growth is negative. This is why practitioners bet a fraction of Kelly."
  },
  "fixed-income": {
    "language": "Python 3 (numpy, scipy)",
    "code": "cfs = [6, 6, 6, 6, 106]\ndef price(y): return sum(c / (1 + y) ** (i + 1) for i, c in enumerate(cfs))\ny = 0.05\npv = [c / (1 + y) ** (i + 1) for i, c in enumerate(cfs)]\nP = sum(pv)\nmac = sum((i + 1) * x for i, x in enumerate(pv)) / P\nmod = mac / (1 + y)\nconv = sum((i + 1) * (i + 2) * x for i, x in enumerate(pv)) / P / (1 + y) ** 2\nprint(f\"price {P:.4f}  Macaulay {mac:.4f}  modified {mod:.4f}  convexity {conv:.2f}\")\ndy = 0.01\napprox = P * (1 - mod * dy + 0.5 * conv * dy**2)\nprint(f\"at 6%: exact {price(0.06):.4f}, duration+convexity estimate {approx:.4f}\")\n\n# bootstrap from par yields: 1y 4.0%, 2y 4.5% (annual coupons)\ndf1 = 1 / 1.04\ndf2 = (1 - 0.045 * df1) / 1.045\nz2 = (1 / df2) ** 0.5 - 1\nfwd = df1 / df2 - 1\nprint(f\"DF1 {df1:.5f}  DF2 {df2:.5f}  2y zero {z2:.4%}  1y1y forward {fwd:.4%}\")",
    "output": "price 104.3295  Macaulay 4.4778  modified 4.2645  convexity 23.44\nat 6%: exact 100.0000, duration+convexity estimate 100.0026\nDF1 0.96154  DF2 0.91553  2y zero 4.5113%  1y1y forward 5.0251%",
    "notice": "Duration alone would give 99.88 at a 6% yield; adding convexity brings the estimate to 100.003 against the exact 100. The 1y1y forward rate (5.025%) is higher than the 2-year zero rate because the curve slopes upward."
  },
  "stochastic-processes": {
    "language": "Python 3 (numpy, scipy)",
    "code": "import numpy as np\nrng = np.random.default_rng(0)\na, b, N = 3, 7, 20000\nhits, times = 0, []\nfor _ in range(N):\n    x = t = 0\n    while -a < x < b:\n        x += 1 if rng.random() < 0.5 else -1\n        t += 1\n    hits += (x == b)\n    times.append(t)\nprint(f\"P(hit +b): simulated {hits/N:.3f}, theory {a/(a+b):.3f}\")\nprint(f\"E[T]: simulated {np.mean(times):.1f}, theory {a*b}\")",
    "output": "P(hit +b): simulated 0.303, theory 0.300\nE[T]: simulated 21.1, theory 21",
    "notice": "The simulation matches optional stopping: P(hit +7) = 3/10 and E[T] = 3 × 7 = 21, using only the two martingales S_n and S_n² − n."
  },
  "risk-management": {
    "language": "Python 3 (numpy, scipy)",
    "code": "from scipy.stats import norm, t\nimport math\nsig = 0.02\nz = norm.ppf(0.99)\nvar = z * sig\nes = sig * norm.pdf(z) / 0.01\nprint(f\"normal  99% VaR {var:.4f}  ES {es:.4f}\")\nnu = 4\nscale = sig / math.sqrt(nu / (nu - 2))        # same volatility\ntvar = t.ppf(0.99, nu) * scale\nprint(f\"t(4)    99% VaR {tvar:.4f}  (same 2% volatility)\")",
    "output": "normal  99% VaR 0.0465  ES 0.0533\nt(4)    99% VaR 0.0530  (same 2% volatility)",
    "notice": "Matching the 2% volatility, the fat-tailed t distribution has a larger 99% VaR (5.30% against 4.65%), which is the point of testing the normal assumption."
  }
};
