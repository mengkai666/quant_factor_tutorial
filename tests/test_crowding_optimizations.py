"""全面验证抱团板块、个股、可转债及自学习优化升级的回归测试套件。"""
import csv
import json
from pathlib import Path

import pytest

from cb_redemption_utils import parse_redemption_fields
from crowding_concept_data import collect_business_profiles
from crowding_concepts import build_concepts
from crowding_monitor_ext import (
    compute_sliding_release,
    enrich_and_merge_cb_rows,
    load_cninfo_reset_notices,
)
from crowding_tomorrow_ext import build_cb_tracks, build_stock_tracks, enhance_sector_plans
from crowding_view import _compact_html_payload
from dragon_self_learning import record_and_evolve_learning, render_self_learning_panel_html


def test_parse_redemption_fields_covers_shield_counting_and_expiry():
    # 暂不赎回附带重算日倒计时
    res_g = parse_redemption_fields(
        {
            "redeem_icon": "G",
            "redeem_count": "<span>0/15 | 30</span>",
            "force_redeem": "本次不提前赎回，自2026年11月28日后首个交易日重新计算",
            "recount_dt": "2026-11-30",
            "redeem_real_days": 0,
            "redeem_count_days": 15,
            "redeem_total_days": 30,
        },
        conversion_start="2024-01-01",
        report_date="2026-11-25",
    )
    assert res_g["redeem_count"] == "0/15 | 30"
    assert "5 个自然日" in res_g["redemption_countdown"]
    assert res_g["recount_dt"] == "2026-11-30"

    # 强赎计数进行中
    res_cnt = parse_redemption_fields(
        {
            "redeem_real_days": 9,
            "redeem_count_days": 15,
            "redeem_total_days": 30,
            "redeem_remain_days": 6,
            "redeem_count": "9/15 | 30",
        },
        conversion_start="2024-01-01",
        report_date="2026-11-25",
    )
    assert "9/15" in res_cnt["redemption_countdown"]
    assert "6 个交易日" in res_cnt["redemption_countdown"]

    # 最后交易到期优先拦截（即使带R标记也不与普通强赎混为一谈）
    res_exp = parse_redemption_fields(
        {"redeem_icon": "R", "delist_dt": "2026-11-25", "redeem_count": "临近到期 <span>!</span><br>2026-11-25 最后交易"},
        report_date="2026-11-25",
    )
    assert "临近到期" in res_exp["redemption_countdown"]
    assert "<span>" not in (res_exp["redeem_count"] or "")


def test_cb_dual_track_surfaces_speculative_t0_and_resonance_while_blocking_announced_redemption():
    bond_plans = [
        {
            "code": "123273", "name": "三江转债", "stock_name": "三江示例",
            "tier": 3, "eligible_for_confirmation": False,
            "premium": 152.0, "amount_yi": 78.7, "r1": 19.69, "stock_r1": 1.2, "remaining_issue_yi": 2.4,
        },
        {
            "code": "118027", "name": "宏图转债", "stock_name": "宏图高科",
            "tier": 1, "eligible_for_confirmation": True,
            "premium": 28.0, "amount_yi": 4.2, "r1": 20.0, "stock_r1": 10.0, "remaining_issue_yi": 1.8,
        },
        {
            "code": "113999", "name": "退市高危债", "stock_name": "退市正股",
            "tier": 3, "eligible_for_confirmation": False,
            "premium": 180.0, "amount_yi": 12.0, "r1": 8.0, "stock_r1": 10.0, "remaining_issue_yi": 0.8,
        },
    ]
    raw_bonds = [
        {"code": "123273", "stock_code": "sz002190", "redemption_countdown": "未到转股期（2027-01-01起转股）", "resonance_level": "债强股弱·纯筹码博弈", "stock_streak": 0},
        {"code": "118027", "stock_code": "sh688276", "redemption_countdown": "安全期 · 强赎计数 0/15 天", "resonance_level": "股债双飞共振", "stock_streak": 2},
        {"code": "113999", "stock_code": "sh600999", "redeem_dt": "2026-11-28", "redemption_countdown": "已公告强赎（赎回登记/执行 2026-11-28）", "stock_streak": 1},
    ]
    tracks = build_cb_tracks(bond_plans, raw_bonds)
    spec_codes = [r["code"] for r in tracks["speculative_bond_rows"]]
    res_codes = [r["code"] for r in tracks["cb_stock_resonance_rows"]]
    assert "123273" in spec_codes
    assert "113999" not in spec_codes  # 已公告强赎严禁进入T+0观察池
    assert "118027" in res_codes
    assert "113999" not in res_codes


