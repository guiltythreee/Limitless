# Chapter 27: Model Validation, Monitoring & Governance

**📋 Navigation**: [← Outline](CHAPTER_OUTLINE.md) | [← Ch 26](ch26_hedging_backtests_execution.md) | [Ch 28 →](ch28_portfolio_risk_and_scenario_engine.md) | [💡 Solutions](../solutions/ch27_solutions_a.md)

**⏱️ Reading Time**: 6-7 hours  
**📊 Difficulty**: 
- Conceptual: ⭐⭐⭐☆☆ (validation framework and governance structures)
- Mathematical: ⭐⭐☆☆☆ (statistical tests, backtesting procedures)
- Implementation: ⭐⭐⭐⭐☆ (monitoring systems, test automation)
- Production: ⭐⭐⭐⭐⭐ (governance is mandatory; failures have regulatory consequences)

**🎯 Career Relevance**: 
- **Quant Researcher**: Useful - Understanding validation requirements for published models
- **Quant Trader**: Important - Understanding model limitations and monitoring alerts
- **Quant Developer**: Important - Building monitoring dashboards and alert systems
- **Model Risk**: Essential - Core model risk management responsibilities and SR 11-7 compliance

**Prerequisites**: 
- Ch 23: Model Calibration (understanding what needs validation)
- Ch 26: Hedging Backtests (P&L testing and attribution)

*Note*: This chapter uses illustrative examples and simplified thresholds. Real governance (titles, approvals, review cadence, and limits) is institution- and jurisdiction-specific.

**After this chapter, you can claim on your CV**:
- "Developed model validation framework following SR 11-7 guidelines with statistical tests and performance metrics"
- "Implemented real-time model monitoring system with alerting, degradation detection, and governance controls"

---

<a name="fast-path-read-this-first"></a>
## Fast Path (Read This First)

If you're self-studying, do this in one sitting:

- Read **§27.1.1** + **§27.1.2** first: independence + tiering drive validation depth, approvals, and monitoring cadence.
- For validation, focus on **§27.2.1** + **§27.2.2**: conceptual soundness + outcomes analysis (backtests/benchmarks/stress).
- For production, start with **§27.3.5** + **§27.6**: alerts must map to runbooks; incidents need a timeboxed response and audit trail.
- For Greeks, read **§27.4.1–§27.4.3** as one unit: cross-method checks → consistency constraints → P&L attribution.
- For governance, read **§27.5.1–§27.5.6** in order: inventory → approvals → documentation → audit trail → access controls → attestations.
- If you validate **CCR/XVA** models, pay attention to the CCR/XVA callouts: **CSA/netting/close-out/funding conventions are part of the model spec** and must be validated and monitored.
- Finish with the **Quick Reference Card** (`#quick-ref-27`), then do the exercises that match your role (developer vs validator vs trader vs model risk).

---

## Table of Contents

