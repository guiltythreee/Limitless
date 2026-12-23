#!/usr/bin/env python3
"""Exercise Docling's local HTML and PDF-to-Markdown extraction paths."""
from __future__ import annotations

import hashlib
import json
import tempfile
from pathlib import Path

from docling.datamodel.base_models import InputFormat
from docling.document_converter import DocumentConverter

from convert_document import convert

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


def minimal_text_pdf() -> bytes:
    stream = (
        "BT /F1 16 Tf 72 720 Td (Limitless local PDF ingestion smoke) Tj "
        "0 -28 Td (Extracted text remains a review draft.) Tj ET"
    ).encode("ascii")
    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
        b"/Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        b"<< /Length " + str(len(stream)).encode("ascii") + b" >>\nstream\n" + stream + b"\nendstream",
    ]
    pdf = bytearray(b"%PDF-1.4\n")
    offsets = [0]
    for index, body in enumerate(objects, start=1):
        offsets.append(len(pdf))
        pdf.extend(f"{index} 0 obj\n".encode("ascii") + body + b"\nendobj\n")
    xref_offset = len(pdf)
    pdf.extend(f"xref\n0 {len(offsets)}\n".encode("ascii"))
    pdf.extend(b"0000000000 65535 f \n")
    for offset in offsets[1:]:
        pdf.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
    pdf.extend(
        f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode("ascii")
    )
    return bytes(pdf)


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

    with tempfile.TemporaryDirectory() as root:
        source = Path(root) / "source.pdf"
        output_dir = Path(root) / "converted"
        source.write_bytes(minimal_text_pdf())
        output, metadata_path = convert(source, output_dir, engine="docling")
        extracted = output.read_text(encoding="utf-8")
        metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        for expected in ("Limitless local PDF ingestion smoke", "Extracted text remains a review draft"):
            if expected not in extracted:
                raise AssertionError(f"Expected PDF text is missing: {expected!r}")
        if metadata["source_sha256"] != hashlib.sha256(source.read_bytes()).hexdigest():
            raise AssertionError("Provenance hash does not match the exact source PDF.")
        if metadata["engine"] != "docling" or not metadata["review_required"]:
            raise AssertionError("PDF conversion provenance is incomplete.")

    print(
        "Docling HTML/PDF conversion passed:",
        f"{len(markdown)} HTML Markdown characters,",
        f"{len(result.document.tables)} structured table(s),",
        "and local PDF provenance verification.",
    )


if __name__ == "__main__":
    main()
