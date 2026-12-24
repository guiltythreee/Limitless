#!/usr/bin/env python3
"""Validate the Limitless open-source integration registry using only Python stdlib."""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REGISTRY = Path(__file__).with_name("registry.json")
REQUIRED_INTEGRATION_FIELDS = {
    "id", "name", "lifecycle_status", "category", "components",
    "execution_modes", "owner_paths", "integration_points",
    "contract_tests", "security_boundary", "upgrade_policy", "fallback",
    "human_acceptance", "health", "dependency_locking", "contract_test_paths",
}
REQUIRED_COMPONENT_FIELDS = {"name", "version", "upstream", "version_sources", "license_declaration", "update_monitor"}
ALLOWED_LIFECYCLES = {"active", "pilot_unmerged"}
ALLOWED_HEALTH = {"not_scheduled", "scheduled_pending_first_run", "awaiting_expert_review", "needs_attention", "degraded"}
ALLOWED_UPDATE_MONITORS = {"dependabot", "github_release_watch", "pilot_release_watch"}
ROOT_RESOLVED = ROOT.resolve()


def resolve_registry_path(value: object, prefix: str, errors: list[str]) -> Path | None:
    """Resolve a registry path while preventing absolute and symlink traversal."""
    if not isinstance(value, str) or not value.strip():
        errors.append(f"{prefix} path must be a non-empty repository-relative string")
        return None
    if value.startswith("PR #") and re.fullmatch(r"PR #\d+", value):
        return None
    candidate = Path(value)
    if candidate.is_absolute() or "\\" in value or re.match(r"^[A-Za-z]:", value) or ".." in candidate.parts:
        errors.append(f"{prefix} path must stay inside the repository: {value}")
        return None
    resolved = (ROOT / candidate).resolve()
    try:
        resolved.relative_to(ROOT_RESOLVED)
    except ValueError:
        errors.append(f"{prefix} path resolves outside the repository: {value}")
        return None
    return resolved


