#!/usr/bin/env python3
"""Validate the offline capability inventory against checked-in app manifests."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REGISTRY = Path(__file__).with_name("registry.json")
REQUIRED = {
    "id", "name", "owner", "availability", "manifest", "service_worker",
    "local_data_owner", "offline_actions", "network_required", "excluded_data",
    "contract_tests", "evidence_note", "asset_inventory",
}


def validate(data: object) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["registry root must be an object"]
    if data.get("schema_version") != 1:
        errors.append("schema_version must be 1")
    if not isinstance(data.get("policy"), dict) or not data["policy"]:
        errors.append("policy must be a non-empty object")
    capabilities = data.get("capabilities")
    if not isinstance(capabilities, list) or not capabilities:
        return errors + ["capabilities must be a non-empty array"]

    seen: set[str] = set()
    for index, item in enumerate(capabilities):
        prefix = f"capabilities[{index}]"
        if not isinstance(item, dict):
            errors.append(f"{prefix} must be an object")
            continue
        missing = REQUIRED - item.keys()
        if missing:
            errors.append(f"{prefix} missing fields: {', '.join(sorted(missing))}")
            continue

        identifier = item["id"]
        if not isinstance(identifier, str) or not identifier.strip():
            errors.append(f"{prefix}.id must be a non-empty string")
        elif identifier in seen:
            errors.append(f"duplicate capability id: {identifier}")
        else:
            seen.add(identifier)

        for field in ("name", "owner", "availability", "local_data_owner", "evidence_note", "service_worker"):
            if not isinstance(item[field], str) or not item[field].strip():
                errors.append(f"{prefix}.{field} must be a non-empty string")

        valid_lists: dict[str, bool] = {}
        for field in ("offline_actions", "network_required", "excluded_data", "contract_tests"):
            values = item[field]
            valid = isinstance(values, list) and bool(values) and all(
                isinstance(value, str) and value.strip() for value in values
            )
            valid_lists[field] = valid
            if not valid:
                errors.append(f"{prefix}.{field} must be a non-empty array of strings")

        inventory = item["asset_inventory"]
        if not isinstance(inventory, dict):
            errors.append(f"{prefix}.asset_inventory must be an object")
        else:
            if not isinstance(inventory.get("declaration"), str) or not inventory["declaration"].strip():
                errors.append(f"{prefix}.asset_inventory.declaration must be a non-empty source path")
            else:
                source_path = inventory["declaration"].split("#", 1)[0]
                if not (ROOT / source_path).is_file():
                    errors.append(f"{prefix}.asset_inventory declaration does not exist: {source_path}")
            runtime = inventory.get("runtime_discovery")
            if not isinstance(runtime, list) or any(not isinstance(value, str) or not value.strip() for value in runtime):
                errors.append(f"{prefix}.asset_inventory.runtime_discovery must be an array of non-empty strings")
            if not isinstance(inventory.get("notes"), str) or not inventory["notes"].strip():
                errors.append(f"{prefix}.asset_inventory.notes must be a non-empty string")

        manifest = item["manifest"]
        if manifest is not None:
            if not isinstance(manifest, str) or not manifest.strip():
                errors.append(f"{prefix}.manifest must be null or a non-empty path")
            else:
                manifest_path = ROOT / manifest
                if not manifest_path.is_file():
                    errors.append(f"{prefix}.manifest does not exist: {manifest}")
                else:
                    try:
                        manifest_data = json.loads(manifest_path.read_text(encoding="utf-8"))
                        assets = manifest_data.get("assets") if isinstance(manifest_data, dict) else None
                        if not isinstance(assets, list) or not assets:
                            errors.append(f"{prefix}.manifest must contain a non-empty assets array")
                    except (OSError, json.JSONDecodeError):
                        errors.append(f"{prefix}.manifest is not a readable JSON manifest: {manifest}")

        worker = item["service_worker"]
        if isinstance(worker, str) and worker.strip() and not (ROOT / worker).is_file():
            errors.append(f"{prefix}.service_worker does not exist: {worker}")

        if valid_lists["contract_tests"]:
            for test_path in item["contract_tests"]:
                if not (ROOT / test_path).is_file():
                    errors.append(f"{prefix}.contract_tests path does not exist: {test_path}")
    return errors


def main() -> int:
    try:
        data = json.loads(REGISTRY.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"Cannot read offline capability registry: {exc}")
        return 1
    errors = validate(data)
    if errors:
        for error in errors:
            print(f"ERROR: {error}")
        return 1
    print(f"Validated {len(data['capabilities'])} offline application capabilities.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
