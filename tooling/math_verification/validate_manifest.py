#!/usr/bin/env python3
"""Validate an author-maintained manifest of mathematical answer pairs.

The manifest is a small adapter boundary: discipline-owned sources remain
canonical, and an author may project selected question IDs into this format.
No learner submissions or browser/account data are read.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path
from typing import Any

from verify_answer import compare

TOP_LEVEL_FIELDS = {"schema_version", "cases"}
CASE_FIELDS = {"id", "gold", "candidate", "tolerance"}


def load_manifest(path: Path) -> dict[str, Any]:
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeError, json.JSONDecodeError) as error:
        raise ValueError(f"Cannot read a valid UTF-8 JSON manifest: {error}") from error
    if not isinstance(payload, dict):
        raise ValueError("Manifest root must be a JSON object.")
    unknown = set(payload) - TOP_LEVEL_FIELDS
    missing = TOP_LEVEL_FIELDS - set(payload)
    if unknown:
        raise ValueError("Unknown manifest fields: " + ", ".join(sorted(unknown)))
    if missing:
        raise ValueError("Missing manifest fields: " + ", ".join(sorted(missing)))
    if payload["schema_version"] != 1:
        raise ValueError("schema_version must be 1.")
    cases = payload["cases"]
    if not isinstance(cases, list) or not cases:
        raise ValueError("cases must be a non-empty array.")

    seen: set[str] = set()
    for index, case in enumerate(cases):
        prefix = f"cases[{index}]"
        if not isinstance(case, dict):
            raise ValueError(f"{prefix} must be an object.")
        unknown_case_fields = set(case) - CASE_FIELDS
        missing_case_fields = {"id", "gold", "candidate"} - set(case)
        if unknown_case_fields:
            raise ValueError(f"{prefix} has unknown fields: " + ", ".join(sorted(unknown_case_fields)))
        if missing_case_fields:
            raise ValueError(f"{prefix} is missing fields: " + ", ".join(sorted(missing_case_fields)))
        identifier = case["id"]
        if not isinstance(identifier, str) or not identifier.strip():
            raise ValueError(f"{prefix}.id must be a non-empty string.")
        if identifier in seen:
            raise ValueError(f"Duplicate case id: {identifier}")
        seen.add(identifier)
        for field in ("gold", "candidate"):
            value = case[field]
            if not isinstance(value, str) or not value.strip():
                raise ValueError(f"{prefix}.{field} must be a non-empty string.")
        if "tolerance" in case:
            tolerance = case["tolerance"]
            if isinstance(tolerance, bool) or not isinstance(tolerance, (int, float)):
                raise ValueError(f"{prefix}.tolerance must be a number.")
            if not math.isfinite(tolerance) or tolerance < 0:
                raise ValueError(f"{prefix}.tolerance must be finite and non-negative.")
    return payload


def validate_manifest(payload: dict[str, Any]) -> dict[str, Any]:
    results = []
    for case in payload["cases"]:
        result: dict[str, Any] = {"id": case["id"]}
        try:
            comparison = compare(case["gold"], case["candidate"], case.get("tolerance"))
            result.update({
                "status": "passed" if comparison["match"] else "failed",
                "method": comparison["method"],
                "tolerance": comparison["tolerance"],
            })
        except Exception as error:
            result.update({"status": "error", "error": str(error)})
        results.append(result)
    failures = [result for result in results if result["status"] != "passed"]
    return {
        "schema_version": 1,
        "passed": not failures,
        "case_count": len(results),
        "failure_count": len(failures),
        "results": results,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", required=True, type=Path, help="Local author-maintained JSON manifest.")
    parser.add_argument("--output", type=Path, help="Optional local JSON report path.")
    args = parser.parse_args()
    try:
        report = validate_manifest(load_manifest(args.manifest))
    except ValueError as error:
        print(json.dumps({"passed": False, "error": str(error)}, ensure_ascii=False), file=sys.stderr)
        return 2

    rendered = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(rendered, encoding="utf-8")
    print(rendered, end="")
    return 0 if report["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
