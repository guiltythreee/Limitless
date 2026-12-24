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

    def test_registry_paths_cannot_escape_repository(self):
        for unsafe_path in ("../../outside.txt", "/etc/passwd", "C:\\Windows\\win.ini"):
            with self.subTest(path=unsafe_path):
                broken = copy.deepcopy(self.data)
                broken["integrations"][0]["components"][0]["version_sources"][0]["path"] = unsafe_path
                self.assertTrue(any("must stay inside the repository" in error for error in validate(broken)))

    def test_malformed_registry_paths_fail_validation_without_type_errors(self):
        broken = copy.deepcopy(self.data)
        broken["integrations"][0]["components"][0]["version_sources"][0]["path"] = None
        broken["integrations"][1]["owner_paths"] = "not-an-array"
        errors = validate(broken)
        self.assertTrue(any("path must be a non-empty repository-relative string" in error for error in errors))
        self.assertTrue(any("owner_paths must be a non-empty array" in error for error in errors))

    def test_adopted_integrations_wait_for_first_scheduled_health_run(self):
        adopted = [item for item in self.data["integrations"] if item["id"] != "lean-formal-verification"]
        self.assertEqual(len(adopted), 11)
        self.assertTrue(all(item["health"]["status"] == "scheduled_pending_first_run" for item in adopted))

    def test_every_component_has_an_explicit_update_monitor(self):
        allowed = {"dependabot", "github_release_watch", "pilot_release_watch"}
        components = [component for item in self.data["integrations"] for component in item["components"]]
        self.assertTrue(components)
        self.assertTrue(all(component.get("update_monitor") in allowed for component in components))

    def test_invalid_update_monitor_is_rejected(self):
        broken = copy.deepcopy(self.data)
        broken["integrations"][0]["components"][0]["update_monitor"] = "automatic_merge"
        self.assertTrue(any("update_monitor is invalid" in error for error in validate(broken)))

    def test_lean_is_recorded_as_merged_active_pilot(self):
        lean = next(item for item in self.data["integrations"] if item["id"] == "lean-formal-verification")
        self.assertEqual(lean["lifecycle_status"], "active")
        self.assertEqual(lean["health"]["status"], "awaiting_expert_review")
        self.assertTrue(all(not path.startswith("PR #") for path in lean["owner_paths"]))
        self.assertTrue(all(not path.startswith("PR #") for path in lean["contract_test_paths"]))
        for component in lean["components"]:
            for source in component.get("version_sources", []):
                self.assertFalse(source["path"].startswith("PR #"))

    def test_reader_runtime_versions_and_local_sources_are_registered(self):
        reader = next(item for item in self.data["integrations"] if item["id"] == "reader-runtime-assets")
        versions = {component["name"]: component["version"] for component in reader["components"]}
        self.assertEqual(versions, {
            "PDF.js": "4.10.38",
            "pdf-lib": "1.17.1",
            "epub.js": "0.3.93",
            "JSZip": "3.10.1",
        })
        self.assertIn("tools/lectern/tests/test-viewer-assets.mjs", reader["contract_test_paths"])

    def test_reader_runtime_version_sources_exist_and_match(self):
        reader = next(item for item in self.data["integrations"] if item["id"] == "reader-runtime-assets")
        root = Path(__file__).resolve().parents[2]
        for component in reader["components"]:
            for source in component["version_sources"]:
                source_path = root / source["path"]
                self.assertTrue(source_path.is_file(), source["path"])
                self.assertIn(source["contains"], source_path.read_text(encoding="utf-8"))

    def test_reader_runtime_license_evidence_is_present_and_validated(self):
        reader = next(item for item in self.data["integrations"] if item["id"] == "reader-runtime-assets")
        root = Path(__file__).resolve().parents[2]
        for component in reader["components"]:
            with self.subTest(component=component["name"]):
                self.assertTrue(component["license_sources"])
                for source in component["license_sources"]:
                    source_path = root / source["path"]
                    self.assertTrue(source_path.is_file(), source["path"])
                    self.assertIn(source["contains"], source_path.read_text(encoding="utf-8"))

    def test_missing_reader_license_evidence_is_rejected(self):
        broken = copy.deepcopy(self.data)
        reader = next(item for item in broken["integrations"] if item["id"] == "reader-runtime-assets")
        del reader["components"][0]["license_sources"]
        self.assertTrue(any("license_sources" in error for error in validate(broken)))


if __name__ == "__main__":
    unittest.main()
