from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from summarize_sbom import summarize_sbom


class SummarizeSbomTests(unittest.TestCase):
    def test_counts_identified_licenses_and_writes_unresolved_review_queue(self) -> None:
        document = {
            "spdxVersion": "SPDX-2.3",
            "name": "openhands-agent-canvas",
            "packages": [
                {
                    "name": "lib-mit",
                    "versionInfo": "1.0.0",
                    "SPDXID": "SPDXRef-lib-mit",
                    "licenseDeclared": "MIT",
                    "licenseConcluded": "NOASSERTION",
                },
                {
                    "name": "lib-apache",
                    "versionInfo": "2.0.0",
                    "SPDXID": "SPDXRef-lib-apache",
                    "licenseDeclared": "NOASSERTION",
                    "licenseConcluded": "Apache-2.0",
                },
                {
                    "name": "lib-unknown",
                    "versionInfo": "3.0.0",
                    "SPDXID": "SPDXRef-lib-unknown",
                    "licenseDeclared": "NOASSERTION",
                    "licenseConcluded": "NOASSERTION",
                    "externalRefs": [
                        {"referenceType": "purl", "referenceLocator": "pkg:pypi/lib-unknown@3.0.0"}
                    ],
                },
                {
                    "name": "lib-unknown-no-purl",
                    "versionInfo": "4.0.0",
                    "SPDXID": "SPDXRef-lib-unknown-no-purl",
                    "licenseDeclared": "NOASSERTION",
                    "licenseConcluded": "NOASSERTION",
                },
            ],
        }
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            sbom = root / "image.spdx.json"
            review = root / "review" / "licenses.json"
            sbom.write_text(json.dumps(document), encoding="utf-8")

            report = summarize_sbom(sbom, review, "ghcr.io/openhands/agent-canvas:1.54.0")

            self.assertEqual(report["package_count"], 4)
            self.assertEqual(report["packages_with_identified_license"], 2)
            self.assertEqual(report["packages_with_unresolved_license"], 2)
            self.assertEqual(report["license_counts"], {
                "Apache-2.0": 1,
                "MIT": 1,
                "NOASSERTION": 2,
            })
            saved = json.loads(review.read_text(encoding="utf-8"))
            self.assertEqual(saved["unresolved_packages"][0]["name"], "lib-unknown")
            self.assertEqual(
                saved["unresolved_packages"][0]["purl"],
                "pkg:pypi/lib-unknown@3.0.0",
            )
            self.assertIsNone(saved["unresolved_packages"][1]["purl"])

    def test_rejects_missing_spdx_version(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            sbom = root / "invalid.json"
            sbom.write_text(json.dumps({"packages": [{"name": "x"}]}), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "SPDX version"):
                summarize_sbom(sbom, root / "review.json", "image:tag")

    def test_rejects_malformed_package_records(self) -> None:
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            sbom = root / "invalid.json"
            sbom.write_text(json.dumps({"spdxVersion": "SPDX-2.3", "packages": ["not-a-package"]}), encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "invalid record"):
                summarize_sbom(sbom, root / "review.json", "image:tag")


if __name__ == "__main__":
    unittest.main()
