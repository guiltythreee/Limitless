#!/usr/bin/env python3
"""Apply a reviewed OpenRefine JSON recipe to a local loopback project only."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode, urlparse
from urllib.request import HTTPRedirectHandler, Request, build_opener


def local_base(value: str) -> str:
    parsed = urlparse(value)
    if parsed.scheme != "http" or parsed.hostname not in {"127.0.0.1", "localhost", "::1"}:
        raise ValueError("OpenRefine must be served over HTTP on localhost; remote hosts are blocked.")
    if parsed.username or parsed.password:
        raise ValueError("Credentials in the OpenRefine URL are not accepted.")
    return value.rstrip("/")


def load_operations(path: Path) -> list[dict]:
    operations = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(operations, list) or not operations:
        raise ValueError("The operations file must contain a non-empty JSON array.")
    if any(not isinstance(item, dict) or not isinstance(item.get("op"), str) for item in operations):
        raise ValueError("Every operation must be a JSON object with an op name.")
    return operations


class NoRedirectHandler(HTTPRedirectHandler):
    """Keep the wrapper's network boundary on the explicitly selected loopback service."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def request_json(url: str, data: bytes | None = None) -> dict:
    headers = {"Accept": "application/json"}
    if data is not None:
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    request = Request(url, data=data, headers=headers, method="POST" if data is not None else "GET")
    try:
        with build_opener(NoRedirectHandler()).open(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as error:
        raise RuntimeError(f"OpenRefine API request failed: {error}") from error


def apply_operations(base_url: str, project_id: str, operations: list[dict]) -> dict:
    base = local_base(base_url)
    token = request_json(f"{base}/command/core/get-csrf-token").get("token")
    if not isinstance(token, str) or not token:
        raise RuntimeError("OpenRefine did not return a CSRF token; nothing was applied.")
    body = urlencode({"csrf_token": token, "operations": json.dumps(operations, ensure_ascii=False)}).encode()
    url = f"{base}/command/core/apply-operations?{urlencode({'project': project_id})}"
    result = request_json(url, body)
    if result.get("code") != "ok":
        raise RuntimeError(f"OpenRefine rejected the recipe: {result}")
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project-id", required=True)
    parser.add_argument("--url", default="http://127.0.0.1:3333")
    parser.add_argument("--operations", type=Path, default=Path(__file__).with_name("operations.json"))
    args = parser.parse_args()
    try:
        result = apply_operations(args.url, args.project_id, load_operations(args.operations))
    except Exception as error:
        parser.exit(2, f"OpenRefine operation failed: {error}\n")
    print(json.dumps({"project_id": args.project_id, **result}))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
