#!/usr/bin/env bash
set -euo pipefail
if [[ $# -lt 1 ]]; then
  echo "Usage: $0 path/to/book.epub" >&2
  exit 2
fi
EPUB="$1"
EPUBCHECK_JAR="${EPUBCHECK_JAR:-}"
REPORT_DIR="${EPUB_REPORT_DIR:-artifacts/epub-quality}"
if [[ ! -f "$EPUB" ]]; then
  echo "EPUB file not found: $EPUB" >&2
  exit 2
fi
if [[ -z "$EPUBCHECK_JAR" || ! -f "$EPUBCHECK_JAR" ]]; then
  echo "Set EPUBCHECK_JAR to the extracted EPUBCheck 5.4.0 epubcheck.jar." >&2
  exit 2
fi
if ! command -v ace >/dev/null 2>&1; then
  echo "Install @daisy/ace@1.4.6 globally or run its ace executable first." >&2
  exit 2
fi
mkdir -p "$REPORT_DIR"
java -jar "$EPUBCHECK_JAR" "$EPUB"
ace --force --outdir "$REPORT_DIR/ace" "$EPUB"
echo "EPUBCheck passed. DAISY Ace report: $REPORT_DIR/ace"
