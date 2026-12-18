#!/usr/bin/env python3
"""Project explicit Probability answer expressions into the shared Math-Verify manifest."""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path
from typing import Any

from validate_manifest import validate_manifest

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "probability-source" / "app" / "content" / "probability-final-bank.ts"


def load_final_bank(path: Path = DEFAULT_SOURCE) -> dict[str, Any]:
    try:
        source = path.read_text(encoding="utf-8")
    except (OSError, UnicodeError) as error:
        raise ValueError(f"Cannot read Probability final question bank: {error}") from error

    declaration = source.find("export const finalQuizBank")
    if declaration < 0:
        raise ValueError("Probability finalQuizBank declaration was not found.")
    assignment = source.find("=", declaration)
    end = source.rfind(";")
    if assignment < 0 or end <= assignment:
        raise ValueError("Probability finalQuizBank does not have a valid JSON object assignment.")
    try:
        bank = json.loads(source[assignment + 1:end].strip())
    except json.JSONDecodeError as error:
        raise ValueError(f"Probability finalQuizBank is not JSON-compatible: {error}") from error
    if not isinstance(bank, dict):
        raise ValueError("Probability finalQuizBank must be an object keyed by lesson ID.")
    return bank


def build_manifest(bank: dict[str, Any]) -> dict[str, Any]:
    cases: list[dict[str, Any]] = []
    seen: set[str] = set()

    for lesson_id, questions in bank.items():
        if not isinstance(lesson_id, str) or not lesson_id.strip():
            raise ValueError("Every Probability lesson key must be a non-empty string.")
        if not isinstance(questions, list):
            raise ValueError(f"{lesson_id}: question collection must be an array.")

        for index, question in enumerate(questions):
            if not isinstance(question, dict):
                raise ValueError(f"{lesson_id}[{index}]: question must be an object.")
            if "answerVerification" not in question:
                continue

            verification = question["answerVerification"]
            if not isinstance(verification, dict):
                raise ValueError(f"{lesson_id}[{index}].answerVerification must be an object.")
            unknown = set(verification) - {"expression", "tolerance"}
            if unknown:
                raise ValueError(
                    f"{lesson_id}[{index}].answerVerification has unknown fields: "
                    + ", ".join(sorted(unknown))
                )

            source_id = question.get("source")
            if not isinstance(source_id, str) or not source_id.strip():
                raise ValueError(f"{lesson_id}[{index}]: verified questions require a stable source ID.")
            identifier = f"{lesson_id}:{source_id}"
            if identifier in seen:
                raise ValueError(f"Duplicate Probability verification ID: {identifier}")
            seen.add(identifier)

            options = question.get("options")
            answer = question.get("answer")
            if not isinstance(options, list) or isinstance(answer, bool) or not isinstance(answer, int):
                raise ValueError(f"{identifier}: a valid options array and integer answer index are required.")
            if answer < 0 or answer >= len(options):
                raise ValueError(f"{identifier}: answer index is outside the options array.")
            gold = options[answer]
            if not isinstance(gold, str) or not gold.strip():
                raise ValueError(f"{identifier}: the keyed option must be a non-empty string.")

            expression = verification.get("expression")
            if not isinstance(expression, str) or not expression.strip():
                raise ValueError(f"{identifier}: answerVerification.expression must be non-empty.")
            case: dict[str, Any] = {
                "id": identifier,
                "gold": gold,
                "candidate": expression,
            }
            if "tolerance" in verification:
                tolerance = verification["tolerance"]
                if (
                    isinstance(tolerance, bool)
                    or not isinstance(tolerance, (int, float))
                    or not math.isfinite(tolerance)
                    or tolerance < 0
                ):
                    raise ValueError(f"{identifier}: tolerance must be finite and non-negative.")
                case["tolerance"] = tolerance
            cases.append(case)

    if not cases:
        raise ValueError("No Probability questions declare answerVerification metadata.")
    return {"schema_version": 1, "cases": cases}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--output", type=Path, help="Optional local JSON report path.")
    args = parser.parse_args()

    try:
        manifest = build_manifest(load_final_bank(args.source))
        report = validate_manifest(manifest)
    except ValueError as error:
        print(json.dumps({"passed": False, "error": str(error)}, ensure_ascii=False), file=sys.stderr)
        return 2

    rendered = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
