# Chapter 25: Options Data Engineering & Surface QA

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 24](ch24_timeseries_ml_volatility.md) | [Ch 26 →](ch26_hedging_backtests_execution.md) | [💡 Solutions](../solutions/ch25_solutions_a.md)

**⏱️ Reading Time**: 3-4 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐☆☆☆ (data quality concepts are straightforward)
- Mathematical: ⭐☆☆☆☆ (minimal mathematical content)
- Implementation: ⭐⭐⭐⭐☆ (data pipelines are complex engineering)
- Production: ⭐⭐⭐⭐⭐ (data quality is mission-critical; it often dominates “model work” in practice)

**🎯 Career Relevance**: 
- **Quant Researcher**: Useful - Understanding data limitations and quality issues
- **Quant Trader**: Important - Data quality directly impacts trading P&L
- **Quant Developer**: Essential - Building data infrastructure and QA systems
- **Model Risk**: Essential - Validating data quality and transformation pipelines

**Prerequisites**: 
- Ch 22: Volatility Surface Engineering (understanding what good surface data looks like)

**After this chapter, you can claim on your CV**:
- "Built market data ingestion pipeline for options data with corporate action handling and quality validation"
- "Implemented automated surface QA system with anomaly detection, alerting, and monitoring dashboards"

---

## Fast Path (10 minutes)

If you only take away 10 bullets from this chapter:

- **Treat data as a first-class model**: you need validation, monitoring, versioning, and incident response (just like pricing models).
- **Corporate actions are non-negotiable**: splits/special dividends can silently corrupt strikes, forwards, and implied vols.
- **Define a canonical mid**: naive mid = (bid+ask)/2 is fragile; prefer vega-weighted / robust mids and explicit liquidity filters.
- **Cross-check invariants beat heuristics**: put–call parity, calendar monotonicity, and basic arbitrage sanity checks catch whole classes of errors.
- **Separate “cleaning” from “fitting”**: surfaces should be built from an explicit cleaned dataset with provenance, not ad-hoc filters inside the fitter.
- **Archive what you used, not what you wish you used**: keep a versioned daily surface snapshot so backtests are reproducible.
- **Design for reconstruction**: you should be able to rebuild any historical surface deterministically from raw inputs + transformations.
- **Monitoring must be actionable**: alerts need thresholds, escalation owners, and runbooks—otherwise they are dashboard decoration.
- **Fail safely**: when data quality degrades, degrade gracefully (fallback vendors, freeze last-good surface, widen risk limits).
- **Bias toward simplicity**: the best QA systems are boring, transparent, and hard to fool.

## Table of Contents

