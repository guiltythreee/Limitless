#!/usr/bin/env python3
"""Convert one explicitly selected local document to Markdown plus provenance metadata."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import tempfile
from pathlib import Path
from typing import Literal

Engine = Literal["auto", "docling", "markitdown"]


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _snapshot_source(source: Path, snapshot: Path) -> tuple[str, int]:
    digest = hashlib.sha256()
    size = 0
    with source.open("rb") as original, snapshot.open("wb") as copy:
        for chunk in iter(lambda: original.read(1024 * 1024), b""):
            copy.write(chunk)
            digest.update(chunk)
            size += len(chunk)
        copy.flush()
        os.fsync(copy.fileno())
    return digest.hexdigest(), size


def _stage_text(destination: Path, target_name: str, content: str) -> Path:
    descriptor, temporary_name = tempfile.mkstemp(
        prefix=f".{target_name}.", suffix=".tmp", dir=destination
    )
    temporary = Path(temporary_name)
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8", newline="\n") as stream:
            stream.write(content)
            stream.flush()
            os.fsync(stream.fileno())
    except Exception:
        temporary.unlink(missing_ok=True)
        raise
    return temporary


def convert(source_path: Path, output_dir: Path, engine: Engine = "auto", overwrite: bool = False) -> tuple[Path, Path]:
    if engine not in {"auto", "docling", "markitdown"}:
        raise ValueError(f"Unsupported conversion engine: {engine}")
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

    output = destination / f"{source.stem}.md"
    metadata_path = output.with_suffix(".metadata.json")
    for target in (output, metadata_path):
        if target.is_symlink():
            raise ValueError(f"Symbolic-link outputs are not accepted: {target}")
        if target.exists() and not target.is_file():
            raise ValueError(f"Output target must be a regular file: {target}")
        if target.resolve(strict=False) == source:
            raise ValueError("Output path would overwrite the selected source file.")
    if not overwrite and (output.exists() or metadata_path.exists()):
        raise FileExistsError(f"Output already exists: {output}; choose a new directory or pass --overwrite.")

    # Convert an immutable local snapshot so the provenance hash always describes
    # the exact bytes passed to Docling/MarkItDown, not a later read of the source.
    with tempfile.TemporaryDirectory(prefix=".limitless-ingest-", dir=destination) as temporary_dir:
        snapshot = Path(temporary_dir) / source.name
        source_sha256, source_bytes = _snapshot_source(source, snapshot)
        if sha256_file(source) != source_sha256:
            raise RuntimeError("Source changed while creating the conversion snapshot; no output was written.")

        if selected == "docling":
            from docling.document_converter import DocumentConverter
            markdown = DocumentConverter().convert(str(snapshot)).document.export_to_markdown()
        else:
            from markitdown import MarkItDown
            markdown = MarkItDown(enable_plugins=False).convert(str(snapshot)).text_content

        if not isinstance(markdown, str) or not markdown.strip():
            raise ValueError("The selected converter produced no Markdown content.")
        if sha256_file(source) != source_sha256:
            raise RuntimeError("Source changed during conversion; no output was written.")

    metadata = {
        "source_filename": source.name,
        "source_sha256": source_sha256,
        "source_bytes": source_bytes,
        "engine": selected,
        "output_format": "markdown",
        "review_required": True,
    }
    staged: list[Path] = []
    try:
        staged_markdown = _stage_text(destination, output.name, markdown.rstrip() + "\n")
        staged.append(staged_markdown)
        staged_metadata = _stage_text(
            destination, metadata_path.name, json.dumps(metadata, indent=2) + "\n"
        )
        staged.append(staged_metadata)
        os.replace(staged_markdown, output)
        os.replace(staged_metadata, metadata_path)
    finally:
        for temporary in staged:
            temporary.unlink(missing_ok=True)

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
