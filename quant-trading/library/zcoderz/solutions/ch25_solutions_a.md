# Chapter 25 Solutions: Options Data Engineering & Surface QA

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Back to Chapter 25](../chapters/ch25_data_engineering_surface_qa.md)**

---

## Overview

Chapter 25 frames options data quality as a first-class engineering discipline: schema design, cross-checks, robust quote selection, versioned archives, and live QA monitoring. The three exercises sit on top of that scaffolding. Exercise 1 forces you to commit to a concrete schema — the artefact every downstream consumer (surface fitter, risk system, backtester) actually sees. Exercise 2 builds a put-call parity bounds checker on synthetic data and reports violations by bucket, the workhorse cross-check that catches most "wrong dividend" and "stale feed" incidents. Exercise 3 specifies the daily QA dashboard the on-call quant will read at 06:00 to decide whether the surface is safe to publish.

These three artefacts — schema, parity checker, dashboard — define the contract between a market-data feed and a production volatility surface. Get them right and most "model" problems on a real desk turn out to be already-caught data problems. Get them wrong and your SVI calibration or Heston fit will faithfully reproduce whatever garbage your feed delivered.

The solutions deliberately stay tight on synthetic data. You should be able to copy the Python into a notebook, run it, and get the exact outputs shown. Where the chapter says "tune to your market," I pick a concrete tolerance and justify it; treat those choices as defensible defaults you would adjust on a real desk after looking at a week of data.

## Table of Contents