def validate(data: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["registry root must be a JSON object"]
    for field in ("schema_version", "registry_name", "purpose", "audited_main_commit", "registry_policy", "integrations"):
        if field not in data:
            errors.append(f"missing top-level field: {field}")
    if errors:
        return errors
    if data["schema_version"] != 1:
        errors.append("unsupported schema_version (expected 1)")
    if not isinstance(data["audited_main_commit"], str) or len(data["audited_main_commit"]) != 40:
        errors.append("audited_main_commit must be a full 40-character commit SHA")
    integrations = data["integrations"]
    if not isinstance(integrations, list) or not integrations:
        return errors + ["integrations must be a non-empty array"]

    seen: set[str] = set()
    for index, item in enumerate(integrations):
        prefix = f"integrations[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = REQUIRED_INTEGRATION_FIELDS - item.keys()
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(sorted(missing))}")
            continue
        identifier = item["id"]
        if not isinstance(identifier, str) or not identifier:
            errors.append(f"{prefix}.id must be a non-empty string")
        elif identifier in seen:
            errors.append(f"duplicate integration id: {identifier}")
        else:
            seen.add(identifier)
        if item["lifecycle_status"] not in ALLOWED_LIFECYCLES:
            errors.append(f"{prefix}.lifecycle_status is invalid")
        if not isinstance(item["components"], list) or not item["components"]:
            errors.append(f"{prefix}.components must be a non-empty array")
            continue
        for component_index, component in enumerate(item["components"]):
            cp = f"{prefix}.components[{component_index}]"
            if not isinstance(component, dict):
                errors.append(f"{cp} must be an object")
                continue
            missing_component = REQUIRED_COMPONENT_FIELDS - component.keys()
            if missing_component:
                errors.append(f"{cp} missing fields: {', '.join(sorted(missing_component))}")
                continue
            if component.get("update_monitor") not in ALLOWED_UPDATE_MONITORS:
                errors.append(f"{cp}.update_monitor is invalid")
            if not isinstance(component["version"], str) or not component["version"].strip():
                errors.append(f"{cp}.version must be a non-empty string")
            if not isinstance(component["version_sources"], list) or not component["version_sources"]:
                errors.append(f"{cp}.version_sources must be a non-empty array")
                continue
            for source_index, source in enumerate(component["version_sources"]):
                sp = f"{cp}.version_sources[{source_index}]"
                if not isinstance(source, dict) or not {"path", "contains"} <= source.keys():
                    errors.append(f"{sp} must contain path and contains")
                    continue
                source_path = resolve_registry_path(source["path"], sp, errors)
                if source_path is None:
                    continue
                if not isinstance(source["contains"], str) or not source["contains"]:
                    errors.append(f"{sp}.contains must be a non-empty string")
                    continue
                if not source_path.is_file():
                    errors.append(f"{sp} source file does not exist: {source['path']}")
                    continue
                if source["contains"] not in source_path.read_text(encoding="utf-8"):
                    errors.append(f"{sp} expected pin not found in {source['path']}: {source['contains']}")
            if identifier == "reader-runtime-assets":
                license_sources = component.get("license_sources")
                if not isinstance(license_sources, list) or not license_sources:
                    errors.append(f"{cp}.license_sources must identify a checked-in notice or build-time licence check")
                else:
                    for license_index, license_source in enumerate(license_sources):
                        lp = f"{cp}.license_sources[{license_index}]"
                        if not isinstance(license_source, dict) or not {"path", "contains"} <= license_source.keys():
                            errors.append(f"{lp} must contain path and contains")
                            continue
                        license_file = resolve_registry_path(license_source["path"], lp, errors)
                        if license_file is None:
                            continue
                        if not isinstance(license_source["contains"], str) or not license_source["contains"]:
                            errors.append(f"{lp}.contains must be a non-empty string")
                            continue
                        if not license_file.is_file():
                            errors.append(f"{lp} source file does not exist: {license_source['path']}")
                            continue
                        if license_source["contains"] not in license_file.read_text(encoding="utf-8"):
                            errors.append(f"{lp} expected licence evidence not found in {license_source['path']}: {license_source['contains']}")
        for field in ("owner_paths", "contract_test_paths"):
            paths = item[field]
            if not isinstance(paths, list) or not paths:
                errors.append(f"{prefix}.{field} must be a non-empty array")
                continue
            for path_index, source_path in enumerate(paths):
                entry = f"{prefix}.{field}[{path_index}]"
                resolved = resolve_registry_path(source_path, entry, errors)
                if resolved is not None and not resolved.exists():
                    errors.append(f"{entry} path does not exist: {source_path}")
        if not isinstance(item["dependency_locking"], str) or not item["dependency_locking"].strip():
            errors.append(f"{prefix}.dependency_locking must explain direct/transitive pinning")
        health = item["health"]
        if not isinstance(health, dict) or health.get("status") not in ALLOWED_HEALTH:
            errors.append(f"{prefix}.health.status is invalid")
        for field in ("execution_modes", "integration_points", "contract_tests", "human_acceptance"):
            if not isinstance(item[field], list) or not item[field]:
                errors.append(f"{prefix}.{field} must be a non-empty array")
    if len(integrations) != len(seen):
        errors.append("integration IDs must be unique")
    expected = {
        "workflow-security", "web-quality", "math-answer-verification",
        "document-ingestion", "epub-validation", "browser-python",
        "interactive-mathematics", "math-animation", "dataset-cleaning",
        "isolated-coding-agent", "lean-formal-verification", "reader-runtime-assets",
    }
    if seen != expected:
        errors.append(f"integration set mismatch; missing={sorted(expected-seen)}, unexpected={sorted(seen-expected)}")
    return errors


def main() -> int:
    path = Path(sys.argv[1]) if len(sys.argv) > 1 else REGISTRY
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        print(f"Registry cannot be read: {error}", file=sys.stderr)
        return 2
    errors = validate(data)
    if errors:
        print("\n".join(f"ERROR: {error}" for error in errors), file=sys.stderr)
        return 1
    print(f"Registry valid: {len(data['integrations'])} integrations; all declared in-repo version pins resolve.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