def test_enrich_and_merge_cb_rows_adds_new_active_bonds_when_same_day_present():
    day = "2026-11-25"
    baseline_bonds = [
        {
            "code": "111012", "name": "福新转债", "stock_code": "sh603283", "stock_name": "赛腾",
            "theme": "PCB", "stage": "高关注", "source_date": day, "close": 728.0, "r1": 1.6,
            "amount_yi": 33.9, "premium_pct": 120.0, "remaining_issue_yi": 1.5, "stock_r1": -4.0,
            "stock_events": [], "conversion_start": "2023-01-01", "redemption_status": "待核对",
            "redemption_blocked": False,
        }
    ]
    evidence = {
        "bond_market": {"rows": [
            {"code": "118027", "name": "宏图转债", "quote_date": day, "trade": 210.0, "changepercent": 20.0, "amount": 5.5e8},
        ]},
        "bond_terms": {"retrieved_at": day + "T15:05:00+08:00", "rows": [
            {"bond_id": "118027", "stock_id": "688276", "stock_nm": "航天宏图", "convert_price": "15.0", "sprice": "22.5", "curr_iss_amt": "3.1", "convert_dt": "2024-06-01", "redeem_real_days": 3, "redeem_count_days": 15, "redeem_total_days": 30, "redeem_remain_days": 12, "redeem_count": "3/15 | 30"},
        ]},
        "bond_quotes": {},
    }
    by_stock = {"sh688276": {"code": "sh688276", "name": "航天宏图", "r1": 20.0, "events": [], "sector": "卫星航天"}}
    merged = enrich_and_merge_cb_rows(
        baseline_bonds, by_stock=by_stock,
        bond_market={"118027": evidence["bond_market"]["rows"][0]},
        bond_quotes={}, evidence=evidence, day=day, terms_time=day + "T15:05:00+08:00",
    )
    codes = {r["code"] for r in merged}
    assert {"111012", "118027"} <= codes
    ht = next(r for r in merged if r["code"] == "118027")
    assert ht["resonance_level"] == "股债双飞共振"
    assert "3/15" in ht["redemption_countdown"]


def test_stock_tracks_and_3d_sector_ranking_surface_high_dragons_over_first_board_pulse():
    report = {
        "report_date": "2026-11-25",
        "sectors": [
            {"name": "流感", "date": "2026-11-25", "count": 10, "members": [{"code": f"sz0000{i}", "name": f"药{i}", "height_text": "首板"} for i in range(10)]},
            {"name": "PCB", "date": "2026-11-25", "count": 2, "members": [{"code": "sz002579", "name": "中京电子", "height_text": "5连板"}, {"code": "sz002916", "name": "深南电路", "height_text": "2连板"}]},
        ],
        "stocks": [
            {
                "code": "sz002579", "name": "中京电子", "r1": 10.0, "r5": 45.0, "r20": 75.0, "amount_yi": 18.5,
                "flags": [], "metrics": [], "concept": {"primary": "PCB"},
                "index_series": [{"close": 100.0}] * 21,
            },
            {
                "code": "sz002148", "name": "北纬科技", "r1": -9.99, "r5": -15.0, "r20": 55.0, "amount_yi": 6.2,
                "flags": ["公告已确认"], "metrics": [], "concept": {"primary": "AI应用"},
                "index_series": [{"close": 100.0}] * 21,
            },
        ],
    }
    plans_raw = [
        {"name": "流感", "priority": 1, "count": 10, "continuation_count": 0},
        {"name": "PCB", "priority": 1, "count": 2, "continuation_count": 2},
    ]
    ranked = enhance_sector_plans(plans_raw, report)
    assert ranked[0]["name"] == "PCB"
    assert ranked[0]["sector_type"] == "主升连板主线"
    assert ranked[1]["is_first_board_pulse"] is True

    stock_plans = [
        {"code": "sz002579", "price_structure": {"ready": True, "close": 15.0, "ma10": 11.0, "extension_atr": 3.1, "one_price": False}, "concept": {"primary": "PCB"}},
        {"code": "sz002148", "price_structure": {"ready": True, "close": 9.0, "ma10": 10.5, "extension_atr": -1.2, "one_price": False}, "concept": {"primary": "AI应用"}},
    ]
    tracks = build_stock_tracks(report, stock_plans)
    assert tracks["space_dragon_rows"][0]["code"] == "sz002579"
    assert tracks["space_dragon_rows"][0]["limit_streak"] == 5
    assert tracks["trend_core_rows"][0]["code"] == "sz002579"
    assert tracks["broken_recovery_rows"][0]["code"] == "sz002148"


