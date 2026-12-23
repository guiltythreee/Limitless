#!/usr/bin/env python3
"""Run Docling against tracked real PDFs and retain Tesseract layout/full-page OCR review drafts."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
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


def markdown_diagnostics(markdown: str) -> dict[str, int]:
    lines = markdown.splitlines()
    math_expressions = (
        re.findall(r"\$\$.*?\$\$", markdown, flags=re.DOTALL)
        + re.findall(r"\\\(.*?\\\)", markdown, flags=re.DOTALL)
        + re.findall(r"\\\[.*?\\\]", markdown, flags=re.DOTALL)
    )
    return {
        "heading_count": sum(1 for line in lines if line.startswith("#") and len(line.lstrip("#")) > 0),
        "table_separator_count": sum(1 for line in lines if line.strip().startswith("|") and "---" in line),
        "math_expression_count": len(math_expressions),
        "math_delimiter_count": len(re.findall(r"\$\$|\\\(|\\\)|\\\[|\\\]", markdown)),
        "formula_placeholder_count": markdown.count("<!-- formula-not-decoded -->"),
        "image_placeholder_count": markdown.count("<!-- image -->"),
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", required=True, type=Path)
    args = parser.parse_args()
    output_dir = args.output_dir.expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    tesseract = shutil.which("tesseract")
    if not tesseract:
        raise RuntimeError("Tesseract CLI is required for the full-page OCR corpus audit.")
    tesseract_version = subprocess.run(
        [tesseract, "--version"], check=True, capture_output=True, text=True
    ).stdout.splitlines()[0]
    formula_revision = os.environ.get("DOC_FORMULA_MODEL_REVISION", "")
    if len(formula_revision) != 40 or any(ch not in "0123456789abcdef" for ch in formula_revision):
        raise RuntimeError("DOC_FORMULA_MODEL_REVISION must be a pinned 40-character lowercase Hugging Face commit SHA.")

    records = []
    for fixture in FIXTURES:
        relative = fixture["path"]
        source = REPO_ROOT / relative
        if not source.is_file():
            raise FileNotFoundError(f"Tracked corpus fixture is missing: {relative}")

        layout_output, layout_metadata_path = convert(
            source, output_dir / "tesseract-layout", engine="docling", overwrite=True, ocr_mode="tesseract"
        )
        layout_markdown = layout_output.read_text(encoding="utf-8")
        layout_metadata = json.loads(layout_metadata_path.read_text(encoding="utf-8"))
        source_hash = sha256_file(source)
        if len(layout_markdown.strip()) < fixture["minimum_markdown_characters"]:
            raise AssertionError(
                f"Docling Tesseract layout OCR for {relative} produced only {len(layout_markdown.strip())} Markdown characters."
            )
        if layout_metadata.get("source_sha256") != source_hash:
            raise AssertionError(f"Source provenance mismatch for {relative}")
        if layout_metadata.get("engine") != "docling" or layout_metadata.get("review_required") is not True:
            raise AssertionError(f"Review/provenance metadata is incomplete for {relative}")

        record = {
            "source": relative,
            "source_kind": fixture["kind"],
            "source_bytes": source.stat().st_size,
            "source_sha256": source_hash,
            "layout_ocr_markdown_file": layout_output.relative_to(output_dir).as_posix(),
            "layout_ocr_markdown_characters": len(layout_markdown),
            "layout_ocr_markdown_sha256": sha256_file(layout_output),
            "layout_ocr_mode": layout_metadata.get("ocr_mode"),
            "layout_ocr_engine": layout_metadata.get("ocr_engine"),
            **markdown_diagnostics(layout_markdown),
            "review_required": layout_metadata["review_required"],
            "review_status": "not-reviewed",
        }

        if fixture["kind"] == "structured-technical-guide":
            formula_output, formula_metadata_path = convert(
                source,
                output_dir / "formula-enriched",
                engine="docling",
                overwrite=True,
                formula_enrichment=True,
                formula_model_revision=formula_revision,
                ocr_mode="tesseract",
            )
            formula_markdown = formula_output.read_text(encoding="utf-8")
            formula_metadata = json.loads(formula_metadata_path.read_text(encoding="utf-8"))
            if len(formula_markdown.strip()) < fixture["minimum_markdown_characters"]:
                raise AssertionError(f"CodeFormulaV2 extraction for {relative} produced an unexpectedly short Markdown draft.")
            if formula_metadata.get("formula_enrichment") is not True:
                raise AssertionError("Docling did not record formula enrichment as enabled.")
            if formula_metadata.get("formula_model_repo") != "docling-project/CodeFormulaV2":
                raise AssertionError("Unexpected formula model repository in conversion metadata.")
            if formula_metadata.get("formula_model_revision") != formula_revision:
                raise AssertionError("Formula model revision in conversion metadata does not match the pinned input.")
            record.update({
                "formula_enriched_markdown_file": formula_output.relative_to(output_dir).as_posix(),
                "formula_enriched_markdown_characters": len(formula_markdown),
                "formula_enriched_markdown_sha256": sha256_file(formula_output),
                "formula_model_repo": formula_metadata["formula_model_repo"],
                "formula_model_revision": formula_metadata["formula_model_revision"],
                "formula_enriched_math_expression_count": markdown_diagnostics(formula_markdown)["math_expression_count"],
            })

        if fixture["kind"] == "scan-labelled-past-paper":
            ocr_output, ocr_metadata_path = convert(
                source,
                output_dir / "full-page-ocr",
                engine="docling",
                overwrite=True,
                ocr_mode="full-page",
            )
            ocr_markdown = ocr_output.read_text(encoding="utf-8")
            ocr_metadata = json.loads(ocr_metadata_path.read_text(encoding="utf-8"))
            if len(ocr_markdown.strip()) < fixture["minimum_markdown_characters"]:
                raise AssertionError(
                    f"Full-page Tesseract OCR for {relative} produced only {len(ocr_markdown.strip())} Markdown characters."
                )
            if ocr_metadata.get("ocr_mode") != "full-page" or ocr_metadata.get("ocr_engine") != "tesseract-cli":
                raise AssertionError("Full-page OCR metadata does not identify the selected Tesseract CLI engine.")
            if ocr_metadata.get("source_sha256") != source_hash or ocr_metadata.get("review_required") is not True:
                raise AssertionError("Full-page OCR provenance/review metadata is incomplete.")
            record.update({
                "full_page_ocr_markdown_file": ocr_output.relative_to(output_dir).as_posix(),
                "full_page_ocr_characters": len(ocr_markdown),
                "full_page_ocr_sha256": sha256_file(ocr_output),
                "full_page_ocr_engine": ocr_metadata["ocr_engine"],
                "full_page_ocr_mode": ocr_metadata["ocr_mode"],
                "ocr_output_delta_characters": len(ocr_markdown) - len(layout_markdown),
            })

        records.append(record)

    report = {
        "schema_version": 1,
        "tool": "Docling",
        "purpose": "Real-input extraction with explicit Tesseract layout OCR, forced full-page OCR and provenance audit; not an accuracy certification.",
        "ocr_engine_version": tesseract_version,
        "formula_model": {
            "repository": "docling-project/CodeFormulaV2",
            "revision": formula_revision,
            "license": "CDLA-Permissive-2.0",
            "parameter_count": "0.3B",
        },
        "records": records,
        "limitations": [
            "The scan-labelled past-paper fixture is converted once with Tesseract layout-region OCR and once with forced full-page Tesseract OCR; compare both drafts to the original pages before judging recognition quality.",
            "CodeFormulaV2 produces formula-recognition drafts; model output still requires comparison against the original equation glyphs and notation. A non-empty LaTeX result is not a correctness proof.",
            "Non-empty OCR output and character-count differences do not certify character accuracy or reading order.",
            "Non-empty extraction does not prove table, diagram, citation or layout fidelity.",
            "All Markdown remains an unapproved local review draft and is never published into course sources.",
        ],
    }
    report_path = output_dir / "docling-corpus-audit.json"
    report_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
