// Original Limitless curriculum modules. A module is a full course for one topic: outcomes, lessons that teach from the
// ground up with worked examples and graded exercises (answers included), a project and a closing checkpoint.
// Every number below was checked by computation before it was written here.
export const QUANT_CURRICULUM = {
  calculus: {
    title: "Single-variable Calculus: a complete course",
    level: "Starts from school algebra and functions",
    hours: "About 45 hours over 5 weeks (7 lessons, a project and a checkpoint)",
    intro: "Calculus is the mathematics of change and accumulation. In quant work it shows up everywhere: a position's sensitivity is a derivative, the best bet size is a maximum, an expected value is an integral and a bond's price is a series. This course builds each idea from the one before it, so work the lessons in order and do the exercises before you open the answers.",
    outcomes: [
      "Evaluate limits and explain continuity, including the standard limits behind compounding.",
      "Differentiate any elementary function and read a derivative as a sensitivity.",
      "Find maxima and minima, linearise a function and apply Newton's method.",
      "Write Taylor series and use them to approximate and to compare simple and log returns.",
      "Integrate by substitution and by parts, and turn densities into probabilities and expectations.",
      "Handle improper integrals and the Gaussian integral, and derive E[e^(σZ)] = e^(σ²/2).",
      "Decide whether a series converges and sum geometric, telescoping and perpetuity series."
    ],
    lessons: [
      {
        title: "Lesson 1. Functions, limits and continuity",
        time: "5 hours",
        teach: [
          "A function is a rule that turns each input into exactly one output. We write f(x) for the output. Calculus asks what happens to f(x) as x gets close to some value a, without necessarily reaching it. That question is a limit, written lim f(x) as x → a.",
          "The informal meaning is: f(x) is as close as you like to L once x is close enough to a (and x ≠ a). The precise version says: for every tolerance ε > 0 there is a distance δ > 0 such that 0 < |x − a| < δ forces |f(x) − L| < ε. You do not need to prove things with ε and δ yet. You do need to know that a limit describes the approach, not the value at the point. For f(x) = (x² − 4)/(x − 2), f(2) does not exist, yet the limit as x → 2 does: factor x² − 4 = (x − 2)(x + 2), cancel, and the function is x + 2 near 2, so the limit is 4.",
          "Limits obey simple laws. The limit of a sum, a product or a quotient (when the bottom limit is not zero) is the sum, product or quotient of the limits. When direct substitution gives 0/0, the expression is an indeterminate form: it can be anything, so rewrite it by factoring, cancelling or using a standard limit. At infinity, divide top and bottom by the highest power of x.",
          "Three standard limits do most of the work. First, sin x / x → 1 as x → 0 (x in radians). Second, (e^x − 1)/x → 1 as x → 0. Third, (1 + r/n)^n → e^r as n → ∞. The third is compounding: investing 1 at rate r compounded n times a year grows to (1 + r/n)^n, and as the compounding becomes continuous this tends to e^r.",
          "A function is continuous at a if lim f(x) = f(a): no jump, no hole. Polynomials, exponentials, sines and cosines are continuous everywhere. The intermediate value theorem says that a continuous function that takes the values f(a) < 0 and f(b) > 0 must cross zero somewhere between a and b. It is the reason bisection and every root-finding method can work."
        ],
        worked: [
          { q: "Find the limit as x → 2 of (x² − 4)/(x − 2).", a: "Direct substitution gives 0/0. Factor: (x − 2)(x + 2)/(x − 2) = x + 2 for x ≠ 2. The limit is 2 + 2 = 4." },
          { q: "Find the limit as x → 0 of sin(3x)/x.", a: "Write sin(3x)/x = 3 · sin(3x)/(3x). As x → 0, 3x → 0, so sin(3x)/(3x) → 1. The limit is 3." },
          { q: "An account pays 5% a year. What does 1 grow to after one year as the compounding becomes continuous?", a: "(1 + 0.05/n)^n → e^0.05 = 1.0512711. Compounding once a year gives 1.05; continuous compounding gives 1.05127." }
        ],
        exercises: [
          { q: "Find the limit as x → 3 of (x² − 9)/(x − 3).", a: "Factor: (x − 3)(x + 3)/(x − 3) = x + 3, so the limit is 6." },
          { q: "Find the limit as x → 0 of (1 − cos x)/x².", a: "Multiply top and bottom by (1 + cos x): (1 − cos²x)/(x²(1 + cos x)) = (sin x/x)² · 1/(1 + cos x) → 1 · 1/2 = 1/2." },
          { q: "Find the limit as x → ∞ of (3x² + 2x)/(5x² − 1).", a: "Divide top and bottom by x²: (3 + 2/x)/(5 − 1/x²) → 3/5." },
          { q: "Find the limit as x → 0 of sin(5x)/sin(2x).", a: "Write it as (sin 5x/5x) · (2x/sin 2x) · (5x/2x) → 1 · 1 · 5/2 = 5/2." },
          { q: "Show that x³ + x − 1 = 0 has a root between 0 and 1, and bisect twice to narrow it.", a: "f(0) = −1 and f(1) = 1 and f is continuous, so by the intermediate value theorem there is a root in (0, 1). f(0.5) = −0.375 < 0, so the root is in (0.5, 1). f(0.75) = 0.1719 > 0, so it is in (0.5, 0.75). The root is 0.6823." },
          { q: "Find the limit as n → ∞ of (1 + 0.08/n)^n.", a: "e^0.08 = 1.0832871, so 8% a year compounded continuously gives about 8.33% over a year." }
        ]
      },
      {
        title: "Lesson 2. The derivative: definition and rules",
        time: "6 hours",
        teach: [
          "Take a function f and two points x and x + h. The secant line through them has slope (f(x + h) − f(x))/h, the average rate of change over that step. Shrink h towards zero and the secant turns into the tangent line. The derivative is the limit of the secant slope: f'(x) = lim (f(x + h) − f(x))/h as h → 0. It is the instantaneous rate of change: if f is a position's value and x is the price of the underlying, f'(x) is how much the value moves per unit move in price, which traders call delta.",
          "Derive the power rule once from the definition so that it stops being magic. For f(x) = x², (x + h)² − x² = 2xh + h², so the secant slope is 2x + h, and as h → 0 it becomes 2x. In general d/dx x^n = n x^(n−1). Derivatives of the basic functions you should know cold: e^x → e^x, ln x → 1/x, sin x → cos x, cos x → −sin x.",
          "Rules let you differentiate anything built from those pieces. The sum rule: (f + g)' = f' + g'. The product rule: (fg)' = f'g + fg'. The quotient rule: (f/g)' = (f'g − fg')/g². The chain rule handles a function inside a function: d/dx f(g(x)) = f'(g(x)) · g'(x). Think of it as differentiating the outside while leaving the inside alone, then multiplying by the derivative of the inside.",
          "Logarithmic differentiation handles awkward powers such as x^x: take ln of both sides, differentiate (using the chain rule on the left), then multiply back. A differentiable function is always continuous, but not the reverse: |x| is continuous at 0 and has a corner there, so no derivative exists at that point."
        ],
        worked: [
          { q: "Differentiate x² from the definition.", a: "(x + h)² − x² = 2xh + h². Divide by h: 2x + h. Let h → 0: f'(x) = 2x." },
          { q: "Differentiate e^(−x²/2).", a: "Outside function e^u with u = −x²/2. By the chain rule the derivative is e^u · u' = e^(−x²/2) · (−x) = −x e^(−x²/2)." },
          { q: "Differentiate x ln x.", a: "Product rule: (1)(ln x) + x(1/x) = ln x + 1." }
        ],
        exercises: [
          { q: "Differentiate x³ e^(2x).", a: "Product rule: 3x² e^(2x) + x³ · 2e^(2x) = e^(2x)(3x² + 2x³) = x² (2x + 3) e^(2x)." },
          { q: "Differentiate ln(1 + x²).", a: "Chain rule: (1/(1 + x²)) · 2x = 2x/(1 + x²)." },
          { q: "Differentiate (x² + 1)/(x − 1).", a: "Quotient rule: (2x(x − 1) − (x² + 1))/(x − 1)² = (x² − 2x − 1)/(x − 1)²." },
          { q: "Differentiate √(1 + e^x).", a: "Chain rule: (1/(2√(1 + e^x))) · e^x = e^x/(2√(1 + e^x))." },
          { q: "Differentiate x^x for x > 0.", a: "Let y = x^x, so ln y = x ln x. Differentiate: y'/y = ln x + 1. So y' = x^x (ln x + 1)." },
          { q: "The standard normal density is φ(x) = e^(−x²/2)/√(2π). Show that φ'(x) = −x φ(x).", a: "The constant 1/√(2π) stays. The chain rule on e^(−x²/2) gives e^(−x²/2) · (−x). So φ'(x) = −x · e^(−x²/2)/√(2π) = −x φ(x). This identity is used in many probability derivations." }
        ]
      },
      {
        title: "Lesson 3. Using derivatives: optimisation, linearisation and convexity",
        time: "6 hours",
        teach: [
          "At a smooth maximum or minimum the tangent line is flat, so f'(x) = 0. Such a point is a critical point. To tell what kind it is, look at the second derivative: f'' < 0 means the graph bends downward (concave), so the critical point is a maximum; f'' > 0 means it bends upward (convex), a minimum. To optimise on an interval, compare the critical points with the end points.",
          "Near a point a, the tangent line is a good copy of the function: f(a + h) ≈ f(a) + f'(a) h. This is linearisation. Keep the next term and you get f(a + h) ≈ f(a) + f'(a) h + ½ f''(a) h². In finance this is how a bond's price change is estimated from its duration (the first derivative) and convexity (the second), and how an option's value change is estimated from delta and gamma.",
          "Convexity has a powerful consequence called Jensen's inequality. For a concave function such as ln, the average of the function is at most the function of the average: E[ln X] ≤ ln E[X]. Applied to returns it says that the growth you actually compound is below what the average return suggests, and the gap grows with volatility. This 'volatility drag' is the reason betting too much destroys growth, which is the heart of the Kelly criterion.",
          "Newton's method solves f(x) = 0 by repeating the linearisation trick: from a guess xₙ, take the tangent line, and let its root be the next guess, xₙ₊₁ = xₙ − f(xₙ)/f'(xₙ). Near a simple root it roughly doubles the number of correct digits each step."
        ],
        worked: [
          { q: "A repeated even-money bet wins with probability p = 0.6 and loses with probability 0.4. Betting a fraction f of capital each time, the expected log growth is g(f) = 0.6 ln(1 + f) + 0.4 ln(1 − f). Find the best f.", a: "g'(f) = 0.6/(1 + f) − 0.4/(1 − f). Set to zero: 0.6(1 − f) = 0.4(1 + f), so 0.6 − 0.6f = 0.4 + 0.4f, so f = 0.2. g'' is negative (both terms are concave), so it is a maximum. In general f = p − q." },
          { q: "Use Newton's method to estimate √2, starting at 1.", a: "Solve x² − 2 = 0, so xₙ₊₁ = xₙ − (xₙ² − 2)/(2xₙ). x₁ = 1.5, x₂ = 1.41667, x₃ = 1.414216, and the true value is 1.414214." }
        ],
        exercises: [
          { q: "Find the maximum of f(x) = x e^(−x) for x ≥ 0.", a: "f'(x) = e^(−x)(1 − x) = 0 at x = 1. f'' is negative there, so it is a maximum, f(1) = 1/e = 0.3679." },
          { q: "Linearise √(1 + x) near x = 0 and use it to estimate √1.04.", a: "f(0) = 1, f'(x) = 1/(2√(1 + x)), f'(0) = 1/2, so √(1 + x) ≈ 1 + x/2. With x = 0.04: 1.02. The exact value is 1.0198039." },
          { q: "Minimise A/x + Bx for x > 0. Then evaluate it for A = 100, B = 0.04.", a: "Derivative: −A/x² + B = 0, so x = √(A/B), and the minimum value is 2√(AB). With A = 100, B = 0.04: x = 50 and the minimum is 4. (This is the shape of the cost trade-off in trade execution: a cost that falls with x plus one that rises with x.)" },
          { q: "A fund's return is +50% or −50% with equal probability each period. What is the average return, and what is the typical compounded growth per period?", a: "The average return is 0. The expected log growth is ½ ln(1.5) + ½ ln(0.5) = ½ ln(0.75) = −0.1438, so the typical growth factor is e^(−0.1438) = √0.75 = 0.866, a loss of 13.4% per period. This is Jensen's inequality at work: E[ln X] = −0.1438 < ln E[X] = 0." },
          { q: "Use Newton's method on f(x) = x² − 5, starting at x₀ = 2, for three steps.", a: "xₙ₊₁ = xₙ − (xₙ² − 5)/(2xₙ). x₁ = 2.25, x₂ = 2.236111, x₃ = 2.236068, which is √5 to six decimals." },
          { q: "Show that ln x is concave and explain in one sentence what that says about E[ln X] and ln E[X].", a: "(ln x)'' = −1/x² < 0, so ln is concave. A concave function lies above its chords, so the average of the function values is below the function of the average: E[ln X] ≤ ln E[X]." }
        ]
      },
      {
        title: "Lesson 4. Taylor series and approximation",
        time: "5 hours",
        teach: [
          "Linearisation copies a function's value and slope at a point. Taylor's idea is to copy more: the value, the slope, the curvature and so on. The Taylor series of f about 0 is f(0) + f'(0)x + f''(0)x²/2! + f'''(0)x³/3! + ... The partial sum up to degree n is a polynomial that agrees with f to n derivatives, so near 0 it is a very good copy.",
          "Learn these five by heart. e^x = 1 + x + x²/2! + x³/3! + ... for all x. sin x = x − x³/3! + x⁵/5! − ... for all x. cos x = 1 − x²/2! + x⁴/4! − ... for all x. ln(1 + x) = x − x²/2 + x³/3 − ... for −1 < x ≤ 1. And 1/(1 − x) = 1 + x + x² + ... for |x| < 1. The last one is the geometric series, and the binomial series (1 + x)^a = 1 + ax + a(a − 1)x²/2! + ... generalises it.",
          "Series turn hard limits into easy ones. To find lim (e^x − 1 − x)/x² as x → 0, replace e^x by its series: (x²/2 + x³/6 + ...)/x² → 1/2. They also let you size an error: if you keep terms up to xⁿ, the first term you dropped tells you the size of what you are neglecting.",
          "A finance use you will meet constantly: a simple return r and the matching log return ln(1 + r) differ slightly. ln(1 + r) = r − r²/2 + r³/3 − ..., so for a small return the log return is smaller than the simple return by about r²/2. For a 10% return, ln 1.1 = 0.0953, which is 0.0047 below 0.10."
        ],
        worked: [
          { q: "Estimate ln(1.05) with the first three terms of the series.", a: "ln(1 + x) ≈ x − x²/2 + x³/3 with x = 0.05: 0.05 − 0.00125 + 0.0000417 = 0.0487917. The exact value is 0.0487902." },
          { q: "Find lim (e^x − 1 − x)/x² as x → 0.", a: "e^x − 1 − x = x²/2 + x³/6 + ..., so dividing by x² gives 1/2 + x/6 + ... → 1/2." }
        ],
        exercises: [
          { q: "Write the Taylor polynomial of cos x up to degree 4.", a: "1 − x²/2 + x⁴/24." },
          { q: "Use the first four terms of the series for e^x to estimate e^0.1.", a: "1 + 0.1 + 0.005 + 0.0001667 = 1.1051667. The exact value is 1.1051709, so the error is 0.000004." },
          { q: "A 10% simple return corresponds to what log return? How far is the quick estimate r − r²/2 from it?", a: "ln 1.1 = 0.09531. The estimate 0.10 − 0.005 = 0.095, so the estimate is within 0.0003." },
          { q: "Use 1/(1 − x) = 1 + x + x² + ... to sum 1 + 0.9 + 0.9² + ...", a: "With x = 0.9: 1/(1 − 0.9) = 10." },
          { q: "Use the binomial series (1 + x)^(1/2) = 1 + x/2 − x²/8 + ... to estimate √1.1.", a: "With x = 0.1: 1 + 0.05 − 0.00125 = 1.04875. The exact value is 1.0488088." },
          { q: "Explain why e^x ≥ 1 + x for all x, using the series for x ≥ 0 and the idea of convexity for x < 0.", a: "For x ≥ 0 every term of the series is non-negative, so e^x ≥ 1 + x. For any x, e^x is convex and 1 + x is its tangent line at 0, and a convex function lies above its tangent lines, so the inequality holds for negative x too." }
        ]
      },
      {
        title: "Lesson 5. Integration: accumulation and the fundamental theorem",
        time: "6 hours",
        teach: [
          "The derivative breaks a quantity into rates. The integral puts rates back together. The definite integral of f from a to b is the signed area under the graph. Cut [a, b] into thin strips, add width times height for each, and take the limit as the strips get thinner: that is a Riemann sum, and its limit is ∫ₐᵇ f(x) dx.",
          "The fundamental theorem of calculus links the two halves. Part one: if F(x) = ∫ₐˣ f(t) dt, then F'(x) = f(x): differentiating an accumulated area gives back the height. Part two: if G' = f, then ∫ₐᵇ f(x) dx = G(b) − G(a). That is why we hunt for antiderivatives, and why a derivative table read backwards is an integral table: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C for n ≠ −1, ∫ 1/x dx = ln|x| + C, ∫ eˣ dx = eˣ + C, ∫ sin x dx = −cos x + C.",
          "Two techniques cover most of what you will meet. Substitution undoes the chain rule: if the integrand contains g(x) and its derivative g'(x), set u = g(x), so du = g'(x) dx. Integration by parts undoes the product rule: ∫ u dv = uv − ∫ v du. Choose u to be the factor that gets simpler when differentiated (a power of x or a logarithm) and dv the part you can integrate.",
          "Integrals are how probability works. A density f(x) with f ≥ 0 and total area 1 gives probabilities as areas: P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx. The mean is E[X] = ∫ x f(x) dx and the variance is E[X²] − (E[X])². The cumulative distribution F(x) = ∫ f is the integral and the density is its derivative, which is the fundamental theorem again."
        ],
        worked: [
          { q: "Compute ∫ from 0 to 1 of x² dx.", a: "An antiderivative is x³/3, so the integral is 1/3 − 0 = 1/3." },
          { q: "Compute ∫ 2x e^(x²) dx.", a: "Let u = x², du = 2x dx. The integral becomes ∫ eᵘ du = eᵘ + C = e^(x²) + C." },
          { q: "Compute ∫ x eˣ dx.", a: "Take u = x, dv = eˣ dx, so du = dx and v = eˣ. Then ∫ x eˣ dx = x eˣ − ∫ eˣ dx = (x − 1)eˣ + C." }
        ],
        exercises: [
          { q: "Compute ∫ from 0 to π of sin x dx.", a: "[−cos x] from 0 to π = −(−1) − (−1) = 2." },
          { q: "Compute ∫ x ln x dx.", a: "Take u = ln x, dv = x dx, so du = dx/x and v = x²/2. Then ∫ x ln x dx = (x²/2) ln x − ∫ x/2 dx = (x²/2) ln x − x²/4 + C." },
          { q: "An exponential random variable has density λe^(−λx) for x ≥ 0. Check that it integrates to 1 and find its mean.", a: "∫ from 0 to ∞ of λe^(−λx) dx = [−e^(−λx)] = 1. The mean is ∫ x λ e^(−λx) dx; by parts with u = x, dv = λe^(−λx) dx this is [−x e^(−λx)] + ∫ e^(−λx) dx = 0 + 1/λ. So the mean is 1/λ." },
          { q: "Compute ∫ from 0 to 1 of 1/(1 + x²) dx.", a: "An antiderivative is arctan x, so the integral is arctan 1 − arctan 0 = π/4." },
          { q: "Find d/dx of ∫ from 0 to x² of e^(−t²) dt.", a: "By the fundamental theorem and the chain rule: e^(−(x²)²) · 2x = 2x e^(−x⁴)." },
          { q: "Let X be uniform on [0, 1] (density 1). Find E[X] and Var(X).", a: "E[X] = ∫ x dx = 1/2. E[X²] = ∫ x² dx = 1/3. Var(X) = 1/3 − 1/4 = 1/12." }
        ]
      },
      {
        title: "Lesson 6. Improper integrals and the Gaussian integral",
        time: "6 hours",
        teach: [
          "An improper integral has an infinite range or an integrand that blows up. We define it as a limit: ∫₁^∞ f = lim ∫₁ᵇ f as b → ∞. The test case is ∫₁^∞ x^(−p) dx, which equals 1/(p − 1) when p > 1 and diverges for p ≤ 1. Near zero the story reverses: ∫₀¹ x^(−p) dx converges for p < 1 and diverges for p ≥ 1. The borderline p = 1 diverges both ways because ∫ 1/x dx = ln x.",
          "The gamma function generalises the factorial: Γ(s) = ∫₀^∞ x^(s−1) e^(−x) dx, and integration by parts gives Γ(s + 1) = s Γ(s), so Γ(n + 1) = n! for whole n. It appears in the moments of exponential and gamma distributions.",
          "The most important improper integral in quantitative finance is the Gaussian integral: ∫ from −∞ to ∞ of e^(−x²/2) dx = √(2π). No elementary antiderivative exists, yet the value is exact. The standard proof squares the integral and switches to polar coordinates in two dimensions; you will meet that in multivariable calculus. For now, accept the value: it is why the standard normal density is e^(−x²/2)/√(2π), so that it integrates to 1.",
          "Completing the square lets you compute expectations of exponentials of a normal variable. For Z ~ N(0, 1), E[e^(σZ)] = ∫ e^(σz) e^(−z²/2)/√(2π) dz. Combine the exponents: σz − z²/2 = −(z − σ)²/2 + σ²/2. So the integral is e^(σ²/2) times the integral of a normal density centred at σ, which is 1. Hence E[e^(σZ)] = e^(σ²/2). This single result underlies lognormal prices and the Black–Scholes formula."
        ],
        worked: [
          { q: "Evaluate ∫ from 1 to ∞ of x^(−2) dx, and ∫ from 0 to 1 of x^(−1/2) dx. Does ∫ from 1 to ∞ of 1/x dx converge?", a: "First: [−1/x] from 1 to ∞ = 0 − (−1) = 1. Second: [2√x] from 0 to 1 = 2. Third: [ln x] from 1 to b is ln b → ∞, so it diverges." },
          { q: "Show E[e^(σZ)] = e^(σ²/2) for Z ~ N(0, 1).", a: "E[e^(σZ)] = ∫ e^(σz − z²/2)/√(2π) dz. Since σz − z²/2 = −(z − σ)²/2 + σ²/2, this is e^(σ²/2) ∫ e^(−(z − σ)²/2)/√(2π) dz = e^(σ²/2) · 1." }
        ],
        exercises: [
          { q: "For which p does ∫ from 1 to ∞ of x^(−p) dx converge, and what is the value?", a: "It converges exactly when p > 1, and equals 1/(p − 1)." },
          { q: "Compute ∫ from 0 to ∞ of x² e^(−x) dx.", a: "This is Γ(3) = 2! = 2. (By parts twice: 2 ∫ x e^(−x) dx = 2 · 1.)" },
          { q: "Given ∫ from −∞ to ∞ of e^(−x²/2) dx = √(2π), find ∫ from −∞ to ∞ of e^(−x²) dx.", a: "Substitute x = y/√2, dx = dy/√2: the integral becomes (1/√2) ∫ e^(−y²/2) dy = √(2π)/√2 = √π." },
          { q: "For Z ~ N(0, 1), show E[Z²] = 1 using integration by parts.", a: "E[Z²] = ∫ z · zφ(z) dz. Since φ'(z) = −zφ(z), take u = z, dv = zφ dz so v = −φ. Then E[Z²] = [−zφ(z)] + ∫ φ(z) dz = 0 + 1 = 1." },
          { q: "A stock's log return over a year is N(−σ²/2, σ²) with σ = 0.2. Find the expected gross return E[e^(log return)].", a: "Write the log return as −σ²/2 + σZ. Then E[e^(−σ²/2 + σZ)] = e^(−σ²/2) e^(σ²/2) = 1. So the expected gross return is exactly 1 (a 0% expected rate); the −σ²/2 drift is the correction that makes the lognormal mean equal 1. The same calculation with E[e^(0.2Z)] gives e^0.02 = 1.0202." },
          { q: "Compute ∫ from 0 to ∞ of e^(−x²/2) dx.", a: "By symmetry it is half of √(2π), so √(π/2) = 1.2533." }
        ]
      },
      {
        title: "Lesson 7. Sequences, series and convergence",
        time: "6 hours",
        teach: [
          "A sequence is a list a₁, a₂, a₃, ... and it converges if the terms settle on one number. A series is the sum of a sequence's terms, Σ aₖ, and it converges if the running totals (the partial sums) settle. A series can only converge if its terms go to zero, but that is not enough: the harmonic series 1 + 1/2 + 1/3 + ... has terms going to zero and still grows without bound.",
          "Three families are enough to start. The geometric series Σ rᵏ (k from 0) equals 1/(1 − r) when |r| < 1 and diverges otherwise. The p-series Σ 1/kᵖ converges exactly when p > 1 (the integral test links it to ∫ x^(−p)). A telescoping series cancels in the middle: Σ 1/(k(k + 1)) = Σ (1/k − 1/(k + 1)), so the partial sum up to N is 1 − 1/(N + 1) → 1.",
          "The ratio test compares neighbouring terms: if |aₖ₊₁/aₖ| tends to L < 1, the series converges; if L > 1, it diverges; if L = 1, the test says nothing. It also gives the radius of convergence of a power series Σ cₖ xᵏ, the range of x for which the series works. Differentiating the geometric series term by term gives Σ k xᵏ⁻¹ = 1/(1 − x)², a useful trick for sums with a factor k.",
          "Finance is full of series. A perpetuity paying C each year, discounted at rate r, is worth Σ C/(1 + r)ᵏ = C/r. A perpetuity whose payment grows at rate g is worth C/(r − g) when r > g, where C is the first payment. A bond is a finite geometric series plus the redemption value. The expected number of tosses of a fair coin until the first head is Σ k (1/2)ᵏ = 2, a classic interview result."
        ],
        worked: [
          { q: "Sum Σ from k = 1 to ∞ of 1/(k(k + 1)).", a: "Write 1/(k(k + 1)) = 1/k − 1/(k + 1). The partial sum to N is 1 − 1/(N + 1), which tends to 1." },
          { q: "What is a perpetuity paying 5 a year worth when the discount rate is 8%?", a: "C/r = 5/0.08 = 62.5." }
        ],
        exercises: [
          { q: "Sum Σ from k = 0 to ∞ of (2/3)ᵏ.", a: "1/(1 − 2/3) = 3." },
          { q: "Does Σ 1/√k converge?", a: "It is a p-series with p = 1/2 ≤ 1, so it diverges." },
          { q: "Find the radius of convergence of Σ k xᵏ using the ratio test, and the sum at x = 0.5.", a: "|aₖ₊₁/aₖ| = (k + 1)|x|/k → |x|, so it converges for |x| < 1: radius 1. Differentiating 1/(1 − x) gives Σ k xᵏ⁻¹ = 1/(1 − x)², so Σ k xᵏ = x/(1 − x)². At x = 0.5 this is 0.5/0.25 = 2." },
          { q: "A growing perpetuity pays 10 next year and grows 4% a year. At a 9% discount rate, what is it worth?", a: "C/(r − g) = 10/(0.09 − 0.04) = 200." },
          { q: "Find Σ from k = 1 to ∞ of k/2ᵏ.", a: "This is Σ k (1/2)ᵏ = x/(1 − x)² at x = 1/2, which equals 2." },
          { q: "A fair coin is tossed until the first head. What is the expected number of tosses?", a: "The number of tosses is k with probability (1/2)ᵏ, so the mean is Σ k (1/2)ᵏ = 2." }
        ]
      }
    ],
    project: {
      title: "Project: a numerical calculus toolkit in Python",
      time: "5 hours",
      goal: "Rebuild the main ideas of the course as code and check each against the exact answer you derived by hand.",
      tasks: [
        "Write central_diff(f, x, h) = (f(x + h) − f(x − h))/(2h). For f = sin at x = 1, compare its error with the one-sided formula (f(x + h) − f(x))/h for h = 1e-1, 1e-3, 1e-5, 1e-7, 1e-9. Explain why the error first falls and then rises.",
        "Write newton(f, df, x0) and use it to compute √2, √5 and the root of x³ + x − 1 = 0. Count the iterations to reach 1e-12.",
        "Write trapezoid(f, a, b, n) and simpson(f, a, b, n). Integrate sin from 0 to π with n = 4, 8, 16, 32 and print the errors. Which method improves faster when n doubles?",
        "Approximate ∫ from −8 to 8 of e^(−x²/2) dx numerically and compare it with √(2π).",
        "Estimate E[e^(σZ)] for σ = 0.2 by averaging e^(0.2Z) over 1,000,000 normal samples and compare it with e^0.02.",
        "Plot (or tabulate) the partial sums of Σ 1/k and Σ 1/k² for k up to 10,000 and say which converges and to what."
      ],
      check: "For sin at x = 1, the central-difference error is about 1e-11 at h = 1e-5 and the one-sided error about 4e-6; at h = 1e-9 rounding makes both worse (about 3e-9 and 5e-8). Newton gives 1.4142135624, 2.2360679775 and 0.6823278038 in 5, 4 and 5 steps from starting guesses 1, 2 and 1 (stopping when |f| < 1e-12). Simpson's error shrinks about 16 times per doubling of n (4.6e-3 at n = 4 to 1.0e-6 at n = 32) and the trapezoid error about 4 times (0.104 to 0.0016). The Gaussian integral comes to 2.5066 and the Monte Carlo average is about 1.020, close to e^0.02 = 1.0202 but not exact because it is a random estimate. The harmonic sum to 10,000 is about 9.79 and still growing, while Σ 1/k² is about 1.6448, approaching π²/6 = 1.6449."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "Find the limit as x → 0 of (e^(3x) − 1)/x.", a: "3, using (eᵘ − 1)/u → 1 with u = 3x." },
        { q: "Differentiate f(x) = ln(x² + 1) e^(−x).", a: "f'(x) = e^(−x)(2x/(x² + 1) − ln(x² + 1))." },
        { q: "Find the maximum of g(f) = 0.55 ln(1 + f) + 0.45 ln(1 − f) and its value.", a: "f = p − q = 0.1. The value is 0.55 ln 1.1 + 0.45 ln 0.9 = 0.05242 − 0.04741 = 0.00501." },
        { q: "Use a two-term Taylor estimate to approximate ln(0.96).", a: "ln(1 + x) ≈ x − x²/2 with x = −0.04: −0.04 − 0.0008 = −0.0408. The exact value is −0.040822." },
        { q: "Compute ∫ from 0 to 1 of x e^(x²) dx.", a: "Let u = x², du = 2x dx: ½ ∫ eᵘ du from 0 to 1 = ½(e − 1) = 0.8591." },
        { q: "Compute ∫ from 1 to ∞ of 1/x³ dx.", a: "[−1/(2x²)] from 1 to ∞ = 1/2." },
        { q: "If Z ~ N(0, 1), find E[e^(0.5Z)] to four decimals.", a: "e^(0.125) = 1.1331." },
        { q: "Does Σ from k = 1 to ∞ of k/(k² + 1) converge? Give the reason.", a: "No. The terms behave like 1/k, so by comparison with the harmonic series it diverges." },
        { q: "A perpetuity pays 3 next year and grows at 2% a year. The discount rate is 7%. What is it worth?", a: "3/(0.07 − 0.02) = 60." },
        { q: "Apply Newton's method to f(x) = x² − 3 from x₀ = 2 for two steps.", a: "x₁ = 2 − 1/4 = 1.75, x₂ = 1.75 − (3.0625 − 3)/3.5 = 1.732143, compared with √3 = 1.732051." }
      ]
    }
  },
  "linear-algebra": {
    title: "Linear Algebra: a complete course",
    level: "Starts from school algebra; Calculus Lesson 2 helps but is not required",
    hours: "About 55 hours over 6 weeks (8 lessons, a project and a checkpoint)",
    intro: "Linear algebra is the language of data and portfolios. A portfolio is a vector of weights, a covariance matrix describes how assets move together, regression is a projection, and principal components are eigenvectors. This course starts with vectors as arrows and ends with the singular value decomposition that sits behind PCA, so each lesson gives you a tool the next one uses.",
    outcomes: [
      "Compute with vectors: dot products, norms, angles and projections, and read correlation as a cosine.",
      "Multiply matrices and see a matrix as a linear map, including why AB and BA differ.",
      "Solve linear systems by elimination and decide when a matrix is invertible, singular or ill-conditioned.",
      "Work with independence, basis, rank and null space, and state the rank–nullity theorem.",
      "Derive least squares as a projection and carry out Gram–Schmidt and the normal equations.",
      "Find eigenvalues and eigenvectors, diagonalise a matrix and take its powers.",
      "Recognise symmetric and positive definite matrices and compute portfolio variance with a covariance matrix.",
      "Explain the singular value decomposition and use it for principal component analysis."
    ],
    lessons: [
      {
        title: "Lesson 1. Vectors, dot products and geometry",
        time: "5 hours",
        teach: [
          "A vector is an ordered list of numbers, such as (3, 4) or the weights (0.6, 0.4) of a two-asset portfolio. Geometrically a vector in the plane is an arrow from the origin; in higher dimensions you lose the picture but keep the rules. You add vectors entry by entry and multiply by a number (a scalar) entry by entry. Everything in this course is built from those two operations, which is why it is called linear algebra.",
          "The length (norm) of a vector is the square root of the sum of its squared entries: |(3, 4)| = 5, from the Pythagorean theorem. The dot product of u and v is u · v = u₁v₁ + u₂v₂ + ... + uₙvₙ. Its geometric meaning is u · v = |u| |v| cos θ, where θ is the angle between the arrows. So the cosine of the angle is cos θ = u · v / (|u| |v|). Perpendicular (orthogonal) vectors have dot product zero.",
          "Because a cosine is never above 1 in size, |u · v| ≤ |u| |v|. This is the Cauchy–Schwarz inequality, and it is one of the most used facts in mathematics and in finance (it is why a correlation lies between −1 and 1).",
          "The projection of u onto the direction of v is the shadow of u on the line through v: proj = (u · v / v · v) v. It is the closest point to u on that line, and the leftover u − proj is perpendicular to v. This one picture is least squares in disguise.",
          "Two financial readings to carry forward. First, a portfolio's return is a dot product: weights · returns. Second, if you subtract each series' average, the cosine of the angle between two data vectors is exactly their correlation coefficient."
        ],
        worked: [
          { q: "Find the angle between (1, 2) and (2, 1).", a: "Dot product 1·2 + 2·1 = 4. Each has length √5, so cos θ = 4/5 = 0.8 and θ = 36.87°." },
          { q: "A portfolio holds 60% in an asset returning 10% and 40% in one returning 5%. What is the portfolio return?", a: "The dot product (0.6, 0.4) · (0.10, 0.05) = 0.06 + 0.02 = 0.08, or 8%." }
        ],
        exercises: [
          { q: "Find the length of (3, 4, 12).", a: "√(9 + 16 + 144) = √169 = 13." },
          { q: "Find the angle between (1, 1, 0) and (0, 1, 1).", a: "The dot product is 1; each has length √2, so cos θ = 1/2 and θ = 60°." },
          { q: "Project (2, 3) onto (1, 1).", a: "(2·1 + 3·1)/(1·1 + 1·1) = 5/2, so the projection is 2.5 · (1, 1) = (2.5, 2.5). The leftover (−0.5, 0.5) is perpendicular to (1, 1)." },
          { q: "For u = (1, 2, 3) and v = (4, −5, 6), compute u · v and check Cauchy–Schwarz.", a: "u · v = 4 − 10 + 18 = 12. |u| = √14 = 3.742 and |v| = √77 = 8.775, whose product is 32.83 ≥ 12, as it must be." },
          { q: "Show that x = (1, 2, 3) and y = (2, 4, 7) have correlation 0.9934 by centring and taking a cosine.", a: "Centre: x − 2 = (−1, 0, 1) and y − 13/3 = (−7/3, −1/3, 8/3). The dot product is 7/3 + 8/3 = 5. The lengths are √2 and √(114/9) = 3.559. So the cosine is 5/(1.414 · 3.559) = 0.9934, which equals the correlation coefficient." },
          { q: "Show that (1, 2, −1) and (3, −1, 1) are orthogonal, and find k so that (k, 1, 2) is orthogonal to (1, 2, −1).", a: "3 − 2 − 1 = 0, so the first pair is orthogonal. For the second, k + 2 − 2 = 0 gives k = 0." }
        ]
      },
      {
        title: "Lesson 2. Matrices and linear maps",
        time: "5 hours",
        teach: [
          "A matrix is a rectangular table of numbers. An m × n matrix has m rows and n columns. Its main job is to act on vectors: the product Ax takes a vector x with n entries and returns a vector with m entries, each one the dot product of a row of A with x. We say A is a linear map because A(x + y) = Ax + Ay and A(cx) = c(Ax).",
          "Think in columns. If x = (x₁, x₂), then Ax = x₁ (column 1 of A) + x₂ (column 2 of A). So a matrix tells you where the basic arrows land, and everything else follows by combining them. A rotation by 90° sends (1, 0) to (0, 1) and (0, 1) to (−1, 0), so its matrix has those two columns: [[0, −1], [1, 0]].",
          "Matrix multiplication AB means 'do B first, then A'. The entry in row i, column j of AB is row i of A dotted with column j of B. It is associative, A(BC) = (AB)C, but it is not commutative: AB and BA are usually different. The transpose flips rows and columns, and (AB)ᵀ = BᵀAᵀ with the order reversed. The identity matrix I leaves every vector unchanged.",
          "Matrices describe systems that evolve in steps. If a market is in state 1 (calm) or state 2 (volatile), a transition matrix P records the chance of moving from each state to each other. If today's distribution is a row vector p, tomorrow's is pP, and the day after is pP². Repeated multiplication is why powers of matrices, covered in Lesson 6, matter."
        ],
        worked: [
          { q: "Let A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]]. Compute AB and BA.", a: "AB = [[2, 1], [4, 3]]: B swaps the columns of A. BA = [[3, 4], [1, 2]]: B swaps the rows of A. They differ, so matrix multiplication is not commutative." },
          { q: "A market is calm with probability 1 today. A calm day is followed by a calm day with probability 0.9, and a volatile day by a calm day with probability 0.5. Find the distribution after one and two days.", a: "P = [[0.9, 0.1], [0.5, 0.5]] and today's row vector is (1, 0). After one day, (1, 0)P = (0.9, 0.1). After two days, (0.9, 0.1)P = (0.86, 0.14)." }
        ],
        exercises: [
          { q: "With A = [[1, 2], [3, 4]], compute A(1, 1) and A².", a: "A(1, 1) = (1 + 2, 3 + 4) = (3, 7). A² = [[1·1 + 2·3, 1·2 + 2·4], [3·1 + 4·3, 3·2 + 4·4]] = [[7, 10], [15, 22]]." },
          { q: "Write the matrix of the reflection across the line y = x, and apply it to (2, 5).", a: "It swaps the coordinates, so it is [[0, 1], [1, 0]], and (2, 5) goes to (5, 2)." },
          { q: "Let R be the 90° rotation [[0, −1], [1, 0]]. Compute R².", a: "R² = [[−1, 0], [0, −1]] = −I: rotating by 90° twice turns every vector around by 180°." },
          { q: "What is the trace of A = [[1, 2], [3, 4]]?", a: "The trace is the sum of the diagonal entries: 1 + 4 = 5." },
          { q: "Show that (AB)ᵀ = BᵀAᵀ for A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]].", a: "AB = [[2, 1], [4, 3]], so (AB)ᵀ = [[2, 4], [1, 3]]. Also Bᵀ = B and Aᵀ = [[1, 3], [2, 4]], and BᵀAᵀ = [[2, 4], [1, 3]]. They match." },
          { q: "Using the transition matrix above, what is the chance that a market that starts volatile is calm two days later?", a: "The row vector (0, 1) times P is (0.5, 0.5). Times P again: (0.5·0.9 + 0.5·0.5, 0.5·0.1 + 0.5·0.5) = (0.70, 0.30). So the chance of calm is 0.70." }
        ]
      },
      {
        title: "Lesson 3. Linear systems, elimination, determinants and inverses",
        time: "6 hours",
        teach: [
          "A linear system such as 2x + y = 5, x − y = 1 is one matrix equation Ax = b. Gaussian elimination solves it: use row operations (add a multiple of one row to another, swap rows, scale a row) to reach an upper-triangular form, then solve from the bottom up by back-substitution. The row operations do not change the solution, which is why the method works.",
          "A system can have one solution, no solution or infinitely many. If the rows of A are independent there is exactly one solution for every b, and A is invertible: there is a matrix A⁻¹ with A⁻¹A = AA⁻¹ = I, so x = A⁻¹b. If the rows are dependent (one row is a combination of the others), A is singular and has no inverse.",
          "The determinant packs this test into one number. For a 2 × 2 matrix [[a, b], [c, d]] it is ad − bc, and the inverse is (1/det) [[d, −b], [−c, a]]. A matrix is invertible exactly when det ≠ 0. The size of the determinant is the factor by which the map scales area (volume in 3-D), and a negative sign means the map flips orientation. Also det(AB) = det(A) det(B).",
          "Numerically, a matrix can be invertible and still be dangerous. The condition number measures how much small changes in b can change the solution. A huge condition number means the matrix is nearly singular: tiny input noise is magnified into large errors. This matters whenever you invert a covariance matrix built from noisy, highly correlated assets."
        ],
        worked: [
          { q: "Solve 2x + y = 5 and x − y = 1.", a: "Add the equations: 3x = 6, so x = 2. Then y = x − 1 = 1. In matrix form A = [[2, 1], [1, −1]] has determinant −2 − 1 = −3 ≠ 0, so the solution is unique." },
          { q: "Find the inverse of A = [[1, 2], [3, 4]].", a: "det = 1·4 − 2·3 = −2. The inverse is (1/−2) [[4, −2], [−3, 1]] = [[−2, 1], [1.5, −0.5]]." }
        ],
        exercises: [
          { q: "Solve x + y + z = 6, 2y + 5z = −4, 2x + 5y − z = 27 by elimination.", a: "Eliminate x from the third equation: (eq3 − 2·eq1) gives 3y − 3z = 15, so y − z = 5. From eq2, 2y + 5z = −4. Substitute y = z + 5: 2z + 10 + 5z = −4, so z = −2, y = 3, and x = 6 − 3 + 2 = 5. The solution is (5, 3, −2). The determinant of the coefficient matrix is −21, so it is unique." },
          { q: "Find the rank of [[1, 2, 3], [2, 4, 6], [1, 0, 1]].", a: "Row 2 is twice row 1, so the rows are dependent. Rows 1 and 3 are independent. The rank is 2, and since a 3 × 3 matrix needs rank 3 to be invertible, this one is singular." },
          { q: "Compute the determinant of [[1, 2, 3], [0, 1, 4], [5, 6, 0]] and state whether it is invertible.", a: "Expanding along the first row: 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1. The determinant is 1, so it is invertible (and, remarkably, its inverse also has whole-number entries: [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]])." },
          { q: "Why does [[1, 2], [2, 4]] have no inverse?", a: "Its determinant is 1·4 − 2·2 = 0. The second row is twice the first, so the map squashes the plane onto a line and cannot be undone." },
          { q: "Solve [[1, 1], [1, 1.0001]] x = (2, 2), then change the right-hand side to (2, 2.0001) and solve again. What do you notice?", a: "The first system gives x = (2, 0). The second gives x = (1, 1). A change of 0.0001 in one input moved the answer by 1 in each entry. The condition number is about 40,000, which is what such a swing looks like." },
          { q: "If det A = 3 and det B = −2, find det(AB) and det(A⁻¹).", a: "det(AB) = 3 · (−2) = −6. det(A⁻¹) = 1/det A = 1/3." }
        ]
      },
      {
        title: "Lesson 4. Vector spaces: independence, basis, rank and null space",
        time: "6 hours",
        teach: [
          "Vectors v₁, ..., vₖ are linearly independent if the only way to combine them to get the zero vector is with all coefficients zero. If one can be built from the others, they are dependent and one of them is redundant. The span of a set of vectors is everything you can build from them by combining. A basis is an independent set that spans a space, and every basis of a space has the same number of vectors, called its dimension.",
          "Two spaces belong to every matrix A. The column space is the span of its columns, the set of all outputs Ax. The null space is the set of all x with Ax = 0, the inputs that get crushed to nothing. The rank of A is the dimension of the column space, which equals the number of independent rows, which equals the number of pivots found by elimination.",
          "The rank–nullity theorem ties them together: for an m × n matrix, rank + dimension of the null space = n. The number of inputs equals the number of independent outputs plus the number of directions that vanish. If a system Ax = b has a solution, the full set of solutions is one particular solution plus anything in the null space.",
          "In data terms, rank deficiency means redundancy. If you hold 50 stocks but the covariance matrix was built from only 30 daily observations, its rank is at most 29, so it is singular and cannot be inverted for portfolio weights. Knowing the rank tells you how much real information a data matrix contains."
        ],
        worked: [
          { q: "Are (1, 2, 3), (2, 4, 6) and (1, 0, 1) independent?", a: "No: the second vector is twice the first, so 2(1, 2, 3) − (2, 4, 6) = 0 is a non-trivial combination giving zero. The set spans only a plane, and its rank is 2." },
          { q: "Find the null space of [[1, 2, 3], [2, 4, 6]].", a: "The second row is twice the first, so the rank is 1 and the only condition is x + 2y + 3z = 0. The free variables are y and z, giving the basis (−2, 1, 0) and (−3, 0, 1). The null space has dimension 2, and rank + nullity = 1 + 2 = 3." }
        ],
        exercises: [
          { q: "Reduce [[1, 2, 3, 4], [2, 4, 6, 9], [1, 2, 4, 5]] to find its rank and a basis for its null space.", a: "Row reduction gives pivots in columns 1, 3 and 4, so the rank is 3. Column 2 is twice column 1, so the null space has dimension 4 − 3 = 1, with basis vector (−2, 1, 0, 0): indeed 1(−2) + 2(1) = 0 in every row." },
          { q: "A 5 × 7 matrix has rank 4. What are the dimensions of its column space and null space?", a: "The column space has dimension 4. By rank–nullity the null space has dimension 7 − 4 = 3." },
          { q: "Can four vectors in the plane (two dimensions) be independent?", a: "No. Any basis of the plane has two vectors, so any set of more than two is dependent." },
          { q: "Show that (1, 0, 1), (0, 1, 1) and (1, 1, 2) are dependent, and find the relation.", a: "(1, 0, 1) + (0, 1, 1) = (1, 1, 2), so v₁ + v₂ − v₃ = 0. The three vectors span only a plane." },
          { q: "You estimate a covariance matrix of 40 assets from 25 daily return vectors. What is the largest rank it can have, and why is that a problem?", a: "At most 24: after subtracting the mean the 25 observation vectors satisfy one relation (they sum to zero), so at most 24 are independent. A 40 × 40 matrix of rank at most 24 is singular, so it cannot be inverted, which is the usual reason to shrink or use fewer assets." },
          { q: "If Ax = b has one solution x₀ and the null space of A contains n₀ ≠ 0, describe all solutions.", a: "They are x₀ plus any vector from the null space: x₀ + n₀ gives the same output because A(x₀ + n₀) = b + 0. There are infinitely many solutions." }
        ]
      },
      {
        title: "Lesson 5. Orthogonality, projection and least squares",
        time: "6 hours",
        teach: [
          "Orthogonal vectors have dot product zero. An orthonormal set is orthogonal and made of unit vectors. Orthonormal bases are the nicest: if the basis vectors are e₁, ..., eₖ, the coordinates of any vector v in the span are just v · eᵢ, with no equations to solve.",
          "Gram–Schmidt builds an orthonormal basis from any independent set. Take v₁ and scale it to unit length to get e₁. For v₂, subtract its projection on e₁ and scale what is left: w = v₂ − (v₂ · e₁) e₁, then e₂ = w/|w|. Repeat for the rest, always subtracting the projections on the earlier e's. Recording the steps gives the QR factorisation A = QR, where Q has orthonormal columns and R is upper triangular.",
          "Now the main application. Regression asks for the best coefficients β so that Xβ is as close as possible to the data y. The closest point to y in the column space of X is its projection, and the error y − Xβ must be perpendicular to every column of X: Xᵀ(y − Xβ) = 0. That rearranges to the normal equations XᵀXβ = Xᵀy, so β = (XᵀX)⁻¹Xᵀy when X has independent columns.",
          "Two facts make this reliable. The residual is orthogonal to the fitted values, which is why the residual sum of squares plus the explained sum of squares is the total (a Pythagorean theorem). And XᵀX can be badly conditioned: forming it squares the condition number, so serious software solves least squares through QR instead of the normal equations."
        ],
        worked: [
          { q: "Orthonormalise v₁ = (1, 1, 0) and v₂ = (1, 0, 1).", a: "|v₁| = √2, so e₁ = (1, 1, 0)/√2 = (0.7071, 0.7071, 0). Then v₂ · e₁ = 1/√2, so w = (1, 0, 1) − (1/2)(1, 1, 0) = (0.5, −0.5, 1), with |w| = √1.5 = 1.2247. So e₂ = (0.4082, −0.4082, 0.8165). Check e₁ · e₂ = 0." },
          { q: "Fit y = a + bx to the points (0, 1), (1, 2), (2, 2), (3, 4) by the normal equations.", a: "X has rows (1, 0), (1, 1), (1, 2), (1, 3) and y = (1, 2, 2, 4). XᵀX = [[4, 6], [6, 14]] and Xᵀy = (9, 18). Solving gives a = 0.9 and b = 0.9. The residuals are (0.1, 0.2, −0.7, 0.4), and Xᵀ(residual) = (0, 0), which confirms the residual is perpendicular to both columns." }
        ],
        exercises: [
          { q: "Project y = (1, 2, 2, 4) onto the vector of ones (1, 1, 1, 1). What does the projection coefficient represent?", a: "(y · 1)/(1 · 1) = 9/4 = 2.25. It is the sample mean of y: regressing on a constant alone gives the average." },
          { q: "For the fitted line above, verify that the residuals sum to zero.", a: "0.1 + 0.2 − 0.7 + 0.4 = 0. Because the constant is a column of X, orthogonality of the residual to that column means the residuals sum to zero." },
          { q: "Show that the residual (0.1, 0.2, −0.7, 0.4) is orthogonal to the fitted values (0.9, 1.8, 2.7, 3.6).", a: "0.09 + 0.36 − 1.89 + 1.44 = 0, so they are orthogonal." },
          { q: "Fit y = bx through the origin to (1, 2), (2, 3), (3, 5).", a: "b = (x · y)/(x · x) = (2 + 6 + 15)/(1 + 4 + 9) = 23/14 = 1.643." },
          { q: "Apply Gram–Schmidt to (3, 4) and (1, 0) in the plane.", a: "e₁ = (3, 4)/5 = (0.6, 0.8). (1, 0) · e₁ = 0.6, so w = (1, 0) − 0.6(0.6, 0.8) = (0.64, −0.48), with length 0.8. So e₂ = (0.8, −0.6)." },
          { q: "Why do numerical libraries prefer QR over the normal equations for least squares?", a: "Forming XᵀX squares the condition number. For two nearly identical columns, a condition number of about 1.8 × 10⁷ for X becomes about 3.4 × 10¹⁴ for XᵀX, leaving almost no accurate digits in double precision. QR avoids forming XᵀX." }
        ]
      },
      {
        title: "Lesson 6. Eigenvalues and eigenvectors",
        time: "7 hours",
        teach: [
          "Most vectors change direction when a matrix acts on them. Some do not: they are only stretched or flipped. A non-zero vector v with Av = λv is an eigenvector of A, and λ is its eigenvalue. Eigenvectors are the directions in which the matrix acts like simple multiplication by a number.",
          "To find them, note that Av = λv means (A − λI)v = 0 has a non-zero solution, so A − λI must be singular: det(A − λI) = 0. This is the characteristic equation. For a 2 × 2 matrix it is λ² − (trace)λ + (det) = 0. Two useful checks: the eigenvalues add up to the trace, and they multiply to the determinant. For each eigenvalue you then solve (A − λI)v = 0 for the eigenvector.",
          "If A has n independent eigenvectors, collect them as the columns of P and the eigenvalues in a diagonal matrix D. Then A = PDP⁻¹, which is called diagonalisation. The payoff is powers: Aᵏ = PDᵏP⁻¹, and Dᵏ just raises each eigenvalue to the power k. The largest eigenvalue in size therefore controls long-run behaviour.",
          "A transition matrix always has eigenvalue 1, and its eigenvector (as a distribution) is the long-run, or stationary, distribution; the other eigenvalues, smaller in size, say how fast the chain forgets its start. The Fibonacci recurrence uses the matrix [[1, 1], [1, 0]] whose top eigenvalue is the golden ratio 1.618, the growth rate of the sequence."
        ],
        worked: [
          { q: "Find the eigenvalues and eigenvectors of A = [[2, 1], [1, 2]].", a: "The trace is 4 and the determinant is 3, so λ² − 4λ + 3 = 0, giving λ = 3 and λ = 1. For λ = 3, (A − 3I)v = 0 gives v = (1, 1). For λ = 1 it gives v = (1, −1). Note that the two eigenvectors are orthogonal." },
          { q: "Find A¹⁰ for the same A.", a: "Using A = PDP⁻¹ with D = diag(3, 1), the entries are (3¹⁰ + 1)/2 = 29525 on the diagonal and (3¹⁰ − 1)/2 = 29524 off the diagonal. So A¹⁰ = [[29525, 29524], [29524, 29525]]." }
        ],
        exercises: [
          { q: "Find the eigenvalues and eigenvectors of [[4, 1], [2, 3]].", a: "Trace 7, determinant 10, so λ² − 7λ + 10 = 0, giving λ = 5 and λ = 2. For λ = 5: (−1, 1; 2, −2) v = 0 gives v = (1, 1). For λ = 2: v = (1, −2)." },
          { q: "Check that a matrix with eigenvalues 5 and 2 has trace 7 and determinant 10, and find the eigenvalues of A².", a: "5 + 2 = 7 and 5 · 2 = 10. The eigenvalues of A² are 25 and 4." },
          { q: "The calm/volatile transition matrix is P = [[0.9, 0.1], [0.5, 0.5]]. Find its eigenvalues and the stationary distribution.", a: "The trace is 1.4 and the determinant is 0.45 − 0.05 = 0.40, so λ² − 1.4λ + 0.4 = 0, giving λ = 1 and λ = 0.4. The stationary row vector (π₁, π₂) solves πP = π: 0.1π₁ = 0.5π₂, so π = (5/6, 1/6) = (0.8333, 0.1667). The market is calm 83.3% of the time in the long run, and the chain forgets its start at the rate 0.4 per day." },
          { q: "For F = [[1, 1], [1, 0]], find the eigenvalues and explain the link with Fibonacci numbers.", a: "λ² − λ − 1 = 0, so λ = (1 ± √5)/2 = 1.618 and −0.618. F¹⁰ = [[89, 55], [55, 34]] contains the Fibonacci numbers, and consecutive terms grow by the factor 1.618 each step because that eigenvalue dominates." },
          { q: "Can a matrix with eigenvalue 0 be invertible?", a: "No. An eigenvalue of 0 means Av = 0 for some non-zero v, so A is singular and det A = 0 (the product of the eigenvalues)." },
          { q: "A rotation by 90° has matrix [[0, −1], [1, 0]]. Find its eigenvalues.", a: "λ² + 1 = 0, so λ = ±i. There are no real eigenvalues, which matches the geometry: no real direction keeps its direction under a 90° rotation." }
        ]
      },
      {
        title: "Lesson 7. Symmetric matrices, positive definiteness and covariance",
        time: "7 hours",
        teach: [
          "A matrix is symmetric if A = Aᵀ. Covariance matrices are symmetric. The spectral theorem says that a real symmetric matrix has real eigenvalues and an orthonormal set of eigenvectors, so A = QΛQᵀ with Q orthogonal (QᵀQ = I). Diagonalising is then particularly clean, because Q⁻¹ = Qᵀ.",
          "A quadratic form is xᵀAx, a single number made from a vector, and it is the shape of every variance formula. A symmetric matrix is positive definite if xᵀAx > 0 for every non-zero x, and positive semi-definite if xᵀAx ≥ 0. Equivalently, all eigenvalues are positive (or non-negative). This is exactly the condition for a matrix to be a legitimate covariance matrix: a variance can never be negative.",
          "For a portfolio with weights w and covariance matrix Σ, the variance is wᵀΣw. With volatilities σ₁, σ₂ and correlation ρ the entries are Σ₁₁ = σ₁², Σ₂₂ = σ₂² and Σ₁₂ = ρσ₁σ₂. The minimum-variance portfolio with weights adding to 1 is w = Σ⁻¹1/(1ᵀΣ⁻¹1), a direct use of the inverse from Lesson 3. If Σ is nearly singular the weights become extreme and unstable, which is the problem that shrinkage addresses in portfolio optimisation.",
          "Positive definite matrices also have a Cholesky factorisation Σ = LLᵀ with L lower triangular. If Z is a vector of independent standard normals, then LZ has covariance exactly Σ. That is how correlated random variables are generated in Monte Carlo simulation."
        ],
        worked: [
          { q: "Two assets have volatilities 20% and 30% and correlation 0.3. What is the variance and volatility of a 50/50 portfolio?", a: "Σ₁₂ = 0.3 · 0.2 · 0.3 = 0.018, so Σ = [[0.04, 0.018], [0.018, 0.09]]. The variance is wᵀΣw = 0.25(0.04) + 0.25(0.09) + 2(0.25)(0.018) = 0.01 + 0.0225 + 0.009 = 0.0415. The volatility is √0.0415 = 20.37%, less than the average of 25% because of diversification." },
          { q: "Find the minimum-variance weights for the same two assets.", a: "For two assets the weight on asset 1 is (σ₂² − Σ₁₂)/(σ₁² + σ₂² − 2Σ₁₂) = (0.09 − 0.018)/(0.04 + 0.09 − 0.036) = 0.072/0.094 = 0.766. So the weights are (0.766, 0.234), with variance 0.03485 and volatility 18.67%, lower than either asset alone." }
        ],
        exercises: [
          { q: "Is A = [[2, −1], [−1, 2]] positive definite?", a: "The trace is 4 and the determinant is 3, so the eigenvalues are 3 and 1. Both are positive, so it is positive definite." },
          { q: "Could [[1, 2], [2, 1]] be a covariance matrix of two variables with variance 1?", a: "No. Its eigenvalues are 3 and −1. The negative one means some portfolio has negative variance. Equivalently, it claims a correlation of 2, which is impossible." },
          { q: "Find the Cholesky factor L of Σ = [[0.04, 0.018], [0.018, 0.09]].", a: "L₁₁ = √0.04 = 0.2. L₂₁ = 0.018/0.2 = 0.09. L₂₂ = √(0.09 − 0.09²) = √0.0819 = 0.2862. So L = [[0.2, 0], [0.09, 0.2862]], and one can check LLᵀ = Σ." },
          { q: "Use L to describe how to simulate two returns with these volatilities and correlation 0.3 from independent standard normals Z₁, Z₂.", a: "Set R₁ = 0.2 Z₁ and R₂ = 0.09 Z₁ + 0.2862 Z₂. Then Var(R₁) = 0.04, Var(R₂) = 0.0081 + 0.0819 = 0.09 and Cov = 0.2 · 0.09 = 0.018, so the correlation is 0.018/(0.2 · 0.3) = 0.3." },
          { q: "A 50/50 portfolio of two assets with the same volatility σ has correlation ρ. Find its volatility and what happens at ρ = 1, 0 and −1.", a: "The variance is 0.25σ² + 0.25σ² + 0.5ρσ² = 0.5σ²(1 + ρ). So the volatility is σ√((1 + ρ)/2): σ at ρ = 1 (no diversification), 0.707σ at ρ = 0, and 0 at ρ = −1 (perfect hedge)." },
          { q: "What do the eigenvalues of a covariance matrix tell you about portfolio risk?", a: "The eigenvectors are the uncorrelated risk directions. The eigenvalue is the variance of a portfolio whose weights are that unit eigenvector. The largest eigenvalue is the greatest variance any unit-norm weight vector can have, and the smallest is the least." }
        ]
      },
      {
        title: "Lesson 8. Singular values and principal component analysis",
        time: "6 hours",
        teach: [
          "Eigenvalues need a square matrix and often fail to exist as real numbers. The singular value decomposition (SVD) works for any matrix: A = UΣVᵀ, where U and V have orthonormal columns and Σ is diagonal with non-negative entries σ₁ ≥ σ₂ ≥ ... called singular values. It says every linear map is a rotation, then a stretch along the axes, then another rotation.",
          "The connection to eigenvalues: the singular values squared are the eigenvalues of AᵀA. For a symmetric positive semi-definite matrix the singular values equal the eigenvalues. For example [[3, 1], [1, 3]] has eigenvalues 4 and 2 and singular values 4 and 2, while [[3, 0], [0, −2]] has singular values 3 and 2 because a singular value is a size and never negative.",
          "Keeping only the largest k singular values gives the best rank-k approximation of A (the Eckart–Young theorem). This is the idea of compression: if most of the structure sits in a few directions, you can drop the rest with little loss.",
          "Principal component analysis (PCA) applies this to returns. Subtract each asset's mean, form the covariance matrix and take its eigenvectors. The first principal component is the direction of greatest variance, the second is the greatest variance in directions perpendicular to the first, and so on. The share of total variance explained by a component is its eigenvalue divided by the sum of all eigenvalues. In equity data the first component is typically a market factor that moves every stock the same way, and in interest-rate data the first three are famously level, slope and curvature."
        ],
        worked: [
          { q: "Three assets have correlation matrix [[1, 0.8, 0.6], [0.8, 1, 0.7], [0.6, 0.7, 1]]. Find the variance explained by each principal component.", a: "The eigenvalues are 2.403, 0.414 and 0.183, which add up to 3 (the trace). The shares are 80.1%, 13.8% and 6.1%. The first eigenvector is about (0.579, 0.604, 0.549) (the overall sign is arbitrary): every asset loads with the same sign and with similar size, so the first component is a common market factor." },
          { q: "Find the best rank-1 approximation of A = [[3, 1], [1, 3]] and the size of the error.", a: "The singular values are 4 and 2, with direction (1, 1)/√2 for the first. Keeping only the first gives 4 · (1/2)[[1, 1], [1, 1]] = [[2, 2], [2, 2]]. The error matrix is [[1, −1], [−1, 1]], whose largest singular value is 2, exactly the singular value that was dropped." }
        ],
        exercises: [
          { q: "Find the singular values of [[3, 1], [1, 3]].", a: "The matrix is symmetric and positive definite, so the singular values equal the eigenvalues: 4 and 2." },
          { q: "Find the singular values of [[3, 0], [0, −2]].", a: "3 and 2. The singular values are the sizes of the stretches, and the negative sign is absorbed into U or V." },
          { q: "In the three-asset example, how many components do you need to explain at least 90% of the variance?", a: "Two components explain 80.1% + 13.8% = 93.9%, so two are enough." },
          { q: "A matrix has singular values 10, 3 and 0.001. What is its rank in practice, and what does that suggest about inverting it?", a: "Numerically it has rank 2: the third direction is almost lost. The condition number is 10/0.001 = 10,000, so inverting it magnifies noise in the weakest direction 10,000 times more than in the strongest. A pseudo-inverse that ignores the tiny singular value is safer." },
          { q: "Why do PCA on a covariance matrix and SVD of the centred data matrix give the same directions?", a: "If X is the centred n × p data matrix, the covariance is XᵀX/(n − 1). The right singular vectors of X are the eigenvectors of XᵀX, and the squared singular values divided by (n − 1) are the eigenvalues, that is, the component variances." },
          { q: "Why should you be careful when interpreting a PCA built from a short history of 100 assets?", a: "With fewer observations than assets, the sample covariance has rank less than the number of assets, and its smaller eigenvalues are mostly noise. Only the first few components are reliable, so you should use them for the market and sector structure and not treat the later ones as real factors." }
        ]
      }
    ],
    project: {
      title: "Project: a linear algebra toolkit in Python and NumPy",
      time: "7 hours",
      goal: "Implement the main algorithms from scratch, then compare each result with NumPy.",
      tasks: [
        "Write solve(A, b) by Gaussian elimination with partial pivoting and back-substitution. Test it on the 3 × 3 system from Lesson 3 and on the ill-conditioned 2 × 2 system.",
        "Write gram_schmidt(columns) that returns Q and R, check that QR reproduces the input and that QᵀQ is the identity.",
        "Write the normal-equations solver and compare it with numpy.linalg.lstsq on the four-point data from Lesson 5. Then build a design matrix with two almost identical columns (differing by about 1e-7) and compare the condition numbers of X and XᵀX.",
        "Write power_iteration(A, x0) that repeatedly applies A and normalises. Apply it to [[4, 1], [2, 3]] from (1, 0) and report the number of steps to reach a 1e-10 change in the estimate.",
        "Take the covariance matrix [[0.04, 0.018], [0.018, 0.09]], compute its Cholesky factor, simulate 200,000 correlated return pairs, and check the sample volatilities and correlation.",
        "Simulate 200,000 draws of three assets with the correlation matrix from Lesson 8. Compute the sample covariance, run PCA by eigendecomposition and by SVD of the centred data, and confirm the two agree."
      ],
      check: "The 3 × 3 system returns (5, 3, −2). The ill-conditioned system returns (2, 0) and then (1, 1) when the right-hand side moves by 0.0001. The least-squares fit is a = 0.9 and b = 0.9, with residuals summing to zero; for the almost-identical columns the condition number of X is about 1.8e7 and that of XᵀX about 3.4e14. Power iteration from (1, 0) converges to eigenvalue 5.0000 in about 27 steps. The Cholesky simulation gives volatilities near 0.200 and 0.300 and correlation near 0.30. The PCA eigenvalues come out near 2.42, 0.41 and 0.18 (random samples vary by about 0.02), and eigendecomposition and SVD agree."
    },
    checkpoint: {
      title: "Checkpoint test",
      time: "90 minutes, closed book. Pass mark: 8 out of 10.",
      questions: [
        { q: "Find the angle between (1, 1, 0) and (1, 0, 1).", a: "The dot product is 1 and each length is √2, so cos θ = 1/2 and θ = 60°." },
        { q: "Compute AB and BA for A = [[1, 2], [0, 1]] and B = [[1, 0], [3, 1]].", a: "AB = [[7, 2], [3, 1]] and BA = [[1, 2], [3, 7]]. They differ." },
        { q: "Solve 3x + 2y = 7 and x − y = 1.", a: "From the second, x = y + 1. Then 3y + 3 + 2y = 7, so y = 0.8 and x = 1.8." },
        { q: "Find the determinant and inverse of [[2, 1], [5, 3]].", a: "The determinant is 6 − 5 = 1. The inverse is [[3, −1], [−5, 2]]." },
        { q: "A 4 × 6 matrix has rank 3. Give the dimension of its null space and state the theorem you used.", a: "6 − 3 = 3, by the rank–nullity theorem." },
        { q: "Project (3, 1) onto (2, 0).", a: "(3·2 + 1·0)/(2·2) = 1.5, so the projection is 1.5 · (2, 0) = (3, 0)." },
        { q: "Find the eigenvalues of [[3, 1], [0, 2]] and say how you could check them.", a: "The matrix is upper triangular, so the eigenvalues are the diagonal entries 3 and 2. Check: the sum is the trace 5 and the product is the determinant 6." },
        { q: "Is [[2, 3], [3, 2]] positive definite?", a: "Its eigenvalues are 5 and −1, so it is not positive definite." },
        { q: "Two assets each have volatility 10% and correlation 0.5. What is the volatility of a 50/50 portfolio?", a: "Variance = 0.5σ²(1 + ρ) = 0.5 · 0.01 · 1.5 = 0.0075, so the volatility is 8.66%." },
        { q: "State in one sentence what the first principal component of a set of stock returns usually represents and how its importance is measured.", a: "It is usually a common market factor (all stocks load with the same sign), and its importance is its eigenvalue divided by the sum of all eigenvalues, the share of total variance it explains." }
      ]
    }
  }
};
