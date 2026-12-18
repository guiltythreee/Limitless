import json
import unittest

from validate_manifest import validate_manifest
from validate_probability_bank import DEFAULT_SOURCE, build_manifest, load_final_bank


class ProbabilityMathVerificationTests(unittest.TestCase):
    def test_projects_only_explicit_source_owned_expressions(self):
        bank = {
            "axioms": [
                {
                    "source": "E12",
                    "options": ["0.7", "0.3"],
                    "answer": 0,
                    "answerVerification": {"expression": "1 - 0.3"},
                },
                {"source": "E13", "options": ["1", "2"], "answer": 0},
            ]
        }
        manifest = build_manifest(bank)
        self.assertEqual(manifest["cases"], [
            {"id": "axioms:E12", "gold": "0.7", "candidate": "1 - 0.3"}
        ])

    def test_uses_explicit_absolute_tolerance(self):
        manifest = build_manifest({
            "limits": [{
                "source": "L01",
                "options": ["0.3333", "0.5"],
                "answer": 0,
                "answerVerification": {"expression": "1/3", "tolerance": 0.0001},
            }]
        })
        self.assertEqual(manifest["cases"][0]["tolerance"], 0.0001)

    def test_rejects_missing_stable_source_id(self):
        with self.assertRaisesRegex(ValueError, "stable source ID"):
            build_manifest({"axioms": [{
                "options": ["1"], "answer": 0,
                "answerVerification": {"expression": "1"},
            }]})

    def test_rejects_duplicate_lesson_source_id(self):
        item = {
            "source": "E12", "options": ["1"], "answer": 0,
            "answerVerification": {"expression": "1"},
        }
        with self.assertRaisesRegex(ValueError, "Duplicate Probability verification ID"):
            build_manifest({"axioms": [item, item]})

    def test_rejects_invalid_answer_index(self):
        with self.assertRaisesRegex(ValueError, "outside the options array"):
            build_manifest({"axioms": [{
                "source": "E12", "options": ["1"], "answer": 2,
                "answerVerification": {"expression": "1"},
            }]})

    def test_rejects_unknown_verification_fields(self):
        with self.assertRaisesRegex(ValueError, "unknown fields"):
            build_manifest({"axioms": [{
                "source": "E12", "options": ["1"], "answer": 0,
                "answerVerification": {"expression": "1", "gold": "1"},
            }]})

    def test_rejects_invalid_tolerance(self):
        with self.assertRaisesRegex(ValueError, "finite and non-negative"):
            build_manifest({"axioms": [{
                "source": "E12", "options": ["1"], "answer": 0,
                "answerVerification": {"expression": "1", "tolerance": -0.1},
            }]})

    def test_rejects_empty_verification_set(self):
        with self.assertRaisesRegex(ValueError, "No Probability questions"):
            build_manifest({"axioms": [{"source": "E12", "options": ["1"], "answer": 0}]})

    def test_active_probability_bank_expressions_match_keyed_options(self):
        manifest = build_manifest(load_final_bank(DEFAULT_SOURCE))
        self.assertEqual(len(manifest["cases"]), 22)
        report = validate_manifest(manifest)
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["case_count"], 22)
        self.assertEqual(report["failure_count"], 0)
        rendered = json.dumps(report)
        self.assertNotIn('"gold"', rendered)
        self.assertNotIn('"candidate"', rendered)
        self.assertNotIn("1 - 0.3", rendered)


if __name__ == "__main__":
    unittest.main()