def test_cninfo_auto_notices_and_sliding_release_window():
    import tempfile
    with tempfile.TemporaryDirectory() as td:
        p = Path(td) / "cninfo_announcement_cache.csv"
        with p.open("w", encoding="utf-8", newline="") as fh:
            w = csv.writer(fh)
            w.writerow(["code", "query_date", "ann_date", "title", "type", "severity", "url", "fetched_at"])
            w.writerow(["002579", "20261125", "20261124", "关于股票交易严重异常波动的公告", "", "1", "https://example.com/a", "2026-11-24"])
            w.writerow(["002579", "20261126", "20261126", "未来日期严重异常波动公告", "", "1", "https://example.com/b", "2026-11-26"])
        notices = load_cninfo_reset_notices(Path(td), "2026-11-25")
        assert len(notices) == 1
        assert notices[0]["event_date"] == "2026-11-24"
        assert notices[0]["code"] == "sz002579"

    # 构造前高暴涨起点的滑窗预测：T+1 移出低基数后偏离释放
    dates = [f"2026-11-{i:02d}" for i in range(1, 15)]
    rows = [{"date": dates[0], "close": 10.0}] + [{"date": d, "close": 18.0} for d in dates[1:]]
    idx = [{"date": d, "close": 100.0} for d in dates]
    sr = compute_sliding_release(rows, idx, dates, dates[-1], window_days=10, horizon=3)
    assert len(sr) == 3
    assert sr[0]["offset"] == "T+1"
    assert sr[0]["next_cap_pct"] is not None


def test_business_profile_cache_avoids_repeat_http_calls(tmp_path, monkeypatch):
    calls = []
    import crowding_concept_data as ccd

    def fake_fetch(code):
        calls.append(code)
        return {
            "code": code, "company": "示例公司", "business": "印制电路板PCB研发制造",
            "website": "", "url": "https://example.com", "provider": "test",
            "published_at": None, "observed_at": "2026-11-25T16:00:00+08:00",
            "limitation": "test",
        }

    monkeypatch.setattr(ccd, "fetch_business_profile", fake_fetch)
    p1, e1 = collect_business_profiles(["sz002579"], data_dir=tmp_path)
    p2, e2 = collect_business_profiles(["sz002579"], data_dir=tmp_path)
    assert len(calls) == 1  # 第二次完全命中持久化缓存
    assert p1["sz002579"]["business"] == p2["sz002579"]["business"]
    assert not e1 and not e2


