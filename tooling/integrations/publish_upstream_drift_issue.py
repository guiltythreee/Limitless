#!/usr/bin/env python3
"""Create or update one human-review issue for manually pinned upstream drift."""
from __future__ import annotations

import argparse
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

TITLE = "Review upstream release drift — manually pinned integrations"


def drift_rows(report: dict) -> list[dict]:
    return [row for row in report.get("results", []) if row.get("status") in {"drift", "needs_review", "manual_review"}]


def render_drift_rows(report: dict) -> str:
    lines = []
    for row in drift_rows(report):
        sources = ", ".join(source["path"] for source in row.get("version_sources", []))
        is_manual_review = row.get("status") == "manual_review"
        latest = row.get("latest_release") or ("Manual review — non-GitHub source" if is_manual_review else "uncomparable")
        reference_label = "Upstream review" if is_manual_review else "Latest upstream release"
        lines.extend([
            f"### {row['integration_name']} — {row['component']}",
            f"- Current pin: `{row['current_version']}`",
            f"- {reference_label}: [{latest}]({row.get('release_url', row['upstream'])})",
            f"- Version source: {sources}",
            f"- Review note: {row.get('monitoring_note', 'Check compatibility and tests before changing the pin.')}",
            "",
        ])
    return "\n".join(lines)


def build_issue_body(report: dict) -> str:
    return (
        "<!-- upstream-drift-review -->\n"
        "## Review required\n\n"
        "The weekly upstream monitor found newer releases, non-GitHub pins requiring manual review, or versions that could not be compared safely. "
        "This issue creates review work only: **no version pin was changed automatically**.\n\n"
        f"- Commit: `{report.get('commit', 'unknown')}`\n"
        f"- Workflow run: [{report.get('run_id', 'unknown')}]({report.get('run_url', '')})\n"
        f"- Detected at: {report.get('generated_at', 'unknown')}\n\n"
        "Review each candidate against its owning functional and Limitless contract tests. Do not auto-merge major, parser, container, security-boundary or mathematical-toolchain changes. Lean and Mathlib must be reviewed and updated as a compatible unit, and the Lean expert-review gate remains independent.\n\n"
        + render_drift_rows(report)
    )


def build_comment_body(report: dict) -> str:
    marker = f"<!-- upstream-drift-run: {report.get('run_id', 'unknown')} -->"
    return (
        f"{marker}\n"
        f"## Latest upstream drift scan — {report.get('generated_at', 'unknown')}\n\n"
        f"- Commit: `{report.get('commit', 'unknown')}`\n"
        f"- Workflow run: [{report.get('run_id', 'unknown')}]({report.get('run_url', '')})\n"
        f"- Review candidates: {report.get('drift_count', 0)}\n\n"
        + render_drift_rows(report)
        + "\nNo source pins were modified automatically. Close this issue only after the review work is resolved."
    )


def github_api(method: str, path: str, payload: dict | None, token: str, api_url: str, opener=urlopen):
    body = json.dumps(payload).encode("utf-8") if payload is not None else None
    request = Request(
        api_url.rstrip("/") + path,
        data=body,
        method=method,
        headers={
            "Accept": "application/vnd.github+json",
            "Authorization": f"Bearer {token}",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "Limitless-upstream-drift-review",
            **({"Content-Type": "application/json"} if body is not None else {}),
        },
    )
    with opener(request, timeout=20) as response:
        content = response.read().decode("utf-8")
        return json.loads(content) if content else {}


def publish_report(report: dict, repository: str, token: str, api_url: str = "https://api.github.com", api=github_api) -> dict:
    rows = drift_rows(report)
    if not rows:
        return {"action": "none", "reason": "No release drift requires review."}
    if not repository or not token:
        raise ValueError("GITHUB_REPOSITORY and GITHUB_TOKEN are required to publish review work.")
    issues = api("GET", f"/repos/{repository}/issues?state=open&per_page=100", None, token, api_url)
    existing = next((item for item in issues if item.get("title") == TITLE and "pull_request" not in item), None)
    if existing:
        comments = api("GET", f"/repos/{repository}/issues/{existing['number']}/comments?per_page=100", None, token, api_url)
        marker = f"<!-- upstream-drift-run: {report.get('run_id', 'unknown')} -->"
        if any(marker in comment.get("body", "") for comment in comments):
            return {"action": "already_reported", "issue_number": existing["number"], "url": existing.get("html_url")}
        comment = api("POST", f"/repos/{repository}/issues/{existing['number']}/comments", {"body": build_comment_body(report)}, token, api_url)
        return {"action": "commented", "issue_number": existing["number"], "url": comment.get("html_url")}
    created = api("POST", f"/repos/{repository}/issues", {"title": TITLE, "body": build_issue_body(report)}, token, api_url)
    return {"action": "created", "issue_number": created.get("number"), "url": created.get("html_url")}


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--report", default="upstream-drift-report/upstream-drift.json")
    args = parser.parse_args()
    report = json.loads(Path(args.report).read_text(encoding="utf-8"))
    result = publish_report(
        report,
        os.environ.get("GITHUB_REPOSITORY", ""),
        os.environ.get("GITHUB_TOKEN", ""),
        os.environ.get("GITHUB_API_URL", "https://api.github.com"),
    )
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
