import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import threading
import time
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import pytest

import operations_service
from operations_service import OperationsService, expected_report_date
from runtime_state import AlertJournal, JobBusy, JobTracker, atomic_json, read_json


ROOT = Path(__file__).resolve().parents[1]


def load_tool(name):
    spec = importlib.util.spec_from_file_location(name, ROOT / "tools" / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@pytest.fixture
def project(tmp_path, monkeypatch):
    monkeypatch.setattr(operations_service, "timestamp", lambda: "2026-11-28T18:00:00+08:00")
    bundle = {"meta": {"updated_at": "2026-11-28 17:00:00", "date": "2026-11-28"},
              "tab_strategy": {"report_date": "2026-11-27", "target_date": "2026-11-30", "title": "预案"},
              "tab_dingpan": {"trading_days": {"closest": "2026-11-27"},
                              "sources": {"market_overview": "fixture"}, "unavailable": []},
              "tab_focus": [{"code": "sz000001", "name": "测试", "candles": [{"close": 10}]}]}
    atomic_json(tmp_path / "mobile_app" / "bundle.json", bundle)
    atomic_json(tmp_path / "data" / "market_data_quality.json", {"target_date": "2026-11-27", "ok": True})
    (tmp_path / "data" / "trading_calendar_cache.csv").write_text(
        "trade_date\n2026-11-26\n2026-11-27\n2026-11-30\n2026-12-01\n", encoding="utf-8")
    return tmp_path


def test_weekend_dates_are_not_replaced_by_generation_date(project):
    result = OperationsService(project).snapshot()
    assert result["meta"]["report_date"] == result["meta"]["market_date"] == "2026-11-27"
    assert result["quality"]["freshness"] == "current"
    assert result["quality"]["status"] == "passed"
    assert result["alerts"]["active"] == []
    assert "candles" not in result["focus_pool"][0]


@pytest.mark.parametrize("raw,expected", [
    ({"target_date": "2026-08-11", "ok": True}, "date_mismatch"),
    ({"target_date": "2026-11-27", "ok": False}, "failed"),
    ({"target_date": "2026-11-27", "ok": True, "critical": [{"code": "gap"}]}, "failed"),
    ({"target_date": "2026-11-27", "ok": "true"}, "unknown"),
    ({"ok": True}, "unknown"), ({}, "unavailable"),
])
def test_quality_requires_explicit_pass_for_the_report_date(project, raw, expected):
    atomic_json(project / "data" / "market_data_quality.json", raw)
    result = OperationsService(project).snapshot()
    assert result["quality"]["status"] == expected
    assert any(a["key"] == "quality" for a in result["alerts"]["active"])


def test_missing_bundle_does_not_invent_dates_or_zero_values(project):
    (project / "mobile_app" / "bundle.json").write_text("{broken", encoding="utf-8")
    result = OperationsService(project).snapshot()
    assert result["meta"]["report_date"] is None
    assert result["quality"]["status"] == "unknown"
    assert result["focus_pool"] == []
    assert any(a["key"] == "bundle_missing" for a in result["alerts"]["active"])


def test_freshness_uses_covering_calendar_and_close_cutoff(project):
    path = project / "data" / "trading_calendar_cache.csv"
    assert expected_report_date(path, "2026-11-30T09:30:00+08:00") == "2026-11-27"
    assert expected_report_date(path, "2026-11-30T16:00:00+08:00") == "2026-11-30"
    assert expected_report_date(path, "2027-01-01T16:00:00+08:00") is None


def test_stale_plan_is_detected_even_if_quality_passed(project, monkeypatch):
    monkeypatch.setattr(operations_service, "timestamp", lambda: "2026-11-30T18:00:00+08:00")
    snapshot = OperationsService(project).snapshot()
    assert snapshot["quality"]["status"] == "passed"
    assert snapshot["quality"]["freshness"] == "stale"
    assert "stale_report" in {a["key"] for a in snapshot["alerts"]["active"]}


def test_alerts_deduplicate_survive_restart_and_record_recovery(tmp_path):
    path = tmp_path / "alerts.json"
    issue = {"key": "source:live", "severity": "warning", "title": "缺失", "detail": "待恢复"}
    journal = AlertJournal(path)
    journal.update([issue], "first")
    assert len(journal.update([issue], "second")["history"]) == 1
    result = AlertJournal(path).update([], "third")
    assert result["active"] == []
    assert result["history"][0]["state"] == "resolved"
    assert result["history"][1]["observed_at"] == "first"


def test_snapshots_have_stable_identity_and_do_not_mutate_inputs(project):
    path = project / "mobile_app" / "bundle.json"
    before = path.read_bytes()
    service = OperationsService(project)
    first, second = service.snapshot(), service.snapshot()
    assert first["snapshot_id"] == second["snapshot_id"]
    assert before == path.read_bytes()


def test_export_handles_offline_assets_and_only_existing_report_links(project):
    reports = project / "mobile_app" / "reports"
    atomic_json(reports / "manifest.json", {"plan": ["2026-11-28", "2026-11-27", "../../bad"]})
    (reports / "plan_2026-11-27.html").write_text("report", encoding="utf-8")
    index = project / "mobile_app" / "index.html"
    index.write_text("<html><!-- 当前状态 --></html>", encoding="utf-8")
    shell = project / "android_app" / "assets"
    shell.mkdir(parents=True)
    (shell / "index.html").write_text("<html><!-- 当前状态 -->shell custom content</html>", encoding="utf-8")
    service = OperationsService(project)
    result = service.export()
    service.export()
    assert result["reports"][0]["date"] == "2026-11-27"
    assert index.read_text(encoding="utf-8").count('id="operations-link"') == 1
    assert "window.__OPERATIONS__" in (project / "mobile_app" / "operations-data.js").read_text(encoding="utf-8")
    assert (project / "output" / "site" / "mobile" / "operations.html").exists()
    assert "shell custom content" in (shell / "index.html").read_text(encoding="utf-8")
    assert (shell / "operations-data.js").exists()


def test_atomic_replace_failure_keeps_previous_data_and_cleans_temp(tmp_path, monkeypatch):
    path = tmp_path / "bundle.json"
    atomic_json(path, {"old": True})
    monkeypatch.setattr(os, "replace", lambda *_: (_ for _ in ()).throw(PermissionError("locked")))
    with pytest.raises(PermissionError):
        atomic_json(path, {"new": True})
    assert read_json(path) == {"old": True}
    assert list(tmp_path.glob("*.tmp")) == []


def test_jobs_exclude_another_process_and_release_after_failure(tmp_path):
    tracker = JobTracker(tmp_path)
    tracker.begin("first")
    script = "from runtime_state import JobTracker,JobBusy; import sys\ntry: JobTracker(sys.argv[1]).begin('second')\nexcept JobBusy: sys.exit(23)"
    env = {**os.environ, "PYTHONPATH": str(ROOT / "src")}
    result = subprocess.run([sys.executable, "-c", script, str(tmp_path)], env=env, capture_output=True, timeout=10)
    assert result.returncode == 23, result.stderr
    assert JobTracker(tmp_path).current()["status"] == "running"
    with pytest.raises(RuntimeError):
        with tracker.step("fail"):
            raise RuntimeError("failure")
    tracker.finish("failed")
    assert tracker.current()["steps"][0]["status"] == "failed"
    tracker.begin("retry")
    tracker.finish()
    assert tracker.current()["status"] == "succeeded"


def test_exited_process_is_reported_as_interrupted(tmp_path):
    script = "from runtime_state import JobTracker; import sys,os\nt=JobTracker(sys.argv[1]);t.begin('crash');os._exit(0)"
    result = subprocess.run([sys.executable, "-c", script, str(tmp_path)],
                            env={**os.environ, "PYTHONPATH": str(ROOT / "src")}, capture_output=True, timeout=10)
    assert result.returncode == 0
    assert JobTracker(tmp_path).current()["status"] == "interrupted"


def test_http_reads_refresh_deduplication_and_workspace_boundary(project):
    tool = load_tool("run_mobile_server")
    entered, release = threading.Event(), threading.Event()
    calls = []

    def refresh():
        calls.append(1)
        entered.set()
        assert release.wait(5)

    runtime = tool.MobileRuntime(project, refresh=refresh)
    server = tool.create_server(runtime, port=0)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_port}"

    def get(path, method="GET"):
        with urlopen(Request(base + path, method=method), timeout=3) as response:
            return response.status, json.load(response)

    try:
        for path in tool.ROUTES:
            code, result = get(path + "?cache=none")
            assert code == 200 and result["schema_version"].startswith("operations")
        first = get("/api/refresh", "POST")
        assert entered.wait(2)
        second = get("/api/refresh")
        assert first[0] == second[0] == 202
        assert first[1]["job"]["job_id"] == second[1]["job"]["job_id"]
        assert second[1]["started"] is False and calls == [1]
        assert get("/api/jobs/current")[1]["data"]["status"] == "running"
        for path in ("/.env", "/src/operations_service.py", "/output/runtime/job.json", "/mobile_app/../.env"):
            with pytest.raises(HTTPError) as error:
                get(path)
            assert error.value.code == 404
    finally:
        release.set()
        server.shutdown()
        server.server_close()
        thread.join(3)
    for _ in range(100):
        if (project / "mobile_app" / "operations-data.js").exists():
            break
        time.sleep(.02)
    assert runtime.service.jobs.current()["status"] == "succeeded"


