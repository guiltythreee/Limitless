import json
import tempfile
import unittest
from pathlib import Path

from validate_manifest import load_manifest, validate_manifest


class BatchManifestTests(unittest.TestCase):
    def write_manifest(self, temporary, payload):
        path = Path(temporary) / "cases.json"
        path.write_text(json.dumps(payload), encoding="utf-8")
        return path

    def test_all_cases_pass_and_keep_stable_ids(self):
        payload = {
            "schema_version": 1,
            "cases": [
                {"id": "fraction-equivalence", "gold": r"\frac{2}{6}", "candidate": r"\frac{1}{3}"},
                {"id": "symbolic-equivalence", "gold": "$2x+2x$", "candidate": "$4x$"},
                {"id": "numeric-tolerance", "gold": "1/7", "candidate": "0.1428", "tolerance": 0.0001},
            ],
        }
        report = validate_manifest(payload)
        self.assertTrue(report["passed"], report)
        self.assertEqual(report["case_count"], 3)
        self.assertEqual([item["id"] for item in report["results"]], [
            "fraction-equivalence", "symbolic-equivalence", "numeric-tolerance"
        ])

    def test_mismatch_is_a_failed_case_not_a_parse_crash(self):
        report = validate_manifest({
            "schema_version": 1,
            "cases": [{"id": "wrong-answer", "gold": "1/3", "candidate": "0.4"}],
        })
        self.assertFalse(report["passed"])
        self.assertEqual(report["failure_count"], 1)
        self.assertEqual(report["results"][0]["status"], "failed")

    def test_unparseable_answer_is_reported_as_error(self):
        report = validate_manifest({
            "schema_version": 1,
            "cases": [{"id": "bad-answer", "gold": "1/3", "candidate": "not a mathematical answer"}],
        })
        self.assertFalse(report["passed"])
        self.assertEqual(report["results"][0]["status"], "error")

    def test_duplicate_ids_are_rejected(self):
        payload = {"schema_version": 1, "cases": [
            {"id": "same", "gold": "1", "candidate": "1"},
            {"id": "same", "gold": "2", "candidate": "2"},
        ]}
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaisesRegex(ValueError, "Duplicate case id"):
                load_manifest(self.write_manifest(temporary, payload))

    def test_unknown_fields_are_rejected(self):
        payload = {"schema_version": 1, "cases": [
            {"id": "case", "gold": "1", "candidate": "1", "tolerence": 0.1}
        ]}
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaisesRegex(ValueError, "unknown fields"):
                load_manifest(self.write_manifest(temporary, payload))

    def test_invalid_tolerance_is_rejected(self):
        payload = {"schema_version": 1, "cases": [
            {"id": "case", "gold": "1", "candidate": "1", "tolerance": float("nan")}
        ]}
        with tempfile.TemporaryDirectory() as temporary:
            with self.assertRaisesRegex(ValueError, "finite and non-negative"):
                load_manifest(self.write_manifest(temporary, payload))


if __name__ == "__main__":
    unittest.main()
