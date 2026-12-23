#!/usr/bin/env python3
"""Compare mathematical answers using Math-Verify and SymPy.

Only mathematical expressions extracted by Math-Verify are passed to SymPy.
Raw answer text is never passed directly to Python eval or exec.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from typing import Any

import sympy as sp
from math_verify import ExprExtractionConfig, LatexExtractionConfig, parse, verify
from sympy.matrices import MatrixBase


def parse_answer(value: str) -> list[Any]:
    if not value.strip():
        raise ValueError("Answer text must not be empty.")
    result = parse(value, extraction_config=[LatexExtractionConfig(), ExprExtractionConfig()])
    if not result:
        raise ValueError(f"No supported mathematical expression could be extracted: {value!r}")
    return result


def within_absolute_tolerance(gold: list[Any], candidate: list[Any], tolerance: float) -> bool:
    for expected in gold:
        for actual in candidate:
            try:
                difference = sp.simplify(actual - expected)
                if isinstance(difference, MatrixBase):
                    if difference.is_zero_matrix:
                        return True
                    values = [sp.N(value, 40) for value in difference]
                    if all(value.is_real and abs(float(value)) <= tolerance for value in values):
                        return True
                    continue
                if difference.is_zero is True:
                    return True
                numeric = sp.N(difference, 40)
                if numeric.is_real:
                    number = float(numeric)
                    if math.isfinite(number) and abs(number) <= tolerance:
                        return True
            except (TypeError, ValueError, ArithmeticError, NotImplementedError):
                continue
    return False


# Math-Verify's default LaTeX normalization removes units before symbolic
# comparison. This verifier has no dimensional-analysis layer, so accepting
# unit-bearing pairs could equate (for example) 10 cm with 10 m. Fail closed
# and leave those cases to a subject reviewer instead of silently stripping
# the units.
_UNIT_TOKENS = (
    "millimeters?", "millimetres?", "centimeters?", "centimetres?",
    "kilometers?", "kilometres?", "meters?", "metres?",
    "micrometers?", "micrometres?", "nanometers?", "nanometres?",
    "kilograms?", "grams?", "milligrams?", "seconds?", "minutes?",
    "hours?", "liters?", "litres?", "milliliters?", "millilitres?",
    "mm", "cm", "km", "kg", "mg", "mL", "ml", "m", "g", "s",
    "sec", "min", "hr", "h", "Hz", "kHz", "MHz", "N", "kN",
    "Pa", "kPa", "MPa", "J", "kJ", "W", "kW", "L", "mol",
    "V", "A", "K", "Ω", "°C", "°F",
)
_UNIT_PATTERN = "(?:" + "|".join(sorted(_UNIT_TOKENS, key=len, reverse=True)) + ")"
_NUMERIC_UNIT_SUFFIX = re.compile(
    r"(?<![A-Za-z])(?:[-+]?\d+(?:[.,]\d+)?|\})\s*(?:\\[,;!]\s*)?"
    + _UNIT_PATTERN
    + r"(?![A-Za-z])"
)
_NUMERIC_LATEX_UNIT_GROUP = re.compile(
    r"(?<![A-Za-z])(?:[-+]?\d+(?:[.,]\d+)?|\})\s*(?:\\[,;!]\s*)?"
    r"\\(?:mathrm|text|operatorname)\s*\{[^}]*"
    r"(?<![A-Za-z])"
    + _UNIT_PATTERN
    + r"(?![A-Za-z])[^}]*\}"
)



def reject_multi_equality_answers(*answers: str) -> None:
    # The parser can extract a matching final scalar from a longer chain such
    # as a=b=c=101. A cross-product comparison may then accept the fragment
    # instead of validating the complete relation. Multi-equality systems and
    # chains need a domain-aware solver/reviewer, so fail closed.
    for answer in answers:
        equalities = re.findall(r"(?<![<>=!])=(?!=)", answer)
        if len(equalities) > 1:
            raise ValueError(
                "Multi-equality chains or systems are not auto-compared because "
                "answer extraction can accept a matching scalar fragment; send "
                "this pair for subject review."
            )

def reject_unit_bearing_answers(*answers: str) -> None:
    for answer in answers:
        if _NUMERIC_UNIT_SUFFIX.search(answer) or _NUMERIC_LATEX_UNIT_GROUP.search(answer):
            raise ValueError(
                "Unit-bearing answers are not auto-compared because this verifier "
                "does not perform dimensional analysis; send this pair for subject review."
            )

def compare(gold_text: str, candidate_text: str, tolerance: float | None = None) -> dict[str, Any]:
    if tolerance is not None and (not math.isfinite(tolerance) or tolerance < 0):
        raise ValueError("Tolerance must be finite and non-negative.")
    reject_multi_equality_answers(gold_text, candidate_text)
    reject_unit_bearing_answers(gold_text, candidate_text)
    gold = parse_answer(gold_text)
    candidate = parse_answer(candidate_text)
    exact = bool(verify(gold, candidate))
    close = False if exact or tolerance is None else within_absolute_tolerance(gold, candidate, tolerance)
    return {
        "match": exact or close,
        "method": "math-verify" if exact else ("sympy-absolute-tolerance" if close else "no-match"),
        "tolerance": tolerance,
        "gold": gold_text,
        "candidate": candidate_text,
    }



def compare(gold_text: str, candidate_text: str, tolerance: float | None = None) -> dict[str, Any]:
    if tolerance is not None and (not math.isfinite(tolerance) or tolerance < 0):
        raise ValueError("Tolerance must be finite and non-negative.")
    reject_multi_equality_answers(gold_text, candidate_text)
    reject_unit_bearing_answers(gold_text, candidate_text)
    gold = parse_answer(gold_text)
    candidate = parse_answer(candidate_text)
    exact = bool(verify(gold, candidate))
    close = False if exact or tolerance is None else within_absolute_tolerance(gold, candidate, tolerance)
    return {
        "match": exact or close,
        "method": "math-verify" if exact else ("sympy-absolute-tolerance" if close else "no-match"),
        "tolerance": tolerance,
        "gold": gold_text,
        "candidate": candidate_text,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--gold", required=True)
    parser.add_argument("--candidate", required=True)
    parser.add_argument("--tolerance", type=float, default=None, help="Optional absolute tolerance for numeric results.")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    try:
        result = compare(args.gold, args.candidate, args.tolerance)
    except Exception as error:
        result = {"match": False, "method": "parse-or-compare-error", "error": str(error)}
        print(json.dumps(result) if args.json else f"Unable to verify: {error}", file=sys.stderr)
        return 2
    print(json.dumps(result, ensure_ascii=False) if args.json else
          ("MATCH" if result["match"] else "NO MATCH") + f" ({result['method']})")
    return 0 if result["match"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