@pytest.mark.parametrize("fail", [False, True])
def test_daily_update_records_real_step_results(project, monkeypatch, fail):
    tool = load_tool("daily_auto_update")
    monkeypatch.setattr(tool, "PROJECT_ROOT", project)
    monkeypatch.setattr(tool, "_log", lambda *_: None)
    monkeypatch.setenv("QF_DATA_DIR", str(project / "data"))
    calls = []
    monkeypatch.setattr(tool, "_run_step", lambda name, cmd: calls.append(name) or not fail)
    assert tool.main([]) == (1 if fail else 0)
    snapshot = read_json(project / "mobile_app" / "operations.json")
    assert snapshot["job"]["status"] == ("failed" if fail else "succeeded")
    assert len(calls) == (1 if fail else 2)


def test_http_worker_failure_allows_retry_and_resolves_alert(project):
    tool = load_tool("run_mobile_server")
    def fail():
        raise RuntimeError("fixture private detail")
    runtime = tool.MobileRuntime(project, refresh=fail)
    runtime.service.jobs.begin("failed fixture")
    runtime._run()
    result = runtime.service.snapshot()
    assert result["job"]["status"] == "failed"
    assert "fixture private detail" not in json.dumps(result)
    assert any(a["key"].startswith("job_failed:") for a in result["alerts"]["active"])
    runtime.refresh = lambda: None
    runtime.service.jobs.begin("retry")
    runtime._run()
    result = runtime.service.snapshot()
    assert result["job"]["status"] == "succeeded"
    assert any(a["key"].startswith("job_failed:") and a["state"] == "resolved" for a in result["alerts"]["history"])