def test_self_learning_reconciles_real_t1_and_never_hardcodes_fake_stats(tmp_path):
    data_dir = tmp_path / "data"
    data_dir.mkdir()
    with (data_dir / "price_history_cache.csv").open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["code", "date", "close_raw", "close_qfq"])
        w.writerow(["sz002579", "2026-11-24", "10.0", "10.0"])
        w.writerow(["sz002579", "2026-11-25", "11.0", "11.0"])
        w.writerow(["sz002148", "2026-11-24", "20.0", "20.0"])
        w.writerow(["sz002148", "2026-11-25", "18.0", "18.0"])
    with (data_dir / "涨停历史缓存.csv").open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["日期", "类型", "代码", "名称", "连板数"])
        w.writerow(["20261124", "ZT", "sz002579", "中京电子", "4"])
        w.writerow(["20261125", "ZT", "sz002579", "中京电子", "5"])

    cache_file = data_dir / "learning.json"
    # 写入昨日(11-24)未核验记录
    record_and_evolve_learning(
        "2026-11-24",
        {"code": "002148", "name": "北纬科技", "type": "老龙", "status": "分歧", "next_day_perf": None},
        {"code": "002579", "name": "中京电子", "type": "4板龙", "feature": "4板", "next_open": None, "result": "待次日对账"},
        data_dir=data_dir,
        cache_path=cache_file,
    )
    # 模拟11-25盘后调用，应真实核验11-24记录并生成100.0%真胜率且不含写死81.8%/华升股份
    db = record_and_evolve_learning(
        "2026-11-25",
        {"code": "002148", "name": "北纬科技", "type": "老龙", "status": "跌停", "next_day_perf": None},
        {"code": "002579", "name": "中京电子", "type": "5板龙", "feature": "5板", "next_open": None, "result": "待次日对账"},
        data_dir=data_dir,
        cache_path=cache_file,
    )
    s_24 = next(s for s in db["samples"] if s["date"] == "2026-11-24")
    assert s_24["verified"] is True
    assert s_24["old_dragon"]["next_day_perf"] == pytest.approx(-10.0)
    assert s_24["new_dragon"]["next_day_perf"] == pytest.approx(10.0)
    assert db["stats"]["stock_resonance_win_rate"] == 100.0
    html_out = render_self_learning_panel_html(db)
    assert "81.8%" not in html_out
    assert "华升股份" not in html_out
    assert "100.0%" in html_out


def test_compact_html_payload_slims_large_universe_cleanly():
    prices = {f"sz{i:06d}": [10.123456, 10.234567] for i in range(600)}
    sr = {
        "dates": ["2026-11-24", "2026-11-25"],
        "names": {k: k for k in prices},
        "prices": prices,
        "top15": {k: "00" for k in prices},
        "scores": {"2026-11-25": {k: float(i) for i, k in enumerate(prices)}},
        "windows": {"2": {"days": [{"date": "2026-11-25", "selected": {"sz000001": True}, "support": {}, "pools": {k: "boundary" for k in prices}}]}},
    }
    res = {"paths": {"sz000002": [{"date": "2026-11-25", "close": 12.3456}]}, "tracking": None, "screening_replay": sr}
    compact = _compact_html_payload(res, {"sz000002": "测试"})
    assert len(compact["screening_replay"]["prices"]) < 400
    assert "sz000001" in compact["screening_replay"]["prices"]
    assert "sz000002" in compact["screening_replay"]["prices"]
    # 原始字典未被就地破坏
    assert len(res["screening_replay"]["prices"]) == 600


def test_build_concepts_flags_cross_industry_spillover_via_security_master(tmp_path):
    data_dir = tmp_path / "data"
    data_dir.mkdir()
    with (data_dir / "security_master.csv").open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["code", "name", "market", "industry", "status", "is_st", "tradable", "updated_at", "source"])
        w.writerow(["sh603960", "克来机电", "sh", "通用设备", "active", "False", "True", "", "akshare"])
    report = {
        "report_date": "2026-11-25",
        "stocks": [{"code": "sh603960", "name": "克来机电", "r1": 10.0, "amount_yi": 5.0, "price_as_of": "2026-11-25", "flags": []}],
    }
    evidence = {
        "data_dir": str(data_dir),
        "fetched_at": "2026-11-25T15:10:00+08:00",
        "business_profiles": {
            "sh603960": {
                "code": "sh603960", "company": "克来机电", "business": "柔性自动化装备与工业机器人系统",
                "observed_at": "2026-11-25T15:10:00+08:00", "published_at": None, "url": "https://example.com", "provider": "test",
            }
        },
        "market_raw": {
            "date": "2026-11-25",
            "errcode": 0,
            "list": [{
                "ZSName": "算力",
                "StockList": [[
                    "sh603960", "克来机电", "", "", "", "", "", "", "", "4连板", "", "光模块", "", "", "", "", "光模块", "CPO配套"
                ]],
            }],
        },
    }
    res = build_concepts(report, evidence, registry={})
    info = res["sh603960"]
    assert info["security_master_industry"] == "通用设备"
    assert "跨界" in info["concept_alignment"]
    assert any("行业交叉校验" in b for b in info["boundaries"])


