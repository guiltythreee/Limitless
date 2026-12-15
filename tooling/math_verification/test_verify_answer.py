import unittest
from verify_answer import compare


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


if __name__ == "__main__":
    unittest.main()
