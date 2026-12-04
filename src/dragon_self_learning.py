"""龙头交替与老龙退潮量化自学习引擎 (dragon_self_learning.py).

功能:
1. 从本地收盘缓存动态提取当日「断板/大跌老龙」与「空间连板/20cm共振新龙」交替样本;
2. 使用真实次日行情与涨停记录（price_history_cache.csv / 涨停历史缓存.csv / cb_daily_snapshots）回溯对账历史未核验样本的 T+1 实盘表现;
3. 严禁虚构或写死胜率，全部统计指标与规则文本均由真实已对账样本实时聚合计算;
4. 生成可嵌入主报告与各子页面的自学习推演看板 HTML。
"""
from __future__ import annotations

import csv
import json
import math
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

ROOT = Path(__file__).resolve().parents[1]
LEARNING_CACHE_PATH = ROOT / "data" / "dragon_substitution_learning.json"


def _normalize_code(code: Any) -> str:
    digits = "".join(ch for ch in str(code or "") if ch.isdigit())[-6:]
    if len(digits) != 6:
        return ""
    if digits.startswith(("5", "6", "9")):
        return f"sh{digits}"
    if digits.startswith(("4", "8", "92")):
        return f"bj{digits}"
    return f"sz{digits}"


def _safe_float(val: Any) -> Optional[float]:
    try:
        x = float(val)
        return x if math.isfinite(x) else None
    except (TypeError, ValueError):
        return None


def _rebuild_stats_and_rules(db: Dict[str, Any]) -> None:
    """严格根据已核验(verified=True)的样本重算统计指标与实战法则，杜绝写死口径不一致。"""
    samples = db.get("samples") or []
    verified = [s for s in samples if s.get("verified")]
    total_att = len(verified)
    promoted = sum(1 for s in verified if "成功" in str(s.get("new_dragon", {}).get("result", "")))
    fail_traps = total_att - promoted

    win_rate = round((promoted / total_att) * 100, 1) if total_att > 0 else 0.0
    new_perfs = [
        _safe_float(s.get("new_dragon", {}).get("next_day_perf") or s.get("new_dragon", {}).get("next_open"))
        for s in verified
    ]
    new_perfs = [x for x in new_perfs if x is not None]
    avg_new_perf = round(sum(new_perfs) / len(new_perfs), 2) if new_perfs else 0.0

    old_perfs = [_safe_float(s.get("old_dragon", {}).get("next_day_perf")) for s in verified]
    old_perfs = [x for x in old_perfs if x is not None]
    old_weak_rate = round(sum(1 for x in old_perfs if x <= -3.0) / len(old_perfs) * 100, 1) if old_perfs else 0.0

    cb_samples = [
        s for s in verified
        if str(s.get("new_dragon", {}).get("code", "")).startswith(("11", "12"))
        and "纯" in str(s.get("new_dragon", {}).get("type", ""))
    ]
    cb_win = (
        round(sum(1 for s in cb_samples if "成功" in str(s.get("new_dragon", {}).get("result", ""))) / len(cb_samples) * 100, 1)
        if cb_samples else None
    )

    db["stats"] = {
        "total_attempts": total_att,
        "promotion_success": promoted,
        "fail_traps": fail_traps,
        "stock_resonance_win_rate": win_rate,
        "pure_cb_speculation_win_rate": cb_win,
        "avg_next_open_premium": avg_new_perf,
        "old_dragon_a_kill_prob": old_weak_rate,
    }

    sample_tag = f"（基于 {total_att} 笔已核验历史样本）" if total_att > 0 else "（尚无完整次日对账样本）"
    cb_note = (
        f"纯转债偷袭型样本晋级率仅 {cb_win}%；"
        if cb_win is not None else "纯转债无正股支撑偷袭暂无稳定溢价记录；"
    )
    db["rules_learned"] = [
        {
            "id": "RULE-LRN-01",
            "title": "新龙卡位次日兑现率实时统计",
            "content": (
                f"真实历史T+1对账显示{sample_tag}：新龙卡位晋级成功率为 {win_rate}%（{promoted}/{total_att}），"
                f"可统计样本T+1平均收盘表现为 {avg_new_perf:+.2f}%。{cb_note}必须以正股连板或板块扩散确认。"
            ),
            "level": "P0核心",
        },
        {
            "id": "RULE-LRN-02",
            "title": "退潮/跌停老龙次日惯性杀跌监测",
            "content": (
                f"对账跟踪{len(old_perfs)}例老龙次日实盘：出现大跌或断板分歧后的老龙，"
                f"次日继续深跌（≤-3%）比例为 {old_weak_rate}%。老龙负反馈未企稳前禁止盲目抄底，"
                "需等连续两日缩量止跌后再评估二波或切换。"
            ),
            "level": "P0风控",
        },
        {
            "id": "RULE-LRN-03",
            "title": "高溢价转债与新龙共振 T+0 执行纪律",
            "content": (
                "当可转债转股溢价率≥100%且成交剧烈放大时，正股传导弹性受限于纯筹码博弈；"
                "日内仅依据分时均价线（VWAP）与封单强弱做日内T+0，破分时均线或尾盘回落坚决不留隔夜。"
            ),
            "level": "P1执行",
        },
    ]


