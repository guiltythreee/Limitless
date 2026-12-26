#!/usr/bin/env python3
"""Focused regression tests for merged-branch cleanup safety rules."""
import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

MODULE_PATH = Path(__file__).with_name("cleanup-merged-branches.py")
SPEC = importlib.util.spec_from_file_location("cleanup_merged_branches", MODULE_PATH)
CLEANUP = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(CLEANUP)


class CleanupRetentionTests(unittest.TestCase):
    def test_protects_default_and_named_protected_branches(self):
        self.assertEqual(CLEANUP.retention_reason("main", "main", set()), "protected-name")
        self.assertEqual(CLEANUP.retention_reason("release", "main", set()), "protected-name")

    def test_protects_backup_token_anywhere_in_branch_name(self):
        names = (
            "backup-before-mcq-keyboard-controls-2026-11-12",
            "fix/competition-backup-codeforces-ledgers-2026-11-15",
            "work/backup_checkpoint",
            "backup/known-good",
        )
        for name in names:
            with self.subTest(name=name):
                self.assertEqual(CLEANUP.retention_reason(name, "main", set()), "backup-checkpoint")

    def test_protects_lectern_and_legacy_bookkeys_work(self):
        names = (
            "docs/lectern-checkpoint-final-20261223",
            "feat/lectern-separate-annotation-exports-mainline-20261222",
            "feature/home-lectern-visuals",
            "docs/bookkeys-production-source-handoff-20261214",
            "feature/book-tracker-pdf",
            "docs/chapter-splitter-production-handoff-final-20261214",
            "test/docling-epub-real-corpus-20261223",
            "feat/shared-pdf-chapter-detection-20261214",
            "feat/lectern-reader-navigation-typography-20261226",
        )
        for name in names:
            with self.subTest(name=name):
                self.assertEqual(CLEANUP.retention_reason(name, "main", set()), "lectern-work-in-progress")

    def test_protects_open_pull_request_heads(self):
        self.assertEqual(
            CLEANUP.retention_reason("feature/current-work", "main", {"feature/current-work"}),
            "open-pull-request-head",
        )

    def test_allows_unprotected_names_to_reach_merge_validation(self):
        self.assertIsNone(CLEANUP.retention_reason("fix/cleanup-script", "main", set()))


class CleanupReportTests(unittest.TestCase):
    def test_report_is_strict_json_with_real_newline(self):
        report = {"mode": "dry-run", "candidates": [], "deleted": []}
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "report.json"
            CLEANUP.write_report(report, path)
            raw = path.read_bytes()
            self.assertTrue(raw.endswith(b"\n"))
            self.assertFalse(raw.endswith(b"\\n"))
            self.assertEqual(json.loads(raw), report)


if __name__ == "__main__":
    unittest.main()
