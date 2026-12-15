#!/usr/bin/env python3
"""Verify authored mathematical answers with Math-Verify and SymPy.

Input is trusted, reviewed authoring data (JSON Lines), never arbitrary user code.
Expression evaluation uses a restricted AST and a small SymPy allow-list.
"""
from __future__ import annotations

import argparse
import ast
import json
import sys
from pathlib import Path
from typing import Any

import sympy as sp
from math_verify import parse, verify


_ALLOWED_FUNCTIONS = {
    "sqrt": sp.sqrt,
    "sin": sp.sin,
    "cos": sp.cos,
    "tan": sp.tan,
    "log": sp.log,
    "exp": sp.exp,
    "Abs": sp.Abs,
}
_ALLOWED_CONSTANTS = {"pi": sp.pi, "E": sp.E}
_ALLOWED_BINARY = {
    ast.Add: lambda a, b: a + b,
    ast.Sub: lambda a, b: a - b,
    ast.Mult: lambda a, b: a * b,
    ast.Div: lambda a, b: a / b,
    ast.Pow: lambda a, b: a ** b,
}
_ALLOWED_UNARY = {ast.UAdd: lambda a: a, ast.USub: lambda a: -a}


class UnsafeExpression(ValueError):
    """Raised for expressions outside the explicitly supported grammar."""


def safe_sympy_expression(source: str) -> sp.Expr:
    """Parse arithmetic without eval, imports, attributes, indexing or keywords."""
    try:
        tree = ast.parse(source, mode="eval")
    except SyntaxError as exc:
        raise UnsafeExpression(f"invalid expression syntax: {exc.msg}") from exc

    def visit(node: ast.AST) -> Any:
        if isinstance(node, ast.Expression):
            return visit(node.body)
        if isinstance(node, ast.Constant) and isinstance(node.value, (int, float)):
            if isinstance(node.value, bool):
                raise UnsafeExpression("booleans are not mathematical literals")
            return sp.Rational(str(node.value))
        if isinstance(node, ast.Name):
            if node.id in _ALLOWED_CONSTANTS:
                return _ALLOWED_CONSTANTS[node.id]
            if node.id.isidentifier() and node.id not in _ALLOWED_FUNCTIONS:
                return sp.Symbol(node.id)
            raise UnsafeExpression(f"unsupported name: {node.id}")
        if isinstance(node, ast.BinOp) and type(node.op) in _ALLOWED_BINARY:
            return _ALLOWED_BINARY[type(node.op)](visit(node.left), visit(node.right))
        if isinstance(node, ast.UnaryOp) and type(node.op) in _ALLOWED_UNARY:
            return _ALLOWED_UNARY[type(node.op)](visit(node.operand))
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            fn = _ALLOWED_FUNCTIONS.get(node.func.id)
            if fn is None or node.keywords:
                raise UnsafeExpression("only allow-listed functions without keyword arguments are supported")
            return fn(*(visit(arg) for arg in node.args))
        raise UnsafeExpression(f"unsupported expression element: {type(node).__name__}")

    result = visit(tree)
    if not isinstance(result, sp.Expr):
        raise UnsafeExpression("expression did not produce a scalar symbolic expression")
    return result


def compare_answers(gold: str, candidate: str) -> bool:
    """Use Math-Verify's gold-first comparison for mathematical equivalence."""
    parsed_gold = parse(gold)
    parsed_candidate = parse(candidate)
    if not parsed_gold or not parsed_candidate:
        return False
    return bool(verify(parsed_gold, parsed_candidate))


def verify_record(record: dict[str, Any]) -> dict[str, Any]:
    identifier = str(record.get("id", "")).strip()
    gold = str(record.get("gold", "")).strip()
    candidate = str(record.get("candidate", "")).strip()
    if not identifier or not gold or not candidate:
        raise ValueError("each record requires non-empty id, gold and candidate fields")

    answer_matches = compare_answers(gold, candidate)
    expression_matches = None
    expression_source = record.get("expression")
    expected_expression_source = record.get("expected_expression")
    if expression_source is not None or expected_expression_source is not None:
        if expression_source is None or expected_expression_source is None:
            raise ValueError("SymPy cross-checks require both expression and expected_expression fields")
        expression = safe_sympy_expression(str(expression_source))
        expected_expression = safe_sympy_expression(str(expected_expression_source))
        expression_matches = bool(sp.simplify(expression - expected_expression) == 0)

    passed = answer_matches and expression_matches is not False
    return {
        "id": identifier,
        "passed": passed,
        "math_verify_match": answer_matches,
        "sympy_expression_match": expression_matches,
        "gold": gold,
        "candidate": candidate,
    }


def read_jsonl(path: Path) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    for line_number, raw_line in enumerate(path.read_text(encoding="utf-8").splitlines(), start=1):
        if not raw_line.strip():
            continue
        try:
            item = json.loads(raw_line)
        except json.JSONDecodeError as exc:
            raise ValueError(f"{path}:{line_number}: invalid JSON: {exc.msg}") from exc
        if not isinstance(item, dict):
            raise ValueError(f"{path}:{line_number}: each JSONL line must be an object")
        records.append(item)
    return records


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path, help="JSONL file containing id/gold/candidate records")
    parser.add_argument("--report", type=Path, help="optional JSON report output")
    args = parser.parse_args()

    results = []
    try:
        for record in read_jsonl(args.input):
            results.append(verify_record(record))
    except Exception as exc:
        print(f"verification error: {exc}", file=sys.stderr)
        return 2

    failed = [result for result in results if not result["passed"]]
    report = {
        "input": str(args.input),
        "record_count": len(results),
        "passed": len(results) - len(failed),
        "failed": len(failed),
        "results": results,
    }
    encoded = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(encoded, encoding="utf-8")
    print(f"Verified {report['passed']}/{report['record_count']} mathematical records.")
    for item in failed:
        print(f"FAIL {item['id']}: Math-Verify={item['math_verify_match']}, SymPy={item['sympy_expression_match']}")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