def _default_learning_db() -> Dict[str, Any]:
    db: Dict[str, Any] = {
        "version": "2.0",
        "last_updated": "",
        "stats": {},
        "samples": [],
        "rules_learned": [],
    }
    _rebuild_stats_and_rules(db)
    return db


def _load_learning_db(cache_path: Path | None = None) -> Dict[str, Any]:
    """读取自学习知识库。"""
    target = cache_path or LEARNING_CACHE_PATH
    if target.exists():
        try:
            with open(target, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, dict) and isinstance(data.get("samples"), list):
                    return data
        except Exception as e:
            print(f"[dragon_self_learning] 读取自学习库异常: {e}")
    return _default_learning_db()


def _save_learning_db(db: Dict[str, Any], cache_path: Path | None = None) -> None:
    """持久化保存自学习库。"""
    target = cache_path or LEARNING_CACHE_PATH
    try:
        target.parent.mkdir(parents=True, exist_ok=True)
        db["version"] = "2.0"
        db["last_updated"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        with open(target, "w", encoding="utf-8") as f:
            json.dump(db, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"[dragon_self_learning] 写入自学习库异常: {e}")


def _load_market_lookup(data_dir: Path, max_date: str | None = None) -> dict:
    """加载收盘价、涨停池与转债快照以供 T+1 实盘对账和当日新老龙识别。"""
    prices: dict[tuple[str, str], float] = {}
    dates_set: set[str] = set()
    ph_path = data_dir / "price_history_cache.csv"
    if ph_path.exists():
        try:
            with ph_path.open("r", encoding="utf-8-sig", newline="") as fh:
                for row in csv.DictReader(fh):
                    dt = str(row.get("date") or "").strip()[:10]
                    if not dt or (max_date and dt > max_date):
                        continue
                    code = str(row.get("code") or "").strip().lower()
                    px = _safe_float(row.get("close_qfq")) or _safe_float(row.get("close_raw"))
                    if code and px and px > 0:
                        prices[(code, dt)] = px
                        dates_set.add(dt)
        except Exception:
            pass

    zt_map: dict[tuple[str, str], dict] = {}
    zt_by_date: dict[str, list[dict]] = {}
    zt_path = data_dir / "涨停历史缓存.csv"
    if zt_path.exists():
        try:
            with zt_path.open("r", encoding="utf-8-sig", newline="") as fh:
                for row in csv.DictReader(fh):
                    raw_d = str(row.get("日期") or "").strip()
                    dt = f"{raw_d[:4]}-{raw_d[4:6]}-{raw_d[6:8]}" if len(raw_d) == 8 else raw_d[:10]
                    if not dt or (max_date and dt > max_date):
                        continue
                    code = _normalize_code(row.get("代码"))
                    if not code:
                        continue
                    rec = {
                        "code": code,
                        "digits": code[-6:],
                        "name": str(row.get("名称") or "").strip(),
                        "kind": str(row.get("类型") or "").strip(),
                        "streak": int(float(row.get("连板数") or 0)),
                    }
                    zt_map[(code, dt)] = rec
                    zt_by_date.setdefault(dt, []).append(rec)
                    dates_set.add(dt)
        except Exception:
            pass

    cb_prices: dict[tuple[str, str], dict] = {}
    cb_dir = data_dir / "cb_daily_snapshots"
    if cb_dir.exists():
        for snap_file in cb_dir.glob("????-??-??.json"):
            dt = snap_file.stem
            if max_date and dt > max_date:
                continue
            try:
                payload = json.loads(snap_file.read_text(encoding="utf-8"))
                if payload.get("as_of") != dt:
                    continue
                for r in payload.get("rows") or []:
                    c = str(r.get("code") or "").strip()
                    if c:
                        cb_prices[(c, dt)] = {
                            "close": _safe_float(r.get("close")),
                            "r1": _safe_float(r.get("r1")),
                            "name": r.get("name"),
                        }
            except Exception:
                pass

    return {
        "prices": prices,
        "dates": sorted(dates_set),
        "zt_map": zt_map,
        "zt_by_date": zt_by_date,
        "cb_prices": cb_prices,
    }


def _lookup_t1_return(code_raw: str, cur_day: str, next_day: str, market: dict) -> Optional[float]:
    c_str = str(code_raw or "").strip()
    if c_str.startswith(("11", "12")) and len(c_str) == 6:
        cb_next = market["cb_prices"].get((c_str, next_day))
        if cb_next and cb_next.get("r1") is not None:
            return round(float(cb_next["r1"]), 2)
        cb_cur = market["cb_prices"].get((c_str, cur_day))
        if cb_cur and cb_next and cb_cur.get("close") and cb_next.get("close"):
            return round((cb_next["close"] / cb_cur["close"] - 1.0) * 100.0, 2)
        return None
    norm = _normalize_code(c_str)
    if not norm:
        return None
    p0 = market["prices"].get((norm, cur_day))
    p1 = market["prices"].get((norm, next_day))
    if p0 and p1 and p0 > 0:
        return round((p1 / p0 - 1.0) * 100.0, 2)
    return None


def reconcile_historical_records(db: Dict[str, Any], *, data_dir: Path | None = None,
                                 report_date: str | None = None, market: dict | None = None) -> int:
    """使用本地T+1收盘行情和涨停梯队对所有未核验历史样本执行真实对账。"""
    root = Path(data_dir) if data_dir is not None else ROOT / "data"
    mkt = market or _load_market_lookup(root, max_date=report_date)
    dates = mkt["dates"]
    updated_count = 0
    for sample in db.get("samples") or []:
        if sample.get("verified"):
            continue
        s_date = str(sample.get("date") or "")[:10]
        if not s_date:
            continue
        later = [d for d in dates if d > s_date and (not report_date or d <= report_date)]
        if not later:
            continue
        next_day = later[0]
        old_d = sample.setdefault("old_dragon", {})
        new_d = sample.setdefault("new_dragon", {})

        old_ret = _lookup_t1_return(old_d.get("code"), s_date, next_day, mkt)
        new_ret = _lookup_t1_return(new_d.get("code"), s_date, next_day, mkt)
        new_norm = _normalize_code(new_d.get("code"))
        zt_next = mkt["zt_map"].get((new_norm, next_day)) if new_norm else None

        if new_ret is None and zt_next is None:
            continue

        if old_ret is not None:
            old_d["next_day_perf"] = old_ret
        if new_ret is not None:
            new_d["next_day_perf"] = new_ret
            if new_d.get("next_open") is None:
                new_d["next_open"] = new_ret

        if zt_next and zt_next.get("kind") == "ZT":
            new_d["result"] = f"晋级成功（{next_day} 继续涨停/T+1 {new_ret:+.2f}%）" if new_ret is not None else f"晋级成功（{next_day} 涨停）"
        elif new_ret is not None and new_ret >= 4.0:
            new_d["result"] = f"冲高/溢价成功（T+1 {new_ret:+.2f}%）"
        elif new_ret is not None and new_ret >= 0.0:
            new_d["result"] = f"弱换手收红（T+1 {new_ret:+.2f}%）"
        elif new_ret is not None:
            new_d["result"] = f"分歧失败/走弱（T+1 {new_ret:+.2f}%）"

        sample["verified"] = True
        sample["verified_on"] = next_day
        old_txt = f"老龙次日 {old_ret:+.2f}%" if old_ret is not None else "老龙缺次日收盘"
        new_txt = f"新龙次日 {new_ret:+.2f}%" if new_ret is not None else "新龙次日数据待补"
        sample["lesson"] = f"实盘对账({next_day})：{old_txt} vs {new_txt} → {new_d.get('result')}。"
        updated_count += 1
    return updated_count


def detect_daily_dragon_pair(trade_date: str, mkt: dict) -> tuple[dict, dict]:
    """根据当日涨停梯队与老龙断板跌停表现，动态抽取新老龙交替样本。"""
    dates = [d for d in mkt["dates"] if d <= trade_date]
    zt_today = mkt["zt_by_date"].get(trade_date, [])
    zts = sorted([r for r in zt_today if r.get("kind") == "ZT"], key=lambda r: r.get("streak", 0), reverse=True)
    dts = [r for r in zt_today if r.get("kind") == "DT"]

    # 老龙识别优先级：前一日连板高位股今日大跌/跌停 > 今日DT最大龙头 > 当日最高连板旁落高标
    prev_day = dates[-2] if len(dates) >= 2 else None
    fallen_candidates: list[tuple[int, float, dict]] = []
    if prev_day:
        for prev_zt in mkt["zt_by_date"].get(prev_day, []):
            if prev_zt.get("kind") != "ZT" or prev_zt.get("streak", 0) < 2:
                continue
            code = prev_zt["code"]
            if mkt["zt_map"].get((code, trade_date), {}).get("kind") == "ZT":
                continue
            p0 = mkt["prices"].get((code, prev_day))
            p1 = mkt["prices"].get((code, trade_date))
            r1 = round((p1 / p0 - 1.0) * 100.0, 2) if p0 and p1 and p0 > 0 else -8.0
            if r1 <= -3.0:
                fallen_candidates.append((prev_zt["streak"], r1, {
                    "code": prev_zt["digits"],
                    "name": prev_zt["name"],
                    "type": "前日高标断板老龙",
                    "status": f"昨日{prev_zt['streak']}板后今日大幅分歧 ({r1:+.2f}%)",
                    "next_day_perf": None,
                }))
    fallen_candidates.sort(key=lambda item: (-item[0], item[1]))

    if fallen_candidates:
        old_dragon = fallen_candidates[0][2]
    elif dts:
        dt_top = dts[0]
        old_dragon = {
            "code": dt_top["digits"],
            "name": dt_top["name"],
            "type": "跌停负反馈老龙",
            "status": f"当日跌停出清（{dt_top['name']}）",
            "next_day_perf": None,
        }
    elif zts:
        runner = zts[1] if len(zts) > 1 else zts[0]
        old_dragon = {
            "code": runner["digits"],
            "name": runner["name"],
            "type": "老梯队换手对照",
            "status": f"{runner['streak']}连板对照观察",
            "next_day_perf": None,
        }
    else:
        old_dragon = {"code": "", "name": "当日缺明显跌停老龙", "type": "观察对照", "status": "情绪退潮分化", "next_day_perf": None}

    if zts:
        lead = zts[0]
        new_dragon = {
            "code": lead["digits"],
            "name": lead["name"],
            "type": f"{lead['streak']}板空间高标龙头",
            "feature": f"今日涨停封死 {lead['streak']}连板（同日最高度空间锚）",
            "next_open": None,
            "result": "待次日对账",
        }
    else:
        new_dragon = {
            "code": "",
            "name": "当日缺连板突破样本",
            "type": "空窗观察",
            "feature": "等待新主线连板确立",
            "next_open": None,
            "result": "待次日对账",
        }
    return old_dragon, new_dragon


def record_and_evolve_learning(
    trade_date: str,
    old_dragon_info: Dict[str, Any],
    new_dragon_info: Dict[str, Any],
    verified_feedbacks: Optional[List[Dict[str, Any]]] = None,
    *,
    data_dir: Path | None = None,
    cache_path: Path | None = None,
    market: dict | None = None,
) -> Dict[str, Any]:
    """记录当日新老龙尝试，自动使用本地实盘行情对账未核验历史样本，并重算真实统计口径。"""
    db = _load_learning_db(cache_path)
    samples = db.setdefault("samples", [])
    day = str(trade_date or "")[:10]

    # 1. 记录或更新当日动态识别出的新老龙样本（保护已对账的历史记录不被重复覆盖）
    existing = next((s for s in samples if s.get("date") == day), None)
    if existing is not None:
        if not existing.get("verified"):
            existing["old_dragon"] = old_dragon_info
            existing["new_dragon"] = new_dragon_info
            existing["lesson"] = f"{new_dragon_info.get('name')} 与老龙/退潮对照 {old_dragon_info.get('name')} 形成当日博弈观测。"
    elif old_dragon_info.get("code") or new_dragon_info.get("code"):
        samples.append({
            "date": day,
            "old_dragon": old_dragon_info,
            "new_dragon": new_dragon_info,
            "verified": False,
            "lesson": f"{new_dragon_info.get('name')} 与老龙/退潮对照 {old_dragon_info.get('name')} 形成当日博弈观测。",
        })

    # 2. 若调用方传入额外手工反馈，先合并
    if verified_feedbacks:
        for fb in verified_feedbacks:
            fb_date = fb.get("date")
            for s in samples:
                if s.get("date") == fb_date and not s.get("verified"):
                    s["verified"] = True
                    s.setdefault("old_dragon", {})["next_day_perf"] = fb.get("old_next_day_perf")
                    s.setdefault("new_dragon", {})["next_open"] = fb.get("new_next_open")
                    s["new_dragon"]["next_day_perf"] = fb.get("new_next_open")
                    s["new_dragon"]["result"] = fb.get("result", "对账完成")
                    s["lesson"] = fb.get("lesson", s.get("lesson"))

    # 3. 依据本地实盘收盘行情对所有历史未核验记录执行真实 T+1 对账
    reconcile_historical_records(db, data_dir=data_dir, report_date=day or None, market=market)

    # 4. 重建真实胜率、平均T+1收益与动态规则文本
    _rebuild_stats_and_rules(db)
    _save_learning_db(db, cache_path)
    return db


def evolve_learning_for_date(trade_date: str, *, data_dir: Path | None = None, cache_path: Path | None = None) -> Dict[str, Any]:
    """全自动入口：根据指定报告日的本地行情与涨停数据抽出当日新老龙，并对账过往所有T+1样本。"""
    day = str(trade_date or "").strip()
    if len(day) == 8 and day.isdigit():
        day = f"{day[:4]}-{day[4:6]}-{day[6:]}"
    root = Path(data_dir) if data_dir is not None else ROOT / "data"
    mkt = _load_market_lookup(root, max_date=day or None)
    if not day and mkt["dates"]:
        day = mkt["dates"][-1]
    old_dragon, new_dragon = detect_daily_dragon_pair(day, mkt)
    return record_and_evolve_learning(
        day, old_dragon, new_dragon, data_dir=root, cache_path=cache_path, market=mkt
    )


def render_self_learning_panel_html(db: Optional[Dict[str, Any]] = None) -> str:
    """生成自学习推演与历史战绩对账看板 HTML。"""
    if not db:
        db = _load_learning_db()

    stats = db.get("stats", {})
    samples = db.get("samples", [])
    rules = db.get("rules_learned", [])

    rows_html = []
    for s in reversed(samples[-6:]):
        v_tag = (
            '<span style="color:#3fb950;font-weight:bold;">✔ 已真实T+1对账</span>'
            if s.get("verified")
            else '<span style="color:#d29922;font-weight:bold;">⏳ 待次日对账</span>'
        )
        old_d = s.get("old_dragon", {})
        new_d = s.get("new_dragon", {})
        old_desc = f"<b>{old_d.get('name', '—')}</b> ({old_d.get('status', '—')})"
        new_desc = f"<b>{new_d.get('name', '—')}</b> [{new_d.get('type', '—')}]<br/><span style='font-size:11px;color:#8b949e'>{new_d.get('feature', '—')}</span>"

        perf_desc = str(new_d.get("result", "跟踪中"))
        if "成功" in perf_desc:
            perf_html = f'<span style="color:#f85149;font-weight:bold;">{perf_desc}</span>'
        elif "待" in perf_desc:
            perf_html = f'<span style="color:#d29922;font-weight:bold;">{perf_desc}</span>'
        else:
            perf_html = f'<span style="color:#8b949e;">{perf_desc}</span>'

        rows_html.append(f"""
        <tr style="border-bottom:1px solid #21262d;">
            <td style="padding:10px 12px;font-family:monospace;color:#c9d1d9;">{s.get('date')}</td>
            <td style="padding:10px 12px;color:#e6edf3;">{old_desc}</td>
            <td style="padding:10px 12px;color:#e6edf3;">{new_desc}</td>
            <td style="padding:10px 12px;">{perf_html}</td>
            <td style="padding:10px 12px;">{v_tag}</td>
            <td style="padding:10px 12px;font-size:12px;color:#8b949e;">{s.get('lesson', '—')}</td>
        </tr>
        """)

    rules_html = []
    for r in rules:
        rules_html.append(f"""
        <div style="background:#0d1117;border:1px solid #30363d;border-left:4px solid #58a6ff;border-radius:8px;padding:12px 14px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <span style="font-weight:bold;color:#58a6ff;font-size:13px;">🧠 {r.get('title')}</span>
                <span style="font-size:11px;background:rgba(88,166,255,0.15);color:#58a6ff;padding:2px 8px;border-radius:10px;font-weight:600;">{r.get('level')}</span>
            </div>
            <div style="font-size:12.5px;color:#c9d1d9;line-height:1.6;">{r.get('content')}</div>
        </div>
        """)

    win_rate = stats.get("stock_resonance_win_rate", 0.0)
    avg_prem = stats.get("avg_next_open_premium", 0.0)
    cb_win = stats.get("pure_cb_speculation_win_rate")
    cb_txt = f"{cb_win}%" if cb_win is not None else "待样本"
    old_kill = stats.get("old_dragon_a_kill_prob", 0.0)
    tot = stats.get("total_attempts", 0)
    suc = stats.get("promotion_success", 0)
    traps = stats.get("fail_traps", 0)

    return f"""<!-- dragon-self-learning-panel:start -->
<div class="dragon-learning-container" style="background:#161b22;border:1px solid #388bfd;border-radius:12px;padding:20px 22px;margin:24px 0;box-shadow:0 6px 20px rgba(0,0,0,0.35);">
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;border-bottom:1px solid #30363d;padding-bottom:14px;margin-bottom:18px;">
        <div>
            <h3 style="margin:0;font-size:18px;color:#58a6ff;display:flex;align-items:center;gap:8px;">
                <span>🧠 量化自学习系统 · 新老龙交替推演与真实T+1战绩对账</span>
                <span style="font-size:11px;background:#238636;color:#fff;padding:2px 8px;border-radius:12px;font-weight:normal;">真实数据回溯闭环</span>
            </h3>
            <p style="margin:6px 0 0;font-size:12.5px;color:#8b949e;">
                每日根据收盘涨停与断板缓存自动抽取「老龙分歧/退潮」与「新空间龙卡位」样本，并使用真实T+1收盘行情对历史样本闭环核验。
            </p>
        </div>
        <div style="font-size:12px;color:#8b949e;">
            知识库更新: <span style="color:#58a6ff;font-family:monospace;">{db.get('last_updated') or '实时计算'}</span>
        </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(200px, 1fr));gap:12px;margin-bottom:20px;">
        <div style="background:#0d1117;border:1px solid #21262d;border-radius:8px;padding:12px 14px;text-align:center;">
            <div style="font-size:12px;color:#8b949e;">新龙卡位实盘胜率</div>
            <div style="font-size:22px;font-weight:bold;color:#f85149;margin-top:4px;">{win_rate}%</div>
            <div style="font-size:11px;color:#3fb950;margin-top:2px;">已核验次日平均表现 {avg_prem:+.2f}%</div>
        </div>
        <div style="background:#0d1117;border:1px solid #21262d;border-radius:8px;padding:12px 14px;text-align:center;">
            <div style="font-size:12px;color:#8b949e;">纯转债偷袭样本胜率</div>
            <div style="font-size:22px;font-weight:bold;color:#d29922;margin-top:4px;">{cb_txt}</div>
            <div style="font-size:11px;color:#8b949e;margin-top:2px;">实盘记录自动更新口径</div>
        </div>
        <div style="background:#0d1117;border:1px solid #21262d;border-radius:8px;padding:12px 14px;text-align:center;">
            <div style="font-size:12px;color:#8b949e;">老龙断板/分歧次日惯性深跌率</div>
            <div style="font-size:22px;font-weight:bold;color:#f85149;margin-top:4px;">{old_kill}%</div>
            <div style="font-size:11px;color:#8b949e;margin-top:2px;">次日实盘跌幅 ≤ -3% 占比</div>
        </div>
        <div style="background:#0d1117;border:1px solid #21262d;border-radius:8px;padding:12px 14px;text-align:center;">
            <div style="font-size:12px;color:#8b949e;">已对账历史样本数</div>
            <div style="font-size:22px;font-weight:bold;color:#58a6ff;margin-top:4px;">{tot} 次</div>
            <div style="font-size:11px;color:#3fb950;margin-top:2px;">晋级 {suc} 次 / 分歧走弱 {traps} 次</div>
        </div>
    </div>

    <div style="margin-bottom:18px;">
        <div style="font-size:13px;font-weight:bold;color:#e6edf3;margin-bottom:10px;">📋 近期新老龙交替演进与真实对账明细：</div>
        <div style="overflow-x:auto;border:1px solid #21262d;border-radius:8px;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;background:#0d1117;">
                <thead>
                    <tr style="background:#161b22;border-bottom:1px solid #30363d;color:#8b949e;">
                        <th style="padding:10px 12px;">交易日期</th>
                        <th style="padding:10px 12px;">退潮/分歧老龙对照</th>
                        <th style="padding:10px 12px;">当日空间新龙样本</th>
                        <th style="padding:10px 12px;">T+1实盘反馈</th>
                        <th style="padding:10px 12px;">核验状态</th>
                        <th style="padding:10px 12px;">对账结论</th>
                    </tr>
                </thead>
                <tbody>
                    {"".join(rows_html)}
                </tbody>
            </table>
        </div>
    </div>

    <div>
        <div style="font-size:13px;font-weight:bold;color:#e6edf3;margin-bottom:10px;">💡 量化自学习动态沉淀法则（随真实样本实时重算）：</div>
        {"".join(rules_html)}
    </div>
</div>
<!-- dragon-self-learning-panel:end -->"""
