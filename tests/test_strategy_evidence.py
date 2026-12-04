from copy import deepcopy
import json
import os
from pathlib import Path
import subprocess
import sys

import pytest

from operations_service import OperationsService
from report_audit import write_report_audit
from runtime_state import atomic_json
from strategy_evidence import inspect_strategy_evidence
from strategy_qualification import qualify_strategies
from test_strategy_qualification import event_metrics, plan, quality, record


REPORT = "2026-09-03"
TARGET = "2026-09-04"


def save_audit(data, plans, *, original_records=(), **updates):
    q = quality()
    q["strategy_qualification"] = qualify_strategies(
        plans, quality=q, validation_records=original_records, event_metrics=event_metrics(),
        report_date=REPORT, target_trade_date=TARGET)
    ctx = {"schema_version": "report-context/v1", "report_date": REPORT,
           "target_trade_date": TARGET, "scenario_plans": plans, "quality": q, **updates}
    return write_report_audit(data / "report_audit" / f"{REPORT}.json", report_date=REPORT,
                              context=ctx, lineage={"run_id": "fixture-run"})


def save_records(data, records):
    atomic_json(data / "strategy_validation.json", {"schema_version": "strategy-validation-set/v1", "records": records})


def inspect(data, **kwargs):
    return inspect_strategy_evidence(data, report_date=REPORT, target_trade_date=TARGET, **kwargs)


@pytest.fixture
def evidence(tmp_path):
    data = tmp_path / "data"
    p = plan()
    save_audit(data, [p])
    save_records(data, [record(p)])
    return data, p


def test_matching_evidence_never_upgrades_the_published_plan(evidence):
    data, _ = evidence
    before = {p: p.read_bytes() for p in data.rglob("*.json")}
    result = inspect(data)
    row = result["items"][0]
    assert result["audit"]["status"] == "loaded"
    assert row["status"] == "validated" and row["validation"]["sample_size"] == 10
    assert row["published_plan_state"] == "not_permitted"
    assert "plan_permitted" not in row and "execution_ready" not in row
    assert result["purpose"] == "inspection_only"
    assert {p: p.read_bytes() for p in data.rglob("*.json")} == before


def test_revocation_uses_last_record_and_keeps_published_state_historical(evidence):
    data, p = evidence
    valid = record(p)
    save_audit(data, [p], original_records=[valid])
    save_records(data, [valid, {**valid, "status": "revoked"}])
    row = inspect(data)["items"][0]
    assert row["status"] == "not_passed"
    assert row["published_plan_state"] == "permitted"
    assert "validation_status_mismatch" in row["issues"]


def test_threshold_change_invalidates_old_evidence(evidence):
    data, p = evidence
    changed = deepcopy(p)
    changed["trigger_rules"]["auction"][0]["value"] = .99
    save_audit(data, [changed])
    row = inspect(data)["items"][0]
    assert row["status"] == "rules_changed"
    assert row["rule_fingerprint"] != row["evidence_fingerprint"]


@pytest.mark.parametrize("patch,status", [
    ({"valid_until": REPORT}, "expired"),
    ({"valid_from": TARGET}, "not_yet_effective"),
    ({"evaluated_at": "2026-09-05T16:00:00+08:00"}, "not_yet_effective"),
    ({"sample_size": 999}, "invalid"),
    ({"method": "in_sample"}, "invalid"),
    ({"rule_version": "old"}, "rules_changed"),
    ({"samples": [{"sample_id": {"private": "nested"}}]}, "invalid"),
])
def test_status_explains_the_existing_contract_failure(evidence, patch, status):
    data, p = evidence
    save_records(data, [{**record(p), **patch}])
    row = inspect(data)["items"][0]
    assert row["status"] == status and row["reasons"] and row["next_step"]


@pytest.mark.parametrize("field,value", [
    ("trigger_rules", {}), ("invalidation_rules", []), ("position_floor", True),
    ("position_ceiling", 2), ("position_adjustment_rules", [{"rule_id": "incomplete"}]),
])
def test_matching_hash_does_not_replace_missing_machine_rules(evidence, field, value):
    data, p = evidence
    p[field] = value
    save_audit(data, [p])
    save_records(data, [record(p)])
    row = inspect(data)["items"][0]
    assert row["status"] == "unbound" and row["validation"] is None
    assert row["rule_fingerprint"] is None


@pytest.mark.parametrize("raw", ["broken", "[]", '{"schema_version":"strategy-validation-set/v1","records":[1]}'])
def test_bad_validation_file_does_not_break_operations(evidence, raw):
    data, _ = evidence
    (data / "strategy_validation.json").write_text(raw, encoding="utf-8")
    result = inspect(data)
    assert result["validation_file_status"] == "invalid"
    assert result["items"][0]["status"] == "invalid"
    assert "source_path" not in json.dumps(result)


def test_missing_record_is_distinct_from_missing_file(evidence):
    data, _ = evidence
    save_records(data, [])
    result = inspect(data)
    assert result["validation_file_status"] == "loaded" and result["items"][0]["status"] == "missing"
    (data / "strategy_validation.json").unlink()
    result = inspect(data)
    assert result["validation_file_status"] == "missing" and result["items"][0]["status"] == "missing"


