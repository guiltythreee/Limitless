# Bookkeys EPUB quality tools

Pinned tools: EPUBCheck 5.4.0 (EPUB conformance) and DAISY Ace 1.4.6 (EPUB accessibility).

## Local validation

Requirements: Java 17+, Node.js 22+, and the official EPUBCheck release distribution.

1. Download the EPUBCheck 5.4.0 distribution from https://github.com/w3c/epubcheck/releases/tag/v5.4.0 and extract it.
2. Install Ace: \`npm install --global @daisy/ace@1.4.6\`.
3. Set \`EPUBCHECK_JAR\` to the extracted \`epubcheck.jar\`.
4. Run \`tools/epub-quality/validate-epub.sh path/to/book.epub\`.

EPUBCheck is the conformance gate. Ace writes an accessibility report for review; a report is not a substitute for checking the actual reading experience. Do not rewrite imported EPUBs or Bookkeys progress while validating them.
