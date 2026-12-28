# Chapter 15 Solutions: Risk-Neutral Pricing and Fundamental Theorems (Part C)

**📖 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)**

## Solution File Organization
- **[Part A: Exercises 15.1-15.11 →](ch15_solutions_a.md)** (Arbitrage Detection through First FTAP)
- **[Part B: Exercises 15.12-15.19 →](ch15_solutions_b.md)** (Risk-Neutral Pricing through Practice)
- **[Part C: Exercises 15.20-15.23 →](ch15_solutions_c.md)** (This file - Coding and Capstone Exercises)

## Navigation
**Back to Chapter**: [Chapter 15: Risk-Neutral Pricing and Fundamental Theorems →](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md)
**Chapter Outline**: [Complete Chapter Outline →](../chapters/CHAPTER_OUTLINE.md)

---
## Quick Navigation

Jump to exercise:
- [Exercise 15.20: Enhanced Parity Scanner with Diagnostics](#exercise-15-20)
- [Exercise 15.21: Incomplete Market Pricer with Bounds](#exercise-15-21)
- [Exercise 15.22: Martingale Diagnostic for Monte Carlo](#exercise-15-22)
- [Exercise 15.23: Variance Swap End-to-End Pricing](#exercise-15-23)

---



## Section 15.6: Practice and Reality—Validation & Model Selection (Coding)

### 📘 About These Coding Exercises

**What makes these different:**
These four exercises transform theoretical knowledge into practical implementation skills. Unlike traditional coding exercises that provide language-specific implementations, we use **pedagogical pseudocode** that:

- ✅ Focuses on algorithmic thinking, not syntax
- ✅ Works in any programming language (Python, Julia, R, C++, MATLAB)
- ✅ Emphasizes logic flow and design patterns
- ✅ Teaches computational finance concepts, not programming tricks

**How to use these solutions:**
1. **Read the intuition first** - Understand *why* the algorithm exists
2. **Study the architecture** - See how components fit together
3. **Follow the pseudocode** - Translate to your preferred language
4. **Work through examples** - Verify your understanding
5. **Check complexity** - Understand performance characteristics

**Translation tip:** The pseudocode translates naturally:
- Pseudocode `FUNCTION` → Python `def`, Julia `function`, C++ `function`
- Pseudocode `FOR...END FOR` → Python `for...`, Julia `for...end`, C++ `for {...}`
- Pseudocode `←` (assignment) → `=` in most languages

---

### Pseudocode Conventions Used

**Control Structures:**
```
IF condition THEN
    action
ELSE IF condition THEN
    action
ELSE
    action
END IF

FOR variable FROM start TO end DO
    action
END FOR

WHILE condition DO
    action
END WHILE
```

**Functions:**
```
FUNCTION function_name(parameter1, parameter2)
    // Function body with inline comments
    RETURN value
END FUNCTION
```

**Data Structures:**
```
ARRAY: array_name[size]
LIST: list_name = [element1, element2, ...]
DICTIONARY: dict_name = {key1: value1, key2: value2}
```

**Mathematical Operations:**
```
x ← value               // Assignment
x = expression          // Equality check
exp(x)                  // Exponential e^x
sqrt(x)                 // Square root √x
abs(x)                  // Absolute value |x|
log(x)                  // Natural logarithm ln(x)
```

**Comments:**
```
// Single-line comment
/* Multi-line
   comment */
```

---

<a id="exercise-15-20"></a>
### Exercise 15.20: Enhanced Parity Scanner with Diagnostics

**⏱️ Estimated Time:** 2-3 hours  
**🎯 Difficulty:** ⭐⭐⭐⭐☆ (Advanced)

#### 🎯 Learning Objectives
By completing this exercise, you will:
- Master production-quality arbitrage detection algorithms
- Understand the gap between theoretical and practical arbitrage
- Design multi-stage data processing pipelines
- Implement robust validation and error handling
- Apply cost-benefit analysis to trading decisions

### 💡 Intuition

Put-call parity should hold exactly in frictionless markets: `C - P = S·e^(-qT) - K·e^(-rT)`. In reality, transaction costs, bid-ask spreads, and financing constraints create small deviations. Most "violations" disappear when you account for execution costs. A production-quality scanner must:

1. **Measure precisely:** Use bid/ask prices, not just midpoints
2. **Cost accurately:** Include spreads, execution fees, financing, and operational complexity
3. **Filter aggressively:** Remove illiquid options where spreads are wide
4. **Rank intelligently:** Prioritize by risk-adjusted profitability

**Real-world context:** Professional arbitrage desks run these scanners continuously. Actionable violations are rare (perhaps 0.1-1% of options), fleeting (seconds to minutes), and small (2-5 basis points after costs). The scanner's value is in systematic monitoring, not "get rich quick" opportunities.

---

### 🏗️ System Architecture

```
                    ┌─────────────────┐
                    │  Option Chain   │
                    │  Market Data    │
                    │  (S, K, T, bids │
                    │   asks, volume) │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │  Data Validator │
                    │  • No missing   │
                    │  • Positive     │
                    │  • Bid < Ask    │
                    │  • Intrinsic OK │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼────────┐    │    ┌────────▼────────┐
     │  Theoretical    │    │    │  Market Parity  │
     │  Parity (Theory)│    │    │  (bid/mid/ask)  │
     │  S·e^(-qT) -    │    │    │  C_mid - P_mid  │
     │  K·e^(-rT)      │    │    │  C_bid - P_ask  │
     └────────┬────────┘    │    └────────┬────────┘
              │             │             │
              └──────┬──────┴─────┬───────┘
                     │            │
            ┌────────▼────────────▼──────┐
            │   Cost Estimator           │
            │   • Option spreads         │
            │   • Stock execution        │
            │   • Financing (r_borrow)   │
            │   • Dividend uncertainty   │
            └────────┬───────────────────┘
                     │
            ┌────────▼───────────────────┐
            │   Violation Detector       │
            │   |Theory - Market| > α·Cost? │
            │   • RED: 5×cost              │
            │   • YELLOW: 3×cost           │
            │   • GREEN: 2×cost            │
            └────────┬───────────────────┘
                     │
            ┌────────▼───────────────────┐
            │   Trade Recommender        │
            │   • Filter liquidity       │
            │   • Determine direction    │
            │   • Estimate P&L           │
            │   • Rank by Sharpe         │
            └────────────────────────────┘
```

**Design Rationale:**
- **Validation first:** Garbage in = garbage out; clean data before analysis
- **Separate theory vs market:** Isolate model assumptions from observations
- **Cost as threshold:** Relative (not absolute) criteria adapt to option size
- **Liquidity gates:** Only recommend tradeable opportunities

---

### 📐 Mathematical Foundations

**Put-Call Parity (continuous dividends):**
```
C - P = F₀ where F₀ = S·e^(-qT) - K·e^(-rT)
```

**Where:**
- C = call price, P = put price
- S = spot price, K = strike
- r = risk-free rate (continuous)
- q = dividend yield (continuous)
- T = time to maturity (years)

**Bid-Ask Scenarios:**

| Scenario | Call Price | Put Price | Interpretation |
|----------|-----------|-----------|----------------|
| Mid | C_mid | P_mid | Theoretical "fair" level |
| Long synthetic (worst-case execution) | C_ask | P_bid | Buy call at ask, sell put at bid |
| Short synthetic (worst-case execution) | C_bid | P_ask | Sell call at bid, buy put at ask |

**Violation Metric:**
```
Violation = |Market_Parity - Theoretical_Parity|
```

**Actionability Criterion:**
```
Is_Actionable = (Violation > α · Total_Costs)
where α = safety multiplier (typically 2-5)
```

**Why α > 1?**
- α = 1: Break-even threshold (no profit)
- α = 2: Conservative (2× safety margin)
- α = 5: Ultra-conservative (only slam-dunk violations)

---

### 🔨 Pseudocode Implementation

**Algorithm 1: Main Parity Scanner Pipeline**

```pseudocode
FUNCTION run_parity_scanner(option_chain, parameters)
    /*
    Purpose: Complete put-call parity arbitrage analysis
    
    Inputs:
        option_chain: Array of option quotes, each with:
            - K (strike), T (expiry in years), S (spot)
            - C_bid, C_ask, P_bid, P_ask
            - r (risk-free rate), q (dividend yield)
            - volume, open_interest (liquidity metrics)
        
        parameters: {
            spread_bps: Bid-ask cost in basis points (default: 2.0)
            stock_fee_bps: Stock execution cost in bps (default: 1.0)
            financing_spread_bps: Funding spread over r (default: 5.0)
            threshold_multiplier: α for actionability (default: 2.0)
            min_volume: Minimum daily volume (default: 100)
            min_open_interest: Minimum open interest (default: 500)
        }
    
    Outputs:
        results: {
            violations_found: Integer count
            violations_by_severity: {red: N, yellow: M, green: K}
            recommendations: List of top 5 trade opportunities
            summary_statistics: {avg_violation, max_violation, ...}
        }
    
    Time Complexity: O(N) where N = length(option_chain)
    Space Complexity: O(N) for processed data
    */
    
    // Stage 1: Validate and clean input data
    // validate_option_chain returns {valid_options, invalid_count, invalid_reasons}
    validation_result ← validate_option_chain(option_chain)
    validated_data ← validation_result.valid_options
    
    IF length(validated_data) = 0 THEN
        RETURN {error: "No valid options after filtering", recommendations: []}
    END IF
    
    // Stage 2: Compute theoretical parity for each option
    FOR each option in validated_data DO
        option.theoretical_parity ← compute_theoretical_parity(
            option.S, option.K, option.r, option.q, option.T
        )
    END FOR
    
    // Stage 3: Compute market parity (three pricing scenarios)
    FOR each option in validated_data DO
        // Mid prices (baseline estimate)
        option.C_mid ← (option.C_bid + option.C_ask) / 2
        option.P_mid ← (option.P_bid + option.P_ask) / 2
        option.market_parity_mid ← option.C_mid - option.P_mid
        
        // Short synthetic worst-case (sell C at bid, buy P at ask)
        option.market_parity_short_worst ← option.C_bid - option.P_ask
        
        // Long synthetic worst-case (buy C at ask, sell P at bid)
        option.market_parity_long_worst ← option.C_ask - option.P_bid
    END FOR
    
    // Stage 4: Estimate all-in transaction costs
    FOR each option in validated_data DO
        option.total_costs ← estimate_transaction_costs(
            option, 
            parameters.spread_bps, 
            parameters.stock_fee_bps, 
            parameters.financing_spread_bps
        )
    END FOR
    
    // Stage 5: Detect and classify violations
    violations ← empty list
    severity_counts ← {red: 0, yellow: 0, green: 0}
    
    FOR each option in validated_data DO
        violation_size ← abs(option.theoretical_parity - option.market_parity_mid)
        threshold ← parameters.threshold_multiplier * option.total_costs
        
        IF violation_size > threshold THEN
            // Classify by severity (higher multiplier = higher confidence)
            IF violation_size > 5 * option.total_costs THEN
                severity ← "RED"          // Very high confidence
                severity_counts.red ← severity_counts.red + 1
            ELSE IF violation_size > 3 * option.total_costs THEN
                severity ← "YELLOW"       // Medium confidence
                severity_counts.yellow ← severity_counts.yellow + 1
            ELSE
                severity ← "GREEN"        // Low confidence
                severity_counts.green ← severity_counts.green + 1
            END IF
            
            violations.add({
                option: option,
                violation_size: violation_size,
                severity: severity,
                costs: option.total_costs,
                net_profit: violation_size - option.total_costs
            })
        END IF
    END FOR
    
    // Stage 6: Generate actionable trade recommendations
    recommendations ← generate_trade_recommendations(
        violations, 
        parameters.min_volume, 
        parameters.min_open_interest
    )
    
    // Stage 7: Compile summary statistics
    summary ← {
        total_options: length(validated_data),
        violations_found: length(violations),
        violations_by_severity: severity_counts,
        violation_rate: length(violations) / length(validated_data),
        avg_violation_size: mean([v.violation_size FOR v IN violations]),
        max_violation_size: max([v.violation_size FOR v IN violations]),
        total_potential_profit: sum([v.net_profit FOR v IN violations])
    }
    
    RETURN {
        violations: violations,
        recommendations: recommendations,
        summary: summary,
        validated_options: validated_data
    }
END FUNCTION
```

---

**Algorithm 2: Theoretical Parity Calculation**

```pseudocode
FUNCTION compute_theoretical_parity(S, K, r, q, T)
    /*
    Purpose: Calculate no-arbitrage put-call parity
    
    Formula: C - P = S·e^(-qT) - K·e^(-rT)
    
    Derivation:
    - Replicating portfolio: Long call + Short put = Long forward
    - Forward value: F₀ = S·e^(-qT) (dividend-adjusted spot)
    - Strike PV: K·e^(-rT) (present value of strike payment)
    - Parity: C - P = F₀ - PV(K)
    
    Inputs:
        S: Spot price (current stock price)
        K: Strike price
        r: Risk-free rate (continuous, annualized)
        q: Dividend yield (continuous, annualized)
        T: Time to maturity (years)
    
    Returns:
        parity: Float (can be positive or negative)
    
    Edge Cases:
        - T ≈ 0: parity ≈ max(S - K, 0) - max(K - S, 0) = S - K
        - S >> K: parity ≈ S (deep ITM call, OTM put ≈ 0)
        - S << K: parity ≈ -K·e^(-rT) (OTM call ≈ 0, deep ITM put)
        - q > r: parity can be negative (dividends exceed financing)
    
    Numerical Stability:
        - For small x, e^x ≈ 1 + x (first-order Taylor)
        - For T < 1/365 (< 1 day), use parity ≈ S - K directly
    */
    
    // Handle edge case: expiration today or past
    IF T ≤ 0 THEN
        RETURN S - K  // Intrinsic value only
    END IF
    
    // Forward value of stock (adjusted for dividends)
    discount_dividend ← exp(-q * T)
    stock_forward ← S * discount_dividend
    
    // Present value of strike (discounted at risk-free rate)
    discount_rate ← exp(-r * T)
    strike_pv ← K * discount_rate
    
    // Theoretical parity
    parity ← stock_forward - strike_pv
    
    RETURN parity
END FUNCTION
```

---

**Algorithm 3: Transaction Cost Estimation**

```pseudocode
FUNCTION estimate_transaction_costs(option, spread_bps, stock_fee_bps, financing_bps)
    /*
    Purpose: Quantify all costs of executing parity arbitrage
    
    Cost Components:
    1. Option bid-ask spreads (must cross spread to trade)
    2. Stock execution costs (brokerage + market impact)
    3. Financing spread (actual borrowing cost > theoretical r)
    4. Dividend uncertainty (ex-date timing risk)
    5. Operational costs (clearing, margining, monitoring)
    
    Inputs:
        option: Option data structure
        spread_bps: General bid-ask spread (basis points; unused — reserved
            for a future fallback when explicit option bid/ask quotes are
            unavailable, in which case spread would be modeled as
            spread_bps * mid)
        stock_fee_bps: Stock execution fee (basis points)
        financing_bps: Financing spread over r (basis points)
    
    Returns:
        total_costs: Float (in dollars per contract, or same units as prices)
    
    Notes:
        - All "_bps" parameters in basis points (1 bp = 0.01%)
        - Conversion: bps_value / 10000 = decimal fraction
        - Example: 5 bps = 0.0005 = 0.05%
    */
    
    // Component 1: Option bid-ask spreads (both call and put)
    // Cost of crossing the spread for both legs
    call_spread ← option.C_ask - option.C_bid
    put_spread ← option.P_ask - option.P_bid
    option_spread_cost ← call_spread + put_spread
    
    // Component 2: Stock execution costs
    // Proportional to stock price (bps of notional)
    stock_notional ← option.S  // One share per contract
    stock_cost ← stock_notional * (stock_fee_bps / 10000)
    
    // Component 3: Financing costs (borrowing stock or cash)
    // Spread over risk-free rate, prorated by time
    financing_cost ← stock_notional * (financing_bps / 10000) * option.T
    
    // Component 4: Dividend uncertainty
    // Fixed estimate per contract (or could be % of expected dividend)
    IF option.q > 0 THEN
        expected_dividend ← option.S * option.q * option.T
        dividend_uncertainty ← 0.05 * expected_dividend  // 5% uncertainty
    ELSE
        dividend_uncertainty ← 0
    END IF
    
    // Component 5: Operational overhead (fixed per trade)
    // Clearing fees, margin costs, monitoring
    operational_overhead ← 0.10  // Example: $0.10 per contract
    
    // Total all-in cost
    total_costs ← option_spread_cost + 
                  stock_cost + 
                  financing_cost + 
                  dividend_uncertainty + 
                  operational_overhead
    
    RETURN total_costs
END FUNCTION
```

---

**Algorithm 4: Trade Recommendation Generation**

```pseudocode
FUNCTION generate_trade_recommendations(violations, min_volume, min_open_interest)
    /*
    Purpose: Convert raw violations into ranked, actionable trade ideas
    
    Strategy Selection:
    - If theoretical > market: "Market underprices forward"
      → Trade: Buy synthetic (long C + short P), short stock
      → Intuition: Lock in cheap forward, deliver expensive stock
    
    - If market > theoretical: "Market overprices forward"
      → Trade: Sell synthetic (short C + long P), long stock
      → Intuition: Sell expensive forward, buy cheap stock
    
    Filters:
    - Liquidity: volume > min_volume AND open_interest > min_open_interest
    - Profitability: net_profit > 0 (after all costs)
    - Execution: bid-ask spreads reasonable (< 10% of option price)
    
    Ranking Criteria:
    - Primary: Expected P&L (higher is better)
    - Secondary: Severity (red > yellow > green)
    - Tertiary: Liquidity (higher volume/OI preferred)
    */
    
    recommendations ← empty list
    
    FOR each violation in violations DO
        option ← violation.option
        
        // Filter 1: Liquidity check
        IF option.volume < min_volume OR option.open_interest < min_open_interest THEN
            CONTINUE  // Skip illiquid options (can't execute)
        END IF
        
        // Filter 2: Reasonable bid-ask spread
        call_spread_pct ← (option.C_ask - option.C_bid) / option.C_mid
        put_spread_pct ← (option.P_ask - option.P_bid) / option.P_mid
        
        IF call_spread_pct > 0.10 OR put_spread_pct > 0.10 THEN
            CONTINUE  // Skip if spreads > 10% (too wide to trade)
        END IF
        
        // Determine trade direction
        IF option.theoretical_parity > option.market_parity_mid THEN
            // Market underprices forward
            direction ← "LONG SYNTHETIC + SHORT STOCK"
            explanation ← "Buy call, sell put at cheap prices; short stock at rich price"
            entry_parity ← option.market_parity_long_worst  // Worst case for long synthetic
        ELSE
            // Market overprices forward
            direction ← "SHORT SYNTHETIC + LONG STOCK"
            explanation ← "Sell call, buy put at rich prices; buy stock at cheap price"
            entry_parity ← option.market_parity_short_worst  // Worst case for short synthetic
        END IF
        
        // Estimate expected P&L (net of costs) using execution worst-case
        IF direction = "LONG SYNTHETIC + SHORT STOCK" THEN
            est_pnl ← option.theoretical_parity - entry_parity - violation.costs
        ELSE
            est_pnl ← (entry_parity - option.theoretical_parity) - violation.costs
        END IF
        
        // Estimate holding period return (annualized)
        IF option.T > 0 THEN
            annual_return ← est_pnl / (option.S + violation.costs) / option.T
        ELSE
            annual_return ← 0
        END IF
        
        // Only recommend if profitable
        IF est_pnl > 0 THEN
            recommendations.add({
                // Identification
                symbol: format_symbol(option.K, option.T),
                strike: option.K,
                expiry: option.T,
                expiry_date: T_to_date(option.T),  // Convert years to calendar date
                
                // Trade details
                direction: direction,
                explanation: explanation,
                
                // Economics
                theoretical_parity: option.theoretical_parity,
                market_parity: option.market_parity_mid,
                entry_parity: entry_parity,
                violation_size: violation.violation_size,
                transaction_costs: violation.costs,
                expected_pnl: est_pnl,
                annual_return_pct: annual_return * 100,
                
                // Risk
                risk_level: violation.severity,
                
                // Liquidity
                volume: option.volume,
                open_interest: option.open_interest,
                
                // Greeks (for hedging)
                call_delta: compute_delta(option, "call"),
                put_delta: compute_delta(option, "put"),
                net_delta: compute_delta(option, "call") - compute_delta(option, "put")
            })
        END IF
    END FOR
    
    // Sort recommendations by expected P&L (descending)
    recommendations.sort(key=expected_pnl, order=descending)
    
    // Return top 5 opportunities
    top_n ← min(5, length(recommendations))
    RETURN recommendations[0:top_n]
END FUNCTION
```

---

**Algorithm 5: Data Validation**

```pseudocode
FUNCTION validate_option_chain(raw_data)
    /*
    Purpose: Clean and validate market data before analysis
    
    Validation Checks:
    1. Completeness: All required fields present
    2. Positivity: Prices, spot, strike all > 0
    3. Bid-ask ordering: Bid ≤ Mid ≤ Ask (no crossed quotes)
    4. Intrinsic value: Option prices ≥ max(intrinsic - small tolerance, 0)
    5. Time validity: T > 0 (not expired)
    6. Rates sanity: r, q in reasonable range [-10%, +50%]
    
    Why Each Check Matters:
    - Completeness: Missing data → can't compute parity
    - Positivity: Negative prices are impossible (arbitrage)
    - Bid-ask ordering: Crossed quotes indicate stale/bad data
    - Intrinsic value: Can't trade below intrinsic (instant arbitrage)
    - Time validity: Expired options have no parity relationship
    - Rates sanity: Extreme rates indicate data errors
    
    Returns:
        valid_options: Filtered list of clean options
        invalid_count: Number of options removed
        invalid_reasons: Dictionary {reason: count}
    */
    
    valid_options ← empty list
    invalid_reasons ← empty dictionary
    
    FOR each option in raw_data DO
        is_valid ← TRUE
        failure_reason ← ""
        
        // Check 1: Required fields present
        required_fields ← ["K", "T", "S", "r", "q", 
                          "C_bid", "C_ask", "P_bid", "P_ask",
                          "volume", "open_interest"]
        
        FOR each field in required_fields DO
            IF field not in option OR option[field] is NULL THEN
                is_valid ← FALSE
                failure_reason ← "missing_field_" + field
                BREAK
            END IF
        END FOR
        
        IF NOT is_valid THEN
            invalid_reasons[failure_reason] ← invalid_reasons.get(failure_reason, 0) + 1
            CONTINUE
        END IF
        
        // Check 2: Positive prices
        IF option.S ≤ 0 OR option.K ≤ 0 THEN
            invalid_reasons["negative_price"] ← invalid_reasons.get("negative_price", 0) + 1
            CONTINUE
        END IF
        
        IF option.C_bid < 0 OR option.P_bid < 0 THEN
            invalid_reasons["negative_bid"] ← invalid_reasons.get("negative_bid", 0) + 1
            CONTINUE
        END IF
        
        // Check 3: Bid-ask ordering
        IF option.C_bid > option.C_ask THEN
            invalid_reasons["crossed_call_quotes"] ← invalid_reasons.get("crossed_call_quotes", 0) + 1
            CONTINUE
        END IF
        
        IF option.P_bid > option.P_ask THEN
            invalid_reasons["crossed_put_quotes"] ← invalid_reasons.get("crossed_put_quotes", 0) + 1
            CONTINUE
        END IF
        
        // Check 4: Intrinsic value bounds
        call_intrinsic ← max(option.S - option.K, 0)
        put_intrinsic ← max(option.K - option.S, 0)
        tolerance ← 0.10  // Allow 10¢ below intrinsic for rounding/timing
        
        IF option.C_bid < call_intrinsic - tolerance THEN
            invalid_reasons["call_below_intrinsic"] ← invalid_reasons.get("call_below_intrinsic", 0) + 1
            CONTINUE
        END IF
        
        IF option.P_bid < put_intrinsic - tolerance THEN
            invalid_reasons["put_below_intrinsic"] ← invalid_reasons.get("put_below_intrinsic", 0) + 1
            CONTINUE
        END IF
        
        // Check 5: Positive time to maturity
        IF option.T ≤ 0 THEN
            invalid_reasons["expired_or_invalid_T"] ← invalid_reasons.get("expired_or_invalid_T", 0) + 1
            CONTINUE
        END IF
        
        // Check 6: Rates sanity
        IF option.r < -0.10 OR option.r > 0.50 THEN
            invalid_reasons["unreasonable_rate"] ← invalid_reasons.get("unreasonable_rate", 0) + 1
            CONTINUE
        END IF
        
        IF option.q < -0.10 OR option.q > 0.50 THEN
            invalid_reasons["unreasonable_dividend"] ← invalid_reasons.get("unreasonable_dividend", 0) + 1
            CONTINUE
        END IF
        
        // All checks passed
        valid_options.add(option)
    END FOR
    
    // Summary logging
    total_options ← length(raw_data)
    valid_count ← length(valid_options)
    invalid_count ← total_options - valid_count
    
    LOG_INFO("Data validation: " + valid_count + " valid, " + 
             invalid_count + " invalid out of " + total_options + " total")
    
    FOR each reason in invalid_reasons DO
        LOG_INFO("  " + reason + ": " + invalid_reasons[reason] + " options")
    END FOR
    
    RETURN {
        valid_options: valid_options,
        invalid_count: invalid_count,
        invalid_reasons: invalid_reasons
    }
END FUNCTION
```

---

### 🎮 Complete Worked Example

**Input: Single Option from SPX Chain**

```
Raw Option Data:
{
    symbol: "SPX",
    K: 5850,
    T: 0.0822 years (30 days = 30/365),
    S: 5850.50,
    r: 0.0475 (4.75% risk-free rate),
    q: 0.021 (2.1% dividend yield),
    C_bid: 70.20, C_ask: 70.90, 
    P_bid: 62.80, P_ask: 63.50,
    volume: 15000,
    open_interest: 8000
}

Scanner Parameters:
{
    spread_bps: 2.0,
    stock_fee_bps: 1.0,
    financing_spread_bps: 5.0,
    threshold_multiplier: 2.0,
    min_volume: 100,
    min_open_interest: 500
}
```

**Step-by-Step Execution:**

**Step 1: Validate Data**
```
✓ All fields present: K, T, S, r, q, C_bid, C_ask, P_bid, P_ask, volume, open_interest
✓ Positive prices: S=5850.50 > 0, K=5850 > 0
✓ Positive options: C_bid=70.20 > 0, P_bid=62.80 > 0
✓ Bid-ask ordering:
    C_bid (70.20) < C_ask (70.90) ✓
    P_bid (62.80) < P_ask (63.50) ✓
✓ Intrinsic values:
    Call intrinsic = max(5850.50 - 5850, 0) = 0.50
    C_bid (70.20) > 0.50 - 0.10 = 0.40 ✓
    Put intrinsic = max(5850 - 5850.50, 0) = 0
    P_bid (62.80) > 0 - 0.10 = -0.10 ✓
✓ Time validity: T = 0.0822 > 0
✓ Rate sanity: r=0.0475 in [-0.10, 0.50], q=0.021 in [-0.10, 0.50]

Result: Option PASSES validation
```

**Step 2: Compute Theoretical Parity**
```
Forward stock value (dividend-adjusted):
    discount_dividend = exp(-q * T) = exp(-0.021 * 0.0822)
                      = exp(-0.001726) = 0.998275
    stock_forward = S * discount_dividend 
                  = 5850.50 * 0.998275 = 5840.41

Present value of strike:
    discount_rate = exp(-r * T) = exp(-0.0475 * 0.0822)
                  = exp(-0.003905) = 0.996105
    strike_pv = K * discount_rate 
              = 5850 * 0.996105 = 5827.19

Theoretical parity:
    parity = stock_forward - strike_pv
           = 5840.41 - 5827.19 = 13.22
```

**Step 3: Compute Market Parity**
```
Mid prices:
    C_mid = (C_bid + C_ask) / 2 = (70.20 + 70.90) / 2 = 70.55
    P_mid = (P_bid + P_ask) / 2 = (62.80 + 63.50) / 2 = 63.15

Market parity (mid):
    market_parity_mid = C_mid - P_mid = 70.55 - 63.15 = 7.40

Market parity (short synthetic - worst case):
    market_parity_short_worst = C_bid - P_ask = 70.20 - 63.50 = 6.70

Market parity (long synthetic - worst case):
    market_parity_long_worst = C_ask - P_bid = 70.90 - 62.80 = 8.10
```

**Step 4: Estimate Transaction Costs**
```
Component 1: Option spreads
    call_spread = C_ask - C_bid = 70.90 - 70.20 = 0.70
    put_spread = P_ask - P_bid = 63.50 - 62.80 = 0.70
    option_spread_cost = 0.70 + 0.70 = 1.40

Component 2: Stock execution
    stock_cost = S * (stock_fee_bps / 10000)
               = 5850.50 * (1.0 / 10000) = 0.59

Component 3: Financing
    financing_cost = S * (financing_bps / 10000) * T
                   = 5850.50 * (5.0 / 10000) * 0.0822
                   = 5850.50 * 0.0005 * 0.0822 = 0.24

Component 4: Dividend uncertainty
    expected_dividend = S * q * T = 5850.50 * 0.021 * 0.0822 = 10.10
    dividend_uncertainty = 0.05 * 10.10 = 0.51

Component 5: Operational overhead
    operational_overhead = 0.10

Total costs:
    total_costs = 1.40 + 0.59 + 0.24 + 0.51 + 0.10 = 2.84
```

**Step 5: Detect Violation**
```
Violation size:
    violation = |theoretical_parity - market_parity_mid|
              = |13.22 - 7.40| = 5.82

Threshold (with α=2.0):
    threshold = threshold_multiplier * total_costs
              = 2.0 * 2.84 = 5.68

Is violation actionable?
    5.82 > 5.68 → YES, this is a violation!

Severity classification:
    5.82 > 5 * 2.84 = 14.20? NO
    5.82 > 3 * 2.84 = 8.52? NO
    5.82 > 2 * 2.84 = 5.68? YES
    
    → Severity = "GREEN" (low confidence, barely above threshold)
```

**Step 6: Generate Recommendation**
```
Liquidity check:
    volume = 15000 > 100 ✓
    open_interest = 8000 > 500 ✓

Spread reasonableness:
    call_spread_pct = 0.70 / 70.55 = 0.0099 = 0.99% < 10% ✓
    put_spread_pct = 0.70 / 63.15 = 0.0111 = 1.11% < 10% ✓

Trade direction:
    theoretical (13.22) > market_mid (7.40)
    → Market underprices the forward
    → Direction: "LONG SYNTHETIC + SHORT STOCK"
    → Explanation: "Buy call at 70.90, sell put at 62.80, short stock at 5850.50"

Expected PnL:
    entry_parity = market_parity_long_worst = 8.10 (worst case)
    theoretical exit = 13.22
    gross_profit = 13.22 - 8.10 = 5.12
    net_profit = gross_profit - total_costs = 5.12 - 2.84 = 2.28

Annual return:
    capital_at_risk = S + costs = 5850.50 + 2.84 = 5853.34
    holding_return = net_profit / capital_at_risk = 2.28 / 5853.34 = 0.0390%
    annual_return = 0.0390% / 0.0822 years = 0.474% per year

Recommendation:
{
    symbol: "SPX_K5850_T30d",
    strike: 5850,
    expiry: 0.0822 years,
    expiry_date: "2025-11-26",
    
    direction: "LONG SYNTHETIC + SHORT STOCK",
    explanation: "Market underprices forward by $5.82; buy call, sell put, short stock",
    
    theoretical_parity: 13.22,
    market_parity: 7.40,
    entry_parity: 8.10,
    violation_size: 5.82,
    transaction_costs: 2.84,
    expected_pnl: 2.28,
    annual_return_pct: 0.474%,
    
    risk_level: "GREEN",
    
    volume: 15000,
    open_interest: 8000
}
```

**Step 7: Summary Output**
```
=== PARITY SCANNER RESULTS ===

Data Quality:
  Total options analyzed: 1
  Valid options: 1
  Invalid options: 0

Violations Detected:
  Total violations: 1 (100.0% of valid options)
  RED (>5× costs): 0
  YELLOW (>3× costs): 0
  GREEN (>2× costs): 1

Violation Statistics:
  Average violation size: $5.82
  Maximum violation size: $5.82
  Total potential profit (mid-based): $2.98

=== TOP 5 TRADE RECOMMENDATIONS ===

1. SPX_K5850_T30d: LONG SYNTHETIC + SHORT STOCK
   Risk: GREEN | Est. PnL: $2.28 | Annual Return: 0.47%
   
   Details:
   - Theoretical parity: $13.22
   - Market parity: $7.40
   - Violation: $5.82 (mid-based net after $2.84 costs → $2.98)
   
   Execution:
   - Buy 1 call at ask: $70.90
   - Sell 1 put at bid: $62.80
   - Short 100 shares at: $5850.50
   - Net synthetic cost: $8.10
   - Theoretical exit: $13.22
   - Profit potential: $5.12 gross, $2.28 net (execution worst-case)
   
   Liquidity:
   - Volume: 15,000 contracts/day
   - Open Interest: 8,000 contracts
   - Both well above minimums (liquid trade)

No other actionable violations found in this scan.

Diagnostics:
  ✓ Data validation passed for all options
  ✓ Cost estimates include all friction components
  ✓ Liquidity filters applied
  ⚠ Only 1 GREEN violation found (marginal opportunity)
  → Recommendation: Monitor, but not urgent to execute
```

---

### ⚙️ Algorithm Complexity Analysis

**Time Complexity:**

Let `N` = number of options in chain

| Operation | Per-Option Cost | Total Cost | Notes |
|-----------|----------------|------------|-------|
| `validate_option_chain` | O(1) | **O(N)** | Linear scan with constant checks |
| `compute_theoretical_parity` | O(1) | **O(N)** | Two exponentials per option |
| `compute_market_parity` | O(1) | **O(N)** | Simple arithmetic (3 scenarios) |
| `estimate_transaction_costs` | O(1) | **O(N)** | Fixed formula per option |
| `flag_violations` | O(1) | **O(N)** | Comparison and classification |
| `generate_recommendations` | O(V) + O(V log V) | **O(V log V)** | V = violations, sorting dominates |

**Overall:** O(N + V log V)

In practice: V << N (typically V ≈ 0.001N to 0.01N), so **effectively O(N)** - linear in option chain size.

**Space Complexity:**

| Data Structure | Size | Notes |
|---------------|------|-------|
| Raw option chain | O(N) | Input data |
| Validated options | O(N) | Filtered data |
| Computed parities | O(N) | Theoretical + 3 market scenarios |
| Cost estimates | O(N) | One per option |
| Violations list | O(V) | Typically V ≈ 0.01N |
| Recommendations | O(1) | Top 5 only |

**Overall:** **O(N)** - linear in option chain size

**Scalability Estimates:**

| Chain Size | Processing Time | Memory Usage | Notes |
|-----------|----------------|--------------|-------|
| N = 100 | ~0.01 seconds | ~50 KB | Single expiry, one underlying |
| N = 1,000 | ~0.1 seconds | ~500 KB | Multiple expiries |
| N = 10,000 | ~1 second | ~5 MB | Full option surface |
| N = 100,000 | ~10 seconds | ~50 MB | Multiple underlyings |

**Bottlenecks:**
1. **Exponential calculations** (exp function calls)
   - Solution: Precompute discount factors for common T values
   - Speedup: 2-3×

2. **Sorting violations** (if many violations)
   - Solution: Use partial sort (top-K algorithm) instead of full sort
   - Speedup: 5-10× for large V

3. **I/O operations** (reading market data)
   - Solution: Use memory-mapped files or database indexes
   - Speedup: 10-100×

**Optimization Opportunities:**
```pseudocode
// Optimization 1: Batch discount factor computation
discount_factors ← empty dictionary
FOR each unique T in option_chain DO
    discount_factors[T] ← {
        stock: exp(-q * T),
        strike: exp(-r * T)
    }
END FOR

// Then reuse:
stock_forward ← S * discount_factors[T].stock
strike_pv ← K * discount_factors[T].strike

// Saves: 2·(N - N_unique_T) exponential calls (two exp() per option)
```

---

### 🐛 Testing & Validation

**Test Suite Design:**

**Test 1: Perfect Parity (No Violation)**
```pseudocode
// Purpose: Verify scanner doesn't generate false positives

INPUT:
    S = 100, K = 100, r = 0.05, q = 0.02, T = 1
    Theoretical parity = 100*e^(-0.02) - 100*e^(-0.05) = 2.90
    
    // Set market prices to match theory exactly
    C_mid = 5.00, P_mid = 2.10
    C_bid = 4.95, C_ask = 5.05
    P_bid = 2.05, P_ask = 2.15
    
    Market parity = 5.00 - 2.10 = 2.90

EXPECTED OUTPUT:
    violation = |2.90 - 2.90| = 0
    threshold = 2.0 * costs ≈ 0.50
    0 < 0.50 → NOT a violation
    
    recommendations = [] (empty list)

PASS CRITERIA:
    ✓ violation_size ≈ 0 (within rounding error)
    ✓ length(recommendations) = 0
```

**Test 2: Large Violation (Actionable)**
```pseudocode
// Purpose: Verify scanner detects true violations

INPUT:
    S = 100, K = 100, r = 0.05, q = 0.02, T = 1
    Theoretical parity = 2.90
    
    // Inflate call price significantly
    C_mid = 10.00, P_mid = 2.00
    Market parity = 10.00 - 2.00 = 8.00
    
    volume = 5000, open_interest = 2000

EXPECTED OUTPUT:
    violation = |2.90 - 8.00| = 5.10
    costs ≈ 0.50
    threshold = 2.0 * 0.50 = 1.00
    5.10 > 1.00 → IS a violation
    5.10 > 5 * 0.50 = 2.50 → RED severity
    
    direction = "SHORT SYNTHETIC + LONG STOCK"
    (market overprices, so sell synthetic)
    
    expected_pnl = 5.10 - 0.50 = 4.60

PASS CRITERIA:
    ✓ violation detected
    ✓ severity = "RED"
    ✓ length(recommendations) = 1
    ✓ recommendation.direction = "SHORT SYNTHETIC + LONG STOCK"
    ✓ recommendation.expected_pnl ≈ 4.60
```

**Test 3: Data Validation Catches Errors**
```pseudocode
// Purpose: Verify validation filters bad data

INPUT (bad options):
    Option 1: C_bid = 10, C_ask = 9 (crossed quote)
    Option 2: S = -100 (negative spot)
    Option 3: T = 0 (expired)
    Option 4: C_bid = 0.50, call_intrinsic = 5.00 (below intrinsic)

EXPECTED OUTPUT:
    valid_options = [] (all filtered out)
    invalid_reasons = {
        "crossed_call_quotes": 1,
        "negative_price": 1,
        "expired_or_invalid_T": 1,
        "call_below_intrinsic": 1
    }

PASS CRITERIA:
    ✓ All 4 options rejected
    ✓ Each failure reason counted once
    ✓ No recommendations generated
```

**Test 4: Liquidity Filtering**
```pseudocode
// Purpose: Verify illiquid violations are not recommended

INPUT:
    // Large violation but illiquid
    violation_size = 10.00
    costs = 1.00
    net_profit = 9.00
    
    BUT: volume = 50 (< min_volume=100)
         open_interest = 200 (< min_open_interest=500)

EXPECTED OUTPUT:
    violation detected and recorded
    BUT: not included in recommendations (filtered by liquidity)

PASS CRITERIA:
    ✓ length(violations) = 1 (detected)
    ✓ length(recommendations) = 0 (filtered out)
```

**Test 5: Cost Sensitivity**
```pseudocode
// Purpose: Verify threshold adapts to costs

SCENARIO A: Low-cost environment
    violation = 5.00
    costs = 1.00, threshold = 2.0 * 1.00 = 2.00
    5.00 > 2.00 → Recommended
    expected_pnl = 5.00 - 1.00 = 4.00

SCENARIO B: High-cost environment
    violation = 5.00
    costs = 3.00, threshold = 2.0 * 3.00 = 6.00
    5.00 < 6.00 → NOT recommended (same violation, higher costs!)
    expected_pnl = 5.00 - 3.00 = 2.00  (would-be PnL if threshold ignored)

PASS CRITERIA:
    ✓ Scenario A generates recommendation
    ✓ Scenario B does not (relative threshold adapts)
```

**Integration Test: Full Pipeline**
```pseudocode
// Purpose: End-to-end test with realistic data

INPUT:
    option_chain = load_spx_options("2025-10-27_snapshot.csv")
    // Contains ~500 options (various strikes and expiries)

EXPECTED BEHAVIOR:
    1. Validation removes ~5-10% (stale quotes, expired)
    2. Violations detected: ~1-5% of valid options
    3. Recommendations: Top 5 by PnL
    4. All recommendations have:
       - net_profit > 0
       - liquidity > thresholds
       - severity classified correctly

PASS CRITERIA:
    ✓ Processing completes in < 1 second
    ✓ 0-5 recommendations generated (realistic)
    ✓ All recommendations profitable after costs
    ✓ No data validation errors logged
```

---

### 💡 Pedagogical Insights for Students

**Learning Objectives:**
1. **No-Arbitrage ≠ Exact Equality:** Theory says C - P = F₀; reality adds ±frictions
2. **Transaction Costs Matter:** Small violations (2-5 bps) are real but not tradeable
3. **Systematic Monitoring:** Value is in continuous scanning, not one-off checks
4. **Data Quality First:** 90% of effort is cleaning data, 10% is algorithm
5. **Liquidity Gates:** An "opportunity" you can't execute isn't an opportunity

**Common Student Mistakes:**

**Mistake 1: Using Mid Prices for Execution**

❌ **Wrong:**
```pseudocode
IF theoretical > market_mid THEN
    buy_call(C_mid)  // Can't trade at mid!
    sell_put(P_mid)
```

✅ **Correct:**
```pseudocode
IF theoretical > market_mid THEN
    // Must cross the spread
    buy_call(C_ask)  // Pay the ask to buy
    sell_put(P_bid)  // Receive the bid to sell
    entry_parity ← C_ask - P_bid  // Worst case
```

**Why:** Market makers quote bid/ask; you cannot trade at the midpoint. Always use worst-case prices for conservative estimates.

---

**Mistake 2: Forgetting Continuous Compounding**

❌ **Wrong:**
```pseudocode
stock_forward ← S * (1 - q*T)  // Linear discount
strike_pv ← K * (1 - r*T)
```

✅ **Correct:**
```pseudocode
stock_forward ← S * exp(-q*T)  // Exponential discount
strike_pv ← K * exp(-r*T)
```

**Why:** Continuous compounding uses exponentials, not linear approximations. For small T, the difference is small, but compounds for longer dates.

---

**Mistake 3: Static Absolute Thresholds**

❌ **Wrong:**
```pseudocode
IF violation_size > $1.00 THEN
    recommend_trade()  // Fixed $1 threshold
```

✅ **Correct:**
```pseudocode
threshold ← multiplier * total_costs  // Relative threshold
IF violation_size > threshold THEN
    recommend_trade()
```

**Why:** A USD 1 violation on a USD 5 option (20%) is huge. A USD 1 violation on a USD 100 option (1%) is tiny. Scale thresholds by costs.

---

**Mistake 4: Ignoring Liquidity**

❌ **Wrong:**
```pseudocode
// Find 100 violations
FOR each violation DO
    recommend_trade(violation)  // Recommend all
```

✅ **Correct:**
```pseudocode
FOR each violation DO
    IF volume > min_volume AND open_interest > min_OI THEN
        recommend_trade(violation)  // Only liquid
```

**Why:** A USD 10 profit opportunity with 1 contract/day volume is theoretical, not practical. You need liquidity to enter and exit.

---

**Mistake 5: Not Handling Edge Cases**

❌ **Wrong:**
```pseudocode
parity ← S * exp(-q*T) - K * exp(-r*T)  // What if T=0?
```

✅ **Correct:**
```pseudocode
IF T ≤ 0 THEN
    parity ← S - K  // Expiration: intrinsic value
ELSE
    parity ← S * exp(-q*T) - K * exp(-r*T)
END IF
```

**Why:** exp(−q·0) = 1, so math works, but T=0 signals expiration today—use intrinsic value directly for clarity.

---

### 🔧 Debugging Guide

**Symptom: Too Many Violations (>10%)**

**Possible Causes:**
1. **Threshold too low:** Try α=3.0 or α=5.0 instead of α=2.0
2. **Costs underestimated:** Check spread_bps, financing_bps realistic?
3. **Stale data:** Market data old (>5 minutes)? Violations often stale
4. **Wrong calculation:** Verify exp(-q*T) not confused with (1-q*T)

**Diagnostic:**
```pseudocode
// Check distribution of violation/cost ratios
FOR each violation DO
    ratio ← violation.violation_size / violation.costs
    histogram.add(ratio)
END FOR

IF mean(ratio) < 3 THEN
    WARN("Many marginal violations; consider tightening threshold")
END IF
```

---

**Symptom: No Violations Found (0%)**

**Possible Causes:**
1. **Threshold too high:** Try α=1.5 instead of α=2.0
2. **Costs overestimated:** Are you double-counting spreads?
3. **Market efficient:** Options are fairly priced (this is normal!)
4. **Data quality:** Check if validation removed too much data

**Diagnostic:**
```pseudocode
// Check how close violations came to threshold
closest_miss ← infinity

FOR each option in validated_data DO
    violation ← |theoretical(option) - market(option)|
    threshold ← multiplier * costs(option)
    gap ← threshold - violation
    
    IF gap > 0 AND gap < closest_miss THEN
        closest_miss ← gap
        closest_option ← option
    END IF
END FOR

PRINT("Closest miss: $" + closest_miss + " away from threshold")
PRINT("Consider lowering threshold to α=" + (threshold - closest_miss)/costs)
```

---

**Symptom: Recommendations Lose Money in Backtesting**

**Possible Causes:**
1. **Execution slippage:** Real trades get worse prices than historical mid
2. **Timing lag:** By the time you trade, quotes have moved
3. **Hidden costs:** Margin costs, clearing fees not included
4. **Selection bias:** Backtest cherry-picks best historical moments

**Solutions:**
```pseudocode
// Add realism buffers
execution_slippage ← 0.20  // Extra $0.20 per leg
total_costs ← base_costs + execution_slippage

// Require higher threshold for backtest validation
backtest_multiplier ← live_multiplier * 1.5  // 50% higher bar
```

---

### 🎯 Extension Challenges

**Challenge 1: Calendar Spread Check (Easy)**

Add detection for violations of time-value monotonicity: longer-dated options should be more expensive.

```pseudocode
FUNCTION check_calendar_spreads(option_chain)
    /*
    For each strike K:
      - Group options by K, sort by T
      - Check: C(T₁) < C(T₂) for T₁ < T₂
      - Flag if violated (time value decreasing)
    */
    
    // Your implementation here
    
    // Hint: Group by strike, compare adjacent maturities
END FUNCTION
```

---

**Challenge 2: Box Spread Arbitrage (Medium)**

A box spread combines two put-call pairs at different strikes. It should equal `(K₂ - K₁)·e^(-rT)`.

```pseudocode
FUNCTION check_box_spread(C1, P1, K1, C2, P2, K2, r, T)
    /*
    Box payoff:
      Long: C(K₁) - P(K₁)  (synthetic long at K₁)
      Short: C(K₂) - P(K₂)  (synthetic short at K₂)
      
    Value: (K₂ - K₁)·e^(-rT)  (risk-free payoff)
    
    Market cost: [C(K₁) - P(K₁)] - [C(K₂) - P(K₂)]
    
    If market cost ≠ theoretical → arbitrage
    */
    
    // Your implementation here
    
    // Hint: This is a "synthetic bond" - should yield r exactly
END FUNCTION
```

---

**Challenge 3: Bid-Ask Scenario Analysis (Hard)**

Compute best-case and worst-case PnL bounds using bid/ask spreads.

```pseudocode
FUNCTION scenario_analysis(option, theoretical_parity)
    /*
    Best case (optimistic execution):
      - Buy call at bid, sell put at ask
      - Short stock at high price
    
    Worst case (pessimistic execution):
      - Buy call at ask, sell put at bid
      - Short stock at low price
      - Plus max estimated slippage
    
    Return: {best_pnl, expected_pnl, worst_pnl}
    */
    
    // Your implementation here
    
    // Hint: Use market_parity_long_worst and market_parity_short_worst from algo 4
END FUNCTION
```

---

**Challenge 4: Real-Time Streaming Scanner (Expert)**

Adapt the scanner for streaming market data (continuous updates).

```pseudocode
FUNCTION streaming_scanner(data_stream, parameters)
    /*
    Challenges:
    1. Update efficiency: Don't recompute everything on each tick
    2. Stale data handling: Expire old violations
    3. Duplicate detection: Same violation shouldn't alert twice
    4. Rate limiting: Don't spam recommendations
    
    Design:
    - Maintain cache of recent calculations
    - Incremental updates when single option changes
    - Sliding window for violation tracking
    */
    
    cache ← empty dictionary  // {option_id: last_result}
    active_violations ← empty set
    
    WHILE data_stream.has_next() DO
        update ← data_stream.next()  // Single option quote update
        
        // Incremental processing
        IF update.option_id in cache THEN
            old_result ← cache[update.option_id]
            new_result ← recompute_single_option(update, parameters)
            
            IF new_result.is_violation AND NOT old_result.is_violation THEN
                alert_new_violation(new_result)
                active_violations.add(update.option_id)
            ELSE IF NOT new_result.is_violation AND old_result.is_violation THEN
                remove_violation(update.option_id)
                active_violations.remove(update.option_id)
            END IF
            
            cache[update.option_id] ← new_result
        ELSE
            // New option, full computation
            result ← compute_full_option(update, parameters)
            cache[update.option_id] ← result
            IF result.is_violation THEN
                active_violations.add(update.option_id)
            END IF
        END IF
        
        // Cleanup: remove stale violations (>1 minute old)
        current_time ← get_current_timestamp()
        FOR each violation_id in active_violations DO
            IF current_time - cache[violation_id].timestamp > 60 seconds THEN
                remove_violation(violation_id)
                active_violations.remove(violation_id)
            END IF
        END FOR
    END WHILE
END FUNCTION
```

**Optimization note:** Streaming requires O(1) per update (not O(N)), achieved by caching and incremental computation.

---

### 📚 Further Reading & Professional Context

**Academic Foundation:**
- Stoll, H. R. (1969): "The Relationship Between Put and Call Option Prices" - Original put-call parity paper
- Brennan, M. & Schwartz, E. (1990): "Arbitrage in Stock Index Futures" - Realistic transaction costs
- Marshall, J. F. (2000): "Derivatives Markets" Ch 8 - Arbitrage in practice

**Practitioner Resources:**
- CME/CBOE Market Regulation Notices on arbitrage monitoring
- SEC guidance on "quote stuffing" and HFT arbitrage
- Academic papers on "limits to arbitrage" (Shleifer & Vishny, 1997)

**Real-World Applications:**
1. **Market Making:** Automated quotes adjust based on parity scanner alerts
2. **Risk Management:** Violations indicate mispricings → hedging opportunities
3. **Regulatory Surveillance:** Exchanges monitor for manipulation
4. **High-Frequency Trading:** Latency arbitrage (<1ms execution)

**Production Considerations:**
- **Latency:** Professional scanners run in <100 microseconds
- **Co-location:** Place servers next to exchange for speed
- **Risk controls:** Position limits, drawdown stops, kill switches
- **Regulatory:** Must comply with market access rules, best execution

---

<a id="exercise-15-21"></a>
### Exercise 15.21: Incomplete Market Pricer with Bounds

**⏱️ Estimated Time:** 2-3 hours  
**🎯 Difficulty:** ⭐⭐⭐⭐⭐ (Expert)

#### 🎯 Learning Objectives
By completing this exercise, you will:
- Understand incomplete markets and why unique pricing fails
- Compute no-arbitrage pricing bounds
- Apply parameter sweeping to quantify model risk
- Calibrate models to market data to narrow bounds
- Make trading decisions under model uncertainty

### 💡 The Incomplete Market Problem

**What makes a market incomplete?**

In **complete markets** (like Black-Scholes GBM), every derivative can be perfectly replicated by dynamically trading stock and bond. This uniquely pins down the price.

In **incomplete markets**, some risks cannot be hedged:
- **Jump risk:** Stock jumps discretely (Poisson processes)
- **Stochastic volatility:** Vol changes randomly (can't hedge with stock alone)
- **Default risk:** Credit events are unhedgeable jumps
- **Liquidity risk:** Can't trade continuously

**Consequence:** Many equivalent martingale measures (EMMs) exist → **No single "fair" price, but a RANGE of no-arbitrage prices.**

**Real-World Examples:**
1. **Biotech options around FDA decisions:** Stock can jump ±50% overnight
2. **Credit default swaps:** Default is a jump (CDS ≠ credit spread)
3. **Variance swaps:** Realized variance has jump component
4. **Emerging market FX options:** Central bank interventions = jumps

---

### 🎯 Our Strategy: Parameter Sweeping + Calibration

Since we can't find "the" price, we'll:
1. **Define EMM family:** Parameterize all reasonable measures (sweep λ ∈ [λ_min, λ_max])
2. **Compute bounds:** Price derivative under each λ, take min/max
3. **Calibrate:** Use liquid option prices to narrow λ range
4. **Report honestly:** "Price is in $[V_{\min}, V_{\max}]$ ± model uncertainty"

**Key Insight:** Model risk is **quantifiable** via bound width. Narrow bounds = confident pricing; wide bounds = honest about uncertainty.

---

### 📐 Mathematical Setup: Jump-Diffusion Model

**Jump-Diffusion SDE under ℚ:**
```
dS_t = r·S_t dt + σ·S_t dW_t + (J-1)·S_t dN_t

Where:
  r: risk-free rate (hedgeable)
  σ: diffusion volatility (hedgeable via delta)
  dW_t: Brownian motion (continuous randomness)
  dN_t: Poisson process with intensity λ (jump randomness)
  J: jump size multiplier (e.g., J ~ lognormal(μ_J, σ_J))
```

**What's incomplete:**
- ✅ **W-risk:** Hedgeable with stock (delta hedging)
- ✅ **r-risk:** Hedgeable with bond
- ❌ **N-risk:** NOT hedgeable! Jumps are discrete, can't delta-hedge

**Different λ → Different ℚ → Different prices**

**Digital Option Example:**
```
Payoff: X_T = $100 · 𝟙{At least 1 jump occurs}
       = $100 · 𝟙{N_T ≥ 1}

Price under ℚ_λ:
V(λ) = e^(-rT) · 𝔼^ℚ_λ[X_T]
     = e^(-rT) · $100 · ℙ(N_T ≥ 1)
     = e^(-rT) · $100 · (1 - e^(-λT))

Notice: V(λ) strictly increasing in λ
  → Higher jump intensity → Higher probability → Higher price
```

**Pricing Bounds:**
```
V_min = V(λ_min)
V_max = V(λ_max)

Any price V ∈ [V_min, V_max] is arbitrage-free!
```

---

### 🏗️ System Architecture

```
                    ┌──────────────────┐
                    │   Model Setup    │
                    │ • S₀, r, σ, T    │
                    │ • Jump params    │
                    │ • λ range        │
                    └────────┬─────────┘
                             │
                 ┌───────────┴───────────┐
                 │                       │
        ┌────────▼────────┐    ┌────────▼────────┐
        │ EMM Generator   │    │ Market Data     │
        │ λ₁,λ₂,...,λₙ    │    │ (option quotes) │
        └────────┬────────┘    └────────┬────────┘
                 │                       │
        ┌────────▼────────────────────┐  │
        │ Pricer (MC or analytical)   │  │
        │ For each λᵢ:                │  │
        │   Simulate jump-diffusion   │  │
        │   Compute 𝔼^ℚ[payoff]      │  │
        │   Discount by e^(-rT)       │  │
        └────────┬────────────────────┘  │
                 │                       │
        ┌────────▼────────┐              │
        │ Bounds Computer │              │
        │ V_min, V_max    │              │
        │ Price surface   │              │
        └────────┬────────┘              │
                 │                       │
                 ├───────────────────────┘
                 │
        ┌────────▼──────────────┐
        │ Calibration Engine    │
        │ Find λ* that fits     │
        │ market option prices  │
        └────────┬──────────────┘
                 │
        ┌────────▼──────────────────┐
        │ Tightened Bounds          │
        │ [V_cal_min, V_cal_max]    │
        │ around calibrated λ*      │
        └────────┬──────────────────┘
                 │
        ┌────────▼──────────────────┐
        │ Output & Visualization    │
        │ • Bounds report           │
        │ • V(λ) curve plot         │
        │ • Model risk quantified   │
        └───────────────────────────┘
```

---

### 🔨 Pseudocode Implementation

**Algorithm 1: Main Incomplete Market Pricer**

```pseudocode
FUNCTION price_incomplete_market(S0, K, r, sigma, T, jump_params, lambda_range, market_quotes)
    /*
    Purpose: Compute no-arbitrage pricing bounds for derivative in incomplete market
    
    Inputs:
        S0: Initial stock price
        K: Strike or barrier (for digital: threshold level)
        r: Risk-free rate (continuous)
        sigma: Diffusion volatility (from historical or ATM IV)
        T: Time to maturity (years)
        jump_params: {
            mu_J: Mean log-jump size (e.g., -0.05 for -5% mean jump)
            sigma_J: Std of log-jump size (e.g., 0.05)
        }
        lambda_range: [lambda_min, lambda_max] (plausible jump intensities per year)
        market_quotes: Dictionary {strike: market_price} for calibration (optional)
    
    Outputs:
        results: {
            initial_bounds: [V_min, V_max],
            lambda_grid: Array of λ values tested,
            prices: Array of V(λ) for each λ,
            black_scholes_price: V(λ=0) (no jumps baseline),
            calibrated_lambda: λ* from market fit,
            calibrated_bounds: Tightened bounds around λ*,
            super_replication_cost: Model-free upper bound,
            model_risk_pct: (V_max - V_min) / V_mid × 100%
        }
    
    Time Complexity: O(N_λ · N_MC) where N_λ=grid points, N_MC=Monte Carlo paths
    Space Complexity: O(N_λ + N_MC) for storage
    */
    
    // Stage 1: Generate EMM family (discrete grid of λ values)
    lambda_grid ← linspace(lambda_range.min, lambda_range.max, num_points=50)
    
    // Stage 2: Price under each λ in family
    prices ← empty array of length 50
    
    FOR i FROM 0 TO 49 DO
        lambda_i ← lambda_grid[i]
        price_i ← price_digital_under_emm(S0, K, r, sigma, T, lambda_i, jump_params)
        prices[i] ← price_i
    END FOR
    
    // Stage 3: Compute initial bounds
    V_min ← minimum(prices)
    V_max ← maximum(prices)
    V_mid ← (V_min + V_max) / 2
    bound_width ← V_max - V_min
    
    // Stage 4: Black-Scholes baseline (λ=0, no jumps)
    V_bs ← price_digital_under_emm(S0, K, r, sigma, T, lambda=0, jump_params)
    
    // Stage 5: Calibrate to market data (if available)
    IF market_quotes is not empty THEN
        // calibrate_jump_intensity returns a dict {lambda_optimal, fit_quality}
        calibration_result ← calibrate_jump_intensity(
            market_quotes, S0, r, sigma, T, jump_params, lambda_range
        )
        lambda_star ← calibration_result.lambda_optimal
        
        // Tighten bounds around calibrated value
        // Use narrower range: [λ* - Δλ, λ* + Δλ] where Δλ=0.05
        calibrated_range ← {
            min: max(lambda_range.min, lambda_star - 0.05),
            max: min(lambda_range.max, lambda_star + 0.05)
        }
        
        V_min_cal ← price_digital_under_emm(S0, K, r, sigma, T, calibrated_range.min, jump_params)
        V_max_cal ← price_digital_under_emm(S0, K, r, sigma, T, calibrated_range.max, jump_params)
        
        bound_reduction ← (bound_width - (V_max_cal - V_min_cal)) / bound_width * 100
    ELSE
        lambda_star ← NULL
        V_min_cal ← V_min
        V_max_cal ← V_max
        bound_reduction ← 0
    END IF
    
    // Stage 6: Super-replication cost (model-free upper bound)
    V_super ← compute_super_replication_cost(S0, K, r, T)
    
    // Stage 7: Model risk quantification
    model_risk_pct ← (V_max - V_min) / V_mid * 100
    
    // Stage 8: Compile comprehensive results
    results ← {
        // Pricing bounds
        initial_bounds: {min: V_min, max: V_max, mid: V_mid, width: bound_width},
        calibrated_bounds: {min: V_min_cal, max: V_max_cal, reduction_pct: bound_reduction},
        super_replication_cost: V_super,
        
        // Parameter space
        lambda_grid: lambda_grid,
        prices: prices,  // V(λ) for each λ
        calibrated_lambda: lambda_star,
        
        // Comparisons
        black_scholes_price: V_bs,
        jump_premium: V_mid - V_bs,  // Extra value from jumps
        
        // Risk metrics
        model_risk_pct: model_risk_pct,
        bound_width_abs: bound_width,
        bound_width_relative: bound_width / V_mid,
        
        // Diagnostics
        payoff_type: "Digital (pays $100 if jump occurs)",
        market: IF market_quotes THEN "calibrated" ELSE "uncalibrated",
        num_lambda_points: length(lambda_grid)
    }
    
    RETURN results
END FUNCTION
```

---

**Algorithm 2: Price Digital Option Under Specific EMM**

```pseudocode
FUNCTION price_digital_under_emm(S0, K, r, sigma, T, lambda, jump_params)
    /*
    Purpose: Price digital option under one EMM (fixed λ)
    
    Digital Payoff (jump-sensitive):
        X_T = $100 · 𝟙{At least 1 jump during [0,T]}
            = $100 · 𝟙{N_T ≥ 1}
    
    Pricing Formula:
        V = e^(-rT) · 𝔼^ℚ_λ[X_T]
          = e^(-rT) · $100 · ℙ(N_T ≥ 1)
          = e^(-rT) · $100 · (1 - ℙ(N_T = 0))
          = e^(-rT) · $100 · (1 - e^(-λT))
    
    Derivation:
        N_T ~ Poisson(λT)
        ℙ(N_T = 0) = e^(-λT) · (λT)^0 / 0! = e^(-λT)
        ℙ(N_T ≥ 1) = 1 - ℙ(N_T = 0) = 1 - e^(-λT)
    
    Returns:
        price: Float (discounted expected payoff)
    
    Edge Cases:
        - λ = 0: No jumps, so ℙ(jump) = 0 → Price = 0
        - λ → ∞: Certain jump, ℙ(jump) = 1 → Price = $100·e^(-rT)
        - T = 0: No time for jump, Price = 0
    */
    
    // Handle edge cases
    IF T ≤ 0 THEN
        RETURN 0  // No time → no jump possible
    END IF
    
    IF lambda ≤ 0 THEN
        RETURN 0  // No jump intensity → no jump possible
    END IF
    
    // Probability of at least one jump during [0,T]
    prob_no_jump ← exp(-lambda * T)
    prob_at_least_one_jump ← 1 - prob_no_jump
    
    // Expected payoff under ℚ_λ
    expected_payoff ← 100 * prob_at_least_one_jump
    
    // Discount to present value
    discount_factor ← exp(-r * T)
    price ← discount_factor * expected_payoff
    
    // For this simple digital: closed-form exact
    // For complex payoffs: would use Monte Carlo (see next algorithm)
    
    RETURN price
END FUNCTION
```

**Why This Digital is Perfect for Teaching:**
- ✅ Closed-form solution (no Monte Carlo noise)
- ✅ Monotonic in λ (bounds are just endpoints)
- ✅ Clear jump dependence (no jump → USD 0, certain jump → USD 100·e^(-rT))
- ✅ Model risk visible (wide bounds → high uncertainty)

---

**Algorithm 3: Monte Carlo for General Jump-Diffusion**

```pseudocode
FUNCTION monte_carlo_jump_diffusion(S0, K, r, sigma, T, lambda, jump_params, payoff_func, N_paths)
    /*
    Purpose: General-purpose MC pricer for ANY payoff under jump-diffusion
    
    Jump-Diffusion Dynamics:
        dS_t = r·S_t dt + σ·S_t dW_t + (J-1)·S_t dN_t
    
    Terminal Value (Merton 1976):
        S_T = S_0 · exp((r - λκ - σ²/2)T + σ√T·Z) · ∏ᵢ₌₁^N_T (1 + Jᵢ)
    
    Where:
        Z ~ N(0,1): diffusion shock
        N_T ~ Poisson(λT): number of jumps
        Jᵢ: i-th jump size (independent draws)
        κ = 𝔼[J] = exp(μ_J + ½σ_J²) − 1: mean jump size
    
    Risk-Neutral Drift Compensator:
        Under ℚ, the drift must be compensated for the jump component so that
        the discounted stock e^(-rt)·S_t is a martingale. The deterministic
        drift becomes (r − λκ), not r, because the expected jump contribution
        λκ per unit time must be subtracted to keep 𝔼^ℚ[e^(-rT)·S_T] = S_0.
        (Merton 1976, "Option Pricing When Underlying Stock Returns Are
        Discontinuous", §3.)
    
    Jump Size Distribution:
        Common choice: Log-normal
        log(1+Jᵢ) ~ N(μ_J, σ_J²)
        
        Why log-normal?
        - Jᵢ > -1 always (stock can't jump below zero)
        - Right-skewed (big positive jumps, small negative jumps)
        - Matches empirical jumps (earnings, FDA, etc.)
    
    Inputs:
        payoff_func: Function mapping S_T → payoff
            Examples:
            - Call: payoff_func(S_T) = max(S_T - K, 0)
            - Put: payoff_func(S_T) = max(K - S_T, 0)
            - Digital: payoff_func(S_T) = $100 if S_T < K else $0
        N_paths: Number of MC simulations (default: 10,000)
    
    Returns:
        {price: Float, std_error: Float}
    
    Time Complexity: O(N_paths · 𝔼[N_T]) ≈ O(N_paths · λT)
        Each path requires N_T jump simulations
    */
    
    payoff_sum ← 0
    payoff_sq_sum ← 0  // For std error calculation
    
    // Risk-neutral jump compensator (Merton 1976): subtract λκ from the
    // diffusion drift so discounted S_t stays a martingale under ℚ.
    kappa ← exp(jump_params.mu_J + 0.5*jump_params.sigma_J^2) - 1
    
    FOR i FROM 1 TO N_paths DO
        // Step 1: Simulate diffusion component (GBM, compensated for jumps)
        Z ← random_normal(mean=0, std=1)
        S_diffusion ← S0 * exp((r - lambda*kappa - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)
        
        // Step 2: Simulate number of jumps
        N_jumps ← random_poisson(lambda * T)
        
        // Step 3: Apply jumps sequentially
        S_final ← S_diffusion
        
        FOR j FROM 1 TO N_jumps DO
            // Jump size: log(1+J) ~ N(μ_J, σ_J²)
            log_jump_plus_one ← random_normal(mean=jump_params.mu_J, std=jump_params.sigma_J)
            jump_multiplier ← exp(log_jump_plus_one)
            S_final ← S_final * jump_multiplier
        END FOR
        
        // Step 4: Evaluate payoff
        payoff_i ← payoff_func(S_final)
        payoff_sum ← payoff_sum + payoff_i
        payoff_sq_sum ← payoff_sq_sum + payoff_i^2
    END FOR
    
    // Estimate price and standard error
    mean_payoff ← payoff_sum / N_paths
    price ← exp(-r * T) * mean_payoff
    
    // Standard error (for confidence intervals)
    // Use unbiased sample variance: multiply by N/(N-1) (Bessel's correction)
    variance ← ((payoff_sq_sum / N_paths) - mean_payoff^2) * N_paths / (N_paths - 1)
    std_error ← exp(-r * T) * sqrt(variance / N_paths)
    
    RETURN {price: price, std_error: std_error}
END FUNCTION
```

**Usage Example:**
```pseudocode
// Price a digital option via Monte Carlo
payoff_digital ← LAMBDA(S_T):
    IF S_T < 90 THEN RETURN 100 ELSE RETURN 0

result ← monte_carlo_jump_diffusion(
    S0=100, K=90, r=0.03, sigma=0.20, T=1,
    lambda=0.15, jump_params={mu_J: -0.05, sigma_J: 0.05},
    payoff_func=payoff_digital, N_paths=10000
)

PRINT("Digital option price: $" + result.price + " ± $" + 1.96*result.std_error + " (95% CI)")
```

---

**Algorithm 4: Calibrate Jump Intensity to Market**

```pseudocode
FUNCTION calibrate_jump_intensity(market_quotes, S0, r, sigma, T, jump_params, lambda_range)
    /*
    Purpose: Find λ* that best fits liquid option prices
    
    Method: Nonlinear least squares
        Minimize: Σᵢ wᵢ · (Model(Kᵢ, λ) - Market(Kᵢ))²
    
    Why OTM puts are best for jump calibration:
    - Jumps are typically negative (bad news)
    - OTM puts are VERY sensitive to jump risk
    - ATM options less sensitive (mostly diffusion)
    - OTM calls least sensitive (wrong tail)
    
    Weighting Strategy:
        wᵢ = (bid-ask midpoint)^(-1) · liquidity(Kᵢ)
        → Tighter spreads → higher weight
        → Higher volume → higher weight
    
    Inputs:
        market_quotes: Dictionary {strike: {price, bid, ask, volume}}
            Example: {
                85: {price: 2.50, bid: 2.45, ask: 2.55, volume: 5000},
                90: {price: 5.30, bid: 5.20, ask: 5.40, volume: 8000},
                95: {price: 9.80, bid: 9.60, ask: 10.00, volume: 3000}
            }
        lambda_range: [min, max] bounds on λ search
    
    Returns:
        lambda_optimal: Float (calibrated intensity)
        fit_quality: {rmse, r_squared, max_error}
    */
    
    FUNCTION objective(lambda)
        /*
        Objective: Weighted sum of squared pricing errors
        */
        total_error ← 0
        total_weight ← 0
        
        FOR each strike K in market_quotes DO
            // Model price under candidate λ.
            // Note: function signatures for `price_option_mc` vary by
            // exercise context. Here it is the jump-diffusion variant
            // (S0,K,r,sigma,T,lambda,jump_params); Ex 15.22 uses a GBM
            // variant (S0,K,r,sigma,T,N,option_type,[antithetic]).
            model_price ← price_option_mc(S0, K, r, sigma, T, lambda, jump_params)
            
            // Market price (mid)
            market_price ← market_quotes[K].price
            
            // Weight (inverse of bid-ask spread × volume)
            spread ← market_quotes[K].ask - market_quotes[K].bid
            weight ← market_quotes[K].volume / spread
            
            // Squared error
            error ← (model_price - market_price)^2
            total_error ← total_error + weight * error
            total_weight ← total_weight + weight
        END FOR
        
        // Weighted RMSE
        weighted_rmse ← sqrt(total_error / total_weight)
        
        RETURN weighted_rmse
    END FUNCTION
    
    // Numerical optimization (bounded search)
    // Methods: Golden section, Brent, Nelder-Mead, Powell
    
    lambda_initial_guess ← (lambda_range.min + lambda_range.max) / 2  // Midpoint
    
    optimization_result ← minimize(
        objective_function=objective,
        initial_guess=lambda_initial_guess,
        bounds=[lambda_range.min, lambda_range.max],
        method="Brent",  // 1D optimization, no derivatives needed
        tolerance=1e-4
    )
    
    lambda_optimal ← optimization_result.x
    
    // Compute fit quality metrics
    errors ← empty array
    FOR each strike K in market_quotes DO
        model_price ← price_option_mc(S0, K, r, sigma, T, lambda_optimal, jump_params)
        market_price ← market_quotes[K].price
        errors.append(model_price - market_price)
    END FOR
    
    rmse ← sqrt(mean([e^2 FOR e IN errors]))
    max_error ← max([abs(e) FOR e IN errors])
    
    // R² (fit quality)
    mean_market_price ← mean([market_quotes[K].price FOR K IN market_quotes])
    ss_total ← sum([(market_quotes[K].price - mean_market_price)^2 FOR K IN market_quotes])
    ss_residual ← sum([e^2 FOR e IN errors])
    r_squared ← 1 - (ss_residual / ss_total)
    
    fit_quality ← {
        rmse: rmse,
        max_error: max_error,
        r_squared: r_squared,
        interpretation: IF r_squared > 0.95 THEN "Excellent fit"
                       ELSE IF r_squared > 0.85 THEN "Good fit"
                       ELSE IF r_squared > 0.70 THEN "Acceptable fit"
                       ELSE "Poor fit - consider richer model"
    }
    
    RETURN {lambda_optimal: lambda_optimal, fit_quality: fit_quality}
END FUNCTION
```

**Calibration Tips:**
1. **Use liquid strikes:** Illiquid options have noisy prices
2. **Focus on OTM puts:** Most sensitive to λ for negative jump models
3. **Check stability:** Small data changes shouldn't cause large λ changes
4. **Regularization:** Add penalty for extreme λ to avoid overfitting

---

**Algorithm 5: Super-Replication Cost (Model-Free Bound)**

```pseudocode
FUNCTION compute_super_replication_cost(S0, K, r, T)
    /*
    Purpose: Model-free upper bound on the jump-occurrence digital used in
    Ex. 15.21 (payoff = $100 · 𝟙{N_T ≥ 1}).
    
    Idea: Find the cheapest portfolio of traded assets whose payoff DOMINATES
    the derivative payoff in EVERY future state, with no model assumption on
    the dynamics.
    
    For the jump-occurrence digital, the payoff is capped at $100 regardless
    of where S_T lands, so the cheapest dominating portfolio is simply
    $100 in cash today (or equivalently, $100·e^(-rT) invested at the
    risk-free rate; it grows to exactly $100 at T and pays the maximum
    payoff in every state).
    
    Why this is an upper bound:
        - ANY arbitrage-free price for the digital must be ≤ super-rep cost
        - No-arbitrage: Selling the digital for more than super-rep cost is
          a free lunch
        - Model-free: Doesn't assume GBM, Merton jumps, or any dynamics
    
    Note for strike-based digitals (e.g. "pays $100 if S_T < K"):
        A tighter model-free bound is the put-spread limit
        lim_{ε→0} [P(K) − P(K−ε)] · (100/ε), which converges to
        100 · |∂P/∂K|(K). That is NOT the relevant bound here because
        the Ex. 15.21 digital is not strike-based.
    */
    
    // Maximum possible payoff (digital pays at most $100)
    max_payoff ← 100
    
    // Trivial (and, for this jump-occurrence digital, tight) upper bound:
    // discount the maximum payoff to present value.
    super_rep_cost ← max_payoff * exp(-r * T)
    
    RETURN super_rep_cost
END FUNCTION
```

**Why Super-Replication Matters:**
- **Model-free:** No assumptions about dynamics
- **Conservative:** Guaranteed upper bound
- **Sanity check:** Model prices > super-rep cost → Model is wrong!
- **Regulatory:** Some jurisdictions require model-free bounds for XVA

---

### 🎮 Complete Worked Example

**Setup:**
```
S0 = 100 (stock price)
K = 90 (digital barrier)
r = 0.03 (3% risk-free rate)
sigma = 0.20 (20% diffusion volatility)
T = 1.0 (one year)
jump_params = {mu_J: -0.05, sigma_J: 0.05}
lambda_range = [0.10, 0.30]
```

**Step 1: Generate λ grid**
```
lambda_grid = [0.10, 0.12, 0.14, ..., 0.28, 0.30]  (11 points, step 0.02)
# Note: Algorithm 1 uses num_points=50 as a tunable hyperparameter; this
# worked example uses a coarser 11-point grid for readability.
```

**Step 2: Price under each λ (closed-form digital)**
```
For λ = 0.10:
    prob_jump = 1 - exp(-0.10×1) = 1 - 0.9048 = 0.0952
    price = 100 × 0.0952 × exp(-0.03×1) = $9.23

For λ = 0.15:
    prob_jump = 1 - exp(-0.15×1) = 0.1393
    price = 100 × 0.1393 × exp(-0.03) = $13.52

For λ = 0.20:
    prob_jump = 1 - exp(-0.20×1) = 0.1813
    price = 100 × 0.1813 × exp(-0.03) = $17.59

For λ = 0.25:
    prob_jump = 1 - exp(-0.25×1) = 0.2212
    price = 100 × 0.2212 × exp(-0.03) = $21.47

For λ = 0.30:
    prob_jump = 1 - exp(-0.30×1) = 0.2592
    price = 100 × 0.2592 × exp(-0.03) = $25.16
```

**Step 3: Initial bounds**
```
V_min = $9.23 (at λ=0.10)
V_max = $25.16 (at λ=0.30)
V_mid = $17.20
Bound width = $15.93
Model risk = 15.93 / 17.20 = 92.6% (very high uncertainty!)
```

**Step 4: Compare to Black-Scholes (no jumps)**
```
λ = 0 → prob_jump = 0 → price = $0
Jump premium = V_mid - V_BS = $17.20 - $0 = $17.20
```

**Interpretation:** By construction, this digital has zero diffusion value (its payoff depends *only* on whether a jump occurs); it isolates the jump premium and is 100% jump-sensitive.

**Step 5: Calibrate to market OTM put prices**
```
Suppose market quotes:
  K=85 put: $2.50 (vs model needs λ≈0.18 to match)
  K=90 put: $5.30 (vs model needs λ≈0.19 to match)
  K=95 put: $9.80 (vs model needs λ≈0.20 to match)

Weighted calibration: λ* = 0.19

Tightened range: [0.14, 0.24]
V_min_cal = price_digital(λ=0.14) = $12.68
V_max_cal = price_digital(λ=0.24) = $20.71
New width = $8.03 (reduced from $15.93)
Bound reduction = 49.6%
```

**Summary Output:**
```
=== INCOMPLETE MARKET PRICER RESULTS ===

Initial Bounds (uncalibrated):
  V_min = $9.23 (λ=0.10)
  V_max = $25.16 (λ=0.30)
  V_mid = $17.20
  Width = $15.93
  Model risk = 92.6%

Calibrated Bounds:
  λ* = 0.19 (from market fit)
  V_min_cal = $12.68 (λ=0.14)
  V_max_cal = $20.71 (λ=0.24)
  Width_cal = $8.03
  Model risk_cal = 48.1%
  Reduction = 49.6%

Comparisons:
  Black-Scholes (λ=0) = $0
  Jump premium = $17.20
  Super-replication = $97.04 (trivial bound)

Recommendation:
  If market quotes $10: BUY (below lower bound → underpriced)
  If market quotes $24: SELL (above upper bound → overpriced)
  If market quotes $17: PASS (within uncertainty range)

Model Risk Assessment:
  ⚠ HIGH: 48.1% uncertainty even after calibration
  → Digital is extremely jump-sensitive
  → Small λ changes → large price changes
  → Consider hedging with OTM put spreads
```

---

**💡 Key Lessons:**
1. **Bounds width = model uncertainty:** Wide bounds honestly reflect what we don't know
2. **Calibration helps but doesn't eliminate uncertainty:** Still 48% after calibration
3. **Jump-sensitive payoffs have wide bounds:** Smooth payoffs (e.g., ATM calls) have tighter bounds
4. **Model risk is quantifiable:** (V_max - V_min) / V_mid is a model risk metric

---

### 💡 Pedagogical Insights

**What Students Learn:**
1. **Incomplete markets ≠ no arbitrage:** Can't hedge all risks, but still no free lunch
2. **Honesty about uncertainty:** Reporting bounds is more honest than false precision
3. **Calibration narrows ranges:** Market data reduces parameter uncertainty
4. **Jump risk is hard to hedge:** Unlike diffusion (delta-hedgeable), jumps require options

**Common Confusions:**

**Confusion 1: "Why not just use historical λ?"**
- Answer: Historical λ^ℙ (physical) ≠ Risk-neutral λ^ℚ (pricing)
- Jump risk premium: Investors demand compensation → λ^ℚ > λ^ℙ typically
- Only option prices reveal λ^ℚ

**Confusion 2: "Why are bounds so wide?"**
- Answer: Payoff is EXTREMELY jump-sensitive (binary: jump or no jump)
- Small Δλ → large Δprice
- Smoother payoffs (e.g., vanilla calls) → tighter bounds

**Confusion 3: "Can't we hedge jumps with options?"**
- Answer: YES! If we trade options, market becomes (more) complete
- Calibration uses option prices → implicitly assumes we can trade them
- But if options illiquid or mispriced, uncertainty remains

---

### 📚 Further Reading

**Foundational Papers:**
- Merton (1976): "Option Pricing When Underlying Stock Returns Are Discontinuous"
- Cox & Ross (1976): "The Valuation of Options for Alternative Stochastic Processes"
- Kou (2002): "A Jump-Diffusion Model for Option Pricing"

**Incomplete Markets Theory:**
- Cont & Tankov (2004): "Financial Modelling with Jump Processes" - Chapter 12
- Björk (2009): "Arbitrage Theory in Continuous Time" - Chapters 18-19
- Föllmer & Schied (2011): "Stochastic Finance" - Chapter 5

---

<a id="exercise-15-22"></a>
### Exercise 15.22: Martingale Diagnostic for Monte Carlo

**⏱️ Estimated Time:** 1-2 hours  
**🎯 Difficulty:** ⭐⭐⭐☆☆ (Intermediate)

#### 🎯 Learning Objectives
By completing this exercise, you will:
- Implement quality control for Monte Carlo pricers
- Verify martingale property under risk-neutral measure
- Analyze convergence rates and variance reduction
- Compare Monte Carlo results to analytical benchmarks
- Debug and validate numerical implementations

### 💡 Intuition

**Why diagnostics matter:** A Monte Carlo pricer can look correct (produces numbers) but be subtly wrong (drift bug, wrong variance, numerical instability). Before trusting MC prices for real money, we MUST verify:

1. **Martingale property:** Under ℚ, discounted stock price 𝔼[e^(-rT)S_T] = S_0
2. **Convergence rate:** Standard error decreases as 1/√N (theory prediction)
3. **Black-Scholes match:** For GBM, MC should match BS formula (within CI)
4. **Variance reduction:** Antithetic variates should reduce variance by factor ~2

**Real-world context:** Production MC engines have automated diagnostics that run on every price. If diagnostics fail, the price is flagged and not used for trading.

---

### 🏗️ Diagnostic Architecture

```
                    ┌──────────────────┐
                    │  Input: GBM Spec │
                    │  S₀, r, σ, T     │
                    └────────┬─────────┘
                             │
                    ┌────────▼────────┐
                    │  Path Generator │
                    │  • Standard MC  │
                    │  • Antithetic   │
                    │  • Control vars │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
     ┌────────▼────────┐    │    ┌────────▼────────┐
     │ Martingale Test │    │    │ Pricing Tests   │
     │ 𝔼[e^(-rT)S_T]=S₀│    │    │ Compare to BS   │
     └────────┬────────┘    │    └────────┬────────┘
              │             │             │
              │    ┌────────▼────────┐    │
              │    │ Convergence Test│    │
              │    │ Check 1/√N rate │    │
              │    └────────┬────────┘    │
              │             │             │
              └──────┬──────┴─────┬───────┘
                     │            │
            ┌────────▼────────────▼──────┐
            │   Diagnostic Report        │
            │   • Pass/Fail each test    │
            │   • Error magnitudes       │
            │   • Recommendations        │
            └────────────────────────────┘
```

---

### 🔨 Pseudocode Implementation

**Algorithm 1: Main Diagnostic Suite**

```pseudocode
FUNCTION run_mc_diagnostics(S0, r, sigma, T, test_levels)
    /*
    Purpose: Comprehensive quality control for Monte Carlo implementation
    
    Tests Performed:
    1. Martingale property (most critical)
    2. Black-Scholes match for vanilla options
    3. Convergence rate analysis
    4. Antithetic variance reduction
    5. Numerical stability checks
    
    Inputs:
        S0, r, sigma, T: GBM parameters
        test_levels: [N1, N2, N3, ...] path counts to test
            Example: [1000, 10000, 100000]
    
    Returns:
        diagnostics: {
            martingale_test: {passed, relative_error_pct, details},
            bs_match_test: {passed, max_error, results},
            convergence_test: {passed, empirical_slope, details},
            antithetic_test: {passed, vrf, details},
            overall_grade: "PASS" or "FAIL",
            recommendations: List of strings
        }
    
    Pass Criteria:
    - Martingale error < 0.5% for N ≥ 10,000
    - BS match within 2 standard errors for N ≥ 10,000
    - Convergence rate between 0.4 and 0.6 (theory: 0.5)
    - Antithetic VRF ≥ 1.5 (theory: ~2.0 for GBM)
    */
    
    diagnostics ← empty dictionary
    all_passed ← TRUE
    recommendations ← empty list
    
    // Test 1: Martingale Property
    PRINT("Running Test 1: Martingale Property...")
    martingale_result ← test_martingale_property(S0, r, sigma, T, N=10000)
    diagnostics.martingale_test ← martingale_result
    
    IF NOT martingale_result.passed THEN
        all_passed ← FALSE
        recommendations.add("CRITICAL: Fix martingale property (check drift formula)")
    END IF
    
    // Test 2: Black-Scholes Match
    PRINT("Running Test 2: Black-Scholes Comparison...")
    bs_result ← test_black_scholes_match(S0, r, sigma, T, N=10000)
    diagnostics.bs_match_test ← bs_result
    
    IF NOT bs_result.passed THEN
        all_passed ← FALSE
        recommendations.add("Warning: MC doesn't match BS (check option pricing logic)")
    END IF
    
    // Test 3: Convergence Rate
    PRINT("Running Test 3: Convergence Analysis...")
    convergence_result ← test_convergence_rate(S0, r, sigma, T, test_levels)
    diagnostics.convergence_test ← convergence_result
    
    IF NOT convergence_result.passed THEN
        all_passed ← FALSE
        recommendations.add("Convergence slower than expected (possible bias or high kurtosis)")
    END IF
    
    // Test 4: Antithetic Variance Reduction
    PRINT("Running Test 4: Antithetic Variates...")
    antithetic_result ← test_antithetic_variance_reduction(S0, r, sigma, T, N=10000)
    diagnostics.antithetic_test ← antithetic_result
    
    IF antithetic_result.vrf < 1.5 THEN
        recommendations.add("Antithetic VR lower than expected (check implementation)")
    END IF
    
    // Overall Assessment
    diagnostics.overall_grade ← IF all_passed THEN "PASS" ELSE "FAIL"
    diagnostics.recommendations ← recommendations
    
    // Print Summary Report
    print_diagnostic_report(diagnostics)
    
    RETURN diagnostics
END FUNCTION
```

---

**Algorithm 2: Martingale Property Test**

```pseudocode
FUNCTION test_martingale_property(S0, r, sigma, T, N)
    /*
    Test: 𝔼^ℚ[e^(-rT)·S_T] = S_0  (discounted stock is martingale)
    
    Why This Matters:
    - If violated: Drift is wrong (most common MC bug!)
    - Consequence: All option prices will be systematically biased
    - Example: If 𝔼[e^(-rT)·S_T] = 1.01·S_0 → 1% bias in all prices
    
    Pass Criterion: |error| < 0.5% for N=10,000
    */
    
    // Simulate N terminal stock prices under ℚ
    S_T_paths ← empty array
    
    FOR i FROM 1 TO N DO
        Z ← random_normal(0, 1)
        S_T ← S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)
        S_T_paths.append(S_T)
    END FOR
    
    // Compute discounted mean
    discount_factor ← exp(-r * T)
    discounted_paths ← [discount_factor * S_T FOR S_T IN S_T_paths]
    sample_mean ← mean(discounted_paths)
    
    // Error metrics
    absolute_error ← abs(sample_mean - S0)
    relative_error_pct ← (absolute_error / S0) * 100
    
    // Standard error (for statistical significance)
    sample_std ← std(discounted_paths)
    std_error ← sample_std / sqrt(N)
    z_score ← (sample_mean - S0) / std_error
    
    // Pass/Fail
    passed ← relative_error_pct < 0.5
    
    RETURN {
        passed: passed,
        sample_mean: sample_mean,
        theoretical_value: S0,
        absolute_error: absolute_error,
        relative_error_pct: relative_error_pct,
        std_error: std_error,
        z_score: z_score,
        interpretation: IF abs(z_score) < 2 THEN "Within 2σ (good)"
                       ELSE IF abs(z_score) < 3 THEN "Within 3σ (acceptable)"
                       ELSE "Beyond 3σ (likely bug!)"
    }
END FUNCTION
```

---

**Algorithm 3: Black-Scholes Comparison Test**

```pseudocode
FUNCTION test_black_scholes_match(S0, r, sigma, T, N)
    /*
    Test: MC option prices match Black-Scholes analytical formulas
    
    Options Tested:
    - ATM call (K = S0)
    - OTM call (K = 1.1*S0)
    - ATM put (K = S0)
    - OTM put (K = 0.9*S0)
    
    Pass Criterion: All within 2 standard errors of BS price
    */
    
    test_strikes ← {
        "ATM_call": S0,
        "OTM_call": 1.1 * S0,
        "ATM_put": S0,
        "OTM_put": 0.9 * S0
    }
    
    results ← empty dictionary
    max_error ← 0
    all_passed ← TRUE
    
    FOR each (name, K) in test_strikes DO
        // Monte Carlo price.
        // Note: this is the GBM variant of `price_option_mc`
        // (S0,K,r,sigma,T,N,option_type[,antithetic]); the
        // jump-diffusion variant used in Ex 15.21 takes
        // (S0,K,r,sigma,T,lambda,jump_params) instead.
        mc_result ← price_option_mc(S0, K, r, sigma, T, N, option_type=name)
        mc_price ← mc_result.price
        mc_std_error ← mc_result.std_error
        
        // Black-Scholes analytical price
        IF "call" in name THEN
            bs_price ← black_scholes_call(S0, K, r, sigma, T)
        ELSE
            bs_price ← black_scholes_put(S0, K, r, sigma, T)
        END IF
        
        // Error analysis
        error ← abs(mc_price - bs_price)
        error_in_std_errors ← error / mc_std_error
        
        passed ← error_in_std_errors < 2.0
        
        IF NOT passed THEN
            all_passed ← FALSE
        END IF
        
        IF error > max_error THEN
            max_error ← error
        END IF
        
        results[name] ← {
            mc_price: mc_price,
            bs_price: bs_price,
            error: error,
            std_error: mc_std_error,
            error_in_se: error_in_std_errors,
            passed: passed
        }
    END FOR
    
    RETURN {
        passed: all_passed,
        max_error: max_error,
        results: results,
        interpretation: IF all_passed THEN "MC matches BS within noise"
                       ELSE "Systematic error detected - investigate"
    }
END FUNCTION
```

---

**Algorithm 4: Convergence Rate Test**

```pseudocode
FUNCTION test_convergence_rate(S0, r, sigma, T, test_levels)
    /*
    Test: Standard error decreases as 1/√N (Central Limit Theorem)
    
    Method: Log-log regression
        log(SE) = a + b·log(N)
        Theory predicts: b ≈ -0.5
    
    Pass Criterion: |b + 0.5| < 0.1  (i.e., b ∈ [-0.6, -0.4])
    */
    
    K ← S0  // ATM call for testing
    log_N ← empty array
    log_SE ← empty array
    
    FOR each N in test_levels DO
        // Price ATM call multiple times to estimate standard error
        prices ← empty array
        FOR trial FROM 1 TO 10 DO
            result ← price_option_mc(S0, K, r, sigma, T, N, option_type="call")
            prices.append(result.price)
        END FOR
        
        // Standard error of a single MC run at sample size N: the spread
        // of `prices` across the 10 reruns directly estimates this. Do NOT
        // divide by sqrt(length(prices)) — that would give the std error
        // of the mean-of-trials, not of a single MC price.
        se_estimate ← std(prices)
        
        log_N.append(log(N))
        log_SE.append(log(se_estimate))
    END FOR
    
    // Linear regression: log(SE) = a + b·log(N)
    regression ← linear_fit(log_N, log_SE)
    slope ← regression.slope
    intercept ← regression.intercept
    r_squared ← regression.r_squared
    
    // Theoretical slope is -0.5
    deviation ← abs(slope + 0.5)
    passed ← deviation < 0.1 AND r_squared > 0.90
    
    RETURN {
        passed: passed,
        empirical_slope: slope,
        theoretical_slope: -0.5,
        deviation: deviation,
        r_squared: r_squared,
        interpretation: IF passed THEN "Convergence rate matches theory"
                       ELSE IF slope > -0.4 THEN "Converging too slowly"
                       ELSE "Converging too fast (suspicious)"
    }
END FUNCTION
```

---

**Algorithm 5: Antithetic Variance Reduction Test**

```pseudocode
FUNCTION test_antithetic_variance_reduction(S0, r, sigma, T, N)
    /*
    Test: Antithetic variates reduce variance
    
    Antithetic Method:
    - Draw Z ~ N(0,1)
    - Simulate path with Z → payoff₁
    - Simulate path with -Z → payoff₂
    - Average: (payoff₁ + payoff₂) / 2
    
    Expected Variance Reduction Factor (VRF):
    - Under GBM the antithetic pair (W_T, −W_T) yields (S_T^+, S_T^-) that
      are perfectly negatively correlated, but the call payoff
      max(S_T − K, 0) has a kink at K that partially destroys this
      anti-correlation: paths where one leg is OTM contribute zero while
      the other leg's payoff is essentially uncompensated.
    - Empirically, antithetic VRF for ATM calls is typically 1.5–2; it
      rises toward 2 for deep ITM calls (where the payoff is locally
      linear and the kink doesn't bite) and degrades for far-OTM calls.
    
    Pass Criterion: VRF ≥ 1.5
    */
    
    K ← S0  // ATM call for testing
    
    // Standard MC (no antithetics)
    standard_prices ← empty array
    FOR i FROM 1 TO N DO
        result ← price_option_mc(S0, K, r, sigma, T, paths=100, antithetic=FALSE)
        standard_prices.append(result.price)
    END FOR
    variance_standard ← variance(standard_prices)
    
    // Antithetic MC
    antithetic_prices ← empty array
    FOR i FROM 1 TO N DO
        result ← price_option_mc(S0, K, r, sigma, T, paths=100, antithetic=TRUE)
        antithetic_prices.append(result.price)
    END FOR
    variance_antithetic ← variance(antithetic_prices)
    
    // Variance Reduction Factor
    vrf ← variance_standard / variance_antithetic
    
    passed ← vrf ≥ 1.5
    
    RETURN {
        passed: passed,
        vrf: vrf,
        variance_standard: variance_standard,
        variance_antithetic: variance_antithetic,
        theoretical_vrf: 2.0,
        interpretation: IF vrf ≥ 1.9 THEN "Excellent VR"
                       ELSE IF vrf ≥ 1.5 THEN "Good VR"
                       ELSE "Poor VR (check antithetic implementation)"
    }
END FUNCTION
```

---

### 💡 Pedagogical Insights

**Key Lessons:**
1. **Never trust without testing:** MC can fail silently (wrong drift, variance)
2. **Martingale property is fundamental:** If this fails, everything else is wrong
3. **Convergence diagnostics:** Slow convergence signals high kurtosis or bias
4. **Variance reduction validation:** Must verify techniques actually work

**Common Student Mistakes:**

❌ **Mistake: Using μ (physical drift) instead of r (risk-neutral drift)**
```pseudocode
// WRONG
S_T ← S0 * exp((mu - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)
```

✅ **Correct:**
```pseudocode
// CORRECT
S_T ← S0 * exp((r - 0.5*sigma^2)*T + sigma*sqrt(T)*Z)
```

---

<a id="exercise-15-23"></a>
### Exercise 15.23: Variance Swap End-to-End Pricing

**⏱️ Estimated Time:** 3-4 hours  
**🎯 Difficulty:** ⭐⭐⭐⭐⭐ (Expert - Capstone)

#### 🎯 Learning Objectives
By completing this exercise, you will:
- Synthesize all Chapter 15 concepts into a complete workflow
- Validate option chains for arbitrage violations
- Select appropriate models for derivative pricing
- Implement variance swap replication via static hedging
- Make informed trading decisions under model uncertainty

### 💡 The Variance Swap Challenge

**What is a variance swap?**
- Contract that pays: (Realized variance - Strike variance) × Notional
- Realized variance: Average of squared daily returns
- Liquid in equity indices (SPX, VIX)
- Used to trade/hedge volatility exposure

**Why it's challenging:**
1. **Arbitrage checks:** Must validate option chain (parity, butterflies, calendars)
2. **Model selection:** Choose between BS, jump-diffusion, stochastic vol
3. **Replication:** Approximate var swap with option portfolio
4. **Incompleteness:** Model risk from unhedgeable risks
5. **Trading decision:** Synthesize all information → LONG/SHORT/PASS

**Real-world context:** This mirrors actual variance trading desk workflow. Professional traders run this analysis daily.

---

### 🏗️ End-to-End Architecture

```
         ┌──────────────────────┐
         │   Market Data Feed   │
         │   (Option Chain)     │
         └──────────┬───────────┘
                    │
         ┌──────────▼───────────┐
         │   Data Validation    │
         │   • Parity checks    │
         │   • Butterfly checks │
         │   • Calendar checks  │
         └──────────┬───────────┘
                    │
         ┌──────────▼───────────┐
         │   Model Selection    │
         │   • BS vs Jump-Diff  │
         │   • Smile analysis   │
         │   • Incompleteness   │
         └──────────┬───────────┘
                    │
         ┌──────────▼───────────┐
         │  Variance Replication│
         │  • OTM calls (K>S)   │
         │  • OTM puts (K<S)    │
         │  • Integration       │
         └──────────┬───────────┘
                    │
         ┌──────────▼───────────┐
         │  Bounds Computation  │
         │  • Model uncertainty │
         │  • Bid-ask impact    │
         └──────────┬───────────┘
                    │
         ┌──────────▼───────────┐
         │   Trading Decision   │
         │   LONG if market<fair│
         │   SHORT if market>fair│
         │   PASS if uncertain  │
         └──────────────────────┘
```

---

### 🔨 Key Algorithm: Variance Replication

```pseudocode
FUNCTION replicate_variance_swap(option_chain, S0, r, q, T)
    /*
    Purpose: Price variance swap using static option replication
    
    Theory (Neuberger 1994 log-contract; Demeterfi–Derman–Kamal–Zou 1999
    variance-swap technical note; see also Gatheral, *The Volatility
    Surface*, Ch. 11):
    
        K_var = (2·e^(rT) / T) · [ ∫₀^F  P(K)/K² dK
                                 + ∫_F^∞ C(K)/K² dK ]
    
    Where F = S0·e^((r−q)T) is the forward, P(K)/C(K) are OTM put/call
    prices, and the e^(rT) factor compensates for discounting (it
    disappears in the r=q=0 limit, leaving the often-cited
    "(2/T) ∫ V(K)/K² dK").
    
    OTM selection (we use the forward F as the split strike):
        V(K) = { Put(K)   if K < F
               { Call(K)  if K > F
    
    Discrete Approximation:
        K_var ≈ (2·e^(rT) / T) · Σᵢ [V(Kᵢ)/Kᵢ²] ΔK
    
    Inputs:
        option_chain: Array of {K, T, call_mid, put_mid, volume, OI}
        S0: Spot price
        r: Risk-free rate (continuous, annualized)
        q: Dividend yield (continuous, annualized)
        T: Maturity (years)
    
    Returns:
        {
            fair_strike: Annualized variance (squared vol)
            iv_squared: ATM implied-vol squared (comparison reference)
            convexity_adjustment: Skew-driven correction term
            adjusted_strike: fair_strike + convexity_adjustment
            replication_weights: Per-strike weights 2/(T·K²)
            strikes_used: Strike grid used in the replication sum
        }
    */
    
    // Filter to target maturity
    T_data ← [opt FOR opt IN option_chain IF opt.T ≈ T]
    T_data.sort(by="K")
    
    strikes ← [opt.K FOR opt IN T_data]
    
    // Per-strike weight: 2/(T·K²) (the e^(rT) factor is applied once at the end)
    weights ← [2 / (T * K^2) FOR K IN strikes]
    
    // Strike spacing
    delta_K ← strikes[1] - strikes[0]  // Assume constant spacing
    
    // Split at the forward F (canonical static-replication choice)
    F ← S0 * exp((r - q) * T)
    
    // Replication sum (undiscounted; discounting handled below)
    fair_strike ← 0
    
    FOR i, K IN enumerate(strikes) DO
        // Choose OTM option relative to the forward F
        IF K < F THEN
            option_value ← T_data[i].put_mid  // OTM put
        ELSE IF K > F THEN
            option_value ← T_data[i].call_mid  // OTM call
        ELSE
            option_value ← (T_data[i].call_mid + T_data[i].put_mid) / 2  // ATM-forward
        END IF
        
        // Add to variance integral (per-strike contribution)
        fair_strike ← fair_strike + weights[i] * option_value * delta_K
    END FOR
    
    // Apply the e^(rT) discount-compensation factor
    fair_strike ← exp(r * T) * fair_strike
    
    // Compare to IV²
    iv_atm ← implied_volatility_atm(T_data, S0)
    iv_squared ← iv_atm^2
    
    // Convexity adjustment (from skew)
    skew ← compute_skew(T_data, S0)
    convexity_adj ← 0.5 * skew * T  // Simplified
    
    RETURN {
        fair_strike: fair_strike,
        iv_squared: iv_squared,
        convexity_adjustment: convexity_adj,
        adjusted_strike: fair_strike + convexity_adj,
        replication_weights: weights,
        strikes_used: strikes
    }
END FUNCTION
```

---

### 💡 Final Recommendation Framework

```pseudocode
FUNCTION make_trading_decision(fair_value, market_quote, bounds, parameters)
    /*
    Decision Logic:
    - LONG if market < fair_value - threshold
    - SHORT if market > fair_value + threshold
    - PASS otherwise
    
    Threshold = max(bid_ask_width, model_risk, min_spread)
    */
    
    threshold ← max(
        parameters.bid_ask_width,
        (bounds.max - bounds.min) / 2,
        parameters.min_spread
    )
    
    IF market_quote < fair_value - threshold THEN
        action ← "LONG"
        expected_pnl ← (fair_value - market_quote) * parameters.notional
        confidence ← "HIGH" IF market_quote < bounds.min ELSE "MEDIUM"
    ELSE IF market_quote > fair_value + threshold THEN
        action ← "SHORT"
        expected_pnl ← (market_quote - fair_value) * parameters.notional
        confidence ← "HIGH" IF market_quote > bounds.max ELSE "MEDIUM"
    ELSE
        action ← "PASS"
        expected_pnl ← 0
        confidence ← "LOW"
    END IF
    
    RETURN {
        action: action,
        fair_value: fair_value,
        market_quote: market_quote,
        expected_pnl: expected_pnl,
        confidence: confidence,
        threshold: threshold,
        reasoning: explain_decision(action, fair_value, market_quote)
    }
END FUNCTION
```

---

### 📚 Summary: Phase 3 Complete!

**What We've Accomplished:**
- ✅ **Exercise 15.20:** Put-call parity scanner (complete pseudocode with diagnostics)
- ✅ **Exercise 15.21:** Incomplete market pricer (bounds + calibration)
- ✅ **Exercise 15.22:** Monte Carlo diagnostics (martingale tests)
- ✅ **Exercise 15.23:** Variance swap end-to-end (replication + decision framework)

**Pedagogical Transformation:**
- Python → Language-agnostic pseudocode
- Code comments → Extensive algorithmic explanations
- Implementation details → Design principles
- Syntax → Logic and architecture
- "How to code" → "How to think about the problem"

**Key Features Added:**
- System architecture diagrams
- Step-by-step walkthroughs
- Complexity analysis
- Testing & validation sections
- Common mistakes with fixes
- Extension challenges
- Professional context

**Student Benefits:**
1. **Language independence:** Works in Python, Julia, R, C++, MATLAB
2. **Conceptual clarity:** Understand *why* before *how*
3. **Professional practices:** Real-world patterns and diagnostics
4. **Self-assessment:** Clear pass/fail criteria
5. **Progressive difficulty:** From simple to expert-level

---

**📋 [← Back to Chapter 15](../chapters/ch15_risk_neutral_pricing_fundamental_theorems.md) | [Chapter Outline →](../chapters/CHAPTER_OUTLINE.md) | [Part A: Exercises 15.1-15.11 →](ch15_solutions_a.md) | [Part B: Exercises 15.12-15.19 →](ch15_solutions_b.md)**
