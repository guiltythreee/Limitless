#!/usr/bin/env python3
"""Exercise Docling's local HTML-to-Markdown and table extraction path."""
from __future__ import annotations

from docling.datamodel.base_models import InputFormat
from docling.document_converter import DocumentConverter

HTML = """<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Limitless materials lab</title></head>
<body>
  <main>
    <h1>Materials lab notes</h1>
    <p>Record a sample and its measured hardness before reviewing the result.</p>
    <table>
      <thead><tr><th>Sample</th><th>Material</th><th>Hardness</th></tr></thead>
      <tbody><tr><td>A-01</td><td>Aluminium alloy</td><td>120 HV</td></tr></tbody>
    </table>
  </main>
</body>
</html>
"""


def main() -> None:
    result = DocumentConverter().convert_string(
        HTML, format=InputFormat.HTML, name="limitless-materials-lab"
    )
    if getattr(result.status, "value", str(result.status)).lower() != "success":
        raise AssertionError(f"Docling conversion did not succeed: {result.status}")

    markdown = result.document.export_to_markdown()
    for expected in ("Materials lab notes", "A-01", "Aluminium alloy", "120 HV"):
        if expected not in markdown:
            raise AssertionError(f"Expected extracted content is missing: {expected!r}")

    if not result.document.tables:
        raise AssertionError("Docling did not retain the source table as structured data.")

    print(
        "Docling HTML conversion passed:",
        f"{len(markdown)} Markdown characters,",
        f"{len(result.document.tables)} structured table(s).",
    )


if __name__ == "__main__":
    main()
