#!/usr/bin/env python3
"""Regression tests for upstream release drift and human-review issue publication."""
from __future__ import annotations

import unittest
from pathlib import Path

from check_upstream_drift import build_report, github_repo, version_tuple
from publish_upstream_drift_issue import (
    TITLE,
    build_comment_body,
    build_issue_body,
    publish_report,
)


ROOT = Path(__file__).resolve().parents[2]
NPM_DIRS = ["linear-algebra-source", "logical-reasoning-source", "metallurgy-source", "probability-source", "statistics-source", "tooling/web-quality", "tools/lectern/tests", "tools/typing-next-source", "tools/typing/tests"]
PIP_DIRS = ["tooling/document_ingestion", "tooling/labs/jupyterlite", "tooling/labs/manim", "tooling/math_verification"]


class UpstreamDriftTests(unittest.TestCase):
    def setUp(self):
        self.registry = {
            "audited_main_commit": "a" * 40,
            "integrations": [
                {
                    "id": "manual",
                    "name": "Manual pins",
                    "components": [
                        {
                            "name": "OpenRefine",
                            "version": "3.10.0",
                            "upstream": "https://github.com/OpenRefine/OpenRefine",
                            "update_monitor": "github_release_watch",
                            "version_sources": [{"path": "tooling/README.md", "contains": "OpenRefine 3.10.0"}],
                            "monitoring_note": "Verify API compatibility.",
                        },
                        {
                            "name": "Lean 4",
                            "version": "v4.37.0 @ commit",
                            "upstream": "https://github.com/leanprover/lean4",
                            "update_monitor": "manual_review_watch",
                            "version_sources": [{"path": "PR #549: toolchain", "contains": "v4.37.0"}],
                            "monitoring_note": "Keep Lean and Mathlib together.",
                        },
                        {
                            "name": "SymPy",
                            "version": "1.14.0",
                            "upstream": "https://github.com/sympy/sympy",
                            "update_monitor": "dependabot",
                            "version_sources": [{"path": "requirements.txt", "contains": "sympy==1.14.0"}],
                        },
                    ],
                }
            ],
        }

    def test_all_npm_workspaces_have_lockfiles_and_dependabot_entries(self):
        config = (ROOT / ".github/dependabot.yml").read_text(encoding="utf-8")
        self.assertEqual(len(NPM_DIRS), 9)
        for directory in NPM_DIRS:
            with self.subTest(directory=directory):
                self.assertTrue((ROOT / directory / "package.json").is_file())
                self.assertTrue((ROOT / directory / "package-lock.json").is_file())
                self.assertIn(f"directory: /{directory}", config)

    def test_all_pip_workspaces_are_dependabot_managed(self):
        config = (ROOT / ".github/dependabot.yml").read_text(encoding="utf-8")
        for directory in PIP_DIRS:
            with self.subTest(directory=directory):
                self.assertTrue((ROOT / directory / "requirements.txt").is_file())
                self.assertIn(f"directory: /{directory}", config)

    def test_osv_workflow_scans_repository_root_custom_requirements_and_container(self):
        workflow = (ROOT / ".github/workflows/open-source-tooling.yml").read_text(encoding="utf-8")
        self.assertIn("--include-git-root", workflow)
        self.assertIn("--lockfile=requirements.txt:./tooling/document_ingestion/requirements-docling.txt", workflow)
        self.assertIn("--lockfile=requirements.txt:./tooling/document_ingestion/requirements-markitdown.txt", workflow)
        self.assertIn("ghcr.io/openhands/agent-canvas:1.54.0", workflow)


    def test_privileged_manual_scans_and_issue_publication_are_main_only(self):
        workflow = (ROOT / ".github/workflows/open-source-tooling.yml").read_text(encoding="utf-8")
        full_scan = workflow.split("  dependency-vulnerability-scan:", 1)[1].split("\n  dependency-vulnerability-pr:", 1)[0]
        image_scan = workflow.split("  openhands-image-vulnerability-scan:", 1)[1].split("\n  upstream-release-drift:", 1)[0]
        issue_publisher = workflow.split("  publish-upstream-drift-review:", 1)[1].split("\n  python-verifiers:", 1)[0]
        self.assertIn("github.ref == 'refs/heads/main'", full_scan)
        self.assertIn("github.ref == 'refs/heads/main'", image_scan)
        self.assertIn("github.ref == 'refs/heads/main'", issue_publisher)

    def test_document_ingestion_release_watch_contains_only_repository_pins(self):
        import json
        registry = json.loads((ROOT / "tooling/integrations/registry.json").read_text(encoding="utf-8"))
        integration = next(item for item in registry["integrations"] if item["id"] == "document-ingestion")
        watched = {
            component["name"]
            for component in integration["components"]
            if component["update_monitor"] in {"github_release_watch", "pilot_release_watch", "manual_review_watch"}
        }
        self.assertEqual(watched, {"Docling CodeFormulaV2"})
        component = next(item for item in integration["components"] if item["name"] == "Docling CodeFormulaV2")
        self.assertEqual(component["update_monitor"], "manual_review_watch")

    def test_only_immutable_model_revisions_are_in_the_model_pin_registry(self):
        import json
        registry = json.loads((ROOT / "tooling/integrations/registry.json").read_text(encoding="utf-8"))
        components = [component for integration in registry["integrations"] if integration["id"] == "document-ingestion" for component in integration["components"]]
        names = {component["name"] for component in components}
        self.assertIn("Docling CodeFormulaV2", names)
        self.assertNotIn("Tesseract OCR CLI", names)

    def test_formula_model_revision_is_read_from_canonical_pin_file(self):
        import json
        revision_file = ROOT / "tooling/document_ingestion/model-revisions.json"
        pins = json.loads(revision_file.read_text(encoding="utf-8"))
        revision = pins["docling-project/CodeFormulaV2"]["revision"]
        self.assertRegex(revision, r"^[0-9a-f]{40}$")
        workflow = (ROOT / ".github/workflows/open-source-tooling.yml").read_text(encoding="utf-8")
        self.assertIn("tooling/document_ingestion/model-revisions.json", workflow)
        self.assertNotIn('revision="ecedbe111d15c2dc60bfd4a823cbe80127b58af4"', workflow)

    def test_github_repo_extracts_canonical_owner_and_repository(self):
        self.assertEqual(github_repo("https://github.com/OpenHands/OpenHands.git"), "OpenHands/OpenHands")

    def test_version_parser_handles_v_prefix_and_pilot_commit_suffix(self):
        self.assertEqual(version_tuple("v4.37.0 @ b19a33d"), (4, 37, 0))
        self.assertEqual(version_tuple("314.0.8"), (314, 0, 8))
        self.assertIsNone(version_tuple("rolling"))

    def test_dependabot_managed_components_are_not_duplicated(self):
        report = build_report(
            self.registry, "abc", "12", "pull_request", "",
            lambda repo: {"tag_name": "v9.9.9", "html_url": "https://example.test/release"},
        )
        self.assertEqual(report["monitored_count"], 2)
        self.assertEqual(report["drift_count"], 2)

    def test_release_comparison_reports_current_and_newer_pins(self):
        releases = {
            "OpenRefine/OpenRefine": {"tag_name": "3.10.1", "html_url": "https://example.test/openrefine"},
            "leanprover/lean4": {"tag_name": "v4.37.1", "html_url": "https://example.test/lean"},
        }
        report = build_report(self.registry, "abc", "12", "schedule", "", lambda repo: releases[repo])
        self.assertEqual(report["drift_count"], 2)
        self.assertTrue(all(row["status"] == "drift" for row in report["results"]))

    def test_unavailable_release_is_not_misreported_as_current(self):
        report = build_report(self.registry, "abc", "12", "schedule", "", lambda repo: None)
        self.assertTrue(all(row["status"] == "unavailable" for row in report["results"]))
        self.assertEqual(report["drift_count"], 0)

    def test_non_github_upstream_is_reported_for_manual_review_not_as_scan_error(self):
        self.registry["integrations"][0]["components"].append({
            "name": "CodeFormulaV2",
            "version": "e" * 40,
            "upstream": "https://huggingface.co/docling-project/CodeFormulaV2",
            "update_monitor": "pilot_release_watch",
            "version_sources": [{"path": "tooling/document_ingestion/model-revisions.json", "contains": "e" * 40}],
            "monitoring_note": "Review the model card and immutable revision manually.",
        })
        report = build_report(
            self.registry, "abc", "12", "pull_request", "",
            lambda repo: {"tag_name": "v9.9.9", "html_url": "https://example.test/release"},
        )
        row = next(item for item in report["results"] if item["component"] == "CodeFormulaV2")
        self.assertEqual(row["status"], "manual_review")
        self.assertEqual(row["upstream"], "https://huggingface.co/docling-project/CodeFormulaV2")
        self.assertEqual(report["errors"], [])
        self.assertEqual(report["drift_count"], 3)

    def test_api_errors_are_preserved_as_errors(self):
        def broken(repo):
            raise RuntimeError("rate limited")
        report = build_report(self.registry, "abc", "12", "schedule", "", broken)
        self.assertEqual(len(report["errors"]), 2)
        self.assertTrue(all(row["status"] == "error" for row in report["results"]))

    def test_issue_body_explains_no_automatic_upgrade(self):
        report = build_report(
            self.registry, "abc", "12", "schedule", "https://example.test/run",
            lambda repo: {"tag_name": "v9.9.9", "html_url": "https://example.test/release"},
        )
        body = build_issue_body(report)
        self.assertIn('Review required', body)
        self.assertIn("no version pin was changed automatically", body)
        self.assertIn("Lean and Mathlib", body)
        self.assertIn("OpenRefine", body)

    def test_non_github_manual_review_candidate_is_published_in_issue_body(self):
        report = {
            "run_id": "13",
            "generated_at": "now",
            "commit": "abc",
            "run_url": "https://example.test/run",
            "drift_count": 1,
            "results": [{
                "status": "manual_review",
                "integration_name": "Document ingestion",
                "component": "CodeFormulaV2",
                "current_version": "e" * 40,
                "upstream": "https://huggingface.co/docling-project/CodeFormulaV2",
                "version_sources": [{"path": "tooling/document_ingestion/model-revisions.json"}],
                "monitoring_note": "Review the model card and immutable revision manually.",
            }],
        }
        body = build_issue_body(report)
        self.assertIn("CodeFormulaV2", body)
        self.assertIn("huggingface.co/docling-project/CodeFormulaV2", body)
        self.assertIn("Upstream review: [Manual review — non-GitHub source]", body)
        self.assertIn("Review the model card", body)

    def test_malformed_github_upstream_is_a_scan_error_not_manual_review(self):
        self.registry["integrations"][0]["components"].append({
            "name": "Malformed GitHub source",
            "version": "1.0.0",
            "upstream": "https://github.com/owner",
            "update_monitor": "github_release_watch",
            "version_sources": [],
        })
        lookups = []
        def fetch_release(repo):
            lookups.append(repo)
            return {"tag_name": "v9.9.9", "html_url": "https://example.test/release"}
        report = build_report(self.registry, "abc", "12", "pull_request", "", fetch_release)
        row = next(item for item in report["results"] if item["component"] == "Malformed GitHub source")
        self.assertEqual(row["status"], "error")
        self.assertIn("owner/repository", row["error"])
        self.assertEqual(lookups, ["OpenRefine/OpenRefine", "leanprover/lean4"])
        self.assertEqual(len(report["errors"]), 1)
        self.assertEqual(report["drift_count"], 2)

    def test_comment_has_run_deduplication_marker(self):
        report = {"run_id": "123", "generated_at": "2026-12-17T00:00:00Z", "commit": "abc", "run_url": "https://example.test/run", "drift_count": 1, "results": [{"status": "drift", "integration_name": "Manual", "component": "Tool", "current_version": "1.0.0", "latest_release": "1.1.0", "release_url": "https://example.test/release", "upstream": "https://github.com/example/tool", "version_sources": [], "monitoring_note": "Review."}]}
        self.assertIn("<!-- upstream-drift-run: 123 -->", build_comment_body(report))

    def test_publish_creates_one_issue_when_none_exists(self):
        calls = []
        def api(method, path, payload, token, api_url):
            calls.append((method, path, payload))
            if method == "GET":
                return []
            return {"number": 44, "html_url": "https://example.test/issues/44"}
        report = {"run_id": "1", "generated_at": "now", "commit": "abc", "run_url": "", "drift_count": 1, "results": [{"status": "drift", "integration_name": "Manual", "component": "Tool", "current_version": "1.0.0", "latest_release": "1.1.0", "release_url": "https://example.test/release", "upstream": "https://github.com/example/tool", "version_sources": [], "monitoring_note": "Review."}]}
        result = publish_report(report, "owner/repo", "token", api=api)
        self.assertEqual(result["action"], "created")
        self.assertEqual(calls[-1][0], "POST")
        self.assertEqual(calls[-1][2]["title"], TITLE)

    def test_publish_creates_issue_for_non_github_manual_review_candidate(self):
        report = {
            "run_id": "14",
            "generated_at": "now",
            "commit": "abc",
            "run_url": "https://example.test/run",
            "drift_count": 1,
            "results": [{
                "status": "manual_review",
                "integration_name": "Document ingestion",
                "component": "CodeFormulaV2",
                "current_version": "e" * 40,
                "upstream": "https://huggingface.co/docling-project/CodeFormulaV2",
                "version_sources": [{"path": "tooling/document_ingestion/model-revisions.json"}],
                "monitoring_note": "Review the model card and immutable revision manually.",
            }],
        }
        calls = []
        def api(method, path, payload, token, api_url):
            calls.append((method, path, payload))
            if method == "GET":
                return []
            return {"number": 45, "html_url": "https://example.test/issues/45"}
        result = publish_report(report, "owner/repo", "token", api=api)
        self.assertEqual(result["action"], "created")
        self.assertIn("Upstream review: [Manual review — non-GitHub source]", calls[-1][2]["body"])
        self.assertIn("CodeFormulaV2", calls[-1][2]["body"])

    def test_publish_comments_on_existing_issue_and_deduplicates_run(self):
        report = {"run_id": "2", "generated_at": "now", "commit": "abc", "run_url": "", "drift_count": 1, "results": [{"status": "drift", "integration_name": "Manual", "component": "Tool", "current_version": "1.0.0", "latest_release": "1.1.0", "release_url": "https://example.test/release", "upstream": "https://github.com/example/tool", "version_sources": [], "monitoring_note": "Review."}]}
        calls = []
        def api(method, path, payload, token, api_url):
            calls.append((method, path, payload))
            if path.endswith("/issues?state=open&per_page=100"):
                return [{"number": 44, "title": TITLE, "html_url": "https://example.test/issues/44"}]
            if path.endswith("/comments?per_page=100"):
                return []
            return {"html_url": "https://example.test/issues/44#comment"}
        result = publish_report(report, "owner/repo", "token", api=api)
        self.assertEqual(result["action"], "commented")
        self.assertEqual(calls[-1][0], "POST")
        def already_reported(method, path, payload, token, api_url):
            if path.endswith("/issues?state=open&per_page=100"):
                return [{"number": 44, "title": TITLE}]
            if path.endswith("/comments?per_page=100"):
                return [{"body": "<!-- upstream-drift-run: 2 -->"}]
            raise AssertionError("No new comment should be posted")
        self.assertEqual(publish_report(report, "owner/repo", "token", api=already_reported)["action"], "already_reported")


if __name__ == "__main__":
    unittest.main()
