# Local document ingestion

This is an authoring utility, not a publishing service. It converts one explicitly selected local document into a Markdown draft and a provenance sidecar. Both outputs stay in the chosen local output directory.

## Quick start

From the repository root, install the pinned converters:

```sh
python -m pip install -r tooling/document_ingestion/requirements.txt
python tooling/document_ingestion/convert_document.py \
  --input ./references/selected-source.pdf \
  --output-dir ./working/selected-source
```

For Docling support, also install `python -m pip install -r tooling/document_ingestion/requirements-docling.txt`. The `auto` engine selects Docling for PDF, DOCX, PPTX and XLSX. It selects MarkItDown for other supported formats. Choose `--engine docling` or `--engine markitdown` to override that selection.

For PDF OCR, `--ocr-mode tesseract` selects Docling's Tesseract CLI engine while retaining layout-region OCR. `--ocr-mode full-page` forces every page through Tesseract. The default `auto` leaves Docling's own OCR-engine selection unchanged; on the pinned CI environment that default selected RapidOCR and failed to load a legacy checkpoint under the installed PyTorch version. The real-corpus audit therefore selects Tesseract explicitly.

The output directory receives:

- `selected-source.md` — extracted Markdown.
- `selected-source.metadata.json` — source filename, SHA-256, byte count, selected engine, OCR mode/engine, output format and `review_required: true`.

Use `--overwrite` only when intentionally replacing an earlier extraction. The converter rejects output symlinks and refuses to overwrite the selected source itself.

## Provenance and safety contract

- The converter accepts a local file path, not a URL or remote source.
- It copies the selected source into a temporary local snapshot, hashes that snapshot, and passes that exact snapshot to the conversion engine.
- If the original source changes while the snapshot is created or converted, conversion fails before writing outputs.
- Temporary snapshots are removed after conversion.
- Markdown and metadata are staged before destination files are replaced.
- The converter does not upload documents, connect to Supabase, inspect Bookkeys IndexedDB, or read learner/account data.
- The metadata hash identifies the exact bytes supplied to Docling or MarkItDown. It is not a claim that the extraction is complete or correct.

## Review before authoring

Treat extracted Markdown as an unapproved draft. Before using it in a discipline-owned source module, review:

- mathematical notation, equations, symbols and derivations;
- tables, column alignment, units and numeric values;
- diagrams, figures, captions and OCR output;
- references, quotations, page context and copyright permissions;
- reading order, missing text, duplicated passages and extraction artifacts.

The conversion tool does not determine whether a source may legally be reproduced, whether an extracted passage is accurate, or whether it meets a course's academic scope. Keep the source's citation/provenance in the owning discipline's existing evidence records. Do not publish converted material automatically.

## Validation

- `python tooling/document_ingestion/test_convert_document.py` checks the local snapshot/provenance and output-safety contract.
- `python tooling/document_ingestion/test_docling_smoke.py` exercises Docling's structured HTML extraction and a generated local PDF through the actual file-conversion path.
- The Open-source Tooling Validation workflow also exercises MarkItDown on a local HTML file.

The PDF smoke fixture proves basic text extraction and source provenance only. It does not validate OCR, complex layouts, mathematical equation fidelity, scanned books, tables in arbitrary PDFs or citation correctness.

## Tracked real-PDF corpus audit

The opted-in heavyweight tooling workflow also runs:

```sh
python tooling/document_ingestion/audit_real_pdf_corpus.py --output-dir ./docling-corpus-review
```

The audit uses three existing WO200 PDFs (45-page lecture notes, a 12-page technical guide and a scan-labelled past-paper file). It verifies non-empty Docling Markdown and exact source SHA-256 provenance. The technical guide is also processed with CodeFormulaV2 formula enrichment; the scan-labelled past paper is processed once through Docling's automatic pipeline and once through explicitly forced full-page Tesseract CLI OCR. The report records the model revision, Tesseract version, source/output hashes, output sizes, paired math-expression counts, delimiter-token counts and explicit undecoded-formula/image placeholder counts. Delimiter tokens are not reported as equation counts. The output directory contains all review drafts and `docling-corpus-audit.json`.

This is an extraction/provenance/OCR execution smoke, not a quality score. Full-page OCR proves that the OCR path runs; it does not prove recognition accuracy. Equations, tables, diagrams, citations, reading order and layout still require human comparison against the source pages. Outputs remain review drafts and are not copied into course content.

## Explicit full-page OCR

For a scan-heavy PDF, use the existing converter with Docling's Tesseract CLI backend:

    python tooling/document_ingestion/convert_document.py --input ./references/scanned-source.pdf --output-dir ./working/scanned-source-ocr --engine docling --ocr-mode full-page

This mode requires Tesseract CLI and English trained data on PATH. It forces OCR over each page instead of relying only on automatic text-region detection. The provenance sidecar records `ocr_mode: full-page` and `ocr_engine: tesseract-cli`. Keep the automatic and OCR drafts side by side when comparing a source; OCR output remains unapproved and can contain recognition errors.

The opted-in real-corpus audit runs the scan-labelled WO200 past-paper PDF through both automatic extraction and forced full-page Tesseract OCR. It records the OCR engine version, source/output hashes, output sizes and basic Markdown structure diagnostics. This proves the OCR path runs, not that OCR or equation/layout extraction is accurate.

## Formula enrichment with CodeFormulaV2

For a technical PDF where mathematical formulas are embedded as page images, enable Docling's CodeFormulaV2 stage with an immutable Hugging Face model commit SHA:

    python tooling/document_ingestion/convert_document.py --input ./references/technical-guide.pdf --output-dir ./working/technical-guide-formulas --engine docling --formula-enrichment --formula-model-revision <40-character-model-commit-sha>

The model is `docling-project/CodeFormulaV2` (0.3B parameters, CDLA-Permissive-2.0). The converter refuses formula enrichment without a pinned 40-character lowercase commit SHA and records the repository/revision in the provenance sidecar. Formula output is a review draft, not a proof or a substitute for subject review.
