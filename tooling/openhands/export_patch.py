#!/usr/bin/env python3
"""Export committed OpenHands changes as a patch without giving the agent GitHub access."""
from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path


def export_patch(project: Path, output: Path) -> Path:
    root = Path(subprocess.check_output(
        ["git", "-C", str(project), "rev-parse", "--show-toplevel"], text=True
    ).strip()).resolve()
    remotes = subprocess.check_output(["git", "-C", str(root), "remote"], text=True).strip()
    if remotes:
        raise ValueError("The sandbox repository must not have a Git remote.")
    base = subprocess.check_output(
        ["git", "-C", str(root), "rev-list", "--max-parents=0", "HEAD"], text=True
    ).strip()
    head = subprocess.check_output(["git", "-C", str(root), "rev-parse", "HEAD"], text=True).strip()
    if base == head:
        raise ValueError("No committed changes exist beyond the initial snapshot.")
    output = output.expanduser().resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("wb") as stream:
        result = subprocess.run(
            ["git", "-C", str(root), "diff", "--binary", "--full-index", f"{base}..{head}"],
            stdout=stream,
            stderr=subprocess.PIPE,
            check=False,
        )
    if result.returncode:
        raise RuntimeError(result.stderr.decode("utf-8", errors="replace"))
    if output.stat().st_size == 0:
        output.unlink(missing_ok=True)
        raise ValueError("The sandbox commits contain no file changes.")
    return output


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--project", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    args = parser.parse_args()
    try:
        output = export_patch(args.project, args.output)
    except Exception as error:
        print(f"Patch export failed: {error}", file=sys.stderr)
        return 2
    print(output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