- [Fast Path (Read This First)](#fast-path-read-this-first)
- [Scope and Non-Overlap](#scope-and-non-overlap)
  - [Controls at a Glance (SR 11-7 Map)](#controls-at-a-glance-sr-11-7-map)
- [27.1: Model Risk Management Framework](#section-27-1-model-risk-management-framework)
  - [27.1.1: SR 11-7 and Regulatory Context](#section-27-1-1-sr-11-7-and-regulatory-context)
  - [27.1.2: Model Tiering and Classification](#section-27-1-2-model-tiering-and-classification)
  - [27.1.3: Model Risk Appetite and Limits](#section-27-1-3-model-risk-appetite-and-limits)
  - [27.1.4: Validation Triggers](#section-27-1-4-validation-triggers)
- [27.2: Independent Model Validation](#section-27-2-independent-model-validation)
  - [27.2.1: Conceptual Soundness Review](#section-27-2-1-conceptual-soundness-review)
  - [27.2.2: Quantitative Validation - Backtesting](#section-27-2-2-quantitative-validation---backtesting)
  - [27.2.3: Quantitative Validation - Benchmarking](#section-27-2-3-quantitative-validation---benchmarking)
  - [27.2.4: Sensitivity and Stress Testing](#section-27-2-4-sensitivity-and-stress-testing)
  - [27.2.5: Implementation Verification](#section-27-2-5-implementation-verification)
- [27.3: Production Monitoring Systems](#section-27-3-production-monitoring-systems)
  - [27.3.1: Parameter Stability Monitoring](#section-27-3-1-parameter-stability-monitoring)
  - [27.3.2: Fit Quality Monitoring](#section-27-3-2-fit-quality-monitoring)
  - [27.3.3: Residual Pattern Analysis](#section-27-3-3-residual-pattern-analysis)
  - [27.3.4: Performance Degradation Detection](#section-27-3-4-performance-degradation-detection)
  - [27.3.5: Alerting Framework](#section-27-3-5-alerting-framework)
- [27.4: Greeks Validation and Reconciliation](#section-27-4-greeks-validation-and-reconciliation)
  - [27.4.1: Cross-Method Greeks Validation](#section-27-4-1-cross-method-greeks-validation)
  - [27.4.2: Greeks Consistency Checks](#section-27-4-2-greeks-consistency-checks)
  - [27.4.3: Greeks P&L Attribution and Reconciliation](#section-27-4-3-greeks-pl-attribution-and-reconciliation)
- [27.5: Governance, Documentation & Audit](#section-27-5-governance-documentation-audit)
  - [27.5.1: Model Inventory Management](#section-27-5-1-model-inventory-management)
  - [27.5.2: Approval Workflows](#section-27-5-2-approval-workflows)
  - [27.5.3: Documentation Standards](#section-27-5-3-documentation-standards)
  - [27.5.4: Audit Trail Requirements](#section-27-5-4-audit-trail-requirements)
  - [27.5.5: Access & Environment Controls](#section-27-5-5-access-environment-controls)
  - [27.5.6: Periodic Review & Attestations](#section-27-5-6-periodic-review-attestations)
- [27.6: Incident Response & Model Failures](#section-27-6-incident-response-model-failures)
  - [27.6.1: Failure Detection Mechanisms](#section-27-6-1-failure-detection-mechanisms)
  - [27.6.2: Incident Severity Classification](#section-27-6-2-incident-severity-classification)
  - [27.6.3: Response Playbooks by Failure Mode](#section-27-6-3-response-playbooks-by-failure-mode)
  - [27.6.4: Post-Mortem Framework](#section-27-6-4-post-mortem-framework)
- [27.7: Model Risk Limits & Controls](#section-27-7-model-risk-limits-controls)
  - [27.7.1: Model Risk Limit Framework](#section-27-7-1-model-risk-limit-framework)
  - [27.7.2: Model Uncertainty Quantification](#section-27-7-2-model-uncertainty-quantification)
  - [27.7.3: Compensating Controls](#section-27-7-3-compensating-controls)
  - [27.7.4: Multi-Model Frameworks](#section-27-7-4-multi-model-frameworks)
- [27.8: Deployment Safety & Rollout](#section-27-8-deployment-safety-rollout)
  - [27.8.1: Pre-Production Validation](#section-27-8-1-pre-production-validation)
  - [27.8.2: Rollback and Kill-Switch Procedures](#section-27-8-2-rollback-and-kill-switch-procedures)
  - [27.8.3: Fallback Strategies](#section-27-8-3-fallback-strategies)
  - [27.8.4: Recalibration Schedules and Automation](#section-27-8-4-recalibration-schedules-and-automation)
- [Key Concepts Registry](#key-concepts-registry)
- [Financial Examples (Production-Focused)](#financial-examples-production-focused)
- [Deliverables](#deliverables)
- [References](#references)
- [Cross-References](#cross-references)
- [Writing Guidelines for Content Generation](#writing-guidelines-for-content-generation)
- [Exercises (12-14 total)](#exercises-12-14-total)
- [Solutions](#solutions)

---


## Scope and Non-Overlap

This chapter focuses on model-level validation, monitoring, governance, and operational controls. It intentionally avoids duplicating topics covered elsewhere:

- Out of scope here (see referenced chapters):
  - Data quality monitoring, arbitrage flagging, feed health, QA dashboards → Ch 25
  - Execution performance, hedging P&L frameworks, transaction costs → Ch 26
  - Portfolio VaR/CVaR/stress engines and risk aggregation → Ch 28
  - Mathematical derivations (Black–Scholes, SDEs), numerical method details → Ch 11–12, 17–18
- In scope here:
  - SR 11-7 model risk framework, independent validation, production model monitoring
  - Greeks cross-method validation and Greeks P&L reconciliation (model correctness), not data-level sanity checks
  - Governance, documentation, incident response, risk limits, rollout safety

<a name="ccr-xva-running-example"></a>
**CCR/XVA Track (Optional, Used in Callouts)**:

Some of the hardest “model validation” problems in production are counterparty credit + collateral + funding (CVA/DVA/FVA/XVA). Throughout this chapter, CCR/XVA callouts will reuse one running example:

- **Portfolio / netting set**: a multi-trade netting set (e.g., IRS + FX swap) with one counterparty.
- **Policy inputs (part of the “model spec”)**: CSA terms (margining frequency, thresholds/MTAs, collateral currency and accrual), close-out convention, netting set definition, rehypothecation allowed, cure/dispute delays.
- **Outputs you validate and monitor**:
  - **Exposure profile**: CE, EE(t), PFE_q(t), EPE, EAD.
  - **Valuation adjustments**: CVA/DVA (and any firm’s chosen decomposition such as BVA/TVA/FVA/LVA/RC; definition-dependent).
  - **Risk and controls**: sensitivities to credit curves/funding curves/collateral terms; limit metrics (PFE/MPFE, CVA limits).

**Mini-glossary (common conventions; make yours explicit)**:
- **Exposure at time t**: `Exposure_t = max(V_t, 0)` (from your perspective), where `V_t` is the portfolio/netting-set mark-to-market at t.
- **CE**: current exposure (today’s `Exposure_t`).
- **EE(t)**: expected exposure at t (`E[Exposure_t]` under your chosen measure).
- **PFE_q(t)**: q-quantile of `Exposure_t` (e.g., 95% PFE), used for credit limits.
- **EPE**: time-average of `EE(t)` over a horizon (definition-dependent).
- **EAD**: exposure at (random) default time (definition-dependent).

Sanity rule: keep **risk statistics vs pricing** separate. Exposure profiles are risk statistics used for limits/capital; CVA/DVA are pricing adjustments (typically computed under a pricing measure). Be explicit about the measure and keep “as-of” timestamps aligned across systems.

---

### Controls at a Glance (SR 11-7 Map)

| Layer | Primary Objective | Typical Evidence | Examples / Thresholds |
|---|---|---|---|
| First line (Developers/Users) | Build and operate models fit-for-purpose | Model spec, unit/integration tests, calibration reports | Black–Scholes/Heston specs; daily calibration runbooks |
| Second line (Independent Validation) | Effective challenge, independent testing | Validation report, backtests, benchmarking, implementation checks | VaR 99% green zone (0–4/250); RMSE targets by moneyness |
| Third line (Audit/Regulators) | Assurance that process and controls work | Audit trail, approvals, inventories, attestations | Immutable logs, approvals by tier, retention per policy |

Scope boundaries: Data QA (Ch 25), execution/hedging (Ch 26), portfolio aggregation (Ch 28). This chapter focuses on model correctness and controls.

## 27.1: Model Risk Management Framework

### 27.1.1: SR 11-7 and Regulatory Context

**The Problem**: A derivatives desk is pricing a material book of exotic options using a Heston stochastic volatility model. The model works well in normal markets — but what happens when it degrades in stress, or implementation bugs surface, or data inputs drift? How do you ensure the model is fit-for-purpose, well-validated, and monitored in production? And in regulated environments, how do you demonstrate that model risk is being managed systematically (not ad hoc)?

This isn't just academic. Model failures can be expensive, and banking supervision often expects independent validation, strong documentation, and ongoing monitoring. In the US, SR 11-7 is a commonly referenced framework for organizing these controls (“three lines of defense”).

**The Intuition**: Think of model risk management like building a skyscraper. You wouldn't trust a single engineer to design, build, and inspect the entire structure. Instead, you have:
- **Architects** (model developers) who design the building
- **Independent inspectors** (model validators) who verify the design is sound
- **Building inspectors** (auditors) who ensure everything meets code

SR 11-7 formalizes this “three lines of defense” framing for quantitative models. The key insight is **independence**: validators should be organizationally independent from model developers, just like building inspectors can’t work for the construction company.

**The Framework**: SR 11-7 uses a deliberately broad definition of “model”: any quantitative method that transforms inputs into quantitative estimates used for decision-making . This includes everything from Black–Scholes pricing to machine learning scoring systems.

The three lines of defense are:

1. **First Line**: Model developers and users (traders, risk managers)
2. **Second Line**: Independent model validation group  
3. **Third Line**: Internal audit and external examiners

**Mathematical Foundation**: Model risk is typically scored qualitatively (not as a single closed-form formula) along three dimensions that drive validation depth and monitoring cadence:

- **Materiality**: scale of exposure or downstream P&L/capital impact (e.g., notional, vega/delta, regulatory capital weight).
- **Complexity**: model dimensionality, non-linearity, regime dependence, and data demands (more parameters and richer dynamics typically widen the surface area for error).
- **Validation difficulty**: availability of benchmarks, ease of backtesting, transparency of derivations, and reproducibility of the implementation.

Each dimension can be scored on a discrete scale (e.g., low/medium/high) and combined into a tier. The weighting and rubric are firm-specific; what matters for SR 11-7 is that the rubric is documented, applied consistently, and reviewed.

**Illustrative example (numbers made up)**: Heston model used for a material SPX exotic options book
- **Materiality**: large exposure × plausible model error × chance of miscalibration
- **Complexity**: multiple parameters, non-linear dynamics, regime dependence, heavy data requirements
- **Validation difficulty**: limited benchmarks, numerical implementation risk, complex documentation

Result: likely Tier 1 classification requiring senior risk oversight and a tight monitoring cadence (firm-dependent).

**Independence Requirements**: The validator must be organizationally independent from the developer. This means:
- Different reporting lines (validator reports to CRO, developer reports to Head of Trading)
- Separate budgets and performance reviews
- No shared incentives or performance metrics
- Validator cannot be involved in model development

**Independence Test (Quick Check)**
- Org chart: Validators do not report within the trading hierarchy
- Budget: Validation budget owned by risk, not trading
- Performance: Validator goals exclude trading P&L or revenue
- Access: Validators have read-only production access; no deploy rights
- Change control: Validators cannot approve their own model changes
- Evidence: Signed validation report and approval minutes stored in audit log

**Illustrative example**: A desk ships a new calibration algorithm. Independent validation finds a boundary/constraint issue that can create large mispricings in stress. Go-live is paused until fixed despite business pressure. This is exactly the “independence” principle in action.

**Regulatory Landscape**: SR 11-7 is the US standard, but similar frameworks exist globally:
- **ECB TRIM** (Targeted Review of Internal Models): European equivalent
- **BCBS 239** (Basel Committee on Banking Supervision): International standards
- **CCAR** (Comprehensive Capital Analysis and Review): Fed's annual stress test

**Production Notes**: The key is documentation and independence. Supervisors want to see a systematic process, not ad-hoc validation. Every material model needs a validation report, an approval workflow, and an ongoing monitoring plan. In supervision contexts, lack of validator independence is a common finding and can slow approvals until remediated.

**Common Pitfalls**: 
- Validators reporting to the same manager as developers (often flagged as insufficient independence)
- Treating model validation as a one-time exercise (ongoing monitoring required)
- Focusing only on mathematical correctness (business use and limitations matter too)

**Cross-Refs**: See Ch 23 for calibration methods, Ch 25 for data quality (validation uses clean data), Ch 28 for how validated models feed into portfolio risk.

---

### 27.1.2: Model Tiering and Classification

**The Problem**: You have 50 different models in production—from simple historical volatility to complex machine learning algorithms. How do you prioritize validation resources? Do you validate a Black-Scholes calculator with the same rigor as a Heston model for exotic options? The answer is no, and that's where model tiering comes in.

**The Intuition**: Think of model risk like medical triage. A paper cut doesn't need the same level of care as a heart attack. Similarly, a simple historical volatility model doesn't need the same validation depth as a complex stochastic volatility model for exotic options.

Model tiering is about **risk-based resource allocation**. You want to spend 80% of your validation effort on the 20% of models that pose the greatest risk.

**The Framework**: Models are classified into three tiers based on three criteria :

1. **Materiality**: How much money is at risk?
2. **Complexity**: How sophisticated is the model?
3. **Validation Difficulty**: How hard is it to validate?

**Tier 1 (High Risk)**: Material impact + Complex + Limited validation options
- **Examples**: Heston for exotic options, machine learning credit models, complex derivatives pricing
- **Characteristics**: 
  - Material impact: large exposure or critical business function
  - Complex: Multiple parameters, non-linear relationships, regime-dependent
  - Limited validation: Few benchmarks, complex to backtest
- **Approval Level**: Senior risk oversight / model risk committee (firm-dependent)
- **Validation Depth**: Full validation (conceptual + quantitative + implementation)
- **Review Frequency**: More frequent monitoring, periodic re-validation

**Tier 2 (Medium Risk)**: Moderate impact + Established methods
- **Examples**: Black-Scholes for vanilla options, historical volatility, simple VaR models
- **Characteristics**:
  - Moderate impact: meaningful exposure but not business-critical
  - Established methods: Well-understood theory, multiple benchmarks
  - Standard validation: Straightforward backtesting and benchmarking
- **Approval Level**: Risk management leadership (firm-dependent)
- **Validation Depth**: Standard validation
- **Review Frequency**: Regular monitoring, periodic re-validation

**Tier 3 (Low Risk)**: Simple + Transparent + Limited scope
- **Examples**: Simple calculators, data transformations, basic statistical models
- **Characteristics**:
  - Limited scope: Narrow application and low materiality
  - Simple: Few parameters, linear relationships
  - Transparent: Easy to understand and validate
- **Approval Level**: Model owner / designated approver (firm-dependent)
- **Validation Depth**: Basic validation
- **Review Frequency**: Annual review

**Illustrative example (template)**: Tiering three models

**Tier 1**: Complex exotic pricing model (high materiality)
- Approval: senior model risk committee / risk leadership (firm-dependent)
- Validation: full validation (conceptual + quantitative + implementation) + frequent monitoring

**Tier 2**: Vanilla pricing model (moderate materiality)
- Approval: risk management leadership (firm-dependent)
- Validation: standard validation + regular monitoring

**Tier 3**: Simple calculator / transformation (low materiality)
- Approval: model owner / designated approver (firm-dependent)
- Validation: basic verification + periodic review

**Classification Criteria**: The key is being consistent and documented. Every model needs a clear rationale for its tier assignment:

1. **Materiality Assessment**:
   - Direct P&L impact
   - Regulatory capital impact
   - Business criticality
   - Exposure size

2. **Complexity Assessment**:
   - Number of parameters
   - Non-linear relationships
   - Regime dependence
   - Data requirements

3. **Validation Difficulty**:
   - Availability of benchmarks
   - Backtesting complexity
   - Implementation verification needs

**Production Notes**: Tier assignments should be reviewed annually or when model usage changes significantly. A model that starts as Tier 3 but grows to \$20M exposure should be reclassified to Tier 1.

**Common Pitfalls**:
- Over-classifying simple models as Tier 1 (wastes resources)
- Under-classifying complex models as Tier 2 (regulatory risk)
- Not updating tiers when usage changes
- Inconsistent criteria across different business lines

**Cross-Refs**: See Ch 22 for volatility surface complexity, Ch 23 for calibration complexity, Ch 24 for ML model complexity.

---

### 27.1.3: Model Risk Appetite and Limits

**The Problem**: How much model risk is acceptable? If your pricing model is “off” by even a small amount on a large position, the P&L impact can be material. You need clear limits and escalation rules so these decisions are made systematically (not emotionally, and not only after something goes wrong).

**The Intuition**: Model risk appetite is like setting speed limits on a highway. You want to go fast enough to be efficient, but not so fast that you crash. Similarly, you want to use sophisticated models to capture market nuances, but not so complex that they become unreliable.

The key insight is that model risk is **unavoidable but manageable**. Every model has limitations, but you can control how much risk you take.

**The Framework**: Model risk appetite is defined through several types of limits :

1. **Exposure Limits**: Maximum amount of risk through any single model
2. **Divergence Limits**: Maximum acceptable disagreement between models
3. **Staleness Limits**: Maximum age of model parameters
4. **Concentration Limits**: Maximum percentage of book through single model

**Exposure Limits**: These cap the maximum risk exposure through any single model.

**Example limit design (template)**:
- Choose a unit you actually monitor (vega buckets, notional, VaR, stress loss, etc.).
- Set both **per-underlying** and **aggregate** caps.
- Link caps to tier/materiality *and* demonstrated monitoring quality (data coverage, reconciliation quality, incident rate).

**Rationale**: Limits should reflect both business materiality and validation confidence. Complexity can increase risk (harder to validate), so don’t assume “more complex ⇒ higher limits.”

**Divergence Limits**: When two models disagree significantly, it's a warning sign.

**Example divergence policy (template)**:
- Define a benchmark set (alternate model, market quotes, independent marks).
- Define a divergence measure (absolute, relative, or normalized by vega/notional).
- Set thresholds in **risk units** (e.g., expected P&L impact under a scenario), not only in “\$ per trade”.
- Use “within bid–ask” as a sanity check, but remember bid–ask can be wide in stress.

**Illustrative example (numbers made up)**: Model A prices an option at 45.2 while a benchmark model/mark implies 52.8. The divergence breaches a per-trade limit, triggers an alert, and trading is paused while investigating (data, calibration freshness, parameter constraints, implementation). This is the intended behavior: prefer a controlled pause over silent accumulation of model risk.

**Staleness Limits**: Model parameters must be fresh enough to reflect current market conditions.

**Example staleness policy (template)**:
- Define a calibration cadence per model (intraday/daily/weekly) based on sensitivity and usage.
- Define “max stale” as a hard limit beyond which the model must not be used (or must run in restricted mode).
- Monitor staleness automatically; don’t rely on humans to notice.

**Rationale**: Staleness depends on both parameter sensitivity and market regime; tighter cadences are often needed when the model is used for fast-moving risk.

**Concentration Limits**: No single model should dominate the entire book.

**Example concentration policy (template)**:
- Cap exposure concentration by model, model family, and underlying.
- Express caps as **fractions of total risk** (e.g., fraction of total vega in a bucket), and make them tier-dependent.
- Include a stress override rule: in stress, you may allow temporary concentration to de-risk into more liquid instruments — but require sign-off and logging.

**Risk Appetite Statement**: A typical derivatives desk risk appetite might read:

> "We accept model risk within pre-defined limits by tier and risk unit (e.g., vega buckets / stress loss). Models must be independently validated, monitored in production, and recalibrated per a documented schedule. We restrict trading when model divergence breaches limits or when model outputs fall outside reasonable market bounds without explanation."

**Production Notes**: Limits should be reviewed periodically and adjusted based on:
- Model performance
- Market conditions
- Regulatory feedback
- Business growth

**Common Pitfalls**:
- Setting limits too high (defeats the purpose)
- Setting limits too low (constrains business unnecessarily)
- Not monitoring limits in real-time
- Not having escalation procedures when limits are breached

**Cross-Refs**: See Ch 26 for hedging limits, Ch 28 for portfolio risk limits.

---

### 27.1.4: Validation Triggers

**The Problem**: When do you validate a model? Obviously when you build a new one, but what about when you make changes? How do you know when a model needs re-validation? You need clear triggers to ensure models stay valid over time.

**The Intuition**: Think of model validation like car maintenance. You don't wait for the engine to fail—you have scheduled maintenance and warning signs. Similarly, you don't wait for a model to produce terrible prices—you have triggers that tell you when validation is needed.

**The Framework**: Validation triggers fall into four categories :

1. **New Model Development**: Every new model requires validation
2. **Material Model Changes**: Significant changes require re-validation
3. **Performance Degradation**: Poor performance triggers investigation
4. **Regulatory/External**: External requirements trigger validation

**New Model Development**: This is the most obvious trigger. Every model must be validated before going into production.

**Process**:
1. Model development complete
2. Independent validation initiated
3. Validation report produced
4. Approval obtained (based on tier)
5. Model deployed to production

**Timeline by Tier**:
- **Tier 1**: 3-6 months (full validation)
- **Tier 2**: 1-3 months (standard validation)
- **Tier 3**: 2-4 weeks (basic validation)

**Material Model Changes**: Not all changes require full re-validation. The key is defining what's "material."

**Material Changes (require re-validation)**:
- Mathematical formulation changes
- Parameter estimation method changes
- Data source changes
- Business use case changes
- Model tier changes

**Non-Material Changes (validation review only)**:
- Code optimization (same algorithm, faster execution)
- User interface changes
- Documentation updates
- Bug fixes (no algorithm change)

**Illustrative example (numbers made up)**: Heston model change from daily to hourly calibration is material (parameter estimation method change) and requires re-validation. Fixing a bug in the FFT implementation is non-material (same algorithm, just correct implementation).

**Performance Degradation**: When model performance drops below acceptable thresholds, investigation and potentially re-validation is required.

**Typical Performance Triggers**:
- **Pricing Accuracy**: RMSE >2x historical average
- **Calibration Success**: Failure rate >10% over 30 days
- **Parameter Stability**: Parameters hit boundaries >5% of time
- **Model Divergence**: Exceeds limits >3 times in 30 days

**Illustrative example (numbers made up)**: Heston model RMSE was 0.3 vol points historically, but jumped to 0.8 vol points over 30 days. This triggered investigation, which found that the model was struggling with the new high-volatility regime. Solution: Re-calibrate with wider parameter bounds and re-validate.

**Regulatory/External Triggers**: External requirements can force validation.

**Common External Triggers**:
- **Regulatory Examinations**: Examiner findings require remediation
- **Audit Findings**: Internal audit recommendations
- **Industry Events**: Model failures at other firms
- **Regulatory Changes**: New rules affecting model usage

**Illustrative example**: After a high-profile industry loss or a supervisory focus area, firms may be asked to re-assess a class of models (e.g., VaR / stress models) and strengthen governance and stress testing.

**Periodic Re-validation**: Even without triggers, models need periodic re-validation.

**Typical Re-validation Schedule**:
- **Tier 1**: Annual re-validation
- **Tier 2**: Bi-annual re-validation  
- **Tier 3**: Annual review (not full validation)

**Emergency Validation**: In crisis situations, expedited validation may be needed.

**Emergency Triggers**:
- Model producing clearly wrong prices
- Regulatory emergency
- Market crisis requiring new models
- Critical system failure

**Process**: 24-48 hour expedited validation with conditional approval and enhanced monitoring.

**Production Notes**: The key is having clear, documented criteria for each trigger type. Ambiguous triggers lead to inconsistent application and regulatory issues.

**Common Pitfalls**:
- Not defining "material" changes clearly
- Ignoring performance degradation signals
- Not having emergency procedures
- Inconsistent application of triggers across business lines

**Cross-Refs**: See Ch 23 for calibration changes, Ch 25 for data quality triggers.

---

## 27.2: Independent Model Validation

### 27.2.1: Conceptual Soundness Review

**The Problem**: You're validating a new Heston stochastic volatility model for SPX exotic options. The model produces reasonable prices, but is it conceptually sound? Does it make sense for this application? Are the assumptions realistic? You need to go beyond just checking if the math is correct—you need to verify the model is appropriate for its intended use.

**The Intuition**: Conceptual soundness is like checking if a car is suitable for its intended use. A Formula 1 car might be mathematically perfect, but it's not conceptually sound for daily commuting. Similarly, a model might be mathematically correct but conceptually inappropriate for its business use case.

The key insight is that **mathematical correctness ≠ conceptual soundness**. A model can be perfectly implemented but still be wrong for the job.

**The Framework**: Conceptual soundness review  examines five key areas:

1. **Theory Appropriateness**: Does the model fit the use case?
2. **Assumption Reasonableness**: Are assumptions realistic?
3. **Literature Benchmarking**: What does research say?
4. **Mathematical Correctness**: Is the derivation sound?
5. **Limitation Documentation**: What can't the model do?

**Theory Appropriateness**: The first question is whether the theoretical foundation makes sense for the application.

**Key Questions**:
- Is stochastic volatility justified for this market/product?
- Does the model capture the key risk factors?
- Is the complexity justified by the use case?

**Illustrative example (numbers made up)**: Validating Heston for SPX options:

**Appropriate**: SPX options exhibit volatility clustering and mean reversion, which Heston captures well. The model is justified for exotic options where volatility smile matters.

**Inappropriate**: Using Heston for short-dated ATM options where Black-Scholes is sufficient. The complexity isn't justified.

**Assumption Reasonableness**: Every model makes assumptions. The question is whether they're realistic for the application.

**Heston Model Assumptions**:
1. **Constant parameters**: κ, θ, σ, ρ don't change over time
2. **Log-normal volatility**: Volatility follows log-normal process
3. **Mean reversion**: Volatility reverts to long-term mean θ
4. **Constant correlation**: ρ between spot and volatility is constant

**Reality Check**:
- **Constant parameters**: Unrealistic over long periods, but reasonable for short-term trading
- **Log-normal volatility**: Reasonable for most markets, but may fail in extreme stress
- **Mean reversion**: Well-documented in equity markets
- **Constant correlation**: Reasonable for normal markets, but breaks down in crisis

**Literature Benchmarking**: What does academic and industry research say about this approach?

**Heston Literature Support**:
- **Heston (1993)**: Original paper shows good fit to market data
- **Gatheral (2006)**: Practitioner's guide confirms practical utility
- **Cont & Kokholm (2013)**: Shows Heston outperforms Black-Scholes for exotics
- **Industry Practice**: Major banks use Heston for exotic options

**Mathematical Correctness**: Even if the theory is appropriate, the implementation must be mathematically sound.

**Key Checks**:
- **Derivation Review**: Are the equations derived correctly?
- **Boundary Conditions**: Do they make economic sense?
- **Convergence Properties**: Does the numerical method converge?
- **Parameter Constraints**: Are the parameter bounds reasonable?

**Heston Mathematical Checks**:
- **Feller Condition**: 2κθ ≥ σ² (prevents negative volatility)
- **Correlation Bounds**: -1 ≤ ρ ≤ 1
- **Mean Reversion**: κ > 0 (volatility reverts to mean)
- **Long-term Volatility**: θ > 0 (positive long-term volatility)

**Limitation Documentation**: Every model has limitations. These must be clearly documented.

**Heston Model Limitations**:
1. **Constant Parameters**: Parameters don't change over time
2. **Single Factor**: Only one volatility factor
3. **No Jumps**: Doesn't capture sudden price jumps
4. **Normal Distribution**: Assumes log-normal returns
5. **Calibration Sensitivity**: Sensitive to input data quality

**Illustrative example (numbers made up)**: A Heston model fails during a rapid regime shift because:
- **Limitation**: constant parameters can’t adapt quickly
- **Impact**: model outputs become materially inconsistent with market marks
- **Mitigation**: regime-dependent calibration, tighter monitoring, and/or a documented fallback model

**Illustrative example (template)**: Validating Heston for SPX exotic options:

**Use Case**: Pricing barrier options on SPX with 1-6 month maturities
**Theory Check**: ✓ Stochastic volatility appropriate for SPX
**Assumption Check**: ✓ Mean reversion reasonable for equity markets
**Literature Check**: ✓ Well-supported by research and industry practice
**Math Check**: ✓ Feller condition satisfied, parameters within bounds
**Limitations**: ✓ Documented constant parameter assumption

**Decision**: Model is conceptually sound for this use case.

**CCR/XVA Add-On: Conceptual Soundness for Exposure/CVA/Funding Models**

If the “model” is a counterparty credit risk / XVA engine (exposure profiles, CVA/DVA/FVA/TVA), conceptual soundness typically requires additional checks beyond “is the math right?”:

1. **Define the payoff you are valuing (not a technicality)**:
   - Unilateral vs bilateral (and whether first-to-default matters in your definition)
   - Close-out convention (risk-free vs replacement close-out is a real modeling choice)
   - Netting set definition and boundary rules (what is netted with what)
   - CSA collateral mechanics (margining frequency, thresholds/MTAs, collateral currency/accrual, rehypothecation) and cure/dispute delays
   - These “payoff definition” choices can drive material discrepancies across institutions; state them explicitly in the validation report.

2. **Be explicit about risk statistics vs pricing (P vs Q)**:
   - Exposure profiles (EE/PFE/EPE/MPFE) are risk statistics used for limits/capital (e.g., PFE/MPFE vs credit limits).
   - CVA/DVA are pricing adjustments computed under a pricing measure (often denoted Q).
   - Mixing them without a stated policy creates numbers that cannot be reproduced across systems (and cannot be defended in validation).

3. **Recognize that CVA introduces model dependence**: even portfolios that are “curve-only” for clean pricing can require option-model dynamics once you value the exposure at a random default time.

4. **Wrong-way risk (WWR)**: document whether dependence between exposure and counterparty credit is ignored, stressed, or explicitly modeled, and define what monitoring would detect a breakdown.

5. **Funding recursion and decomposition**: if you include funding/collateral costs, validate whether the valuation is genuinely recursive (fixed-point / BSDE-like) and document what is (and is not) decomposed to avoid double counting.

**Common pitfalls (CCR/XVA)**:
- Treating CSA/close-out terms as “legal details” instead of valuation inputs.
- Changing netting set mappings or curve construction without re-validation.
- Assuming an “additive FVA” structure when your framework is actually recursive; monitor solver convergence/stability and escalate on non-convergence.

**Common Pitfalls**:
- **Over-engineering**: Using complex models for simple problems
- **Under-engineering**: Using simple models for complex problems
- **Ignoring assumptions**: Not checking if assumptions are realistic
- **Missing limitations**: Not documenting what the model can't do

**Production Notes**: Conceptual soundness is subjective and requires judgment. The key is being systematic and documenting your reasoning.

**Cross-Refs**: See Ch 20-21 for jump and stochastic volatility models, Ch 22 for volatility surface construction.

---

### 27.2.2: Quantitative Validation - Backtesting

**The Problem**: Your Heston model looks good in theory, but how does it perform in practice? Does it actually produce accurate prices? How do you know if it's working correctly? You need quantitative validation through backtesting.

**The Intuition**: Backtesting is like testing a car on a race track. You can check all the specifications, but until you actually drive it, you don't know how it performs. Similarly, you can validate a model's theory, but until you test it against real market data, you don't know if it works.

The key insight is that **past performance is the best predictor of future performance** (with appropriate caveats about regime changes).

**The Framework**: Quantitative validation through backtesting  includes four main types:

1. **VaR Backtesting**: Test risk models against actual outcomes
2. **Pricing Model Backtesting**: Compare model prices to market prices
3. **Forecast Model Backtesting**: Compare predictions to outcomes
4. **Hedge P&L Backtesting**: Test hedging effectiveness

**VaR Backtesting**: The most common type of backtesting, especially for regulatory purposes.

**Traffic Light Test**: The standard regulatory framework for VaR backtesting .

**Methodology**:
1. Calculate daily VaR (e.g., 99% confidence)
2. Count actual breaches (days when P&L < -VaR)
3. Classify performance based on breach frequency

**Traffic Light Zones**:
- **Green Zone**: 0-4 breaches in 250 days (acceptable)
- **Yellow Zone**: 5-9 breaches in 250 days (investigate)
- **Red Zone**: 10+ breaches in 250 days (unacceptable)

**Illustrative example (numbers made up)**: SPX VaR backtesting over 250 trading days:

**Model**: Historical simulation VaR (99% confidence, 252-day lookback window)
**Breaches**: 3 days out of 250
  - Breach A: P&L = -\$8.2M, VaR = -\$7.5M (breach by \$0.7M)
  - Breach B: P&L = -\$6.8M, VaR = -\$6.5M (breach by \$0.3M)
  - Breach C: P&L = -\$7.1M, VaR = -\$6.9M (breach by \$0.2M)
**Expected Breaches**: 2.5 (1% of 250 = 2.5)
**Actual Breaches**: 3
**Classification**: Green zone (acceptable, within 0-4 range)
**Statistical Test**: Binomial right-tail p-value $\Pr[X \ge 3 \mid p=0.01, T=250] \approx 0.46$ — observing 3 breaches is well within the typical range under $H_0$, so the model is not rejected.

**Formal Tests for VaR Backtesting**

**Intuition**: The traffic-light buckets are a coarse pass/fail summary, but they ignore *when* breaches happen. A model that produces 4 breaches all clustered in a single stressed week probably has a real coverage problem (its tail dynamics are wrong), even though it lands in the green zone by raw count. Likelihood-ratio (LR) tests look at both questions in a principled way:

- **Unconditional coverage** (Kupiec POF): is the *total* breach rate consistent with the stated VaR level $p$? This is essentially the binomial test re-expressed as a likelihood ratio so it composes nicely with other LR tests.
- **Independence** (Christoffersen): is a breach today independent of whether yesterday was a breach? Clustering is a strong signal of missing risk factors (e.g., your model uses constant volatility but the market has GARCH-style persistence).
- **Joint conditional coverage**: combines both into a single test ($\chi^2_2$) — reject if *either* the rate is wrong *or* breaches cluster.

For a validation report, all three are typically reported alongside the traffic-light bucket so a reviewer can distinguish "wrong tail probability" from "right rate but wrong dynamics".

- Kupiec Proportion-of-Failures (POF) test (unconditional coverage):

  $LR_{POF} = -2 \Big[ (T-x) \ln(1-p) + x \ln p - (T-x) \ln\big(1-\hat p\big) - x \ln\hat p  \Big]$

  where T = number of days, x = breaches, p = VaR level (e.g., 0.01), $\hat p = x/T$. Under H0: $\hat p = p$, $LR_{POF} \sim \chi^2_1$. Reject if LR exceeds $\chi^2_{1,0.95} = 3.84$.

- Christoffersen Independence test (clustering of breaches). Let $n_{ij}$ count days that go from state $i$ to state $j$ (state 1 = breach, state 0 = no breach). Then

  $LR_{IND} = -2 \Big[ (n_{00}+n_{10})\ln(1-\hat\pi) + (n_{01}+n_{11})\ln\hat\pi - n_{00}\ln(1-\hat\pi_0) - n_{01}\ln\hat\pi_0 - n_{10}\ln(1-\hat\pi_1) - n_{11}\ln\hat\pi_1 \Big]$

  with $\hat\pi = (n_{01}+n_{11})/(n_{00}+n_{01}+n_{10}+n_{11})$ (unconditional breach rate), $\hat\pi_0 = n_{01}/(n_{00}+n_{01})$ (P(breach | no prior breach)), $\hat\pi_1 = n_{11}/(n_{10}+n_{11})$ (P(breach | prior breach)). Under $H_0$ (independence: $\hat\pi_0 = \hat\pi_1$), $LR_{IND} \sim \chi^2_1$.

- Joint conditional coverage: $LR_{CC} = LR_{POF} + LR_{IND} \sim \chi^2_2$. Rejecting indicates wrong tail probability and/or clustered breaches.

Practical guidance: Use traffic-light zones for quick assessment; use LR tests for formal evidence in validation reports.
**Analysis**: Model performed within the expected range. Breaches tended to occur during stressed periods (not surprising for historical simulation VaR). Investigate whether breaches are clustered and whether risk factors are missing before concluding “no action needed”.

**Pricing Model Backtesting**: Compare model prices to actual market prices.

**Key Metrics**:
- **RMSE**: Root mean square error across all strikes/maturities
- **MAE**: Mean absolute error
- **Max Error**: Worst single pricing error
- **Hit Rate**: Percentage of prices within bid-ask spread

**Example thresholds by moneyness (calibrate to your market and use-case)**:
- **ATM**: RMSE <0.3 vol points
- **OTM**: RMSE <0.5 vol points  
- **Wings**: RMSE <0.8 vol points

**Illustrative example (numbers made up)**: Heston model backtesting for SPX options over 252 trading days:

**Data**: 150,420 option observations across all strikes (K/S from 0.70 to 1.30) and maturities (7 to 365 days)
**Calibration**: Daily recalibration using 100 liquid options
**Results**:
- ATM RMSE: 0.25 vol points (target <0.3) ✓
  - Best: 0.18 vol points (calm bucket)
  - Worst: 0.38 vol points (stressed bucket)
- OTM RMSE: 0.42 vol points (target <0.5) ✓
- Wing RMSE: 0.73 vol points (target <0.8) ✓
- Hit Rate: 87% within bid-ask (target >85%) ✓
  - ATM: 92% hit rate
  - OTM: 86% hit rate  
  - Wings: 78% hit rate
- Max single error: 1.45 vol points (deep OTM put, 7-day maturity, stressed day)
- Dollar impact (illustrative): average pricing error \$2.3K per contract; worst single error \$18.5K (for a large notional)

**Conclusion**: Model performs well across moneyness buckets under the chosen acceptance criteria. Degradation in stressed buckets is expected; the key is that it remains within documented limits and has a runbook when it doesn’t.

**Forecast Model Backtesting**: For models that make predictions (e.g., volatility forecasting).

**Key Metrics**:
- **Directional Accuracy**: % of correct direction predictions
- **Magnitude Accuracy**: RMSE of predicted vs actual values
- **Bias**: Average over/under-prediction

**Illustrative example (numbers made up)**: Volatility forecasting model:

**Prediction**: Next-day realized volatility
**Directional Accuracy**: 68% (better than random)
**RMSE**: 2.3 vol points
**Bias**: -0.1 vol points (slight under-prediction)

**Hedge P&L Backtesting**: Test how well the model's Greeks work for hedging.

**Methodology**:
1. Calculate theoretical P&L from Greeks
2. Calculate actual P&L from positions
3. Compare theoretical vs actual

**Key Metrics**:
- **P&L Explain**: % of variance explained by Greeks
- **Tracking Error**: Standard deviation of unexplained P&L
- **Bias**: Average unexplained P&L

**Typical Thresholds**:
- **P&L Explain**: >85% for good models
- **Tracking Error**: <1% of position value
- **Bias**: <0.1% of position value

**Illustrative example (numbers made up)**: SPX delta hedging backtesting (126 trading days):

**Portfolio**: 500 SPX call options (average delta \$25M, average vega \$8M)
**Hedging Strategy**: Daily delta rebalancing using SPX futures
**Period**: 6 months of daily hedging (~126 trading days)
**Total realized P&L over the period**: \$3.99M

**Dollar contribution by Greek** (sums to total explained):
- Delta P&L: \$2.85M
- Gamma P&L: \$0.52M
- Vega P&L: \$0.18M
- Total explained by Greeks: \$3.55M
- Unexplained residual: \$0.44M

**Variance-decomposition view** (fraction of daily P&L variance explained by a regression of realized daily P&L on the Greek-implied predictors):
- $R^2$ from regressing on Δ, Γ, Vega together: ≈ 89%
- Residual variance (after accounting for Greek-implied P&L): ≈ 11%

Note: a per-Greek "% of variance" decomposition is generally **not additive** — Greek predictors are correlated, so individual contributions and the joint $R^2$ need not sum cleanly. We therefore quote the joint $R^2$ for the explained fraction and the residual fraction, and the dollar attribution separately.

**Tracking Error**: 0.8% of portfolio value (target <1%) ✓
- Daily tracking error std: \$320K on \$40M portfolio
**Bias**: +0.05% (slight positive, within ±0.1% target) ✓
- Average unexplained P&L: +\$3.5K per day
**Transaction Costs**: \$245K over 6 months (0.61% of portfolio, acceptable)
**Conclusion**: The Greeks explain ≈89% of daily P&L variance, with a residual std of 0.8% of portfolio value. The unexplained 11% is consistent with higher-order effects (cross-gamma, vol-of-vol, correlation) and market-microstructure noise. As a hedging diagnostic this is good performance; as a *pricing* diagnostic, the persistent +\$3.5K/day bias deserves a separate root-cause investigation (e.g., is it a stale-Greeks artifact, a discrete-vs-continuous-rebalancing bias, or true model edge?).

**Backtesting Best Practices**:

1. **Use Out-of-Sample Data**: Never test on data used for calibration
2. **Sufficient Sample Size**: At least 250 days for VaR, 1 year for pricing
3. **Regime Testing**: Test across different market conditions
4. **Benchmark Comparison**: Compare to simpler models
5. **Statistical Significance**: Use proper statistical tests

**CCR/XVA Add-On: Quantitative Validation When Defaults Are Rare**

Backtesting for counterparty/XVA models has a different shape: direct outcome backtests of CVA are often low-signal (defaults are rare events for any given counterparty, portfolios evolve, and definition choices differ). Instead, validate the pieces you can observe daily:

- **Exposure profile benchmarking**: EE/PFE bands over time (by tenor and netting set) and cross-model comparisons on a representative portfolio.
- **Explainability of changes**: day-to-day ΔCVA should be attributable to credit curves, market factor moves, and portfolio changes; large unexplained jumps are bugs/policy breaks until proven otherwise.
- **CSA mechanics stress tests**: margining frequency, cure/dispute delays, rehypothecation assumptions. Quantify gap-risk sensitivity.
- **Definition sensitivity**: unilateral vs bilateral, close-out convention, netting set mapping. Treat these as first-class “payoff choices” and show how much they move results.

**Common Pitfalls**:
- **Overfitting**: Testing on same data used for calibration
- **Insufficient Sample**: Not enough data for reliable results
- **Regime Bias**: Only testing in favorable market conditions
- **Ignoring Transaction Costs**: Not accounting for real trading costs

**Production Notes**: Backtesting is not a one-time exercise. Models should be backtested regularly as new data becomes available.

**Cross-Refs**: See Ch 24 for forecasting models, Ch 26 for hedging P&L attribution.

---

### 27.2.3: Quantitative Validation - Benchmarking

**The Problem**: Your Heston model performs well in backtesting, but is it actually better than simpler alternatives? Maybe Black-Scholes with a good volatility surface would work just as well. You need to benchmark against other models to justify the complexity.

**The Intuition**: Benchmarking is like comparing cars. A Ferrari might be faster than a Honda, but is it worth the extra cost and complexity? Similarly, a complex model might be more accurate, but is the improvement worth the additional risk and maintenance?

The key insight is that **complexity must be justified by performance**. If a simple model works just as well, use the simple model.

**The Framework**: Benchmarking  compares your model against:

1. **Simpler Models**: Is complexity justified?
2. **Market Consensus**: Do you agree with the market?
3. **Competitor Models**: What do peers use?
4. **Multi-Model Comparison**: Which model is best?

**Simpler Model Benchmarking**: The most important comparison—does your complex model outperform simpler alternatives?

**Typical Hierarchy**:
1. **Black-Scholes**: Simplest, most transparent
2. **Black-Scholes + Implied Vol**: Slightly more complex
3. **Local Volatility**: More complex, captures smile
4. **Stochastic Volatility**: Most complex, captures smile dynamics

**Illustrative example (numbers made up)**: Heston vs Black-Scholes for SPX exotic options:

**Heston Model**:
- RMSE: 0.42 vol points
- Calibration time: 2 minutes
- Parameters: 5 (v₀, κ, θ, σ, ρ)
- Complexity: High

**Black-Scholes + Implied Vol**:
- RMSE: 0.58 vol points
- Calibration time: 30 seconds
- Parameters: 1 (volatility)
- Complexity: Low

**Improvement**: Heston reduces RMSE by 28% (0.58 → 0.42)
**Cost**: 4x longer calibration, 5x more parameters
**Decision**: Improvement justifies complexity for exotic options

**Market Consensus Benchmarking**: Compare your model to market consensus prices.

**Data Sources**:
- **Bloomberg**: BVAL, BGN prices
- **MarkIt**: CDS, credit prices
- **Refinitiv**: Eikon prices
- **Broker Quotes**: Live market prices

**Typical Thresholds**:
- **Within Bid-Ask**: Model price within market spread
- **Consensus Agreement**: Within 1-2% of consensus
- **Outlier Detection**: Flag prices >3σ from consensus

**Illustrative example (numbers made up)**: Heston model vs Bloomberg BVAL:

**SPX 3000P, 30-day maturity**:
- Heston: \$45.20
- Bloomberg BVAL: \$44.80–\$45.60
- Market Spread: \$0.80
- Model within spread: ✓

**Competitor Model Benchmarking**: What models do your competitors use?

**Industry Survey**:
- **Goldman Sachs**: Heston + jumps
- **Morgan Stanley**: Local vol + stochastic vol
- **JPMorgan**: Multi-factor models
- **Your Bank**: Heston

**Key Questions**:
- Are you using industry-standard models?
- Do you have competitive advantages?
- Are you taking unnecessary risks?

**Multi-Model Comparison**: Compare multiple models to find the best one.

**Methodology**:
1. Calibrate all models to same data
2. Test on out-of-sample data
3. Compare performance metrics
4. Select best model

**Illustrative example (numbers made up)**: SPX exotic options model comparison:

**Models Tested**:
- Black-Scholes + Implied Vol
- Local Volatility (Dupire)
- Heston Stochastic Vol
- SABR

**Results** (RMSE in vol points):
- Black-Scholes: 0.58
- Local Vol: 0.51
- Heston: 0.42
- SABR: 0.45

**Winner**: Heston (lowest RMSE)
**Runner-up**: SABR (close second, simpler)

**Benchmarking Best Practices**:

1. **Fair Comparison**: Use same data, same time periods
2. **Multiple Metrics**: Don't just look at RMSE
3. **Statistical Significance**: Use proper tests
4. **Regime Testing**: Test across different market conditions
5. **Cost-Benefit Analysis**: Consider complexity vs performance

**Common Pitfalls**:
- **Cherry Picking**: Only showing favorable comparisons
- **Unfair Comparison**: Different data or time periods
- **Single Metric**: Only looking at one performance measure
- **Ignoring Costs**: Not considering implementation complexity

**Production Notes**: Benchmarking should be ongoing. Market conditions change, and model performance can degrade over time.

**Cross-Refs**: See Ch 22 for volatility surface models, Ch 23 for calibration methods.

---

### 27.2.4: Sensitivity and Stress Testing

**The Problem**: Your Heston model works well in normal markets, but what happens when parameters change dramatically? What if volatility jumps to very high levels in a crisis regime shift? What if correlation becomes strongly negative? You need to test the model's robustness under extreme conditions.

**The Intuition**: Stress testing is like testing a bridge under extreme loads. You don't just test it under normal traffic—you test it under hurricane-force winds and earthquake conditions. Similarly, you don't just test a model under normal market conditions—you test it under extreme stress scenarios.

The key insight is that **models often work well in normal conditions but fail catastrophically under stress**. You need to know the breaking point.

**The Framework**: Sensitivity and stress testing  includes:

1. **Parameter Sensitivity**: How sensitive is the model to parameter changes?
2. **Boundary Condition Testing**: What happens at the limits?
3. **Stress Scenarios**: How does the model perform in extreme conditions?
4. **Regime Testing**: Does the model work across different market regimes?

**Parameter Sensitivity**: Test how much the model changes when parameters change.

**Methodology**:
1. Vary each parameter ±20% from baseline
2. Observe impact on model outputs
3. Identify most sensitive parameters
4. Set appropriate parameter bounds

**Illustrative example (numbers made up)**: Heston parameter sensitivity for SPX 3000P:

**Baseline Parameters**:
- v₀ = 0.04 (4% initial volatility)
- κ = 2.0 (mean reversion speed)
- θ = 0.04 (long-term volatility)
- σ = 0.3 (volatility of volatility)
- ρ = -0.7 (correlation)

**Sensitivity Analysis** (±20% changes):

| Parameter | Change | Price Impact | Sensitivity |
|-----------|--------|--------------|-------------|
| v₀ | +20% | +\$0.85 | High |
| κ | +20% | +\$0.12 | Low |
| θ | +20% | +\$0.45 | Medium |
| σ | +20% | +\$0.23 | Medium |
| ρ | +20% | +\$0.18 | Low |

**Key Insight**: Initial volatility (v₀) is most sensitive—small changes have big impacts.

**Boundary Condition Testing**: Test the model at its mathematical limits.

**Key Boundaries**:
- **Time to Maturity**: T → 0 (expiration)
- **Strike Price**: K → 0 (deep ITM), K → ∞ (deep OTM)
- **Volatility**: σ → 0 (no volatility), σ → ∞ (infinite volatility)
- **Parameters**: At parameter bounds

**Illustrative example (numbers made up)**: Heston boundary testing:

**T → 0 (Near Expiration)**:
- Expected: Option price → max(S-K, 0)
- Heston: Correctly converges to intrinsic value
- ✓ Pass

**K → 0 (Deep ITM)**:
- Expected: Option price → S - Ke^(-rT)
- Heston: Correctly converges to forward value
- ✓ Pass

**σ → 0 (No Volatility)**:
- Expected: Option price → Black-Scholes with σ=0
- Heston: Correctly converges to deterministic case
- ✓ Pass

**Stress Scenarios**: Test the model under extreme market conditions.

**Scenario templates (examples)**:
1. **Equity crash + vol spike + liquidity widening**
2. **Sudden gap + implied surface repricing**
3. **Rates shock / curve twist + funding stress**
4. **Correlation breakdown / proxy hedge failure**

**Illustrative example (numbers made up)**: Heston model under a severe stress bucket:

**Market Conditions**:
- Large spot move + large implied vol move
- Liquidity deterioration (wider spreads, lower ADV)
- Funding/borrow stress (if relevant)

**Model Performance**:
- Calibration: Failed (parameters hit bounds)
- Pricing: materially off market prices
- Greeks: Unreliable (large sensitivities)

**Conclusion**: Model breaks down under extreme stress—need crisis protocols.

**Regime Testing**: Test the model across different market regimes.

**Regime classification (template)**:
- Use stress buckets (e.g., calm / elevated / stress / extreme) based on your chosen indicators (volatility, liquidity, correlations, funding).
- Avoid hardcoding a single volatility-index threshold table; calibrate bucket definitions from your own history.

**Illustrative example (numbers made up)**: Heston performance by regime:

**Calm bucket**:
- RMSE: 0.25 vol points
- Calibration success: 98%
- Greeks stability: Good

**Stress bucket**:
- RMSE: 0.45 vol points
- Calibration success: 85%
- Greeks stability: Moderate

**Extreme bucket**:
- RMSE: 1.2 vol points
- Calibration success: 45%
- Greeks stability: Poor

**Key Insight**: Model performance degrades significantly in crisis regimes.

**Stress Testing Best Practices**:

1. **Realistic Scenarios**: Use historical data, not just theoretical extremes
2. **Multiple Scenarios**: Test various types of stress
3. **Regime Coverage**: Test across different market conditions
4. **Documentation**: Record all test results and limitations
5. **Action Plans**: Have procedures for when models fail

**Common Pitfalls**:
- **Unrealistic Scenarios**: Testing with impossible parameter values
- **Single Scenario**: Only testing one type of stress
- **Ignoring Regimes**: Not testing across different market conditions
- **No Action Plans**: Not having procedures for model failures

**Production Notes**: Stress testing should be ongoing. Market conditions change, and new stress scenarios emerge.

**Cross-Refs**: See Ch 20-21 for jump and stochastic volatility models, Ch 24 for regime detection.

---

### 27.2.5: Implementation Verification

**The Problem**: Your Heston model passes all theoretical and backtesting validation, but is the code implementation correct? Are there bugs in the FFT calculation? Does the Monte Carlo converge properly? You need to verify the implementation matches the theory.

**The Intuition**: Implementation verification is like checking if a recipe was followed correctly. The recipe (theory) might be perfect, but if the cook (implementation) makes mistakes, the dish (model) will be wrong. You need to verify that the implementation faithfully represents the theory.

The key insight is that **theory and implementation are separate**. A model can be theoretically sound but poorly implemented.

**The Framework**: Implementation verification  includes:

1. **Code Review**: Is the code correct?
2. **Numerical Stability**: Does the method converge?
3. **Cross-Method Validation**: Do different methods agree?
4. **Reproducibility**: Same inputs → same outputs?
5. **Performance Testing**: Does it run fast enough?

**Code Review**: Systematic review of the implementation code.

**Key Areas**:
- **Algorithm Correctness**: Does the code implement the right algorithm?
- **Numerical Methods**: Are the numerical methods appropriate?
- **Edge Cases**: How does the code handle extreme inputs?
- **Error Handling**: What happens when things go wrong?

**Illustrative example (numbers made up)**: Heston FFT implementation review:

**Algorithm Check**:
- ✓ Uses characteristic function approach
- ✓ Implements Heston characteristic function correctly
- ✓ Uses FFT for numerical integration
- ✓ Handles complex arithmetic properly

**Numerical Methods Check**:
- ✓ FFT size appropriate (N=2^12 = 4096)
- ✓ Integration bounds reasonable
- ✓ Convergence criteria appropriate

**Edge Cases Check**:
- ✓ Handles very short maturities (T < 1 day)
- ✓ Handles very long maturities (T > 10 years)
- ✓ Handles extreme strikes (K/S < 0.1 or > 10)
- ✓ Handles extreme volatilities (σ > 5)

**Numerical Stability**: Test that the numerical method converges properly.

**Convergence Tests**:
- **Monte Carlo**: Standard error of the price estimator scales as $\sigma / \sqrt{M}$ as $M \to \infty$, where $\sigma$ is the per-path standard deviation of the discounted payoff.
- **Finite Difference**: Truncation error scales as $(\Delta S)^2 + \Delta t$ for an explicit/implicit Euler scheme on the BS PDE; second-order in space and time for Crank–Nicolson.
- **FFT (Carr–Madan)**: Error from the trapezoidal rule with $N$ grid points decays roughly as $1/N^2$ once the integrand has decayed (truncation error decays exponentially in the grid extent).

**Illustrative example (numbers made up)**: Heston Monte Carlo convergence — diagnostic that the empirical Monte Carlo error scales as $\sigma / \sqrt{M}$:

**Test**: European call option (illustrative parameters), with reference price $V^\star \approx 8.45$ from FFT.
**Monte Carlo results**: report MC mean, the absolute error $|V_M - V^\star|$, and the empirical standard error $\hat{SE}(M) = \hat\sigma / \sqrt{M}$ from the path sample.

| Simulations $M$ | MC mean | Abs. error $\lvert V_M - V^\star \rvert$ | $\hat{SE}(M) = \hat\sigma/\sqrt{M}$ |
|---|---|---|---|
| 1,000 | 8.52 | 0.070 | ≈ 0.070 |
| 10,000 | 8.467 | 0.017 | ≈ 0.022 |
| 100,000 | 8.453 | 0.003 | ≈ 0.007 |

**Diagnostic**: Both the absolute error and $\hat{SE}(M)$ should shrink like $1/\sqrt{M}$, i.e. roughly $3.16\times$ smaller for each $10\times$ increase in $M$. The ratio $\hat{SE}(M)\cdot\sqrt{M}$ should stabilize near a constant ($\hat\sigma$, the per-path payoff std). Any flat plateau or non-monotone shrinkage is a red flag for variance-reduction bugs or biased estimators.

**Cross-Method Validation**: Compare different numerical methods.

**Methods to Compare**:
- **Analytical**: Closed-form when available
- **Finite Difference**: PDE solver
- **Monte Carlo**: Simulation method
- **FFT**: Fourier transform method

**Illustrative example (numbers made up)**: Heston European call validation:

**Option**: S=100, K=100, T=1, r=0.05, q=0
**Heston Parameters**: v₀=0.04, κ=2, θ=0.04, σ=0.3, ρ=-0.7

**Results**:
- FFT: \$8.45
- Monte Carlo (1M paths): \$8.44
- Finite Difference: \$8.46
- Difference: <0.1% ✓

**Reproducibility Testing**: Ensure same inputs produce same outputs.

**Key Tests**:
- **Deterministic**: Same inputs → same outputs
- **Random Seed**: Monte Carlo with fixed seed
- **Platform Independence**: Works on different systems
- **Version Control**: Same code version → same results

**Illustrative example (numbers made up)**: Heston reproducibility test:

**Test**: 100 random option parameters
**Method**: Run same test 10 times with fixed seed
**Result**: All 10 runs produce identical results ✓

**Performance Testing**: Ensure the implementation is fast enough for production.

**Key Metrics**:
- **Runtime**: Must complete within time limits
- **Memory**: Must fit in available memory
- **Scalability**: Performance with larger problems
- **Throughput**: Number of prices per second

**Illustrative example (numbers made up)**: Heston performance test:

**Test**: Price 1000 SPX options
**FFT Method**: 0.5 seconds ✓
**Monte Carlo**: 2.3 seconds ✓
**Finite Difference**: 1.1 seconds ✓

**Production Requirements**: <1 second for 1000 options ✓

**Implementation Verification Best Practices**:

1. **Independent Implementation**: Have someone else implement the same model
2. **Unit Testing**: Test individual components
3. **Integration Testing**: Test the complete system
4. **Regression Testing**: Ensure changes don't break existing functionality
5. **Documentation**: Document all implementation details

**Common Pitfalls**:
- **No Independent Verification**: Only one person implements the model
- **Insufficient Testing**: Not testing enough scenarios
- **Ignoring Edge Cases**: Not testing extreme inputs
- **No Performance Testing**: Not checking if it's fast enough

**Production Notes**: Implementation verification should be ongoing. Code changes require re-verification.

**Cross-Refs**: See Ch 17-18 for numerical methods, Ch 23 for calibration implementation.

---

## 27.3: Production Monitoring Systems

**CCR/XVA Monitoring Track (if applicable)**:

If you operate a counterparty risk / XVA engine (exposure profiles, CVA/DVA, funding-inclusive valuation), add monitors that reflect the *policy inputs* and the *recursive plumbing*:

- **Exposure profile drift**: EE/PFE by tenor and netting set; change-point detection on shifts in shape (not just level).
- **Input staleness**: credit curves, funding/discount curves, CSA term feeds (and their “as-of” timestamps).
- **CSA mechanics health**: margining frequency/MPoR assumptions; dispute/cure delays; rehypothecation flags (as configured) vs policy.
- **Wrong-way risk proxies**: exposure conditional on counterparty spread moves; sustained correlation regime shifts.
- **Solver health** (if funding/collateral makes valuation recursive): iteration counts, convergence failures, sensitivity spikes, fallback-rate usage.
- **Benchmark divergence**: compare a fast approximation to a slower “gold” run on a small representative set; alert on persistent widening.

### 27.3.1: Parameter Stability Monitoring

**The Problem**: Your Heston model is validated and in production, but how do you know if it's still working correctly? What if the calibrated parameters start drifting to unrealistic values? What if the model hits parameter boundaries and becomes unreliable? You need real-time monitoring to catch problems before they cause losses.

**The Intuition**: Parameter stability monitoring is like monitoring vital signs in a hospital. You don't wait for a patient to crash—you monitor heart rate, blood pressure, and temperature continuously. Similarly, you don't wait for a model to produce terrible prices—you monitor parameters, fit quality, and performance continuously.

The key insight is that **model degradation usually shows up in parameters before it shows up in prices**. A calibration that pulls $\rho$ from $-0.7$ to $-0.3$ might still produce surface fits "within RMSE tolerance" because the optimizer compensates by pushing other parameters (e.g., raising vol-of-vol) — but the resulting *Greeks* and the *out-of-sample* behavior can be very different. Monitoring parameter trajectories therefore acts as an early-warning layer that catches problems before they cascade into wrong prices, wrong hedges, and P&L breaks.

Two distinct failure modes are worth separating:
- **Slow drift**: parameters trend over weeks (regime shift, data-quality degradation). Detect with rolling-window z-scores and trend tests.
- **Sudden jumps**: parameters jump in a single calibration (data outage, optimizer flipping basin, intraday vol regime change). Detect with day-over-day percentage thresholds.

**The Framework**: Parameter stability monitoring  tracks:

1. **Daily Parameter Values**: Track calibrated parameters over time
2. **Control Limits**: Set guardrails for acceptable parameter ranges
3. **Boundary Hit Detection**: Alert when parameters hit limits
4. **Jump Detection**: Flag sudden parameter changes
5. **Feller Condition Monitoring**: Ensure mathematical constraints are satisfied

**Mathematical Foundation**: Parameter stability is quantified through a weighted deviation score:

```
Parameter Stability Score = 1 - (1/N) × Σᵢ wᵢ × |pᵢ - p̄ᵢ|/σᵢ
```

Where:
- **pᵢ**: Current parameter value for parameter i
- **p̄ᵢ**: Historical mean of parameter i (90-day rolling window)
- **σᵢ**: Historical standard deviation of parameter i
- **wᵢ**: Parameter weight (importance), where Σᵢ wᵢ = 1
- **N**: Number of parameters

The score ranges from 0 (worst) to 1 (perfect), with typical thresholds:
- Score > 0.8: Good stability
- 0.6 ≤ Score ≤ 0.8: Moderate stability (monitor)
- Score < 0.6: Poor stability (investigate)

**Alert Framework**: Multi-tier alerting based on statistical deviation and business impact:

```
Alert Level = max(Statistical Severity, Business Impact Severity)
```

Where:
- **Statistical Severity**: Based on z-score = |pᵢ - p̄ᵢ|/σᵢ
- **Business Impact**: Exposure × |Price Change| due to parameter shift

**Alert Thresholds**:
- **Level 1 (Info)**: |z-score| < 2, no boundary approach
- **Level 2 (Warning)**: 2 ≤ |z-score| < 3, or parameter within 20% of boundary
- **Level 3 (Critical)**: |z-score| ≥ 3, or parameter at boundary, or daily jump >30%
- **Level 4 (Emergency)**: Mathematical constraint violated (e.g., Feller condition)

**Daily Parameter Tracking**: Monitor all calibrated parameters with historical context.

**Heston Parameters to Track**:
- **v₀**: Initial volatility (should be positive, reasonable range)
- **κ**: Mean reversion speed (should be positive, not too extreme)
- **θ**: Long-term volatility (should be positive, stable)
- **σ**: Volatility of volatility (should be positive, not too high)
- **ρ**: Correlation (should be between -1 and 1, typically negative)

**Illustrative example (numbers made up)**: Heston parameter dashboard for SPX:

**Parameter history** (63 trading days):
- **v₀**: 0.035 (start) → 0.042 (end), +20% increase (trending up, within bounds [0.01, 0.20])
  - Mean: 0.038, Std: 0.004, Range: [0.032, 0.048]
  - Days at boundary: 0, Jump events: 1 (stress day, +35% daily jump)
- **κ**: 1.8 → 2.2, +22% increase (stable, within good range [0.5, 5.0])
  - Mean: 2.0, Std: 0.15, Range: [1.7, 2.4]
  - Days at boundary: 0
- **θ**: 0.038 → 0.041, +8% increase (slight uptrend, acceptable [0.01, 0.15])
  - Mean: 0.039, Std: 0.002, Range: [0.036, 0.044]
- **σ**: 0.28 → 0.32, +14% increase (increasing trend, monitor closely [0.1, 1.0])
  - Mean: 0.30, Std: 0.025, Range: [0.26, 0.35]
  - Alert: Current value 0.32 is 32% from lower bound, 68% from upper bound (comfortable distance)
- **ρ**: -0.72 → -0.68, becoming less negative by 6% (stable, within good range [-0.95, -0.3])
  - Mean: -0.70, Std: 0.03, Range: [-0.78, -0.65]

**Feller Condition Check** (using average parameters): 2κθ = 2×2.0×0.039 = 0.156 > σ² = (0.30)² = 0.090 ✓ Satisfied all 63 days
**Parameter Stability Score**: 0.82/1.0 (Good stability, minor concern about σ trending upward)

**Control Limits and Guardrails**: Set acceptable ranges for each parameter.

**Example Heston parameter bounds (calibrate; model- and market-dependent)**:
- **v₀**: [0.01, 0.20] (1% to 20% initial vol)
- **κ**: [0.5, 5.0] (reasonable mean reversion)
- **θ**: [0.01, 0.15] (1% to 15% long-term vol)
- **σ**: [0.1, 1.0] (vol of vol not too extreme)
- **ρ**: [-0.95, -0.3] (negative correlation, not too extreme)

**Alert Thresholds**:
- **Warning**: Parameter within 10% of bound
- **Critical**: Parameter hits bound
- **Jump**: Parameter changes >30% in one day

**Illustrative example (numbers made up)**: Parameter alert during a stress regime shift:

**Trigger**: v₀ jumped from 0.035 to 0.085 (+143%)
**Analysis**: Volatility regime shifted abruptly (stress)
**Action**: Investigate if jump is justified or calibration error
**Result**: Justified by market conditions, no action needed

**Boundary Hit Detection**: Alert when parameters hit mathematical or practical limits.

**Common Boundary Hits**:
- **Feller Condition Violation**: 2κθ < σ² (negative volatility possible)
- **Correlation Bounds**: ρ outside [-1, 1]
- **Negative Parameters**: Any parameter < 0
- **Extreme Values**: Parameters at practical limits

**Illustrative example (numbers made up)**: Feller condition violation:

**Date**: stressed day
**Parameters**: κ=1.2, θ=0.08, σ=0.45
**Feller Check**: 2×1.2×0.08 = 0.192 < 0.45² = 0.203 ❌
**Alert**: Feller condition violated
**Action**: Switch to backup calibration or simpler model

**Jump Detection**: Flag sudden parameter changes that might indicate problems.

**Jump Detection Methods**:
- **Percentage Change**: |new - old|/old > threshold
- **Statistical Test**: Z-score > 3 (3 standard deviations)
- **Rolling Window**: Compare to recent history

**Illustrative example (numbers made up)**: Correlation jump detection:

**Normal Range**: ρ ∈ [-0.75, -0.65] (stable for months)
**Sudden Jump**: ρ = -0.45 (outside normal range)
**Z-score**: 4.2 (highly unusual)
**Action**: Investigate data quality, market regime change

**Feller Condition Monitoring**: Ensure the mathematical constraint is always satisfied.

**Feller Condition**: 2κθ ≥ σ²
**Purpose**: Prevents negative volatility in Heston model
**Monitoring**: Check daily after calibration
**Alert**: If condition violated, model becomes unreliable

**Illustrative example (numbers made up)**: Feller condition monitoring dashboard:

**Daily Check**: 2κθ vs σ²
**Green**: 2κθ > σ² (condition satisfied)
**Yellow**: 2κθ ≈ σ² (close to violation)
**Red**: 2κθ < σ² (condition violated)

**Parameter Stability Metrics**: Quantify parameter stability over time.

**Key Metrics**:
- **Volatility**: Standard deviation of parameter over 30 days
- **Trend**: Linear trend coefficient
- **Range**: Max - min over 90 days
- **Boundary Hits**: Number of times parameter hits bounds

**Illustrative example (numbers made up)**: 30-day parameter stability for SPX Heston:

| Parameter | Volatility | Trend | Range | Boundary Hits |
|-----------|------------|-------|-------|---------------|
| v₀ | 0.008 | +0.001 | 0.025 | 0 |
| κ | 0.15 | -0.02 | 0.8 | 0 |
| θ | 0.003 | +0.0005 | 0.012 | 0 |
| σ | 0.025 | +0.005 | 0.08 | 1 |
| ρ | 0.02 | +0.001 | 0.06 | 0 |

**Production Implementation**: Real-time monitoring system architecture.

**Data Flow**:
1. **Calibration**: Run daily after market close
2. **Parameter Extraction**: Extract calibrated parameters
3. **Stability Check**: Compare to historical values
4. **Alert Generation**: Create alerts for violations
5. **Dashboard Update**: Update monitoring dashboard
6. **Escalation**: Route critical alerts to appropriate team

**Illustrative example (numbers made up)**: Production monitoring system for derivatives desk:

**Calibration Time**: 4:30 PM ET (after market close)
**Parameter Extraction**: 4:35 PM ET
**Stability Check**: 4:40 PM ET
**Alert Generation**: 4:45 PM ET
**Dashboard Update**: 4:50 PM ET
**Escalation**: Immediate for critical alerts

**Common Pitfalls**:
- **Too Sensitive**: Alerts on every small change (alert fatigue)
- **Too Insensitive**: Missing important parameter drift
- **No Context**: Not considering market conditions
- **No Action**: Alerts generated but no response procedures

**Production Notes**: Parameter monitoring should be automated and integrated with the calibration process. Manual monitoring is error-prone and doesn't scale.

**Cross-Refs**: See Ch 23 for calibration methods, Ch 24 for time series monitoring.

---

### 27.3.2: Fit Quality Monitoring

**The Problem**: Your Heston model parameters look stable, but how well is it actually fitting the market data? What if the fit quality is degrading over time? What if the model is struggling with certain strikes or maturities? You need to monitor fit quality to ensure the model is still working correctly.

**The Intuition**: Fit quality monitoring is like checking the accuracy of a weather forecast. You don't just look at whether it's raining—you check if the forecast was right about temperature, humidity, and wind. Similarly, you don't just check if a model produces prices—you check how close those prices are to market data.

The key insight is that **parameter stability ≠ model accuracy**. A model can have stable parameters but poor fit quality.

**The Framework**: Fit quality monitoring  tracks:

1. **Overall Fit Metrics**: RMSE, MAE, max error across all data
2. **Moneyness-Dependent Analysis**: Performance by strike level
3. **Maturity-Dependent Analysis**: Performance by time to expiration
4. **Percentile-Based Thresholds**: Compare to historical performance
5. **Trend Analysis**: Is fit quality improving or degrading?

**Overall Fit Metrics**: Track aggregate fit quality over time.

**Key Metrics**:
- **RMSE**: Root mean square error (primary metric)
- **MAE**: Mean absolute error
- **Max Error**: Worst single fit
- **Hit Rate**: Percentage within bid-ask spread

**Illustrative example (numbers made up)**: SPX Heston fit quality over 90 days:

**RMSE Trend**: 0.32 → 0.28 → 0.35 vol points
**MAE Trend**: 0.25 → 0.22 → 0.28 vol points
**Max Error**: 1.2 → 0.8 → 1.5 vol points
**Hit Rate**: 89% → 92% → 85%

**Analysis**: Fit quality improved in middle period, degraded recently

**Moneyness-Dependent Analysis**: Check fit quality by strike level.

**Moneyness Categories**:
- **ATM**: 0.95 ≤ K/S ≤ 1.05 (most liquid)
- **OTM**: 0.80 ≤ K/S < 0.95 or 1.05 < K/S ≤ 1.20
- **Wings**: K/S < 0.80 or K/S > 1.20 (least liquid)

**Typical Thresholds by Moneyness**:
- **ATM RMSE**: <0.3 vol points (tightest tolerance)
- **OTM RMSE**: <0.5 vol points (moderate tolerance)
- **Wing RMSE**: <0.8 vol points (loosest tolerance)

**Illustrative example (numbers made up)**: SPX Heston fit quality by moneyness:

**ATM (K/S ∈ [0.95, 1.05])**:
- RMSE: 0.22 vol points ✓
- Hit Rate: 94% ✓
- Max Error: 0.6 vol points ✓

**OTM (K/S ∈ [0.80, 0.95] ∪ [1.05, 1.20])**:
- RMSE: 0.38 vol points ✓
- Hit Rate: 87% ✓
- Max Error: 1.1 vol points ✓

**Wings (K/S < 0.80 or > 1.20)**:
- RMSE: 0.65 vol points ✓
- Hit Rate: 78% ✓
- Max Error: 1.8 vol points ✓

**Maturity-Dependent Analysis**: Check fit quality by time to expiration.

**Maturity Categories**:
- **Short-dated**: T < 30 days
- **Medium-dated**: 30 ≤ T < 90 days
- **Long-dated**: T ≥ 90 days

**Illustrative example (numbers made up)**: SPX Heston fit quality by maturity:

**Short-dated (T < 30 days)**:
- RMSE: 0.28 vol points
- Hit Rate: 91%
- Max Error: 0.9 vol points

**Medium-dated (30 ≤ T < 90 days)**:
- RMSE: 0.31 vol points
- Hit Rate: 89%
- Max Error: 1.2 vol points

**Long-dated (T ≥ 90 days)**:
- RMSE: 0.35 vol points
- Hit Rate: 85%
- Max Error: 1.5 vol points

**Percentile-Based Thresholds**: Compare current performance to historical distribution.

**Methodology**:
1. Calculate fit metrics for past 90 days
2. Compute percentiles (50th, 90th, 95th, 99th)
3. Compare current metrics to percentiles
4. Alert if current performance is in top 5% worst

**Illustrative example (numbers made up)**: RMSE percentile analysis:

**90-Day RMSE Distribution**:
- 50th percentile: 0.32 vol points
- 90th percentile: 0.45 vol points
- 95th percentile: 0.52 vol points
- 99th percentile: 0.68 vol points

**Current RMSE**: 0.58 vol points
**Percentile**: 97th (top 3% worst)
**Alert**: RMSE in top 3% worst performance

**Trend Analysis**: Detect if fit quality is improving or degrading over time.

**Trend Detection Methods**:
- **Linear Regression**: Fit trend line to fit metrics
- **Moving Average**: Compare short-term vs long-term average
- **Change Point Detection**: Identify when trend changes

**Illustrative example (numbers made up)**: RMSE trend analysis:

**30-Day RMSE Trend**:
- Week 1: 0.32 vol points
- Week 2: 0.29 vol points
- Week 3: 0.31 vol points
- Week 4: 0.35 vol points

**Trend**: Slight degradation (0.32 → 0.35)
**Slope**: +0.01 vol points per week
**Alert**: If trend continues, will hit threshold in 2 weeks

**Fit Quality Dashboard**: Real-time monitoring interface.

**Dashboard Components**:
- **Overall Metrics**: Current RMSE, MAE, hit rate
- **Historical Chart**: 90-day trend of fit metrics
- **Moneyness Heatmap**: RMSE by strike and maturity
- **Alert Panel**: Current alerts and their severity
- **Comparison**: Current vs historical performance

**Illustrative example (numbers made up)**: SPX Heston fit quality dashboard:

**Current Status**: 
- Overall RMSE: 0.35 vol points (97th percentile)
- ATM RMSE: 0.22 vol points (good)
- OTM RMSE: 0.38 vol points (acceptable)
- Wing RMSE: 0.65 vol points (acceptable)

**Alerts**:
- Overall RMSE in top 3% worst (High)
- Wing RMSE trending up (Medium)

**Action Required**: Investigate recent market data quality

**Common Pitfalls**:
- **Single Metric**: Only looking at overall RMSE
- **No Context**: Not considering market conditions
- **Static Thresholds**: Not adjusting for market volatility
- **No Trending**: Missing gradual degradation

**Production Notes**: Fit quality monitoring should be automated and integrated with the calibration process. Manual monitoring is error-prone and doesn't scale.

**Cross-Refs**: See Ch 22 for volatility surface construction, Ch 23 for calibration quality metrics.

---

### 27.3.3: Residual Pattern Analysis

**The Problem**: Your Heston model has good overall fit quality, but are there systematic patterns in the errors? Maybe it consistently underprices OTM puts or overprices short-dated options. You need to analyze residual patterns to identify systematic biases and improve the model.

**The Intuition**: Residual pattern analysis is like analyzing the errors in a weather forecast. You don't just look at whether it's accurate on average—you check if it consistently overestimates temperature in the morning or underestimates rain in the afternoon. Similarly, you don't just look at overall model accuracy—you check if there are systematic patterns in the pricing errors.

The key insight is that **random errors are acceptable, but systematic biases are not**. Systematic biases indicate model limitations that need to be addressed.

**The Framework**: Residual pattern analysis  examines:

1. **Residual Heatmaps**: Visualize errors by strike and maturity
2. **Systematic Bias Detection**: Identify consistent over/under-pricing
3. **Clustering Analysis**: Check if errors are random or systematic
4. **Time Series Analysis**: Look for trending patterns in residuals

**Residual Heatmaps**: Visualize pricing errors across strike and maturity dimensions.

**Heatmap Construction**:
1. Calculate residuals: Model Price - Market Price
2. Group by strike (moneyness) and maturity buckets
3. Calculate average residual for each bucket
4. Create color-coded heatmap

**Illustrative example (numbers made up)**: SPX Heston residual heatmap:

**Heatmap Interpretation**:
- **Red**: Model overprices (positive residual)
- **Blue**: Model underprices (negative residual)
- **White**: Model accurate (zero residual)

**Patterns Observed**:
- **Short-dated OTM puts**: Consistently red (overpriced)
- **Long-dated ATM**: Consistently white (accurate)
- **Wing calls**: Consistently blue (underpriced)

**Systematic Bias Detection**: Identify consistent over/under-pricing patterns.

**Bias Detection Methods**:
- **T-test**: Test if average residual is significantly different from zero
- **Sign Test**: Count positive vs negative residuals
- **Mann-Whitney**: Non-parametric test for bias

**Illustrative example (numbers made up)**: Systematic bias in SPX Heston model:

**OTM Puts (K/S < 0.90)**:
- Average residual: +0.15 vol points
- T-test p-value: 0.001 (highly significant)
- Conclusion: Model consistently overprices OTM puts

**Wing Calls (K/S > 1.20)**:
- Average residual: -0.08 vol points
- T-test p-value: 0.02 (significant)
- Conclusion: Model consistently underprices wing calls

**Clustering Analysis**: Check if errors are random or systematic.

**Clustering Methods**:
- **Spatial Clustering**: Are nearby strikes/maturities similar?
- **Temporal Clustering**: Are errors correlated over time?
- **Volatility Clustering**: Are errors higher in high-vol periods?

**Illustrative example (numbers made up)**: Residual clustering analysis:

**Spatial Clustering**:
- Nearby strikes: High correlation (0.7)
- Nearby maturities: Moderate correlation (0.4)
- Conclusion: Errors cluster spatially (systematic bias)

**Temporal Clustering**:
- Day-to-day correlation: 0.3
- Week-to-week correlation: 0.1
- Conclusion: Some temporal clustering (model slow to adapt)

**Time Series Analysis**: Look for trending patterns in residuals.

**Trend Detection**:
- **Linear Trend**: Is bias increasing/decreasing over time?
- **Regime Changes**: Does bias change with market conditions?
- **Seasonality**: Are there recurring patterns?

**Illustrative example (numbers made up)**: Residual time series analysis:

**OTM Put Bias Trend**:
- Period 1: +0.10 vol points
- Period 2: +0.12 vol points
- Period 3: +0.18 vol points
- Period 4: +0.15 vol points

**Trend**: Slight increase in OTM put overpricing
**Regime change**: bias increased during a stress window
**Conclusion**: Model struggles with high-volatility periods

**Pattern Interpretation**: What do the patterns mean?

**Common Patterns and Interpretations**:

1. **Smile Bias**: Model too flat, doesn't capture smile
   - **Pattern**: ATM accurate, wings wrong
   - **Fix**: Adjust volatility smile parameters

2. **Term Structure Bias**: Model wrong on maturity dimension
   - **Pattern**: Short-dated wrong, long-dated right
   - **Fix**: Adjust mean reversion parameters

3. **Regime Bias**: Model doesn't adapt to market changes
   - **Pattern**: Errors increase during stress
   - **Fix**: Implement regime-dependent parameters

4. **Liquidity Bias**: Model wrong on illiquid strikes
   - **Pattern**: Liquid strikes accurate, illiquid wrong
   - **Fix**: Adjust for liquidity effects

**Illustrative example (numbers made up)**: Pattern interpretation for SPX Heston:

**Observed Pattern**: OTM puts consistently overpriced
**Interpretation**: Model doesn't capture put skew properly
**Root Cause**: Heston correlation too negative, or vol-of-vol too low
**Fix**: Adjust correlation parameter or add jump component

**Action Plans**: What to do when patterns are identified.

**Pattern Response Framework**:
1. **Document Pattern**: Record the systematic bias
2. **Investigate Root Cause**: Why is this happening?
3. **Assess Impact**: How much does it cost?
4. **Develop Fix**: What can we do about it?
5. **Implement Solution**: Make the necessary changes
6. **Monitor Results**: Track if fix works

**Illustrative example (numbers made up)**: OTM put overpricing response:

**Documentation**: OTM puts overpriced by 0.15 vol points on average
**Root Cause**: Heston correlation parameter too negative
**Impact**: \$50K daily overpricing on OTM put positions
**Fix**: Adjust correlation bounds in calibration
**Implementation**: Update calibration constraints
**Monitoring**: Track OTM put residuals after fix

**Common Pitfalls**:
- **Over-interpretation**: Reading too much into random patterns
- **Under-interpretation**: Missing obvious systematic biases
- **No Action**: Identifying patterns but not fixing them
- **Wrong Fix**: Addressing symptoms instead of root causes

**Production Notes**: Residual pattern analysis should be ongoing. Market conditions change, and new patterns can emerge.

**Cross-Refs**: See Ch 22 for volatility surface patterns, Ch 24 for time series analysis.

---

### 27.3.4: Performance Degradation Detection

**The Problem**: Your Heston model has been working well for months, but how do you know if it's starting to degrade? What if the model is slowly becoming less accurate over time? You need to detect performance degradation before it becomes a problem.

**The Intuition**: Performance degradation detection is like monitoring the health of a machine. You don't wait for it to break down—you monitor vibration, temperature, and efficiency to catch problems early. Similarly, you don't wait for a model to produce terrible prices—you monitor accuracy, stability, and consistency to catch degradation early.

The key insight is that **model performance degrades gradually**. Small changes accumulate over time, so you need to detect trends before they become critical.

**The Framework**: Performance degradation detection  includes:

1. **Rolling Window Analysis**: Compare recent performance to historical
2. **Train-Test Gap Monitoring**: Track in-sample vs out-of-sample performance
3. **Drift Detection**: Use statistical tests to detect distribution changes
4. **Regime-Dependent Performance**: Check if model fails in certain conditions

**Rolling Window Analysis**: Compare recent performance to historical baseline.

**Methodology**:
1. Calculate performance metrics over rolling windows
2. Compare recent window to historical distribution
3. Flag if recent performance is significantly worse
4. Use statistical tests to determine significance

**Illustrative example (numbers made up)**: SPX Heston rolling window analysis:

**Window Size**: 30 days
**Metric**: RMSE
**Historical Baseline**: 0.32 ± 0.05 vol points (90 days)
**Recent Performance**:
- Days 1-30: 0.28 vol points ✓
- Days 31-60: 0.35 vol points (warning)
- Days 61-90: 0.42 vol points (alert)

**Analysis**: Performance degrading over time
**Action**: Investigate recent market changes

**Train-Test Gap Monitoring**: Track the difference between in-sample and out-of-sample performance.

**Methodology**:
1. Split data into training and testing sets
2. Calculate performance on both sets
3. Monitor the gap between training and testing
4. Alert if gap becomes too large

**Illustrative example (numbers made up)**: Heston train-test gap monitoring:

**Training period**: 2-year window (in-sample)
**Testing period**: 1-year window (out-of-sample)
**Training RMSE**: 0.28 vol points
**Testing RMSE**: 0.38 vol points
**Gap**: 0.10 vol points (36% degradation)

**Threshold**: policy-defined acceptable degradation (example: 20%)
**Status**: Gap exceeds threshold (alert)

**Drift Detection**: Use statistical tests to detect distribution changes.

**Key Drift Tests**:
- **PSI (Population Stability Index)**: Compare input/output distributions
- **KL Divergence**: Measure difference between distributions
- **Kolmogorov-Smirnov**: Test if distributions are the same
- **Chi-Square**: Test for distribution changes

**Formulas**
- PSI (bucketed distributions over K bins with expected proportions $e_k$ and observed proportions $o_k$, both summing to 1):
  $\mathrm{PSI} = \sum_{k=1}^{K} (o_k - e_k) \ln(o_k / e_k)$.
  Typical: K=10 equal-frequency bins; handle empty bins with a small $\epsilon$ floor.
- Symmetric KL (Jeffreys divergence): for densities $p, q$,
  $D_{KL}(p \Vert q) = \int p(x) \ln\frac{p(x)}{q(x)} dx$, and the symmetric form is $D^{sym} = D_{KL}(p \Vert q) + D_{KL}(q \Vert p)$.
  Jensen–Shannon divergence is a related, bounded alternative: $JS(p,q) = \tfrac{1}{2}[D_{KL}(p\Vert m) + D_{KL}(q\Vert m)]$ with $m = \tfrac{1}{2}(p+q)$.
  In production, estimate with histograms or KDE; alert on sustained spikes vs baseline.

**PSI Interpretation** (industry-standard thresholds, e.g., credit-risk practice):
- **PSI < 0.10**: No significant drift
- **0.10 ≤ PSI < 0.25**: Some drift (monitor / investigate)
- **PSI ≥ 0.25**: Significant drift (action required)

**Illustrative example (numbers made up)**: Heston model drift detection:

**PSI Calculation**: 0.25 (significant drift)
**KL Divergence**: 0.15 (moderate drift)
**KS Test**: p-value = 0.001 (significant difference)

**Conclusion**: Model inputs/outputs have changed significantly
**Action**: Investigate what changed and why

**Regime-Dependent Performance**: Check if model performance varies by market conditions.

**Regime Classification**:
- **Low Vol**: VIX < 20
- **Medium Vol**: 20 ≤ VIX < 30
- **High Vol**: VIX ≥ 30

**Illustrative example (numbers made up)**: Heston performance by regime:

**Low Vol (VIX < 20)**:
- RMSE: 0.25 vol points
- Hit Rate: 92%
- Status: Good

**Medium Vol (20 ≤ VIX < 30)**:
- RMSE: 0.35 vol points
- Hit Rate: 87%
- Status: Acceptable

**High Vol (VIX ≥ 30)**:
- RMSE: 0.65 vol points
- Hit Rate: 78%
- Status: Poor

**Analysis**: Model degrades significantly in high-volatility periods

**Performance Degradation Alerts**: Automated alerting system.

**Alert Levels**:
- **Warning**: Performance in top 20% worst
- **High**: Performance in top 10% worst
- **Critical**: Performance in top 5% worst

**Illustrative example (numbers made up)**: Performance degradation alert system:

**Current RMSE**: 0.45 vol points
**Historical 90th percentile**: 0.42 vol points
**Alert Level**: High (performance in top 10% worst)
**Action**: Investigate recent market conditions and model parameters

**Degradation Response Framework**:

1. **Detect**: Automated monitoring identifies degradation
2. **Investigate**: Analyze root cause of degradation
3. **Assess**: Determine if degradation is temporary or permanent
4. **Respond**: Take appropriate action based on assessment
5. **Monitor**: Track if response is effective

**Illustrative example (numbers made up)**: Heston degradation response:

**Detection**: RMSE increased from 0.32 to 0.45 vol points
**Investigation**: Found that correlation parameter hitting bounds
**Assessment**: Permanent degradation due to regime change
**Response**: Switch to regime-dependent parameters
**Monitoring**: Track performance with new parameters

**Common Pitfalls**:
- **False Alarms**: Alerting on temporary market conditions
- **Missed Alerts**: Not detecting gradual degradation
- **No Response**: Identifying problems but not fixing them
- **Over-reaction**: Making changes based on noise

**Production Notes**: Performance degradation detection should be automated and integrated with the monitoring system. Manual detection is error-prone and doesn't scale.

**Cross-Refs**: See Ch 24 for time series analysis, Ch 26 for hedging performance metrics.

---

### 27.3.5: Alerting Framework

**The Problem**: You have all these monitoring systems generating alerts, but how do you ensure the right people get notified at the right time? How do you prevent alert fatigue while ensuring critical issues don't get missed? You need a structured alerting framework.

**The Intuition**: Alerting is like a fire alarm system. You want it to go off when there's a real fire, but not when someone burns toast. You want the right people to respond quickly, but not everyone to panic over minor issues. The key is having the right thresholds, routing, and escalation procedures.

**The Framework**: Alerting framework  includes:

1. **Severity Tiers**: Classify alerts by importance
2. **Response SLAs**: Define response time requirements
3. **Escalation Procedures**: Route alerts to appropriate people
4. **Alert Fatigue Prevention**: Avoid overwhelming users

**Severity Tiers**: Classify alerts by their potential impact.

**Critical (Stop Trading)**:
- Model producing prices >10% off market
- Calibration failing 3+ consecutive times
- Parameter hitting critical bounds
- Response: Immediate (5 minutes)

**High (Escalate to Quant Team)**:
- Fit quality in top 5% worst
- Parameter hitting warning bounds
- Model divergence >\$500K
- Response: 1 hour

**Medium (Investigate within 24h)**:
- Fit quality degrading but acceptable
- Parameter drift detected
- Performance degradation warning
- Response: 24 hours

**Low (Monitor and Fix Next Release)**:
- Minor anomalies with no immediate impact
- Documentation updates needed
- Performance optimization opportunities
- Response: Next sprint

**Illustrative example (numbers made up)**: SPX Heston alert classification:

**Alert**: RMSE increased to 0.65 vol points
**Historical 95th percentile**: 0.52 vol points
**Classification**: High (top 5% worst performance)
**Response Time**: 1 hour
**Assignee**: Quant team

**Response SLAs**: Define how quickly each alert type must be addressed.

**Example SLA framing (template)**:
- **Critical**: immediate (minutes)
- **High**: same day (hours)
- **Medium**: next business day (days)
- **Low**: next sprint / scheduled work

**Escalation Procedures**: Route alerts to the right people at the right time.

**Escalation Chain**:
1. **Level 1**: Model owner (quant developer)
2. **Level 2**: Head of Quant (if no response)
3. **Level 3**: Risk management leadership / model risk (if critical and no response)
4. **Level 4**: Senior committee / executive escalation (if critical and unresolved)

**Illustrative example (numbers made up)**: Heston calibration failure escalation:

**Alert**: Calibration failed 3 consecutive times
**Classification**: Critical
**Level 1**: Notify model owner (immediate)
**Level 2**: If no response, notify Head of Quant
**Level 3**: If still no response, notify risk/model risk leadership

**Alert Fatigue Prevention**: Avoid overwhelming users with too many alerts.

**Prevention Strategies**:
- **Cooldown Periods**: Don't repeat same alert within time window
- **Smart Aggregation**: Group related alerts together
- **Threshold Tuning**: Adjust thresholds to reduce false positives
- **Alert Suppression**: Temporarily disable non-critical alerts

**Illustrative example (numbers made up)**: Alert fatigue prevention:

**Cooldown**: Same parameter alert only once per hour
**Aggregation**: Group all Heston alerts into single notification
**Suppression**: Disable low-priority alerts during market stress
**Tuning**: Adjust RMSE threshold from 0.5 to 0.6 vol points

**Production Notes**: Alerting framework should be tested regularly to ensure it works when needed. False alarms and missed alerts both have serious consequences.

**Cross-Refs**: See Ch 25 for data quality alerts, Ch 26 for hedging alerts.

---

## 27.4: Greeks Validation and Reconciliation

### 27.4.1: Cross-Method Greeks Validation

**The Problem**: Your Heston model produces prices that match the market, but are the Greeks correct? What if the delta calculation has a bug? What if the vega is off by 50%? You need to validate Greeks across multiple computational methods to ensure they're accurate.

**The Intuition**: Greeks validation is like checking if a car's speedometer is accurate. You don't just trust that it says 60 mph—you check it against GPS, radar, and other speedometers. Similarly, you don't just trust that your model's delta is correct—you check it against analytical formulas, finite differences, and Monte Carlo methods.

The key insight is that **price accuracy ≠ Greeks accuracy**. A model can produce correct prices but have wrong Greeks due to implementation bugs.

**The Framework**: Cross-method Greeks validation  compares:

1. **Analytical Greeks**: Closed-form when available
2. **Finite Difference Greeks**: Bump-and-reprice method
3. **Pathwise Greeks**: Monte Carlo simulation
4. **Likelihood Ratio Greeks**: Score method
5. **Adjoint Greeks**: Reverse-mode differentiation

**Mathematical Foundation**: Greeks validation uses convergence testing:

```
Greek Accuracy = |Greek_method1 - Greek_method2| / |Greek_method1|
```

**Tolerance Bands by Greek**:
- **Delta**: ±0.01 (most important, tightest tolerance)
- **Gamma**: ±0.001 (second-order, slightly looser)
- **Vega**: ±1% of option price (volatility sensitivity)
- **Theta**: ±2% of option price (time decay)
- **Rho**: ±5% of option price (least material for equity options)

**Production Validation Framework**:

```
Validation Score = 1 - max_i |Greek_i - Greek_analytical| / |Greek_analytical|
```

Where validation passes if score > 0.95 (95% accuracy threshold).

**Analytical Greeks**: The gold standard when available.

**When Available**:
- **Black-Scholes**: All Greeks have closed-form formulas
- **Heston**: Some Greeks available (delta, vega, theta)
- **Barrier Options**: Limited analytical Greeks
- **American Options**: No analytical Greeks

**Illustrative example (numbers made up)**: Heston analytical delta for European call:

**Formula**: Δ = e^(-qT) × P₁
**Where**: P₁ = ½ + (1/π) ∫₀^∞ Re[e^(-iφln(K)) × f(φ-i)/(iφ)] dφ
**f(φ)**: Heston characteristic function

**Advantages**: Fast, exact, no numerical error
**Disadvantages**: Limited to simple payoffs

**Finite Difference Greeks**: Bump-and-reprice method.

**Methodology** (central differences are typically preferred):
1. Compute base price $V(S)$ and bumped prices $V(S \pm h)$.
2. First-order Greek: $\Delta \approx [V(S+h) - V(S-h)] / (2h)$.
3. Second-order Greek: $\Gamma \approx [V(S+h) - 2 V(S) + V(S-h)] / h^2$.
4. Choose $h$ to balance truncation error ($O(h^2)$ for central) and round-off; common practice is $h = \epsilon \cdot S$ with $\epsilon \in [10^{-3}, 10^{-2}]$ for double precision.

**Illustrative example (numbers made up)**: Black–Scholes ATM call delta sanity check (BS with no dividend):

**Setup**: $S=100$, $K=100$, $T=1$, $r=0.05$, $\sigma=0.20$, $q = 0$.
**Closed-form** (BS): $V \approx 10.451$, $\Delta = N(d_1) \approx 0.6368$ with $d_1 = (r + \sigma^2/2)\sqrt T / \sigma = 0.35$.
**Central-difference bump** with $h = 1$ (1% of spot):
- Compute the BS prices at $S \pm h$: $V(101) \approx 11.097$, $V(99) \approx 9.823$.
- $\Delta_{\text{FD}} \approx (11.097 - 9.823)/(2 \cdot 1) \approx 0.637$.
- The residual against the closed form is small (a couple of units in the fourth decimal): this is the $O(h^2)$ truncation error of the central difference. At ATM the truncation error is especially benign because $\partial^3 V/\partial S^3$ is small there (gamma peaks at ATM, so its slope is near zero). Shrinking $h$ further would continue to reduce the residual until floating-point round-off in $V$ starts to dominate, because the price difference $V(S+h) - V(S-h)$ becomes comparable to the precision of $V$.

**Intuition**: A central difference is essentially a "two-sided tangent" — by averaging the slopes on either side of $S$, you cancel the leading-order asymmetry term, leaving only an $O(h^2)$ error from the option's curvature ($\Gamma$) and higher derivatives. That's why central differences are the default for production Greek calculation: half the bumps a forward difference would do for the same accuracy.

**Advantages**: Works for any payoff, easy to implement.
**Disadvantages**: Truncation error grows with $h$, round-off shrinks accuracy as $h \to 0$ — pick $h$ deliberately and document the choice. For Greeks where $\Gamma$ or higher derivatives are large or where the payoff is non-smooth (digitals, barriers), bump-and-reprice can be unreliable; pathwise or LR methods are preferred there.

**Pathwise Greeks**: Differentiate the payoff inside the expectation.

**Methodology** (when the payoff is a.s. differentiable in the parameter):
1. Write the price as $V(\theta) = e^{-rT}\mathbb{E}[g(S_T(\theta))]$ for parameter $\theta$.
2. Pathwise estimator: $\hat{V}'(\theta) = e^{-rT} \cdot g'(S_T) \cdot \partial S_T / \partial \theta$ on each path.
3. Average across paths.

**Illustrative example (Black–Scholes pathwise vega)**: For $S_T = S_0 \exp((r-\tfrac{1}{2}\sigma^2) T + \sigma \sqrt T  Z)$ with $Z \sim N(0,1)$:
- $\partial S_T / \partial \sigma = S_T \cdot (\sqrt T  Z - \sigma T) = S_T \cdot (W_T - \sigma T)$ where $W_T = \sqrt T  Z$.
- For a call payoff $g(s) = (s-K)^+$, $g'(s) = \mathbf{1}\{s \gt K\}$ where differentiable.
- Pathwise vega: $\partial V / \partial \sigma = e^{-rT} \mathbb{E}\big[\mathbf{1}\{S_T \gt K\} \cdot S_T \cdot (W_T - \sigma T)\big]$.

Note that for non-Lipschitz payoffs (e.g., digital options) the pathwise estimator can be biased and the likelihood-ratio method is preferred. For Heston, the corresponding pathwise sensitivities (to $v_0$, $\kappa$, $\theta$, vol-of-vol $\xi$, $\rho$) are more involved because the variance process $v_t$ enters $S_T$ through a stochastic integral; closed-form path-derivatives require differentiating the variance trajectory in addition to $S_T$.

**Advantages**: Unbiased and often low-variance for Lipschitz payoffs.
**Disadvantages**: Requires differentiability of the payoff and explicit path-derivatives of $S_T$.

**Likelihood Ratio Greeks**: Differentiate the path density rather than the payoff.

**Methodology**:
1. Write $V(\theta) = e^{-rT}\int g(s) p_\theta(s) ds$ where $p_\theta$ is the density of $S_T$ under parameter $\theta$.
2. Differentiate inside the integral: $V'(\theta) = e^{-rT}\mathbb{E}[g(S_T) \cdot \partial_\theta \ln p_\theta(S_T)]$ — the score function $\partial_\theta \ln p_\theta$ replaces the payoff derivative.
3. Plus discount-factor terms if $\theta$ also affects the discount.

**Illustrative example (Black–Scholes likelihood-ratio rho)**: Under BS, $\ln S_T \sim N(\mu, \sigma^2 T)$ with $\mu = \ln S_0 + (r-\tfrac{1}{2}\sigma^2)T$, so $\ln S_T - \mu = \sigma W_T$ where $W_T \sim N(0, T)$.
- Score for $r$: $\partial_r \ln p(S_T) = (\ln S_T - \mu) / (\sigma^2 T) \cdot \partial \mu / \partial r = (\sigma W_T) / (\sigma^2 T) \cdot T = W_T / \sigma$.
- Including the discount factor: $\partial V / \partial r = -T V + e^{-rT}\mathbb{E}[(S_T - K)^+ \cdot W_T / \sigma]$.

**Advantages**: Works for non-smooth payoffs (digitals, barriers as indicators).
**Disadvantages**: Variance can be larger than pathwise for smooth payoffs; requires an explicit score.

**Adjoint Greeks**: Reverse-mode differentiation.

**Methodology**:
1. Forward pass: Calculate price and store intermediate values
2. Backward pass: Calculate derivatives using chain rule
3. Efficient for multiple Greeks

**Illustrative example (numbers made up)**: Heston adjoint Greeks:

**Forward Pass**: Calculate price using FFT
**Backward Pass**: Calculate all Greeks simultaneously
**Efficiency**: O(1) cost per Greek (vs O(n) for finite differences)

**Advantages**: Very efficient for multiple Greeks
**Disadvantages**: Complex implementation, requires automatic differentiation

**Tolerance Bands by Greek**: Define acceptable differences between methods.

**Typical Tolerances**:
- **Delta**: ±0.01 (most important, tightest tolerance)
- **Gamma**: ±0.001 (second-order, slightly looser)
- **Vega**: ±1% of option price (volatility sensitivity)
- **Theta**: ±2% of option price (time decay)
- **Rho**: ±5% of option price (least material for equity options)

**Illustrative example (numbers made up)**: SPX barrier option Greeks validation:

**Option**: Up-and-out call, S=100, K=100, B=110, T=1
**Methods**: Analytical (delta only), Finite Diff, Monte Carlo

**Results**:
- **Delta**: Analytical=0.45, Finite Diff=0.44, MC=0.46
- **Difference**: <0.01 ✓
- **Gamma**: Finite Diff=0.012, MC=0.011
- **Difference**: <0.001 ✓
- **Vega**: Finite Diff=0.85, MC=0.87
- **Difference**: <1% ✓

**Cross-Method Validation Process**: Systematic validation workflow.

**Step 1**: Calculate Greeks using all available methods
**Step 2**: Compare results within tolerance bands
**Step 3**: Flag any differences exceeding tolerance
**Step 4**: Investigate root cause of differences
**Step 5**: Document validation results

**Illustrative example (numbers made up)**: Heston Greeks validation workflow:

**Methods Used**: Analytical, Finite Diff, Monte Carlo
**Tolerance**: Delta ±0.01, Vega ±1%
**Results**: All methods agree within tolerance ✓
**Documentation**: Validation report with all results

**Common Pitfalls**:
- **Wrong Bump Size**: Too small (numerical error) or too large (approximation error)
- **Insufficient Paths**: Monte Carlo not converged
- **Wrong Tolerance**: Too tight (false failures) or too loose (missed bugs)
- **Single Method**: Only using one method for validation

**Production Notes**: Greeks validation should be automated and run daily. Manual validation is error-prone and doesn't scale.

**Cross-Refs**: See Ch 12 for Greeks theory, Ch 17-18 for numerical methods.

---

### 27.4.2: Greeks Consistency Checks

**The Problem**: Your Heston model's Greeks look reasonable individually, but do they make sense together? What if the delta sum doesn't match the position in the underlying? What if gamma is negative for a long option? You need consistency checks to ensure the Greeks are internally consistent.

**The Intuition**: Greeks consistency checks are like checking if a recipe makes sense. You don't just check if each ingredient is good—you check if the proportions are right, if the cooking time makes sense, and if the final dish will taste good. Similarly, you don't just check individual Greeks—you check if they're consistent with each other and with the position.

The key insight is that **individual accuracy ≠ overall consistency**. Greeks can be individually correct but collectively inconsistent.

**The Framework**: Greeks consistency checks  verify:

1. **Delta Sum-to-Underlying**: Portfolio delta should match underlying position
2. **Positive Constraints**: Gamma and vega should be positive for long options
3. **Put-Call Parity Relationships**: Delta relationships between puts and calls
4. **Symmetry Checks**: Put and call deltas should be symmetric around ATM
5. **Greeks Identity**: Black-Scholes PDE relationship should hold

**Delta Sum-to-Underlying**: The most important consistency check.

**Rule**: Σ Δᵢ wᵢ = Position in underlying
**Where**: Δᵢ = delta of option i, wᵢ = quantity of option i

**Illustrative example (numbers made up)**: SPX options portfolio:

**Options**:
- 100 SPX 3000C: Δ = 0.45
- 200 SPX 2900P: Δ = -0.35
- 50 SPX 3100C: Δ = 0.25

**Portfolio Delta**: 100×0.45 + 200×(-0.35) + 50×0.25 = 45 - 70 + 12.5 = -12.5
**Underlying Position**: -12.5 SPX futures
**Check**: Portfolio delta matches underlying position ✓

**Positive Constraints**: Gamma and vega should be positive for long options.

**Rule**: Γ ≥ 0, Vega ≥ 0 for long options
**Rationale**: Long options benefit from volatility and convexity

**Illustrative example (numbers made up)**: SPX call option Greeks:

**Option**: SPX 3000C, S=3000, K=3000, T=30 days
**Greeks**: Δ = 0.50, Γ = 0.012, Vega = 0.85
**Check**: Γ = 0.012 > 0 ✓, Vega = 0.85 > 0 ✓

**Put-Call Parity for Deltas**: A model-free identity that pricing/Greek engines must satisfy at every $(K, T)$.

**Put-Call Parity** (with continuous dividend yield $q$): $C(K,T) - P(K,T) = S e^{-qT} - K e^{-rT}$.

Differentiating in $S$:

$\Delta_C(K,T) - \Delta_P(K,T) = e^{-qT}$.

**Illustrative example (numbers made up)**: SPX same-strike call/put delta check, $T = 0.08$ yr, $q = 0.02$:

- Call $\Delta_C(K) = 0.50$, Put $\Delta_P(K) = -0.498$
- Difference: $0.50 - (-0.498) = 0.998$
- Expected: $e^{-qT} = e^{-0.02 \times 0.08} \approx 0.9984$
- Check: $0.998 \approx 0.9984$ ✓ (within $\sim 10^{-3}$, consistent with rounding)

If the difference deviates materially from $e^{-qT}$, suspect (i) inconsistent dividend or rate inputs across the call and put pricers, (ii) different volatility used for the two legs, or (iii) a sign-handling bug.

**Put-Call Smile Symmetry (smile-shape diagnostic, not a hard constraint)**: Under Black–Scholes with a flat implied-vol surface, a call struck at $K$ and a put struck at $K' = F^2/K$ (where $F = S e^{(r-q)T}$ is the forward) carry the same implied volatility. In real markets the smile is generally **asymmetric** (puts are typically richer than equidistant calls for equity indices), so an exact equality is not expected — but a stable spread between $\sigma_{\text{imp}}(K)$ and $\sigma_{\text{imp}}(F^2/K)$ over time is a useful diagnostic. A sudden break in this spread is a flag for (i) data feed asymmetry or (ii) a calibration that has lost the put skew.

**Greeks Identity**: The Black–Scholes PDE must hold for self-consistent Greeks.

**Intuition**: The BS PDE is the no-arbitrage hedging condition restated as a relationship between time-decay, drift, and curvature. Concretely: a delta-hedged option position has no exposure to spot at first order (delta is hedged out), but it is still exposed to time (theta) and to spot-curvature (gamma). For there to be no arbitrage, the daily theta cost must exactly equal what the gamma earns from the realized variance of $S$, plus the carry from holding the cash-financed hedge. That accounting identity is the BS PDE. So if the engine reports a $V$, $\Delta$, $\Gamma$, $\Theta$ that do not satisfy the identity, some of those numbers were computed inconsistently — the residual is a cheap, model-free unit test.

**Black–Scholes PDE** for any derivative $V$ under BS assumptions (continuous dividend yield $q$):

$$\frac{\partial V}{\partial t} + (r-q) S \frac{\partial V}{\partial S} + \tfrac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} - rV = 0.$$

Defining $\Theta = \partial V/\partial t$, $\Delta = \partial V/\partial S$, $\Gamma = \partial^2 V/\partial S^2$ (annualized units, calendar time; for typical long ATM calls $\Theta \lt 0$, though $\Theta$ can be positive for deep-ITM calls under significant dividends or for some configurations of long puts):

$$\Theta + (r-q) S \Delta + \tfrac{1}{2}\sigma^2 S^2 \Gamma = r V.$$

A material residual signals one of:
- Greeks computed with different inputs than $V$ (different $\sigma$, $r$, $q$, $S$, or vol-surface snapshot).
- Unit mismatch (e.g., $\Theta$ reported per-day vs per-year; $\sigma$ reported in percent vs decimal).
- Implementation bug (sign error, wrong dividend treatment, or smile/term-structure adjustments folded into $V$ but not $\Theta$).
- Assumption breakdown (discrete dividends, early exercise, exotic features).

**Illustrative example**: ATM 3-month call, $S=K=100$, $T=0.25$, $r=0.04$, $q=0.02$, $\sigma=0.20$.

Closed-form BS values (per share):
- $d_1 = [\ln(S/K) + (r-q+\tfrac{1}{2}\sigma^2)T]/(\sigma\sqrt T) = (0+0.04 \cdot 0.25)/0.10 = 0.10$, $d_2 = 0.00$.
- $N(d_1) \approx 0.5398$, $N(d_2) = 0.5000$, $\varphi(d_1) \approx 0.3970$.
- $V = S e^{-qT} N(d_1) - K e^{-rT} N(d_2) \approx 100 \cdot 0.99501 \cdot 0.5398 - 100 \cdot 0.99005 \cdot 0.5 \approx 4.213$.
- $\Delta = e^{-qT} N(d_1) \approx 0.5371$.
- $\Gamma = e^{-qT} \varphi(d_1) / (S \sigma \sqrt T) \approx 0.99501 \cdot 0.3970 / (100 \cdot 0.10) \approx 0.03950$.
- $\Theta = -e^{-qT} S \varphi(d_1) \sigma /(2\sqrt T) - r K e^{-rT} N(d_2) + q S e^{-qT} N(d_1) \approx -7.901 - 1.980 + 1.074 \approx -8.807$ per year.

**Identity check** (all per-year, per share):
- LHS: $\Theta + (r-q) S \Delta + \tfrac{1}{2}\sigma^2 S^2 \Gamma$
  $\approx -8.807 + 0.02 \cdot 100 \cdot 0.5371 + 0.5 \cdot 0.04 \cdot 10000 \cdot 0.03950$
  $\approx -8.807 + 1.074 + 7.901 \approx 0.168$.
- RHS: $r V \approx 0.04 \cdot 4.213 \approx 0.1685$.
- Residual: $\sim 10^{-3}$, consistent with rounding the input Greeks to four decimals. ✓

**Production use**: Compute $|\text{LHS} - \text{RHS}|$ and report it both in absolute units and as a fraction of $|rV|$. A residual that exceeds $\sim 10^{-2} |rV|$ for vanilla European options under BS (or for an FFT/PDE solver of any model in the no-stress regime) almost always indicates a Greeks/inputs mismatch and must be triaged before Greeks are used for hedging or P&L attribution. For models richer than BS (Heston, local vol, jumps), the corresponding model PDE replaces BS — but the same residual diagnostic applies under that model's PDE.

**Consistency Check Framework**: Systematic validation process.

**Step 1**: Calculate all Greeks for portfolio
**Step 2**: Apply consistency rules
**Step 3**: Flag any violations
**Step 4**: Investigate root cause
**Step 5**: Document results

**Illustrative example (numbers made up)**: SPX portfolio consistency check:

**Portfolio**: 10 options across different strikes/maturities
**Checks Applied**: Delta sum, positive constraints, put-call parity, symmetry, Greeks identity
**Results**: 9/10 checks passed, 1 symmetry violation
**Investigation**: Found asymmetric volatility smile
**Action**: Adjust smile parameters

**Common Pitfalls**:
- **Missing Positions**: Not including all positions in delta sum
- **Wrong Signs**: Confusing long/short positions
- **Stale Data**: Using outdated Greeks for consistency checks
- **No Investigation**: Flagging violations but not investigating

**Production Notes**: Consistency checks should be automated and run daily. Manual checks are error-prone and don't scale.

**Cross-Refs**: See Ch 12 for Greeks theory, Ch 26 for hedging P&L attribution.

---

### 27.4.3: Greeks P&L Attribution and Reconciliation

**The Problem**: Your Heston model's Greeks look consistent, but do they actually explain the P&L? What if the theoretical P&L from Greeks doesn't match the actual P&L from positions? You need to reconcile theoretical and actual P&L to ensure the Greeks are working correctly.

**The Intuition**: Greeks P&L reconciliation is like checking if a weather forecast actually predicted the weather. You don't just check if the forecast was internally consistent—you check if it was right about what actually happened. Similarly, you don't just check if Greeks are consistent—you check if they actually explain the P&L.

The key insight is that **Greeks consistency ≠ P&L accuracy**. Greeks can be consistent but still not explain the P&L correctly.

**The Framework**: Greeks P&L reconciliation  includes:

1. **Theoretical P&L Calculation**: Calculate P&L from Greeks
2. **Actual P&L Calculation**: Calculate P&L from positions
3. **Reconciliation**: Compare theoretical vs actual
4. **Break Analysis**: Investigate unexplained P&L
5. **Root Cause Analysis**: Find why Greeks don't explain P&L

**Theoretical P&L Calculation**: Calculate P&L from Greeks using a Taylor expansion of the option value around current state.

**Formula** (per unit position):

$$\Delta\text{PnL} \approx \Delta \cdot \Delta S + \tfrac{1}{2} \Gamma \cdot (\Delta S)^2 + \mathrm{Vega} \cdot \Delta \sigma + \Theta \cdot \Delta t + \rho \cdot \Delta r + \dots$$

where $\Delta S$ is the spot change, $\Delta\sigma$ the (absolute) implied-vol change, $\Delta t$ the time elapsed (in years), $\Delta r$ the rate change. Greeks are quoted in their natural units; the multiplier (e.g., 100 for an equity option contract) is applied separately by position size.

**Intuition**: The Greeks are partial derivatives of $V(S, \sigma, t, r, \dots)$ at today's state. Multiplying each Greek by its corresponding state change is a local linearization — how much would $V$ move if we held the model fixed and just nudged the inputs one at a time? Adding the $\tfrac{1}{2}\Gamma (\Delta S)^2$ term captures the leading non-linear effect in $S$ (curvature), which matters for hedging on large daily moves. The unexplained residual after Taylor expansion is what we ultimately attribute to "everything else": cross-gammas, second-order vol effects, model misspecification, and noise.

**Illustrative example (numbers made up)**: Single SPX option contract (1 contract = 100 share-equivalents) with self-consistent units (Greeks per share, per absolute σ; multiplier 100 baked into the position).

**Option**: SPX 3000C, position size = 1 contract (100 share-equivalents)
**Greeks (per share)**: $\Delta = 0.50$, $\Gamma = 0.0012$, $\mathrm{Vega} = 8.50$ (per unit of $\sigma$), $\Theta = -8.50$ per year (per share)
**Market changes**: $\Delta S = +10$ pts, $\Delta \sigma = +0.01$ (one vol point), $\Delta t = 1/365$ year, $\Delta r = 0$.

Applying the Taylor expansion and multiplying by the 100 share-equivalents:
- Delta P&L: $100 \cdot 0.50 \cdot 10 = +500$ (i.e. \$500)
- Gamma P&L: $100 \cdot \tfrac{1}{2} \cdot 0.0012 \cdot 10^2 = +6$ (i.e. \$6)
- Vega P&L: $100 \cdot 8.50 \cdot 0.01 = +8.50$ (i.e. \$8.50)
- Theta P&L: $100 \cdot (-8.50) \cdot (1/365) \approx -2.33$ (i.e. −\$2.33)
- **Total theoretical P&L**: $\approx +512.17$ (i.e. ≈ +\$512)

(The illustrative numbers throughout this section are approximate; the residual against the actual daily mark-to-market change is what drives the reconciliation analysis below.)

**Actual P&L Calculation**: Calculate P&L from actual position changes.

**Methodology**:
1. Record position at start of period
2. Record position at end of period
3. Calculate P&L from position changes
4. Include transaction costs and fees

**Illustrative example (numbers made up)**: SPX option actual P&L:

**Start Position**: 100 SPX 3000C @ \$45.20
**End Position**: 100 SPX 3000C @ \$50.15
**Position P&L**: 100 × (50.15 - 45.20) = +\$495
**Transaction Costs**: -\$5
**Actual P&L**: +\$490

**Reconciliation**: Compare theoretical vs actual P&L.

**Break**: Actual P&L - Theoretical P&L
**Break %**: Break / |Actual P&L| × 100%

**Illustrative example (numbers made up)**: SPX option portfolio P&L reconciliation (single trading day):

**Portfolio**: 50 SPX call contracts (ATM, 30-day maturity), average notional \$2M
**Theoretical P&L** (from Greeks): +\$512.17 per contract × 50 = +\$25,608
**Actual P&L** (from positions): +\$490.00 per contract × 50 = +\$24,500
**Break**: \$24,500 − \$25,608 = −\$1,108 (theoretical overpredicted)
**Break %**: −\$1,108 / \$24,500 × 100% ≈ −4.5% (within "investigate" threshold of 1–5%)

**Break Attribution** (total must sum to break):
- Transaction costs (not in theoretical): −\$250 (22.6% of break)
- Market impact (large orders): −\$170 (15.3% of break)
- Stale volatility surface: −\$430 (38.8% of break) ❌ **Primary driver**
- Higher-order effects (cross-gamma, vol-of-vol): −\$258 (23.3% of break)
**Total Attribution**: −\$250 − \$170 − \$430 − \$258 = −\$1,108 ✓

**Root Cause**: Volatility surface used for Greeks calculation was stale. Implied volatility moved materially intraday, so the Greeks (and theoretical P&L) were computed off outdated inputs.

**Action Taken**:
1. Improve surface freshness (feed + rebuild cadence) and align “as-of” timestamps across systems
2. Alert on stale inputs beyond policy and annotate attribution with data-age metadata
3. Define when a reserve/overlay is appropriate for recurring data-quality breaks (policy-dependent)

**Acceptable Breaks**: Define thresholds for acceptable breaks.

**Typical Thresholds**:
- **<1% of P&L**: Acceptable (noise)
- **1-5% of P&L**: Investigate within 24h
- **>5% of P&L**: Escalate immediately (likely systematic issue)

**Illustrative example (numbers made up)**: Break classification:

**Break**: −\$22.16 per contract (≈ −4.5% of actual per-contract P&L)
**Classification**: Investigate within 24h
**Action**: Check for stale Greeks, market impact, or model issues

**Break Analysis**: Investigate unexplained P&L.

**Common Break Sources**:
1. **Stale Greeks**: Greeks not updated for market changes
2. **Market Impact**: Large trades moving prices
3. **Model Limitations**: Greeks don't capture all risks
4. **Transaction Costs**: Not included in theoretical P&L
5. **Timing Issues**: Greeks calculated at different times

**Illustrative example (numbers made up)**: Break analysis for SPX option:

**Break**: −\$22.16 per contract
**Investigation**:
- Stale Greeks: Greeks updated 2 hours ago ✓
- Market Impact: Small trade, minimal impact ✓
- Model Limitations: Heston doesn't capture jumps ❌
- Transaction Costs: Included in actual P&L ✓
- Timing: Greeks calculated at market close ✓

**Root Cause**: Model limitations - Heston doesn't capture jump risk
**Action**: Consider adding jump component to model

**Root Cause Analysis**: Find why Greeks don't explain P&L.

**Analysis Framework**:
1. **Data Quality**: Are inputs correct?
2. **Model Accuracy**: Are Greeks accurate?
3. **Market Conditions**: Are there regime changes?
4. **Implementation**: Are there bugs in code?
5. **Assumptions**: Are model assumptions valid?

**Illustrative example (template)**: Root cause analysis during a volatility spike day

**Portfolio**: exotic options book (material vega + gamma)
**Break**: reconciliation residual grows intraday as stress indicators move

**Analysis**:
- Data quality: inputs aligned, no stale marks
- Model accuracy: Greeks checks pass under normal assumptions
- Market conditions: regime shift (volatility/liquidity changes quickly)
- Implementation: no code defect found
- Assumptions: stationarity/constant-parameter assumptions break under stress

**Root cause (example)**: the model’s constant-parameter assumption underestimates vega/vol-of-vol risk in stress, leading to a large residual in attribution.

**Actions (template)**:
1. Immediate: restrict usage / switch to fallback model; widen monitoring; document the incident
2. Medium-term: add regime-aware calibration + drift monitors; tighten guardrails
3. Long-term: consider richer dynamics (e.g., jumps) and update validation + runbooks accordingly

**P&L Reconciliation Framework**: Systematic reconciliation process.

**Step 1**: Calculate theoretical P&L from Greeks
**Step 2**: Calculate actual P&L from positions
**Step 3**: Compare and calculate break
**Step 4**: Classify break severity
**Step 5**: Investigate if break exceeds threshold
**Step 6**: Document findings and actions

**Illustrative example (numbers made up)**: Daily P&L reconciliation process:

**Time**: 4:30 PM ET (after market close)
**Portfolio**: 50 SPX options, \$2M notional
**Theoretical P&L**: +\$125K
**Actual P&L**: +\$118K
**Break**: -\$7K (5.9% of actual P&L)
**Classification**: Investigate within 24h
**Action**: Check for stale volatility surface

**Common Pitfalls**:
- **Missing Costs**: Not including transaction costs in actual P&L
- **Stale Data**: Using outdated Greeks for theoretical P&L
- **Wrong Attribution**: Not attributing P&L to correct Greeks
- **No Investigation**: Flagging breaks but not investigating

**Production Notes**: P&L reconciliation should be automated and run daily. Manual reconciliation is error-prone and doesn't scale.

**Cross-Refs**: See Ch 26 for hedging P&L attribution, Ch 28 for portfolio risk attribution.

---

## 27.5: Governance, Documentation & Audit

### 27.5.1: Model Inventory Management

**The Problem**: Your bank has 50+ models in production across different business lines. How do you keep track of them all? Which models are critical? Which ones need re-validation? Who owns what? You need a centralized model inventory management system.

**The Intuition**: Model inventory management is like keeping track of all the equipment in a factory. You need to know what you have, where it is, who's responsible for it, and when it needs maintenance. Similarly, you need to know what models you have, where they're used, who owns them, and when they need validation.

The key insight is that **you can't manage what you don't know about**. A comprehensive inventory is the foundation of model risk management.

**The Framework**: Model inventory management  includes:

1. **Central Model Repository**: Single source of truth for all models
2. **Model Metadata**: Essential information about each model
3. **Version Control**: Track changes and versions
4. **Dependency Tracking**: What uses what?
5. **Retirement Procedures**: How to sunset old models

**Central Model Repository**: Single database for all model information.

**Key Components**:
- **Model Registry**: Database of all models
- **Metadata Schema**: Standardized information fields
- **Search and Filter**: Find models by criteria
- **Reporting**: Generate inventory reports
- **Integration**: Connect to other systems

**Illustrative example (numbers made up)**: Bank XYZ model repository:

**Total Models**: 47 across 5 business lines
**Tier 1**: 12 models (high risk)
**Tier 2**: 28 models (medium risk)
**Tier 3**: 7 models (low risk)

**Model Metadata**: Essential information about each model.

**Required Fields**:
- **Model ID**: Unique identifier
- **Name**: Human-readable name
- **Version**: Current version number
- **Tier**: Risk classification (1/2/3)
- **Owner**: Quant responsible for model
- **Validator**: Independent validator
- **Approver**: Executive approver
- **Business Use**: What it's used for
- **Materiality**: Financial impact
- **Exposure Limits**: Risk limits
- **Validation Date**: Last validation
- **Next Review**: Next scheduled review
- **Dependencies**: What it depends on

**CCR/XVA Additional Fields (if applicable)**:
- **Netting Set ID(s)**: The netting/CSA scope the model output applies to (one model may service many netting sets).
- **CSA / collateral terms version**: Margining frequency, thresholds/MTAs, collateral currency/accrual, haircuts, rehypothecation/segregation flags, dispute/cure conventions (as modeled).
- **Close-out convention**: Risk-free vs replacement close-out (and any “first-to-default” conventions, if relevant to your definition).
- **Curve set IDs**: Discounting curve, counterparty credit curves, own credit curve (if used), funding curves (and build method/version).
- **Operational assumptions**: Margin period of risk / settlement lags (if modeled), and what happens on missing collateral feeds.

**Illustrative example (numbers made up)**: SPX Heston model metadata:

**Model ID**: 
**Name**: Heston Stochastic Volatility for SPX Options
**Version**: 2.3.1
**Tier**: 1 (High Risk)
**Owner**: Model owner (role/team)
**Validator**: Independent validation (role/team)
**Approver**: Risk leadership / model risk committee
**Business Use**: Pricing exotic SPX options
**Materiality**: Material exposure (fill with your metric)
**Exposure Limits**: Tier-based limits (fill with your risk units)
**Validation Date**: YYYY-MM-DD
**Next Review**: YYYY-MM-DD
**Dependencies**: Market data feed, volatility surface

**Version Control**: Track changes and versions.

**Version Control System**:
- **Git**: Code version control
- **Model Registry**: Model version tracking
- **Change Log**: What changed when
- **Rollback**: Ability to revert changes
- **Branching**: Development vs production

**Illustrative example (numbers made up)**: Heston model version history:

**v2.3.1 (YYYY-MM-DD)**: Production version
- Fixed FFT convergence issue
- Updated parameter bounds
- Validated by MRM

**v2.3.0 (YYYY-MM-DD)**: Development version
- Added regime detection
- Improved calibration speed
- Not yet validated

**v2.2.1 (YYYY-MM-DD)**: Previous production
- Stable version
- Replaced by v2.3.1

**Dependency Tracking**: Map what uses what.

**Dependency Types**:
- **Data Dependencies**: What data does it need?
- **Model Dependencies**: What other models does it use?
- **System Dependencies**: What systems does it run on?
- **User Dependencies**: Who uses it?

**Illustrative example (numbers made up)**: Heston model dependencies:

**Data Dependencies**:
- SPX options market data
- Risk-free rate curve
- Dividend yield curve
- Volatility surface

**Model Dependencies**:
- Black-Scholes (fallback)
- Implied volatility calculator
- Volatility surface interpolator

**System Dependencies**:
- Pricing engine
- Risk system
- Trading system
- Market data feed

**User Dependencies**:
- Equity derivatives traders
- Risk managers
- Middle office
- Client services

**Retirement Procedures**: How to sunset old models.

**Retirement Process**:
1. **Identify**: Flag models for retirement
2. **Assess**: Evaluate impact of retirement
3. **Plan**: Create retirement plan
4. **Execute**: Implement retirement
5. **Document**: Record retirement

**Illustrative example (numbers made up)**: Legacy Black-Scholes model retirement:

**Model**: Black-Scholes for SPX vanilla options
**Reason**: Replaced by Heston model
**Impact**: Low (only used for reference)
**Plan**: 3-month transition period
**Execution**: Gradual migration to Heston
**Documentation**: Retirement report filed

**Common Pitfalls**:
- **Incomplete Inventory**: Missing models or information
- **Stale Data**: Outdated metadata
- **No Dependencies**: Not tracking relationships
- **No Retirement**: Keeping old models forever

**Production Notes**: Model inventory should be maintained continuously, not just during audits. Regular updates are essential for effective management.

**Cross-Refs**: See Ch 25 for data inventory, Ch 28 for risk inventory.

---

### 27.5.2: Approval Workflows

**The Problem**: Your quant team develops a new model, but who approves it? What's the process for getting it into production? How do you handle changes to existing models? You need structured approval workflows to ensure proper governance.

**The Intuition**: Approval workflows are like building permits. You don't just start construction—you get permits, inspections, and approvals from the right authorities. Similarly, you don't just deploy models—you get validation, approval, and sign-off from the right people.

The key insight is that **different models need different levels of approval**. A simple calculator typically doesn’t need senior committee sign-off, while a complex derivatives model often does.

**The Framework**: Approval workflows  include:

1. **New Model Approval**: Process for new models
2. **Change Classification**: Minor vs major changes
3. **Approval Levels**: Who approves what?
4. **Emergency Procedures**: Crisis situations
5. **Timeline Management**: How long does it take?

**New Model Approval**: Process for getting new models approved.

**Example process (template)**:
1. **Development**: Model built by quant team
2. **Validation**: Independent validation by MRM
3. **Review**: Business review and sign-off
4. **Approval**: Executive approval based on tier
5. **Deployment**: Go-live with monitoring

**Illustrative example (template)**: Approval flow for a complex model

- **Development**: weeks–months (quant team; complexity-dependent)
- **Validation**: weeks–months (independent validation; scope-dependent)
- **Review**: business + risk sign-off
- **Approval**: per tier (e.g., model risk committee / risk leadership)
- **Deployment**: staged rollout with monitoring + rollback plan

**Change Classification**: Distinguish between minor and major changes.

**Minor Changes** (no re-validation):
- Code optimization (same algorithm)
- User interface changes
- Documentation updates
- Bug fixes (no algorithm change)
- Performance improvements

**Major Changes** (require re-validation):
- Mathematical formulation changes
- Parameter estimation method changes
- Data source changes
- Business use case changes
- Model tier changes
- For CCR/XVA models: changes to CSA/collateral terms, netting set mappings, close-out conventions, curve construction (discount/credit/funding), wrong-way-risk assumptions, or recursive solver/decomposition choices.

**Illustrative example (numbers made up)**: Heston model change classification:

**Minor Change**: Optimize FFT implementation
- **Impact**: Faster execution, same results
- **Process**: Code review only
- **Timeline**: days–weeks (scope-dependent)

**Major Change**: Add jump component
- **Impact**: New mathematical formulation
- **Process**: Full validation required
- **Timeline**: weeks–months (scope-dependent)

**Approval Levels**: Who approves what based on model tier.

**Approval Hierarchy**:
- **Tier 1**: Senior model risk committee / risk leadership (high risk)
- **Tier 2**: Risk management leadership (medium risk)
- **Tier 3**: Model owner / designated approver (low risk)

**Illustrative example (numbers made up)**: Approval levels by tier:

**Tier 1 (Heston for exotics)**:
- **New Model**: Senior committee approval
- **Major Change**: Risk leadership + validation sign-off
- **Minor Change**: Model owner approval + logged evidence

**Tier 2 (Black-Scholes for vanilla)**:
- **New Model**: Risk leadership approval
- **Major Change**: Validation sign-off
- **Minor Change**: Model owner approval + logged evidence

**Tier 3 (Historical vol calculator)**:
- **New Model**: Model owner approval
- **Major Change**: Model owner approval + peer review
- **Minor Change**: Logged change + basic verification

**Emergency Procedures**: Crisis situations requiring expedited approval.

**Emergency Triggers**:
- Model producing clearly wrong prices
- Regulatory emergency
- Market crisis requiring new models
- Critical system failure

**Emergency Process**:
1. **Immediate**: Stop using problematic model
2. **Assessment**: Evaluate situation quickly
3. **Solution**: Implement temporary fix
4. **Approval**: Expedited approval (timeboxed) with enhanced monitoring + rollback plan
5. **Monitoring**: Enhanced monitoring
6. **Follow-up**: Full validation later

**Illustrative example (template)**: Emergency approval during a volatility spike

**Situation**: Heston model failing during volatility spike
**Immediate**: Switch to Black-Scholes fallback
**Assessment**: Model parameters hitting bounds
**Solution**: Implement regime-dependent parameters
**Approval**: Risk leadership emergency sign-off (hours–days, firm-dependent)
**Monitoring**: Daily parameter checks
**Follow-up**: Full validation after stabilization

**Timeline Management**: How long does approval take?

**Typical timelines (qualitative)**:
- **Tier 1 new model**: weeks–months
- **Tier 2 new model**: weeks–months
- **Tier 3 new model**: days–weeks
- **Major change**: weeks–months
- **Minor change**: days–weeks
- **Emergency**: hours–days (timeboxed, conditional, enhanced monitoring)

**Illustrative example (numbers made up)**: Approval timeline tracking:

**Model**: VIX forecasting model
**Tier**: 2 (medium risk)
**Start Date**: YYYY-MM-DD
**Validation Complete**: YYYY-MM-DD
**Business Review**: YYYY-MM-DD
**Approver Sign-off**: YYYY-MM-DD
**Deployment**: YYYY-MM-DD
**Total Time**: weeks–months (scope-dependent)

**Common Pitfalls**:
- **No Process**: Ad-hoc approvals
- **Wrong Level**: Inappropriate approval level
- **No Timeline**: Unclear expectations
- **No Emergency**: No crisis procedures

**Production Notes**: Approval workflows should be documented and communicated to all stakeholders. Regular review and updates are essential.

**Cross-Refs**: See Ch 23 for model development, Ch 24 for model changes.

---

### 27.5.3: Documentation Standards

**The Problem**: Your model is approved and in production, but where's the documentation? What if the quant who built it leaves? What if regulators ask for the model specification? You need comprehensive documentation standards to ensure models are properly documented.

**The Intuition**: Documentation is like a user manual for a car. You don't just drive it—you need to know how to maintain it, what the warning lights mean, and what to do if something goes wrong. Similarly, you don't just use a model—you need to know how it works, what its limitations are, and what to do if it fails.

The key insight is that **documentation is not optional**. It's essential for model risk management, regulatory compliance, and operational continuity.

**The Framework**: Documentation standards  include:

1. **Model Specification Document**: Mathematical formulation
2. **Validation Report**: Independent assessment
3. **User Guide**: How to use the model
4. **Model Card**: One-page summary
5. **Limitations Document**: What the model can't do
6. **Change Log**: Version history

**Model Specification Document**: The technical foundation.

**Required Contents**:
1. **Executive Summary** (1 page): Purpose, scope, materiality
2. **Mathematical Formulation** (3-5 pages): Equations, assumptions, derivations
3. **Implementation** (2-3 pages): Algorithm, numerical methods, software
4. **Data Requirements** (1-2 pages): Inputs, quality, frequency
5. **Output Interpretation** (1-2 pages): What outputs mean, ranges
6. **Limitations** (1-2 pages): What model cannot do, failure modes
7. **References** (1 page): Literature, benchmarks

**Illustrative example (numbers made up)**: Heston model specification document:

**Executive Summary**:
- **Purpose**: Price exotic SPX options with stochastic volatility
- **Scope**: European options, 1-6 month maturities
- **Materiality**: \$50M daily exposure
- **Tier**: 1 (high risk)

**Mathematical Formulation**:
- **SDE**: dS_t = (r-q)S_t dt + √v_t S_t dW₁_t
- **Volatility**: dv_t = κ(θ-v_t)dt + σ√v_t dW₂_t
- **Correlation**: dW₁_t dW₂_t = ρ dt
- **Feller Condition**: 2κθ ≥ σ²

**Implementation**:
- **Method**: FFT with characteristic function
- **Parameters**: v₀, κ, θ, σ, ρ
- **Calibration**: Least squares optimization
- **Software**: Python with NumPy/SciPy

**Validation Report**: Independent assessment by MRM.

**Required Contents**:
1. **Validation Summary**: Overall assessment
2. **Conceptual Soundness**: Theory appropriateness
3. **Quantitative Validation**: Backtesting results
4. **Implementation Verification**: Code review
5. **Limitations**: Model weaknesses
6. **Recommendations**: Improvement suggestions
7. **Approval**: Validator sign-off

**Illustrative example (numbers made up)**: Heston validation report:

**Validation Summary**: Model is conceptually sound and quantitatively validated
**Conceptual Soundness**: ✓ Appropriate for SPX options
**Quantitative Validation**: ✓ RMSE 0.32 vol points
**Implementation Verification**: ✓ Code reviewed and tested
**Limitations**: Constant parameters, no jumps
**Recommendations**: Consider regime-dependent parameters
**Approval**: Independent validator (YYYY-MM-DD)

**User Guide**: How to use the model in practice.

**Required Contents**:
1. **Overview**: What the model does
2. **Inputs**: Required data and parameters
3. **Outputs**: What you get and how to interpret
4. **Usage**: Step-by-step instructions
5. **Troubleshooting**: Common issues and solutions
6. **Support**: Who to contact for help

**Illustrative example (numbers made up)**: Heston user guide:

**Overview**: Prices European options using Heston stochastic volatility
**Inputs**: Spot price, strike, maturity, risk-free rate, dividend yield, volatility surface
**Outputs**: Option price, delta, gamma, vega, theta, rho
**Usage**: Call heston_price(S, K, T, r, q, vol_surface)
**Troubleshooting**: If calibration fails, check parameter bounds
**Support**: Model owner / support channel (e.g., ticket queue)

**Model Card**: One-page summary for stakeholders.

**Required Contents**:
- **Model Name**: What it's called
- **Purpose**: What it does
- **Inputs**: What it needs
- **Outputs**: What it produces
- **Performance**: How well it works
- **Limitations**: What it can't do
- **Owner**: Who's responsible
- **Last Updated**: When it was last reviewed

**Illustrative example (numbers made up)**: Heston model card:

**Model Name**: Heston Stochastic Volatility for SPX Options
**Purpose**: Price exotic SPX options with volatility smile
**Inputs**: Spot, strike, maturity, rates, volatility surface
**Outputs**: Option price and Greeks
**Performance**: RMSE 0.32 vol points, 89% within bid-ask
**Limitations**: Constant parameters, no jumps
**Owner**: Model owner (role/team)
**Last Updated**: YYYY-MM-DD

**Limitations Document**: What the model cannot do.

**Required Contents**:
1. **Mathematical Limitations**: What the math can't handle
2. **Data Limitations**: What data it needs
3. **Regime Limitations**: When it doesn't work
4. **Implementation Limitations**: What the code can't do
5. **Business Limitations**: What it's not designed for

**Illustrative example (numbers made up)**: Heston limitations document:

**Mathematical Limitations**:
- Constant parameters (no regime changes)
- Single volatility factor (no multi-factor)
- No jumps (continuous paths only)
- European options only (no American)

**Data Limitations**:
- Requires liquid options market
- Needs volatility surface data
- Sensitive to data quality

**Regime Limitations**:
- Fails during extreme volatility
- Parameters hit bounds in crisis
- Calibration fails in stress

**Implementation Limitations**:
- FFT method has numerical errors
- Calibration can fail to converge
- Slow for real-time pricing

**Business Limitations**:
- Not suitable for illiquid markets
- Not designed for credit risk
- Not appropriate for long-dated options

**Change Log**: Complete version history.

**Required Contents**:
- **Version**: Version number
- **Date**: When changed
- **Author**: Who made the change
- **Description**: What changed
- **Impact**: What it affects
- **Approval**: Who approved it

**Illustrative example (numbers made up)**: Heston change log:

**v2.3.1 (YYYY-MM-DD)**:
- **Author**: Developer (role/team)
- **Description**: Fixed FFT convergence issue
- **Impact**: Improved pricing accuracy
- **Approval**: Independent validator / approver

**v2.3.0 (YYYY-MM-DD)**:
- **Author**: Developer (role/team)
- **Description**: Added regime detection
- **Impact**: Better parameter stability
- **Approval**: Risk leadership / model risk committee

**Common Pitfalls**:
- **Incomplete Documentation**: Missing key sections
- **Outdated Information**: Stale documentation
- **Too Technical**: Not accessible to users
- **No Maintenance**: Documentation not updated

**Production Notes**: Documentation should be maintained continuously, not just during validation. Regular updates are essential for effective model management.

**Cross-Refs**: See Ch 11-12 for mathematical foundations, Ch 23 for implementation details.

---

### 27.5.4: Audit Trail Requirements

**The Problem**: Your model is running in production, but can you prove what it did? What if regulators ask for a complete audit trail? What if you need to investigate a model failure? You need comprehensive audit trails to track all model activities.

**The Intuition**: Audit trails are like security cameras in a bank. You don't just trust that everything happened correctly—you record everything so you can review it later. Similarly, you don't just trust that models are working correctly—you log everything so you can audit it later.

The key insight is that **you can't audit what you don't record**. Comprehensive audit trails are essential for regulatory compliance and operational control.

**The Framework**: Audit trail requirements  include:

1. **Immutable Logs**: Cannot be modified or deleted
2. **Complete Coverage**: All model activities
3. **Retention Policies**: How long to keep logs
4. **Queryability**: Ability to search and report
5. **Access Controls**: Who can view what?

**Immutable Logs**: Cannot be modified or deleted.

**Requirements**:
- **Write-Once**: Logs can only be appended
- **Tamper-Proof**: Cannot be modified after creation
- **Integrity**: Cryptographic checksums
- **Backup**: Multiple copies in different locations

**Illustrative example (numbers made up)**: Heston model audit log:

**Log Entry**: YYYY-MM-DD HH:MM:SS.mmm
**Action**: Calibration
**User**: system
**Inputs**: vol_surface_YYYYMMDD.csv
**Outputs**: v₀=0.035, κ=2.1, θ=0.038, σ=0.28, ρ=-0.72
**Status**: Success
**Checksum**: SHA256: a1b2c3d4e5f6...

**Complete Coverage**: All model activities must be logged.

**Activities to Log**:
- **Calibration**: Parameter estimation
- **Pricing**: Option price calculations
- **Greeks**: Risk calculations
- **Overrides**: Manual price adjustments
- **Changes**: Model modifications
- **Failures**: Error conditions
- **Access**: Who accessed what when
- **Policy/config snapshots (CCR/XVA)**: Netting set composition, CSA terms version, curve set IDs, close-out convention, and any recursion/solver diagnostics used to produce the number.

**Illustrative example (numbers made up)**: SPX options pricing audit log:

**Calibration Log**:
- **Timestamp**: YYYY-MM-DD HH:MM:SS
- **User**: system
- **Action**: Heston calibration
- **Inputs**: 150 SPX options
- **Outputs**: 5 parameters
- **Status**: Success

**Pricing Log**:
- **Timestamp**: YYYY-MM-DD HH:MM:SS
- **User**: trader123
- **Action**: Price SPX 3000C
- **Inputs**: S=3000, K=3000, T=30
- **Outputs**: Price=\$45.20
- **Status**: Success

**Override Log**:
- **Timestamp**: YYYY-MM-DD HH:MM:SS
- **User**: trader123
- **Action**: Override price
- **Original**: \$45.20
- **Override**: \$45.50
- **Reason**: Market data stale
- **Approver**: manager456

**Retention Policies**: How long to keep logs.

**Retention guidance (template)**:
- Retention is legal/regulatory/policy dependent; confirm with compliance.
- Keep logs long enough to support audits, incident investigations, and outcome analyses.
- Define retention by log type (calibration, pricing, overrides, changes, access) and apply it consistently.

**Illustrative example (template)**:
- Calibration logs: multi-year retention
- Pricing logs: multi-year retention
- Override logs: multi-year retention (often longer)
- Change logs: multi-year retention
- Access logs: multi-year retention (as required)

**Queryability**: Ability to search and report on logs.

**Query Capabilities**:
- **Time Range**: Filter by date/time
- **User**: Filter by user
- **Action**: Filter by activity type
- **Model**: Filter by model
- **Status**: Filter by success/failure
- **Export**: Download results

**Illustrative example (numbers made up)**: Audit log query:

**Query**: All Heston model activities on YYYY-MM-DD
**Results**: 1,247 log entries
**Breakdown**:
- Calibrations: 1
- Pricings: 1,200
- Overrides: 3
- Changes: 0
- Failures: 43

**Access Controls**: Who can view what logs.

**Access Levels**:
- **Model Owner**: Can view all logs for their models
- **Validator**: Can view logs for models under validation
- **Risk Manager**: Can view all model logs  
- **Auditor**: Can view all logs (read-only)
- **Regulator**: Can request specific logs with approval

**Production Notes**: Audit trails should be stored in immutable, append-only databases with cryptographic integrity checks. Regular audits of audit logs themselves ensure the system is working correctly.

**Cross-Refs**: See Ch 25 for data audit trails, Ch 26 for hedging execution logs.

---

### 27.5.5: Access & Environment Controls

**The Problem**: Your model is validated and documented, but who can use it? Who can make changes? How do you ensure the production environment is reproducible? You need access controls and environment management to maintain operational security and reproducibility.

**The Intuition**: Access and environment controls are like keys and blueprints for a building. You don't give everyone a master key, and you need blueprints to rebuild if something breaks. Similarly, you don't give everyone admin access to models, and you need documented environments to reproduce results.

The key insight is that **unauthorized access and non-reproducible environments are major sources of operational risk**.

**The Framework**: Access & environment controls  include:

**1. Role-Based Access Control (RBAC)**:

**Access Roles and Permissions**:
- **Model Developer** (Read/Write):
  - Can modify model code in development environment
  - Can run tests and backtests
  - Cannot deploy to production
  - Cannot override production prices
- **Model Owner** (Read/Write/Deploy):
  - All developer permissions
  - Can deploy models to production (with approval)
  - Can view production logs
  - Can request parameter overrides (requires approval)
- **Model Validator** (Read/Validate):
  - Read-only access to model code
  - Can run validation tests
  - Can approve/reject models for production
  - Cannot modify code
- **Risk Manager** (Read/Monitor):
  - Read-only access to all models
  - Can view real-time monitoring dashboards
  - Can halt model usage (emergency kill-switch)
  - Cannot modify code or parameters
- **Trader** (Execute Only):
  - Can request prices from production models
  - Cannot view code or parameters
  - Can flag suspicious prices
  - Cannot override without approval
- **Auditor** (Read Only):
  - Full read access to code, logs, documentation
  - Cannot modify anything
  - Can generate audit reports
- **Administrator** (Full Access):
  - Can manage user permissions
  - Can deploy models (with change management)
  - Emergency access for critical issues
  - All actions logged and reviewable

**Illustrative example (numbers made up)**: Bank XYZ RBAC matrix:

| Role | Code Read | Code Write | Deploy | Override | Kill-Switch |
|------|-----------|------------|--------|----------|-------------|
| Developer | ✓ | ✓ (dev only) | ✗ | ✗ | ✗ |
| Owner | ✓ | ✓ | ✓ (with approval) | ✓ (with approval) | ✗ |
| Validator | ✓ | ✗ | ✗ | ✗ | ✗ |
| Risk Mgr | ✓ | ✗ | ✗ | ✗ | ✓ |
| Trader | ✗ | ✗ | ✗ | ✓ (with approval) | ✗ |
| Auditor | ✓ | ✗ | ✗ | ✗ | ✗ |
| Admin | ✓ | ✓ | ✓ | ✓ | ✓ |

**2. Environment Pinning and Reproducibility**:

**Environment Components**:
- **Operating System**: Ubuntu 22.04 LTS (locked version)
- **Python Version**: 3.10.12 (pinned, not "latest")
- **Package Versions**: requirements.txt with exact versions (numpy==1.24.3, not numpy>=1.24)
- **Compiler Flags**: gcc -O2 -march=native (documented)
- **Hardware**: Intel Xeon, 64GB RAM (production spec)

**Reproducibility Requirements**:
- **Deterministic Builds**: Same source code → identical binary
- **Version Locking**: No automatic updates, manual version bumps only
- **Container Images**: Docker containers with frozen dependencies
- **Regression Tests**: Verify identical outputs across environments

**Illustrative example (numbers made up)**: Heston model environment specification:

```yaml
# environment.yml
name: heston_prod_v2.3.1
dependencies:
  - python=3.10.12
  - numpy=1.24.3
  - scipy=1.11.1
  - pandas=2.0.3
  - matplotlib=3.7.2
  - pytest=7.4.0
  - pip:
    - heston-model==2.3.1
    - volatility-surface==1.2.5
```

**Production Validation**: Before deploying environment:
1. Build container from specification
2. Run full test suite (unit, integration, validation)
3. Compare outputs to reference results (bit-for-bit identical)
4. Benchmark performance (ensure no degradation)
5. Security scan (CVE checks, vulnerability assessment)

**3. Segregation of Duties**:

**Separation Principles**:
- **Development ≠ Production**: Developers cannot directly modify production
- **Validation ≠ Development**: Validators independent from developers
- **Approval ≠ Implementation**: Approvers different from implementers
- **Monitoring ≠ Operation**: Monitors independent from operators

**Change Management Workflow**:
1. **Developer** creates model change in dev environment
2. **Validator** independently tests and validates change
3. **Approver** (risk leadership / model risk committee based on tier) approves deployment
4. **Administrator** deploys to production during change window
5. **Monitor** verifies deployment successful

**Illustrative example (template)**: Parameter bounds change (stochastic vol model)

- **Change request**: widen κ upper bound (and document the reason)
- **Developer**: implements change + dev tests
- **Validator**: independent review (timeboxed) + evidence captured
- **Approver**: tier-based sign-off (risk/model risk)
- **Deployer**: scheduled release window
- **Monitor**: automated post-deploy checks + rollback plan

**4. Production Change Windows**:

**Restricted Deployment Times**:
- **Allowed**: low-activity windows (off-hours / weekends / scheduled maintenance)
- **Avoid**: peak trading hours for the venue(s) affected
- **Emergency**: any time, but requires senior approval + enhanced monitoring + rollback readiness

**Change Window Procedures**:
- **Pre-Change**: Deploy to staging, run full validation, create rollback plan
- **Change Window**: Deploy to production, run smoke tests, monitor for 1 hour
- **Post-Change**: Full regression testing, performance monitoring, sign-off

**Illustrative example (numbers made up)**: Weekend change window protocol:

**Saturday, 2:00 AM ET**: Begin deployment
- 2:00-2:15 AM: Deploy new code
- 2:15-2:30 AM: Run automated test suite
- 2:30-3:00 AM: Manual validation checks
- 3:00 AM: Sign-off or rollback decision

**5. Emergency-Only Overrides**:

**Override Policy**: Production price overrides allowed only for:
- Data quality issues (stale/corrupted data)
- Model failure (clearly wrong prices)  
- Regulatory requirement (compliance override)
- Client-specific situations (non-standard terms)

**Override Requirements**:
- **Approval**: Risk manager or above
- **Justification**: Written reason logged
- **Time Limit**: Expires after 24 hours
- **Audit Trail**: Logged in immutable audit trail
- **Review**: All overrides reviewed weekly

**Illustrative example (numbers made up)**: Price override log:

**Date**: YYYY-MM-DD HH:MM:SS
**User**: trader (role)
**Action**: Override SPX 3000C price from \$45.20 to \$45.50  
**Reason**: Market data stale (data feed issue)
**Approver**: Risk manager (role)
**Duration**: Timeboxed override (expires per policy)
**Review**: Approved in weekly review (data feed issue confirmed)

**6. Software Bill of Materials (SBOM) and Supply Chain**:

**SBOM Requirements**:
- Complete list of all software dependencies
- Version numbers and sources
- License information
- Known vulnerabilities (CVE database)
- Update policy and schedule

**Illustrative example (numbers made up)**: Heston model SBOM (excerpt):

| Package | Version | Source | License | CVEs | Status |
|---------|---------|--------|---------|------|--------|
| numpy | 1.24.3 | PyPI | BSD-3 | None | ✓ |
| scipy | 1.11.1 | PyPI | BSD-3 | None | ✓ |
| pandas | 2.0.3 | PyPI | BSD-3 | 1 Low | Monitoring |
| matplotlib | 3.7.2 | PyPI | PSF | None | ✓ |

**Supply Chain Security**:
- **Package Verification**: Cryptographic signatures on all packages
- **Internal Mirror**: Private PyPI mirror (not public internet)
- **Regular Scans**: Weekly vulnerability scans
- **Update Policy**: Security patches within 30 days, feature updates quarterly

**Common Pitfalls**:
- **Shared Passwords**: Multiple users sharing accounts (defeats audit trail)
- **Over-Permissioning**: Giving users more access than needed
- **No Environment Lock**: Using "latest" versions (non-reproducible)
- **No Segregation**: Same person develops and deploys
- **No Change Windows**: Deploying during market hours (high risk)

**Production Notes**: Access controls and environment management are fundamental operational controls. Regular audits ensure these controls are working. Annual access review removes unnecessary permissions.

**Cross-Refs**: See Ch 25 for data access controls, Ch 26 for execution controls.

---

### 27.5.6: Periodic Review & Attestations

**The Problem**: Your models are in production, but are they still working correctly? What if they've degraded over time? What if the business has changed? You need periodic reviews and attestations to ensure models remain valid.

**The Intuition**: Periodic reviews are like annual health checkups. You don't just assume you're healthy—you get regular checkups to catch problems early. Similarly, you don't just assume models are working—you get regular reviews to catch degradation early.

The key insight is that **models degrade over time**. Regular reviews are essential to catch problems before they become critical.

**The Framework**: Periodic review & attestations  include:

1. **Review Cadence**: How often to review?
2. **Performance Attestations**: Are models still working?
3. **Evidence Packs**: Documentation for examiners
4. **Attestation Templates**: Standardized reports

**Review Cadence**: How often to review models.

**Typical Cadence**:
- **Tier 1**: Quarterly monitoring, annual re-approval
- **Tier 2**: Semi-annual monitoring, bi-annual re-approval
- **Tier 3**: Annual review

**Illustrative example (numbers made up)**: Bank XYZ review cadence:

**Heston Model (Tier 1)**:
- **Quarterly**: Parameter stability review
- **Annual**: Full re-validation
- **Ad-hoc**: Performance degradation alerts

**Black-Scholes Model (Tier 2)**:
- **Semi-annual**: Performance review
- **Bi-annual**: Re-validation
- **Ad-hoc**: Significant changes

**Historical Vol Model (Tier 3)**:
- **Annual**: Basic review
- **Ad-hoc**: Major changes

**Performance Attestations**: Are models still working?

**Attestation Areas**:
- **Accuracy**: Are prices still accurate?
- **Stability**: Are parameters stable?
- **Performance**: Is performance acceptable?
- **Limitations**: Are limitations still valid?
- **Business Use**: Is use case still appropriate?

**Illustrative example (numbers made up)**: Heston model quarterly attestation:

**Accuracy**: RMSE 0.32 vol points (within threshold) ✓
**Stability**: Parameters stable, no boundary hits ✓
**Performance**: 89% within bid-ask (above threshold) ✓
**Limitations**: Constant parameters still valid ✓
**Business Use**: Still appropriate for exotic options ✓

**Evidence Packs**: Documentation for examiners.

**Evidence Contents**:
- **Validation Results**: Latest validation report
- **Monitoring KPIs**: Performance metrics
- **Incident Logs**: Model failures and responses
- **Approvals**: All approvals and sign-offs
- **Changes**: All model changes

**Illustrative example (numbers made up)**: Heston model evidence pack:

**Validation Results**: YYYY-MM-DD validation report
**Monitoring KPIs**: 90-day performance dashboard
**Incident Logs**: 2 calibration failures, 1 override
**Approvals**: Approver sign-off YYYY-MM-DD
**Changes**: 3 minor changes, 0 major changes

**Attestation Templates**: Standardized reports.

**Template Contents**:
- **Model Information**: Name, version, tier
- **Review Period**: Dates covered
- **Performance Summary**: Key metrics
- **Issues Identified**: Problems found
- **Actions Taken**: What was done
- **Attestation**: Sign-off by responsible party

**Illustrative example (numbers made up)**: Heston model attestation:

**Model**: Heston Stochastic Volatility for SPX Options
**Version**: 2.3.1
**Tier**: 1
**Review Period**: YYYY-MM-DD to YYYY-MM-DD
**Performance Summary**: All metrics within thresholds
**Issues Identified**: None
**Actions Taken**: None required
**Attestation**: Model owner (YYYY-MM-DD)

**Common Pitfalls**:
- **No Reviews**: Skipping periodic reviews
- **Shallow Reviews**: Not digging deep enough
- **No Documentation**: Not recording findings
- **No Action**: Not addressing issues found

**Production Notes**: Periodic reviews should be scheduled and tracked. Missing reviews should trigger alerts.

**Cross-Refs**: See Ch 23 for model performance, Ch 24 for monitoring metrics.

---

## 27.6: Incident Response & Model Failures

### 27.6.1: Failure Detection Mechanisms

**The Problem**: Your model is running in production, but how do you know if it's failing? What if it starts producing wrong prices? What if calibration fails? You need automated failure detection mechanisms to catch problems before they cause losses.

**The Intuition**: Failure detection is like smoke detectors in a building. You don't wait for the fire to spread—you detect smoke early and sound the alarm. Similarly, you don't wait for models to produce terrible prices—you detect anomalies early and trigger alerts.

**The Framework**: Failure detection mechanisms  include:

1. **Automated Circuit Breakers**: Stop trading when prices are wrong
2. **Manual Escalation Triggers**: Human judgment calls
3. **Post-Trade Surveillance**: Check for unexpected P&L
4. **Cross-Model Divergence**: Flag when models disagree

**Mathematical Foundation**: Failure detection uses statistical thresholds:

```
Alert Trigger = f(Current Value, Historical Distribution, Business Impact)
```

Where:
- **Current Value**: Model output (price, parameter, P&L)
- **Historical Distribution**: 90-day rolling statistics (mean, std, percentiles)
- **Business Impact**: Exposure × Error magnitude

**Production Alerting Framework**:

```
Severity = max(Statistical Severity, Business Impact Severity)
```

- **Statistical Severity**: Z-score > 3 (3σ deviation)
- **Business Impact Severity**: Error × Exposure > threshold
- **Combined**: Alert if either threshold exceeded

**Circuit Breaker Triggers**:
- Model price vs market bid-ask: Outside bid-ask by >10%
- Model calibration failure: 3 consecutive failures
- Parameter boundary hits: Critical parameter at limit
- Greeks constraint violation: Negative gamma, delta out of range
- Performance degradation: RMSE >2x historical average
- CCR/XVA exposure jump: EE/PFE moves beyond policy bands with no portfolio/market explanation
- CCR/XVA config break: missing/changed CSA terms or netting-set mappings; recursive solver non-convergence or forced fallback mode

**Illustrative example (numbers made up)**: SPX Heston circuit breaker during a volatility spike day:
- **Trigger**: Model price \$45 vs market \$52 (15% outside spread)
- **Action**: Stop trading, switch to Black-Scholes fallback
- **Investigation**: Found parameters hitting bounds due to volatility spike
- **Resolution**: Implemented regime-dependent parameters

---

### 27.6.2: Incident Severity Classification

**The Problem**: You have failure detection, but how do you prioritize responses? What if it's just a minor glitch vs a major crisis? You need severity classification to ensure the right response to the right problem.

**The Intuition**: Incident severity is like hospital triage. A heart attack gets immediate attention, a broken arm goes to emergency, a sprained ankle can wait. Similarly, a model producing prices 50% off market needs immediate action, while a minor parameter drift can wait for investigation.

The key insight is that **not all model failures are equal**. Response speed and resource allocation must match the severity.

**The Framework**: Incident severity classification  uses a two-dimensional assessment:

**Mathematical Foundation**: Severity scoring combines statistical deviation and business impact:

```
Severity Score = w₁ × (Statistical Deviation) + w₂ × (Business Impact)
```

Where:
- **Statistical Deviation**: |Model Price - Market Price| / Historical Volatility
- **Business Impact**: |Price Error| × Exposure × Liquidity Factor
- **Weights**: w₁ = 0.4, w₂ = 0.6 (business impact weighted higher)

**Severity Levels and Criteria**:

**Critical (Stop Trading Immediately)**:
- **Criteria**:
  - Model price outside market bid-ask by >10%
  - Calibration failed 3+ consecutive times
  - Mathematical constraint violated (e.g., negative gamma, Feller condition)
  - System error affecting pricing/risk calculations
  - Parameter jump >50% in single day
- **Business Impact**: Potential loss >\$1M or regulatory breach
- **Response Time**: Immediate (within 5 minutes)
- **Action**: Stop trading, activate fallback, emergency call
- **Notification**: Head of Trading, CRO, Risk Committee
- **Example**: Model price deviates materially from market marks on a stressed day → immediate halt and fallback activation

**High (Escalate to Quant Team)**:
- **Criteria**:
  - Fit quality in top 5% worst performance (99th percentile)
  - Parameter approaching boundary (within 10%)
  - Model divergence from benchmark >\$500K per trade
  - Calibration success rate <85% over 5 days
  - Greeks validation failing tolerance bands
- **Business Impact**: Potential loss \$100K–\$1M
- **Response Time**: 1 hour
- **Action**: Elevated monitoring, quant investigation, prepare fallback
- **Notification**: Quant team, risk managers, middle office
- **Example**: Parameter κ approaching upper bound of 4.8 (limit 5.0), fit RMSE jumped to 0.65 vol points (95th percentile = 0.52) → Investigate within 1 hour

**Medium (Investigate within 24h)**:
- **Criteria**:
  - Fit quality degrading but within thresholds (80th-95th percentile)
  - Parameter drift detected (>2σ from mean)
  - Performance degradation warning (not yet critical)
  - Residual patterns showing systematic bias
  - P&L reconciliation break 1-5%
- **Business Impact**: Potential loss \$10K–\$100K
- **Response Time**: 24 hours (next business day)
- **Action**: Schedule investigation, document in ticket system, monitor trend
- **Notification**: Model owner, quant team (via ticket)
- **Example**: RMSE increased from 0.32 to 0.45 vol points over 2 weeks (warning trend but within operating range) → Investigate causes within 24h

**Low (Monitor, Fix Next Release)**:
- **Criteria**:
  - Minor parameter fluctuations within normal range
  - Performance metrics within historical distribution
  - Documentation update needed
  - Code optimization opportunities
  - Non-critical warnings in system logs
- **Business Impact**: Minimal (<\$10K potential)
- **Response Time**: 1 week (next development sprint)
- **Action**: Log for review, add to backlog, no immediate action
- **Notification**: Model owner only (automated log)
- **Example**: Parameter ρ fluctuated from -0.72 to -0.68 (within normal -0.75 to -0.65 range) → Log, monitor, no action needed

**Classification Decision Tree**:
```
1. Check market price deviation:
   - >10% off → CRITICAL
   - 5-10% off → HIGH  
   - <5% off → Continue to step 2

2. Check system failures:
   - 3+ calibration failures → CRITICAL
   - 1-2 calibration failures → HIGH
   - No failures → Continue to step 3

3. Check performance metrics:
   - >99th percentile worst → HIGH
   - 90-99th percentile → MEDIUM
   - <90th percentile → LOW

4. Check business impact:
   - Exposure × Error > \$1M → Upgrade by one level
   - Exposure × Error > \$100K → Keep current level
   - Exposure × Error < \$100K → Downgrade by one level (min LOW)
```

**Illustrative example (numbers made up)**: Severity classification during a stressed day:

**Incident**: Heston calibration returned parameters at boundaries
**Initial Assessment**:
- κ = 4.95 (limit 5.0, within 1%)
- σ = 0.95 (limit 1.0, within 5%)
- Calibration succeeded (no failure)
- Market prices: Model within 3% of market

**Classification Analysis**:
- Market deviation: 3% → Pass Critical check
- System failures: 0 → Pass Critical check  
- Performance: Parameter at boundary → HIGH
- Business impact: material exposure × deviation → HIGH confirmed

**Final Classification**: HIGH severity
**Response**: 1-hour investigation by quant team
**Outcome**: Found a regime shift (volatility/liquidity change), implemented regime-aware bounds and tighter monitoring

**Common Pitfalls**:
- **Over-classifying**: Treating every anomaly as critical (alert fatigue)
- **Under-classifying**: Missing serious issues due to lax thresholds
- **No Context**: Not considering market conditions (wider spreads in volatile markets are normal)
- **Inconsistent Application**: Different standards across business lines
- **Ignoring Trends**: Single data point looks OK, but trend is concerning

**Production Notes**: Severity classification should be automated where possible, with manual override capability for judgment calls. Review and adjust thresholds quarterly based on incident post-mortems.

---

### 27.6.3: Response Playbooks by Failure Mode

**The Problem**: You've detected a failure and classified its severity, but what do you do next? How do you respond to different types of failures? You need structured playbooks for each failure mode.

**The Intuition**: Response playbooks are like emergency procedures on an airplane. Pilots don't improvise during an engine failure—they follow a checklist. Similarly, quants don't improvise during model failures—they follow playbooks. The key is having tested, documented procedures for common failure modes.

**The Framework**: Response playbooks provide step-by-step procedures for common failures:

---

**Playbook 1: Calibration Failure** 

**Trigger**: 3 consecutive calibration failures OR single failure with Critical severity

**Response Steps**:
1. **Immediate Action (0-5 minutes)**:
   - Stop automated calibration
   - Use yesterday's parameters (if <24h old and market conditions stable)
   - Alert model owner and risk manager
   - Log failure details: error message, input data, attempted parameters

2. **Investigation (5-30 minutes)**:
   - **Check Data Quality**: 
     - Verify market data feed operational
     - Check for missing/corrupted option quotes
     - Validate bid-ask spreads reasonable (<5x normal)
     - Confirm surface arbitrage-free (put-call parity, butterflies, calendars)
   - **Check Parameter Bounds**:
     - Are bounds too restrictive for current regime?
     - Did optimizer hit boundaries (boundary-constrained solution)?
     - Review parameter history for sudden jumps
   - **Check Optimizer Convergence**:
     - Did optimizer reach maximum iterations?
     - Is objective function value reasonable?
     - Try different starting points (multi-start optimization)

3. **Fallback Hierarchy** (30-60 minutes):
   - **Level 1**: Use parameters from previous day (if <24h old)
   - **Level 2**: Use 5-day median parameters (more stable)
   - **Level 3**: Switch to Black-Scholes with implied volatility surface
   - **Level 4**: Use backup model (local vol, SABR)
   - **Level 5**: Manual pricing by senior trader with model guidance

4. **Escalation** (if not resolved in 2 hours):
   - Notify Head of Quant
   - Prepare for extended manual pricing
   - Consider switching to simpler model for duration
   - Schedule emergency model review

5. **Documentation**:
   - Log: Failure time, error details, data snapshot
   - Actions: All steps taken, fallback level used
   - Decisions: Why each decision was made, who approved
   - Resolution: How issue was resolved, timeline
   - Prevention: What can prevent recurrence

**Illustrative incident (template)**: Overnight calibration failure

**Trigger**: Daily calibration fails repeatedly (optimizer non-convergence)

**Response (example)**:
- Alert model owner + risk on-call
- Investigate quickly: data feed health, stale inputs, parameter bounds, optimizer settings
- Temporary mitigation: use last validated parameters within the staleness policy (and log the decision)
- Root cause (example): warm-start/initialization bug after a weekend or release
- Fix: implement fallback initialization + rerun calibration + verify downstream prices/Greeks

**Outcome**: Calibration restored, incident logged, follow-up action created (tests + monitoring improvements)

---

**Playbook 2: Data Quality Failure** 

**Trigger**: Market data missing, corrupted, or failing validation checks

**Response Steps**:
1. **Immediate Action** (0-5 minutes):
   - Flag data source as suspect
   - Use last validated data snapshot (prefer 1-hour-old good data over current bad data)
   - Alert data team and model owner
   - Continue pricing with stale-but-valid data

2. **Investigation** (5-30 minutes):
   - **Identify Scope**:
     - Which data fields affected? (bids, asks, volume, implied vol?)
     - How many instruments? (single strike vs entire surface)
     - Duration: Point-in-time issue vs ongoing?
     - For CCR/XVA: are the affected inputs *market quotes* (rates/vols), *credit/funding curves*, *CSA terms*, or *netting-set composition/mapping*?
   - **Check Data Feeds**:
     - Bloomberg/Reuters feed status
     - Exchange connectivity
     - ETL pipeline logs
     - Data validation rule failures
   - **Compare Sources**:
     - Check alternate data vendors
     - Compare to broker quotes
     - Verify with market participants

3. **Fallback Strategy**:
   - **Primary**: Use validated stale data from previous hour/day
   - **Secondary**: Switch to backup data vendor (e.g., Bloomberg → Reuters)
   - **Tertiary**: Interpolate/extrapolate from available good data
   - **Last Resort**: Manual data entry from broker screens (documented and approved)
   - For CCR/XVA: revert to the last known-good **curve snapshot + CSA/config version** and freeze netting-set membership until reconciled.

4. **Escalation** (if multiple sources fail):
   - Notify Head of Data Engineering
   - Prepare for manual data validation
   - Consider halting trading if data unreliable

5. **Documentation**:
   - Data snapshot before/after issue
   - Validation failures: Which rules triggered?
   - Impact assessment: Trades affected, P&L impact
   - Resolution and prevention
   - For CCR/XVA: record curve IDs, CSA/config versions, and netting-set mapping version used during the incident window.

**Illustrative incident (template)**: Market data corruption (impossible values)

**Trigger**: Implied volatility feed contains impossible values (e.g., negatives) for a subset of strikes

**Response (example)**:
- Automated validators reject the bad snapshot and continue using the last known-good snapshot
- Alert data engineering + model owner + risk
- Investigate root cause (vendor/feed/source issue vs internal transform bug)
- Switch to a backup data source if available; cross-check consistency
- Restore the primary feed only after agreement checks pass

**Key point**: Prefer “stale-but-valid” inputs over “fresh-but-wrong” inputs, and log the decision.

---

**Playbook 3: Code Bug Response** 

**Trigger**: Implementation error discovered in model code

**Response Steps**:
1. **Immediate Action**:
   - Assess severity: Does bug affect current prices?
   - If yes: Stop using affected code, switch to fallback/previous version
   - If no: Schedule fix for next release
   - Quarantine buggy code version

2. **Investigation**:
   - Reproduce bug: What inputs trigger it?
   - Scope: Which functions/features affected?
   - Impact: Historical trades mispriced? P&L impact?
   - Root cause: Why wasn't it caught in testing?

3. **Fix and Test**:
   - Develop fix with unit tests
   - Independent code review
   - Test on historical data (backtest)
   - Compare to previous version on same inputs

4. **Rollback if Critical**:
   - Revert to last known good version
   - Re-run affected trades with correct pricing
   - Calculate and book P&L adjustment

5. **Post-Fix Validation**:
   - Run comprehensive test suite
   - Cross-method validation (analytical vs numerical)
   - Shadow mode testing for 1 week
   - Independent validation review

**Illustrative incident (template)**: Bug discovered in Gamma calculation

**Issue**: Gamma incorrectly calculated when spot price exactly equals strike (division by zero edge case)
**Discovery**: Greeks validation flagged Gamma = ∞ for ATM options
**Impact**: Small set of ATM trades affected (hedging likely distorted)
**Response**: Roll back to last known-good version, implement fix with proper limit handling + tests, quantify any P&L adjustment (often immaterial for small scope)

---

**Playbook 4: Regime Break Response** 

**Trigger**: Model performance degrades due to a market regime shift (volatility/liquidity/correlation changes)

**Response Steps**:
1. **Immediate Recognition**:
   - Monitor stress indicators (implied/realized vol, liquidity, correlations) and model KPIs (fit quality, calibration failures, residual patterns).
   - Alert on large moves *relative to baseline* and on sustained degradation.

2. **Regime Classification**:
   - Use your stress buckets (calm / elevated / stress / extreme) defined from your own indicators.
   - Avoid hardcoding a single volatility-index threshold table; bucket definitions and actions must be documented and tested.

3. **Model Adjustments**:
   - **Parameter bounds**: adjust guardrails to accommodate stress *without* allowing nonsensical fits
   - **Calibration cadence**: increase if needed (timeboxed) and ensure the data/compute pipeline can support it
   - **Recalibration window**: consider shorter windows in fast regimes (document the trade-off)
   - **Fallback policy**: tighten criteria for fallback activation when uncertainty rises

4. **Enhanced Monitoring**:
   - Real-time parameter tracking
   - Continuous fit quality checks
   - Hourly P&L reconciliation
   - Daily validation reports to senior management

5. **Communication**:
   - Alert traders: Model operating in crisis mode
   - Notify risk: Wider spreads expected, higher uncertainty
   - Update management: Daily performance reports

**Illustrative crisis episode (template)**: Volatility regime shift

**Timeline (example)**:
- **Day 1**: Stress indicators breach your “crisis” bucket (volatility up, liquidity down)
  - Action: switch to crisis parameters (wider bounds, stricter data QC, tighter monitoring)
- **Day 2**: Stress intensifies (worse fills, more calibration failures)
  - Action: reduce discretionary model usage, require manual oversight for large trades (tier-dependent), activate fallbacks
- **Day 3**: Peak stress (models operate at limits)
  - Action: senior risk oversight, strict trade restrictions, maximum monitoring, explicit de-risk plan
- **Recovery**: indicators normalize
  - Action: gradual return to normal protocols with post-incident validation review

**Key lesson**: Regime-dependent protocols reduce the chance that a model silently fails when the environment changes.

---

**Common Pitfalls Across All Playbooks**:
- **No Testing**: Playbooks not tested until real crisis (too late)
- **No Authority**: Unclear who can make critical decisions
- **No Fallback**: Primary model fails, no backup ready
- **No Documentation**: Actions taken but not recorded
- **No Follow-up**: Issue resolved but no post-mortem to prevent recurrence

**Production Notes**: Test playbooks quarterly through drills. Review and update after every incident. Ensure 24/7 on-call coverage with playbook access.

---

### 27.6.4: Post-Mortem Framework

**The Problem**: You've resolved the incident, but how do you prevent it from happening again? What went wrong and why? You need a structured post-mortem framework to learn from failures.

**The Framework**: Post-mortem framework  includes:

**5 Whys Root Cause Analysis**:
**Illustrative example (template)**: 5 Whys analysis for an overnight calibration failure:

**Incident**: Automated daily calibration failed repeatedly (optimizer non-convergence)
**Impact**: Model unavailable; desk used a fallback model and escalated the incident

**5 Whys Analysis**:
1. **Why did calibration fail?** Optimizer didn’t converge (no solution found within limits)
2. **Why didn’t the optimizer converge?** Initialization was far from a feasible region
3. **Why was initialization wrong?** Warm start used stale/incorrect prior parameters
4. **Why did warm start use stale parameters?** Weekend/holiday boundary logic was wrong (previous-business-day handling)
5. **Why wasn’t this caught?** Calendar edge cases weren’t covered by unit/integration tests

**Root Cause**: Insufficient unit test coverage for edge cases (weekend/holiday boundary conditions)
**P&L/ops impact**: Backup model used; operational disruption and client/user confusion risk

**Preventive Actions**:
1. Add unit tests for all calendar edge cases (weekends, holidays, month boundaries)
2. Implement fallback parameter initialization (if warm start fails, use historical median)
3. Enhanced logging: Log starting parameters and convergence diagnostics
4. Alert: If warm start fails, alert quant team immediately (not just log error)

**Post-Mortem Template**:
- Timeline reconstruction (what happened when?)
- Root cause analysis (why did it happen?)
- P&L impact quantification (how much did it cost?)
- Stakeholder communication (who needs to know?)
- Preventive actions (how do we prevent recurrence?)

---

## 27.7: Model Risk Limits & Controls

### 27.7.1: Model Risk Limit Framework

**The Problem**: How much model risk is acceptable? You need clear limits and controls to manage model risk systematically.

**The Framework**: Model risk limit framework  includes:

**Typical Limits**:
- Heston max vega: \$10M per underlying, \$50M aggregate
- Model divergence: Heston vs local vol <\$500K per trade
- Staleness: Heston daily recalibration, allow 1-day stale max
- Backup model: Always maintain Black-Scholes as fallback
- CCR/XVA exposure limits: PFE/MPFE by counterparty and netting set must stay within credit limits (units and confidence level defined by policy).
- CCR/XVA valuation limits: CVA (and any firm-defined XVA) limits by desk/counterparty; define escalation when breached.
- CCR/XVA input staleness: hard limits for credit/funding curves and CSA/config versions (beyond this, restrict usage or switch to fallback).
- CCR/XVA solver health: non-convergence or forced fallback mode beyond a threshold triggers escalation and potential kill-switch.

---

### 27.7.2: Model Uncertainty Quantification

**The Problem**: How uncertain are your model prices? You need to quantify model uncertainty to set appropriate reserves and limits.

**The Framework**: Model uncertainty quantification

**Intuition**: A single model price is a point estimate. The actual fair value, even ignoring market frictions, is uncertain because (a) the model parameters were estimated from finite, noisy data; (b) the model itself is a simplification of reality; and (c) the numerical method used to evaluate the model has its own truncation and round-off error. A model that prints "\$1.235M" without a width estimate is implicitly claiming all three uncertainties are zero — they aren't. Quantifying them lets you (i) set conservative reserves, (ii) compare apples-to-apples to the bid-ask spread, and (iii) decide whether to trade at all.

**Mathematical Foundation**: Model uncertainty has three components:

$$\sigma_{\text{model}} = \sqrt{\sigma^2_{\text{param}} + \sigma^2_{\text{spec}} + \sigma^2_{\text{impl}}}$$

(under independence — see combination policy below).

Where:
- **$\sigma_{\text{param}}$**: Parameter uncertainty — how much the price changes if you re-estimate parameters from a slightly different snapshot of market data (estimated by bootstrap or by the Hessian of the calibration objective at the optimum).
- **$\sigma_{\text{spec}}$**: Specification uncertainty — how much the price changes if you switch to a competing but plausible model (Heston ↔ local vol ↔ SABR). This is non-stochastic in any single model and only shows up in cross-model comparison.
- **$\sigma_{\text{impl}}$**: Implementation uncertainty — how much the price changes between different numerical methods (FFT vs. PDE vs. Monte Carlo) of the same model. Captures discretization, integration, and truncation error.

**Combination Policy**
- Conservative: $\max(\sigma_{\text{param}}, \sigma_{\text{spec}}, \sigma_{\text{impl}})$ when components are poorly estimated or strongly dependent.
- Standard: Root-sum-square (above) when components are reasonably independent.
- Reserve setting: Use half-width of a 95% CI from parameter bootstrap as a baseline; add specification/implementation add-ons if multi-model disagreement is material or cross-method differences persist.

**Parameter Uncertainty via Bootstrap**:

**Illustrative example (numbers made up)**: Quantifying parameter uncertainty for SPX exotic barrier option:

**Option**: Up-and-out call, S=3000, K=3000, B=3100, T=90 days, notional \$5M
**Method**: Bootstrap with 1000 replications

**Steps**:
1. **Resample market data**: Bootstrap resample 100 liquid SPX options (with replacement) 1000 times
2. **Recalibrate Heston**: Run calibration on each bootstrap sample, obtain 1000 parameter sets
3. **Parameter distributions**:
   - v₀: Mean=0.038, Std=0.006, Range=[0.024, 0.052]
   - κ: Mean=2.1, Std=0.28, Range=[1.4, 3.2]
   - θ: Mean=0.040, Std=0.003, Range=[0.033, 0.047]
   - σ: Mean=0.31, Std=0.04, Range=[0.22, 0.42]
   - ρ: Mean=-0.71, Std=0.05, Range=[-0.82, -0.58]
4. **Reprice option**: Calculate option price for each parameter set using FFT method
5. **Price distribution**: 
   - Mean price: \$1,235,000
   - Std: \$185,000
   - 95% CI: [\$895K, \$1,575K]
   - 99% CI: [\$825K, \$1,645K]

**Model Uncertainty**: ±\$340K (half-width of 95% CI) = 27.5% of mean price
**Decision**: This is high uncertainty (typical target <15%). Model reserve required.

**Comparison to Market**: Market quote: \$1.20M–\$1.28M (bid-ask spread = \$80K)
- Model mean (\$1.235M) within market spread ✓
- Model uncertainty (\$340K) much larger than bid-ask (\$80K) ❌
- **Conclusion**: Parameter uncertainty dominates bid-ask spread. Use conservative pricing (mean − 1 std ≈ \$1.05M) or increase model reserve.

---

### 27.7.3: Compensating Controls

**The Problem**: What do you do when model uncertainty is high? You need compensating controls to manage model risk.

**The Framework**: Compensating controls  include:

**Model Reserve Calculation**:

**Illustrative example (numbers made up)**: Setting model reserve for SPX barrier option (from bootstrap example above):

**Option**: Up-and-out call, model price \$1.235M, parameter uncertainty ±\$340K (95% CI)
**Policy**: Reserve = 95% CI half-width (conservative approach)

**Reserve Calculation**:
- Model uncertainty: ±\$340K (95% CI half-width)
- Reserve amount: \$340K (27.5% of model price)
- Booking price: \$1.235M (model mean)
- Reserve: \$340K held in separate account, not available for bonus/distribution

**Accounting Impact**:
- **Day 1**: Book trade at \$1.235M, reserve \$340K
  - Trading P&L: \$0 (reserve offsets unrealized gain/loss)
  - Model reserve: −\$340K (liability account)
- **Day 30**: Option price moves to \$1.15M (market quote)
  - Mark-to-market: \$1.235M → \$1.15M = −\$85K loss
  - Reserve: Still \$340K (not adjusted unless validation improves)
  - Net P&L: −\$85K (actual loss)
- **Day 90**: Option expires worthless (barrier hit)
  - Close position: \$1.235M → \$0 = −\$1.235M loss
  - Release reserve: +\$340K (reserve returned)
  - Net P&L: −\$895K (actual loss, reserve absorbed \$340K)

**Reserve Release Criteria**:
1. **Position closed**: Reserve released immediately
2. **Model validated**: If validation reduces uncertainty to <15%, reduce reserve proportionally
3. **Time-based**: Reserve reduced 10% per quarter if no model issues (max 2.5 years)

---

### 27.7.4: Multi-Model Frameworks

**The Problem**: When should you use multiple models? How do you combine them?

**The Framework**: Multi-model frameworks  include:

**Model Averaging Example**:
- Heston price: \$1.25M (weight 40%)
- Local vol price: \$1.18M (weight 40%)
- SABR price: \$1.22M (weight 20%)
- Average: 0.4×1.25 + 0.4×1.18 + 0.2×1.22 = \$1.216M
- Disagreement: Max-min = \$70K (5.8% of average)
- If disagreement >10%, escalate for investigation

---

## 27.8: Deployment Safety & Rollout

### 27.8.1: Pre-Production Validation

**The Problem**: How do you safely deploy a new model? You need pre-production validation to catch problems before they affect live trading.

**The Framework**: Pre-production validation  includes:

**Mathematical Foundation**: Shadow mode testing uses statistical comparison:

```
Model Performance = f(RMSE, Max Error, Stability, Success Rate)
```

**Success criteria (define before testing)**:
- Compare **RMSE**, **tail errors** (max / high percentile), **parameter stability**, and **calibration success rate** vs the incumbent model.
- Use thresholds that are appropriate for the use-case and include a “no critical failures” clause.

**Shadow Mode Testing**:
- Duration: timeboxed window that includes calm + stressed conditions (often weeks)
- Metrics: RMSE, max error, parameter stability, calibration success rate
- Comparison: New model vs existing model, side-by-side daily
- Success criteria: pre-defined relative thresholds + no critical failures
- Decision: If criteria met → proceed to canary; else → iterate in development

**Illustrative example (template)**: Heston shadow mode testing (one-month window):

**Test Setup**:
- **New Model**: Enhanced Heston with regime-dependent parameters
- **Existing Model**: Standard Heston with fixed parameters
- **Test Period**: ~1 month of trading days
- **Market conditions**: calm → elevated bucket(s) captured

**Results (template)**:
- **RMSE**: New [...] vs Existing [...]
- **Tail error**: New [...] vs Existing [...]
- **Parameter stability**: New [...] vs Existing [...]
- **Calibration success**: New [...] vs Existing [...]

**Decision**: If criteria met → proceed to a small canary rollout with strict monitoring + rollback

---

### 27.8.2: Rollback and Kill-Switch Procedures

**The Problem**: What if the new model fails in production? You need rollback and kill-switch procedures to quickly revert to a working state.

**The Framework**: Rollback procedures  include:

**Rollback Triggers**:
- Automated: RMSE increases >20% vs historical, calibration failure rate >10%
- Manual: Trader concern, risk breach, executive override
- Testing: Quarterly rollback drills to ensure procedures work
- Environment: Maintain previous version in parallel for 30 days

---

### 27.8.3: Fallback Strategies

**The Problem**: What do you do when your primary model fails? You need fallback strategies to maintain business continuity.

**The Framework**: Fallback strategies  include:

**Fallback Hierarchy**:
1. **Primary**: Heston with today's calibration
2. **Backup parameters**: Heston with yesterday's parameters (if calibration fails)
3. **Simpler model**: Black-Scholes with implied vol surface (if Heston fails)
4. **Manual pricing**: Trader judgment with model guidance (if all models fail)

---

### 27.8.4: Recalibration Schedules and Automation

**The Problem**: How often should you recalibrate models? You need automated recalibration schedules to keep models current.

**The Framework**: Recalibration schedules  include:

**Typical Schedules**:
- Daily recalibration: Heston, SVI surfaces (high priority)
- Weekly recalibration: Historical volatility, correlation matrices
- Monthly recalibration: Long-term parameters, regime detection
- Auto-disable on repeated failures: 3 consecutive fails → human review required

---

## Key Concepts Registry

**Model validation**:
- SR 11-7 model risk management
- Three lines of defense
- Model tiering (Tier 1/2/3)
- Conceptual soundness review
- Quantitative validation (backtesting, benchmarking)
- Sensitivity and stress testing
- Implementation verification
- Parameter stability monitoring
- Fit quality monitoring
- Residual pattern analysis
- Performance degradation detection
- Greeks cross-method validation
- Greeks consistency checks
- Greeks P&L reconciliation
- VaR traffic light test
- PSI (Population Stability Index)
- Train-test gap monitoring
- Drift detection (KL divergence)
- Boundary condition testing
- Cross-method convergence testing

**Governance and documentation**:
- Model inventory management
- Model approval workflows
- Documentation standards
- Model specification document
- Validation report
- Model card
- User guide
- Limitations document
- Change log
- Audit trail requirements
- Model retirement procedures
- Dependency tracking
- Version control
- Change classification (minor vs major)
- Approval levels by tier
- Access & environment controls (RBAC, pinning, SBOM)
- Periodic review & attestations

**Incident response**:
- Failure detection mechanisms
- Circuit breakers
- Incident severity classification
- Response playbooks
- Calibration failure response
- Data quality failure response
- Code bug response
- Regime break response
- Post-mortem framework
- Root cause analysis (5 Whys)
- P&L impact quantification
- Preventive actions

**Model risk limits and controls**:
- Model risk limit framework
- Exposure limits per model
- Model divergence limits
- Staleness limits
- Parameter uncertainty quantification
- Specification uncertainty
- Implementation uncertainty
- Compensating controls
- Model reserves
- Multi-model frameworks

**Deployment and rollout**:
- Shadow mode testing
- Canary deployment
- A/B testing
- Rollback procedures
- Kill-switch mechanisms
- Fallback strategies
- Recalibration schedules
- Auto-disable on failures

---

## Financial Examples (Production-Focused)

1. **Heston Model Validation**: Complete validation of Heston for SPX options (conceptual + quantitative + implementation)
2. **VaR Backtesting**: 250-day traffic light test with breach analysis
3. **Parameter Stability Dashboard**: Heston 90-day parameter tracking with alerts
4. **Greeks Cross-Validation**: Delta validation across 5 methods for barrier option
5. **P&L Reconciliation**: Daily Greeks P&L reconciliation with break investigation
6. **Model Governance Playbook**: Documentation checklist and approval workflow
7. **Calibration Failure Response**: Heston calibration failure playbook with fallback
8. **Crisis Post-Mortem**: Volatility model failure case study (template)
9. **Model Uncertainty Quantification**: Bootstrap confidence intervals for exotic option
10. **Shadow Mode Testing**: Timeboxed shadow mode before production

---

## Deliverables

1. **Model Validation Checklist**: Comprehensive checklist for validating pricing/risk models
2. **Parameter Monitoring Dashboard Specs**: Technical specifications for real-time monitoring
3. **Greeks Validation Framework**: Cross-method validation with tolerance bands
4. **Model Governance Playbook**: Documentation templates and approval workflows
5. **Incident Response Runbooks**: Playbooks for each failure mode (calibration, data, code, regime)
6. **Model Risk Limit Framework**: Limit structure template (fill with your calibrated values)
7. **Deployment Safety Checklist**: Pre-production validation and rollout procedures
8. **Post-Mortem Template**: Structured template for incident analysis
9. **SR 11-7 Evidence Pack**: Validation results, monitoring KPIs, incident logs, approvals
10. **Scope Boundary Map**: What lives in Ch 25/26/28 vs Ch 27 (for contributors)

---

## 📋 Quick Reference Card — Chapter 27: Model Validation, Monitoring & Governance {#quick-ref-27}

### 🎯 Five Must-Knows

1. **Model risk is a process, not a PDF**: independent validation + documented approvals + ongoing monitoring + outcomes analysis. In US banking supervision, SR 11-7 is a common reference point → See [§27.1.1](#section-27-1-1-sr-11-7-and-regulatory-context)

2. **Tier your models**: classify by materiality, complexity, and validation difficulty. Tiers drive validation depth, monitoring cadence, and approval authority → See [§27.1.2](#section-27-1-2-model-tiering-and-classification)

3. **Conceptual Soundness Review**: Validate: (a) theory is appropriate, (b) assumptions documented, (c) limitations known, (d) mathematical derivation correct  
   Independent validator (not model developer) challenges design choices → See [§27.2.1](#section-27-2-1-conceptual-soundness-review)

4. **Outcomes analysis**: test model predictions vs outcomes (backtests, benchmark comparisons, residual diagnostics). For VaR, use traffic-light zones + coverage/clustering tests to interpret breaches → See [§27.2.2](#section-27-2-2-quantitative-validation---backtesting)

5. **Production monitoring + alerting**: track parameter drift, fit quality, residual patterns, and downstream P&L reconciliation. Tie alerts to clear runbooks and escalation paths → See [§27.3.1](#section-27-3-1-parameter-stability-monitoring)

---

### ⚠️ Three Common Pitfalls

1. **Weak conceptual soundness defense**: "We use Heston because everyone does"  
   → **Fix**: Document why Heston is appropriate for your use case; compare to alternatives (local vol, SABR); quantify trade-offs

2. **Insufficient backtesting period**: Testing only 1 year (doesn't capture regime changes)  
   → **Fix**: Use a multi-year window that includes stress periods; test multiple regimes (calm/elevated/stress) and report uncertainty.

3. **Ignoring validation findings**: Validator flags parameter instability, but no action taken  
   → **Fix**: Governance requires formal remediation plan with timeline; escalate to Model Risk Committee if unresolved

---

### 💡 Three Interview Questions

1. **What are the three pillars of SR 11-7 model risk management?**  
   **Answer**: (1) **Effective model development and implementation** (conceptual soundness, documentation, testing), (2) **Independent model validation** (effective challenge, quantitative tests, outcomes analysis), (3) **Governance and controls** (inventory, approvals, limits, ongoing monitoring). Higher-risk models generally require deeper validation and tighter monitoring cadences.

2. **How would you design a backtesting framework for a Heston stochastic volatility model?**  
   **Answer**: Test multiple dimensions: (a) **Prices** vs market marks (RMSE/MAE + tail errors), (b) **Greeks** via cross-method checks and hedging attribution, (c) **Residual diagnostics** (patterns by strike/maturity), (d) **Parameter stability** (drift + boundary hits), (e) **Regime buckets** (calm/elevated/stress). Use walk-forward splits and pre-defined acceptance criteria; treat “pass/fail” as policy-driven, not a single magic threshold.

3. **When would you trigger a model revalidation outside the annual cycle?**  
   **Answer**: Trigger revalidation on: (a) **Material change** (code/assumptions/parameterization/data), (b) **Performance degradation** (monitoring alerts, backtesting failures, unexplained residuals), (c) **Regime shift** (volatility/liquidity/correlation changes), (d) **Audit/supervisory requests**, (e) **New use case** (e.g., pricing → hedging). Document the trigger, timebox the revalidation plan, and restrict usage / increase monitoring until resolved.

---

### ✓ Two Production Checks

1. **Daily Monitoring Dashboard**: Track (a) parameter drift %, (b) fit RMSE, (c) residual patterns, (d) calibration convergence  
   Alert on abnormal deviations vs baseline (z-scores/percentiles) and escalate if issues persist per policy/runbook

2. **Periodic Validation Report**: Include (a) backtesting/outcomes analysis, (b) incident log, (c) parameter evolution charts, (d) remediation status  
   Model Risk Committee reviews; Tier 1 models require senior management sign-off

---

### 🔗 Related Chapters

- [Ch 23: Model Calibration](ch23_equity_model_calibration_playbooks.md) — Calibration procedures requiring validation
- [Ch 26: Hedging Backtests](ch26_hedging_backtests_execution.md) — Backtesting framework for validation
- [Ch 28: Portfolio Risk](ch28_portfolio_risk_and_scenario_engine.md) — VaR model validation and backtesting

---

## Exercises (12-14 total)

**Section 27.1-27.2 (Validation)**: 4 exercises
1. Classify models into Tier 1/2/3 based on criteria
2. Conduct conceptual soundness review of local volatility model
3. Perform VaR backtesting with traffic light test (250 days SPX data)
4. Validate Heston pricing across multiple strikes/maturities vs market

**Section 27.3 (Monitoring)**: 3 exercises
5. Build parameter stability monitoring system with alerts
6. Analyze residual heatmaps to identify systematic bias
7. Implement drift detection (PSI) for model outputs

**Section 27.4 (Greeks)**: 2 exercises
8. Cross-validate delta across analytical/finite-diff/pathwise methods
9. Greeks P&L reconciliation with break analysis

**Section 27.5-27.6 (Governance & Incidents)**: 2 exercises
10. Create model documentation package (spec + validation + card)
11. Write incident response playbook for calibration failure

**Section 27.7-27.8 (Risk & Deployment)**: 3 exercises
12. Quantify model uncertainty via bootstrap (parameter uncertainty)
13. Design shadow mode testing plan with success criteria
14. Implement multi-model averaging with divergence alerts

---

## Solutions

- [Chapter 27 Solutions — Part A: Validation Framework & Backtesting](../solutions/ch27_solutions_a.md) (Exercises 1-3)
- [Chapter 27 Solutions — Part B: Heston Validation & Production Monitoring](../solutions/ch27_solutions_b.md) (Exercises 4-7)
- [Chapter 27 Solutions — Part C: Greeks Cross-Validation & P&L Reconciliation](../solutions/ch27_solutions_c.md) (Exercises 8-9)
- [Chapter 27 Solutions — Part D: Governance, Incidents, Uncertainty & Deployment](../solutions/ch27_solutions_d.md) (Exercises 10-14)

---

## References

- Federal Reserve & OCC (2011), *Supervisory Guidance on Model Risk Management (SR 11-7 / OCC 2011-12)* — model risk governance expectations and validation principles.
- Basel Committee on Banking Supervision (2013), *BCBS 239: Principles for effective risk data aggregation and risk reporting* — risk data controls, reporting, and governance.
- Brigo, Morini, Pallavicini, *Counterparty Credit Risk, Collateral and Funding* — CCR/XVA definitions, measure separation (risk vs pricing), and sensitivity to “payoff definition” choices (close-out, collateral, netting, rehypothecation).
- Crépey, Bielecki, *Counterparty Risk and Funding: A Tale of Two Puzzles* — funding-inclusive valuation (recursion/BSDE viewpoint) and DVA/FVA overlap/double-counting pitfalls.
- Kupiec (1995) and Christoffersen (1998) — VaR backtesting: unconditional coverage and independence/clustering tests (traffic-light summaries are derived from these ideas).
- Glasserman, *Monte Carlo Methods in Financial Engineering* — simulation diagnostics, variance reduction, and implementation validation patterns.

---

## Cross-References

**Prerequisites**:
- Ch 22: Volatility surface construction (what to validate)
- Ch 23: Model calibration (parameter stability monitoring)
- Ch 24: Time series/ML (validation of forecasting models)
- Ch 25: Data engineering (data quality vs model quality)
- Ch 26: Hedging backtests (P&L reconciliation)

**Non-Overlap Guidance**:
- Data QA (feeds, arbitrage flags, ETL health) → Ch 25; Ch 27 only uses residuals to assess model drift
- Execution/hedging metrics (IS, TCA, cost modeling) → Ch 26; Ch 27 focuses on model correctness and control
- Portfolio aggregation (VaR/CVaR/stress) → Ch 28; Ch 27 provides validated, monitored model inputs

**Used In**:
- Ch 28: Portfolio risk (uses validated models with known limitations) - See [Chapter 28 outline →](CHAPTER_OUTLINE.md#chapter-28-portfolio-risk-scenario-engine-for-opti)
- Ch 29: Cross-asset survey (governance applies everywhere) - See [Chapter 29 outline →](CHAPTER_OUTLINE.md#chapter-29-condensed-cross-asset-survey)

**Related**:
- Ch 11-12: Black-Scholes and Greeks (validation targets) - See [Part III →](CHAPTER_OUTLINE.md#part-iii-sdes-black-scholes)
- Ch 17-18: Numerical methods (implementation verification) - See [Chapter 17 →](CHAPTER_OUTLINE.md#chapter-17-finite-difference-methods-advanced-mont)
- Ch 20-21: Jump/SV models (validation examples) - See [Part V →](CHAPTER_OUTLINE.md#part-v-jump-processes-volatility-advanced-implemen)

**Navigation**: 
- Return to [Chapter Outline →](CHAPTER_OUTLINE.md) | [Part VIII Overview →](CHAPTER_OUTLINE.md#part-viii-monitoring-risk-foundations)

---

## Writing Guidelines for Content Generation

**Voice & Tone**:
- Warm, conversational, mentoring tone
- Use "we/you", engaging hooks, rhetorical questions
- Motivate with production problems → solutions
- Acknowledge real-world complexity
- Show consequences of poor validation/monitoring

**Production Grounding**:
- Every concept tied to a realistic scenario (SPX options, a crisis regime shift, etc.)
- Dollar impacts when relevant (clearly labeled as illustrative)
- Regulatory context (what examiners look for)
- Common practices (what teams often do in production)

**Structure (Per Subsection)**:
1. **Problem** (1-2¶): Why this matters in production
2. **Intuition** (2-3¶): Plain English explanation
3. **Framework** (2-3¶): Formal approach with CONCEPT_ID
4. **Example** (2-3¶): Step-by-step with illustrative data
5. **Production Notes** (1-2¶): Implementation considerations
6. **Pitfalls** (1¶): Common mistakes and costs
7. **Cross-Refs**: Links to other chapters

**Key Insight Boxes**: 1-2 per section highlighting critical production lessons


