import unittest
import tempfile
from pathlib import Path
from verify_answer import compare, parse_answer


class MathVerificationTests(unittest.TestCase):
    def test_equivalent_fraction(self):
        self.assertTrue(compare(r"\frac{2}{6}", r"\frac{1}{3}")["match"])

    def test_symbolic_latex_equivalence(self):
        self.assertTrue(compare(r"$2x+2x$", r"$4x$")["match"])

    def test_explicit_absolute_tolerance_fallback(self):
        result = compare("1/7", "0.1428", tolerance=0.0001)
        self.assertTrue(result["match"])
        self.assertEqual(result["method"], "sympy-absolute-tolerance")

    def test_wrong_answer_is_rejected(self):
        self.assertFalse(compare("1/3", "0.4", tolerance=0.000001)["match"])

    def test_empty_expression_is_rejected(self):
        with self.assertRaises(ValueError):
            compare("1", "   ")

    def test_python_code_like_answer_text_is_never_executed(self):
        with tempfile.TemporaryDirectory() as temporary:
            marker = Path(temporary) / "python-evaluation-ran"
            payload = f"__import__('pathlib').Path({str(marker)!r}).touch()"
            try:
                parse_answer(payload)
            except ValueError:
                # Unsupported non-mathematical input may be rejected outright.
                pass
            self.assertFalse(marker.exists(), "raw answer text must never execute as Python")


if __name__ == "__main__":
    unittest.main()
