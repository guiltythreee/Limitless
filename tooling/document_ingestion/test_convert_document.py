import json
import sys
import tempfile
import types
import unittest
from pathlib import Path
from unittest.mock import patch

from convert_document import convert, sha256_file
from audit_real_pdf_corpus import markdown_diagnostics


class DocumentIngestionTests(unittest.TestCase):
    def markitdown_module(self, convert_callback=None):
        class FakeMarkItDown:
            def __init__(self, enable_plugins=False):
                self.enable_plugins = enable_plugins

            def convert(self, source):
                if convert_callback:
                    return types.SimpleNamespace(text_content=convert_callback(Path(source)))
                return types.SimpleNamespace(text_content="# Extracted local content")

        return types.SimpleNamespace(MarkItDown=FakeMarkItDown)

    def test_markdown_diagnostics_count_equations_not_delimiter_tokens(self):
        dollar = chr(36) * 2
        diagnostics = markdown_diagnostics(
            dollar + "x = 1" + dollar + "\n"
            + dollar + "y = 2" + dollar + "\n"
            + "\\(z = 3\\)\n"
            + "<!-- formula-not-decoded -->\n<!-- image -->"
        )
        self.assertEqual(diagnostics["math_expression_count"], 3)
        self.assertEqual(diagnostics["math_delimiter_count"], 6)
        self.assertEqual(diagnostics["formula_placeholder_count"], 1)
        self.assertEqual(diagnostics["image_placeholder_count"], 1)

    def test_sha256_is_stable_and_64_chars(self):
        with tempfile.TemporaryDirectory() as root:
            path = Path(root) / "notes.txt"
            path.write_text("A local source note.\n", encoding="utf-8")
            self.assertEqual(sha256_file(path), sha256_file(path))
            self.assertEqual(len(sha256_file(path)), 64)

    def test_conversion_records_hash_of_exact_local_snapshot(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            output_dir = Path(root) / "converted"
            source.write_text("Private author notes.", encoding="utf-8")

            def read_snapshot(snapshot):
                self.assertNotEqual(snapshot, source)
                self.assertEqual(snapshot.read_text(encoding="utf-8"), "Private author notes.")
                return "# Extracted local content"

            with patch.dict(sys.modules, {"markitdown": self.markitdown_module(read_snapshot)}):
                markdown, metadata_path = convert(source, output_dir)
            metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
            self.assertEqual(markdown.read_text(encoding="utf-8"), "# Extracted local content\n")
            self.assertEqual(metadata["source_sha256"], sha256_file(source))
            self.assertEqual(metadata["source_bytes"], source.stat().st_size)
            self.assertEqual(metadata["engine"], "markitdown")
            self.assertTrue(metadata["review_required"])
            self.assertEqual(metadata["ocr_mode"], "not-applicable")
            self.assertIsNone(metadata["ocr_engine"])

    def test_source_change_during_conversion_writes_no_outputs(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            output_dir = Path(root) / "converted"
            source.write_text("Original source.", encoding="utf-8")

            def mutate_original_during_conversion(snapshot):
                source.write_text("Changed during conversion.", encoding="utf-8")
                return snapshot.read_text(encoding="utf-8")

            with patch.dict(sys.modules, {"markitdown": self.markitdown_module(mutate_original_during_conversion)}):
                with self.assertRaisesRegex(RuntimeError, "Source changed during conversion"):
                    convert(source, output_dir)
            self.assertEqual(list(output_dir.iterdir()), [])

    def test_converter_cannot_overwrite_selected_markdown_source(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.md"
            source.write_text("# Original source", encoding="utf-8")
            with patch.dict(sys.modules, {"markitdown": self.markitdown_module()}):
                with self.assertRaisesRegex(ValueError, "overwrite the selected source"):
                    convert(source, Path(root), engine="markitdown", overwrite=True)
            self.assertEqual(source.read_text(encoding="utf-8"), "# Original source")

    def test_existing_outputs_require_explicit_overwrite(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            output_dir = Path(root) / "converted"
            output_dir.mkdir()
            source.write_text("Source.", encoding="utf-8")
            existing = output_dir / "notes.md"
            existing.write_text("Keep this.", encoding="utf-8")
            with patch.dict(sys.modules, {"markitdown": self.markitdown_module()}):
                with self.assertRaises(FileExistsError):
                    convert(source, output_dir)
            self.assertEqual(existing.read_text(encoding="utf-8"), "Keep this.")

    def test_symlink_output_is_rejected(self):
        with tempfile.TemporaryDirectory() as root:
            root_path = Path(root)
            source = root_path / "notes.txt"
            output_dir = root_path / "converted"
            outside = root_path / "outside.md"
            source.write_text("Source.", encoding="utf-8")
            output_dir.mkdir()
            outside.write_text("Do not touch.", encoding="utf-8")
            try:
                (output_dir / "notes.md").symlink_to(outside)
            except (OSError, NotImplementedError):
                self.skipTest("Symlinks are unavailable on this runner.")
            with patch.dict(sys.modules, {"markitdown": self.markitdown_module()}):
                with self.assertRaisesRegex(ValueError, "Symbolic-link outputs"):
                    convert(source, output_dir, overwrite=True)
            self.assertEqual(outside.read_text(encoding="utf-8"), "Do not touch.")

    def test_tesseract_ocr_requires_docling_pdf_input(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Tesseract OCR requires a PDF input"):
                convert(source, Path(root) / "converted", engine="markitdown", ocr_mode="tesseract")

    def test_tesseract_layout_ocr_is_explicitly_selected(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.pdf"
            source.write_bytes(b"pdf")
            captured = {}

            class FakePipelineOptions:
                def __init__(self, **kwargs):
                    self.kwargs = kwargs
                    self.ocr_options = None

            class FakeTesseractOptions:
                def __init__(self, **kwargs):
                    self.kwargs = kwargs

            class FakePdfFormatOption:
                def __init__(self, pipeline_options):
                    self.pipeline_options = pipeline_options

            class FakeDocumentConverter:
                def __init__(self, format_options):
                    captured["format_options"] = format_options

                def convert(self, _path):
                    return types.SimpleNamespace(
                        document=types.SimpleNamespace(
                            export_to_markdown=lambda: "# OCR draft"
                        )
                    )

            docling = types.ModuleType("docling")
            docling.__path__ = []
            datamodel = types.ModuleType("docling.datamodel")
            datamodel.__path__ = []
            base_models = types.ModuleType("docling.datamodel.base_models")
            base_models.InputFormat = types.SimpleNamespace(PDF="pdf")
            pipeline_options = types.ModuleType("docling.datamodel.pipeline_options")
            pipeline_options.PdfPipelineOptions = FakePipelineOptions
            pipeline_options.TesseractCliOcrOptions = FakeTesseractOptions
            pipeline_options.OcrMode = types.SimpleNamespace(FULL_PAGE="full_page")
            document_converter = types.ModuleType("docling.document_converter")
            document_converter.DocumentConverter = FakeDocumentConverter
            document_converter.PdfFormatOption = FakePdfFormatOption

            modules = {
                "docling": docling,
                "docling.datamodel": datamodel,
                "docling.datamodel.base_models": base_models,
                "docling.datamodel.pipeline_options": pipeline_options,
                "docling.document_converter": document_converter,
            }
            with patch.dict(sys.modules, modules):
                _, metadata_path = convert(
                    source, Path(root) / "converted", engine="docling",
                    ocr_mode="tesseract"
                )

            selected = captured["format_options"]["pdf"].pipeline_options
            self.assertTrue(selected.kwargs["do_ocr"])
            self.assertEqual(selected.ocr_options.kwargs, {"lang": ["eng"]})
            metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
            self.assertEqual(metadata["ocr_engine"], "tesseract-cli")
            self.assertEqual(metadata["ocr_mode"], "tesseract")

    def test_full_page_ocr_sets_docling_full_page_mode(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "scan.pdf"
            source.write_bytes(b"pdf")
            captured = {}

            class FakePipelineOptions:
                def __init__(self, **kwargs):
                    self.kwargs = kwargs
                    self.ocr_options = None

            class FakeTesseractOptions:
                def __init__(self, **kwargs):
                    self.kwargs = kwargs

            class FakePdfFormatOption:
                def __init__(self, pipeline_options):
                    self.pipeline_options = pipeline_options

            class FakeDocumentConverter:
                def __init__(self, format_options):
                    captured["format_options"] = format_options

                def convert(self, _path):
                    return types.SimpleNamespace(
                        document=types.SimpleNamespace(
                            export_to_markdown=lambda: "# OCR draft"
                        )
                    )

            docling_package = types.ModuleType("docling")
            docling_package.__path__ = []
            datamodel_package = types.ModuleType("docling.datamodel")
            datamodel_package.__path__ = []
            modules = {
                "docling": docling_package,
                "docling.datamodel": datamodel_package,
                "docling.datamodel.base_models": types.ModuleType("docling.datamodel.base_models"),
                "docling.datamodel.pipeline_options": types.ModuleType("docling.datamodel.pipeline_options"),
                "docling.document_converter": types.ModuleType("docling.document_converter"),
            }
            modules["docling.datamodel.base_models"].InputFormat = types.SimpleNamespace(PDF="pdf")
            options = modules["docling.datamodel.pipeline_options"]
            options.PdfPipelineOptions = FakePipelineOptions
            options.TesseractCliOcrOptions = FakeTesseractOptions
            options.OcrMode = types.SimpleNamespace(FULL_PAGE="full_page")
            modules["docling.document_converter"].DocumentConverter = FakeDocumentConverter
            modules["docling.document_converter"].PdfFormatOption = FakePdfFormatOption

            with patch.dict(sys.modules, modules):
                _, metadata_path = convert(
                    source, Path(root) / "converted", engine="docling",
                    ocr_mode="full-page"
                )

            selected = captured["format_options"]["pdf"].pipeline_options
            self.assertEqual(
                selected.ocr_options.kwargs,
                {"mode": "full_page", "lang": ["eng"]}
            )
            metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
            self.assertEqual(metadata["ocr_engine"], "tesseract-cli")
            self.assertEqual(metadata["ocr_mode"], "full-page")

    def test_tesseract_ocr_rejects_non_pdf_docling_input(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Tesseract OCR requires a PDF input"):
                convert(source, Path(root) / "converted", engine="docling", ocr_mode="tesseract")

    def test_full_page_ocr_requires_docling_pdf_input(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Tesseract OCR requires a PDF input"):
                convert(source, Path(root) / "converted", engine="markitdown", ocr_mode="full-page")

    def test_formula_enrichment_requires_pinned_model_revision(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.pdf"
            source.write_bytes(b"pdf")
            with self.assertRaisesRegex(ValueError, "pinned 40-character lowercase Hugging Face model commit SHA"):
                convert(source, Path(root) / "converted", engine="docling", formula_enrichment=True)

    def test_formula_model_revision_is_rejected_when_enrichment_is_disabled(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.pdf"
            source.write_bytes(b"pdf")
            with self.assertRaisesRegex(ValueError, "only valid when formula enrichment is enabled"):
                convert(
                    source, Path(root) / "converted", engine="docling",
                    formula_model_revision="a" * 40
                )

    def test_formula_enrichment_rejects_markitdown_inputs(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Formula enrichment requires a PDF input"):
                convert(
                    source, Path(root) / "converted", engine="markitdown",
                    formula_enrichment=True, formula_model_revision="a" * 40
                )

    def test_invalid_ocr_mode_is_rejected_before_conversion(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Unsupported OCR mode"):
                convert(source, Path(root) / "converted", ocr_mode="forced")

    def test_invalid_engine_is_rejected_before_conversion(self):
        with tempfile.TemporaryDirectory() as root:
            source = Path(root) / "notes.txt"
            source.write_text("Source.", encoding="utf-8")
            with self.assertRaisesRegex(ValueError, "Unsupported conversion engine"):
                convert(source, Path(root) / "converted", engine="other")


if __name__ == "__main__":
    unittest.main()
