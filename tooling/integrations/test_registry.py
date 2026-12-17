#!/usr/bin/env python3
"""Focused regression tests for the integration registry contract."""
from __future__ import annotations

import copy
import json
import unittest
from pathlib import Path

from validate_registry import REGISTRY, validate


class IntegrationRegistryTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads(REGISTRY.read_text(encoding="utf-8"))

    def test_checked_in_registry_is_valid(self):
        self.assertEqual(validate(self.data), [])

    def test_duplicate_ids_are_rejected(self):
        broken = copy.deepcopy(self.data)
        broken["integrations"][1]["id"] = broken["integrations"][0]["id"]
        self.assertTrue(any("duplicate integration id" in error for error in validate(broken)))

    def test_missing_contract_test_is_rejected(self):
        broken = copy.deepcopy(self.data)
        del broken["integrations"][0]["contract_tests"]
        self.assertTrue(any("missing fields" in error for error in validate(broken)))

    def test_stale_version_source_is_rejected(self):
        broken = copy.deepcopy(self.data)
        broken["integrations"][0]["components"][0]["version_sources"][0]["contains"] = "v0.0.0-not-real"
        self.assertTrue(any("expected pin not found" in error for error in validate(broken)))

    def test_missing_contract_test_path_is_rejected(self):
        broken = copy.deepcopy(self.data)
        broken["integrations"][0]["contract_test_paths"][0] = "tooling/missing/not-a-test.py"
        self.assertTrue(any("path does not exist" in error for error in validate(broken)))

    def test_adopted_integrations_wait_for_first_scheduled_health_run(self):
        adopted = [item for item in self.data["integrations"] if item["id"] != "lean-formal-verification"]
        self.assertEqual(len(adopted), 10)
        self.assertTrue(all(item["health"]["status"] == "scheduled_pending_first_run" for item in adopted))

    def test_lean_is_recorded_as_unmerged_not_active(self):
        lean = next(item for item in self.data["integrations"] if item["id"] == "lean-formal-verification")
        self.assertEqual(lean["lifecycle_status"], "pilot_unmerged")
        self.assertEqual(lean["health"]["status"], "awaiting_expert_review")


if __name__ == "__main__":
    unittest.main()
