#!/usr/bin/env python3
"""Convert one explicitly selected local document to Markdown plus provenance metadata."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
from typing import Literal

Engine = Literal["auto", "docling", "markitdown"]


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def convert(source_path: Path, output_dir: Path, engine: Engine = "auto", overwrite: bool = False) -> tuple[Path, Path]:
    if source_path.is_symlink():
        raise ValueError("Symbolic-link inputs are not accepted; choose the exact local file.")
    source = source_path.expanduser().resolve(strict=True)
    if not source.is_file():
        raise ValueError("Input must be a regular local file.")
    destination = output_dir.expanduser().resolve()
    destination.mkdir(parents=True, exist_ok=True)
    selected = engine
    if selected == "auto":
        selected = "docling" if source.suffix.lower() in {".pdf", ".docx", ".pptx", ".xlsx"} else "markitdown"

    if selected == "docling":
        from docling.document_converter import DocumentConverter
        markdown = DocumentConverter().convert(str(source)).document.export_to_markdown()
    else:
        from markitdown import MarkItDown
        markdown = MarkItDown(enable_plugins=False).convert(str(source)).text_content

    output = (destination / f"{source.stem}.md").resolve()
    metadata_path = output.with_suffix(".metadata.json")
    if output.parent != destination:
        raise ValueError("Output path escaped the selected output directory.")
    if not overwrite and (output.exists() or metadata_path.exists()):
        raise FileExistsError(f"Output already exists: {output}; choose a new directory or pass --overwrite.")
    metadata = {
        "source_filename": source.name,
        "source_sha256": sha256_file(source),
        "source_bytes": source.stat().st_size,
        "engine": selected,
        "output_format": "markdown",
        "review_required": True,
    }
    output.write_text(markdown.rstrip() + "\n", encoding="utf-8")
    metadata_path.write_text(json.dumps(metadata, indent=2) + "\n", encoding="utf-8")
    return output, metadata_path


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", required=True, type=Path, help="Local source file; URLs are not accepted.")
    parser.add_argument("--output-dir", required=True, type=Path)
    parser.add_argument("--engine", choices=("auto", "docling", "markitdown"), default="auto")
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    try:
        markdown, metadata = convert(args.input, args.output_dir, args.engine, args.overwrite)
    except Exception as error:
        parser.exit(2, f"Conversion failed: {error}\n")
    print(f"Markdown: {markdown}\nProvenance: {metadata}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
