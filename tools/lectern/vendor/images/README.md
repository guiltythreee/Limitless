These viewer resources are copied unchanged from Mozilla PDF.js v4.10.38 (`web/images/`, tag commit `f9bea397f817100a186d0ced2aa3d4b85813b637`). They are the exact local image references used by `../pdf_viewer.css`. The files remain under the Apache License 2.0; see `../pdfjs.LICENSE.txt`.

The Lectern regression test pins both the main and worker bundles to v4.10.38 and verifies that the complete set of 16 local image references in `pdf_viewer.css` resolves to files in this directory.

Ownership boundary: this directory contains static viewer resources only. Lectern continues to own user PDFs, annotations and reading progress in its existing local storage; these vendored images do not introduce another data or runtime owner.
