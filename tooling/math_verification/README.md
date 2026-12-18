# Batch mathematical answer verification

The single-pair CLI remains available for quick checks. For a course or question-bank authoring pass, create a local JSON manifest that projects selected, stable question IDs from the discipline-owned source into answer pairs.

## Run

```sh
python -m pip install -r tooling/math_verification/requirements.txt
python tooling/math_verification/validate_manifest.py \
  --manifest ./math-answer-checks.json \
  --output ./math-answer-check-report.json
```

## Manifest contract

```json
{
  "schema_version": 1,
  "cases": [
    {
      "id": "linear-algebra-rank-nullity-example",
      "gold": "4",
      "candidate": "7 - 3",
      "tolerance": 0
    }
  ]
}
```

Each case requires a unique stable `id`, a canonical `gold` expression and a `candidate` expression to compare. `tolerance` is optional and is an **absolute** numeric tolerance; only set it when justified by the problem's units, precision and rounding convention. Do not use a blanket tolerance across a question bank.

The command emits a machine-readable report with a per-ID status and exits non-zero if any answer mismatches or cannot be parsed. Duplicate IDs, unknown fields, malformed manifests and invalid tolerances fail before comparison. The report does not include the answer text.

## Integration boundary

This is an authoring/CI adapter, not a new question schema or content registry. The owning discipline remains the source of truth for question IDs, prompts, answer keys, explanations and units. A discipline adapter may project selected mathematical answer pairs into this manifest; it must not copy or rewrite the canonical course content. Start with explicit, reviewed cases rather than auto-discovering arbitrary strings from source files.

Math-Verify performs expression extraction/equivalence checks and SymPy provides symbolic/numeric comparison. A passing result checks only the supplied answer pair. It does not establish that the question is well-posed, that assumptions and units are correct, that the derivation is valid, or that the canonical answer itself is true. High-risk theorem statements and scientific claims still require appropriate subject review.

The manifest and report are local files. This tool does not read learner submissions, browser storage, Bookkeys files, account data or Supabase.


## Probability source adapter

The active Probability question bank remains untouched. A discipline-owned sidecar at `probability-source/verification/math-answer-expressions.json` records selected answer expressions by lesson ID and the question's existing `source` ID:

```json
{
  "schema_version": 1,
  "cases": [
    {
      "lesson_id": "axioms",
      "source_id": "E12",
      "expression": "1 - 0.3",
      "tolerance": 1e-12
    }
  ]
}
```

The adapter `tooling/math_verification/validate_probability_bank.py` reads the active `probability-source/app/content/probability-final-bank.ts`, resolves each sidecar record to exactly one question, and derives the gold value from that question's current `options[answer]`. The sidecar stores no copied gold answer and is not imported by the learner app. It does not scrape explanations, infer expressions, or rewrite course content.

Run it after installing the existing Math-Verify requirements:

```sh
python tooling/math_verification/validate_probability_bank.py
```

Only explicitly listed records are checked. Absolute tolerance is optional and must be justified per record; the initial decimal cases use a very small tolerance for floating-point representation, while exact integer/fraction cases use exact comparison. The report contains stable IDs and statuses, not answer text. This validates expression-to-key arithmetic only; it does not certify wording, assumptions, units, derivations or academic correctness.


## Adversarial comparison boundary

The regression suite now covers equivalent fractions/symbolic forms/finite sets/percentages, sign errors, near misses outside an explicit absolute tolerance, large-magnitude values (to ensure tolerance is not relative), multiple alternative answers, and multi-equality chains/systems. A test exposed that the combined extraction configuration can extract a matching final scalar from a longer chain and accept that fragment; multi-equality inputs now fail closed for subject review. Unit-bearing answer pairs are rejected for subject review: Math-Verify's default LaTeX normalization removes unit annotations, while this adapter has no dimensional-analysis layer. It must not silently treat values such as 10 cm and 10 m as equivalent. This is intentionally conservative; even identical unit-bearing pairs require review until a dimension-aware comparison contract exists.

These are targeted regression cases, not a statistically representative estimate of false-accept or false-reject rates. A passing regression suite is not a calibrated accuracy guarantee. Domain-specific assumptions, units, rounding and expected answers still require subject review.