def test_public_output_excludes_samples_paths_and_untrusted_nested_metadata(evidence):
    data, p = evidence
    r = record(p)
    r.update(source=r"C:\private\research", evidence_ref="https://private.invalid/report?token=secret",
             private_note={"password": "secret"})
    r["samples"][0]["private_trade"] = "secret"
    save_records(data, [r])
    result = inspect(data)
    assert result["items"][0]["validation"]["source_provided"]
    encoded = json.dumps(result)
    for value in ("private", "secret", "net_return", '"samples"', "source_path"):
        assert value not in encoded
    json.dumps(result, allow_nan=False)


@pytest.mark.parametrize("change,expected", [
    ("report_date", "date_mismatch"), ("target_date", "date_mismatch"),
    ("tamper", "fingerprint_mismatch"), ("bad_schema", "invalid"),
    ("bad_ids", "invalid"), ("duplicate_ids", "invalid"), ("no_rules", "rules_missing"),
])
def test_audit_must_match_dates_integrity_and_unique_strategy_ids(evidence, change, expected):
    data, p = evidence
    path = data / "report_audit" / f"{REPORT}.json"
    doc = json.loads(path.read_text(encoding="utf-8"))
    ctx = doc["context"]
    if change == "report_date":
        ctx["report_date"] = "2026-09-02"
    elif change == "target_date":
        ctx["target_trade_date"] = "2026-09-07"
    elif change == "tamper":
        ctx["scenario_plans"][0]["trigger_rules"]["auction"][0]["value"] = .99
    elif change == "bad_schema":
        ctx["schema_version"] = "old"
    elif change == "bad_ids":
        ctx["scenario_plans"][0]["scenario_id"] = []
    elif change == "duplicate_ids":
        ctx["scenario_plans"] = [p, p]
    elif change == "no_rules":
        ctx["scenario_plans"] = []
    if change == "tamper":
        atomic_json(path, doc)
    else:
        write_report_audit(path, report_date=REPORT, context=ctx, lineage=doc["lineage"])
    result = inspect(data)
    assert result["audit"]["status"] == expected
    assert result["items"] == []


@pytest.mark.parametrize("raw", ["not JSON", "null", '[1]', '{"number":NaN}', '{"number":1e999}'])
def test_malformed_audit_has_a_safe_empty_state(evidence, raw):
    data, _ = evidence
    (data / "report_audit" / f"{REPORT}.json").write_text(raw, encoding="utf-8")
    assert inspect(data)["audit"]["status"] == "invalid"


def test_missing_audit_does_not_match_prose_to_a_strategy_by_name(evidence):
    data, p = evidence
    (data / "report_audit" / f"{REPORT}.json").unlink()
    result = inspect(data, scenarios=[{"name": p["title"], "id": p["scenario_id"]}])
    assert result["audit"]["status"] == "missing" and result["items"] == []
    assert result["text_scenarios"][0]["status"] == "unbound"
    assert result["summary"]["validated"] == 0


@pytest.mark.parametrize("report,target", [("../../elsewhere", TARGET), (REPORT, None), (REPORT, "2026-09-02")])
def test_dates_are_checked_before_building_an_audit_path(tmp_path, report, target):
    result = inspect_strategy_evidence(tmp_path, report_date=report, target_trade_date=target)
    assert result["audit"]["status"] == "dates_missing" and result["items"] == []


def test_operations_export_includes_evidence_and_alert_lifecycle(evidence):
    data, p = evidence
    root = data.parent
    atomic_json(root / "mobile_app" / "bundle.json", {"tab_strategy": {
        "report_date": REPORT, "target_date": TARGET, "scenarios": [{"name": p["title"]}]}})
    service = OperationsService(root)
    first = service.export()
    assert first["strategy_evidence"]["summary"]["validated"] == 1
    resource = service.resource("strategy-evidence")
    assert resource["data"] == first["strategy_evidence"]
    assert resource["snapshot_id"] == first["snapshot_id"]
    save_records(data, [{**record(p), "status": "revoked"}])
    revoked = service.snapshot()
    assert revoked["snapshot_id"] != first["snapshot_id"]
    assert any(a["key"] == "strategy_evidence" for a in revoked["alerts"]["active"])
    save_records(data, [record(p)])
    restored = service.export()
    assert any(a["key"] == "strategy_evidence" and a["state"] == "resolved" for a in restored["alerts"]["history"])
    assert json.loads((root / "mobile_app" / "operations.json").read_text(encoding="utf-8"))["strategy_evidence"] == resource["data"]


def test_inspection_import_does_not_import_mutating_paths_module(tmp_path):
    root = Path(__file__).resolve().parents[1]
    code = "import strategy_evidence,sys; assert 'paths' not in sys.modules"
    result = subprocess.run([sys.executable, "-c", code], cwd=tmp_path,
                            env={**os.environ, "PYTHONPATH": str(root / "src")}, capture_output=True, timeout=10)
    assert result.returncode == 0, result.stderr.decode("utf-8", errors="replace")
