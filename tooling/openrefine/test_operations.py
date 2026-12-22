import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from apply_operations import load_operations, local_base, request_json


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

    def test_remote_redirect_is_not_followed(self):
        class TargetHandler(BaseHTTPRequestHandler):
            def do_GET(self):
                self.server.request_count += 1
                self.send_response(200)
                self.send_header("Content-Length", "2")
                self.end_headers()
                self.wfile.write(b"{}")

            def log_message(self, *args):
                pass

        class RedirectHandler(BaseHTTPRequestHandler):
            def do_GET(self):
                self.server.request_count += 1
                self.send_response(302)
                self.send_header("Location", self.server.redirect_target)
                self.send_header("Content-Length", "0")
                self.end_headers()

            def log_message(self, *args):
                pass

        target = ThreadingHTTPServer(("127.0.0.1", 0), TargetHandler)
        redirect = ThreadingHTTPServer(("127.0.0.1", 0), RedirectHandler)
        target.request_count = 0
        redirect.request_count = 0
        redirect.redirect_target = f"http://127.0.0.1:{target.server_port}/redirect-target"
        threads = [Thread(target=server.serve_forever, daemon=True) for server in (target, redirect)]
        for thread in threads:
            thread.start()
        try:
            with self.assertRaises(RuntimeError) as error:
                request_json(f"http://127.0.0.1:{redirect.server_port}/token")
            self.assertIn("302", str(error.exception))
            self.assertEqual(redirect.request_count, 1)
            self.assertEqual(target.request_count, 0, "the redirect destination must never be contacted")
        finally:
            for server in (redirect, target):
                server.shutdown()
                server.server_close()
            for thread in threads:
                thread.join(timeout=2)


if __name__ == "__main__":
    unittest.main()