def test_cb_stock_resonance_pool_offline_redemption_and_high_premium_isolation(tmp_path):
    from cb_stock_resonance_pool import render_cb_stock_resonance_panel_html, scan_cb_stock_resonance_pool

    data_dir = tmp_path / "data"
    out_dir = tmp_path / "output"
    ev_dir = data_dir / "cb_daily_snapshots" / "evidence" / "2026-11-25"
    ev_dir.mkdir(parents=True)
    out_dir.mkdir(parents=True)

    (ev_dir / "redemption.json").write_text(json.dumps({
        "rows": [
            {"bond_id": "118027", "redeem_real_days": 2, "redeem_count_days": 15, "redeem_total_days": 30, "redeem_remain_days": 13, "redeem_count": "2/15 | 30"},
            {"bond_id": "123273", "convert_dt": "2027-01-01", "redeem_real_days": 0, "redeem_count_days": 15},
            {"bond_id": "113999", "redeem_dt": "2026-11-28", "redeem_icon": "R", "redeem_count": "已公告强赎"},
        ]
    }), encoding="utf-8")

    (out_dir / "主线抱团与异动监控_2026-11-25.json").write_text(json.dumps({
        "report_date": "2026-11-25",
        "stocks": [
            {"code": "sh688276", "name": "航天宏图", "price": 25.0, "r1": 20.0, "amount_yi": 6.0},
            {"code": "sz002190", "name": "三江正股", "price": 12.0, "r1": -3.0, "amount_yi": 4.0},
            {"code": "sh600999", "name": "高危正股", "price": 10.0, "r1": 10.0, "amount_yi": 5.0},
        ],
        "bonds": [
            {"code": "118027", "name": "宏图转债", "stock_code": "sh688276", "stock_name": "航天宏图", "price": 185.0, "r1": 20.0, "amount_yi": 12.0, "premium": 35.0, "stock_r1": 20.0},
            {"code": "123273", "name": "三江转债", "stock_code": "sz002190", "stock_name": "三江正股", "price": 468.0, "r1": 19.6, "amount_yi": 78.7, "premium": 620.0, "stock_r1": -3.0},
            {"code": "113999", "name": "强赎危债", "stock_code": "sh600999", "stock_name": "高危正股", "price": 160.0, "r1": 12.0, "amount_yi": 10.0, "premium": 120.0, "stock_r1": 10.0},
        ],
    }), encoding="utf-8")

    items = scan_cb_stock_resonance_pool("2026-11-25", allow_network=False, data_dir=data_dir, output_dir=out_dir)
    by_code = {x["cb_code"]: x for x in items}
    assert by_code["118027"]["tier_badge"] == "🔥 低溢双飞"
    assert "2/15" in by_code["118027"]["redemption_countdown"]
    assert by_code["123273"]["tier_badge"] == "🎰 高溢纯筹码T+0"
    assert by_code["113999"]["is_redemption_danger"] is True
    assert by_code["113999"]["pos"] == "0 仓位"
    # 强赎红线必须排在正常双飞之后
    assert items.index(by_code["118027"]) < items.index(by_code["113999"])
    html_panel = render_cb_stock_resonance_panel_html("2026-11-25", allow_network=False, data_dir=data_dir, output_dir=out_dir)
    assert "宏图转债" in html_panel and "已公告强赎" in html_panel


