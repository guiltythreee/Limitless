#!/usr/bin/env python3
"""Create a truthful, per-integration health report from GitHub Actions job results."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path

INTEGRATIONS = [
    ("workflow-security", "Workflow quality and security", ["workflow-security"]),
    ("web-quality", "Browser accessibility and performance quality", ["browser-quality"]),
    ("math-answer-verification", "Mathematical answer comparison", ["python-verifiers"]),
    ("document-ingestion", "Local document extraction", ["python-verifiers", "manual-heavy-tools"]),
    ("epub-validation", "EPUB conformance and accessibility validation", ["epub-quality"]),
    ("reader-runtime-assets", "Local PDF and EPUB reader runtimes", ["epub-quality"]),
    ("browser-python", "JupyterLite and Pyodide browser Python", ["jupyterlite-build", "browser-quality"]),
    ("interactive-mathematics", "JSXGraph interactive calculus lab", ["browser-quality"]),
    ("math-animation", "Manim mathematical animation", ["manual-heavy-tools"]),
    ("dataset-cleaning", "OpenRefine local dataset cleaning", ["python-verifiers"]),
    ("isolated-coding-agent", "OpenHands Agent Canvas", ["openhands-runtime"]),
    ("lean-formal-verification", "Lean 4 and Mathlib rank-nullity pilot", []),
]
FAILURES = {"failure", "cancelled", "timed_out", "action_required"}


def classify(required_jobs: list[str], results: dict[str, str]) -> tuple[str, str]:
    if not required_jobs:
        return "Not run", "Separate pilot; independent subject-expert review remains outstanding."
    states = [results.get(job, "unknown") for job in required_jobs]
    failed = [job for job, state in zip(required_jobs, states) if state in FAILURES]
    if failed:
        return "Degraded", "Failed required checks: " + ", ".join(failed) + "."
    if all(state == "success" for state in states):
        return "Healthy", "All mapped checks completed successfully."
    passed = [job for job, state in zip(required_jobs, states) if state == "success"]
    pending = [job for job, state in zip(required_jobs, states) if state != "success"]
    if passed:
        return "Needs attention", "Partial evidence only; not completed: " + ", ".join(pending) + "."
    return "Not run", "No mapped check completed successfully; skipped or unavailable: " + ", ".join(pending) + "."


def required_jobs_for(identifier: str, required: list[str], event: str, schedule: str) -> list[str]:
    if identifier == "workflow-security":
        scanner = "dependency-vulnerability-pr" if event == "pull_request" else "dependency-vulnerability-scan"
        jobs = ["workflow-security", scanner]
        if event != "schedule" or schedule != "47 6 1 * *":
            jobs.append("upstream-release-drift")
        return jobs
    if identifier == "isolated-coding-agent" and (event == "workflow_dispatch" or (event == "schedule" and schedule == "47 6 1 * *")):
        return [*required, "openhands-image-vulnerability-scan"]
    return list(required)


def build_report(results: dict[str, str], commit: str, run_id: str, event: str, run_url: str, schedule: str = "") -> dict:
    rows = []
    for identifier, name, base_required in INTEGRATIONS:
        required = required_jobs_for(identifier, base_required, event, schedule)
        status, rationale = classify(required, results)
        rows.append({
            "id": identifier,
            "name": name,
            "status": status,
            "required_jobs": required,
            "job_results": {job: results.get(job, "unknown") for job in required},
            "rationale": rationale,
        })
    return {
        "schema_version": 1,
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "commit": commit or "unknown",
        "run_id": run_id or "unknown",
        "run_url": run_url or "",
        "event": event or "unknown",
        "schedule": schedule or "",
        "integrations": rows,
        "semantics": {
            "Healthy": "Every mapped check completed successfully in this run.",
            "Needs attention": "Some mapped checks passed, but one or more were skipped or unavailable.",
            "Degraded": "At least one mapped check failed or was cancelled.",
            "Not run": "No mapped check passed, or a human-only gate remains outstanding.",
        },
    }


def render_markdown(report: dict) -> str:
    counts = {status: sum(row["status"] == status for row in report["integrations"])
              for status in ("Healthy", "Needs attention", "Degraded", "Not run")}
    lines = [
        "# Open-source integration health",
        "",
        f"- Generated: {report['generated_at']}",
        f"- Commit: `{report['commit']}`",
        f"- Workflow run: [{report['run_id']}]({report['run_url']})" if report["run_url"] else f"- Workflow run: `{report['run_id']}`",
        f"- Trigger: `{report['event']}`",
        "",
        "| Integration | Status | Evidence |",
        "|---|---|---|",
    ]
    for row in report["integrations"]:
        jobs = ", ".join(f"`{key}`: {value}" for key, value in row["job_results"].items()) or "Human review gate"
        lines.append(f"| {row['name']} | **{row['status']}** | {jobs}. {row['rationale']} |")
    lines.extend(["", "## Counts", ""])
    lines.extend(f"- {status}: {count}" for status, count in counts.items())
    lines.extend(["", "A skipped or unrun check is never reported as healthy. Lean remains Not run pending expert review.", ""])
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output-dir", default="integration-health-report")
    args = parser.parse_args()
    try:
        needs = json.loads(os.environ.get("LIMITLESS_NEEDS_JSON", "{}"))
    except json.JSONDecodeError as error:
        raise SystemExit(f"LIMITLESS_NEEDS_JSON is invalid JSON: {error}") from error
    results = {name: value.get("result", "unknown") for name, value in needs.items() if isinstance(value, dict)}
    report = build_report(
        results,
        os.environ.get("LIMITLESS_COMMIT_SHA", ""),
        os.environ.get("LIMITLESS_RUN_ID", ""),
        os.environ.get("LIMITLESS_EVENT_NAME", ""),
        os.environ.get("LIMITLESS_RUN_URL", ""),
        os.environ.get("LIMITLESS_SCHEDULE", ""),
    )
    output = Path(args.output_dir)
    output.mkdir(parents=True, exist_ok=True)
    json_path = output / "integration-health.json"
    markdown_path = output / "integration-health.md"
    json_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    markdown = render_markdown(report)
    markdown_path.write_text(markdown, encoding="utf-8")
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary_path:
        with open(summary_path, "a", encoding="utf-8") as summary:
            summary.write(markdown)
    print(f"Wrote {json_path} and {markdown_path} for {len(report['integrations'])} integrations.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
