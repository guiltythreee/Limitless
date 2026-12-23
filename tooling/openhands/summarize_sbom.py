#!/usr/bin/env python3
"""Summarize SPDX package licenses and emit an unresolved-license review queue."""

from __future__ import annotations

import argparse
import json
import os
from collections import Counter
from pathlib import Path
from typing import Any

UNKNOWN_LICENSES = {None, "", "NONE", "NOASSERTION"}


def package_purl(package: dict[str, Any]) -> str | None:
    for reference in package.get("externalRefs") or []:
        if isinstance(reference, dict) and reference.get("referenceType") == "purl":
            return reference.get("referenceLocator")
    return None


def effective_license(package: dict[str, Any]) -> str:
    concluded = package.get("licenseConcluded")
    declared = package.get("licenseDeclared")
    if concluded not in UNKNOWN_LICENSES:
        return str(concluded)
    if declared not in UNKNOWN_LICENSES:
        return str(declared)
    return "NOASSERTION"


def summarize_sbom(sbom_path: Path, review_path: Path, image: str) -> dict[str, Any]:
    document = json.loads(sbom_path.read_text(encoding="utf-8"))
    spdx_version = document.get("spdxVersion")
    packages = document.get("packages")
    if not isinstance(spdx_version, str) or not spdx_version.startswith("SPDX-"):
        raise ValueError("SBOM does not declare a valid SPDX version")
    if not isinstance(packages, list) or not packages:
        raise ValueError("SBOM contains no package inventory")
    if not all(isinstance(package, dict) for package in packages):
        raise ValueError("SBOM package inventory contains an invalid record")

    license_counts: Counter[str] = Counter()
    unresolved: list[dict[str, Any]] = []
    for package in packages:
        license_value = effective_license(package)
        license_counts[license_value] += 1
        if license_value == "NOASSERTION":
            unresolved.append({
                "name": package.get("name"),
                "version": package.get("versionInfo"),
                "spdx_id": package.get("SPDXID"),
                "license_declared": package.get("licenseDeclared"),
                "license_concluded": package.get("licenseConcluded"),
                "purl": package_purl(package),
            })

    package_count = len(packages)
    known_count = package_count - len(unresolved)
    report = {
        "image": image,
        "spdx_version": spdx_version,
        "document_name": document.get("name"),
        "package_count": package_count,
        "packages_with_identified_license": known_count,
        "packages_with_unresolved_license": len(unresolved),
        "license_counts": dict(sorted(license_counts.items())),
        "unresolved_packages": unresolved,
    }
    review_path.parent.mkdir(parents=True, exist_ok=True)
    review_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        lines = [
            "### OpenHands Agent Canvas image SBOM",
            "",
            f"- Image: {image}",
            f"- SPDX version: {spdx_version}",
            f"- Packages inventoried: **{package_count}**",
            f"- Packages with an identified license: **{known_count}**",
            f"- Packages requiring license review: **{len(unresolved)}**",
            "",
            "| License expression | Packages |",
            "|---|---:|",
        ]
        lines.extend(f"| {license_name} | {count} |" for license_name, count in sorted(license_counts.items()))
        lines.extend([
            "",
            "Packages marked NOASSERTION are retained in the uploaded license-review JSON; they are not silently assigned a license.",
            "",
        ])
        with Path(summary_path).open("a", encoding="utf-8") as handle:
            handle.write("\n".join(lines))

    return report


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sbom", required=True, type=Path)
    parser.add_argument("--review-output", required=True, type=Path)
    parser.add_argument("--image", required=True)
    args = parser.parse_args()
    report = summarize_sbom(args.sbom, args.review_output, args.image)
    print(json.dumps({key: report[key] for key in (
        "image", "spdx_version", "package_count",
        "packages_with_identified_license", "packages_with_unresolved_license",
    )}, indent=2))


if __name__ == "__main__":
    main()