def test_crowding_embedded_same_day_omits_stale_archive_banner(tmp_path):
    from crowding_embedded import render_saved_sections
    arch = tmp_path / "crowding_monitor" / "embedded_research.json"
    arch.parent.mkdir(parents=True)
    arch.write_text(json.dumps({
        "main_report_date": "2026-11-25",
        "sections": [
            {"key": "baotuan-deep-analysis", "section_date": "2026-11-25", "html": "<!-- baotuan-deep-analysis:start --><p>同日正文</p><!-- baotuan-deep-analysis:end -->"},
        ],
    }), encoding="utf-8")
    same_day = render_saved_sections("2026-11-25", output_dir=tmp_path)
    assert "历史留档" not in same_day["baotuan-deep-analysis"]
    assert "同日正文" in same_day["baotuan-deep-analysis"]


def test_mobile_service_loads_monitor_tracks_and_offline_klines(tmp_path, monkeypatch):
    import mobile_service as ms

    data_dir = tmp_path / "data"
    out_dir = tmp_path / "output"
    data_dir.mkdir()
    out_dir.mkdir()
    (out_dir / "主线抱团与异动监控_2026-11-25.json").write_text(json.dumps({
        "report_date": "2026-11-25",
        "baseline_date": "2026-11-25",
        "tomorrow": {
            "sectors": [{"name": "PCB", "sector_type": "主升连板主线", "max_height": 5, "count": 3, "continuation_count": 2, "composite_score": 48.0}],
            "decision": {
                "space_dragon_rows": [{"name": "中京电子", "code": "sz002579", "limit_streak": 5, "sector": "PCB", "tactics": "低吸", "invalidation": "破MA5"}],
                "speculative_bond_rows": [{"name": "三江转债", "code": "123273", "premium_pct": 620.0}],
                "cb_stock_resonance_rows": [{"name": "宏图转债", "code": "118027"}],
            },
        },
    }), encoding="utf-8")

    with (data_dir / "price_history_cache.csv").open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["code", "date", "close_raw", "close_qfq"])
        for i in range(15):
            w.writerow(["sz002579", f"2026-11-{i + 10:02d}", f"{10 + i * 0.5}", f"{10 + i * 0.5}"])

    monkeypatch.setattr(ms, "OUTPUT_DIR", str(out_dir))
    monkeypatch.setattr(ms, "BASE_DIR", str(tmp_path))

    class FakeBs:
        @staticmethod
        def login():
            raise RuntimeError("offline")

    import sys
    monkeypatch.setitem(sys.modules, "baostock", FakeBs)
    agg = ms.MobileDataAggregator(output_dir=str(out_dir / "mobile_api"))
    tracks = agg._load_monitor_tracks()
    assert tracks["space_dragons"][0]["name"] == "中京电子"
    assert tracks["cb_stock_resonance"][0]["name"] == "宏图转债"

    pool = [{"name": "中京电子", "code": "sz002579", "sector": "PCB"}]
    agg._batch_enrich_klines(pool)
    assert len(pool[0]["candles"]) == 15
    assert "abnormal" in pool[0]


