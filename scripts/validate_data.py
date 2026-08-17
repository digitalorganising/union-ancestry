#!/usr/bin/env python3
"""
Trade Union Ancestry Data & Graph Integrity Validator
Checks JSON schema compliance, reference resolution, and chronological coherence.
"""

import json
import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
LINEAGES_DIR = BASE_DIR / "data" / "lineages"
AFFILIATES_FILE = BASE_DIR / "data" / "tuc_affiliates.json"

def validate_dataset(file_path: Path) -> bool:
    print(f"\n{'='*50}")
    print(f"Validating: {file_path.name}")
    print(f"{'='*50}")

    try:
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        print(f"❌ Failed to parse JSON: {e}", file=sys.stderr)
        return False

    errors = []
    warnings = []

    # Required top-level fields
    for field in ["affiliate_id", "canonical_name", "nodes", "events", "sources"]:
        if field not in data:
            errors.append(f"Missing top-level field: '{field}'")

    if errors:
        for err in errors:
            print(f"❌ {err}")
        return False

    node_map = {}
    source_map = {}

    # Index Sources
    for idx, src in enumerate(data.get("sources", [])):
        sid = src.get("source_id")
        if not sid:
            errors.append(f"Source at index {idx} missing 'source_id'")
        elif sid in source_map:
            errors.append(f"Duplicate source_id: '{sid}'")
        else:
            source_map[sid] = src

    # Index and Validate Nodes
    for idx, node in enumerate(data.get("nodes", [])):
        nid = node.get("id")
        if not nid:
            errors.append(f"Node at index {idx} missing 'id'")
            continue
        if nid in node_map:
            errors.append(f"Duplicate node id: '{nid}'")
            continue
        node_map[nid] = node

        if not node.get("canonical_name"):
            errors.append(f"Node '{nid}' missing 'canonical_name'")
        if not isinstance(node.get("founded_year"), int):
            errors.append(f"Node '{nid}' missing or non-integer 'founded_year'")

        dissolved = node.get("dissolved_year")
        founded = node.get("founded_year")
        if dissolved is not None and isinstance(dissolved, int) and isinstance(founded, int):
            if dissolved < founded:
                errors.append(f"Node '{nid}' dissolved_year ({dissolved}) < founded_year ({founded})")

        for sid in node.get("source_ids", []):
            if sid not in source_map:
                warnings.append(f"Node '{nid}' references undefined source_id '{sid}'")

    # Validate Events
    event_ids = set()
    for idx, ev in enumerate(data.get("events", [])):
        eid = ev.get("event_id")
        if not eid:
            errors.append(f"Event at index {idx} missing 'event_id'")
            continue
        if eid in event_ids:
            errors.append(f"Duplicate event_id: '{eid}'")
        event_ids.add(eid)

        if not ev.get("event_type"):
            errors.append(f"Event '{eid}' missing 'event_type'")
        if not isinstance(ev.get("year"), int):
            errors.append(f"Event '{eid}' missing or non-integer 'year'")

        target_id = ev.get("target_union_id")
        if not target_id:
            errors.append(f"Event '{eid}' missing 'target_union_id'")
        elif target_id not in node_map:
            errors.append(f"Event '{eid}' target '{target_id}' not found in nodes")

        source_unions = ev.get("source_union_ids", [])
        if not isinstance(source_unions, list) or len(source_unions) == 0:
            errors.append(f"Event '{eid}' has empty or invalid 'source_union_ids'")
        else:
            for s_id in source_unions:
                if s_id not in node_map:
                    errors.append(f"Event '{eid}' source '{s_id}' not found in nodes")
                else:
                    s_node = node_map[s_id]
                    ev_year = ev.get("year")
                    if isinstance(ev_year, int) and isinstance(s_node.get("founded_year"), int):
                        if s_node["founded_year"] > ev_year:
                            errors.append(
                                f"Event '{eid}' occurs in {ev_year}, but source union '{s_id}' "
                                f"was founded later in {s_node['founded_year']}"
                            )

        for sid in ev.get("source_ids", []):
            if sid not in source_map:
                warnings.append(f"Event '{eid}' references undefined source_id '{sid}'")

    # Statistics
    oldest_year = 9999
    oldest_union = None
    for n in node_map.values():
        fy = n.get("founded_year")
        if fy and fy < oldest_year:
            oldest_year = fy
            oldest_union = n

    print("\n📊 Dataset Statistics:")
    print(f"   - Total Historical Unions (Nodes): {len(data.get('nodes', []))}")
    print(f"   - Total Transition Events (Edges): {len(data.get('events', []))}")
    print(f"   - Total Bibliographical Sources:   {len(data.get('sources', []))}")
    if oldest_union:
        print(f"   - Earliest Root Ancestor:         {oldest_union.get('canonical_name')} ({oldest_year})")

    if warnings:
        print(f"\n⚠️  Warnings ({len(warnings)}):")
        for w in warnings:
            print(f"   ⚠️  {w}")

    if errors:
        print(f"\n❌ Validation Failed with {len(errors)} error(s):")
        for e in errors:
            print(f"   ❌ {e}")
        return False

    print("\n✅ Graph integrity & schema validation passed!")
    return True

def main():
    print("Validating Master Affiliates Directory...")
    if not AFFILIATES_FILE.exists():
        print(f"❌ Master affiliates file missing: {AFFILIATES_FILE}", file=sys.stderr)
        sys.exit(1)

    with open(AFFILIATES_FILE, "r", encoding="utf-8") as f:
        affs = json.load(f)
    print(f"✅ Loaded {affs.get('total_affiliates', len(affs.get('affiliates', [])))} affiliates from master directory.")

    LINEAGES_DIR.mkdir(parents=True, exist_ok=True)
    files = list(LINEAGES_DIR.glob("*.json"))
    if not files:
        print("\nℹ️ No lineage datasets found in data/lineages/ yet.")
        return

    all_passed = True
    for f in sorted(files):
        if not validate_dataset(f):
            all_passed = False

    if not all_passed:
        sys.exit(1)

if __name__ == "__main__":
    main()
