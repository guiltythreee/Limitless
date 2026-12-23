#!/usr/bin/env python3
"""Create a clean, credential-free, single-commit Limitless snapshot for OpenHands."""
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import tarfile
from datetime import datetime, timezone
from pathlib import Path


SENSITIVE_PATH = re.compile(
    r"(^|/)(?:"
    # Common local and CI credential files.
    r"\.env(?:\..*)?|\.dev\.vars(?:\..*)?|\.npmrc|\.pypirc|\.netrc|"
    r"\.git-credentials|(?:[^/]*[._-])?credentials(?:\.(?:json|ya?ml|env|ini|toml|txt)|\.(?:prod|production|dev|staging|backup|local|test)(?:\.(?:json|ya?ml|env|ini|toml|txt))?)?(?:-(?:prod|production|dev|staging|backup|local|test|[0-9]+)[^/]*)?|"
    r"(?:[^/]*[._-])?secrets?(?:\.(?:json|ya?ml|env|ini|toml|txt)|\.(?:prod|production|dev|staging|backup|local|test)(?:\.(?:json|ya?ml|env|ini|toml|txt))?)?(?:-(?:prod|production|dev|staging|backup|local|test|[0-9]+)[^/]*)?|"
    # Cloud provider, container registry and cluster credentials.
    r"application_default_credentials\.json|service[-_]?account(?:[._-][^/]*)?\.json|"
    r"\.aws/(?:credentials|config|sso/cache/[^/]+\.json|cli/cache/[^/]+\.json)|"
    r"\.config/gcloud/(?:credentials\.db|access_tokens\.db|legacy_credentials/[^/]+/adc\.json)|"
    r"\.docker/config\.json|\.kube/config|\.kube/cache/.*|kubeconfig|"
    r"\.azure/(?:accessTokens|azureProfile|msal_token_cache)\.json|"
    # SSH private keys and infrastructure state can embed provider secrets.
    r"id_(?:rsa|ed25519|ecdsa|dsa)(?:_sk)?|"
    r"[^/]*\.tfstate(?:\.backup)?|terraform\.tfvars(?:\.json)?|"
    r"[^/]*\.(?:pem|p12|pfx|key)"
    r")$",
    re.IGNORECASE,
)


class WorkspaceError(RuntimeError):
    """Raised when a safe, reproducible snapshot cannot be created."""


def git(repo: Path, *args: str, check: bool = True) -> str:
    result = subprocess.run(
        ["git", "-C", str(repo), *args],
        check=False,
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if check and result.returncode:
        raise WorkspaceError(result.stderr.strip() or f"git {' '.join(args)} failed")
    return result.stdout.strip()


def prepare_workspace(repo_root: Path, output_root: Path) -> Path:
    repo = Path(git(repo_root, "rev-parse", "--show-toplevel")).resolve()
    status = git(repo, "status", "--porcelain", "--untracked-files=all")
    if status:
        raise WorkspaceError(
            "The source checkout has uncommitted or untracked files. "
            "Commit or back them up first; the sandbox snapshot includes committed files only."
        )

    source_sha = git(repo, "rev-parse", "HEAD")
    tracked = git(repo, "ls-files", "-z")
    tracked_paths = [item for item in tracked.split("\0") if item]
    unsafe = [item for item in tracked_paths if SENSITIVE_PATH.search(item)]
    if unsafe:
        raise WorkspaceError(
            "Snapshot refused because tracked paths match sensitive-file patterns: "
            + ", ".join(unsafe[:20])
        )

    stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
    session_root = Path(output_root).expanduser().resolve() / f"session-{stamp}"
    projects_root = session_root / "projects"
    project = projects_root / "Limitless"
    if session_root.exists():
        raise WorkspaceError(f"Refusing to overwrite existing session folder: {session_root}")
    project.mkdir(parents=True)

    try:
        archive = subprocess.Popen(
            ["git", "-C", str(repo), "archive", "--format=tar", "HEAD"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
        assert archive.stdout is not None
        with tarfile.open(fileobj=archive.stdout, mode="r|") as tar:
            tar.extractall(project, filter="data")
        archive.stdout.close()
        try:
            stderr = archive.stderr.read().decode("utf-8", errors="replace") if archive.stderr else ""
        finally:
            if archive.stderr is not None:
                archive.stderr.close()
        exit_code = archive.wait()
        if exit_code:
            raise WorkspaceError(stderr.strip() or "Could not export committed source files.")

        branch = f"agent/openhands-{stamp}"
        git(project, "init", "--initial-branch", branch)
        git(project, "config", "user.name", "Limitless OpenHands Sandbox")
        git(project, "config", "user.email", "openhands-sandbox@localhost")
        manifest = {
            "source_repository": repo.name,
            "source_commit": source_sha,
            "snapshot_branch": branch,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "remote_configured": False,
            "credentials_copied": False,
            "purpose": "isolated OpenHands workspace; export and review a patch on the host",
        }
        (project / "openhands-workspace.json").write_text(
            json.dumps(manifest, indent=2) + "\n", encoding="utf-8"
        )
        git(project, "add", "--all")
        git(project, "commit", "-m", "chore: create clean Limitless OpenHands snapshot")
        if git(project, "remote"):
            raise WorkspaceError("Snapshot unexpectedly contains a Git remote.")
        return project
    except Exception:
        shutil.rmtree(session_root, ignore_errors=True)
        raise


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path.cwd())
    parser.add_argument("--output-root", type=Path, required=True)
    args = parser.parse_args()
    try:
        project = prepare_workspace(args.repo, args.output_root)
    except Exception as error:
        print(f"OpenHands workspace not created: {error}", file=sys.stderr)
        return 2
    print(project)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
