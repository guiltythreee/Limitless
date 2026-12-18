# Open-source tooling for Limitless

This is an isolated toolbelt around Limitless's existing systems. It does not replace the Content Engine, Studies registrations, learning player, Supabase persistence or Cloudflare Worker.

## Quick starts

- Mathematical answer check: install `tooling/math_verification/requirements.txt`, then run `python tooling/math_verification/verify_answer.py --gold '\\frac{1}{3}' --candidate '0.333333' --tolerance 0.000001`. For a batch of stable question IDs, use `python tooling/math_verification/validate_manifest.py --manifest ./math-answer-checks.json --output ./math-answer-check-report.json`; see `tooling/math_verification/README.md` for the manifest contract.
- Document conversion: install `tooling/document_ingestion/requirements.txt`, then run `python tooling/document_ingestion/convert_document.py --input ./notes.pdf --output-dir ./converted`. The default engine selects Docling for PDF/DOCX/PPTX/XLSX, MarkItDown for other supported documents. See `tooling/document_ingestion/README.md` for the provenance, local-only and review contract.
- OpenRefine: start OpenRefine 3.10.0 locally, import a **copy** of the CSV/TSV, review the recipe and run `python tooling/openrefine/apply_operations.py --project-id PROJECT_ID`.
- Browser Python lab: serve the repository root locally with `python -m http.server 4173` and open `/tooling/labs/pyodide/index.html`.
- JupyterLite: install `tooling/labs/jupyterlite/requirements.txt`, then build the notebook bundle using the command in the adoption guide.
- JSXGraph: open `/tooling/labs/jsxgraph/index.html` from the same local server.
- Manim: install its pinned requirements and native Cairo/Pango/FFmpeg dependencies, then follow `tooling/labs/manim/README.md`.
- EPUB: validate one selected local EPUB using the command in `tooling/epub/README.md`.
- OpenHands: start the isolated Agent Canvas Docker workbench with `tooling/openhands/start-openhands.ps1` (Windows) or `bash tooling/openhands/start-openhands.sh` (macOS/Linux); see `tooling/openhands/README.md` for snapshot and patch-export boundaries.

## Data-handling boundary

The document converter and EPUB validator accept explicit local file paths. OpenRefine is restricted to loopback HTTP and a reviewed recipe. Pyodide runs a fixed experiment in a Web Worker. None of these wrappers uploads private documents, user books, reading positions, annotations, learner progress or account data.

Generated Markdown is an extraction draft, not approved academic content. Inspect equations, tables, diagrams, units, references, OCR and layout before putting it into a course source directory. Math answer comparison supplements domain review; it does not prove a question is correct or well-posed.
