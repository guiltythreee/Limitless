#!/usr/bin/env python3
"""Report upstream release drift for manually pinned Limitless integrations."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
from urllib.error import HTTPError, URLError
from urllib.parse import urlparse
from urllib.request import Request, urlopen

REGISTRY = Path(__file__).with_name("registry.json")
WATCHED = {"github_release_watch", "pilot_release_watch", "manual_review_watch"}


def github_repo(url: str) -> str:
    parsed = urlparse(url)
    if parsed.netloc.lower() != "github.com":
        raise ValueError(f"unsupported upstream host: {parsed.netloc}")
    parts = [part for part in parsed.path.strip("/").split("/") if part]
    if len(parts) < 2:
        raise ValueError(f"upstream URL must identify owner/repository: {url}")
    return "/".join(parts[:2]).removesuffix(".git")


def version_tuple(value: str) -> tuple[int, ...] | None:
    candidate = str(value).split("@", 1)[0].strip()
    match = re.search(r"(?<!\d)(\d+(?:\.\d+){1,3})", candidate)
    if not match:
        return None
    return tuple(int(part) for part in match.group(1).split("."))


def fetch_latest_release(repo: str, token: str = "", opener=urlopen) -> dict | None:
    request = Request(
        f"https://api.github.com/repos/{repo}/releases/latest",
        headers={
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
            "User-Agent": "Limitless-upstream-release-monitor",
            **({"Authorization": f"Bearer {token}"} if token else {}),
        },
    )
    try:
        with opener(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        if error.code == 404:
            return None
        raise RuntimeError(f"GitHub release lookup failed for {repo}: HTTP {error.code}") from error
    except URLError as error:
        raise RuntimeError(f"GitHub release lookup failed for {repo}: {error.reason}") from error


def inspect_component(integration: dict, component: dict, fetch_release) -> dict:
    row = {
        "integration_id": integration["id"],
        "integration_name": integration["name"],
        "component": component["name"],
        "current_version": component["version"],
        "upstream": component["upstream"],
        "repo": None,
        "update_monitor": component["update_monitor"],
        "version_sources": component["version_sources"],
        "monitoring_note": component.get("monitoring_note", "Review the release and its compatibility before changing this pin."),
    }
    upstream = urlparse(component["upstream"])
    if upstream.scheme not in {"http", "https"} or not upstream.hostname:
        row.update(status="error", error="Upstream must be an absolute HTTP(S) URL.")
        return row
    if upstream.hostname.lower() != "github.com":
        row.update(
            status="manual_review",
            comparison="This upstream is not hosted on GitHub; review its pinned source revision manually.",
        )
        return row
    try:
        repo = github_repo(component["upstream"])
    except ValueError as error:
        row.update(status="error", error=str(error))
        return row
    row["repo"] = repo
    try:
        release = fetch_release(repo)
    except Exception as error:
        row.update(status="error", error=str(error))
        return row
    if release is None:
        row.update(status="unavailable", error="No published GitHub latest release was found.")
        return row
    latest_tag = str(release.get("tag_name", "")).strip()
    current_key = version_tuple(component["version"])
    latest_key = version_tuple(latest_tag)
    row.update(
        latest_release=latest_tag,
        release_url=release.get("html_url", f"https://github.com/{repo}/releases"),
        published_at=release.get("published_at"),
    )
    if current_key is None or latest_key is None:
        row.update(status="needs_review", comparison="Version strings could not be compared safely.")
    elif latest_key > current_key:
        row.update(status="drift", comparison="A newer upstream release exists; review compatibility before updating.")
    elif latest_key < current_key:
        row.update(status="current_ahead", comparison="The pinned version is ahead of the latest stable release tag.")
    else:
        row.update(status="current", comparison="Pinned version matches the latest stable release tag.")
    return row


def build_report(registry: dict, commit: str, run_id: str, event: str, run_url: str, fetch_release) -> dict:
    rows = []
    errors = []
    for integration in registry["integrations"]:
        for component in integration["components"]:
            if component.get("update_monitor") not in WATCHED:
                continue
            row = inspect_component(integration, component, fetch_release)
            rows.append(row)
            if row["status"] == "error":
                errors.append({"repo": row["repo"], "component": row["component"], "error": row["error"]})
    drift_count = sum(row["status"] in {"drift", "needs_review", "manual_review"} for row in rows)
    return {
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "commit": commit or "unknown",
        "run_id": run_id or "unknown",
        "event": event or "unknown",
        "run_url": run_url or "",
        "registry_audited_main_commit": registry.get("audited_main_commit", "unknown"),
        "monitored_count": len(rows),
        "drift_count": drift_count,
        "errors": errors,
        "results": rows,
        "policy": "Read-only release comparison. No dependency or source pin is modified automatically.",
    }


def render_markdown(report: dict) -> str:
    lines = [
        "# Manually pinned upstream release drift",
        "",
        f"- Generated: {report['generated_at']}",
        f"- Commit: `{report['commit']}`",
        f"- Run: [{report['run_id']}]({report['run_url']})" if report["run_url"] else f"- Run: `{report['run_id']}`",
        f"- Monitored components: {report['monitored_count']}",
        f"- Review candidates: {report['drift_count']}",
        "",
        "| Integration | Component | Current pin | Latest release | Status |",
        "|---|---|---:|---:|---|",
    ]
    for row in report["results"]:
        release = f"[{row.get('latest_release', '—')}]({row.get('release_url', row['upstream'])})"
        lines.append(f"| {row['integration_name']} | {row['component']} | {row['current_version']} | {release} | **{row['status']}** |")
        if row.get("comparison"):
            lines.append(f"|  |  |  |  | {row['comparison']} |")
        if row.get("monitoring_note"):
            lines.append(f"|  |  |  |  | Review: {row['monitoring_note']} |")
    lines.extend(["", "## Scan errors", ""])
    lines.extend(f"- {item['repo']} ({item['component']}): {item['error']}" for item in report["errors"])
    if not report["errors"]:
        lines.append("- None.")
    lines.extend(["", "This is release-drift evidence, not an instruction to upgrade. Verify compatibility, functional contracts and human acceptance before changing a pin.", ""])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--registry", default=str(REGISTRY))
    parser.add_argument("--output-dir", default="upstream-drift-report")
    args = parser.parse_args()
    registry = json.loads(Path(args.registry).read_text(encoding="utf-8"))
    token = os.environ.get("GITHUB_TOKEN", "")
    run_id = os.environ.get("GITHUB_RUN_ID", "")
    repository = os.environ.get("GITHUB_REPOSITORY", "")
    server = os.environ.get("GITHUB_SERVER_URL", "https://github.com")
    run_url = f"{server}/{repository}/actions/runs/{run_id}" if repository and run_id else ""
    report = build_report(
        registry,
        os.environ.get("GITHUB_SHA", ""),
        run_id,
        os.environ.get("GITHUB_EVENT_NAME", ""),
        run_url,
        lambda repo: fetch_latest_release(repo, token),
    )
    output = Path(args.output_dir)
    output.mkdir(parents=True, exist_ok=True)
    (output / "upstream-drift.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    markdown = render_markdown(report)
    (output / "upstream-drift.md").write_text(markdown, encoding="utf-8")
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as handle:
            handle.write(markdown)
    output_file = os.environ.get("GITHUB_OUTPUT")
    if output_file:
        with open(output_file, "a", encoding="utf-8") as handle:
            handle.write(f"drift_count={report['drift_count']}\n")
    print(f"Checked {report['monitored_count']} manually pinned components; {report['drift_count']} need review; {len(report['errors'])} lookup errors.")
    return 1 if report["errors"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
