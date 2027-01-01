#!/usr/bin/env python3
"""Regression tests for scheduled integration health classification and output."""
from __future__ import annotations

import unittest

from write_health_report import build_report, classify, render_markdown


class IntegrationHealthReportTests(unittest.TestCase):
    def test_all_required_checks_success_is_healthy(self):
        self.assertEqual(classify(["a", "b"], {"a": "success", "b": "success"})[0], "Healthy")

    def test_any_failed_required_check_is_degraded(self):
        self.assertEqual(classify(["a", "b"], {"a": "success", "b": "failure"})[0], "Degraded")

    def test_partial_checks_are_needs_attention(self):
        status, reason = classify(["a", "b"], {"a": "success", "b": "skipped"})
        self.assertEqual(status, "Needs attention")
        self.assertIn("b", reason)

    def test_all_skipped_checks_are_not_run(self):
        self.assertEqual(classify(["a"], {"a": "skipped"})[0], "Not run")

    def test_human_only_lean_gate_is_never_healthy(self):
        self.assertEqual(classify([], {})[0], "Not run")

    def test_report_contains_exact_commit_and_run_identity(self):
        report = build_report({"workflow-security": "success", "dependency-vulnerability-scan": "success", "upstream-release-drift": "success"}, "abc123", "12345", "schedule", "https://example.test/run")
        self.assertEqual(report["commit"], "abc123")
        self.assertEqual(report["run_id"], "12345")
        self.assertEqual(len(report["integrations"]), 12)
        self.assertEqual(next(row for row in report["integrations"] if row["id"] == "workflow-security")["status"], "Healthy")
        self.assertEqual(next(row for row in report["integrations"] if row["id"] == "lean-formal-verification")["status"], "Not run")


    def test_report_covers_every_registry_integration(self):
        import json
        from pathlib import Path

        root = Path(__file__).resolve().parents[2]
        registry = json.loads((root / "tooling/integrations/registry.json").read_text(encoding="utf-8"))
        report = build_report({}, "abc123", "12345", "schedule", "")
        registry_ids = {item["id"] for item in registry["integrations"]}
        report_ids = {item["id"] for item in report["integrations"]}
        self.assertEqual(report_ids, registry_ids)

        reader = next(row for row in report["integrations"] if row["id"] == "reader-runtime-assets")
        self.assertEqual(reader["required_jobs"], ["epub-quality"])
        self.assertEqual(reader["status"], "Not run")

    def test_reader_runtime_health_uses_existing_viewer_asset_contract(self):
        report = build_report({"epub-quality": "success"}, "abc123", "12345", "schedule", "")
        reader = next(row for row in report["integrations"] if row["id"] == "reader-runtime-assets")
        self.assertEqual(reader["status"], "Healthy")
        self.assertEqual(reader["job_results"], {"epub-quality": "success"})

    def test_security_health_requires_vulnerability_scan_to_complete(self):
        report = build_report({"workflow-security": "success", "dependency-vulnerability-scan": "skipped", "upstream-release-drift": "success"}, "abc123", "12345", "schedule", "")
        row = next(row for row in report["integrations"] if row["id"] == "workflow-security")
        self.assertEqual(row["status"], "Needs attention")
        self.assertEqual(row["job_results"]["dependency-vulnerability-scan"], "skipped")

    def test_pull_request_uses_differential_vulnerability_scan(self):
        report = build_report({"workflow-security": "success", "dependency-vulnerability-pr": "success", "upstream-release-drift": "success"}, "abc123", "12345", "pull_request", "")
        row = next(row for row in report["integrations"] if row["id"] == "workflow-security")
        self.assertEqual(row["status"], "Healthy")
        self.assertIn("dependency-vulnerability-pr", row["job_results"])
        self.assertNotIn("dependency-vulnerability-scan", row["job_results"])

    def test_monthly_manim_health_includes_render_job(self):
        report = build_report({"manim-render": "success"}, "abc123", "12345", "schedule", "", "47 6 1 * *")
        row = next(row for row in report["integrations"] if row["id"] == "math-animation")
        self.assertEqual(row["status"], "Healthy")
        self.assertEqual(row["job_results"], {"manim-render": "success"})

    def test_monthly_openhands_health_includes_container_image_scan(self):
        report = build_report({"openhands-runtime": "success", "openhands-image-vulnerability-scan": "success"}, "abc123", "12345", "schedule", "", "47 6 1 * *")
        row = next(row for row in report["integrations"] if row["id"] == "isolated-coding-agent")
        self.assertEqual(row["status"], "Healthy")
        self.assertIn("openhands-image-vulnerability-scan", row["job_results"])

    def test_markdown_names_partial_evidence(self):
        report = build_report({"python-verifiers": "success", "manual-heavy-tools": "skipped"}, "abc123", "12345", "schedule", "")
        markdown = render_markdown(report)
        self.assertIn("Needs attention", markdown)
        self.assertIn("manual-heavy-tools", markdown)
        self.assertIn("Not run", markdown)


if __name__ == "__main__":
    unittest.main()
