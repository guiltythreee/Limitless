#!/usr/bin/env python3
"""Conservatively remove merged, unprotected, non-backup branches from origin.

The default is dry-run. Deletion requires --apply --confirm CLEAN-MERGED-BRANCHES.
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

OWNER = "guiltythreee"
REPO = "Limitless"
API = f"https://api.github.com/repos/{OWNER}/{REPO}"
PROTECTED_NAMES = {"main", "master", "develop", "production", "staging", "release"}
# Protect checkpoint names even when "backup" is not the first path segment.
BACKUP_TOKEN = re.compile(r"(?:^|[/_-])backup(?:$|[/_-])", re.IGNORECASE)
# Bookkeys is the former name of Lectern; retain its historical work and handoffs too.
LECTERN_TOKEN = re.compile(
    r"(?:^|[/_-])(?:lectern|bookkeys|book-tracker|chapter-splitter|docling-epub|epub-chapter|pdf-chapter|reader-navigation|reading-room)(?:$|[/_-])",
    re.IGNORECASE,
)


def retention_reason(name, default, open_heads):
    """Return a stable reason when a branch is outside cleanup scope."""
    if name == default or name in PROTECTED_NAMES:
        return "protected-name"
    if BACKUP_TOKEN.search(name):
        return "backup-checkpoint"
    if LECTERN_TOKEN.search(name):
        return "lectern-work-in-progress"
    if name in open_heads:
        return "open-pull-request-head"
    return None


def write_report(report, path):
    """Write strict JSON with a real trailing newline."""
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(report, handle, indent=2)
        handle.write("\n")


def request(path, method="GET", token=None):
    req = urllib.request.Request(
        API + path,
        method=method,
        headers={
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            **({"Authorization": f"Bearer {token}"} if token else {}),
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            body = response.read()
            return response.status, json.loads(body) if body else None
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", "replace")
        return exc.code, body


def paged(path, token):
    page, values = 1, []
    while True:
        status, data = request(f"{path}{'&' if '?' in path else '?'}per_page=100&page={page}", token=token)
        if status != 200 or not isinstance(data, list):
            raise RuntimeError(f"GitHub API listing failed ({status}): {data}")
        values.extend(data)
        if len(data) < 100:
            return values
        page += 1


def git(*args):
    return subprocess.run(["git", *args], text=True, capture_output=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="actually delete eligible remote branches")
    parser.add_argument("--confirm", default="", help="must equal CLEAN-MERGED-BRANCHES with --apply")
    parser.add_argument("--report", default="merged-branch-cleanup-report.json")
    args = parser.parse_args()

    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if not token:
        sys.exit("GITHUB_TOKEN is required (GitHub Actions supplies it automatically).")
    if args.apply and args.confirm != "CLEAN-MERGED-BRANCHES":
        sys.exit("Refusing deletion: pass --apply --confirm CLEAN-MERGED-BRANCHES.")

    status, repo = request("", token=token)
    if status != 200:
        sys.exit(f"Cannot read repository metadata: HTTP {status} {repo}")
    default = repo["default_branch"]
    branches = paged("/branches", token)
    prs = paged("/pulls?state=open", token)
    merged_prs = paged("/pulls?state=closed&sort=updated&direction=desc", token)
    open_heads = {
        (pr.get("head") or {}).get("ref")
        for pr in prs
        if ((pr.get("head") or {}).get("repo") or {}).get("full_name", "").lower() == f"{OWNER}/{REPO}".lower()
    }
    # Squash/rebase merges do not preserve the original branch tip as an
    # ancestor of the default branch. Accept only an exact branch-name + SHA
    # match from a merged PR, so later work pushed to a reused branch is kept.
    merged_head_tips = {
        ((pr.get("head") or {}).get("ref"), (pr.get("head") or {}).get("sha"))
        for pr in merged_prs
        if pr.get("merged_at")
        and ((pr.get("head") or {}).get("repo") or {}).get("full_name", "").lower() == f"{OWNER}/{REPO}".lower()
    }

    fetched = git("fetch", "--no-tags", "origin", f"+refs/heads/{default}:refs/remotes/origin/{default}",
                  "+refs/heads/*:refs/remotes/origin/*")
    if fetched.returncode:
        sys.exit("Git fetch failed; no branches were changed:\n" + fetched.stderr)
    main_ref = f"refs/remotes/origin/{default}"
    main_sha = git("rev-parse", main_ref).stdout.strip()
    if not main_sha:
        sys.exit("Could not resolve default branch after fetch.")

    report = {
        "repository": f"{OWNER}/{REPO}",
        "default_branch": default,
        "default_sha": main_sha,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "mode": "apply" if args.apply else "dry-run",
        "counts": {},
        "candidates": [],
        "retained": [],
        "deleted": [],
        "errors": [],
    }

    for branch in branches:
        name, sha = branch["name"], branch["commit"]["sha"]
        reason = retention_reason(name, default, open_heads)
        if not reason:
            local_ref = f"refs/remotes/origin/{name}"
            tip = git("rev-parse", "--verify", local_ref)
            if tip.returncode:
                reason = "remote-tip-not-fetched"
            elif tip.stdout.strip() != sha:
                # The API inventory and fetched Git refs must describe the same
                # immutable branch tip before it can be considered for deletion.
                reason = "branch-tip-changed-during-inventory"
            else:
                ancestor = git("merge-base", "--is-ancestor", local_ref, main_ref)
                if ancestor.returncode != 0 and (name, sha) not in merged_head_tips:
                    reason = "contains-commits-not-in-default-branch"
        if reason:
            report["retained"].append({"name": name, "sha": sha, "reason": reason})
            continue
        report["candidates"].append({"name": name, "sha": sha})

    if args.apply:
        for candidate in report["candidates"]:
            name, original_sha = candidate["name"], candidate["sha"]
            encoded = urllib.parse.quote(name, safe="")
            ref_status, ref_data = request(f"/git/ref/heads/{encoded}", token=token)
            current_sha = ((ref_data or {}).get("object") or {}).get("sha") if isinstance(ref_data, dict) else None
            if ref_status != 200 or current_sha != original_sha:
                report["errors"].append({"name": name, "reason": "branch-head-changed-or-unreadable", "status": ref_status})
                continue
            del_status, del_data = request(f"/git/refs/heads/{encoded}", method="DELETE", token=token)
            if del_status == 204:
                report["deleted"].append({"name": name, "sha": original_sha})
            else:
                report["errors"].append({"name": name, "status": del_status, "detail": del_data})

    report["counts"] = {
        "branches_seen": len(branches),
        "open_prs_seen": len(prs),
        "open_pr_heads_protected": len(open_heads),
        "merged_pr_heads_recognized": len(merged_head_tips),
        "eligible": len(report["candidates"]),
        "retained": len(report["retained"]),
        "deleted": len(report["deleted"]),
        "errors": len(report["errors"]),
    }
    write_report(report, args.report)
    print(json.dumps(report["counts"], indent=2))
    print(f"Detailed report: {args.report}")
    if report["errors"]:
        sys.exit(2)


if __name__ == "__main__":
    main()
