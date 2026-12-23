#!/usr/bin/env python3
"""Run Docling against a small, tracked real-PDF corpus and retain review drafts."""
from __future__ import annotations

import argparse
import hashlib
import json
import re
from pathlib import Path

from convert_document import convert

REPO_ROOT = Path(__file__).resolve().parents[2]
FIXTURES = (
    {
        "path": "metallurgy/data/wo200/resources/wo200-notes-parts-0-6.pdf",
        "kind": "long-text-lecture-notes",
        "minimum_markdown_characters": 1000,
    },
    {
        "path": "metallurgy/data/wo200/resources/wo200-test1-bottom-up-guide.pdf",
        "kind": "structured-technical-guide",
        "minimum_markdown_characters": 300,
    },
    {
        "path": "metallurgy/data/wo200/resources/wo200-past-papers-scan.pdf",
        "kind": "scan-labelled-past-paper",
        "minimum_markdown_characters": 50,
    },
)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True, type=Path)
    args = parser.parse_args()
    output_dir = args.output_dir.expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    records = []
    for fixture in FIXTURES:
        relative = fixture["path"]
        source = REPO_ROOT / relative
        if not source.is_file():
            raise FileNotFoundError(f"Tracked corpus fixture is missing: {relative}")
        output, metadata_path = convert(source, output_dir, engine="docling", overwrite=True)
        markdown = output.read_text(encoding="utf-8")
        metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        source_hash = sha256_file(source)
        if len(markdown.strip()) < fixture["minimum_markdown_characters"]:
            raise AssertionError(
                f"Docling extraction for {relative} produced only {len(markdown.strip())} Markdown characters."
            )
        if metadata.get("source_sha256") != source_hash:
            raise AssertionError(f"Source provenance mismatch for {relative}")
        if metadata.get("engine") != "docling" or metadata.get("review_required") is not True:
            raise AssertionError(f"Review/provenance metadata is incomplete for {relative}")

        records.append({
            "source": relative,
            "source_kind": fixture["kind"],
            "source_bytes": source.stat().st_size,
            "source_sha256": source_hash,
            "markdown_file": output.name,
            "markdown_characters": len(markdown),
            "markdown_sha256": sha256_file(output),
            "markdown_heading_count": len(re.findall(r"(?m)^#{1,6}\s+", markdown)),
            "markdown_table_separator_count": len(re.findall(r"(?m)^\s*\|?\s*:?-{3,}", markdown)),
            "review_required": metadata["review_required"],
            "review_status": "not-reviewed",
        })

    report = {
        "schema_version": 1,
        "tool": "Docling",
        "purpose": "Real-input extraction smoke and provenance audit; not an accuracy certification.",
        "records": records,
        "limitations": [
            "Non-empty extraction does not prove OCR, equation, table, diagram, citation or layout fidelity.",
            "The scan-labelled past-paper fixture may contain a native text layer; this audit does not claim OCR was exercised.",
            "All Markdown remains an unapproved local review draft and is never published into course sources.",
        ],
    }
    report_path = output_dir / "docling-corpus-audit.json"
    report_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