- [Fast Path (10 minutes)](#fast-path-10-minutes)
- [🎯 Chapter Overview](#chapter-overview)
- [📚 Prerequisites & Cross-References](#prerequisites-cross-references)
- [25.1: Data Sourcing and Schema Design](#section-25-1-data-sourcing-and-schema-design)
  - [25.1.1: The Data Quality Problem](#section-25-1-1-the-data-quality-problem)
  - [25.1.2: Vendor Selection and Architecture](#section-25-1-2-vendor-selection-and-architecture)
  - [25.1.3: Schema Design for Time Series Data](#section-25-1-3-schema-design-for-time-series-data)
  - [25.1.4: Validation Rules and Quality Scoring](#section-25-1-4-validation-rules-and-quality-scoring)
  - [25.1.5: Rates and Dividends Proxies](#section-25-1-5-rates-and-dividends-proxies)
  - [25.1.6: Real-Time vs Batch Processing (SLAs)](#section-25-1-6-real-time-vs-batch-processing-slas)
- [25.2: Cleaning Pipeline and Cross-Checks](#section-25-2-cleaning-pipeline-and-cross-checks)
  - [25.2.1: The Cross-Check Imperative](#section-25-2-1-the-cross-check-imperative)
  - [25.2.2: Put-Call Parity Validation](#section-25-2-2-put-call-parity-validation)
  - [25.2.3: Calendar Spread Validation](#section-25-2-3-calendar-spread-validation)
  - [25.2.4: Corporate Action Handling](#section-25-2-4-corporate-action-handling)
- [25.3: Bid-Ask and Liquidity Filters](#section-25-3-bid-ask-and-liquidity-filters)
  - [25.3.1: The Robust Mid Problem](#section-25-3-1-the-robust-mid-problem)
  - [25.3.2: Robust Mid Calculation](#section-25-3-2-robust-mid-calculation)
  - [25.3.3: Outlier Detection](#section-25-3-3-outlier-detection)
  - [25.3.4: Stale Quote Identification](#section-25-3-4-stale-quote-identification)
  - [25.3.5: Liquidity Score and Filters](#section-25-3-5-liquidity-score-and-filters)
- [25.4: Rolling Surface Archive](#section-25-4-rolling-surface-archive)
  - [25.4.1: The Archive Imperative](#section-25-4-1-the-archive-imperative)
  - [25.4.2: Versioning Strategy](#section-25-4-2-versioning-strategy)
  - [25.4.3: Historical Reconstruction](#section-25-4-3-historical-reconstruction)
  - [25.4.4: Storage Optimization](#section-25-4-4-storage-optimization)
- [25.5: QA Dashboards and Production Monitoring](#section-25-5-qa-dashboards-and-production-monitoring)
  - [25.5.1: The Monitoring Imperative](#section-25-5-1-the-monitoring-imperative)
  - [25.5.2: Arbitrage Flag System](#section-25-5-2-arbitrage-flag-system)
  - [25.5.3: Residuals Analysis](#section-25-5-3-residuals-analysis)
  - [25.5.4: Greeks Validation](#section-25-5-4-greeks-validation)
  - [25.5.5: Alert Systems and Escalation](#section-25-5-5-alert-systems-and-escalation)
- [🎨 Common Pitfalls & Solutions](#common-pitfalls-solutions)
- [Exercises](#exercises)
- [Solutions](#solutions)
- [References](#source-attribution)
  - [**Internal Cross-Links**](#internal-cross-links)

---


<a id="chapter-overview"></a>
## 🎯 Chapter Overview

Build clean options datasets with correct corporate action handling, robust quote filtering (mid selection, outliers, staleness), versioned archives for reproducibility, and live QA monitoring. By the end, you’ll design production-grade data pipelines and dashboards that keep surfaces arbitrage-safe and interview-ready.


<a id="prerequisites-cross-references"></a>
## 📚 Prerequisites & Cross-References

**Prerequisites**: 
- Ch 11 (Black-Scholes formula for implied vol inversion)
- Ch 12 (Greeks computation for vega-based quote weights) 
- Ch 18 (Greeks computation for validation)
- Ch 22 (Volatility surface construction uses cleaned data)
- Ch 24 (Time series methods for outlier detection)

**Used In**:
- Ch 26 (Hedging backtests require historical surfaces)
- Ch 27 (Production monitoring systems continuation of QA themes)
- Ch 28 (Portfolio VaR computation uses GARCH forecasts from Ch 24)

---

<a id="25-1-data-sourcing"></a>
<a id="section-25-1-data-sourcing-and-schema-design"></a>
## 25.1: Data Sourcing and Schema Design

<a id="section-25-1-1-the-data-quality-problem"></a>
### 25.1.1: The Data Quality Problem

Bad data can cost material P&L drift before you even start modeling.

Picture this: you’ve spent months building what you believe is a great volatility surface model. You go live and trades start misfiring—your deltas are systematically off. After hours of investigation, you find the culprit: a missed corporate action corrupted weeks of historical data, and your model learned from garbage. By the time you catch it, the damage is done.

This is a common class of incident: data quality is invisible until it's catastrophically wrong.

Here's what most people don't realize: in production systems you process *huge* volumes of option quotes. A single bad quote can cascade through your entire trading infrastructure. One stale price causes your surface fitter to lock onto noise. One wrong bid–ask spread creates an “arbitrage signal” that doesn't exist. One missed dividend adjustment can invalidate a backtest.

Think of data as the foundation of a skyscraper. You can hire the world's best architects (quants) and use the finest materials (models), but if the foundation has hairline cracks, the whole building will eventually collapse. The most sophisticated SVI parameterization or SABR calibration is worthless if the underlying quotes are systematically wrong.

Here's the sobering reality: many quantitative trading and research failures trace back to **data quality and pipeline issues**, not the pricing formula itself. Your Black–Scholes implementation might be perfect, but if you're feeding it stale quotes, you're fitting to ghosts.

**Daily QA snapshot (template)**:

| Metric | What it guards against | Example alert rule |
|--------|------------------------|--------------------|
| Put–call parity violation rate | bad forwards/dividends, busted quotes | z-score vs trailing window > threshold |
| Stale quote rate | frozen feeds, exchange halts, bad dedupe | level > threshold or sudden jump |
| IV surface holes | missing strikes/expiries, bad symbology | missing coverage beyond tolerance |
| Arbitrage flags | broken mid selection, filtering errors | count spikes; investigate by bucket |
| Pipeline latency (p95) | delayed risk/pricing | breach SLA; switch to fallback mode |
| Archive completeness | irreproducible backtests | missing days/snapshots beyond tolerance |

**Real-Time Data Pipeline Architecture**:
```
Market data feeds → message bus → stream/batch processing → storage → surface construction
    ↓                     ↓                      ↓                ↓
Validation          Processing             Storage         QA Dashboard
(type, business)    (dedupe, enrich)       (partition)     (monitor)
```

**Key Insight**: Schema design is a large fraction of data engineering success. Get this wrong, and no amount of sophisticated modeling will save you.

<a id="section-25-1-2-vendor-selection-and-architecture"></a>
### 25.1.2: Vendor Selection and Architecture

Here's a question that keeps data engineers awake at night: which data vendor should you trust with your trading system? The answer frustrates everyone: it depends on what you're building, and you'll probably need more than one.

Think about it this way: a Tier‑1 vendor can offer broad coverage, consistent symbology, and strong support—but is expensive and comes with licensing constraints. Direct exchange feeds can be authoritative and low-latency—but require heavy integration work and careful entitlement handling. Low-cost API aggregators can be excellent for prototyping—but often have gaps, adjustments issues, and weaker SLAs. There’s no silver bullet.

Why does this matter so much? Because your vendor choice doesn't just affect cost—it determines your entire data architecture, your failure modes, your compliance requirements, and ultimately whether your system works when markets go crazy.

**The Vendor Selection Framework**:

We need to match vendor capabilities to use cases. Production trading demands tier‑1 reliability and clear entitlements. Backtesting can tolerate more gaps and slower refresh. Research might work fine with delayed or end-of-day feeds. The key is **knowing what you can't compromise on**.

**Mathematics**:
```
Quality Score = Σ(w_i × f_i) where w_i = weights, f_i = quality factors
Components: Uptime (0.3), Latency (0.2), Coverage (0.3), Cost (0.1), Support (0.1)
```

**Vendor decision matrix (template)**:

| Vendor type | Typical use | Strengths | Common failure modes |
|------------|-------------|-----------|----------------------|
| Tier‑1 terminal vendor | production pricing/risk | coverage, symbology, support | expensive; entitlements; occasional gaps |
| Exchange/direct feed | low‑latency trading | authoritative; low latency | integration complexity; entitlement ops |
| API aggregator | development/research | fast to integrate; cheaper | adjustments/symbology drift; stale quotes |
| Internal consolidated feed | enterprise | consistent schema; single source of truth | build/ops cost; needs strong QA |

**Real-Time vs Batch Processing Trade-offs**:

Should you build real-time or batch? It's not an either/or question—you need both, but for different purposes.

Real-time gives you millisecond-fresh data, critical when you're making markets or arbitraging tiny mispricings. But it's expensive: you need Kafka clusters, Spark streaming infrastructure, and 24/7 monitoring. Batch processing is cheaper and more debuggable—perfect for research and backtesting—but lags by hours or days.

**Use Case Mapping**:

| Strategy Type | Latency Sensitivity | Processing Mode | Typical Building Blocks |
|--------------|---------------------|-----------------|---------------|
| Market Making | Ultra-low | Streaming | feed handlers + stream compute + in-memory cache |
| Volatility Arb | Low | Streaming | message bus + stream compute + cache |
| Delta Hedging | Medium | Near-real-time | incremental updates + relational store |
| Backtesting | Low | Batch | scheduler + columnar storage |
| Research | Low | Batch | notebooks + data lake |
| Regulatory | Low | Batch | pipeline + durable store |

**Vendor Fallback & Divergence Policy**:

Here's where production systems earn their keep: when your primary vendor degrades during a volatile market, you need automatic failover that’s been designed and tested ahead of time.

**Example failover rules (tune to your SLA)**:
1. Primary→secondary failover triggers within a bounded time after detecting failure (e.g., sub-minute)
2. Auto-resume to primary only after a sustained healthy window (e.g., ≥10 minutes) to prevent thrashing
3. Divergence rule: if `|mid_primary - mid_secondary| / spot` exceeds an agreed tolerance for several consecutive snapshots, prefer the more consistent feed for that window
4. Gap-fill: backfill missing snapshots within your batch window; record provenance with a version bump

**Incident response example (hypothetical)**:

At market open, your primary feed becomes stale. A well-designed system should:
- detect staleness via heartbeats (per-symbol and global),
- fail over to a secondary feed within a bounded time,
- run divergence checks (primary vs secondary) before resuming,
- backfill the gap and record provenance/versions,
- produce a short post-mortem with root cause + preventive action.

**Data Pipeline Architecture**:

```
Market Data → Kafka → Spark Streaming → PostgreSQL → Surface Fitting
     ↓              ↓           ↓            ↓
  Validation    Processing   Storage    QA Dashboard
```

**Production Checklist: Vendor Selection & Failover**:

Before going live with your data pipeline, verify:

- [ ] **Primary vendor selected** based on use case (production, backtesting, research)
- [ ] **Secondary vendor configured** for bounded failover time (e.g., sub-minute)
- [ ] **Divergence monitoring** active with an agreed tolerance window (relative to spot/spread)
- [ ] **Auto-resume logic** implemented with a sustained “healthy window” (prevents flapping)
- [ ] **Gap-fill procedures** tested: backfill missing data within your batch window with provenance tracking
- [ ] **Heartbeat monitoring** running: detect feed staleness within your monitoring interval
- [ ] **Cost tracking** enabled: monitor vendor costs monthly and optimize
- [ ] **SLA monitoring** active: track uptime, latency (p50/p95/p99), data quality scores
- [ ] **Escalation procedures** documented: who to call when the primary feed degrades at market open
- [ ] **Runbook created**: step-by-step recovery procedures for common failure modes

**Pitfalls & Solutions**:

| Pitfall | Impact | Solution | Detection |
|---------|--------|----------|-----------|
| Single vendor dependency | Data gaps during outage | Multi-vendor architecture with auto-failover | Heartbeat monitoring |
| No fallback strategy | Trading halt | Configure secondary vendor + test failover | Quarterly DR drills |
| Poor schema design | Slow queries | Partition by date, index properly | Query performance monitoring |
| Vendor divergence undetected | Fitting to wrong prices | Real-time divergence monitoring | Statistical comparison on a schedule |
| Stale gap-fill | Incomplete historical data | Automated backfill with validation | Gap detection + reconciliation |
| Cost overruns | Budget blow-up | Vendor tiering by use case | Monthly cost reports |

**Implementation Notes**:
- Primary→secondary failover should be automatic and time-bounded
- Auto-resume to primary only after a sustained healthy window (prevents flapping)
- Gap-fill backfills missing snapshots with full lineage
- Divergence monitoring should compare “like-for-like” quotes (same contract/snapshot) and include spread-aware tolerances
- Heartbeats and staleness alerts should be configurable per feed and per symbol

---

**Takeaway**: Your vendor selection and failover strategy determine whether a brief outage is a minor blip or a material incident. Build redundancy from day one, not after your first production failure.

<a id="section-25-1-3-schema-design-for-time-series-data"></a>
### 25.1.3: Schema Design for Time Series Data

Time series data for options requires careful schema design to balance query performance, storage efficiency, and flexibility for different access patterns. But here's what most people get wrong: they design for today's queries, not tomorrow's needs.

Why does schema design matter so much? Because you'll be querying this data thousands of times per day. A poorly designed schema can turn a 50ms query into a 5-second timeout. The key is understanding your access patterns: surface construction needs fast range queries, backtesting needs historical reconstruction, and monitoring needs real-time aggregations.

**Mathematics**:
```
Storage Efficiency = (Compressed Size / Uncompressed Size) × 100%
```

**Partitioned Tables by Date/Underlying**:

```sql
CREATE TABLE options_quotes (
    symbol VARCHAR(10),
    expiry DATE,
    strike DECIMAL(10,2),
    option_type CHAR(1),
    bid DECIMAL(10,4),
    ask DECIMAL(10,4),
    last_trade DECIMAL(10,4),
    volume INTEGER,
    open_interest INTEGER,
    timestamp TIMESTAMP,
    metadata JSONB
) PARTITION BY RANGE (timestamp);
```

**Indexing Strategies**:

Composite indexes on (`symbol`, `expiry`, `strike`, `option_type`) — covering the underlying symbol, expiry, strike, and option type — provide optimal query performance for surface construction:

```sql
CREATE INDEX idx_options_composite ON options_quotes 
USING btree (symbol, expiry, strike, option_type);
```

**JSONB Metadata for Flexibility**:

```json
{
  "vendor": "vendor_primary",
  "quality_score": 95,
  "corporate_actions": [],
  "adjustment_factors": {},
  "validation_flags": {
    "put_call_parity": true,
    "calendar_spread": true,
    "outlier_check": false
  }
}
```

**Compression Strategies**:

Compression is a trade-off between storage cost and query performance. Measure it on your own data (and store both compressed and uncompressed sizes as metrics). As a rough target, many pipelines aim for material savings without making hot queries noticeably slower.

**Example scale planning (qualitative)**:
- Options quote volumes are large: design partitions and indexes assuming “too much data,” not “just enough.”
- Use tiered storage so hot data stays fast while historical archives stay cheap.

**Implementation Notes**:
- Composite indexes on (`symbol`, `expiry`, `strike`, `option_type`) — leading column should match the most common filter (per-underlying surface builds)
- JSONB for metadata flexibility
- Tiering strategy for cost optimization

**Pitfalls**:
- Poor partitioning → slow queries
- Missing indexes → timeouts
- No compression → high storage costs

<a id="section-25-1-4-validation-rules-and-quality-scoring"></a>
### 25.1.4: Validation Rules and Quality Scoring

Comprehensive validation ensures data quality before it enters the production system. We implement three layers of validation with quality scoring. But here's the key insight: validation isn't just about catching errors - it's about building confidence in your data.

Why do we need multiple validation layers? Because different types of errors require different detection methods. Type validation catches obvious mistakes, business logic validation catches domain-specific errors, and statistical validation catches subtle patterns that could indicate systematic problems.

**Mathematics**:
```
Validation Score = (Passed Checks / Total Checks) × 100
```

**Type Validation**:

- Numeric ranges: bid ≥ 0, ask ≥ bid, ask > 0, strike > 0 (deep-OTM options legitimately quote bid = 0; let liquidity filters drop them, not the type checker)
- Date formats: expiry > today, timestamp within market hours
- String validation: symbol format, option_type in ['C','P']

**Business Logic Validation**:

- Strike > 0 and reasonable (e.g., 0.1 × spot < strike < 10 × spot)
- Expiry > today and within reasonable range (1 day to 2 years)
- Volume ≥ 0, Open Interest ≥ 0
- Bid-ask spread reasonable (< 50% of mid for liquid options)

**Statistical Validation**:

- Outlier detection using Z-score and IQR methods
- Distribution checks for price and volume data
- Cross-sectional validation across strikes and maturities

**Quality Scoring Framework**:

```python
def calculate_quality_score(data):
    type_score = type_validation_pass_rate(data) * 0.3
    business_score = business_logic_pass_rate(data) * 0.4
    statistical_score = statistical_validation_pass_rate(data) * 0.3
    return type_score + business_score + statistical_score
```

**Example QA metrics (template)**:
- Type validation pass rate: `__%` (track by vendor + underlying)
- Business logic pass rate: `__%` (track top failing rules)
- Statistical validation pass rate: `__%` (flag sudden shifts)
- Overall quality score (0–100): `__` (define what “good enough” means per use case)

**Implementation Notes**:
- Real-time validation in Kafka consumers
- Batch validation in Airflow DAGs
- Quality metrics dashboard

**Pitfalls**:
- Missing validation → bad data in production
- Over-validation → data loss
- No quality scoring → unknown data quality

<a id="section-25-1-5-rates-and-dividends-proxies"></a>
### 25.1.5: Rates and Dividends Proxies

When sourcing inputs for parity and forwards, use robust proxies for rates and dividends. Index options like SPX require a continuous dividend yield; single stocks need declared dividend schedules.

**Mathematics**:
```
Put-Call Parity with Carry: C - P = S·e^(-qT) - K·e^(-rT)

Forward with Carry: F = S·e^{(r - q)T}

```

**Illustrative sensitivity to dividend input (why this matters)**:

Using the continuous-yield form, $C - P = S e^{-qT} - K e^{-rT}$.

A small yield error shifts the parity term by roughly $\Delta(C-P) \approx -S T e^{-qT} \Delta q$ (first-order).

As an order-of-magnitude check, take $S=K=100$, $T=0.25$, $r=5\\%$:
- If $q=1\\%$, then $S e^{-qT} - K e^{-rT} \approx 0.99$
- If you mistakenly use $q=3\\%$, then $S e^{-qT} - K e^{-rT} \approx 0.50$
- The difference is $\approx 0.50$ ($\approx 0.5\\%$ of spot over 3M)

**Implementation Notes**:
- Rates: prefer OIS (SOFR) for discounting; fall back to Treasury curve if OIS unavailable; record source and timestamp
- Dividends: for SPX, use index dividend yield; for single names, stitch declared dividends with trailing yield for longer horizons; persist term structures in `metadata`
- Provenance: persist `(curve_id, build_time, vendor)` to enable reconstruction

**Pitfalls**:
- Mixing Treasury and OIS indiscriminately → inconsistent forwards
- Using spot dividend yield for long tenors → bias
- Missing provenance → irreproducible results

<a id="section-25-1-6-real-time-vs-batch-processing-slas"></a>
### 25.1.6: Real-Time vs Batch Processing (SLAs)

Define explicit SLAs so engineering and trading agree on expectations.

**Mathematics/KPIs**:
```
Freshness: p95/p99 end-to-end latency budgets (streaming vs batch)
Completeness: % of expected snapshots delivered by a daily cutoff
Delivery semantics: at-least-once + idempotent writes; track drops/duplicates
Failover: time-to-detect + time-to-switch targets

```

**Example targets (illustrative; tune to your strategy)**:
- Streaming: sub-second freshness budget; failover time-bounded (e.g., sub-minute); explicit degradation mode when inputs are stale
- Batch: deterministic daily backfill; reconstruction fast enough for your research cadence; clear RPO/RTO expectations

**Implementation Notes**:
- Message bus: durable topics/streams, acknowledgements, and replay
- Consumers: idempotent writes; offsets committed post-validation; dead-letter queue for quarantined records
- Orchestration: DAG-level SLAs with on-failure callbacks; backfill windows tracked and closed

**Pitfalls**:
- No formal SLA → threshold drift and alert fatigue
- At-most-once ingestion → silent data loss
- Non-idempotent consumers → duplication on retries

---

<a id="25-2-cleaning-pipeline"></a>
<a id="section-25-2-cleaning-pipeline-and-cross-checks"></a>
## 25.2: Cleaning Pipeline and Cross-Checks

<a id="section-25-2-1-the-cross-check-imperative"></a>
### 25.2.1: The Cross-Check Imperative

Cross-checks catch a large fraction of data errors before surface fitting.

Here's a sobering thought: your individual validation rules might catch 80% of data errors, but the remaining 20% can still cost you millions. That's where cross-checks come in - they catch the subtle errors that individual validations miss.

Raw market data contains systematic errors and arbitrage violations that individual validations miss. Put-call parity violations indicate data quality issues, while calendar spread violations suggest timing or corporate action problems. These cross-checks provide confidence in data quality before expensive surface fitting operations.

Think of cross-checks as a safety net - they catch errors that individual validations miss. Market inefficiencies are rare and short-lived; persistent violations indicate data problems rather than trading opportunities. Cross-checks provide the confidence needed to proceed with surface construction.

**Example cross-check policy (template)**:
- If put–call parity is persistently outside bid–ask bounds across many contracts, treat it as a **systemic input issue** (rates/dividends/forwards, staleness, symbology).
- If calendar monotonicity is violated in clusters (same expiry bucket / same timestamp window), suspect **asynchronous updates** or **corporate action adjustments** before suspecting arbitrage.

**Key Insight**: Cross-checks catch many errors that type/range checks will never see.

<a id="section-25-2-2-put-call-parity-validation"></a>
### 25.2.2: Put-Call Parity Validation

Put-call parity is one of the most elegant arbitrage relationships in finance—and it makes an exceptional data quality detector. Here's why: if `C - P` is persistently inconsistent with your carry inputs (rates/dividends/forwards), one of two things is happening: either your data is wrong, or you've discovered a genuine arbitrage opportunity.

Which is more likely? Almost always, your data is wrong.

Think about it: real arbitrage opportunities in liquid options last milliseconds before high-frequency traders eliminate them. But your put-call parity violations persist for minutes? That's not alpha—that's bad data. Maybe your call price is stale. Maybe you missed a dividend adjustment. Maybe your risk-free rate is from yesterday.

Here's the catch most implementations miss: you can't just check mid prices. If you ignore bid-ask spreads, you'll flag thousands of false violations and waste time chasing ghosts.

Two practical details matter in QA:
1. Use the right parity form for the contract (**European vs American**, and **dividends**).
2. Respect **bid–ask bounds**. Mid-only checks create noisy false positives.

**Mathematics**:
```
European (no dividends):
  C - P = S0 - K·e^(-rT)

European with discrete dividends (PV of dividends D over [0,T]):
  C - P = S0 - D - K·e^(-rT)

European with continuous dividend yield q:
  C - P = S0·e^(-qT) - K·e^(-rT)

Bid–ask bounds (European):
  C_bid - P_ask ≤ parity_target ≤ C_ask - P_bid

American bounds (no-arbitrage, with PV of dividends D over [0,T]):
  S0 - D - K ≤ C_A - P_A ≤ S0 - K·e^(-rT)
  Reduces to S0 - K ≤ C_A - P_A ≤ S0 - K·e^(-rT) when D = 0.
  (Hull, "Options, Futures, and Other Derivatives", American put-call
   parity sections — exact section number depends on edition.)

```

**Proper Implementation with Bid-Ask Bounds**:

Naive implementations check mid-only and get swamped with false positives. The correct approach accounts for the full bid-ask envelope:

```python
def parity_target(S, K, T, r, q=0.0, pv_dividends=None):
    """
    Parity target for European options.
    - Use (q) for continuous dividend yield (e.g., index yield proxy).
    - Use pv_dividends (D) for discrete cash dividends (PV over [0,T]).
    """
    if pv_dividends is not None:
        return S - pv_dividends - K * np.exp(-r * T)
    return S * np.exp(-q * T) - K * np.exp(-r * T)


def check_put_call_parity(S, K, T, r, C_bid, C_ask, P_bid, P_ask, q=0.0, pv_dividends=None):
    """
    Check put-call parity with proper bid-ask bounds.
    Returns (gap_pct, status, details) where gap_pct is distance-to-bounds as % of spot.
    """
    target = parity_target(S, K, T, r, q=q, pv_dividends=pv_dividends)
    
    # Bid-ask bounds (no-arbitrage region):
    #   sell call (at C_bid) + buy put (at P_ask)  →  net receive C_bid - P_ask
    #     (target must be ≥ this, else a short-synthetic-forward arb is free)
    #   buy call (at C_ask) + sell put (at P_bid)  →  net pay C_ask - P_bid
    #     (target must be ≤ this, else a long-synthetic-forward arb is free)
    lower_bound = C_bid - P_ask  # Sell call at bid, buy put at ask
    upper_bound = C_ask - P_bid  # Buy call at ask, sell put at bid
    
    # Check if target lies within no-arbitrage bounds
    if lower_bound <= target <= upper_bound:
        return 0.0, "PASS", "Target within bid-ask bounds"
    
    # Distance outside the envelope (normalize by spot for a scale-free metric)
    gap = min(abs(target - lower_bound), abs(target - upper_bound))
    gap_pct = gap / max(S, 1e-12) * 100
    
    # Severity classification (illustrative; tune to your market + workflow)
    if gap_pct > 1.0:
        return gap_pct, "REJECT", "Far outside bounds (systemic issue likely)"
    if gap_pct > 0.2:
        return gap_pct, "FLAG", "Outside bounds (investigate staleness/inputs)"
    return gap_pct, "WARN", "Slightly outside bounds (bid-ask noise/asynchronicity)"
```

**How to interpret “violations” (operationally)**:
- **Within bid–ask bounds**: treat as consistent; don’t spend time here.
- **Outside bounds but isolated**: suspect stale quotes or a mis-synced contract pair.
- **Outside bounds systematically** (many strikes / many maturities): suspect dividends/rates/forwards, symbology mapping, or a feed-wide issue.

**Illustrative stale-quote example (numbers are made up)**:

Take `S=K=100`, `T=0.25`, `r=5%`, `q=1%`. Then the parity target is about `0.99`.

- If `C_bid=5.10, C_ask=5.20` and `P_bid=4.10, P_ask=4.20`, the no-arbitrage envelope is:
  - lower = `C_bid - P_ask = 0.90`
  - upper = `C_ask - P_bid = 1.10`
  - target `0.99` lies inside → **PASS**

- If the call quote is stale and prints `C_bid=4.60, C_ask=4.70` while the put updates,
  - envelope becomes `[0.40, 0.60]`
  - target `0.99` lies outside → **FLAG** (check timestamps / cross-vendor)

**Implementation Notes**:
- Real-time validation in data pipeline
- Batch validation for historical data
- Alert system for violations

**Pitfalls**:
- Ignoring bid-ask spreads → false violations
- Missing dividends → systematic errors
- No violation thresholds → inconsistent filtering

<a id="section-25-2-3-calendar-spread-validation"></a>
### 25.2.3: Calendar Spread Validation

Calendar spreads satisfy monotonicity constraints that provide additional data quality checks. The cleanest version is for **American options** (and for European options on a non-dividend-paying underlying): a longer-maturity option should not be cheaper than an otherwise identical shorter-maturity option (same strike, same option type), because the longer-dated holder can always replicate the shorter-dated payoff by exercising or holding to $T_1$.

For **European options on a dividend-paying underlying**, raw-price monotonicity at a fixed strike can fail across an ex-dividend date — the forward drops at ex-date and a longer-dated European call can briefly print below a shorter-dated one. The right cross-check is monotonicity in **forward-relative price** (or equivalently in total implied variance), not in raw $C(K, T)$. In practice, build the check on the right quantity for the contract you have: `C(T)` for American, `C(T) / B(T)` (or moneyness-aligned variants) for European with dividends.

**Mathematics**:
```
Calendar Spread Constraint (American, or European w/o dividends):
  C(T1) ≤ C(T2) for T1 < T2 (same K, same option type)
  Violation = max(0, C(T1) - C(T2)) / C(T2)

European with dividends:
  Compare forward-relative or total-variance monotonicity instead.
```

**Calendar Spread Monotonicity Constraints**:

For calls with same strike but different maturities (American, or European on a non-dividend-paying underlying):
- C(T1) ≤ C(T2) when T1 < T2 (more time = higher value)
- P(T1) ≤ P(T2) when T1 < T2 (same constraint for puts)
- For dividend-paying European underlyings, replace raw price with the forward-relative price or with total implied variance before comparing.

**Violation Thresholds**:
- >2% of mid → Flag (investigate)
- >5% of mid → Reject (likely data error)

**Practical note (why you still see “violations” in real feeds)**:
Most observed violations are caused by **asynchronous updates** (one expiry updates before another), **wide spreads**, or **mismatched carry inputs** (rates/dividends). Treat them as *data-quality signals*, not as “free arbitrage,” unless you can trade through both bid–ask spreads.

**Implementation Notes**:
- Validate across all maturity pairs
- Prefer spread-aware checks when possible (e.g., compare `C_ask(T1)` vs `C_bid(T2)` to avoid mid-only noise)
- Flag systematic violations

**Pitfalls**:
- Mid-only checks → false violations under wide spreads
- No maturity ordering → systematic errors
- Missing exception handling → data loss

<a id="section-25-2-4-corporate-action-handling"></a>
### 25.2.4: Corporate Action Handling

Corporate actions require careful handling to maintain data consistency across time. But here's what most people miss: corporate actions don't just affect the current data - they affect all historical data too.

Why are corporate actions so critical? Because they can corrupt your entire historical dataset if handled incorrectly. A missed stock split can make your historical analysis completely wrong. The key is implementing proper adjustment factors and validating continuity across action dates.

**Mathematics**:
```
Stock Split Adjustment: New Strike = Old Strike / Split Ratio
Special-Dividend Adjustment: New Strike = Old Strike - Special Dividend
(Ordinary cash dividends do NOT trigger OCC strike adjustments.)
```

**Stock Splits, Special Dividends, Spin-offs**:

**Stock Splits**:
- 4:1 split: All strikes divided by 4
- Adjustment factor = 1/split_ratio
- All historical data must be adjusted

**Special Dividends**:
- Trigger: a non-routine cash distribution per OCC adjustment rules (e.g., a one-off cash special dividend exceeding the OCC threshold)
- Strike adjustment: subtract the cash amount from every strike of the affected option series (the adjustment is applied uniformly, not only to strikes above the dividend amount)
- Timing critical: ex-date vs record date

**Spin-offs**:
- More complex adjustments
- May require new option series
- Professional data vendor essential

**Timing Considerations**:

- **Ex-date**: First trading day without dividend/split
- **Record date**: Who gets the dividend/split
- **Announcement date**: When adjustment factors determined

**Validation Across Action Dates**:

We check continuity across corporate action dates:
- Pre-action data adjusted using new factors
- Post-action data uses new strikes
- No gaps or overlaps in time series

**Illustrative example**:
- 4:1 split: strike `400 → 100`, adjustment factor `0.25`
- Validation: check continuity across the action boundary after adjustments (forwards, parity, surface smoothness)

**Implementation Notes**:
- Event sourcing pattern for corporate actions
- Rollback procedures for errors
- Validation of continuity

**Pitfalls**:
- Missed corporate actions → historical inconsistency
- Wrong adjustment factors → systematic errors
- No rollback capability → permanent corruption

---

<a id="25-3-bid-ask-filters"></a>
<a id="section-25-3-bid-ask-and-liquidity-filters"></a>
## 25.3: Bid-Ask and Liquidity Filters

<a id="section-25-3-surface-construction"></a>
This section is the bridge from “raw quotes” to “fit-worthy quotes.” Whatever rules you choose here effectively define the dataset that feeds surface construction (Ch 22). Treat quote selection and weighting as part of the model, not as a throwaway pre-processing step.

<a id="section-25-3-1-the-robust-mid-problem"></a>
### 25.3.1: The Robust Mid Problem

Naive mid introduces noise; robust methods improve surface quality.

The core problem is that the **mid** is not a tradable price, and it becomes a *terrible estimator* when spreads are wide. If you treat every mid as equally trustworthy, your fitter will happily “explain” microstructure noise and stale quotes as volatility skew.

**A quick intuition check**:
- If `bid=2.00` and `ask=3.00`, then `mid=2.50` but the spread is 40% of mid.
- In that regime, the mid is often more “a placeholder quote” than “a market consensus price.”

So the robust approach is not “find a cleverer mid.” It’s:
1. **Filter or downweight** quotes with wide spreads / staleness.
2. **Weight what matters** for hedging and risk (typically ATM-ish, high-vega contracts).

**Recommended treatment (qualitative)**:

| Bucket | Typical characteristics | Suggested treatment |
|---|---|---|
| ATM / near-ATM | tight spreads, high vega | keep; high weight |
| OTM | wider spreads, lower vega | keep if needed; downweight aggressively |
| Deep OTM | very wide spreads, tiny vega | often exclude; treat as “tail constraints” only if liquid |

**Key Insight**: Most “surface instability” bugs are really **quote selection and weighting** bugs.

<a id="section-25-3-2-robust-mid-calculation"></a>
### 25.3.2: Robust Mid Calculation

Robust mid handling is less about inventing a “better mid” and more about separating:
1. the **price estimator** you feed into IV inversion, and
2. the **weight** you give that quote in the surface fitter.

Why do we need this separation? Because naive `(bid+ask)/2` is often the least-bad point estimate, but **it should not receive equal influence** across contracts. Deep OTM options can have huge spreads and tiny vega; if you treat them like ATM options, they can dominate curvature and tail behavior for the wrong reasons.

**Mathematics**:
```
Mid = (Bid + Ask) / 2
SpreadFrac = (Ask - Bid) / max(Mid, eps)

Microprice (if you have top-of-book sizes):
  Micro = (Ask·BidSize + Bid·AskSize) / (BidSize + AskSize)

Example fitter weight (illustrative):
  w_i ∝ Vega_i / max(Spread_i, eps)^2

```

**Point estimate (mid vs microprice)**:

If you only have L1 quotes (bid/ask with no sizes), the mid is often the best available point estimate. If you also have sizes at bid/ask, microprice can be a better proxy for where the next trade is likely to occur.

```python
def microprice(bid, ask, bid_size, ask_size):
    denom = bid_size + ask_size
    if denom <= 0:
        return (bid + ask) / 2
    return (ask * bid_size + bid * ask_size) / denom
```

**Spread-aware weighting (don’t let wide spreads dominate)**:

Rather than “shifting the mid,” a common pattern is to keep a point estimate (mid/microprice) and downweight quotes with wide spreads:

```python
def quote_weight(vega, bid, ask, eps=1e-6):
    spread = max(ask - bid, eps)
    return vega / (spread * spread)
```

**Decision workflow (template)**:

1. Reject obvious bad quotes (bid ≤ 0, ask < bid, missing timestamps).
2. Choose a point estimate:
   - use microprice if you have sizes; otherwise use mid.
3. Apply staleness + spread filters (see §25.3.4 and §25.3.5).
4. Feed `price_estimate` and `weight` into the fitter (don’t treat all quotes equally).

**Implementation Notes**:
- Keep the “mid” logic simple; put sophistication into filters/weights and provenance.
- Prefer stable, explainable heuristics over clever ML at this stage (ML belongs in the *alert triage* layer, not in defining “truth”).

**Pitfalls**:
- Treating mid as tradable truth → fitting microstructure noise
- Equal-weighting all quotes → deep OTM dominates curvature
- Mixing point-estimate logic with fit weighting → hard-to-debug behavior

<a id="section-25-3-3-outlier-detection"></a>
### 25.3.3: Outlier Detection

Outlier detection is where you stop “cleaning obvious junk” and start catching the subtle errors that can still destabilize a surface fit.

Two practical rules:
1. Prefer detecting outliers in **implied vol** (or total variance) rather than raw option price.
2. Compare points **locally** (neighbors in log-moneyness and maturity), not against a global mean.

**Mathematics**:
```
Robust Z (MAD):
  z = (x - median(x_window)) / MAD(x_window),
  MAD(x_window) = median(|x - median(x_window)|)

IQR Bounds:
  [Q1 - 1.5×IQR, Q3 + 1.5×IQR]

Flag if |z| > k (e.g., 3–5) *and* the quote is not explainable by spread/staleness.
```

**Robust Z-score (local window)**:

```python
def mad(x):
    m = np.median(x)
    return np.median(np.abs(x - m))

def robust_zscore(x, x_window, k=4.0, eps=1e-12):
    m = np.median(x_window)
    s = mad(x_window)
    return (x - m) / max(s, eps)
```

**IQR Bounds**:

```python
def iqr_outlier(price, q1, q3, iqr_multiplier=1.5):
    iqr = q3 - q1
    lower_bound = q1 - iqr_multiplier * iqr
    upper_bound = q3 + iqr_multiplier * iqr
    return price < lower_bound or price > upper_bound
```

**Isolation Forest for Complex Patterns**:

For non-normal distributions, isolation forest identifies outliers by measuring how easily a point can be separated from the rest:

```python
from sklearn.ensemble import IsolationForest

def isolation_forest_outlier(prices, contamination=0.01):
    iso_forest = IsolationForest(contamination=contamination)
    outlier_labels = iso_forest.fit_predict(prices.reshape(-1, 1))
    return outlier_labels == -1
```

**Practical workflow (recommended)**:
1. Convert mid price → implied vol (skip quotes that fail IV inversion cleanly).
2. For each maturity, compute robust local residuals in log-moneyness space.
3. Flag outliers, but **quarantine first** (don’t auto-delete) until you have enough evidence.
4. Investigate by bucket: stale timestamps, symbology mismaps, carry inputs, corporate actions, and vendor divergence.

**Implementation Notes**:
- Multiple detection methods
- Ensemble approach for robustness
- Real-time flagging system

**Pitfalls**:
- Single method → missed outliers
- Too aggressive → data loss
- No ensemble → false positives

<a id="section-25-3-4-stale-quote-identification"></a>
### 25.3.4: Stale Quote Identification

Stale quotes contaminate surface fitting and must be identified and filtered. But here's the tricky part: stale quotes aren't just about time - they're also about price movement and volume activity.

Why are stale quotes so dangerous? Because they can make your surface fitting algorithm think the market is stable when it's actually moving. A stale quote from 30 minutes ago might look like a good price, but it could be completely wrong for current market conditions.

**Mathematics**:
```
Stale Quote = (Current Time - Last Update) > Threshold
Threshold = f(Moneyness, Volume, Time of Day)
```

**Time-Based Heuristics**:

```python
def is_stale_quote(timestamp, current_time, moneyness, volume):
    time_diff = (current_time - timestamp).total_seconds() / 60  # minutes
    
    # Dynamic thresholds based on moneyness and volume
    if abs(moneyness) < 0.05:  # ATM
        threshold = 5 if volume > 100 else 10
    elif abs(moneyness) < 0.20:  # Near-ATM
        threshold = 10 if volume > 50 else 15
    else:  # OTM
        threshold = 15 if volume > 10 else 30
    
    return time_diff > threshold
```

**Price-Based Heuristics**:

```python
def price_stale_check(current_price, historical_prices, threshold=0.01, eps=1e-12):
    """Flag a quote as stale if the relative move vs the last observation is tiny.

    Note: deep-OTM options can print zero, so guard the denominator with `eps`.
    """
    if len(historical_prices) < 1:
        return False

    last = historical_prices[-1]
    price_change = abs(current_price - last) / max(abs(last), eps)
    return price_change < threshold  # essentially no movement
```

**Volume-Based Heuristics**:

```python
def volume_stale_check(current_volume, avg_volume, threshold=0.1):
    if avg_volume == 0:
        return current_volume == 0
    
    volume_ratio = current_volume / avg_volume
    return volume_ratio < threshold  # Unusually low volume
```

**Time-of-Day Effects**:

Market activity varies throughout the day:
- Market open/close windows: higher activity, stricter thresholds
- Mid-session: standard thresholds
- After-hours (if applicable): different thresholds, or exclude entirely for “official” surfaces

**Implementation Notes**:
- Dynamic thresholds by moneyness
- Time-of-day adjustments
- Volume activity monitoring

**Pitfalls**:
- Fixed thresholds → inappropriate filtering
- Ignoring time-of-day → data loss
- No volume consideration → stale data

<a id="section-25-3-5-liquidity-score-and-filters"></a>
### 25.3.5: Liquidity Score and Filters

Combine spread, volume, staleness, and open interest into a single decision score to gate inclusion in fitting and risk.

**Mathematics**:
```
Normalize: 
  spread_norm = min(1, spread/mid)
  vol_norm = log(1 + volume)/log(1 + V_max)
  oi_norm = log(1 + oi)/log(1 + OI_max)
  stale_norm = min(1, age/threshold)

LiquidityScore = 0.4·(1 - spread_norm) + 0.3·vol_norm + 0.2·(1 - stale_norm) + 0.1·oi_norm

Decision: include if LiquidityScore ≥ τ; marginal [τ_low, τ) → downweight

```

**Example guardrails (illustrative; tune per market)**:
- Spread filter: reject or heavily downweight if `(ask-bid)/mid` is “too large” for your use case
- Staleness: stricter for near-ATM and during high-activity windows
- Volume/open interest: require non-trivial activity within each strike-maturity bucket

**Implementation Notes**:
- Compute per snapshot; cache briefly; expose in metadata for the fitter
- Use score as weight in objective; clamp weights for stability

**Pitfalls**:
- Static V_max/OI_max → seasonality artifacts; refresh daily
- Overweighting volume → ignores staleness during halts

---

<a id="25-4-surface-archive"></a>
<a id="section-25-4-rolling-surface-archive"></a>
## 25.4: Rolling Surface Archive

<a id="section-25-4-1-the-archive-imperative"></a>
### 25.4.1: The Archive Imperative

Immutable snapshots enable reproducibility and regulatory compliance.

Here's a scenario that keeps quants awake at night: you've been backtesting a strategy for months, but then you discover that a corporate action was handled incorrectly in your historical data. Now all your results are wrong, and you can't reproduce them. This is why immutable snapshots are so critical.

Historical data changes due to corporate actions and corrections, while regulatory requirements demand data lineage and audit trails. We need reproducible research and backtesting capabilities that can reconstruct exactly what happened at any point in time.

Think of archives as a time machine - you need to reconstruct exactly what happened. Immutable snapshots prevent data corruption, while event sourcing tracks all changes with full lineage. Versioning enables rollback and reproducibility for both research and regulatory compliance.

**Example archive KPIs (template)**:
- Compression ratio (by tier): `__`
- Reconstruction success rate (daily/weekly): `__%`
- Reconstruction time per day (p50/p95): `__`
- Rollback + replay time (for a ruleset fix): `__`
- Snapshot completeness (missing partitions/days): `__`

**Key Insight**: Immutable snapshots enable reproducibility and regulatory compliance.

<a id="section-25-4-2-versioning-strategy"></a>
### 25.4.2: Versioning Strategy

Immutable snapshots with event sourcing provide complete data lineage and rollback capabilities. But here's the key insight: versioning isn't just about tracking changes - it's about enabling reproducibility and regulatory compliance.

Why do we need immutable snapshots? Because data changes over time due to corporate actions and corrections. If you update data in place, you lose the ability to reproduce historical results. Immutable snapshots preserve the exact state at any point in time, enabling both research reproducibility and regulatory compliance.

**Mathematics**:
```
Version Key = {SYMBOL}_{YYYY-MM-DD}T{HH:MM:SS}_v{major.minor.patch}
Compression Ratio = (Uncompressed Size - Compressed Size) / Uncompressed Size
```

**Immutable Snapshots with Event Sourcing**:

```python
class DataSnapshot:
    def __init__(self, symbol, timestamp, version, data, metadata):
        self.symbol = symbol
        self.timestamp = timestamp
        self.version = version  # major.minor.patch
        self.data = data  # Immutable data
        self.metadata = metadata
        self.parent_version = None  # Lineage tracking
        self.created_at = datetime.utcnow()
```

**Version Numbering**:

- **Major**: Structural schema changes (breaking changes)
- **Minor**: Cleaning logic updates (backward compatible)
- **Patch**: Data corrections and rollbacks

**Versioning Conventions (Production)**:
- Snapshot key: `{SYMBOL}_{YYYY-MM-DD}T{HH:MM:SS}_v{major.minor.patch}` (UTC)
- Immutability: never update in place; append-only with lineage to parents
- Provenance: record parent_version, transformation hash, and inputs `(vendor, curves, ruleset)`

**Immutability Principles**:

- Never update in place
- Only append new versions
- Retain lineage to parent versions
- All changes tracked as events

**Event Sourcing Pattern**:

```python
class DataEvent:
    def __init__(self, event_type, timestamp, data, metadata):
        self.event_type = event_type  # CREATE, UPDATE, DELETE, CORRECT
        self.timestamp = timestamp
        self.data = data
        self.metadata = metadata
        self.event_id = uuid.uuid4()
```

**Example**:
- `INDEX_YYYY-MM-DDTHH:MM:SSZ_v1.2.3`
- Major: schema changes, Minor: cleaning logic, Patch: data corrections
- Track compression ratios and tier usage as *metrics* (don’t hardcode them into docs)

**Implementation Notes**:
- Event sourcing pattern
- Immutable data structures
- Lineage tracking system

**Pitfalls**:
- Mutable data → corruption risk
- No versioning → no rollback
- Missing lineage → audit failures

<a id="section-25-4-3-historical-reconstruction"></a>
### 25.4.3: Historical Reconstruction

Historical surface reconstruction enables backtesting and research with exact historical data. But here's the challenge: reconstruction isn't just about replaying data - it's about handling corporate actions and maintaining consistency.

Why is historical reconstruction so important? Because you need to be able to reproduce exactly what happened at any point in time. This isn't just about backtesting - it's about regulatory compliance, audit trails, and research reproducibility. The key is handling corporate actions correctly and maintaining data consistency.

**Mathematics**:
```
Reconstruction Success Rate = Successful Reconstructions / Total Attempts
Processing Time = f(Data Size, Complexity, Hardware)
```

**Historical Surface Rebuilding from Snapshots**:

```python
def reconstruct_surface(symbol, target_date, version=None):
    """Reconstruct surface for specific date and version"""
    snapshots = get_snapshots(symbol, target_date, version)
    
    if not snapshots:
        raise ValueError(f"No snapshots found for {symbol} on {target_date}")
    
    # Apply corporate actions in chronological order
    adjusted_data = apply_corporate_actions(snapshots)
    
    # Build surface from adjusted data
    surface = build_volatility_surface(adjusted_data)
    
    return surface
```

**Performance Optimization**:

- Parallel processing for multiple dates
- Caching of frequently accessed surfaces
- Incremental reconstruction for small changes
- Set a per-day reconstruction budget (p50/p95) that matches your backtest cadence

**Error Handling and Retry Logic**:

```python
def robust_reconstruction(symbol, target_date, max_retries=3):
    for attempt in range(max_retries):
        try:
            surface = reconstruct_surface(symbol, target_date)
            return surface
        except Exception as e:
            if attempt == max_retries - 1:
                raise
            time.sleep(2 ** attempt)  # Exponential backoff
```

**Validation of Reconstructed Data**:

```python
def validate_reconstruction(surface, reference_surface):
    """Validate reconstructed surface against reference.

    `check_arbitrage_constraints` is assumed to return a list of violations;
    the surface is considered valid when RMSE is small and the list is empty.
    `surface_rmse` is a wrapper that computes residuals between two surfaces
    (price- or vol-aligned) before delegating to the residual-based
    `calculate_rmse` defined in §25.5.3.
    """
    rmse = surface_rmse(surface, reference_surface)
    arbitrage_violations = check_arbitrage_constraints(surface)

    return {
        'rmse': rmse,
        'arbitrage_violations': arbitrage_violations,
        'valid': rmse < 0.01 and len(arbitrage_violations) == 0
    }
```

**Example reconstruction KPIs (template)**:
- Success rate: `__%` (daily/weekly)
- Time per day (p50/p95): `__`
- Top failure causes: missing corporate action, missing curve snapshot, schema drift, vendor gaps
- Recovery behavior: retry + gap-fill + quarantine with clear provenance

**Implementation Notes**:
- Parallel processing for speed
- Error handling and retry
- Validation of results

**Pitfalls**:
- No error handling → failed reconstructions
- Poor performance → slow backtesting
- No validation → corrupted data

<a id="section-25-4-4-storage-optimization"></a>
### 25.4.4: Storage Optimization

Storage optimization balances cost, performance, and accessibility across different data tiers. But here's the key insight: not all data is accessed equally, so you need different storage strategies for different data ages.

Why does storage optimization matter so much? Because options data volumes are large and storage costs can spiral out of control. The key is matching storage type to access patterns and data age.

**Mathematics**:
```
Storage Efficiency = Compressed Size / Uncompressed Size
Tier Cost = f(Access Frequency, Storage Type, Retention Period)
```

**Compression Strategies**:

```python
def compress_data(data, compression_level=6):
    """Compress data using gzip with specified level"""
    compressed = gzip.compress(
        data.encode('utf-8'), 
        compresslevel=compression_level
    )
    return compressed
# Measure compression ratio on your own data and track it as a metric.
```

**Tiering Strategy**:

```python
class StorageTier:
    def __init__(self, name, storage_type, retention_days, cost_tier):
        self.name = name
        self.storage_type = storage_type   # SSD, HDD, ObjectStore, ColdArchive
        self.retention_days = retention_days
        self.cost_tier = cost_tier         # qualitative: 'high', 'medium', 'low'

# Define storage tiers (illustrative; replace cost_tier with measured $/GB-month)
tiers = {
    'hot':  StorageTier('Hot',  'SSD',         retention_days=30,   cost_tier='high'),
    'warm': StorageTier('Warm', 'HDD',         retention_days=365,  cost_tier='medium'),
    'cold': StorageTier('Cold', 'ObjectStore', retention_days=1825, cost_tier='low'),
}
```

**Automated Tiering Policies**:

```python
def determine_tier(data_age_days, access_frequency):
    """Determine appropriate storage tier based on age and access"""
    if data_age_days <= 30:
        return 'hot'
    elif data_age_days <= 365 and access_frequency > 0.1:
        return 'warm'
    else:
        return 'cold'
```

**Archival Procedures**:

```python
def archive_old_data(cutoff_date):
    """Archive data older than cutoff date"""
    old_data = get_data_older_than(cutoff_date)
    
    for record in old_data:
        tier = determine_tier(record.age, record.access_frequency)
        move_to_tier(record, tier)
```

**Example storage KPIs (template)**:
- Compression ratio (by dataset/tier): `__`
- Query latency budgets (hot/warm/cold): `__`
- % queries hitting hot tier: `__%`
- Monthly storage cost by tier: `__` (provider-dependent; track trend)

**Implementation Notes**:
- Automated tiering policies
- Cost monitoring and optimization
- Archival procedures

**Pitfalls**:
- No compression → high costs
- Poor tiering → performance issues
- No archival → storage bloat

---

<a id="25-5-qa-dashboards"></a>
<a id="section-25-5-qa-dashboards-and-production-monitoring"></a>
## 25.5: QA Dashboards and Production Monitoring

<a id="section-25-5-1-the-monitoring-imperative"></a>
### 25.5.1: The Monitoring Imperative

Real-time monitoring catches issues before they propagate to trading.

A classic failure mode looks like this: a feed becomes partially stale (some expiries/strikes stop updating), the surface fitter keeps running, and the fitted surface slowly drifts away from reality. The first human-visible symptom is often “P&L feels wrong,” which is the worst possible alert—because it’s late, ambiguous, and expensive to diagnose.

Monitoring turns that failure mode into something actionable. Instead of discovering problems through trading outcomes, you see them through **leading indicators**: staleness rate, parity drift, arbitrage flags, fit residual patterns, and Greeks sanity checks.

**What monitoring actually prevents**:

1. **Silent data degradation**: Stale quotes that slowly poison your surface fitting
2. **Feed failures**: Partial or total outages, stalled symbols, or delayed updates
3. **Corporate action errors**: Missed splits/special dividends that corrupt strikes/forwards
4. **Arbitrage violations**: When your fitted surface allows calendar spread arbitrage
5. **Model drift**: When residual patterns shift (e.g., persistent OTM bias) and hedging performance degrades

**Dashboard template (fill with your own thresholds/values)**:

| System Component | Status | Metric | Threshold | Value | Trend (1h) |
|-----------------|--------|--------|-----------|-------|-----------|
| Data Feed | __ | Latency (p95) | __ | __ | __ |
| Put-Call Parity | __ | Violation rate | __ | __ | __ |
| Calendar Spreads | __ | Violation rate | __ | __ | __ |
| Butterfly Spreads | __ | Violation count | __ | __ | __ |
| Lee Bounds | __ | Violation count | __ | __ | __ |
| Surface Fit | __ | RMSE (vol or price) | __ | __ | __ |
| Residuals | __ | OTM bias metric | __ | __ | __ |
| Greeks | __ | Sign/monotonicity checks | __ | __ | __ |
| Storage | __ | Disk usage / ingestion lag | __ | __ | __ |

**Alert Status Summary**:
- Critical: action now (data feed down, Lee bound violation, negative gamma, etc.)
- High: investigate today (parity drift cluster, RMSE jump, staleness spike)
- Medium: investigate this week (gradual storage pressure, slow drift)
- Low: informational (no action)

**The monitoring philosophy**: Think of monitoring as a smoke detector for your trading system. It doesn't prevent fires—but it alerts you before the fire spreads from the kitchen to the whole house. Real-time dashboards provide immediate visibility into system health. Alert systems ensure the right people get notified at the right time with the right context.

**Key Insight**: Real-time monitoring catches issues before they propagate to trading. It pays for itself the first time it prevents a bad surface from reaching execution or risk.

---

**Transition to implementation**: Now that you understand *why* monitoring matters, let's examine *how* to implement it: arbitrage flagging, residual analysis, Greeks validation, and intelligent alerting.

<a id="section-25-5-2-arbitrage-flag-system"></a>
### 25.5.2: Arbitrage Flag System

Comprehensive arbitrage checking ensures data quality and prevents trading violations. But here's the key insight: arbitrage violations in your data usually indicate data problems, not trading opportunities.

Why do we need arbitrage flagging? Because arbitrage violations in your data usually indicate systematic problems rather than trading opportunities. Market inefficiencies are rare and short-lived, so persistent violations suggest data errors, timing issues, or corporate action problems.

**Mathematics**:
```
Butterfly (call convexity), general triple K1 < K2 < K3:
  (K3 - K2)·C(K1) - (K3 - K1)·C(K2) + (K2 - K1)·C(K3) ≥ 0

Equal-spacing shortcut (K2 - K1 = K3 - K2):
  C(K1) - 2·C(K2) + C(K3) ≥ 0

Lee Bounds (SVI wing slopes): b(1+|ρ|) ≤ 2
```

**Butterfly Spread Convexity Checks**:

```python
def check_butterfly_spread(strikes, prices):
    """Check butterfly spread convexity for arbitrary strike spacing.

    Convexity of C(K) for K1 < K2 < K3 (no-arbitrage):
        (K3 - K2)·C(K1) - (K3 - K1)·C(K2) + (K2 - K1)·C(K3) >= 0
    For uniformly spaced strikes this reduces to C(K1) - 2·C(K2) + C(K3) >= 0.

    `strikes` and `prices` MUST be one maturity slice, sorted by ascending strike.
    """
    if list(strikes) != sorted(strikes):
        raise ValueError("strikes must be sorted ascending and from a single maturity slice")

    violations = []

    for i in range(len(strikes) - 2):
        k1, k2, k3 = strikes[i], strikes[i+1], strikes[i+2]
        c1, c2, c3 = prices[i], prices[i+1], prices[i+2]

        butterfly_value = (k3 - k2) * c1 - (k3 - k1) * c2 + (k2 - k1) * c3
        if butterfly_value < 0:
            violations.append({
                'strikes': (k1, k2, k3),
                'butterfly_value': butterfly_value,
                'violation': abs(butterfly_value)
            })

    return violations
```

**Calendar Spread Monotonicity**:

```python
def check_calendar_spread(strikes, maturities, prices):
    """Check raw-price calendar monotonicity for American options or
    European options on a non-dividend-paying underlying.

    For European options on dividend-paying underlyings, replace `prices`
    with forward-relative prices or with total implied variance before
    calling — raw prices can violate monotonicity across ex-dividend
    dates as a feature, not a bug.

    `maturities` MUST be pre-sorted ascending and `get_prices_for_strike`
    MUST return prices aligned to that sorted order.
    """
    if list(maturities) != sorted(maturities):
        raise ValueError("maturities must be sorted ascending")

    violations = []

    for strike in strikes:
        strike_prices = get_prices_for_strike(strikes, maturities, prices, strike)

        for i in range(len(maturities) - 1):
            t1, t2 = maturities[i], maturities[i+1]
            c1, c2 = strike_prices[i], strike_prices[i+1]

            if c1 > c2:  # Violation: shorter maturity more expensive than longer
                violations.append({
                    'strike': strike,
                    'maturities': (t1, t2),
                    'prices': (c1, c2),
                    'violation': c1 - c2,
                })

    return violations
```

**Lee Bounds (example: SVI wing constraint)**:

If you fit raw SVI per maturity, the asymptotic wing slopes of total variance are $b(1 \pm \rho)$, so the larger wing is $b(1+|\rho|)$. Lee's moment formula bounds this slope by $2$ for finite moments of the underlying to exist. A simple Lee-type sanity check is therefore $b(1+|\rho|) \le 2$, with $b(1+|\rho|)$ approaching $2$ already a sign that the calibrated wings are pathologically steep. Note this is an asymptotic moment-formula bound on a single SVI slice; per-pair calendar arbitrage constraints (Gatheral–Jacquier) are tighter and depend on $T$.

```python
def check_svi_lee_bounds(svi_params_by_maturity, slack=0.0):
    """Check Lee-type bound on raw SVI: b(1+|rho|) <= 2 (with optional slack).

    Flags slices where the larger wing slope strictly exceeds the moment bound
    (after subtracting `slack` to give yourself a buffer below 2).
    """
    violations = []
    for maturity, params in svi_params_by_maturity.items():
        b = params["b"]
        rho = params["rho"]
        lee = b * (1 + abs(rho))
        if lee > 2 - slack:
            violations.append({"maturity": maturity, "b": b, "rho": rho, "lee": lee})
    return violations
```

**Real-Time Flagging System**:

```python
class ArbitrageMonitor:
    def __init__(self, thresholds):
        self.thresholds = thresholds
        self.violations = {
            'butterfly': [],
            'calendar': [],
            'lee_bounds': []
        }
    
    def check_all_constraints(self, surface):
        """Check all arbitrage constraints.

        Butterfly checks are run per-maturity slice — mixing strikes across
        maturities is meaningless. `surface.slices` is assumed to expose
        an iterable of (maturity, strikes_sorted, prices_aligned) tuples.
        """
        self.violations['butterfly'] = []
        for maturity, slice_strikes, slice_prices in surface.slices:
            self.violations['butterfly'].extend(
                check_butterfly_spread(slice_strikes, slice_prices)
            )
        self.violations['calendar'] = check_calendar_spread(
            surface.strikes, surface.maturities, surface.prices
        )
        # If using SVI:
        self.violations['lee_bounds'] = check_svi_lee_bounds(surface.svi_params_by_maturity)

        return self.get_violation_summary()
    
    def get_violation_summary(self):
        """Get summary of all violations"""
        total = sum(len(v) for v in self.violations.values())
        return {
            'butterfly_violations': len(self.violations['butterfly']),
            'calendar_violations': len(self.violations['calendar']),
            'lee_bound_violations': len(self.violations['lee_bounds']),
            'total_violations': total,
            'status': 'healthy' if total < self.thresholds.get('total', 10) else 'unhealthy'
        }
```

**Example monitoring output (template)**:
- Butterfly violations: `__` (threshold: `__`)
- Calendar violations: `__` (threshold: `__`)
- Lee-bound violations: `__` (threshold: `__`)
- Status: `healthy/unhealthy`

**Implementation Notes**:
- Real-time calculation
- Threshold-based alerting
- Dashboard visualization

**Pitfalls**:
- No arbitrage checks → trading violations
- Poor thresholds → false alarms
- No visualization → missed issues

<a id="section-25-5-3-residuals-analysis"></a>
### 25.5.3: Residuals Analysis

Residual analysis detects systematic bias and model drift in volatility surfaces. But here's the key insight: residuals aren't just about model accuracy - they're about detecting systematic problems in your data or model.

Why is residual analysis so important? Because it can detect systematic bias that individual validations miss. A small bias across many options can indicate data quality issues, model drift, or systematic problems in your surface fitting. The key is looking for patterns in the residuals.

**Mathematics**:
```
Residual = Market - Model  (choose a unit: price, implied vol, or total variance)
RMSE = √(Σ(Residual²) / N)
Bias = Σ(Residual) / N
```

**Systematic Bias Detection**:

```python
def calculate_residuals(market_prices, model_prices):
    """Calculate residuals between market and model prices"""
    residuals = market_prices - model_prices
    return residuals

def detect_systematic_bias(residuals, moneyness, maturity):
    """Detect systematic bias by moneyness and maturity"""
    bias_by_moneyness = {}
    bias_by_maturity = {}
    
    for i, residual in enumerate(residuals):
        m = moneyness[i]
        t = maturity[i]
        
        # Group by moneyness ranges
        moneyness_range = get_moneyness_range(m)
        if moneyness_range not in bias_by_moneyness:
            bias_by_moneyness[moneyness_range] = []
        bias_by_moneyness[moneyness_range].append(residual)
        
        # Group by maturity ranges
        maturity_range = get_maturity_range(t)
        if maturity_range not in bias_by_maturity:
            bias_by_maturity[maturity_range] = []
        bias_by_maturity[maturity_range].append(residual)
    
    return bias_by_moneyness, bias_by_maturity
```

**RMSE Calculation and Monitoring**:

```python
def calculate_rmse(residuals):
    """Calculate Root Mean Square Error"""
    return np.sqrt(np.mean(residuals**2))

def monitor_rmse_trend(rmse_history, threshold=0.5, window=5):
    """Monitor RMSE trend for model drift.

    Need at least 2*window points so that both the recent and the baseline
    windows are non-empty (otherwise rmse_history[:-window] is empty and
    np.mean returns NaN).
    """
    if len(rmse_history) < 2 * window:
        return 'insufficient_data'

    recent_rmse = np.mean(rmse_history[-window:])
    baseline_rmse = np.mean(rmse_history[:-window])
    if recent_rmse > threshold:
        return 'high_rmse'
    elif recent_rmse > baseline_rmse:
        return 'increasing_trend'
    else:
        return 'normal'
```

**Pattern Analysis by Moneyness/Maturity**:

```python
def analyze_residual_patterns(residuals, moneyness, maturity):
    """Analyze residual patterns across dimensions"""
    patterns = {}
    
    # OTM bias detection
    otm_residuals = residuals[abs(moneyness) > 0.2]
    patterns['otm_bias'] = np.mean(otm_residuals)
    
    # Short maturity bias
    short_maturity_residuals = residuals[maturity < 0.25]
    patterns['short_maturity_bias'] = np.mean(short_maturity_residuals)
    
    # Skew bias
    call_residuals = residuals[moneyness > 0]
    put_residuals = residuals[moneyness < 0]
    patterns['skew_bias'] = np.mean(call_residuals) - np.mean(put_residuals)
    
    return patterns
```

**Alert Thresholds**:

```python
class ResidualMonitor:
    def __init__(self, thresholds):
        self.thresholds = thresholds
    
    def check_alerts(self, residuals, patterns):
        """Check for alert conditions"""
        alerts = []
        
        rmse = calculate_rmse(residuals)
        if rmse > self.thresholds['rmse']:
            alerts.append(f'High RMSE: {rmse:.3f} > {self.thresholds["rmse"]}')
        
        if abs(patterns['otm_bias']) > self.thresholds['otm_bias']:
            alerts.append(f'OTM bias: {patterns["otm_bias"]:.3f}')
        
        if abs(patterns['skew_bias']) > self.thresholds['skew_bias']:
            alerts.append(f'Skew bias: {patterns["skew_bias"]:.3f}')
        
        return alerts
```

**Example residual dashboard (template)**:
- Mean residual (by bucket): `__`
- RMSE (rolling): `__`
- OTM bias metric: `__`
- Skew bias metric: `__`
- Action rule: alert on *jumps* and *persistence*, not on single noisy snapshots

**Implementation Notes**:
- Real-time residual calculation
- Pattern detection algorithms
- Alert system integration

**Pitfalls**:
- No residual analysis → model drift
- Poor thresholds → missed issues
- No pattern detection → systematic errors

<a id="section-25-5-4-greeks-validation"></a>
### 25.5.4: Greeks Validation

Greeks validation ensures computational accuracy and model consistency. But here's the key insight: Greeks validation isn't just about checking calculations - it's about ensuring your model makes economic sense.

Why do we need Greeks validation? Because incorrect Greeks can lead to terrible hedging decisions. If your delta is wrong, your hedge ratios are wrong. If your vega is negative, your volatility sensitivity is wrong. The key is validating both the calculations and the economic properties.

**Mathematics**:
```
Delta bounds: 0 ≤ Δ_call ≤ 1 and -1 ≤ Δ_put ≤ 0
Delta monotonicity (in strike): Δ(K) is non-increasing in K (fixed T)
Positive Vega: ∂C/∂σ ≥ 0
Positive Gamma: ∂²C/∂S² ≥ 0
```

**Delta Monotonicity Checks**:

```python
def check_delta_monotonicity(strikes, deltas):
    """Check that delta is non-increasing with strike (calls and puts)."""
    violations = []
    
    for i in range(len(strikes) - 1):
        if deltas[i] < deltas[i+1]:  # Delta should not increase with strike
            violations.append({
                'strikes': (strikes[i], strikes[i+1]),
                'deltas': (deltas[i], deltas[i+1]),
                'violation': deltas[i+1] - deltas[i]
            })
    
    return violations
```

**Positive Vega/Gamma Validation**:

```python
def validate_positive_greeks(vegas, gammas, tolerance=1e-6):
    """Validate that vega and gamma are positive"""
    vega_violations = vegas < -tolerance
    gamma_violations = gammas < -tolerance
    
    return {
        'vega_violations': np.sum(vega_violations),
        'gamma_violations': np.sum(gamma_violations),
        'vega_violation_indices': np.where(vega_violations)[0],
        'gamma_violation_indices': np.where(gamma_violations)[0]
    }
```

**Cross-Method Validation**:

```python
def cross_validate_greeks(analytical_greeks, numerical_greeks, tolerances=None):
    """Compare analytical vs numerical Greeks with per-greek tolerances.

    A single absolute tolerance does not work across Greeks: delta is unit-bounded
    in [-1, 1], gamma scales with 1/(S·sigma·sqrt(T)), vega scales with S·sqrt(T),
    and theta is per-year. Set per-greek tolerances calibrated against your
    bumping scheme (e.g. central-difference step size, units of measure).
    """
    if tolerances is None:
        # Illustrative defaults (calibrate to your numerical scheme):
        tolerances = {'delta': 1e-4, 'gamma': 1e-4, 'vega': 1e-3, 'theta': 1e-2}

    differences = {
        'delta': np.abs(analytical_greeks['delta'] - numerical_greeks['delta']),
        'gamma': np.abs(analytical_greeks['gamma'] - numerical_greeks['gamma']),
        'vega':  np.abs(analytical_greeks['vega']  - numerical_greeks['vega']),
        'theta': np.abs(analytical_greeks['theta'] - numerical_greeks['theta']),
    }

    validation_results = {}
    for greek, diff in differences.items():
        max_diff = np.max(diff)
        mean_diff = np.mean(diff)
        validation_results[greek] = {
            'max_difference': max_diff,
            'mean_difference': mean_diff,
            'passes': max_diff < tolerances[greek],
        }

    return validation_results
```

**Tolerance Setting**:

```python
class GreeksValidator:
    def __init__(self, tolerances):
        self.tolerances = tolerances
    
    def validate_all_greeks(self, surface):
        """Validate all Greeks with appropriate tolerances"""
        results = {}
        
        # Delta monotonicity
        delta_violations = check_delta_monotonicity(
            surface.strikes, surface.deltas
        )
        results['delta_monotonicity'] = {
            'violations': len(delta_violations),
            'passes': len(delta_violations) == 0
        }
        
        # Positive vega/gamma
        positive_validation = validate_positive_greeks(
            surface.vegas, surface.gammas
        )
        results['positive_greeks'] = positive_validation
        
        # Cross-method validation
        cross_validation = cross_validate_greeks(
            surface.analytical_greeks, surface.numerical_greeks
        )
        results['cross_validation'] = cross_validation
        
        return results
```

**Example Greeks QA summary (template)**:
- Delta bounds violations: `__`
- Delta monotonicity violations (by expiry): `__`
- Negative vega/gamma violations: `__`
- Cross-method max/mean diffs: `__`

**Implementation Notes**:
- Real-time Greeks calculation
- Validation rules engine
- Tolerance-based alerting

**Pitfalls**:
- No Greeks validation → model errors
- Poor tolerances → false alarms
- No cross-validation → method drift

<a id="section-25-5-5-alert-systems-and-escalation"></a>
### 25.5.5: Alert Systems and Escalation

Comprehensive alert system ensures rapid response to data quality issues. But here's the key insight: alert systems aren't just about notifying people - they're about ensuring the right people get notified at the right time with the right information.

Why do we need sophisticated alert systems? Because data quality issues can cascade quickly through your trading system. A single bad data point can cause systematic problems that are expensive to diagnose and unwind. The key is having the right escalation procedures and response times for different types of issues.

**Mathematics**:
```
Alert Severity = f(Violation Count, Impact, Urgency)
Response Time = f(Severity, Escalation Level)
```

**Severity Levels**:

```python
class AlertSeverity:
    CRITICAL = "critical"  # Immediate response required
    HIGH = "high"         # 1 hour response
    MEDIUM = "medium"     # 24 hour response
    LOW = "low"          # Weekly review

class Alert:
    def __init__(self, severity, message, metric, threshold, current_value):
        self.severity = severity
        self.message = message
        self.metric = metric
        self.threshold = threshold
        self.current_value = current_value
        self.timestamp = datetime.utcnow()
        self.acknowledged = False
        self.resolved = False
```

**Escalation Procedures**:

```python
class EscalationManager:
    def __init__(self, escalation_rules):
        self.escalation_rules = escalation_rules
        self.alert_history = []
    
    def process_alert(self, alert):
        """Process alert and determine escalation"""
        self.alert_history.append(alert)
        
        if alert.severity == AlertSeverity.CRITICAL:
            self.escalate_immediately(alert)
        elif alert.severity == AlertSeverity.HIGH:
            self.escalate_within_hour(alert)
        elif alert.severity == AlertSeverity.MEDIUM:
            self.escalate_within_day(alert)
    
    def escalate_immediately(self, alert):
        """Critical alerts: PagerDuty + Slack + Email"""
        self.send_pagerduty_alert(alert)
        self.send_slack_alert(alert, channel="#critical-alerts")
        self.send_email_alert(alert, recipients=["oncall@yourorg.com"])
    
    def escalate_within_hour(self, alert):
        """High alerts: Slack + Email"""
        self.send_slack_alert(alert, channel="#data-quality")
        self.send_email_alert(alert, recipients=["data-quality@yourorg.com"])
    
    def escalate_within_day(self, alert):
        """Medium alerts: Email only"""
        self.send_email_alert(alert, recipients=["data-quality@yourorg.com"])
```

**Response Time Requirements**:

```python
class ResponseTimeTracker:
    def __init__(self):
        self.response_times = {}
    
    def record_response(self, alert_id, response_time):
        """Record response time for alert"""
        self.response_times[alert_id] = response_time
    
    def check_sla_compliance(self, alert, response_time_seconds):
        """Check if a response time meets the SLA (illustrative defaults)."""
        if alert.severity == AlertSeverity.CRITICAL:
            return response_time_seconds <= 300  # 5 minutes
        elif alert.severity == AlertSeverity.HIGH:
            return response_time_seconds <= 3600  # 1 hour
        elif alert.severity == AlertSeverity.MEDIUM:
            return response_time_seconds <= 86400  # 24 hours
        return True
```

**Alert Fatigue Prevention**:

```python
class AlertFatiguePrevention:
    def __init__(self, cooldown_periods, deduplication_window):
        self.cooldown_periods = cooldown_periods
        self.deduplication_window = deduplication_window
        self.recent_alerts = {}
    
    def should_send_alert(self, alert):
        """Determine if alert should be sent based on fatigue rules"""
        alert_key = f"{alert.metric}_{alert.severity}"
        
        # Check cooldown period
        if alert_key in self.recent_alerts:
            last_alert_time = self.recent_alerts[alert_key]
            cooldown = self.cooldown_periods.get(alert.severity, 300)
            # Use total_seconds(): timedelta.seconds caps at 86399 (seconds-of-day)
            # and would silently break cooldowns longer than 24h.
            elapsed = (datetime.utcnow() - last_alert_time).total_seconds()
            if elapsed < cooldown:
                return False
        
        # Update recent alerts
        self.recent_alerts[alert_key] = datetime.utcnow()
        return True
```

**Example severity mapping (template)**:
- Critical: feed down, Lee-bound violation, negative gamma/vega, “surface build failed”
- High: parity drift cluster, staleness spike, RMSE jump, residual pattern shift
- Medium: slow storage pressure, gradual drift, repeated low-grade vendor divergence
- Low: informational or “watch” signals

**Production Checklist: Alert Systems & Monitoring**:

Before going live, ensure your monitoring covers:

- [ ] **Arbitrage monitoring** active: butterfly, calendar, Lee bounds checked every snapshot
- [ ] **Residual analysis** running: RMSE, bias, pattern detection updated on a regular cadence
- [ ] **Greeks validation** enabled: delta monotonicity, positive vega/gamma, cross-method checks
- [ ] **Quality scoring** operational: composite score (0-100) for each underlying, updated real-time
- [ ] **Critical alerts configured**: on-call paging for hard failures and hard no-arbitrage breaks
- [ ] **High alerts configured**: chat + email for actionable drift and degradation
- [ ] **Medium alerts configured**: email/ticketing for slow-moving issues
- [ ] **Alert fatigue prevention**: cooldowns + deduplication windows configured and reviewed
- [ ] **Escalation procedures** documented and tested: who gets called when, response time SLAs
- [ ] **Dashboard accessible**: live dashboard visible to owners and on-call
- [ ] **Runbooks created**: Investigation procedures for each alert type
- [ ] **Historical analysis**: 30-day lookback to tune thresholds and reduce false positives

**Alert Configuration Table**:

| Alert Type | Example Trigger Condition | Severity | Channels | Response Target | Cooldown |
|-----------|------------------|----------|----------|--------------|----------|
| Lee bound violation | Any maturity (fit params invalid) | Critical | On-call paging | Minutes | Minutes |
| Negative gamma/vega | Any contract bucket | Critical | On-call paging | Minutes | Minutes |
| Data feed down | Missed heartbeats / no updates | Critical | On-call paging | Minutes | Minutes |
| Parity drift cluster | Many strikes, same timestamp window | High | Chat + Email | Hours | Minutes |
| Staleness spike | % stale jumps above baseline | High | Chat + Email | Hours | Minutes |
| Storage pressure | Ingestion lag / disk saturation trend | Medium | Email/Ticket | Day | Hours |

**Implementation Notes**:
- On-call paging for critical alerts (immediate wake-up call)
- Chat channel for high-severity team visibility
- Email/ticketing for medium-severity issues
- Cooldown periods prevent alert spam during known issues
- Escalation ladder: define owners for each severity and test it (table-top exercises)

**Pitfalls & Solutions**:

| Pitfall | Impact | Solution | Prevention |
|---------|--------|----------|-----------|
| No alert system | Issues propagate to trades | Implement comprehensive monitoring | Build from day one |
| Alert fatigue | Team ignores critical alerts | Tune thresholds; add cooldowns | Monthly false-positive review |
| Poor escalation | Slow response (hours) | Document procedures; test quarterly | Escalation drills every quarter |
| False positives | Alert fatigue, ignored signals | Proper thresholds; statistical testing | Calibrate on historical data; review monthly |
| Missing context | "Alert fired" with no detail | Rich alerts with data + graphs | Alert template with context |
| No runbooks | "What do I do?" panic | Create investigation procedures | One runbook per alert type |

---

**Takeaway**: A good alert system doesn't just tell you something's wrong—it tells you *what's* wrong, *why* it matters, and *what to do* about it. Invest in alert design early; your 3 AM self will thank you.

---

<a id="common-pitfalls-solutions"></a>
## 🎨 Common Pitfalls & Solutions

1. **Vendor downtime**: Single vendor dependency → data gaps
   - **Solution**: Implement fallback sources, time-bounded failover, and safe degradation modes

2. **Corporate action errors**: Missed splits → historical inconsistency
   - **Solution**: Validate continuity, implement rollback

3. **Stale quote usage**: Use old quotes → surface errors
   - **Solution**: Implement staleness detection with market-appropriate thresholds and runbooks

4. **Naive mid calculation**: (Bid+Ask)/2 → noise in OTM strikes
   - **Solution**: Keep a simple point estimate (mid/microprice) but use spread-aware filters and weights

5. **Over-aggressive filtering**: Remove too much data → information loss
   - **Solution**: Balance quality vs coverage, monitor data loss

6. **Missing validation**: Skip put-call parity → arbitrage violations
   - **Solution**: Implement cross-checks with bid–ask bounds; treat systematic drift as an incident

7. **Storage inefficiency**: Uncompressed data → high costs
   - **Solution**: Implement compression + tiering; track compression and access metrics

8. **No rollback capability**: Data errors → permanent corruption
   - **Solution**: Implement versioning, immutable snapshots

9. **Poor monitoring**: No alerts → issues propagate to trading
   - **Solution**: Implement real-time dashboards, alert systems

10. **Data without context**: Clean data without understanding → wrong decisions
    - **Solution**: Document everything, maintain data lineage

---

## Exercises

This chapter currently has no formal exercises in the repo. If you want practice, try:

1. Design a minimal options quote schema (fields + types) that supports surface building and QA.
2. Implement a put–call parity **bounds** checker (bid/ask) on a small synthetic dataset and report violation rates by bucket.
3. Specify a daily QA dashboard: 5 metrics, alert thresholds, and the corresponding runbook actions.

## Solutions

- [Solutions](../solutions/ch25_solutions_a.md)

---

<a id="source-attribution"></a>
## References

<a id="primary-references"></a>
- Kleppmann (2017), *Designing Data-Intensive Applications* — data modeling, storage, and stream processing.
- Hull (2017), *Options, Futures, and Other Derivatives* — parity bounds, no‑arbitrage checks, and conventions.
- Gatheral (2006), *The Volatility Surface* — implied vol surfaces and smile mechanics.
- DAMA International (2017), *DAMA-DMBOK2* — data quality dimensions and governance.
- O'Hara (2015), *High Frequency and Electronic Trading* — microstructure, quoting, and bid–ask behavior.
- Beyer et al. (2016), *Site Reliability Engineering* — monitoring, incident response, and SLO thinking.

<a id="internal-cross-links"></a>
### **Internal Cross-Links**
- **Ch 11**: Black-Scholes formula (for implied vol inversion)
- **Ch 12**: Greeks computation (for vega-based quote weights)
- **Ch 18**: Greeks computation (for validation)
- **Ch 22**: Volatility surface construction (uses cleaned data)
- **Ch 24**: Time series methods (for outlier detection)

---

## 📋 Quick Reference Card — Chapter 25: Options Data Engineering & Surface QA {#quick-ref-25}

### 🎯 Five Must-Knows

1. **Put-Call Parity Bounds (European)**: compute the parity target and verify it lies within the bid–ask envelope  
   $C_{bid} - P_{ask} \le \text{target} \le C_{ask} - P_{bid}$ → See [§25.2.2](#section-25-2-2-put-call-parity-validation)

2. **Spread-Aware Quote Weights**: keep a simple point estimate (mid/microprice) but downweight wide spreads  
   Example: $w_i \propto V_i / S_i^2$ (with $V_i$ = vega and $S_i$ = spread) → See [§25.3.2](#section-25-3-2-robust-mid-calculation)

3. **Corporate Action Handling**: Stock splits, special dividends, and spin-offs require strike/premium adjustments  
   2:1 split → $K' = K/2$ and per-share premium $C' = C/2$ (contract size doubles, so contract notional is unchanged); special dividends shift the strike by the cash amount on ex-date → See [§25.2.4](#section-25-2-4-corporate-action-handling)

4. **Calendar Spread Arbitrage**: with $T_1 \lt T_2$ (same strike, same option type) we expect $C(T_1) \le C(T_2)$  
   Violations indicate bad data or rates/dividends errors; tolerate spread noise via $C(T_2) - C(T_1) \gt -s$ (with $s$ = spread tolerance) → See [§25.2.3](#section-25-2-3-calendar-spread-validation)

5. **Outlier Detection (Local + Robust)**: work in IV/variance and use local robust scores (median/MAD)  
   Flag outliers for quarantine + triage (don’t auto-delete blindly) → See [§25.3.3](#section-25-3-3-outlier-detection)

---

### ⚠️ Three Common Pitfalls

1. **Ignoring bid-ask spreads**: treating mid as tradeable truth under wide spreads  
   → **Fix**: spread-aware filters + weights; prefer bounds-based checks over mid-only checks

2. **Missing corporate actions**: Using pre-split strikes post-split (e.g., on a 2:1 split a strike of USD 100 should become USD 50)  
   → **Fix**: Maintain corporate action calendar; cross-check with vendor data; validate with put-call parity

3. **Stale quote handling**: Including yesterday's quotes in today's surface because vendor didn't update  
   → **Fix**: Timestamp validation; staleness rules by market/session; safe degradation modes

---

### 💡 Three Interview Questions

1. **How would you detect and handle a bad dividend input that causes put-call parity violations?**  
   **Answer**: Detect by computing a parity “gap” relative to bid–ask bounds across strikes and maturities. If the gap is systematic (not isolated), suspect dividend/carry inputs. Fix by: (a) cross-check dividends with independent sources, (b) back out an implied dividend curve (fit $q$ or discrete $D$ to minimize parity gaps), (c) quarantine affected buckets, (d) fall back to last-known-good carry inputs while you investigate.

2. **You observe calendar spread violations: 30-day call is more expensive than 60-day call. What could cause this and how do you fix it?**  
   **Answer**: Possible causes: (a) rates or dividends error (check if $r$ or $q$ mismatched across maturities), (b) stale quote on one maturity (check timestamps), (c) corporate action pending (e.g., special dividend between T1 and T2), (d) liquidity event (front month squeezed due to gamma hedging). Fix: validate inputs (r, q, timestamps), check corporate action calendar, compare with other vendors, and if no clear cause, reject the violating quotes.

3. **How do you design a QA system to catch data quality issues before they reach traders?**  
   **Answer**: Implement multi-layer checks: (1) schema validation, (2) cross-checks (parity/calendar/convexity), (3) outlier detection (robust local residuals), (4) staleness checks, (5) time-series sanity checks (surface shifts beyond tolerance), (6) alerting with runbooks, (7) a quarantine + manual review queue. Use traffic lights: green = pass, yellow = warnings but usable, red = quarantine and alert.

---

### ✓ Two Production Checks

1. **Put-Call Parity (Bounds-Based)**: parity target should lie inside the bid–ask envelope; if failures cluster, suspect carry inputs, staleness, symbology, or corporate actions.

2. **Surface Shape Sanity**: check monotonicity/convexity flags and “surface holes” (missing buckets) before using a surface for execution or risk.

---

### 🔗 Related Chapters

- [Ch 11: Black-Scholes Model](ch11_black_scholes_model_via_replication.md) — Put-call parity and implied vol calculation
- [Ch 22: Volatility Surface Engineering](ch22_volatility_surface_engineering.md) — Surface construction from cleaned data
- [Ch 24: Time Series & ML](ch24_timeseries_ml_volatility.md) — Outlier detection using GARCH residuals

---
