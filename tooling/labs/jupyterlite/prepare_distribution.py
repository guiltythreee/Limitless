#!/usr/bin/env python3
"""Prepare a reproducible, cache-enabled JupyterLite static distribution."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path
from typing import Any

SOURCE_MAP_JS_LINE = re.compile(r"^[ \t]*//[#@]\s*sourceMappingURL=[^\r\n]*$", re.MULTILINE)
SOURCE_MAP_CSS = re.compile(r"/\*[#@]\s*sourceMappingURL=[^\r\n]*?\*/")
MAX_DISTRIBUTION_BYTES = 28 * 1024 * 1024
MAX_FILE_BYTES = 18 * 1024 * 1024
MAX_FILE_COUNT = 700
MAX_INPUT_FILE_COUNT = 2048


def validate_distribution_tree(root: Path) -> None:
    """Reject symlinks so build-output scans and rewrites cannot escape the export."""
    # Inspect every lexical path component before resolve(). Checking only the
    # final directory misses a symlinked parent, which can redirect all later
    # scans and rewrites outside the caller's intended workspace.
    absolute_root = root if root.is_absolute() else Path.cwd() / root
    candidate = Path(absolute_root.anchor)
    for part in absolute_root.parts[1:]:
        if part in {"", "."}:
            continue
        candidate /= part
        if candidate.is_symlink():
            if candidate == absolute_root:
                raise ValueError("JupyterLite distribution root must not be a symlink")
            raise ValueError(f"JupyterLite distribution path must not traverse a symlink: {candidate}")
    if not root.is_dir():
        raise NotADirectoryError(f"JupyterLite distribution directory does not exist: {root}")
    symlinks = [path.relative_to(root) for path in root.rglob("*") if path.is_symlink()]
    if symlinks:
        rendered = ", ".join(str(path) for path in symlinks[:10])
        suffix = " (and more)" if len(symlinks) > 10 else ""
        raise ValueError(f"JupyterLite distribution must not contain symlinks: {rendered}{suffix}")


def validate_base_url(base_url: str) -> None:
    # This value is embedded into JupyterLite's runtime and service-worker
    # configuration. Accept only URL-unreserved path segments so encoded
    # separators/traversal, whitespace and control characters cannot be
    # interpreted differently by the browser, server or service worker.
    if not isinstance(base_url, str) or not re.fullmatch(r"/(?:[A-Za-z0-9._~-]+/)*", base_url):
        raise ValueError("base_url must contain only normalized, URL-unreserved path segments")
    if any(part in {".", ".."} for part in base_url.split("/")):
        raise ValueError("base_url must not contain dot segments")


def prepare_distribution(root: Path, base_url: str) -> dict[str, Any]:
    validate_base_url(base_url)
    # Check the caller-supplied path before resolve(), which would erase
    # evidence that the distribution root itself was a symlink.
    validate_distribution_tree(root)
    root = root.resolve()

    # Enforce resource limits before reading, rewriting, or deleting anything.
    # This prevents an oversized or unexpectedly large export from consuming
    # unbounded memory or doing expensive work before the budget check runs.
    input_file_count = 0
    published_file_count = 0
    input_total_bytes = 0
    for path in root.rglob("*"):
        if not path.is_file():
            continue
        input_file_count += 1
        if input_file_count > MAX_INPUT_FILE_COUNT:
            raise ValueError(
                f"JupyterLite build output has more than {MAX_INPUT_FILE_COUNT} input files"
            )
        size = path.stat().st_size
        if size > MAX_FILE_BYTES:
            raise ValueError(
                f"JupyterLite contains a {size}-byte file above the per-file budget: "
                f"{path.relative_to(root)}"
            )
        # Source maps are removed before publication. Keep a separate bounded
        # input-file guard above, but apply the published file/byte budgets only
        # to assets that survive distribution preparation.
        if path.suffix.lower() != ".map":
            published_file_count += 1
            if published_file_count > MAX_FILE_COUNT:
                raise ValueError(
                    f"JupyterLite distribution has more than {MAX_FILE_COUNT} published files"
                )
            input_total_bytes += size
        if input_total_bytes > MAX_DISTRIBUTION_BYTES:
            raise ValueError(
                f"JupyterLite distribution is {input_total_bytes} bytes; budget is {MAX_DISTRIBUTION_BYTES}"
            )

    required = [
        root / "index.html",
        root / "lab" / "index.html",
        root / "service-worker.js",
        root / "jupyter-lite.json",
        root / "files" / "01-probability-monte-carlo.ipynb",
        root / "api" / "contents" / "all.json",
    ]
    missing = [str(path.relative_to(root)) for path in required if not path.is_file()]
    if missing:
        raise FileNotFoundError("JupyterLite distribution is incomplete: " + ", ".join(missing))

    config_path = root / "jupyter-lite.json"
    config = json.loads(config_path.read_text(encoding="utf-8"))
    config["baseUrl"] = base_url
    runtime_config = config.setdefault("jupyter-config-data", {})
    if not isinstance(runtime_config, dict):
        raise ValueError("jupyter-config-data must be a JSON object")
    # JupyterLite's service-worker manager forwards this option to the worker
    # URL as ?enableCache=true. The worker then caches fetched static and
    # Pyodide runtime assets for repeat/offline use.
    runtime_config["enableServiceWorkerCache"] = True
    config_path.write_text(json.dumps(config, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    map_files = list(root.rglob("*.map"))
    for map_file in map_files:
        map_file.unlink()

    rewritten = 0
    for path in root.rglob("*"):
        if not path.is_file() or path.suffix.lower() not in {".js", ".mjs", ".css"}:
            continue
        source = path.read_text(encoding="utf-8")
        # JupyterLab's JavaScript bundles can contain CSS loader template
        # literals with the text "/*# sourceMappingURL=... */" embedded in a
        # string. A DOTALL or unanchored block-comment regex corrupts that
        # executable chunk by deleting the remainder of the JavaScript. Only
        # strip standalone //# or //@ source-map lines from JS. Do not strip
        # block-comment-looking text from JS: it may be CSS inside a template
        # literal. CSS has no JS strings, so its trailing block comment is safe.
        if path.suffix.lower() == ".css":
            cleaned = SOURCE_MAP_CSS.sub("", source)
            source_map_pattern = SOURCE_MAP_CSS
        else:
            cleaned = SOURCE_MAP_JS_LINE.sub("", source)
            source_map_pattern = SOURCE_MAP_JS_LINE
        if cleaned != source:
            path.write_text(cleaned, encoding="utf-8")
            rewritten += 1
        if source_map_pattern.search(cleaned):
            raise ValueError("source-map reference remains in " + str(path.relative_to(root)))

    if "01-probability-monte-carlo.ipynb" not in (root / "api" / "contents" / "all.json").read_text(encoding="utf-8"):
        raise ValueError("the Monte Carlo notebook is not present in JupyterLite's contents index")

    files = [path for path in root.rglob("*") if path.is_file()]
    file_count = len(files)
    total_bytes = sum(path.stat().st_size for path in files)
    largest_file_bytes = max((path.stat().st_size for path in files), default=0)
    if file_count > MAX_FILE_COUNT:
        raise ValueError(f"JupyterLite distribution has {file_count} files; budget is {MAX_FILE_COUNT}")
    if total_bytes > MAX_DISTRIBUTION_BYTES:
        raise ValueError(
            f"JupyterLite distribution is {total_bytes} bytes; budget is {MAX_DISTRIBUTION_BYTES}"
        )
    if largest_file_bytes > MAX_FILE_BYTES:
        raise ValueError(f"JupyterLite contains a {largest_file_bytes}-byte file above the per-file budget")

    return {
        "base_url": config["baseUrl"],
        "service_worker_cache": runtime_config["enableServiceWorkerCache"],
        "source_maps_removed": len(map_files),
        "source_map_references_rewritten": rewritten,
        "file_count": file_count,
        "total_bytes": total_bytes,
        "largest_file_bytes": largest_file_bytes,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("distribution", type=Path)
    parser.add_argument("--base-url", required=True)
    args = parser.parse_args()
    print(json.dumps(prepare_distribution(args.distribution, args.base_url), indent=2))


if __name__ == "__main__":
    main()