def test_mainline_report_embeds_baotuan_and_cb_resonance_with_8digit_date(tmp_path, monkeypatch):
    """验证 8 位日期输入与模块级 OUTPUT_DIR 下，主报告正常嵌入抱团与股债共振板块。"""
    import inspect
    import pandas as pd
    import crowding_monitor_data
    import 主线强度追踪 as m

    # 1. 确保 OUTPUT_DIR 在模块全局作用域存在，避免 generate_html 触发 NameError
    assert hasattr(m, "OUTPUT_DIR")
    # 2. 确保 collect 不再引用未定义的 data_dir 自由变量
    src_collect = inspect.getsource(crowding_monitor_data.collect)
    assert "data_dir=None" in src_collect
    assert "resolve_data_dir(data_dir)" in src_collect

    out_dir = tmp_path / "output"
    out_dir.mkdir()
    out_html = out_dir / "主线强度追踪.html"
    monkeypatch.setenv("QF_BLOCK_NETWORK", "1")
    # 只重定向 OUTPUT_HTML 时也应自动隔离到同级目录，防止测试污染生产 embedded_research.json
    monkeypatch.setattr(m, "OUTPUT_HTML", str(out_html))
    monkeypatch.setattr(m, "build_phase_resonance", lambda *a, **k: None, raising=False)

    import baotuan_fusion_section as bfs
    import cb_stock_resonance_pool as csr

    seen_dates = []

    def fake_baotuan(report_date="", echelon=None, is_site_mode=False, prefix=""):
        seen_dates.append(("baotuan", report_date))
        return (
            f'<!-- baotuan-deep-analysis:start --><section id="sec-baotuan-focus">'
            f'<h2>核心重点 · 抱团板块、个股与转债 {report_date}</h2></section>'
            f'<!-- baotuan-deep-analysis:end -->'
        )

    def fake_cb_res(target_date="", allow_network=True, data_dir=None, output_dir=None):
        seen_dates.append(("cb_res", target_date))
        return (
            f'<!-- cb-stock-resonance-pool:start --><section id="sec-cb-stock-resonance">'
            f'<h2>股债共振双飞天梯池 {target_date}</h2></section>'
            f'<!-- cb-stock-resonance-pool:end -->'
        )

    monkeypatch.setattr(bfs, "build_baotuan_deep_analysis_section", fake_baotuan)
    monkeypatch.setattr(csr, "render_cb_stock_resonance_panel_html", fake_cb_res)

    dates_8 = ["20261124", "20261125", "20261126"]
    s_df = pd.DataFrame({
        "日期": dates_8,
        "up": [2000, 1800, 1766],
        "down": [3000, 3200, 3642],
        "zt": [60, 55, 65],
        "dt": [5, 8, 10],
        "flat": [100, 100, 130],
        "ad_mood": [40.0, 36.0, 32.6],
    })
    ml_s = pd.DataFrame({"AI算力": [10.0, 12.0, 15.0]}, index=dates_8)
    sub_s = pd.DataFrame({"光通信": [8.0, 9.0, 11.0]}, index=dates_8)
    ml_ma = {"AI算力": {p: [10.0, 12.0, 15.0] for p in (1, 3, 5, 10, 20, 30)}}
    sub_ma = {"光通信": {p: [8.0, 9.0, 11.0] for p in (1, 3, 5, 10, 20, 30)}}
    thresh = {k: [10.0, 10.0, 10.0] for k in ("1日阈值", "3日阈值", "5日阈值", "10日阈值", "20日阈值", "30日阈值")}
    ctx = {
        "report_date": "2026-11-26",
        "target_trade_date": "2026-11-27",
        "publication_mode": "observation",
        "facts": {
            "market_state": {"mode": "observation", "publication_mode": "observation", "allow_strong_conclusion": False, "reason": ""},
            "progression_chain": {},
            "ladder_metrics": {},
            "mainline_concentration": {},
        },
        "quality": {"status": "degraded", "publication_mode": "observation", "modules": {}},
    }

    m.generate_html(
        ml_s, sub_s, ml_ma, sub_ma, thresh, thresh,
        leaders={}, dates=dates_8, ratings={"AI算力": "S"}, sub_ratings={},
        echelon=[], top30_data=[], advance_decline={"up": 1766, "down": 3642, "zt": 65, "dt": 10},
        sentiment_df=s_df, report_context=ctx,
        market_state=ctx["facts"]["market_state"],
        phase_resonance_result={},
    )

    rendered = out_html.read_text(encoding="utf-8")
    assert seen_dates == [("baotuan", "2026-11-26"), ("cb_res", "2026-11-26")]
    assert "<!-- baotuan-deep-analysis:start -->" in rendered
    assert "<!-- cb-stock-resonance-pool:start -->" in rendered
    assert 'href="主线抱团与异动监控_2026-11-26.html"' in rendered
    emb = json.loads((out_dir / "crowding_monitor" / "embedded_research.json").read_text(encoding="utf-8"))
    assert emb["main_report_date"] == "2026-11-26"
    assert [s["section_date"] for s in emb["sections"]] == ["2026-11-26", "2026-11-26"]



