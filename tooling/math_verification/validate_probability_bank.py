#!/usr/bin/env python3
"""Project Probability's explicit answer-expression sidecar into the shared Math-Verify manifest."""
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
DEFAULT_EXPRESSIONS = ROOT / "probability-source" / "verification" / "math-answer-expressions.json"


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


def load_expression_sidecar(path: Path = DEFAULT_EXPRESSIONS) -> dict[str, Any]:
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read Probability answer-expression sidecar: {error}") from error
    if not isinstance(payload, dict):
        raise ValueError("Probability answer-expression sidecar must be an object.")
    return payload


def build_manifest(bank: dict[str, Any], sidecar: dict[str, Any]) -> dict[str, Any]:
    unknown_root = set(sidecar) - {"schema_version", "cases"}
    if unknown_root:
        raise ValueError("Unknown sidecar fields: " + ", ".join(sorted(unknown_root)))
    if sidecar.get("schema_version") != 1:
        raise ValueError("Probability answer-expression sidecar schema_version must be 1.")
    entries = sidecar.get("cases")
    if not isinstance(entries, list) or not entries:
        raise ValueError("Probability answer-expression sidecar cases must be a non-empty array.")

    cases: list[dict[str, Any]] = []
    seen: set[str] = set()
    for index, entry in enumerate(entries):
        prefix = f"cases[{index}]"
        if not isinstance(entry, dict):
            raise ValueError(f"{prefix} must be an object.")
        unknown = set(entry) - {"lesson_id", "source_id", "expression", "tolerance"}
        if unknown:
            raise ValueError(f"{prefix} has unknown fields: " + ", ".join(sorted(unknown)))
        missing = {"lesson_id", "source_id", "expression"} - set(entry)
        if missing:
            raise ValueError(f"{prefix} is missing fields: " + ", ".join(sorted(missing)))

        lesson_id = entry["lesson_id"]
        source_id = entry["source_id"]
        expression = entry["expression"]
        if not isinstance(lesson_id, str) or not lesson_id.strip():
            raise ValueError(f"{prefix}.lesson_id must be a non-empty string.")
        if not isinstance(source_id, str) or not source_id.strip():
            raise ValueError(f"{prefix}.source_id must be a non-empty string.")
        if not isinstance(expression, str) or not expression.strip():
            raise ValueError(f"{prefix}.expression must be a non-empty string.")

        identifier = f"{lesson_id}:{source_id}"
        if identifier in seen:
            raise ValueError(f"Duplicate Probability verification ID: {identifier}")
        seen.add(identifier)

        questions = bank.get(lesson_id)
        if not isinstance(questions, list):
            raise ValueError(f"{identifier}: lesson does not exist in the active final bank.")
        matches = [
            question for question in questions
            if isinstance(question, dict) and question.get("source") == source_id
        ]
        if len(matches) != 1:
            raise ValueError(f"{identifier}: source ID must resolve to exactly one active question.")
        question = matches[0]

        options = question.get("options")
        answer = question.get("answer")
        if not isinstance(options, list) or isinstance(answer, bool) or not isinstance(answer, int):
            raise ValueError(f"{identifier}: a valid options array and integer answer index are required.")
        if answer < 0 or answer >= len(options):
            raise ValueError(f"{identifier}: answer index is outside the options array.")
        gold = options[answer]
        if not isinstance(gold, str) or not gold.strip():
            raise ValueError(f"{identifier}: the keyed option must be a non-empty string.")

        case: dict[str, Any] = {
            "id": identifier,
            "gold": gold,
            "candidate": expression,
        }
        if "tolerance" in entry:
            tolerance = entry["tolerance"]
            if (
                isinstance(tolerance, bool)
                or not isinstance(tolerance, (int, float))
                or not math.isfinite(tolerance)
                or tolerance < 0
            ):
                raise ValueError(f"{identifier}: tolerance must be finite and non-negative.")
            case["tolerance"] = tolerance
        cases.append(case)

    return {"schema_version": 1, "cases": cases}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE)
    parser.add_argument("--expressions", type=Path, default=DEFAULT_EXPRESSIONS)
    parser.add_argument("--output", type=Path, help="Optional local JSON report path.")
    args = parser.parse_args()

    try:
        manifest = build_manifest(load_final_bank(args.source), load_expression_sidecar(args.expressions))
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
