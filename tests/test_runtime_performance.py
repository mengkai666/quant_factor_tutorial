"""性能与防卡死优化回归测试。"""
import json
import os
import sys
import time
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
sys.path.insert(0, str(ROOT / "tools"))


def test_direct_domestic_clients_bypass_proxy_env():
    """国内直连客户端应显式关闭 trust_env，避免代理环境变量导致挂起或超时。"""
    from data_sources.cls_client import CLSClient
    from data_sources.kaipanla_client import KaiPanLaClient

    cls = CLSClient()
    kpl = KaiPanLaClient()
    assert cls.session.trust_env is False
    assert kpl.session.trust_env is False


def test_crowding_replay_timeline_matches_per_day_choose_rule():
    """单趟扫描 _build_choices_timeline 与逐日调用 choose_rule 结果应完全一致。"""
    from crowding_replay import _build_choices_timeline, choose_rule

    dates = ["2026-10-10", "2026-10-11", "2026-10-12", "2026-10-13", "2026-10-14", "2026-10-15"]
    events_by_rule = {
        "baseline": [
            {"date": "2026-10-01", "known_on": "2026-10-10", "success": True},
            {"date": "2026-10-02", "known_on": "2026-10-11", "success": False},
            {"date": "2026-10-03", "known_on": "2026-10-12", "success": True},
            {"date": "2026-10-04", "known_on": None, "success": None},
        ],
        "earlier": [
            {"date": "2026-10-01", "known_on": "2026-10-10", "success": True},
            {"date": "2026-10-02", "known_on": "2026-10-11", "success": True},
            {"date": "2026-10-03", "known_on": "2026-10-13", "success": True},
        ],
    }
    timeline = _build_choices_timeline(events_by_rule, dates, min_samples=2, min_entry_days=2)
    for d in dates:
        assert timeline[d] == choose_rule(events_by_rule, d, min_samples=2, min_entry_days=2)


def test_generate_history_bundles_incremental_reuse(tmp_path, monkeypatch):
    """未变更历史日期的 HTML 报告应直接复用已缓存 bundle，不再重解析 HTML。"""
    import generate_history_bundles as ghb

    monkeypatch.setattr(ghb, "PROJECT_ROOT", tmp_path)
    reports_dir = tmp_path / "output" / "site" / "reports"
    reports_dir.mkdir(parents=True)
    html_file = reports_dir / "2026-11-20.html"
    html_file.write_text("<html><div class='dbd-gauge-score'>65</div></html>", encoding="utf-8")

    # 构造已新鲜缓存的历史 bundle，mtime 晚于 HTML
    hist_dir = tmp_path / "output" / "mobile_api" / "history"
    hist_dir.mkdir(parents=True)
    cached_bundle = {
        "meta": {"date": "2026-11-20"},
        "tab_mood": {"degree": 65, "status_text": "活跃分歧期", "zt_count": 50, "dt_count": 3, "tianti_stocks": [{"name": "龙头A", "height": 4}]},
        "tab_strategy": {"recommended_position": "3 成"},
    }
    bundle_file = hist_dir / "bundle_2026-11-20.json"
    bundle_file.write_text(json.dumps(cached_bundle, ensure_ascii=False), encoding="utf-8")
    now_ts = time.time() + 10
    os.utime(bundle_file, (now_ts, now_ts))

    (tmp_path / "mobile_app").mkdir(parents=True)

    parse_calls = []
    orig_parse = ghb.parse_report_html

    def tracking_parse(path):
        parse_calls.append(path.name)
        return orig_parse(path)

    monkeypatch.setattr(ghb, "parse_report_html", tracking_parse)

    idx = ghb.generate_all_history_bundles()
    assert parse_calls == []
    assert len(idx) == 1
    assert idx[0]["date"] == "2026-11-20"
    assert (tmp_path / "mobile_app" / "history" / "bundle_2026-11-20.json").exists()
    assert (tmp_path / "output" / "site" / "api" / "history" / "bundle_2026-11-20.json").exists()


def test_phase_resonance_fetch_sectors_preserves_stdout_and_stderr(tmp_path, monkeypatch):
    """多线程拉取板块日线后，进程全局 sys.stdout / sys.stderr 必须完好恢复且不丢后续打印。"""
    import types
    import phase_resonance as pr

    cache_file = tmp_path / "ths.json"
    monkeypatch.setattr(pr, "THS_CACHE", str(cache_file))

    def fake_board(symbol, start_date, end_date):
        print(f"noisy worker stdout {symbol}")
        sys.stderr.write(f"noisy worker stderr {symbol}\n")
        return pd.DataFrame({
            "日期": ["2026-11-25", "2026-11-26"],
            "收盘价": [100.0, 102.0],
            "最高价": [101.0, 103.0],
            "最低价": [99.0, 100.0],
            "成交额": [1e8, 1.2e8],
        })

    fake_ak = types.SimpleNamespace(
        stock_board_industry_summary_ths=lambda: pd.DataFrame({"板块": [f"板块{i}" for i in range(24)]}),
        stock_board_industry_index_ths=fake_board,
    )
    monkeypatch.setitem(sys.modules, "akshare", fake_ak)

    orig_out, orig_err = sys.stdout, sys.stderr
    res = pr.fetch_sectors("2026-11-26", need_start="2026-11-25", force=True)
    assert sys.stdout is orig_out
    assert sys.stderr is orig_err
    assert len(res) == 24

