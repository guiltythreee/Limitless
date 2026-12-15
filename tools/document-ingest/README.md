# Local document extraction

Two pinned extraction paths are provided.

## Fast conversion

\`\`\`sh
python -m venv .venv
# Activate it first
python -m pip install -r tools/document-ingest/requirements-markitdown.txt
python tools/document-ingest/convert.py ./lecture-notes.pdf --engine markitdown --output-dir ./staging/lecture-notes
\`\`\`

## Complex PDF layout, tables and formulas

\`\`\`sh
python -m pip install -r tools/document-ingest/requirements-docling.txt
python tools/document-ingest/convert.py ./research-paper.pdf --engine docling --output-dir ./staging/research-paper
\`\`\`

The tool writes Markdown and provenance JSON with the original file hash, converter/version, timestamp and mandatory review notes. It never writes to a course's authoritative directory. Preserve the original input and inspect page images whenever text extraction is incomplete or equations/diagrams are important.

MarkItDown and Docling run locally, but Docling can download model weights on first use and those model packages may carry separate licences. For confidential material, review installed model components and local network policy before processing.