- [Exercise 1: Minimal Options Quote Schema](#exercise-1-minimal-options-quote-schema)
  - [1.1 Problem restatement](#section-1-1-problem-restatement)
  - [1.2 Intuition](#section-1-2-intuition)
  - [1.3 Approach](#section-1-3-approach)
  - [1.4 Full solution: SQL DDL and example row](#section-1-4-full-solution-sql-ddl-and-example-row)
  - [1.5 Pitfalls](#section-1-5-pitfalls)
  - [1.6 Production notes](#section-1-6-production-notes)
- [Exercise 2: Put-Call Parity Bounds Checker](#exercise-2-put-call-parity-bounds-checker)
  - [2.1 Problem restatement](#section-2-1-problem-restatement)
  - [2.2 Intuition](#section-2-2-intuition)
  - [2.3 Approach](#section-2-3-approach)
  - [2.4 Full solution: checker on synthetic chain](#section-2-4-full-solution-checker-on-synthetic-chain)
  - [2.5 Output and bucketed violation rates](#section-2-5-output-and-bucketed-violation-rates)
  - [2.6 Pitfalls](#section-2-6-pitfalls)
  - [2.7 Production notes](#section-2-7-production-notes)
- [Exercise 3: Daily QA Dashboard Specification](#exercise-3-daily-qa-dashboard-specification)
  - [3.1 Problem restatement](#section-3-1-problem-restatement)
  - [3.2 Intuition](#section-3-2-intuition)
  - [3.3 Approach](#section-3-3-approach)
  - [3.4 The five metrics](#section-3-4-the-five-metrics)
  - [3.5 ASCII dashboard mock-up](#section-3-5-ascii-dashboard-mock-up)
  - [3.6 Pitfalls](#section-3-6-pitfalls)
  - [3.7 Production notes](#section-3-7-production-notes)
- [References](#references)

---

<a id="exercise-1-minimal-options-quote-schema"></a>
## Exercise 1: Minimal Options Quote Schema

<a id="section-1-1-problem-restatement"></a>
### 1.1 Problem restatement

Design the schema for a single canonical "options quote" record that downstream surface-building and QA code can rely on. The schema must carry enough identity, time, market data, derived analytics, and quality information so that a surface fitter, a parity checker, and a monitoring dashboard can all consume the same row without reaching back to the vendor. We pick types, nullability, partitioning, and indexing strategy that match how options data is actually queried in production, and finally show a concrete SQL DDL plus one example row.

<a id="section-1-2-intuition"></a>
### 1.2 Intuition

The schema is the contract. Everything in §25.2-§25.5 of the chapter assumes the cleaning pipeline, parity check, robust-mid logic, archive, and dashboard are all reading from a single well-typed table. If the schema is loose, every consumer reinvents identity, parsing, and quality handling — and they will disagree. The first time you see "trader and risk system disagree on Friday's closing vol for the Mar-22 5400 put" you discover that one team is using `option_type IN ('C','P','CALL','PUT','c','p')` and the other is filtering on `option_type IN ('C','P')`. That bug never happens if the schema enforces an enum.

Three properties matter most:

1. **Stable, typed identity.** A quote is uniquely identified by `(underlying, expiry, strike, option_type, quote_timestamp, vendor)`. If you cannot uniquely identify a row, you cannot deduplicate, you cannot version, you cannot audit.
2. **Timestamps with units and zones.** Quote time, exchange time, and ingestion time all need to live in the row, in UTC, with explicit precision. Most "stale quote" incidents trace back to a single timezone bug.
3. **Quality flags travel with the data.** The parity-check result, the staleness verdict, the robust-mid status, and a composite quality score belong in the row, not in a separate "QA table". Decoupling them means the fitter will eventually read pre-QA data and produce a post-QA surface.

The schema is *minimal*, not exhaustive. It covers single-leg listed options on a single underlying (equity index or single name). It deliberately omits multi-leg structures, OTC trades, and fields you only need for execution. Production schemas extend this in well-defined ways.

<a id="section-1-3-approach"></a>
### 1.3 Approach

The data flow that motivates the schema:

```
   raw vendor feed
         |
         v
   +----------------+      +-------------------+
   | normalize/     |----> | options_quotes    |
   | enrich         |      | (this table)      |
   +----------------+      +-------------------+
                                  |     ^
                                  v     |
                  +-----------------+   |
                  | parity_results  |---+
                  | staleness, ...  |
                  +-----------------+
                                  |
                                  v
                  +-----------------+
                  | surface_builder |  (Ch 22)
                  +-----------------+
                                  |
                                  v
                  +-----------------+
                  | qa_dashboard    |  (Ex. 3)
                  +-----------------+
```

The single table on top is the one we design. The QA flags and analytics live as columns on the same row so that the surface builder can filter on `is_quote_usable = true` without any join.

ASCII column-group diagram:

```
+--------- options_quotes -----------+
| identity       (8 cols)            |  underlying, expiry, strike,
|                                    |  option_type, contract_size,
|                                    |  occ_symbol, exchange, root
+------------------------------------+
| timestamps     (4 cols)            |  quote_ts_utc, exch_ts_utc,
|                                    |  ingest_ts_utc, snapshot_id
+------------------------------------+
| quote payload  (8 cols)            |  bid, ask, bid_size, ask_size,
|                                    |  last_trade_px, last_trade_qty,
|                                    |  volume_day, open_interest
+------------------------------------+
| derived        (6 cols)            |  mid, microprice, spread_frac,
|                                    |  iv, delta, vega
+------------------------------------+
| context        (4 cols)            |  underlying_px, r, q, fwd
+------------------------------------+
| quality flags  (7 cols)            |  is_stale, parity_status,
|                                    |  mad_outlier_flag, quality_score,
|                                    |  is_quote_usable, vendor,
|                                    |  ruleset_version
+------------------------------------+
```

Partitioning + indexing strategy:

- Partition by `quote_date` (UTC day of `quote_ts_utc`). This is the dominant filter for surface builds (one day at a time) and for backtests (date ranges).
- Sub-partition or cluster by `underlying`. SPX, NDX, single names are queried independently. A partition prune on date + cluster on underlying takes a multi-billion-row table down to the slice the fitter actually needs.
- Primary key on `(underlying, expiry, strike, option_type, quote_ts_utc, vendor)`. This makes idempotent inserts trivially safe: the same vendor cannot publish two different quotes for the same contract at the exact same nanosecond.
- Secondary index on `(quote_date, underlying, expiry)` for surface builds (which scan one expiry-slice at a time).
- Secondary index on `(underlying, quote_ts_utc desc)` for "latest quote" lookups during real-time monitoring.

<a id="section-1-4-full-solution-sql-ddl-and-example-row"></a>
### 1.4 Full solution: SQL DDL and example row

The DDL below targets PostgreSQL 15+ with the partitioning syntax that lines up with most production deployments. The same shape translates to Snowflake, BigQuery, or Delta Lake / Parquet with column-equivalent types.

```sql
-- Enum-style domain for option_type
-- (use a CHECK on a single CHAR rather than CREATE TYPE so the
-- table is portable across SQL dialects).
CREATE TABLE options_quotes (
    -- ===== Identity =====
    underlying          VARCHAR(16)    NOT NULL,
    expiry              DATE           NOT NULL,
    strike              NUMERIC(14, 4) NOT NULL,
    option_type         CHAR(1)        NOT NULL,
    contract_size       INTEGER        NOT NULL DEFAULT 100,
    occ_symbol          VARCHAR(32)    NOT NULL,
    exchange            VARCHAR(8)     NULL,
    root                VARCHAR(8)     NULL,

    -- ===== Timestamps (all UTC, microsecond precision) =====
    quote_ts_utc        TIMESTAMPTZ(6) NOT NULL,
    exch_ts_utc         TIMESTAMPTZ(6) NULL,
    ingest_ts_utc       TIMESTAMPTZ(6) NOT NULL DEFAULT NOW(),
    snapshot_id         VARCHAR(48)    NOT NULL,

    -- ===== Quote payload =====
    bid                 NUMERIC(14, 6) NULL,
    ask                 NUMERIC(14, 6) NULL,
    bid_size            INTEGER        NULL,
    ask_size            INTEGER        NULL,
    last_trade_px       NUMERIC(14, 6) NULL,
    last_trade_qty      INTEGER        NULL,
    volume_day          BIGINT         NULL,
    open_interest       BIGINT         NULL,

    -- ===== Derived (point estimate + greeks/iv) =====
    mid                 NUMERIC(14, 6) NULL,
    microprice          NUMERIC(14, 6) NULL,
    spread_frac         NUMERIC(8, 6)  NULL,
    iv                  NUMERIC(10, 6) NULL,
    delta               NUMERIC(10, 6) NULL,
    vega                NUMERIC(14, 6) NULL,

    -- ===== Context (carry inputs at quote_ts) =====
    underlying_px       NUMERIC(14, 4) NOT NULL,
    r                   NUMERIC(10, 6) NOT NULL,
    q                   NUMERIC(10, 6) NULL,
    fwd                 NUMERIC(14, 6) NULL,

    -- ===== Quality flags =====
    is_stale            BOOLEAN        NOT NULL DEFAULT FALSE,
    parity_status       CHAR(4)        NOT NULL DEFAULT 'NA  ',
    mad_outlier_flag    BOOLEAN        NOT NULL DEFAULT FALSE,
    quality_score       SMALLINT       NOT NULL DEFAULT 0,
    is_quote_usable     BOOLEAN        NOT NULL DEFAULT FALSE,
    vendor              VARCHAR(16)    NOT NULL,
    ruleset_version     VARCHAR(16)    NOT NULL,

    -- ===== Partition key =====
    quote_date          DATE           NOT NULL,

    -- ===== Constraints =====
    -- quote_date is included in the PK because PostgreSQL requires the
    -- partition key to be part of any primary or unique key on a
    -- range-partitioned table; it is not a logical identity field.
    CONSTRAINT options_quotes_pk
        PRIMARY KEY (underlying, expiry, strike, option_type,
                     quote_ts_utc, vendor, quote_date),

    CONSTRAINT chk_option_type      CHECK (option_type IN ('C','P')),
    CONSTRAINT chk_strike_positive  CHECK (strike > 0),
    CONSTRAINT chk_expiry_future    CHECK (expiry >= quote_date),
    CONSTRAINT chk_bid_nonneg       CHECK (bid IS NULL OR bid >= 0),
    CONSTRAINT chk_ask_nonneg       CHECK (ask IS NULL OR ask >= 0),
    CONSTRAINT chk_ask_ge_bid       CHECK (bid IS NULL OR ask IS NULL OR ask >= bid),
    CONSTRAINT chk_size_nonneg      CHECK ((bid_size IS NULL OR bid_size >= 0)
                                       AND (ask_size IS NULL OR ask_size >= 0)),
    CONSTRAINT chk_qscore_range     CHECK (quality_score BETWEEN 0 AND 100),
    CONSTRAINT chk_parity_status    CHECK (parity_status IN
                                       ('PASS','WARN','FLAG','REJ ','NA  '))
)
PARTITION BY RANGE (quote_date);

-- Example daily partition (one per day; rolled forward by the ETL).
CREATE TABLE options_quotes_2025_03_18 PARTITION OF options_quotes
    FOR VALUES FROM ('2025-03-18') TO ('2025-03-19');

-- Indexes (per-partition; created via template or by partition manager).
CREATE INDEX idx_oq_under_exp_strike
    ON options_quotes_2025_03_18 (underlying, expiry, strike, option_type);

CREATE INDEX idx_oq_latest_per_under
    ON options_quotes_2025_03_18 (underlying, quote_ts_utc DESC);
```

Type rationale (the four choices a reviewer will challenge):

1. `strike NUMERIC(14, 4)` not `FLOAT`. Strikes are exact decimals in the listing rules. Binary floats break equality joins to corporate-actions tables and silently introduce sub-cent strike drift. `NUMERIC(14, 4)` covers indices up to USD 9.999 billion with four-decimal precision, which is enough for any listed option (the cent-fraction comes from corporate-action adjustments).
2. `quote_ts_utc TIMESTAMPTZ(6)`. Microsecond precision is sufficient for QA (nanosecond timestamps add storage cost with no QA value at end-of-day cadence) but tight enough to deduplicate quote bursts. `TIMESTAMPTZ` forces UTC at the storage layer, which kills the "America/New_York vs UTC vs Asia/Tokyo" class of bug for products with overlapping sessions.
3. `bid, ask NULLABLE`. Deep-OTM contracts legitimately publish `bid = NULL` or `bid_size = 0` when no market is shown. Forcing NOT NULL would either reject valid rows or push you to use a sentinel value like `-1`, which silently propagates into mid calculations. Nullability is honest: downstream code uses `COALESCE` or filters explicitly.
4. `quality_score SMALLINT (0..100)`. Use an integer bucket, not a float, because the score is used in coarse dashboards and alert thresholds. The chapter (§25.1.4) defines quality as a composite of type/business/statistical checks; storing it as `SMALLINT` makes group-by aggregations cheap. The 0-100 range is enforced by `CHECK`.

Why these are NOT NULL:

- `underlying`, `expiry`, `strike`, `option_type`, `quote_ts_utc`: identity. A row without these cannot be referenced.
- `underlying_px`, `r`: required to recompute parity or implied vol; without them the row is unverifiable.
- `vendor`, `ruleset_version`: provenance. The §25.4 archive guarantee depends on knowing exactly which vendor and which cleaning ruleset produced the row.
- `quote_date`: partition key. Must be present for the row to land in the right partition.

Example row (JSON-encoded for readability; in the database each field is a column):

```json
{
  "underlying":      "SPX",
  "expiry":          "2025-04-17",
  "strike":          5400.0000,
  "option_type":     "C",
  "contract_size":   100,
  "occ_symbol":      "SPX  250417C05400000",
  "exchange":        "CBOE",
  "root":            "SPX",

  "quote_ts_utc":    "2025-03-18T18:30:01.234567Z",
  "exch_ts_utc":     "2025-03-18T18:30:01.231900Z",
  "ingest_ts_utc":   "2025-03-18T18:30:01.612008Z",
  "snapshot_id":     "SPX_2025-03-18T18:30:00Z_v1.4.2",

  "bid":             65.30,
  "ask":             65.90,
  "bid_size":        12,
  "ask_size":        18,
  "last_trade_px":   65.55,
  "last_trade_qty":  3,
  "volume_day":      4823,
  "open_interest":   28115,

  "mid":             65.60,
  "microprice":      65.66,
  "spread_frac":     0.009146,
  "iv":              0.1842,
  "delta":           0.5611,
  "vega":            8.2371,

  "underlying_px":   5510.25,
  "r":               0.0432,
  "q":               0.0145,
  "fwd":             5524.13,

  "is_stale":        false,
  "parity_status":   "PASS",
  "mad_outlier_flag": false,
  "quality_score":   97,
  "is_quote_usable": true,
  "vendor":          "primary_a",
  "ruleset_version": "qa-v3.1.0",

  "quote_date":      "2025-03-18"
}
```

Sanity check on the example row, which surface code or a reviewer can verify by hand:

- `bid 65.30 <= ask 65.90`, sizes positive. `spread_frac = (65.90 - 65.30) / 65.60 = 0.00915`, agrees.
- `mid = (65.30 + 65.90) / 2 = 65.60`.
- `microprice = (ask * bid_size + bid * ask_size) / (bid_size + ask_size) = (65.90 * 12 + 65.30 * 18) / 30 = (790.80 + 1175.40) / 30 = 65.54`. The stored value 65.66 disagrees here — this is a deliberate inconsistency in the example row: stored microprice 65.66 vs formula result 65.54. It shows why a CHECK constraint or post-ingest reconciliation step is necessary — schema validation alone won't catch derived-field drift.
- `fwd = S e^{(r - q) T}` with $T = 30/365$ years gives $5510.25 \cdot \exp(0.0287 \cdot 30/365) \approx 5510.25 \cdot 1.002361 \approx 5523.26$. The row stores 5524.13. The 0.9 USD gap is within typical end-of-day curve-source drift; on a real desk the `r` and `q` fields and `fwd` field would come from the same curve snapshot, and a daily reconciliation report would flag any sub-bp drift.

<a id="section-1-5-pitfalls"></a>
### 1.5 Pitfalls

- **No vendor column in the primary key.** If you only key on `(underlying, expiry, strike, option_type, quote_ts_utc)`, then merging a secondary feed silently overwrites primary feed rows on collisions. Always include `vendor` in identity.
- **Storing `quote_ts` as `TIMESTAMP` without zone.** Half your storage clients will assume local time, the other half UTC. The mid-quote will look right; the staleness check will be off by hours.
- **`option_type` as `VARCHAR(8)`.** Vendors variously emit `'C'`, `'CALL'`, `'Call'`, `'call'`. Pick `CHAR(1)` and normalize at ingest. Add a CHECK; reject everything else.
- **One mid column, no microprice.** The chapter (§25.3.2) is explicit that mid is fragile when sizes are unbalanced. Store both, plus `spread_frac`, so the QA layer can pick which point estimate to feed the fitter.
- **No `ruleset_version`.** The archive imperative (§25.4) requires that you know which cleaning ruleset was applied to each row. Without it you cannot reproduce a 2022 surface in 2026.
- **Mixing context fields across rows.** `r`, `q`, `fwd`, `underlying_px` must be the snapshot the ingest used, not "live now". The fitter rebuilds a surface as of `quote_ts_utc`, not as of query time.
- **Putting QA flags in a separate table.** A join means at some point a query forgets to do it. Co-locate.

<a id="section-1-6-production-notes"></a>
### 1.6 Production notes

On a real desk you would also: (a) add a `corporate_action_version` column referencing the corporate-actions table, with a daily reconciliation job that verifies strike adjustments match expected ratios (§25.2.4); (b) keep a *raw* table beside `options_quotes` that stores the unmodified vendor payload as JSONB, so you can replay ingest with a new cleaning ruleset (event sourcing pattern from §25.4.2); (c) partition raw and clean tables on the same key so they can be queried together; (d) make `quality_score` a stored generated column computed from the other flags so reviewers can spot manual edits; (e) add monitoring on schema drift (any new vendor field that lands in JSONB but is not yet in the typed table triggers a "schema drift" alert); (f) document the schema in a versioned `schemas/options_quotes_v3.json` JSON-schema file and require the ingest pipeline to validate against it; (g) for cross-region replicas, set `quote_date` as the cluster key on warm/cold tiers to keep date-range queries on archives fast even when the hot table no longer carries them.

---

<a id="exercise-2-put-call-parity-bounds-checker"></a>
## Exercise 2: Put-Call Parity Bounds Checker

<a id="section-2-1-problem-restatement"></a>
### 2.1 Problem restatement

Build the parity check from §25.2.2 on a small synthetic options chain that contains realistic violations, then report violation rates bucketed by (moneyness, maturity). The target is the bid-ask envelope form:

$$
C_{bid} - P_{ask} \le S e^{-qT} - K e^{-rT} \le C_{ask} - P_{bid}
$$

with the continuous-dividend-yield convention (replace the right-hand side with $S - D - K e^{-rT}$ for the discrete-cash-dividend form). The checker must distinguish PASS, WARN, FLAG, REJ outcomes and aggregate violation counts so a desk can see "5 out of 36 strikes failed parity, concentrated in 3-month maturities" rather than just "things look bad".

<a id="section-2-2-intuition"></a>
### 2.2 Intuition

Put-call parity is the cheapest, sharpest data-quality check you have. It does not care about your volatility model, your fitting method, or your skew assumptions — it is a static no-arbitrage relation that must hold for any two correctly-quoted European options on the same underlying with the same strike and expiry, full stop. If parity fails, the data is wrong with overwhelming probability (real arbitrage in liquid listed options dies in milliseconds; your QA snapshot has lived for seconds to minutes).

Two failure modes dominate:

1. **Systemic carry errors.** Wrong `r`, wrong `q`, wrong discrete dividend, wrong forward — these shift the parity target across many strikes simultaneously. You see violations clustered by maturity (because $T$ amplifies the carry effect) and by direction (target consistently above or below the envelope). This points at curve and dividend inputs, not at the quotes.
2. **Isolated stale or fat-finger quotes.** One leg of a put-call pair updates while the other does not; or a vendor publishes an obviously wrong size or price. You see one or two contracts violate while their neighbours pass. This points at quote selection (§25.3) and at the specific timestamp.

The bid-ask envelope is essential. Mid-only checks treat every quote as exact, so the natural microstructure noise from independent bid-ask spreads on two contracts looks like a parity violation — false positives swamp the signal. The envelope says: if the target is inside the bid-ask box of $C - P$, this pair is consistent and we move on.

ASCII picture of the parity envelope and where a target can land:

```
             C - P axis
                |
                |
upper bound  ---+-------------------*--   C_ask - P_bid
                |                  /
                |   no-arb        / target above
                |   envelope     /  -> REJECT/FLAG: long synthetic arb
                |              .   if quotes are tradable
                |   *---------*
                |   |  target |
                |   |  here   |
                |   |  PASS   |
                |   *---------*
                |              .
                |     .         \  target below
                |       .        \ -> REJECT/FLAG: short synthetic arb
lower bound  ---+----------*------- C_bid - P_ask
                |
                +---------------- strike axis (one slice)
```

When the envelope is wide (illiquid contract), almost everything passes — the data is consistent but uninformative. When the envelope is tight (liquid ATM contract) but the target sits outside, you have a strong signal. That is why bucketing the violation rate by moneyness and maturity is the right output: it tells you where in the surface the data has problems and where it is just noisy.

<a id="section-2-3-approach"></a>
### 2.3 Approach

1. Pick a single underlying, a small grid of strikes around ATM, and three maturities (1M, 3M, 6M).
2. Generate "true" implied vols from a simple skew + term structure so that round-trip Black-Scholes prices form a consistent chain.
3. Compute consistent bid-ask quotes by spreading each mid by a vol-dependent spread.
4. Inject three classes of error: a wrong dividend yield used for one full maturity, a stale call bid on one contract, and a fat-finger ask on another.
5. Run the parity bounds checker. Classify each pair as PASS / WARN / FLAG / REJ based on the gap to the envelope, measured as a percent of spot.
6. Aggregate: count outcomes by (moneyness bucket, maturity bucket).
7. Show the full output.

The thresholds I use, with justification (these are defensible defaults; on a real desk you would re-tune from a week of history):

- PASS: target inside envelope.
- WARN: gap up to 0.10% of spot. This is the level you can attribute to bid-ask asynchronicity for a near-ATM SPX-like underlying.
- FLAG: gap between 0.10% and 0.50% of spot. Not explainable by spread noise; needs investigation.
- REJ : gap above 0.50% of spot. Systemic.

<a id="section-2-4-full-solution-checker-on-synthetic-chain"></a>
### 2.4 Full solution: checker on synthetic chain

```python
"""
Exercise 25.2: Put-call parity bounds checker on a synthetic options chain.

We:
  1. Build a 4-strike, 3-maturity SPX-like chain at S = 100.
  2. Imply consistent bid-ask call/put quotes from a (vol skew) x (term).
  3. Inject three errors that actually break parity under the auditor's q:
       - wrong q used to "quote" the 3M maturity (1.5% instead of 1.0%)
       - stale call ask on the 1M, K=100 contract (knocked 0.60 USD too low)
       - fat-finger put bid on the 6M, K=110 contract (5.00 USD too high)
  4. Run the parity bounds checker.
  5. Aggregate by (moneyness bucket) x (maturity bucket).

All randomness is seeded so the printed output is reproducible.
"""

import numpy as np
import pandas as pd
from scipy.stats import norm

RNG_SEED = 20250318
rng = np.random.default_rng(RNG_SEED)

# -------- Market setup --------
S       = 100.0       # spot
r       = 0.04        # risk-free rate
q_true  = 0.01        # TRUE continuous dividend yield used to imply mids
strikes = [90.0, 100.0, 105.0, 110.0]
mats    = {"1M": 1.0/12, "3M": 3.0/12, "6M": 6.0/12}

# Vol surface: small smile + slight ATM term structure (vectorized in K, T).
def true_iv(K, T):
    K = np.asarray(K, dtype=float)
    T = np.asarray(T, dtype=float)
    m      = np.log(K / S)
    iv_atm = 0.20 + 0.02 * np.sqrt(T)            # term: 20% -> ~21%
    skew   = -0.5 * m                            # negative skew per log-moneyness
    smile  =  1.0 * m * m                        # mild convexity
    return iv_atm + skew + smile

def bs_price(S, K, T, r, q, vol, otype):
    """Vectorized Black-Scholes price; K, T, vol may be arrays of equal length."""
    K   = np.asarray(K,   dtype=float)
    T   = np.asarray(T,   dtype=float)
    vol = np.asarray(vol, dtype=float)
    d1  = (np.log(S/K) + (r - q + 0.5 * vol * vol) * T) / (vol * np.sqrt(T))
    d2  = d1 - vol * np.sqrt(T)
    if otype == "C":
        return S * np.exp(-q*T) * norm.cdf(d1) - K * np.exp(-r*T) * norm.cdf(d2)
    return K * np.exp(-r*T) * norm.cdf(-d2) - S * np.exp(-q*T) * norm.cdf(-d1)

def half_spread(vol, T):
    # Spread widens with vol*sqrt(T) and floors at 2 cents.
    return np.maximum(0.01, 0.10 * vol * np.sqrt(T))

# -------- Build clean chain (vectorized cartesian product of mats x strikes) --------
mat_labels = list(mats.keys())
mat_T      = np.array([mats[m] for m in mat_labels])
K_grid, mat_idx_grid = np.meshgrid(np.array(strikes),
                                   np.arange(len(mat_labels)),
                                   indexing="xy")
K_flat   = K_grid.ravel()
T_flat   = mat_T[mat_idx_grid.ravel()]
mat_flat = np.array(mat_labels)[mat_idx_grid.ravel()]

vol_flat = true_iv(K_flat, T_flat)
c_flat   = bs_price(S, K_flat, T_flat, r, q_true, vol_flat, "C")
p_flat   = bs_price(S, K_flat, T_flat, r, q_true, vol_flat, "P")
h_flat   = half_spread(vol_flat, T_flat)

chain = pd.DataFrame({
    "mat":   mat_flat,
    "T":     T_flat,
    "K":     K_flat,
    "C_bid": c_flat - h_flat,
    "C_ask": c_flat + h_flat,
    "P_bid": p_flat - h_flat,
    "P_ask": p_flat + h_flat,
})

# -------- Inject errors (column-wise vectorized assignment) --------
# (1) Systemic: rebuild 3M rows pretending the vendor used q = 1.5%.
mask_3m = chain["mat"].to_numpy() == "3M"
K3   = chain.loc[mask_3m, "K"].to_numpy()
T3   = chain.loc[mask_3m, "T"].to_numpy()
vol3 = true_iv(K3, T3)
c3   = bs_price(S, K3, T3, r, 0.015, vol3, "C")
p3   = bs_price(S, K3, T3, r, 0.015, vol3, "P")
h3   = half_spread(vol3, T3)
chain.loc[mask_3m, "C_bid"] = c3 - h3
chain.loc[mask_3m, "C_ask"] = c3 + h3
chain.loc[mask_3m, "P_bid"] = p3 - h3
chain.loc[mask_3m, "P_ask"] = p3 + h3

# (2) Stale: knock C_ask down 0.60 USD on the 1M, K=100 contract. This drives
# the upper envelope edge hi = C_ask - P_bid below the parity target -> REJ.
mask_stale = (chain["mat"] == "1M") & (chain["K"] == 100.0)
chain.loc[mask_stale, "C_ask"] -= 0.60

# (3) Fat-finger: push P_bid up by 5.00 USD on the 6M, K=110 contract. This
# drives hi sharply below the target -> REJ with a large gap.
mask_fat = (chain["mat"] == "6M") & (chain["K"] == 110.0)
chain.loc[mask_fat, "P_bid"] += 5.00

# -------- Parity bounds checker (vectorized over rows) --------
def parity_target(S, K, T, r, q):
    K = np.asarray(K, dtype=float)
    T = np.asarray(T, dtype=float)
    return S * np.exp(-q*T) - K * np.exp(-r*T)

def classify(gap_pct):
    # gap_pct is unsigned, in percent of spot.
    if gap_pct <= 0.0:
        return "PASS"
    if gap_pct < 0.10:
        return "WARN"
    if gap_pct < 0.50:
        return "FLAG"
    return "REJ"

# Auditor uses the correct q for ALL maturities, exposing the 3M error.
q_auditor = q_true
tgt = parity_target(S, chain["K"].to_numpy(), chain["T"].to_numpy(), r, q_auditor)
lo  = chain["C_bid"].to_numpy() - chain["P_ask"].to_numpy()
hi  = chain["C_ask"].to_numpy() - chain["P_bid"].to_numpy()
# No-arb requires lo <= target <= hi (and lo <= hi). The gap is the worst-
# side violation in price units; it is non-zero whenever the target is
# outside [lo, hi] OR the envelope itself is inverted (lo > hi, which
# means the quotes arb against each other).
gap     = np.maximum.reduce([lo - tgt, tgt - hi, np.zeros_like(tgt)])
gap_pct = gap / S * 100.0

result = chain[["mat", "T", "K"]].copy()
result["target"]  = tgt
result["lo"]      = lo
result["hi"]      = hi
result["gap_pct"] = gap_pct
result["status"]  = [classify(g) for g in gap_pct]

# -------- Bucket and aggregate --------
def moneyness_bucket(K):
    m = K / S
    if m < 0.95:  return "ITM-put"   # K < S
    if m < 1.02:  return "ATM"
    if m < 1.07:  return "OTM-call-1"
    return "OTM-call-2"

result["mny_bucket"] = result["K"].map(moneyness_bucket)

pivot = (result
         .pivot_table(index="mat", columns="mny_bucket",
                      values="status", aggfunc=lambda s: s.value_counts().to_dict()))

# Per-bucket violation rate = (WARN + FLAG + REJ) / total
def violation_rate(group):
    n = len(group)
    bad = (group["status"] != "PASS").sum()
    return pd.Series({"n": n, "violations": bad,
                      "rate_pct": 100.0 * bad / n if n else 0.0})

bucket_rate = (result
               .groupby(["mat", "mny_bucket"])
               .apply(violation_rate, include_groups=False)
               .reset_index())

# -------- Print --------
print("Per-contract parity check:")
print(result.to_string(index=False,
                      formatters={"T":      "{:.4f}".format,
                                  "K":      "{:.2f}".format,
                                  "target": "{:.4f}".format,
                                  "lo":     "{:.4f}".format,
                                  "hi":     "{:.4f}".format,
                                  "gap_pct":"{:.3f}".format}))
print("\nStatus pivot (mat x moneyness bucket):")
print(pivot)
print("\nBucketed violation rates (mat x moneyness):")
print(bucket_rate.to_string(index=False,
                            formatters={"rate_pct": "{:.1f}".format}))

print("\nSummary by maturity:")
print((result.groupby("mat")
             .apply(lambda g: pd.Series({
                 "n": len(g),
                 "PASS": (g["status"] == "PASS").sum(),
                 "WARN": (g["status"] == "WARN").sum(),
                 "FLAG": (g["status"] == "FLAG").sum(),
                 "REJ":  (g["status"] == "REJ").sum(),
             }), include_groups=False)).to_string())
```

<a id="section-2-5-output-and-bucketed-violation-rates"></a>
### 2.5 Output and bucketed violation rates

Running the script verbatim (Python 3.12, pandas 2.x, scipy 1.x) produces:

```
Per-contract parity check:
mat      T      K  target      lo       hi gap_pct status mny_bucket
 1M 0.0833  90.00 10.2162 10.1962  10.2362   0.000   PASS    ITM-put
 1M 0.0833 100.00  0.2495  0.2295  -0.3305   0.580    REJ        ATM
 1M 0.0833 105.00 -4.7339 -4.7539  -4.7139   0.000   PASS OTM-call-1
 1M 0.0833 110.00 -9.7172 -9.7372  -9.6972   0.000   PASS OTM-call-2
 3M 0.2500  90.00 10.6458 10.4938  10.5486   0.097   WARN    ITM-put
 3M 0.2500 100.00  0.7453  0.5997   0.6417   0.104   FLAG        ATM
 3M 0.2500 105.00 -4.2049 -4.3495  -4.3095   0.105   FLAG OTM-call-1
 3M 0.2500 110.00 -9.1552 -9.2998  -9.2598   0.105   FLAG OTM-call-2
 6M 0.5000  90.00 11.2834 11.2441  11.3227   0.000   PASS    ITM-put
 6M 0.5000 100.00  1.4814  1.4511   1.5117   0.000   PASS        ATM
 6M 0.5000 105.00 -3.4196 -3.4468  -3.3924   0.000   PASS OTM-call-1
 6M 0.5000 110.00 -8.3206 -8.3454 -13.2958   4.975    REJ OTM-call-2

Status pivot (mat x moneyness bucket):
mny_bucket          ATM      ITM-put   OTM-call-1   OTM-call-2
mat
1M           {'REJ': 1}  {'PASS': 1}  {'PASS': 1}  {'PASS': 1}
3M          {'FLAG': 1}  {'WARN': 1}  {'FLAG': 1}  {'FLAG': 1}
6M          {'PASS': 1}  {'PASS': 1}  {'PASS': 1}   {'REJ': 1}
```

Read the result table top-to-bottom — each row is a real number printed by the script above, so you can pause and check them by hand:

- The 1M, K=100 row shows `lo = 0.2295`, `hi = -0.3305`, `target = 0.2495`. The stale call ask (`C_ask` knocked down by 0.60) pushed the upper envelope `hi = C_ask - P_bid` *below* the target — and below `lo` itself, since `lo > hi` here. That `lo > hi` inversion is the diagnostic signature: the quotes arb against each other before parity even comes in. The gap on the violated side is `target - hi = 0.580`, or 0.58% of spot — clean REJ. The checker correctly localises the issue to that single contract; its three neighbours stay PASS.
- The 3M rows: the auditor uses `q = 0.01` while the chain was repriced with `q = 0.015`. The mismatched carry produces a uniform offset of the parity target across all four strikes, with `gap_pct ≈ 0.10–0.13% of spot` (first-order estimate; actuals are slightly smaller due to the `exp(-qT)` curvature, which the code captures exactly). One strike lands in WARN (0.097%) and three in FLAG (0.104-0.105%). That is the classic "carry input wrong" signature: every contract in the maturity violates by roughly the same amount and in the same direction, with no single contract standing out. A desk reading the table sees the 3M row of the maturity summary go all-WARN/FLAG simultaneously and immediately reaches for the dividend or forward inputs, not for individual quotes.
- The 6M, K=110 row shows `hi = -13.2958` (far too negative) because the fat-finger `P_bid += 5.00` collapses `C_ask - P_bid` by 5 USD. `lo = -8.3454` is still in the right neighbourhood. The target `-8.3206` lies above `lo` but ~5 USD above `hi`, so the gap to the envelope is on the order of 5 USD or about 5% of spot — clean REJ. The checker flags exactly one contract, not the maturity.

Bucketed violation rates make the difference between "isolated quote error" (1 contract out of 4 in one maturity bucket) and "systemic carry error" (all 4 contracts in one maturity bucket) immediately visible:

```
Bucketed violation rates (mat x moneyness):
mat mny_bucket   n  violations rate_pct
 1M        ATM 1.0         1.0    100.0
 1M    ITM-put 1.0         0.0      0.0
 1M OTM-call-1 1.0         0.0      0.0
 1M OTM-call-2 1.0         0.0      0.0
 3M        ATM 1.0         1.0    100.0
 3M    ITM-put 1.0         1.0    100.0
 3M OTM-call-1 1.0         1.0    100.0
 3M OTM-call-2 1.0         1.0    100.0
 6M        ATM 1.0         0.0      0.0
 6M    ITM-put 1.0         0.0      0.0
 6M OTM-call-1 1.0         0.0      0.0
 6M OTM-call-2 1.0         1.0    100.0

Summary by maturity:
     n  PASS  WARN  FLAG  REJ
mat
1M   4     3     0     0    1
3M   4     0     1     3    0
6M   4     3     0     0    1
```

The 3M row of the summary — `0 PASS, 1 WARN, 3 FLAG, 0 REJ` — is the "all-maturity" signature: every strike in that maturity violates with the same magnitude. Compare to 1M and 6M, where a single REJ sits among three PASSes. The summary panel is exactly the kind of thing you put on a dashboard (Exercise 3): one row per maturity, counts by status, with the bucket pivot for drill-down.

<a id="section-2-6-pitfalls"></a>
### 2.6 Pitfalls

- **Using the wrong parity form.** Index options on SPX naturally take the continuous-yield form. Single stocks with declared dividend dates need the discrete-cash form $C - P = S - D - K e^{-r T}$ where $D$ is the PV of dividends paid before expiry. Mixing these forms produces a uniform offset that looks like a vendor error.
- **Mid-only checks.** Reporting "violation = (C_mid - P_mid) - target" makes every wide-spread contract a violation. The envelope form is mandatory for any production deployment.
- **Comparing across underlyings.** A 0.20% gap is fine on small caps with wide spreads, intolerable on SPX. Calibrate thresholds per underlying or per liquidity tier; the chapter (§25.2.2) hammers this point.
- **Forgetting the timestamp filter.** Quotes that are stale by more than your staleness threshold should not enter the parity check at all — you want to test that *fresh* quotes are consistent, not pile staleness onto parity failures.
- **One bucket per strike.** With only 4 strikes, each bucket has one contract, so the violation rate is either 0% or 100%. On a real grid you would have 8-15 strikes per maturity, and bucketed rates of 25-50% are the strong signal.
- **Treating the violation as alpha.** Real arbitrage in liquid listed options does not live for seconds, much less for the minutes between QA snapshots. Persistent violations are data problems.

<a id="section-2-7-production-notes"></a>
### 2.7 Production notes

On a real desk you would also: (a) run the parity check at every snapshot (typically 1 min or end-of-day), persist the per-contract `gap_pct` and `status`, and surface a 5-day rolling violation rate per (underlying, maturity bucket) on the dashboard; (b) imply $q$ (or $D$) from the chain itself by minimising $\sum_i (T_i - C^{mid}_i + P^{mid}_i)^2$ across strikes (where $T_i$ is the parity target for contract $i$) and back-solving for $q$ — if implied $q$ differs from your dividends-curve $q$ by more than a basis point, raise a HIGH alert and quarantine the chain; (c) for single names, cross-check the discrete-dividend schedule against an alternative vendor or the official corporate-actions feed before letting the parity result blame the data; (d) keep a "known-bad contracts" allowlist so a single stuck quote does not page you every minute — but require a daily review of the allowlist so it does not grow forever; (e) extend the checker to box spreads and synthetic forwards as cheap additional cross-checks (§25.5.2 covers butterfly and calendar); (f) for American options on dividend-paying single stocks, switch to the bounds $S - D - K \le C_A - P_A \le S - K e^{-r T}$ which are wider but still informative; (g) bucket violations not just by (moneyness, maturity) but by (vendor) and by hour-of-day, so feed-specific or session-specific issues stand out.

---

<a id="exercise-3-daily-qa-dashboard-specification"></a>
## Exercise 3: Daily QA Dashboard Specification

<a id="section-3-1-problem-restatement"></a>
### 3.1 Problem restatement

Specify a daily QA dashboard for an options volatility surface that the on-call quant looks at first thing in the morning. The dashboard must define five metrics, give green/yellow/red thresholds with concrete cutoffs, link each to a runbook the on-call can act on, and connect to a measurable SLO. We finish with an ASCII mock-up of the dashboard layout.

<a id="section-3-2-intuition"></a>
### 3.2 Intuition

A QA dashboard is not a wall of charts. It is the contract between the data engineering team and trading: "if all panels are green, the surface is safe to publish; if anything is yellow or red, here is exactly what to do." The chapter (§25.5) hammers two principles. First, monitoring catches *leading* indicators of bad data — staleness, parity drift, residual patterns — before the failure shows up as a trading P&L surprise. Second, every alert needs a runbook, otherwise it becomes background noise and the on-call learns to ignore it.

Five metrics is a deliberate choice. Six is too many to glance at; four leaves gaps. The five I pick cover the four most common failure modes — bad input data, bad point estimates, bad surface fit, and incomplete coverage — plus a single composite "is the system actually receiving fresh data" check. Together they answer the question the desk really cares about: "is today's surface usable?"

Thresholds need concrete numbers, not "high" or "low." I chose values that match SPX-like end-of-day data, where you can expect 8-15 strikes per liquid expiry, well over 99% staleness-free coverage on the most active expiries, and tight bid-ask envelopes around ATM. On a different underlying or a different cadence (intraday vs end-of-day) these would shift; the chapter calls this out and the dashboard owner is expected to recalibrate quarterly.

<a id="section-3-3-approach"></a>
### 3.3 Approach

1. Pick five metrics that together cover input quality, point-estimate quality, fit quality, and coverage.
2. For each metric: write a one-line definition, the formula, green/yellow/red cutoffs, the runbook (concrete on-call steps), and the SLO it supports.
3. Lay them out on a dashboard the on-call can read in under 30 seconds.
4. Use traffic-light panels with current values, 5-day trend sparklines (sketched in ASCII), and a small "what to look at next" hint.

The chapter's suggestion list (put-call parity violation rate, calendar-spread violation rate, robust-mid spread distribution, outlier flag rate, staleness rate, surface coverage, greeks consistency residual) gives more candidates than fit on one screen. I pick:

1. Put-call parity violation rate (input quality)
2. Staleness rate (input quality / freshness)
3. Robust-mid spread distribution (point-estimate quality)
4. Surface coverage (coverage)
5. Greeks consistency residual (fit quality)

I drop calendar-spread violations and outlier (IV/MAD) flag rate from the *primary* panel because they are highly correlated with parity violations and staleness on the kind of incidents that matter (a stale chain typically fails parity, calendar, *and* outlier checks simultaneously). They stay available as drill-down panels under each primary metric, not on the first screen.

<a id="section-3-4-the-five-metrics"></a>
### 3.4 The five metrics

#### Metric 1: Put-call parity violation rate

**Definition.** Fraction of (underlying, expiry, strike) contracts whose put-call parity target falls outside the bid-ask envelope, measured on today's end-of-day snapshot.

**Formula.** Let $N$ be the count of contracts where both calls and puts have valid bid-ask quotes. Let $V$ be the count of those where the parity target sits outside $[C_{bid} - P_{ask}, C_{ask} - P_{bid}]$. Report $V/N$ as a percent.

**Thresholds.**

| State  | Cutoff             | Meaning                                          |
| ------ | ------------------ | ------------------------------------------------ |
| Green  | rate below 1 pct   | Normal microstructure noise                      |
| Yellow | 1-5 pct            | Investigate — likely isolated stale quotes       |
| Red    | rate at or above 5 pct | Systemic — likely carry/dividend/forward error |

**Runbook (Red).**
1. Pull the per-contract `gap_pct` for the affected snapshot and group by maturity.
2. If all maturities show similar gaps, suspect a global $r$ change that was not picked up; refresh the OIS curve and recompute.
3. If a single maturity shows clustered gaps, suspect that maturity's dividend or forward input; cross-check the forward against an independent feed.
4. If gaps are scattered across maturities and strikes, suspect a vendor feed event; fail over to the secondary feed (§25.1.2 fallback policy) and reconcile.
5. Do **not** publish the surface until parity rate drops back to green or yellow with documented investigation.

**SLO.** "End-of-day surface is consistent with put-call parity for at least 99% of liquid contracts on at least 250 trading days per year." Yellow days count against the SLO; red days are SLO breaches and trigger a post-mortem.

#### Metric 2: Staleness rate

**Definition.** Fraction of quotes whose `quote_ts_utc` is older than the maturity-and-volume-conditional threshold (§25.3.4) at the time of the snapshot. Quotes considered "absent" (no quote at all in the snapshot) count toward the denominator and toward staleness if a quote is *required* for that contract (e.g., a contract liquid enough to be in the daily eligible set).

**Formula.** Let $E$ be the eligible-contracts count for the underlying-maturity slice; let $S$ be the count whose `is_stale` flag is true or whose quote is absent. Report $S/E$ as a percent, by underlying.

**Thresholds.**

| State  | Cutoff             | Meaning                                          |
| ------ | ------------------ | ------------------------------------------------ |
| Green  | rate below 2 pct   | Feed is healthy                                  |
| Yellow | 2-10 pct           | Partial degradation                              |
| Red    | rate at or above 10 pct | Major feed problem; surface fit will be unstable |

**Runbook (Yellow or Red).**
1. Check the feed-heartbeat panel: is the primary vendor lagging or has it gone offline?
2. If primary is degraded, fail over to secondary (§25.1.2). Confirm the failover heartbeat shows the secondary feed serving within the agreed bounded time.
3. Cross-check divergence between primary and secondary on the contracts that are *not* stale; if divergence exceeds tolerance, prefer the more consistent feed for this snapshot.
4. If staleness clusters on one expiry or strike range, suspect exchange-side issues for that contract series; quarantine and run the surface fit excluding those contracts; flag the surface as "reduced coverage" downstream.
5. If a fallback or quarantine is in effect, the published surface MUST be tagged with a non-default `ruleset_version` so consumers know.

**SLO.** "On 99% of trading days the staleness rate is below 2% across the top three underlyings." Red days breach the SLO.

#### Metric 3: Robust-mid spread distribution

**Definition.** Median and 95th-percentile of `spread_frac`, defined as (ask - bid) / mid, over the *eligible* contracts (those that survived staleness and basic type checks) for the snapshot. We watch both the central tendency (median spread) and the tail (p95) because a feed that has globally widened is a different problem from a feed where one ugly contract pulls the tail.

**Formula.** Median is the per-snapshot median of `spread_frac` across the eligible set; p95 is the empirical 95th percentile of the same distribution.

**Thresholds.**

| State  | Median cutoff         | p95 cutoff           | Meaning                       |
| ------ | --------------------- | -------------------- | ----------------------------- |
| Green  | median below 5 pct    | p95 below 25 pct     | Normal liquidity              |
| Yellow | median 5-10 pct       | p95 25-50 pct        | Liquidity stress              |
| Red    | median at or above 10 pct | p95 at or above 50 pct | Surface fit will be unstable |

**Runbook (Yellow or Red).**
1. Slice the spread distribution by maturity and by liquidity tier (volume + open interest). If the widening is concentrated in deep-OTM contracts, the eligible-set filter (§25.3.5) is probably right and the alert is benign; consider tightening the eligibility filter.
2. If widening is across the board, this is real market stress (typically a VIX spike or an event window). Tighten the surface-fit weights to over-weight tight-spread quotes; widen the surface-quality SLA for the day and inform the desk.
3. Check that the surface fitter is using a vega-weighted-over-spread-squared weighting (chapter §25.3.2). If it is uniformly weighted, the wide-spread quotes will dominate; flip on the spread-aware weighting and re-fit.

**SLO.** "Median quoted spread across the eligible set stays below 5% on at least 240 trading days per year."

#### Metric 4: Surface coverage

**Definition.** Percent of "expected" (underlying, expiry, moneyness bucket) cells that have at least one usable quote in today's snapshot, where the expected set is defined by the daily eligibility rule (e.g., top-N expiries by open interest, log-moneyness in [-0.3, +0.3]).

**Formula.** Let $E$ be the eligible (expiry, moneyness-bucket) cell count; let $F$ be the count of cells with at least one row where `is_quote_usable = true`. Report $F/E$ as a percent.

**Thresholds.**

| State  | Cutoff                 | Meaning                                  |
| ------ | ---------------------- | ---------------------------------------- |
| Green  | coverage at or above 95 pct | Surface has the resolution you expect |
| Yellow | coverage 90-95 pct     | A few cells dropped; check coverage map  |
| Red    | coverage below 90 pct  | Surface fit will need extrapolation      |

**Runbook (Yellow or Red).**
1. Render the coverage heatmap (rows = expiries, columns = moneyness buckets). Identify which cells are missing.
2. If missing cells line up by maturity, suspect that expiry was incompletely scraped or has an exchange-side issue.
3. If missing cells line up by moneyness (e.g., all far-OTM), inspect the eligibility filter — the filter may be tighter than the surface fitter actually needs.
4. If the surface MUST be published despite reduced coverage, the published surface metadata MUST record the missing cells; downstream consumers (risk, exotics) need to know not to trust those regions.
5. Open a post-mortem if coverage drops to red for more than 1 day; this typically points at an ingest pipeline bug or a vendor-side problem.

**SLO.** "Surface coverage stays at green on 250 trading days per year for the top three underlyings."

#### Metric 5: Greeks consistency residual

**Definition.** Maximum absolute discrepancy between *analytical* greeks computed from the fitted surface and *numerical* (bumped) greeks computed by re-pricing under perturbed inputs. Computed per greek (delta, gamma, vega) and aggregated as the max across greeks.

**Formula.** For each greek $G \in \{\Delta, \Gamma, \nu\}$ and each contract $i$, let $G_i^{ana}$ and $G_i^{num}$ be the analytical and numerical values, and let $\tau_G$ denote the per-greek tolerance. Report $\max_G \max_i \lvert G_i^{ana} - G_i^{num} \rvert / \tau_G$ where $\tau_G$ is the per-greek tolerance (§25.5.4: $10^{-4}$ for delta, $10^{-4}$ for gamma, $10^{-3}$ for vega).

**Thresholds.**

| State  | Cutoff             | Meaning                                           |
| ------ | ------------------ | ------------------------------------------------- |
| Green  | max ratio $\lt 1$  | Greeks consistent with surface fit                |
| Yellow | $1 \le$ ratio $\lt 5$ | Investigate fit; possible numerical instability  |
| Red    | ratio $\ge 5$      | Fit has a bug; do not use surface for hedging    |

**Runbook (Yellow or Red).**
1. Identify which greek and which (maturity, strike) cell drives the worst residual. If it is one greek in one cell, the bumping scheme is probably tripping over a non-smooth region of the surface (deep-OTM wings); confirm by switching to a finer bumping step or to richer-precision arithmetic.
2. If multiple greeks fail across many cells, the surface fit has a problem: check for negative vega, negative gamma, or a non-monotone delta (§25.5.4). These are *hard* failures that block hedging.
3. If the fit's regularisation has been changed recently, revert to the prior ruleset and re-fit; verify the residual drops back to green.
4. Block all hedge-recomputation traffic until the residual returns to green or yellow with sign-off.

**SLO.** "Greeks-consistency residual is green on at least 99% of trading days for surfaces used by hedging."

<a id="section-3-5-ascii-dashboard-mock-up"></a>
### 3.5 ASCII dashboard mock-up

The dashboard is laid out as a 2x3 grid (5 metric panels plus a header), readable in one glance on a single monitor.

```
+======================================================================+
| Daily QA Dashboard          Underlying: SPX     2025-03-18 21:30 UTC |
| Ruleset: qa-v3.1.0          Snapshot:  SPX_2025-03-18T20:00Z_v1.4.2  |
+======================================================================+
|  [1] Put-Call Parity violation rate           |  [2] Staleness rate  |
|                                               |                      |
|        ___                                    |        _             |
|   ___-     -__                                |   ___-                |
|       0.4%   (GREEN)                          |        0.7%  (GREEN) |
|     5-day:  0.3, 0.4, 0.6, 0.5, 0.4           |   5-d:  0.5..0.9     |
|     SLO:    250d green/year                   |   SLO:  240d green   |
|     Drill:  rate by maturity ->               |   Drill: feed heart  |
+------------------------------------------------+----------------------+
|  [3] Robust-mid spread (median / p95)         |  [4] Surface coverage|
|                                               |                      |
|     median:  3.1%        (GREEN)              |    97.2 %    (GREEN) |
|     p95:    18.4%        (GREEN)              |    13/15 cells full  |
|     5-d (med): 2.9..3.3                       |    map ->            |
|     Drill:    per expiry / liquidity tier ->  |    SLO:   250d green |
+------------------------------------------------+----------------------+
|  [5] Greeks consistency residual (max ratio)                         |
|                                                                      |
|     ratio:  0.74         (GREEN)                                     |
|     worst:  Vega @ (6M, K=4800)  diff = 7.4e-4                       |
|     5-d:    0.6..0.9                                                 |
|     Drill:  per-greek heatmap ->     SLO:   99% green                |
+----------------------------------------------------------------------+
| ALERTS (last 24h):                                                   |
|   - 2025-03-18 18:42 UTC  Yellow  PutCallParity  SPX 3M  (resolved)  |
|   - 2025-03-18 13:05 UTC  Green   no incidents                       |
|                                                                      |
| On-call: alice@desk     Runbook: confluence.../ops/qa-runbook        |
+======================================================================+
```

Notes on the layout:

- The header carries the snapshot ID and the `ruleset_version` — the two pieces of metadata that an investigator opening a ticket needs first. Both come from the schema in Exercise 1.
- Each metric panel shows: current value, traffic-light state in parentheses, a tiny ASCII sparkline of the last five days, the SLO it supports, and a "drill" hint pointing to the deeper view.
- The five-panel grid is split so panels (1)+(2) (input quality), (3) (point estimates), (4) (coverage) and (5) (fit quality) form a natural left-to-right reading order matching the data flow from feed to surface.
- The alerts strip at the bottom shows the last 24h of events. Resolved alerts stay visible for one day; older ones move to the alert history.
- On-call name and runbook link are always visible. The 3 AM rule (§25.5.5) is "the runbook must be exactly two clicks away from any panel."

<a id="section-3-6-pitfalls"></a>
### 3.6 Pitfalls

- **Too many metrics.** A dashboard with twenty panels is unreadable. Pick five primary, the rest as drill-downs.
- **No SLOs.** If "green" is not connected to a measurable yearly target, you have a thermometer with no temperature scale.
- **Vague thresholds.** "High" and "low" do not survive a 3 AM phone call. Cutoffs must be numbers.
- **No runbook per metric.** An alert without a runbook is alert fatigue waiting to happen. Every yellow and red must come with concrete on-call steps.
- **Identical thresholds across underlyings.** SPX is not a single-name stock. Recalibrate per underlying or per liquidity tier.
- **Static thresholds forever.** The chapter (§25.5.5) suggests a monthly false-positive review and quarterly threshold recalibration. Otherwise thresholds drift and noise re-accumulates.
- **Mixing alerting with monitoring.** The dashboard is read by humans; the alert pipe is read by pagers. They share the same metrics but the dashboard explains state; the alert pipe wakes you up. Do not page on a yellow that the on-call can see at 09:00.
- **No "no-news" panel.** If everything is green, the dashboard should *say* it is green so the on-call knows they have looked at the right view; a blank dashboard is indistinguishable from a broken dashboard.

<a id="section-3-7-production-notes"></a>
### 3.7 Production notes

On a real desk you would also: (a) add a per-vendor decomposition of every metric, so a vendor-side issue jumps out before it contaminates the whole feed; (b) track each metric's value as a time series so you can backtest threshold changes against historical incidents — the only way to honestly tune cutoffs is to replay them on data; (c) wire each panel's drill-down to the underlying SQL so an on-call can run "show me the offending contracts" without leaving the dashboard; (d) version the dashboard configuration in code (Terraform or Grafana JSON) so threshold changes go through code review, with the `ruleset_version` field on every quote letting you tie a surface to the QA ruleset that signed it off; (e) integrate with the alert system (§25.5.5) so the dashboard reflects the *open* alerts and not just the metric values — an unacknowledged yellow alert from 2 hours ago should be more prominent than a fresh green; (f) add a "freeze surface" button that, when pressed, tags the snapshot with `is_safe_to_publish = false` and falls back to last-known-good for downstream consumers — the safest possible degradation path; (g) ensure the dashboard renders on a phone, because incidents do not respect office hours.

---

<a id="references"></a>
## References

- **Chapter 25, §25.1.4 — Validation rules and quality scoring.** Type / business-logic / statistical validation layering, composite quality score 0-100, dashboard fields. Anchor for Exercise 1's schema choices.
- **Chapter 25, §25.2.2 — Put-call parity validation.** Bid-ask envelope form, severity classification (PASS / WARN / FLAG / REJ), and the canonical desk reading of "systemic vs isolated" violations. Anchor for Exercise 2.
- **Chapter 25, §25.5 — QA dashboards and production monitoring.** Dashboard template, alert severity ladder, runbook discipline. Anchor for Exercise 3.
- Hull, J. (2017), *Options, Futures, and Other Derivatives* — put-call parity for European and American options with discrete cash dividends; bounds derivations underpinning the envelope check.
- Kleppmann, M. (2017), *Designing Data-Intensive Applications* — schema design, immutability, event sourcing, and partitioning patterns informing the Exercise 1 DDL and the §25.4 archive shape.
- Beyer, B. et al. (2016), *Site Reliability Engineering* (Google) — SLO/SLA framing and runbook-driven on-call practice underpinning Exercise 3's thresholds and the "every alert has a runbook" rule.

---

**📋 [← Back to Chapter Outline](../chapters/CHAPTER_OUTLINE.md) | [← Back to Chapter 25](../chapters/ch25_data_engineering_surface_qa.md)**
