import unittest
from verify_answer import compare


class MathVerificationTests(unittest.TestCase):
    def test_equivalent_fraction(self):
        self.assertTrue(compare(r"\\frac{2}{6}", r"\\frac{1}{3}")["match"])

    def test_symbolic_equivalence(self):
        self.assertTrue(compare("2*x + 2*x", "4*x")["match"])

    def test_numeric_tolerance(self):
        result = compare("1/3", "0.333333", tolerance=0.000001)
        self.assertTrue(result["match"])
        self.assertEqual(result["method"], "sympy-absolute-tolerance")

    def test_wrong_answer(self):
        self.assertFalse(compare("1/3", "0.4", tolerance=0.000001)["match"])

    def test_empty_expression_is_rejected(self):
        with self.assertRaises(ValueError):
            compare("1", "   ")


if __name__ == "__main__":
    unittest.main()
