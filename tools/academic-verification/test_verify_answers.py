import unittest

from verify_answers import UnsafeExpression, safe_sympy_expression, verify_record


class MathVerificationTests(unittest.TestCase):
    def test_equivalent_fraction_and_expression(self):
        result = verify_record({
            "id": "fraction",
            "gold": "1/2",
            "candidate": "2/4",
            "expression": "1/2",
            "expected_expression": "2/4",
        })
        self.assertTrue(result["passed"])
        self.assertTrue(result["math_verify_match"])
        self.assertTrue(result["sympy_expression_match"])

    def test_wrong_candidate_fails(self):
        result = verify_record({
            "id": "wrong",
            "gold": "2",
            "candidate": "3",
            "expression": "1+1",
            "expected_expression": "2",
        })
        self.assertFalse(result["passed"])

    def test_rejects_attribute_access_and_imports(self):
        for expression in ("__import__('os')", "pi.__class__", "x[0]"):
            with self.subTest(expression=expression):
                with self.assertRaises(UnsafeExpression):
                    safe_sympy_expression(expression)


if __name__ == "__main__":
    unittest.main()
