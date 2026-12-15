import tempfile
import unittest
from pathlib import Path
from convert_document import sha256_file


class DocumentIngestionTests(unittest.TestCase):
    def test_sha256_is_stable_and_64_chars(self):
        with tempfile.TemporaryDirectory() as root:
            path = Path(root) / "notes.txt"
            path.write_text("A local source note.\n", encoding="utf-8")
            self.assertEqual(sha256_file(path), sha256_file(path))
            self.assertEqual(len(sha256_file(path)), 64)


if __name__ == "__main__":
    unittest.main()
