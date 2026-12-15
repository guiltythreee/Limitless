import unittest
from pathlib import Path
from apply_operations import load_operations, local_base


class OpenRefineTests(unittest.TestCase):
    def test_recipe_only_normalises_title_whitespace(self):
        recipe = load_operations(Path(__file__).with_name("operations.json"))
        self.assertEqual(len(recipe), 1)
        self.assertEqual(recipe[0]["op"], "core/text-transform")
        self.assertEqual(recipe[0]["onError"], "keep-original")

    def test_remote_host_is_rejected(self):
        with self.assertRaises(ValueError):
            local_base("https://example.com")

    def test_loopback_is_allowed(self):
        self.assertEqual(local_base("http://127.0.0.1:3333/"), "http://127.0.0.1:3333")


if __name__ == "__main__":
    unittest.main()