def test_mobile_aggregation_exports_the_same_bundle_and_operations(project, monkeypatch):
    import mobile_service as ms
    from types import SimpleNamespace
    monkeypatch.setattr(ms, "BASE_DIR", str(project))
    monkeypatch.setattr(ms, "OUTPUT_DIR", str(project / "output"))
    monkeypatch.setitem(sys.modules, "generate_history_bundles", SimpleNamespace(generate_all_history_bundles=lambda: None))
    aggregator = ms.MobileDataAggregator.__new__(ms.MobileDataAggregator)
    aggregator.output_dir = project / "output" / "mobile_api"
    aggregator.kaipanla = SimpleNamespace(get_zdt_count=lambda: {}, get_zhangting_tianti=lambda: {},
        get_plate_resumption=lambda **_: {}, get_panmian_timeline=lambda **_: [])
    aggregator.cls = SimpleNamespace(get_market_emotion=lambda: {}, get_mainline=lambda: {},
        get_today_tuyere=lambda: [], get_fund_heat=lambda **_: [])
    aggregator.dingpan = SimpleNamespace(build=lambda **_: {})
    aggregator._load_local_crowding = lambda: []
    aggregator._load_monitor_tracks = lambda: {}
    aggregator._build_strategy_plan = lambda *_, **kw: {"report_date": "2026-11-27", "target_date": "2026-11-30"}
    aggregator._build_focus_pool = lambda *_: []
    bundle = aggregator.build_full_bundle()
    for path in (project / "mobile_app" / "bundle.json", aggregator.output_dir / "bundle.json", project / "output" / "site" / "api" / "bundle.json"):
        assert read_json(path) == bundle
    assert read_json(project / "mobile_app" / "operations.json")["meta"]["report_date"] == "2026-11-27"
