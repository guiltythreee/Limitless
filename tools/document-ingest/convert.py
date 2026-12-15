#!/usr/bin/env python3
"""Convert local source documents to Markdown plus reproducible provenance metadata."""
from __future__ import annotations

import argparse
import hashlib
import json
import sys
from datetime import datetime, timezone
from importlib.metadata import version
from pathlib import Path


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def extract_markdown(source: Path, engine: str) -> tuple[str, str]:
    if engine == "markitdown":
        try:
            from markitdown import MarkItDown
        except ImportError as exc:
            raise RuntimeError("Install tools/document-ingest/requirements-markitdown.txt first.") from exc
        result = MarkItDown().convert(str(source))
        return result.text_content, version("markitdown")

    if engine == "docling":
        try:
            from docling.document_converter import DocumentConverter
        except ImportError as exc:
            raise RuntimeError("Install tools/document-ingest/requirements-docling.txt first.") from exc
        result = DocumentConverter().convert(str(source))
        return result.document.export_to_markdown(), version("docling")

    raise ValueError(f"unsupported engine: {engine}")


def convert(source: Path, output_dir: Path, engine: str, overwrite: bool = False) -> tuple[Path, Path]:
    source = source.expanduser().resolve(strict=True)
    if not source.is_file():
        raise ValueError(f"input is not a file: {source}")
    output_dir = output_dir.expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)

    markdown_path = output_dir / f"{source.stem}.md"
    metadata_path = output_dir / f"{source.stem}.provenance.json"
    if not overwrite and (markdown_path.exists() or metadata_path.exists()):
        raise FileExistsError("output already exists; pass --overwrite only after backing up the previous extraction")

    markdown, engine_version = extract_markdown(source, engine)
    if not markdown.strip():
        raise RuntimeError("the selected converter returned empty text; inspect the source pages manually")

    metadata = {
        "source_name": source.name,
        "source_sha256": sha256_file(source),
        "source_bytes": source.stat().st_size,
        "engine": engine,
        "engine_version": engine_version,
        "created_at": datetime.now(timezone.utc).isoformat(),
        "markdown_file": markdown_path.name,
        "review_required": True,
        "review_notes": [
            "Verify equations and mathematical notation.",
            "Inspect figures, tables, captions and page/slide locators.",
            "Do not treat extraction as approval to publish or as a replacement for the original source."
        ]
    }
    markdown_path.write_text(markdown.rstrip() + "\n", encoding="utf-8")
    metadata_path.write_text(json.dumps(metadata, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return markdown_path, metadata_path


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("--engine", choices=("markitdown", "docling"), default="markitdown")
    parser.add_argument("--output-dir", type=Path, default=Path("extracted"))
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    try:
        markdown_path, metadata_path = convert(args.input, args.output_dir, args.engine, args.overwrite)
    except Exception as exc:
        print(f"conversion failed: {exc}", file=sys.stderr)
        return 1
    print(f"Markdown: {markdown_path}")
    print(f"Provenance: {metadata_path}")
    print("Review extracted equations, tables, figures and source locators before authoring.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
