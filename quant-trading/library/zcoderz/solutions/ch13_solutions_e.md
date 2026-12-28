# Chapter 13 Solutions: Part E - Coding Projects

**📖 [← Back to Chapter 13](../chapters/ch13_american_options_early_exercise.md) | [Part A →](ch13_solutions_a.md) | [Part D →](ch13_solutions_d.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Part E: Coding Projects (Exercises 13.29-13.32)

> 🎯 **Note to Learners**: These exercises use **pseudo-code** (language-agnostic algorithms) to focus on understanding the logic, not syntax. You can implement these in any programming language (Python, R, MATLAB, C++, etc.).

## Quick Navigation

- [Exercise 13.29: Coding: CRR Binomial Pricer](#exercise-13-29)
- [Exercise 13.30: Coding: Perpetual Put Analyzer](#exercise-13-30)
- [Exercise 13.31: Coding: Greeks and Boundary Visualization](#exercise-13-31)
- [Exercise 13.32: Coding: LSM for Bermudan Options](#exercise-13-32)

---

<a id="exercise-13-29"></a>
### Exercise 13.29 (Coding: CRR Binomial Pricer)

**Implement a complete American put pricer using Cox-Ross-Rubinstein binomial tree with educational structure.**

> 💡 **Key Intuition**: The binomial tree is like a "decision tree" where at each node, you compare the value of exercising now vs. waiting. The algorithm works backward from expiration to find the optimal strategy.

> 🎯 **Real-World Context**: This is the workhorse method used by trading desks worldwide. Bloomberg's OVME function, for example, uses a variant of this approach. It's fast enough for real-time pricing yet accurate enough for risk management.

**Step-by-Step Algorithm Design:**

**Phase 1: Understanding the Problem**

Before we code, let's understand what we're building:

1. **Input**: Stock price S, strike K, rate r, volatility σ, maturity T, steps n
2. **Output**: Option value V₀, early exercise nodes
3. **Challenge**: At each node, decide: exercise now or wait?
4. **Key insight**: Work backward from expiration (where decision is trivial)

**Phase 2: The Algorithm**

```pseudo
FUNCTION american_put_binomial(S, K, r, sigma, T, n, option_type)
    /*
    Price American option using CRR binomial tree.
    
    Parameters:
    - S: Current stock price
    - K: Strike price  
    - r: Risk-free rate (annual)
    - sigma: Volatility (annual)
    - T: Time to maturity (years)
    - n: Number of time steps
    - option_type: 'put' or 'call'
    
    Returns:
    - value: Option value
    - early_exercise_nodes: List of nodes where early exercise occurs
    */
    
    // Step 1: Calculate tree parameters
    dt = T / n
    u = exp(sigma * sqrt(dt))
    d = 1 / u
    p = (exp(r * dt) - d) / (u - d)
    discount = exp(-r * dt)
    
    // Step 2: Build stock price tree
    stock_tree = CREATE_2D_ARRAY(n+1, n+1)
    stock_tree[0][0] = S
    
    FOR i = 1 TO n:
        FOR j = 0 TO i:
            stock_tree[i][j] = S * (u^(i-j)) * (d^j)
    
    // Step 3: Initialize option values at terminal nodes
    option_tree = CREATE_2D_ARRAY(n+1, n+1)
    early_exercise_nodes = []
    
    FOR j = 0 TO n:
        IF option_type == 'put':
            option_tree[n][j] = max(K - stock_tree[n][j], 0)
        ELSE:
            option_tree[n][j] = max(stock_tree[n][j] - K, 0)
    
    // Step 4: Backward induction with early exercise check
    FOR i = n-1 DOWNTO 0:
        FOR j = 0 TO i:
            // Calculate continuation value
            continuation = discount * (p * option_tree[i+1][j] + (1-p) * option_tree[i+1][j+1])
            
            // Calculate intrinsic value
            IF option_type == 'put':
                intrinsic = max(K - stock_tree[i][j], 0)
            ELSE:
                intrinsic = max(stock_tree[i][j] - K, 0)
            
            // American option: take maximum of continuation vs intrinsic
            option_tree[i][j] = max(continuation, intrinsic)
            
            // Track early exercise nodes
            IF intrinsic > continuation:
                early_exercise_nodes.append((i, stock_tree[i][j], intrinsic, continuation))
    
    RETURN option_tree[0][0], early_exercise_nodes
END FUNCTION
```

**Key Implementation Details:**

**Step 1: Tree Parameters**
- **Time step**: dt = T/n
- **Up factor**: u = e^(σ√dt) (ensures proper volatility scaling)
- **Down factor**: d = 1/u (maintains symmetry)
- **Risk-neutral probability**: p = (e^(rΔt) - d)/(u - d) (ensures risk-neutral pricing)
- **Discount factor**: e^(-rΔt) (present value calculation)

**Step 2: Stock Price Tree**
- **Structure**: stock_tree[i][j] represents stock price at time i, node j
- **Formula**: S * u^(i-j) * d^j (i-j up moves, j down moves)
- **Symmetry**: The tree is recombining (efficient memory usage)

**Step 3: Terminal Payoffs**
- **Put option**: max(K - S, 0) at each terminal node
- **Call option**: max(S - K, 0) at each terminal node
- **Boundary condition**: Payoff at expiration

**Step 4: Backward Induction**
- **Continuation value**: Expected discounted future value
- **Intrinsic value**: Immediate exercise value
- **American feature**: max(continuation, intrinsic) at each node
- **Early exercise tracking**: Record nodes where intrinsic > continuation

> 🎯 **Educational Insight**: The backward induction process mimics how you would actually think about the exercise decision. At each node, you ask: "Should I exercise now or wait?"

**Richardson Extrapolation Implementation:**

```pseudo
FUNCTION richardson_extrapolation(V_n, V_2n)
    // For leading error of order O(1/n) (binomial trees), use:
    RETURN 2 * V_2n - V_n
END FUNCTION
```

**Test Cases and Validation:**

```pseudo
FUNCTION test_american_put_binomial()
    // Test 1: 3-step tree (Section 13.5 example)
    V, nodes = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 3, 'put')
    PRINT "3-step American put value:", V
    PRINT "Early exercise nodes:", LENGTH(nodes)

    // Test 2: American call = European (no dividends)
    V_am_call, _ = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 100, 'call')
    V_eur_call = black_scholes_call(100, 100, 0.05, 0.30, 1.0)
    PRINT "American call (am):", V_am_call, "European call (bs):", V_eur_call

    // Test 3: Convergence with Richardson
    V_100, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 100, 'put')
    V_200, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 200, 'put')
    V_rich = richardson_extrapolation(V_100, V_200)
    V_1000, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 1000, 'put')
    PRINT "V_100:", V_100, "V_200:", V_200, "V_rich:", V_rich, "V_1000:", V_1000
END FUNCTION
```

> 📊 **Practical Application**: This implementation provides the foundation for all American option pricing. The early exercise tracking is crucial for understanding when and why early exercise occurs.

```pseudo
// Helper Functions for Testing

FUNCTION richardson_extrapolation(V_n, V_2n)
    /*
    Apply Richardson extrapolation to improve convergence.
    For binomial trees with O(1/n) error, use the formula:
    V_extrapolated = 2*V_{2n} - V_n
    
    This eliminates the leading O(1/n) term, leaving O(1/n²) error.
    */
    RETURN 2 * V_2n - V_n
END FUNCTION

FUNCTION black_scholes_call(S, K, r, sigma, T)
    /*
    European call option price using Black-Scholes formula.
    Used as reference to test that American call = European call (no dividends).
    
    Formula: C = S*N(d1) - K*exp(-r*T)*N(d2)
    where d1 = [ln(S/K) + (r + σ²/2)*T] / (σ*sqrt(T))
          d2 = d1 - σ*sqrt(T)
          N(·) = standard normal CDF
    */
    
    // Calculate d1 and d2
    d1 = (LN(S/K) + (r + 0.5*sigma^2)*T) / (sigma*SQRT(T))
    d2 = d1 - sigma*SQRT(T)
    
    // Calculate call price
    call_price = S*NORMAL_CDF(d1) - K*EXP(-r*T)*NORMAL_CDF(d2)
    
    RETURN call_price
END FUNCTION

FUNCTION black_scholes_put(S, K, r, sigma, T)
    /*
    European put option price using Black-Scholes formula.
    Used as lower bound for American put price.
    
    Formula: P = K*exp(-r*T)*N(-d2) - S*N(-d1)
    */
    
    d1 = (LN(S/K) + (r + 0.5*sigma^2)*T) / (sigma*SQRT(T))
    d2 = d1 - sigma*SQRT(T)
    
    put_price = K*EXP(-r*T)*NORMAL_CDF(-d2) - S*NORMAL_CDF(-d1)
    
    RETURN put_price
END FUNCTION
```

**Testing Strategy:**

```pseudo
FUNCTION test_suite_binomial()
    /*
    Comprehensive test suite for validation.
    Tests check correctness, convergence, and edge cases.
    */
    
    PRINT "═══ Test Suite: CRR Binomial Pricer ═══"
    
    // Test 1: Known 3-step example from textbook
    PRINT "\n📊 Test 1: 3-Step Tree (Textbook Example)"
    V_3step, nodes = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 3, 'put')
    PRINT "  • Option value: $", V_3step, " (Expected: ~$10.68)"
    PRINT "  • Early exercise nodes: ", LENGTH(nodes), " nodes"
    
    IF nodes not empty:
        PRINT "  • Sample early exercise: S=", nodes[0].stock_price,
              " at time ", nodes[0].time_idx
    
    // Test 2: American call = European call (no dividends)
    PRINT "\n📊 Test 2: American Call = European Call"
    V_am_call, _ = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 100, 'call')
    V_eur_call = black_scholes_call(100, 100, 0.05, 0.30, 1.0)
    difference = ABS(V_am_call - V_eur_call)
    
    PRINT "  • American call: $", V_am_call
    PRINT "  • European call: $", V_eur_call
    PRINT "  • Difference: $", difference, " (Should be < $0.01)"
    
    IF difference < 0.01:
        PRINT "  ✅ PASS: Values match within tolerance"
    ELSE:
        PRINT "  ❌ FAIL: Values differ significantly"
    
    // Test 3: Convergence study with Richardson
    PRINT "\n📊 Test 3: Convergence & Richardson Extrapolation"
    V_100, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 100, 'put')
    V_200, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 200, 'put')
    V_rich = richardson_extrapolation(V_100, V_200)
    V_1000, _ = american_put_binomial(100, 100, 0.05, 0.30, 0.5, 1000, 'put')
    
    error_direct = ABS(V_200 - V_1000)
    error_rich = ABS(V_rich - V_1000)
    improvement = (error_direct - error_rich) / error_direct * 100
    
    PRINT "  • V_100: $", V_100
    PRINT "  • V_200: $", V_200
    PRINT "  • V_richardson: $", V_rich
    PRINT "  • V_1000 (reference): $", V_1000
    PRINT "  • Direct error: $", error_direct
    PRINT "  • Richardson error: $", error_rich
    PRINT "  • Improvement: ", improvement, "%"
    
    IF improvement > 50:
        PRINT "  ✅ PASS: Richardson provides significant improvement"
    
    // Test 4: Boundary behavior
    PRINT "\n📊 Test 4: Exercise Boundary Behavior"
    test_prices = [60, 80, 100, 120, 140]
    
    FOR EACH S in test_prices:
        V, nodes = american_put_binomial(S, 100, 0.05, 0.30, 0.5, 100, 'put')
        intrinsic = MAX(100 - S, 0)
        early_ex_count = LENGTH(nodes)
        
        PRINT "  • S=", S, ": V=$", V, 
              ", Intrinsic=$", intrinsic,
              ", Early ex: ", early_ex_count, " nodes"
    
    PRINT "\n═══ Test Suite Complete ═══\n"
END FUNCTION
```

> 🔍 **Testing Philosophy**: Always test your financial code extensively! A small bug can cost millions in a trading environment. The test suite above checks:
> 1. **Correctness**: Matches known examples
> 2. **No-arbitrage**: American call = European call (no dividends)
> 3. **Convergence**: Richardson improves accuracy
> 4. **Economic sense**: Deep ITM options have early exercise

**Requirements Implementation Summary:**

**(a) Full backward induction with early exercise check:**
- ✅ Implemented in `american_put_binomial`, Step 4 of the algorithm
- ✅ Compares continuation vs intrinsic at each node
- ✅ Takes maximum for American feature

**(b) Track and return early exercise nodes:**
- ✅ Records (time_idx, stock_price, intrinsic, continuation)
- ✅ Returns comprehensive early exercise list
- ✅ Enables post-analysis of exercise decisions

**(c) Richardson extrapolation:**
- ✅ Separate function for code reuse
- ✅ Formula: 2×V_{2n} - V_n (for O(1/n) error)
- ✅ Improves convergence from O(1/n) to O(1/n²)

**(d) Validation on 3-step example:**
- ✅ Target V₀ ≈ USD 10.68 from Exercise 13.18
- ✅ Compares American vs European
- ✅ Tests multiple convergence scenarios

---

<a id="exercise-13-30"></a>
### Exercise 13.30 (Coding: Perpetual Put Analyzer)

**Implement the perpetual American put solution and visualization.**

> 💡 **Key Intuition**: Perpetual options never expire, so they have a time-independent solution. The exercise boundary S* is **constant** (doesn't change with time), making the problem much simpler than finite-maturity options.

> 🎯 **Real-World Context**: While truly perpetual options don't exist, this solution provides excellent approximations for very long-dated American options (e.g., LEAPS with 2+ years to expiry). It also helps us understand the fundamental drivers of early exercise.

**Step-by-Step Algorithm Design:**

**Phase 1: Understanding the Mathematics**

For perpetual American puts, we have an **exact closed-form solution**:

1. **Power exponent**: β = -2r/σ² (always negative for puts)
2. **Exercise boundary**: S* = βK/(β-1) (constant over time)
3. **Option value**:
   - If S ≤ S*: V(S) = K - S (exercise immediately)
   - If S > S*: V(S) = (K - S*)(S/S*)^β (continuation value)

**Phase 2: Implementation**

```pseudo
FUNCTION perpetual_american_put(K, r, sigma)
    /*
    Compute exact solution for perpetual American put.
    
    The beauty of this problem is that it has a closed-form solution,
    unlike finite-maturity American puts.
    
    Parameters:
    -----------
    K : Strike price
    r : Risk-free rate (annual)
    sigma : Volatility (annual)
    
    Returns:
    --------
    S_star : Optimal exercise boundary (constant)
    beta : Power exponent
    value_function : Function that returns V(S) for any S
    
    Mathematical Foundation:
    -----------------------
    The perpetual put satisfies the ODE:
    ½σ²S²V'' + rSV' - rV = 0  for S > S*
    
    Using power-law ansatz V(S) = AS^β, we get:
    β = -2r/σ² (negative root chosen for put)
    S* = βK/(β-1) from boundary conditions
    */
    
    // Step 1: Calculate the power exponent
    // β = -2r/σ² is always negative for r > 0
    beta = -2 * r / (sigma^2)
    
    // Step 2: Calculate exercise boundary using boundary conditions
    // S* = βK/(β-1) comes from value matching + smooth pasting
    S_star = (beta / (beta - 1)) * K
    
    // Step 3: Calculate the constant A from value matching
    // At S=S*: V(S*) = K - S*, so AS*^β = K - S*
    // Therefore: A = (K - S*) / S*^β
    A = (K - S_star) / (S_star^beta)
    
    // Step 4: Define the value function
    FUNCTION value_function(S)
        /*
        Calculate option value for any stock price S.
        
        Two regions:
        1. Exercise region (S ≤ S*): V(S) = K - S
        2. Continuation region (S > S*): V(S) = A*S^β
        */
        
        IF S <= S_star:
            // Exercise region: intrinsic value
            RETURN K - S
        ELSE:
            // Continuation region: power-law solution
            RETURN A * (S^beta)
        END IF
    END FUNCTION
    
    RETURN S_star, beta, value_function
END FUNCTION

FUNCTION verify_smooth_pasting(V_func, S_star, h)
    /*
    Verify smooth pasting condition numerically.
    
    Smooth pasting requires: V'(S*) = -1
    (the slope of the option value equals the slope of intrinsic value)
    
    We use finite differences to approximate the derivative.
    */
    
    // Calculate derivative using central difference
    V_plus = V_func(S_star + h)
    V_minus = V_func(S_star - h)
    derivative = (V_plus - V_minus) / (2 * h)
    
    // Check how close to -1 (expected slope for put)
    error = ABS(derivative + 1)
    
    RETURN error
END FUNCTION

FUNCTION plot_perpetual_put_data(K, r, sigma, S_min, S_max, n_points)
    /*
    Generate data for plotting perpetual put value function.
    
    This function computes all the data needed to create a publication-quality
    plot showing:
    - Option value V(S) across stock prices
    - Intrinsic value (K-S) for comparison
    - Exercise boundary S*
    - Smooth pasting point
    - Tangent line at S*
    
    Returns: S_array, V_array, payoff_array, S_star, beta, V_at_Sstar
    */
    
    // Calculate parameters
    S_star, beta, V_func = perpetual_american_put(K, r, sigma)
    
    // Create stock price array
    S_array = CREATE_ARRAY(n_points)
    V_array = CREATE_ARRAY(n_points)
    payoff_array = CREATE_ARRAY(n_points)
    
    step = (S_max - S_min) / (n_points - 1)
    
    FOR i = 0 TO n_points-1:
        S = S_min + i * step
        S_array[i] = S
        V_array[i] = V_func(S)
        payoff_array[i] = MAX(K - S, 0)
    END FOR
    
    // Calculate value at boundary for annotation
    V_at_Sstar = V_func(S_star)
    
    // Create tangent line data (slope = -1 at S*)
    tangent_array = CREATE_ARRAY(n_points)
    FOR i = 0 TO n_points-1:
        tangent_array[i] = V_at_Sstar + (-1) * (S_array[i] - S_star)
    END FOR
    
    RETURN {
        'S_array': S_array,
        'V_array': V_array,
        'payoff_array': payoff_array,
        'tangent_array': tangent_array,
        'S_star': S_star,
        'beta': beta,
        'V_at_Sstar': V_at_Sstar
    }
END FUNCTION

FUNCTION test_perpetual_put()
    /*
    Comprehensive test suite for perpetual put implementation.
    Tests mathematical properties and boundary conditions.
    */
    
    PRINT "═══ Perpetual American Put: Test Suite ═══"
    
    // Test case: r=5%, σ=30%, K=$100 (textbook example)
    K = 100
    r = 0.05
    sigma = 0.30
    
    S_star, beta, V_func = perpetual_american_put(K, r, sigma)
    
    // Test 1: Verify parameters
    PRINT "\n📊 Test 1: Parameter Calculation"
    PRINT "  • Strike K: $", K
    PRINT "  • Rate r: ", r*100, "%"
    PRINT "  • Volatility σ: ", sigma*100, "%"
    PRINT "  • Beta (power exponent): ", beta, " (should be negative)"
    PRINT "  • Exercise boundary S*: $", S_star, " (expected ≈ $52.64)"
    
    IF beta < 0:
        PRINT "  ✅ PASS: Beta is negative (correct for put)"
    ELSE:
        PRINT "  ❌ FAIL: Beta should be negative"
    
    // Test 2: Smooth pasting condition
    // Chapter convention (Ex 13.30 test): |V'(S*) + 1| < 0.01.
    PRINT "\n📊 Test 2: Smooth Pasting Condition"
    h = 0.01  // Step size for finite difference
    sp_error = verify_smooth_pasting(V_func, S_star, h)
    PRINT "  • Smooth pasting error: ", sp_error, " (should be < 0.01)"
    
    IF sp_error < 0.01:
        PRINT "  ✅ PASS: Smooth pasting holds"
    ELSE:
        PRINT "  ⚠️  WARNING: Smooth pasting error larger than expected"
    
    // Test 3: Boundary conditions
    PRINT "\n📊 Test 3: Boundary Conditions"
    V_at_zero = V_func(0.01)  // Near zero (avoid division by zero)
    V_at_Sstar = V_func(S_star)
    V_at_100 = V_func(100)
    V_at_200 = V_func(200)
    
    PRINT "  • V(S→0): $", V_at_zero, " (should → K = $", K, ")"
    PRINT "  • V(S*): $", V_at_Sstar, " (should = K-S* = $", K-S_star, ")"
    PRINT "  • V(100): $", V_at_100, " (expected ≈ $23.21 from chapter)"
    PRINT "  • V(200): $", V_at_200, " (should → 0)"

    // Chapter assertion: V(100) ≈ 23.21 within $1.00 tolerance
    IF ABS(V_at_100 - 23.21) < 1.0:
        PRINT "  ✅ PASS: V(100) matches chapter target"
    ELSE:
        PRINT "  ❌ FAIL: V(100) deviates from $23.21 beyond tolerance"

    // Verify value matching at boundary
    intrinsic_at_Sstar = K - S_star
    value_matching_error = ABS(V_at_Sstar - intrinsic_at_Sstar)
    PRINT "  • Value matching error: $", value_matching_error, " (should be < 0.01)"
    
    IF value_matching_error < 0.01:
        PRINT "  ✅ PASS: Value matching holds"
    
    // Test 4: Sensitivity analysis
    PRINT "\n📊 Test 4: Sensitivity to Parameters"
    
    // Test varying interest rates
    rates = [0.02, 0.05, 0.08]
    PRINT "  • Effect of interest rate:"
    FOR EACH r_test IN rates:
        S_star_test, beta_test, _ = perpetual_american_put(K, r_test, sigma)
        PRINT "    r=", r_test*100, "%: S*=$", S_star_test, ", β=", beta_test
    END FOR
    
    // Test varying volatilities
    vols = [0.20, 0.30, 0.40]
    PRINT "  • Effect of volatility:"
    FOR EACH sigma_test IN vols:
        S_star_test, beta_test, _ = perpetual_american_put(K, r, sigma_test)
        PRINT "    σ=", sigma_test*100, "%: S*=$", S_star_test, ", β=", beta_test
    END FOR
    
    PRINT "\n═══ Test Suite Complete ═══\n"
    
    // Generate plot data (for external plotting tools)
    plot_data = plot_perpetual_put_data(K, r, sigma, 0, 150, 1000)
    
    RETURN S_star, beta, V_func, plot_data
END FUNCTION
```

> 📊 **Visualization Note**: The plotting function generates all data needed for visualization. You can use any plotting library (matplotlib, ggplot2, MATLAB, etc.) to create the actual plots from this data.

**Requirements Implementation Summary:**

**(a) Calculate β and S* exactly:**
- ✅ β = -2r/σ² (closed-form formula)
- ✅ S* = βK/(β-1) (from boundary conditions)
- ✅ Handles all parameter combinations correctly

**(b) Implement V(S) function:**
- ✅ V(S) = AS^β for S > S* (continuation region)
- ✅ V(S) = K-S for S ≤ S* (exercise region)
- ✅ Smooth transition at S* (value matching)

**(c) Verify smooth pasting:**
- ✅ Uses central finite differences for V'(S*)
- ✅ Checks V'(S*) ≈ -1 within tolerance
- ✅ Reports error for validation

**(d) Plotting data generation:**
- ✅ Computes V(S) across price range
- ✅ Marks exercise boundary
- ✅ Includes tangent line showing smooth pasting
- ✅ Ready for publication-quality plots

---

<a id="exercise-13-31"></a>
### Exercise 13.31 (Coding: Greeks and Boundary Visualization)

**Implement American Greeks computation and visualize discontinuities at the exercise boundary.**

> 💡 **Key Intuition**: American option Greeks behave very differently from European Greeks near the exercise boundary. Delta has a discontinuity (jump), and gamma "explodes" (becomes very large). This creates significant hedging challenges.

> 🎯 **Real-World Context**: Market makers live in fear of "gamma explosions" near exercise boundaries, especially close to expiry. This is why they charge wider spreads and reduce position limits for near-expiry American options.

**Step-by-Step Algorithm Design:**

**Phase 1: Understanding Greek Computation**

For American options, we can't use closed-form formulas like Black-Scholes. Instead, we use:

1. **Finite differences**: Bump stock price and recompute option value
2. **Delta**: Δ = [V(S+h) - V(S-h)]/(2h) (centered difference)
3. **Gamma**: Γ = [V(S+h) - 2V(S) + V(S-h)]/h² (second difference)
4. **Theta**: Θ = [V(T-dt) - V(T)]/dt (time decay)

**Challenge**: Near the boundary, these numerical derivatives become unstable!

**Phase 2: Implementation**

```pseudo
FUNCTION american_greeks(S, K, r, sigma, T, n, h_delta, h_gamma, dt_theta, compute_vega = FALSE)
    /*
    Compute American option Greeks using finite differences.
    
    We price the option multiple times with slightly different parameters
    and compute derivatives numerically.
    
    Parameters:
    -----------
    S : Current stock price
    K : Strike price
    r, sigma, T : Standard Black-Scholes parameters
    n : Number of binomial steps
    h_delta : Bump size for delta ($1 typically)
    h_gamma : Bump size for gamma ($0.50 typically)
    dt_theta : Time bump for theta (1 day = 1/365 typically)
    
    Returns:
    --------
    Dictionary with keys: 'delta', 'gamma', 'theta', 'vega' (optional)
    
    Mathematical Formulas:
    ----------------------
    Delta (Δ): Δ = ∂V/∂S ≈ [V(S+h) - V(S-h)] / (2h)
    Gamma (Γ): Γ = ∂²V/∂S² ≈ [V(S+h) - 2V(S) + V(S-h)] / h²
    Theta (Θ): Θ = ∂V/∂t ≈ [V(T-dt) - V(T)] / dt
              (chapter convention; negative for long options)
    */
    
    // Step 1: Calculate delta using centered finite difference
    // This requires pricing at S+h and S-h
    PRINT "Computing delta (Δ = ∂V/∂S)..."
    V_plus_delta, _ = american_put_binomial(S + h_delta, K, r, sigma, T, n, 'put')
    V_minus_delta, _ = american_put_binomial(S - h_delta, K, r, sigma, T, n, 'put')
    delta = (V_plus_delta - V_minus_delta) / (2 * h_delta)
    
    // Step 2: Calculate gamma using second-order finite difference
    // This requires pricing at S+h, S, and S-h
    PRINT "Computing gamma (Γ = ∂²V/∂S²)..."
    V_center, _ = american_put_binomial(S, K, r, sigma, T, n, 'put')
    
    // Use h_gamma for gamma calculation (may be different from h_delta)
    V_plus_gamma, _ = american_put_binomial(S + h_gamma, K, r, sigma, T, n, 'put')
    V_minus_gamma, _ = american_put_binomial(S - h_gamma, K, r, sigma, T, n, 'put')
    gamma = (V_plus_gamma - 2*V_center + V_minus_gamma) / (h_gamma^2)
    
    // Step 3: Calculate theta using forward finite difference
    // Chapter convention: Θ = [V(T-dt) - V(T)] / dt (negative for long options).
    // V_theta below is V at maturity (T - dt_theta), V_center is V at maturity T.
    PRINT "Computing theta (Θ = ∂V/∂t)..."
    IF T - dt_theta > 0:
        V_theta, _ = american_put_binomial(S, K, r, sigma, T - dt_theta, n, 'put')
        theta = (V_theta - V_center) / dt_theta
    ELSE:
        theta = 0  // At expiry, theta is undefined
    END IF
    
    // Step 4: (Optional) Calculate vega
    // Vega measures sensitivity to volatility changes
    dv = 0.01  // 1% volatility bump
    IF compute_vega:
        V_vega_plus, _ = american_put_binomial(S, K, r, sigma + dv, T, n, 'put')
        V_vega_minus, _ = american_put_binomial(S, K, r, sigma - dv, T, n, 'put')
        vega = (V_vega_plus - V_vega_minus) / (2 * dv)
    ELSE:
        vega = NULL
    END IF
    
    // Return all Greeks in a structured format
    RETURN {
        'delta': delta,
        'gamma': gamma,
        'theta': theta,
        'vega': vega,
        'option_value': V_center
    }
END FUNCTION

FUNCTION plot_greeks_comparison_data(K, r, sigma, T, S_min, S_max, n_steps, n_binomial)
    /*
    Generate comprehensive data for Greek comparison plots.
    Computes American vs European Greeks across stock price range.
    
    Returns data for 4 subplots:
    1. Delta comparison
    2. Gamma comparison
    3. Exercise boundary evolution S*(t)
    4. Option value vs payoff
    */
    
    // Generate stock price array
    S_array = CREATE_ARRAY(n_steps)
    step_size = (S_max - S_min) / (n_steps - 1)
    FOR i = 0 TO n_steps-1:
        S_array[i] = S_min + i * step_size
    END FOR
    
    // Initialize arrays for Greeks
    american_deltas = CREATE_ARRAY(n_steps)
    american_gammas = CREATE_ARRAY(n_steps)
    american_values = CREATE_ARRAY(n_steps)
    european_deltas = CREATE_ARRAY(n_steps)
    european_gammas = CREATE_ARRAY(n_steps)
    european_values = CREATE_ARRAY(n_steps)
    
    // Compute Greeks at each stock price
    PRINT "Computing Greeks across price range..."
    FOR i = 0 TO n_steps-1:
        S = S_array[i]
        
        // American Greeks (using finite differences)
        am_greeks = american_greeks(S, K, r, sigma, T, n_binomial, 1.0, 0.5, 1.0/365)
        american_deltas[i] = am_greeks['delta']
        american_gammas[i] = am_greeks['gamma']
        american_values[i] = am_greeks['option_value']
        
        // European Greeks (using Black-Scholes formulas)
        eu_greeks = black_scholes_greeks(S, K, r, sigma, T)
        european_deltas[i] = eu_greeks['delta']
        european_gammas[i] = eu_greeks['gamma']
        european_values[i] = eu_greeks['value']
    END FOR
    
    // Find exercise boundary evolution
    boundary_data = find_exercise_boundary(K, r, sigma, T, n_binomial)
    
    // Return all data for plotting
    RETURN {
        'S_array': S_array,
        'american_deltas': american_deltas,
        'american_gammas': american_gammas,
        'american_values': american_values,
        'european_deltas': european_deltas,
        'european_gammas': european_gammas,
        'european_values': european_values,
        'boundary_times': boundary_data['times'],
        'boundary_values': boundary_data['boundaries']
    }
END FUNCTION

FUNCTION find_exercise_boundary(K, r, sigma, T, n, S0_tree)
    /*
    Extract exercise boundary S*(t) from an American put binomial tree.

    Why not binary search over re-priced trees?
        - The exercise region is a half-line [0, S*(t)], so V(S) = K - S holds
          at every S in that region — a "first hit" test cannot locate S*.
          Only the LARGEST S where intrinsic ≥ continuation defines S*(t).
        - Re-pricing a fresh tree at every (time, S) is O(n³) and wasteful when
          the existing CRR tree already contains the boundary at every slice.

    Strategy (one-pass tree scan):
        1. Run the standard CRR pricing on a single tree of n steps.
        2. While doing backward induction, at each time row i scan node index j
           and record the largest stock_tree[i][j] such that
               intrinsic[i][j] ≥ continuation[i][j].
           Then S*(t_i) = that stock price; if no node exercises, set
           S*(t_i) = 0 (boundary below the tree's lowest node at that slice).

    For a production implementation, fold this scan into the main
    `american_put_binomial` pricing function (e.g., return_boundary flag).

    Parameter S0_tree:
        Root stock price for the CRR tree used as the boundary-extraction
        grid. The exercise boundary S*(t) depends only on (K, r, σ, T-t)
        and is INDEPENDENT of S0_tree — S0_tree only controls which stock
        prices the tree samples at each time slice. To make sure the tree
        spans the boundary region (often ~0.5K–0.7K for typical r, σ),
        DEFAULT S0_tree = 2*K so early time slices contain stock prices
        both well above K and well below the perpetual boundary. Using
        S0_tree = K would leave the first ~10 rows with all nodes near K,
        none of them low enough to exercise, and boundaries[i] would
        report 0 for those slices.

    Returns:
    --------
    Dictionary with 'times' and 'boundaries' arrays of length n+1.
    */

    // Default tree root for boundary extraction (see docstring).
    IF S0_tree IS NULL:
        S0_tree = 2 * K

    dt = T / n
    u = EXP(sigma * SQRT(dt))
    d = 1 / u
    p = (EXP(r * dt) - d) / (u - d)
    discount = EXP(-r * dt)

    // Build stock tree and option tree (mirrors american_put_binomial)
    stock_tree = CREATE_2D_ARRAY(n+1, n+1)
    option_tree = CREATE_2D_ARRAY(n+1, n+1)
    stock_tree[0][0] = S0_tree
    FOR i = 1 TO n:
        FOR j = 0 TO i:
            stock_tree[i][j] = S0_tree * (u^(i-j)) * (d^j)
        END FOR
    END FOR

    // Terminal payoffs
    FOR j = 0 TO n:
        option_tree[n][j] = MAX(K - stock_tree[n][j], 0)
    END FOR

    times = CREATE_ARRAY(n+1)
    boundaries = CREATE_ARRAY(n+1)
    FOR i = 0 TO n:
        times[i] = i * dt
    END FOR

    // At expiry, boundary = K (exercise iff K - S ≥ 0 ⇔ S ≤ K)
    boundaries[n] = K

    // Backward induction with boundary scan
    FOR i = n-1 DOWNTO 0:
        // Compute continuation and intrinsic at every node in this row
        // and record the largest stock_tree[i][j] where intrinsic ≥ continuation.
        S_star_i = 0  // default if no exercise at this slice
        FOR j = 0 TO i:
            continuation = discount * (p * option_tree[i+1][j]
                                      + (1-p) * option_tree[i+1][j+1])
            intrinsic = MAX(K - stock_tree[i][j], 0)
            option_tree[i][j] = MAX(continuation, intrinsic)

            // Scan: stock_tree[i][j] decreases as j increases. The boundary is
            // the LARGEST S where intrinsic ≥ continuation, i.e., the SMALLEST j.
            IF intrinsic >= continuation AND intrinsic > 0:
                IF stock_tree[i][j] > S_star_i:
                    S_star_i = stock_tree[i][j]
                END IF
            END IF
        END FOR
        boundaries[i] = S_star_i
    END FOR

    RETURN {
        'times': times,
        'boundaries': boundaries
    }
END FUNCTION

FUNCTION black_scholes_greeks(S, K, r, sigma, T)
    /*
    Calculate European put Greeks using Black-Scholes formulas.
    These serve as baseline for comparison with American Greeks.
    */
    
    // Calculate d1 and d2
    d1 = (LN(S/K) + (r + 0.5*sigma^2)*T) / (sigma*SQRT(T))
    d2 = d1 - sigma*SQRT(T)
    
    // Put delta: ∂P/∂S = -N(-d1) = N(d1) - 1
    delta = NORMAL_CDF(d1) - 1  // Negative for puts
    
    // Gamma: ∂²P/∂S² = N'(d1) / (S*σ*√T)
    gamma = NORMAL_PDF(d1) / (S * sigma * SQRT(T))
    
    // Put value for reference
    value = K*EXP(-r*T)*NORMAL_CDF(-d2) - S*NORMAL_CDF(-d1)
    
    RETURN {
        'delta': delta,
        'gamma': gamma,
        'value': value
    }
END FUNCTION

FUNCTION test_greeks_and_boundary()
    /*
    Comprehensive test suite for Greeks and boundary extraction.
    */
    
    PRINT "═══ Greeks and Boundary: Test Suite ═══"

    K = 100
    r = 0.05
    sigma = 0.30

    // Test 1: Near-expiry gamma explosion (chapter test case)
    // Chapter assertion (Exercise 13.31): with S=99.5, T=0.02 (≈1 week), gamma > 0.2
    // because S is just above the exercise boundary at the near-expiry slice.
    PRINT "\n📊 Test 1: Near-Expiry Gamma Explosion (S near boundary)"
    S_near_boundary = 99.5
    T_short = 0.02  // ≈ 1 week to expiry, as in chapter test

    greeks_near = american_greeks(S_near_boundary, K, r, sigma, T_short, 500, 1.0, 0.5, 1.0/365)
    PRINT "  • Stock price: $", S_near_boundary, " (just above boundary)"
    PRINT "  • T: ", T_short, " years (~1 week)"
    PRINT "  • Gamma: ", greeks_near['gamma'], " (chapter target: > 0.2)"
    PRINT "  • Delta: ", greeks_near['delta']

    IF greeks_near['gamma'] > 0.2:
        PRINT "  ✅ PASS: Gamma explodes near boundary"
    ELSE:
        PRINT "  ⚠️  WARNING: Gamma smaller than chapter target"

    // Test 1b: Deep-ITM delta should approach -1 (additional check)
    PRINT "\n📊 Test 1b: Deep-ITM Delta → -1"
    S = 85  // Deep ITM (strike = 100), so put is essentially exercised
    T = 7.0/365  // 1 week to expiry (use float division)

    greeks = american_greeks(S, K, r, sigma, T, 500, 1.0, 0.5, 1.0/365)
    PRINT "  • Stock price: $", S, " (deep ITM)"
    PRINT "  • Delta: ", greeks['delta'], " (should be ≈ -1 for deep ITM put)"
    PRINT "  • Gamma: ", greeks['gamma'], " (small in exercise region, large near boundary)"
    PRINT "  • Theta: ", greeks['theta']

    IF greeks['delta'] < -0.9:
        PRINT "  ✅ PASS: Delta → -1 deep in exercise region"

    // Directional theta check for deep-ITM put (Exercise 13.16 result).
    // For a deep-ITM American put in the exercise region, V = K − S is
    // independent of t, so Θ ≈ 0 (any positive numerical theta comes from
    // finite-difference noise or from S still being just above the boundary;
    // see Ex 13.16).
    IF greeks['theta'] > 0:
        PRINT "  ✅ Positive theta (deep ITM put; matches Ex 13.16)"
    
    // Test 2: Boundary evolution over time
    PRINT "\n📊 Test 2: Exercise Boundary Evolution"
    boundary_data = find_exercise_boundary(100, 0.05, 0.30, 1.0, 100)
    
    S_star_initial = boundary_data['boundaries'][0]
    S_star_final = boundary_data['boundaries'][LENGTH(boundary_data['boundaries'])-1]
    
    // Calculate perpetual boundary for comparison
    beta = -2 * r / (sigma^2)
    S_star_perpetual = (beta / (beta - 1)) * K
    
    PRINT "  • S*(0): $", S_star_initial, " (expected ≈ $", S_star_perpetual, ")"
    PRINT "  • S*(T): $", S_star_final, " (expected = K = $100)"
    PRINT "  • Perpetual S*: $", S_star_perpetual
    
    IF ABS(S_star_final - K) < 1.0:
        PRINT "  ✅ PASS: Boundary approaches strike at expiry"
    
    // Test 3: Compare American vs European Greeks
    PRINT "\n📊 Test 3: American vs European Greeks"
    S = 90  // ITM put
    T = 0.25  // 3 months
    
    am_greeks = american_greeks(S, K, r, sigma, T, 500, 1.0, 0.5, 1.0/365)
    eu_greeks = black_scholes_greeks(S, K, r, sigma, T)
    
    PRINT "  • American delta: ", am_greeks['delta']
    PRINT "  • European delta: ", eu_greeks['delta']
    PRINT "  • Delta difference: ", ABS(am_greeks['delta'] - eu_greeks['delta'])
    
    PRINT "  • American gamma: ", am_greeks['gamma']
    PRINT "  • European gamma: ", eu_greeks['gamma']
    PRINT "  • Gamma difference: ", ABS(am_greeks['gamma'] - eu_greeks['gamma'])
    
    PRINT "\n═══ Test Suite Complete ═══\n"
    
    // Generate comprehensive plot data
    plot_data = plot_greeks_comparison_data(K, r, sigma, T, 70, 130, 50, 500)
    
    RETURN plot_data
END FUNCTION
```

**Requirements implementation:**

**(a) Finite-difference Greeks:**
- ✅ Δ = [V(S+h) - V(S-h)]/(2h)
- ✅ Γ = [V(S+h) - 2V(S) + V(S-h)]/h²
- ✅ Θ = [V(T-dt) - V(T)]/dt

**(b) Compare to European Greeks:**
- ✅ Black-Scholes formulas for European options
- ✅ Side-by-side comparison plots

**(c) Extract boundary from tree:**
- ✅ Find highest S where early exercise occurs at each time
- ✅ Track boundary evolution over time

**(d) 2×2 subplot visualization:**
- ✅ Delta comparison
- ✅ Gamma comparison  
- ✅ S*(t) evolution
- ✅ V(S) at final time

---

<a id="exercise-13-32"></a>
### Exercise 13.32 (Coding: LSM for Bermudan Options)

**Implement the Longstaff-Schwartz method for Bermudan options with educational structure.**

> 💡 **Key Intuition**: LSM is like "learning from experience" - we use regression to estimate the continuation value based on what we've seen in similar situations. It's a clever way to handle the curse of dimensionality in Monte Carlo methods.

**Pseudo-code Implementation:**

```pseudo
FUNCTION lsm_bermudan_put(S0, K, r, sigma, T, exercise_dates, n_paths, basis, seed)
    /*
    Price Bermudan put using Longstaff-Schwartz Monte Carlo.
    
    Parameters:
    - S0: Initial stock price
    - K: Strike price
    - r, sigma: Risk-free rate, volatility
    - T: Maturity
    - exercise_dates: Times when exercise is allowed
    - n_paths: Number of simulation paths
    - basis: 'laguerre', 'polynomial', 'power'
    - seed: Random seed
    
    Returns:
    - value: Option value
    - std_error: Standard error of estimate
    - diagnostics: Exercise statistics and regression quality
    */
    
    // Step 1: Generate stock price paths
    // Pseudocode helper: CREATE_ARRAY(n, v) returns an n-element array filled with v
    // (e.g., np.full(n, v) in NumPy). CREATE_2D_ARRAY analogous.
    //
    // Time-axis alignment: S_paths[:, k] = S(exercise_dates[k]) for k = 0..n_steps-1.
    // The simulator handles BOTH cases:
    //   (a) exercise_dates[0] == 0  → S_paths[:, 0] = S0 directly.
    //   (b) exercise_dates[0] > 0   → advance one GBM step from t=0 to
    //       exercise_dates[0] using dt0 = exercise_dates[0], so S_paths[:, 0]
    //       is S at exercise_dates[0] (NOT S0). This handles the sparse case
    //       like exercise_dates = [0.5, 1.0] correctly.
    // Subsequent steps use the non-uniform increment
    //   Δt_k = exercise_dates[k] − exercise_dates[k−1].
    SET_RANDOM_SEED(seed)
    n_steps = LENGTH(exercise_dates)

    S_paths = CREATE_2D_ARRAY(n_paths, n_steps)

    // Initial step: t=0 → exercise_dates[0]
    IF exercise_dates[0] > 0:
        dt0 = exercise_dates[0]
        Z0 = GENERATE_STANDARD_NORMAL(n_paths)
        S_paths[:, 0] = S0 * EXP((r - 0.5*sigma^2)*dt0 + sigma*SQRT(dt0)*Z0)
    ELSE:
        S_paths[:, 0] = S0  // exercise_dates[0] == 0; no advance needed
    END IF

    Z = GENERATE_STANDARD_NORMAL(n_paths, n_steps-1)

    FOR t = 1 TO n_steps-1:
        dt_t = exercise_dates[t] - exercise_dates[t-1]
        S_paths[:, t] = S_paths[:, t-1] * EXP((r - 0.5*sigma^2)*dt_t
                                              + sigma*SQRT(dt_t)*Z[:, t-1])
    END FOR

    // Step 2: Initialize cashflows with TERMINAL payoff and set default
    //         exercise time to the final exercise date.
    // CRITICAL: without this, the backward loop regresses against an all-zero
    // cashflow array and forces exercise one step before expiry on every ITM
    // path — the LSM result is then systematically wrong.
    cashflows = MAX(K - S_paths[:, n_steps-1], 0)
    exercised = CREATE_BOOL_ARRAY(n_paths, FALSE)
    exercise_times = CREATE_ARRAY(n_paths, n_steps-1)  // Default to final exercise date
    
    // Step 3: Backward induction with regression
    // Per-date diagnostics are appended in REVERSE chronological order (since the
    // loop runs t = n_steps-2 DOWNTO 0); we REVERSE the lists before returning so
    // index 0 of each list corresponds to the earliest exercise date.
    R2_by_date = []
    n_itm_by_date = []
    exercise_rate_by_date = []
    
    FOR t = n_steps-2 DOWNTO 0:  // From second-to-last to first exercise date
        
        // Find ITM paths at time t
        alive_mask = NOT(exercised)
        itm_mask = AND(alive_mask, S_paths[:, t] < K)
        n_itm = SUM(itm_mask)
        n_itm_by_date.append(n_itm)
        
        IF n_itm > 0:
            // Get ITM paths
            S_itm = S_paths[itm_mask, t]
            cashflows_itm = cashflows[itm_mask]
            
            // Discount cashflows to time t
            // Discount existing future cashflows back to time t
            discount_factor = exp(-r * (exercise_dates[exercise_times[itm_mask]] - exercise_dates[t]))
            discounted_cashflows = cashflows_itm * discount_factor
            
            // Prepare basis functions
            IF basis == 'laguerre':
                X = laguerre_basis(S_itm, K)
            ELSE IF basis == 'polynomial':
                X = polynomial_basis(S_itm, K)
            ELSE IF basis == 'power':
                X = power_basis(S_itm, K)
            ELSE:
                ERROR("Unknown basis: " + basis)
            
            // Fit regression
            IF X.shape[1] > 0 AND n_itm > X.shape[1]:
                reg = LinearRegression()
                reg.fit(X, discounted_cashflows)
                continuation_values = reg.predict(X)
                R2 = reg.score(X, discounted_cashflows)
            ELSE:
                continuation_values = MEAN(discounted_cashflows) * ONES(n_itm)
                R2 = 0.0
            
            R2_by_date.append(R2)
            
            // Exercise decision
            intrinsic_values = K - S_itm
            exercise_mask = intrinsic_values > continuation_values
            
            // Track per-date exercise rate: fraction of TOTAL paths (n_paths) that
            // chose to exercise at this exercise date. Denominator is n_paths so
            // rates across dates sum to ≤ 1 (the residual is paths that wait until
            // expiry or finish OTM). Using n_paths (not n_itm) matches the test
            // labels in test_lsm_bermudan(), which reports a single per-date rate.
            n_exercised_t = SUM(exercise_mask)
            exercise_rate_by_date.append(n_exercised_t / n_paths)
            
            // Update cashflows and exercise times
            cashflows[itm_mask] = WHERE(exercise_mask, intrinsic_values, cashflows_itm)
            exercise_times[itm_mask] = WHERE(exercise_mask, t, exercise_times[itm_mask])
            exercised[itm_mask] = WHERE(exercise_mask, TRUE, exercised[itm_mask])
        ELSE:
            R2_by_date.append(0.0)
            exercise_rate_by_date.append(0.0)
    
    // Step 4: Calculate option value
    // Step 4: Discount realized cashflows to present using their exercise dates
    discount_to_present = exp(-r * exercise_dates[exercise_times])
    option_values = cashflows * discount_to_present
    
    value = MEAN(option_values)
    std_error = STD(option_values) / sqrt(n_paths)
    
    // Reverse per-date diagnostics so index 0 is the EARLIEST exercise date.
    REVERSE(R2_by_date)
    REVERSE(n_itm_by_date)
    REVERSE(exercise_rate_by_date)
    
    diagnostics = {
        'exercise_times': exercise_times,
        'R2_by_date': R2_by_date,
        'n_itm_by_date': n_itm_by_date,
        'exercise_rate_by_date': exercise_rate_by_date
    }
    
    RETURN value, std_error, diagnostics
END FUNCTION
```

**Key Implementation Details:**

**Step 1: Path Generation**
- **Geometric Brownian Motion**: S_{t+dt} = S_t * exp((r-σ²/2)dt + σ√dt*Z)
- **Multiple paths**: Simulate n_paths independent stock price paths
- **Exercise dates**: Only consider exercise at specified times

**Step 2: Backward Induction**
- **Start from final exercise date**: Work backward through time
- **ITM paths only**: Only consider paths where S < K (in-the-money for puts)
- **Regression**: Use basis functions to estimate continuation value

**Step 3: Basis Functions**

(See the canonical implementations of `laguerre_basis`, `polynomial_basis`,
and `power_basis` in the Helper Functions block below — they are written
element-wise over `n_points` for clarity and avoid duplicating the same
formulas in two slightly different forms.)

**Step 4: Exercise Decision**
- **Continuation value**: Estimated using regression
- **Intrinsic value**: K - S for puts
- **Exercise when**: Intrinsic > Continuation
- **Update cashflows**: Record exercise decisions

> 🎯 **Educational Insight**: The regression step is the key innovation. Instead of trying to solve the complex optimal stopping problem directly, we use machine learning to estimate the continuation value based on historical data.

> 📊 **Practical Application**: LSM is the method of choice for complex path-dependent options where traditional methods fail. The regression approach makes it possible to handle high-dimensional problems that would be intractable with other methods.

```pseudo
// ═══════════════════════════════════════════════════════════
// Helper Functions for LSM
// ═══════════════════════════════════════════════════════════

FUNCTION laguerre_basis(S_values, K)
    /*
    Laguerre polynomial basis functions (order 0-3) with e^{-x} weighting.

    Note: We use e^{-x} weighting for simplicity. Longstaff-Schwartz (2001)
    originally used e^{-x/2} weighting (which is the L^2(R+) orthogonality
    convention for weighted Laguerre polynomials). Either choice produces a
    valid basis for the LSM regression; the regression coefficients absorb
    the difference. Pick one and stay consistent.

    These orthogonal polynomials work well for option pricing because they
    naturally capture the exponential decay of payoffs in S.

    Formula: L_n(x) computed directly
    L_0(x) = e^{-x}
    L_1(x) = (1-x)e^{-x}
    L_2(x) = (1-2x+x²/2)e^{-x}
    L_3(x) = (1-3x+3x²/2-x³/6)e^{-x}
    */
    
    n_points = LENGTH(S_values)
    basis_matrix = CREATE_2D_ARRAY(n_points, 4)  // 4 basis functions
    
    FOR i = 0 TO n_points-1:
        x = S_values[i] / K  // Normalize by strike
        
        // Compute Laguerre polynomials
        L0 = EXP(-x)
        L1 = (1 - x) * EXP(-x)
        L2 = (1 - 2*x + x^2/2) * EXP(-x)
        L3 = (1 - 3*x + 3*x^2/2 - x^3/6) * EXP(-x)
        
        basis_matrix[i][0] = L0
        basis_matrix[i][1] = L1
        basis_matrix[i][2] = L2
        basis_matrix[i][3] = L3
    END FOR
    
    RETURN basis_matrix
END FUNCTION

FUNCTION polynomial_basis(S_values, K)
    /*
    Standard polynomial basis functions (1, x, x², x³).
    Simple but can have numerical stability issues.
    */
    
    n_points = LENGTH(S_values)
    basis_matrix = CREATE_2D_ARRAY(n_points, 4)
    
    FOR i = 0 TO n_points-1:
        x = S_values[i] / K  // Normalize
        
        basis_matrix[i][0] = 1
        basis_matrix[i][1] = x
        basis_matrix[i][2] = x^2
        basis_matrix[i][3] = x^3
    END FOR
    
    RETURN basis_matrix
END FUNCTION

FUNCTION power_basis(S_values, K)
    /*
    Power basis including negative powers (1, x, 1/x, x²).
    Good fit for deep ITM options where behavior changes rapidly.

    Note: GBM with S0 > 0 keeps x = S/K strictly positive on every path,
    so 1/x is well-defined. We still apply a tiny floor `eps` defensively
    in case a path is fed in that legitimately touches zero (e.g. a
    different SDE or absorbed dynamics).
    */

    n_points = LENGTH(S_values)
    basis_matrix = CREATE_2D_ARRAY(n_points, 4)
    eps = 1e-6  // floor to prevent division by zero

    FOR i = 0 TO n_points-1:
        x = S_values[i] / K

        basis_matrix[i][0] = 1
        basis_matrix[i][1] = x
        basis_matrix[i][2] = 1 / MAX(x, eps)  // guarded reciprocal
        basis_matrix[i][3] = x^2
    END FOR

    RETURN basis_matrix
END FUNCTION

// ═══════════════════════════════════════════════════════════
// Convergence Analysis
// ═══════════════════════════════════════════════════════════
//
// Note: per-date diagnostics (n_itm_by_date, R2_by_date, exercise_rate_by_date)
// are produced inline by `lsm_bermudan_put` above, since the regression
// statistics and exercise decisions are computed there during backward
// induction. A separate `lsm_diagnostics(S_paths, cashflows, ...)`
// post-processor would have to RECONSTRUCT the regression-based continuation
// values from S_paths and final cashflows, which is statistically unsound
// (compares intrinsic against realized future cashflows, not against the
// regression-predicted continuation value). We therefore expose the
// diagnostics directly from `lsm_bermudan_put` and omit a standalone
// `lsm_diagnostics` function.

FUNCTION compare_path_counts(S0, K, r, sigma, T, exercise_dates, path_counts)
    /*
    Study LSM convergence as number of paths increases.
    
    LSM convergence follows two regimes:
    1. Regression error (dominant for small n_paths)
    2. Monte Carlo error (√n convergence for large n_paths)
    */
    
    n_tests = LENGTH(path_counts)
    values = CREATE_ARRAY(n_tests)
    std_errors = CREATE_ARRAY(n_tests)
    
    PRINT "═══ LSM Convergence Study ═══\n"
    PRINT "Running LSM with varying path counts...\n"
    
    FOR i = 0 TO n_tests-1:
        n_paths = path_counts[i]
        
        PRINT "Testing with ", n_paths, " paths..."
        value, std_error, diag = lsm_bermudan_put(S0, K, r, sigma, T, exercise_dates, 
                                                   n_paths, 'laguerre', 42)
        
        values[i] = value
        std_errors[i] = std_error
        
        PRINT "  • Value: $", value, " ± $", std_error
        PRINT "  • 95% CI: [$", value - 1.96*std_error, ", $", value + 1.96*std_error, "]"
    END FOR
    
    // Analyze convergence rate
    PRINT "\n═══ Convergence Analysis ═══"
    IF n_tests >= 2:
        // Check if std_error ∝ 1/√n
        ratio1 = std_errors[0] / std_errors[n_tests-1]
        ratio2 = SQRT(path_counts[n_tests-1] / path_counts[0])
        
        PRINT "  • Error ratio (first/last): ", ratio1
        PRINT "  • Expected √n ratio: ", ratio2
        PRINT "  • Match quality: ", ABS(ratio1 - ratio2) / ratio2 * 100, "%"
        
        IF ABS(ratio1 - ratio2) / ratio2 < 0.2:
            PRINT "  ✅ PASS: Convergence follows √n law"
        ELSE:
            PRINT "  ⚠️  WARNING: Convergence deviates from √n (may need more paths)"
        END IF
    END IF
    
    // Generate plot data
    plot_data = {
        'path_counts': path_counts,
        'values': values,
        'std_errors': std_errors,
        'upper_ci': ELEMENT_WISE_ADD(values, ELEMENT_WISE_MULT(std_errors, 1.96)),
        'lower_ci': ELEMENT_WISE_SUB(values, ELEMENT_WISE_MULT(std_errors, 1.96))
    }
    
    RETURN plot_data
END FUNCTION

// ═══════════════════════════════════════════════════════════
// Comprehensive Test Suite
// ═══════════════════════════════════════════════════════════

FUNCTION test_lsm_bermudan()
    /*
    Comprehensive test suite for LSM implementation.
    
    Tests:
    1. Bermudan ≈ American (frequent exercise dates)
    2. Bermudan → European (sparse exercise dates)
    3. Diagnostics quality
    4. Convergence study
    */
    
    PRINT "═══════════════════════════════════════"
    PRINT "  LSM Bermudan Put: Test Suite"
    PRINT "═══════════════════════════════════════\n"
    
    // Test 1: Bermudan ≈ American
    PRINT "📊 Test 1: Bermudan ≈ American (frequent exercise)\n"
    
    exercise_dates_frequent = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
    V_berm, se, diag = lsm_bermudan_put(100, 100, 0.05, 0.30, 1.0, 
                                        exercise_dates_frequent, 50000, 'laguerre', 42)
    
    // Compare to American binomial
    V_am_tree, _ = american_put_binomial(100, 100, 0.05, 0.30, 1.0, 500, 'put')
    difference = ABS(V_berm - V_am_tree)
    
    PRINT "  • Bermudan value: $", V_berm, " ± $", se
    PRINT "  • American value (tree): $", V_am_tree
    PRINT "  • Difference: $", difference, " (", difference/V_am_tree*100, "%)"
    
    IF difference / V_am_tree < 0.02:  // Within 2%
        PRINT "  ✅ PASS: Bermudan ≈ American for frequent exercise"
    ELSE:
        PRINT "  ⚠️  WARNING: Larger difference than expected"
    END IF
    
    // Test 2: Bermudan → European
    PRINT "\n📊 Test 2: Bermudan → European (sparse exercise)\n"
    
    exercise_dates_sparse = [0.5, 1.0]  // Only 2 dates
    V_berm_sparse, se_sparse, _ = lsm_bermudan_put(100, 100, 0.05, 0.30, 1.0,
                                                    exercise_dates_sparse, 50000, 'laguerre', 42)
    V_eur = black_scholes_put(100, 100, 0.05, 0.30, 1.0)
    
    PRINT "  • Sparse Bermudan: $", V_berm_sparse, " ± $", se_sparse
    PRINT "  • European (BS): $", V_eur
    PRINT "  • American (tree): $", V_am_tree
    PRINT "  • Ordering check: ", V_eur, " ≤ ", V_berm_sparse, " ≤ ", V_am_tree
    
    IF V_eur <= V_berm_sparse AND V_berm_sparse <= V_am_tree:
        PRINT "  ✅ PASS: Value hierarchy holds"
    ELSE:
        PRINT "  ❌ FAIL: Value hierarchy violated!"
    END IF
    
    // Test 3: Diagnostics
    PRINT "\n📊 Test 3: Regression Diagnostics\n"
    
    PRINT "  R² values by date:"
    FOR i = 0 TO LENGTH(diag['R2_by_date'])-1:
        PRINT "    Date ", i, ": R²=", diag['R2_by_date'][i], 
              ", ITM paths=", diag['n_itm_by_date'][i],
              ", Exercise rate=", diag['exercise_rate_by_date'][i]*100, "%"
    END FOR
    
    // Chapter convention: every per-date R² should sit in (0.5, 0.99).
    // We follow the chapter's TEST CODE (Ex 13.32, Test 3) which uses
    //   assert all(diag['R2_by_date'] > 0.5)
    //   assert all(diag['R2_by_date'] < 0.99)
    // The chapter prose elsewhere mentions "R² in 0.5–0.9" as a rough rule of
    // thumb; we keep < 0.99 here to match the actual chapter assertion.
    // R² < 0.5 → basis is too sparse / not capturing the conditional mean.
    // R² > 0.99 → likely overfitting; either too many basis functions for
    //              the ITM-path count, or a numerical degeneracy.
    min_R2 = MIN(diag['R2_by_date'])
    max_R2 = MAX(diag['R2_by_date'])
    IF min_R2 > 0.5 AND max_R2 < 0.99:
        PRINT "  ✅ PASS: R² in (0.5, 0.99) at every date (min=", min_R2,
              ", max=", max_R2, ")"
    ELSE:
        PRINT "  ⚠️  WARNING: R² outside (0.5, 0.99) at some date (min=", min_R2,
              ", max=", max_R2, ")"
    END IF
    
    // Test 4: Convergence
    PRINT "\n📊 Test 4: Convergence Study\n"
    
    path_counts = [1000, 5000, 10000, 50000]
    convergence_data = compare_path_counts(100, 100, 0.05, 0.30, 1.0,
                                          exercise_dates_frequent, path_counts)
    
    PRINT "\n═══════════════════════════════════════"
    PRINT "  Test Suite Complete"
    PRINT "═══════════════════════════════════════\n"
    
    RETURN {
        'V_berm': V_berm,
        'V_am': V_am_tree,
        'V_eur': V_eur,
        'diagnostics': diag,
        'convergence': convergence_data
    }
END FUNCTION
```

**Requirements Implementation Summary:**

**(a) Path simulation:**
- ✅ GBM: S_{t+dt} = S_t exp((r-σ²/2)dt + σ√dt·Z)
- ✅ Multiple exercise dates (configurable array)
- ✅ Configurable number of paths
- ✅ Reproducible results (fixed random seed)

**(b) Backward induction with regression:**
- ✅ Regression at each exercise date (using chosen basis)
- ✅ Exercise decision: intrinsic > continuation
- ✅ Discounted cashflow tracking
- ✅ ITM-only regression (efficiency)

**(c) Basis function choices:**
- ✅ **Laguerre polynomials** (L₀, L₁, L₂, L₃) - **RECOMMENDED**
- ✅ **Polynomial basis** (1, S, S², S³) - simple but less stable
- ✅ **Power basis** (1, S, 1/S, S²) - good for deep ITM

**(d) Diagnostics tracking:**
- ✅ Number of ITM paths at each date
- ✅ R² values for regression quality assessment
- ✅ Mean continuation values by date
- ✅ Exercise rate statistics

**(e) Standard error calculation:**
- ✅ SE = std(cashflows)/√n_paths
- ✅ 95% confidence intervals
- ✅ Convergence studies with varying path counts
- ✅ √n convergence verification

**Test Cases Validation:**
- ✅ Bermudan ≈ American (frequent exercise, <2% difference)
- ✅ Bermudan → European (sparse exercise, value hierarchy)
- ✅ Regression quality (R² > 0.7 indicates good fit)
- ✅ Convergence study (error ∝ 1/√n for large n)

---

## 🎓 Key Takeaways from Part E

**Coding Exercise Summaries:**

1. **Exercise 13.29 (CRR Binomial)**:
   - **Core concept**: Backward induction with early exercise checks
   - **Key insight**: Richardson extrapolation improves O(1/n) → O(1/n²)
   - **Real-world use**: Trading desk workhorse for American options
   
2. **Exercise 13.30 (Perpetual Put)**:
   - **Core concept**: Closed-form solution via power-law ansatz
   - **Key insight**: S* = βK/(β-1) with β = -2r/σ²
   - **Real-world use**: Approximation for very long-dated options
   
3. **Exercise 13.31 (Greeks & Boundaries)**:
   - **Core concept**: Finite-difference Greeks with boundary extraction
   - **Key insight**: Gamma "explodes" near exercise boundary
   - **Real-world use**: Risk management and hedging strategies
   
4. **Exercise 13.32 (LSM for Bermudan)**:
   - **Core concept**: Regression-based optimal stopping
   - **Key insight**: Laguerre basis outperforms polynomials
   - **Real-world use**: Path-dependent and high-dimensional options

**Implementation Best Practices:**

✅ **Always test thoroughly** - Small bugs cost millions in trading
✅ **Use Richardson extrapolation** - Free accuracy improvement
✅ **Monitor R² in LSM** - Low R² indicates poor regression fit
✅ **Check boundary conditions** - Mathematical consistency is critical
✅ **Validate against known examples** - American call = European (no dividends)

**Common Pitfalls to Avoid:**

⚠️ **Binomial oscillations** - Use Richardson or increase n
⚠️ **Gamma instability** - Use smaller h or smoother methods near boundary
⚠️ **LSM basis choice** - Always try Laguerre first (best for options)
⚠️ **Too few paths** - LSM needs 10,000+ paths for stability
⚠️ **Ignoring diagnostics** - R², ITM counts, exercise rates reveal problems

> 📚 **For Further Study**: These pseudo-code implementations can be translated into any language. For production systems, consider:
> - **C++**: Speed for high-frequency pricing
> - **Python**: Rapid prototyping and research
> - **R**: Statistical analysis and backtesting
> - **Julia**: Best of both worlds (speed + ease)

---

## References

- Longstaff, F. A. & Schwartz, E. S. (2001), *Valuing American Options by
  Simulation: A Simple Least-Squares Approach*, Review of Financial Studies
  14(1), 113-147 — the LSM algorithm, basis-function choice, and original
  e^{-x/2} weighting for Laguerre.
- Cox, J. C., Ross, S. A. & Rubinstein, M. (1979), *Option Pricing: A Simplified
  Approach*, Journal of Financial Economics 7(3), 229-263 — the CRR binomial
  tree and risk-neutral up/down/probability parameters used in Exercise 13.29.
- Wilmott, P., Howison, S. & Dewynne, J. (1995), *The Mathematics of Financial
  Derivatives*, Cambridge University Press, Chapter 7 — perpetual American put
  closed form and finite-difference / smooth-pasting machinery for
  Exercise 13.30.
- Glasserman, P. (2003), *Monte Carlo Methods in Financial Engineering*,
  Springer, §8.6 — regression-based methods for American/Bermudan options,
  convergence diagnostics, and basis selection.
- Hull, J. C., *Options, Futures, and Other Derivatives* (10th ed.),
  Chapter 21 — binomial trees for American options, early-exercise boundary,
  and Greek computation by finite differences.

---

**End of Part E: Coding Projects**
