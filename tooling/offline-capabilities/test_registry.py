#!/usr/bin/env python3
"""Regression tests for the offline capability inventory."""
import json
import unittest
from pathlib import Path

from validate_registry import validate

REGISTRY = Path(__file__).with_name("registry.json")


class OfflineCapabilityRegistryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads(REGISTRY.read_text(encoding="utf-8"))

    def test_checked_in_registry_matches_repository(self):
        self.assertEqual(validate(self.data), [])

    def test_duplicate_capability_ids_are_rejected(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"].append(json.loads(json.dumps(data["capabilities"][0])))
        self.assertTrue(any("duplicate capability id" in error for error in validate(data)))

    def test_missing_contract_test_is_rejected(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["contract_tests"] = ["missing/offline-test.mjs"]
        self.assertTrue(any("contract_tests path does not exist" in error for error in validate(data)))

    def test_missing_service_worker_is_rejected(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["service_worker"] = "missing/offline-sw.js"
        self.assertTrue(any("service_worker does not exist" in error for error in validate(data)))

    def test_manifest_must_be_valid_and_present(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["manifest"] = "missing/offline-manifest.json"
        self.assertTrue(any(".manifest does not exist" in error for error in validate(data)))


if __name__ == "__main__":
    unittest.main()
