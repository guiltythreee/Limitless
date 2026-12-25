from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

import prepare_distribution


class PrepareDistributionTests(unittest.TestCase):
    def test_budgets_match_documented_cloudflare_asset_limits(self) -> None:
        self.assertEqual(prepare_distribution.MAX_DISTRIBUTION_BYTES, 28 * 1024 * 1024)
        self.assertEqual(prepare_distribution.MAX_FILE_BYTES, 18 * 1024 * 1024)

    def test_accepts_root_base_url(self) -> None:
        prepare_distribution.validate_base_url("/")

    def make_distribution(self, root: Path) -> None:
        (root / "lab").mkdir(parents=True)
        (root / "files").mkdir()
        (root / "api" / "contents").mkdir(parents=True)
        (root / "index.html").write_text("<!doctype html>", encoding="utf-8")
        (root / "lab" / "index.html").write_text("<!doctype html>", encoding="utf-8")
        (root / "service-worker.js").write_text("self.addEventListener('fetch', () => {});", encoding="utf-8")
        (root / "jupyter-lite.json").write_text(
            json.dumps({"baseUrl": "./", "jupyter-config-data": {}}), encoding="utf-8"
        )
        (root / "files" / "01-probability-monte-carlo.ipynb").write_text("{}", encoding="utf-8")
        (root / "api" / "contents" / "all.json").write_text(
            '{"path":"files/01-probability-monte-carlo.ipynb"}', encoding="utf-8"
        )
        (root / "bundle.js").write_text(
            "const value = 1;\n//# sourceMappingURL=bundle.js.map\n", encoding="utf-8"
        )
        (root / "bundle.js.map").write_text("{}", encoding="utf-8")
        (root / "bundle.mjs").write_text(
            "export const value = 2;\n//# sourceMappingURL=bundle.mjs.map\n", encoding="utf-8"
        )
        (root / "bundle.mjs.map").write_text("{}", encoding="utf-8")
        (root / "style.css").write_text(
            "body{color:black}/*# sourceMappingURL=style.css.map */", encoding="utf-8"
        )
        (root / "style.css.map").write_text("{}", encoding="utf-8")

    def test_strips_maps_and_enables_service_worker_cache_at_subpath(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)

            report = prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")

            config = json.loads((root / "jupyter-lite.json").read_text(encoding="utf-8"))
            self.assertEqual(config["baseUrl"], "/probability/jupyterlite/")
            self.assertIs(config["jupyter-config-data"]["enableServiceWorkerCache"], True)
            self.assertFalse(list(root.rglob("*.map")))
            self.assertNotIn("sourceMappingURL", (root / "bundle.js").read_text(encoding="utf-8"))
            self.assertNotIn("sourceMappingURL", (root / "bundle.mjs").read_text(encoding="utf-8"))
            self.assertNotIn("sourceMappingURL", (root / "style.css").read_text(encoding="utf-8"))
            self.assertEqual(report["source_maps_removed"], 3)
            self.assertEqual(report["source_map_references_rewritten"], 3)
            self.assertLess(report["total_bytes"], prepare_distribution.MAX_DISTRIBUTION_BYTES)

    def test_source_maps_do_not_consume_published_distribution_budget(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            retained_files = [
                path for path in root.rglob("*")
                if path.is_file() and path.suffix.lower() != ".map"
            ]
            retained_bytes = sum(path.stat().st_size for path in retained_files)
            original_budget = prepare_distribution.MAX_DISTRIBUTION_BYTES
            original_file_count = prepare_distribution.MAX_FILE_COUNT
            original_input_count = prepare_distribution.MAX_INPUT_FILE_COUNT
            try:
                # Removable maps may increase input file/byte totals without
                # consuming the published file or byte budgets.
                prepare_distribution.MAX_DISTRIBUTION_BYTES = retained_bytes
                prepare_distribution.MAX_FILE_COUNT = len(retained_files)
                prepare_distribution.MAX_INPUT_FILE_COUNT = len(retained_files) + 3
                report = prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")
            finally:
                prepare_distribution.MAX_DISTRIBUTION_BYTES = original_budget
                prepare_distribution.MAX_FILE_COUNT = original_file_count
                prepare_distribution.MAX_INPUT_FILE_COUNT = original_input_count

            self.assertEqual(report["file_count"], len(retained_files))
            self.assertLess(report["total_bytes"], retained_bytes)
            self.assertLessEqual(report["total_bytes"], original_budget)
            self.assertEqual(report["source_maps_removed"], 3)
            self.assertFalse(list(root.rglob("*.map")))

    def test_preserves_source_map_text_inside_javascript_template_literals(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            embedded_css = (
                "const styles = `/*! Font Awesome\\n"
                "/*# sourceMappingURL=data:application/json;base64,AAAA */\\n"
                ".fa{display:inline-block}`;"
            )
            original = embedded_css + "\\n//# sourceMappingURL=bundle.js.map\\n"
            (root / "bundle.js").write_text(original, encoding="utf-8")

            prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")

            cleaned = (root / "bundle.js").read_text(encoding="utf-8")
            self.assertIn("/*# sourceMappingURL=data:application/json;base64,AAAA */", cleaned)
            self.assertIn(".fa{display:inline-block}", cleaned)
            self.assertNotIn("bundle.js.map", cleaned)

    def test_rejects_relative_base_url(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            with self.assertRaises(ValueError):
                prepare_distribution.prepare_distribution(root, "./jupyterlite/")

    def test_rejects_non_normalized_base_urls(self) -> None:
        invalid_urls = (
            "//example.invalid/probability/",
            "/probability/../other/",
            "/probability/./jupyterlite/",
            "/probability\\jupyterlite/",
            "/probability/jupyterlite/?cache=1",
            "/probability/jupyterlite/#fragment",
            "/probability/%2e%2e/private/",
            "/probability%2fjupyterlite/",
            "/probability/jupyter lite/",
            "/probability/jupyterlite/\nworker/",
        )
        for base_url in invalid_urls:
            with self.subTest(base_url=base_url), tempfile.TemporaryDirectory() as directory:
                root = Path(directory)
                self.make_distribution(root)
                with self.assertRaises(ValueError):
                    prepare_distribution.prepare_distribution(root, base_url)

    def test_rejects_symlinked_distribution_root(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            parent = Path(directory)
            actual = parent / "actual"
            actual.mkdir()
            link = parent / "distribution"
            try:
                link.symlink_to(actual, target_is_directory=True)
            except (OSError, NotImplementedError) as error:
                self.skipTest(f"directory symlinks unavailable on this runner: {error}")

            with self.assertRaisesRegex(ValueError, "root must not be a symlink"):
                prepare_distribution.prepare_distribution(link, "/probability/jupyterlite/")

    def test_rejects_symlinked_distribution_ancestor(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            parent = Path(directory)
            actual_parent = parent / "actual-parent"
            actual_parent.mkdir()
            root = actual_parent / "distribution"
            root.mkdir()
            self.make_distribution(root)

            linked_parent = parent / "linked-parent"
            try:
                linked_parent.symlink_to(actual_parent, target_is_directory=True)
            except (OSError, NotImplementedError) as error:
                self.skipTest(f"directory symlinks unavailable on this runner: {error}")

            linked_root = linked_parent / "distribution"
            config_path = root / "jupyter-lite.json"
            original_config = config_path.read_text(encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "path must not traverse a symlink"):
                prepare_distribution.prepare_distribution(linked_root, "/probability/jupyterlite/")

            # Rejection must happen before configuration rewrites or source-map
            # cleanup can modify the directory reached through the parent link.
            self.assertEqual(config_path.read_text(encoding="utf-8"), original_config)
            self.assertTrue((root / "bundle.js.map").is_file())

    def test_rejects_symlink_in_distribution_tree(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory) / "distribution"
            root.mkdir()
            outside = Path(directory) / "outside.js"
            outside.write_text("const privateValue = true;", encoding="utf-8")
            self.make_distribution(root)
            try:
                (root / "linked.js").symlink_to(outside)
            except (OSError, NotImplementedError) as error:
                self.skipTest(f"symlinks unavailable on this runner: {error}")

            with self.assertRaisesRegex(ValueError, "must not contain symlinks"):
                prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")
            self.assertEqual(outside.read_text(encoding="utf-8"), "const privateValue = true;")

    def test_rejects_excessive_input_file_count(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            original_limit = prepare_distribution.MAX_INPUT_FILE_COUNT
            try:
                prepare_distribution.MAX_INPUT_FILE_COUNT = 2
                with self.assertRaisesRegex(ValueError, "more than 2 input files"):
                    prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")
            finally:
                prepare_distribution.MAX_INPUT_FILE_COUNT = original_limit

    def test_rejects_distribution_over_budget(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            (root / "large.bin").write_bytes(b"x" * 16)
            original_config = (root / "jupyter-lite.json").read_text(encoding="utf-8")
            original_budget = prepare_distribution.MAX_DISTRIBUTION_BYTES
            try:
                prepare_distribution.MAX_DISTRIBUTION_BYTES = 8
                with self.assertRaisesRegex(ValueError, "budget"):
                    prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")
            finally:
                prepare_distribution.MAX_DISTRIBUTION_BYTES = original_budget

            # Budget failures must happen before config rewrites or map cleanup.
            self.assertEqual(
                (root / "jupyter-lite.json").read_text(encoding="utf-8"),
                original_config,
            )
            self.assertTrue((root / "bundle.js.map").is_file())

    def test_rejects_oversized_file_before_mutation(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_distribution(root)
            (root / "large.bin").write_bytes(b"x" * 16)
            original_config = (root / "jupyter-lite.json").read_text(encoding="utf-8")
            original_budget = prepare_distribution.MAX_FILE_BYTES
            try:
                prepare_distribution.MAX_FILE_BYTES = 8
                with self.assertRaisesRegex(ValueError, "per-file budget"):
                    prepare_distribution.prepare_distribution(root, "/probability/jupyterlite/")
            finally:
                prepare_distribution.MAX_FILE_BYTES = original_budget

            self.assertEqual(
                (root / "jupyter-lite.json").read_text(encoding="utf-8"),
                original_config,
            )
            self.assertTrue((root / "bundle.js.map").is_file())


if __name__ == "__main__":
    unittest.main()
