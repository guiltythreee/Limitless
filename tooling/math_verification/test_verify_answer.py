import unittest
import tempfile
from pathlib import Path
from verify_answer import compare, parse_answer, reject_unit_bearing_answers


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


    def test_percentages_are_compared_as_the_same_dimensionless_value(self):
        self.assertTrue(compare("50%", "0.5")["match"])

    def test_sign_error_is_rejected(self):
        self.assertFalse(compare("1/3", "-1/3")["match"])

    def test_near_miss_outside_explicit_tolerance_is_rejected(self):
        result = compare("1/3", "0.3335", tolerance=0.0001)
        self.assertFalse(result["match"])

    def test_tolerance_is_absolute_not_relative(self):
        result = compare("1000000", "1000000.5", tolerance=0.1)
        self.assertFalse(result["match"])

    def test_multiple_alternative_answers_are_not_accepted_as_a_single_answer(self):
        result = compare("2", "2 or 3")
        self.assertFalse(result["match"])

    def test_unit_bearing_pairs_fail_closed_for_subject_review(self):
        pairs = [
            ("10 cm", "10 m"),
            (r"$10\,\mathrm{cm}$", r"$10\,\mathrm{m}$"),
            ("5 kilograms", "5 grams"),
            ("10 m/s", "10 km/h"),
        ]
        for gold, candidate in pairs:
            with self.subTest(gold=gold, candidate=candidate):
                with self.assertRaisesRegex(ValueError, "does not perform dimensional analysis"):
                    compare(gold, candidate)

    def test_solution_chain_vs_final_scalar_fails_closed(self):
        # The combined extraction configuration can extract the final scalar
        # from a chain and accept that fragment. Reject the ambiguous shape.
        with self.assertRaisesRegex(ValueError, "matching scalar fragment"):
            compare("a+2z = 2z + a = 101", "101")

    def test_multi_equality_systems_fail_closed_in_either_position(self):
        pairs = [
            ("x=1, y=2", "x=1, y=2"),
            ("3x+4y=14", "3x+4y=14, x=1"),
        ]
        for gold, candidate in pairs:
            with self.subTest(gold=gold, candidate=candidate):
                with self.assertRaisesRegex(ValueError, "Multi-equality chains or systems"):
                    compare(gold, candidate)

    def test_equivalent_finite_sets_are_accepted(self):
        self.assertTrue(compare(r"${1,3} \cup {2,4}$", r"${1,2,3,4}$")["match"])


    def test_latex_math_operator_names_are_not_mistaken_for_units(self):
        reject_unit_bearing_answers(r"$\mathrm{max}(1,2)$", r"$\mathrm{min}(1,2)$")


if __name__ == "__main__":
    unittest.main()
