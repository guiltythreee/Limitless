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


    def test_malformed_contract_test_list_is_reported_without_crashing(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["contract_tests"] = "not-a-list"
        errors = validate(data)
        self.assertTrue(any("contract_tests must be a non-empty array" in error for error in errors))

    def test_malformed_manifest_path_is_reported_without_crashing(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["manifest"] = {"path": "invalid"}
        errors = validate(data)
        self.assertTrue(any(".manifest must be null or a non-empty path" in error for error in errors))

    def test_manifest_must_be_valid_and_present(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["manifest"] = "missing/offline-manifest.json"
        self.assertTrue(any(".manifest does not exist" in error for error in validate(data)))


    def test_dynamic_asset_discovery_is_explicitly_inventoried(self):
        codeforces = next(item for item in self.data["capabilities"] if item["id"] == "codeforces-practice")
        inventory = codeforces["asset_inventory"]
        self.assertEqual(inventory["declaration"], "codeforces-red/codeforces-offline-sw.js#SHELL")
        self.assertTrue(any("font URLs" in value for value in inventory["runtime_discovery"]))
        self.assertTrue(any("stylesheet" in value for value in inventory["runtime_discovery"]))

    def test_missing_asset_inventory_source_is_rejected(self):
        data = json.loads(json.dumps(self.data))
        data["capabilities"][0]["asset_inventory"]["declaration"] = "missing/offline-manifest.json"
        self.assertTrue(any("asset_inventory declaration does not exist" in error for error in validate(data)))

    def test_virtual_contests_has_its_own_offline_capability_entry(self):
        capability = next((item for item in self.data["capabilities"] if item["id"] == "virtual-contests"), None)
        self.assertIsNotNone(capability)
        self.assertEqual(capability["owner"], "codeforces-red")
        self.assertEqual(capability["service_worker"], "codeforces-red/codeforces-offline-sw.js")
        self.assertIn("tools/typing-next-source/e2e/virtual-contests-storage.spec.ts", capability["contract_tests"])
        self.assertIn("Cross-device cloud synchronization", capability["network_required"])

    def test_math_trainer_evidence_uses_its_own_browser_suite(self):
        capability = next(item for item in self.data["capabilities"] if item["id"] == "math-trainer")
        self.assertIn("tools/math/tests/test-math-offline-pack.cjs", capability["contract_tests"])
        self.assertIn("tools/math/tests/test-math-offline-dependency-closure.cjs", capability["contract_tests"])
        self.assertIn("tools/typing-next-source/e2e/math-trainer.spec.ts", capability["contract_tests"])
        self.assertNotIn("tools/typing-next-source/e2e/calculus-offline.spec.ts", capability["contract_tests"])


if __name__ == "__main__":
    unittest.main()
