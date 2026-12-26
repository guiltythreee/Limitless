import json
import unittest

from validate_manifest import validate_manifest
from validate_probability_bank import (
    DEFAULT_EXPRESSIONS,
    DEFAULT_SOURCE,
    build_manifest,
    load_expression_sidecar,
    load_final_bank,
)


class ProbabilityMathVerificationTests(unittest.TestCase):
    def test_projects_only_explicit_sidecar_records(self):
        bank = {
            "axioms": [
                {"source": "E12", "options": ["0.7", "0.3"], "answer": 0},
                {"source": "E13", "options": ["1", "2"], "answer": 0},
            ]
        }
        sidecar = {
            "schema_version": 1,
            "cases": [{"lesson_id": "axioms", "source_id": "E12", "expression": "1 - 0.3"}],
        }
        manifest = build_manifest(bank, sidecar)
        self.assertEqual(manifest["cases"], [
            {"id": "axioms:E12", "gold": "0.7", "candidate": "1 - 0.3"}
        ])

    def test_uses_explicit_absolute_tolerance(self):
        manifest = build_manifest(
            {"limits": [{"source": "L01", "options": ["0.3333"], "answer": 0}]},
            {"schema_version": 1, "cases": [
                {"lesson_id": "limits", "source_id": "L01", "expression": "1/3", "tolerance": 0.0001}
            ]},
        )
        self.assertEqual(manifest["cases"][0]["tolerance"], 0.0001)

    def test_rejects_missing_sidecar_source_id(self):
        with self.assertRaisesRegex(ValueError, "missing fields"):
            build_manifest({}, {"schema_version": 1, "cases": [
                {"lesson_id": "axioms", "expression": "1"}
            ]})

    def test_rejects_duplicate_sidecar_ids(self):
        entry = {"lesson_id": "axioms", "source_id": "E12", "expression": "1"}
        with self.assertRaisesRegex(ValueError, "Duplicate Probability verification ID"):
            build_manifest(
                {"axioms": [{"source": "E12", "options": ["1"], "answer": 0}]},
                {"schema_version": 1, "cases": [entry, entry]},
            )

    def test_rejects_unknown_lesson_or_source(self):
        with self.assertRaisesRegex(ValueError, "lesson does not exist"):
            build_manifest({}, {"schema_version": 1, "cases": [
                {"lesson_id": "missing", "source_id": "E12", "expression": "1"}
            ]})

    def test_rejects_invalid_answer_index(self):
        with self.assertRaisesRegex(ValueError, "outside the options array"):
            build_manifest(
                {"axioms": [{"source": "E12", "options": ["1"], "answer": 2}]},
                {"schema_version": 1, "cases": [
                    {"lesson_id": "axioms", "source_id": "E12", "expression": "1"}
                ]},
            )

    def test_rejects_unknown_sidecar_fields(self):
        with self.assertRaisesRegex(ValueError, "unknown fields"):
            build_manifest(
                {"axioms": [{"source": "E12", "options": ["1"], "answer": 0}]},
                {"schema_version": 1, "cases": [
                    {"lesson_id": "axioms", "source_id": "E12", "expression": "1", "gold": "1"}
                ]},
            )

    def test_rejects_invalid_tolerance(self):
        with self.assertRaisesRegex(ValueError, "finite and non-negative"):
            build_manifest(
                {"axioms": [{"source": "E12", "options": ["1"], "answer": 0}]},
                {"schema_version": 1, "cases": [
                    {"lesson_id": "axioms", "source_id": "E12", "expression": "1", "tolerance": -0.1}
                ]},
            )

    def test_rejects_empty_sidecar(self):
        with self.assertRaisesRegex(ValueError, "non-empty array"):
            build_manifest({}, {"schema_version": 1, "cases": []})

    def test_active_probability_bank_expressions_match_keyed_options(self):
        manifest = build_manifest(
            load_final_bank(DEFAULT_SOURCE),
            load_expression_sidecar(DEFAULT_EXPRESSIONS),
        )
        self.assertEqual(len(manifest["cases"]), 19)
        report = validate_manifest(manifest)
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["case_count"], 20)
        self.assertEqual(report["failure_count"], 0)
        rendered = json.dumps(report)
        self.assertNotIn('"gold"', rendered)
        self.assertNotIn('"candidate"', rendered)
        self.assertNotIn("1 - 0.3", rendered)


if __name__ == "__main__":
    unittest.main()
