# -*- coding: utf-8 -*-
"""股债联动共振天梯池 · 个股连板涨停×转债弹性共振专项监控中心 (cb_stock_resonance_pool.py).

能力亮点:
1. 双源保障: 盘中/在线优先扫描东财全市场存续转债与腾讯正股盘口；网络受限或离线重建时自动降级融合同日监控快照、可转债快照与局部强赎条款证据；
2. 强赎与退市硬核防雷: 接入 cb_redemption_utils 结构化强赎倒计时（已计天数/还需天数、暂不赎回重算日、未到转股期），已公告强赎/临近退市一票否决；
3. 溢价与筹码分层: 严格区分「低中溢价正股双飞共振」与「高溢价(≥100%)纯筹码日内T+0博弈」，严禁混为一谈与隔夜赌正股；
4. 原生支持嵌入主报告、独立子报告与移动端同步消费。
"""
from __future__ import annotations

import html
import json
import os
import re
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List

import pandas as pd
import requests

_HERE = Path(__file__).resolve().parent
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

from cb_redemption_utils import load_same_day_cb_evidence, parse_redemption_fields
from paths import DATA_DIR, OUTPUT_DIR, ZT_CACHE_FILE


def _e(val: Any) -> str:
    return html.escape(str(val if val is not None else ""), quote=True)


def _fmt(val: Any, digits: int = 2, suffix: str = "", signed: bool = False) -> str:
    if val is None or val == "" or val == "-":
        return "—"
    try:
        n = float(val)
        sign = "+" if (signed and n > 0) else ""
        return f"{sign}{n:.{digits}f}{suffix}"
    except (ValueError, TypeError):
        return str(val)


def _pct_span(val: Any) -> str:
    if val is None or val == "" or val == "-":
        return '<span style="color:#8b949e">—</span>'
    try:
        n = float(val)
        col = "#f85149" if n > 0 else "#3fb950" if n < 0 else "#8b949e"
        return f'<span style="color:{col};font-weight:700">{n:+.2f}%</span>'
    except (ValueError, TypeError):
        return f"<span>{_e(val)}</span>"


def _to_float(v: Any, default: float = 0.0) -> float:
    try:
        if v is None or v == "" or v == "-":
            return default
        return float(v)
    except Exception:
        return default


def _normalize_day(target_date: str) -> str:
    s = str(target_date or "").strip()
    if len(s) == 8 and s.isdigit():
        return f"{s[:4]}-{s[4:6]}-{s[6:]}"
    return s[:10] if len(s) >= 10 else datetime.now().strftime("%Y-%m-%d")


def _load_redemption_lookup(data_dir: Path, day: str) -> Dict[str, Dict[str, Any]]:
    """加载同日或最近历史（<= day）的集思录强赎条款原始记录以解析倒计时。"""
    ev_root = data_dir / "cb_daily_snapshots" / "evidence"
    if not ev_root.exists():
        return {}
    chosen_dir = None
    day_dir = ev_root / day
    if (day_dir / "redemption.json").exists():
        chosen_dir = day_dir
    else:
        candidates = sorted(
            [p for p in ev_root.iterdir() if p.is_dir() and re.fullmatch(r"\d{4}-\d{2}-\d{2}", p.name) and p.name <= day and (p / "redemption.json").exists()],
            reverse=True,
        )
        if candidates:
            chosen_dir = candidates[0]
    if not chosen_dir:
        return {}
    try:
        payload = json.loads((chosen_dir / "redemption.json").read_text(encoding="utf-8"))
        return {str(r.get("bond_id") or "").strip(): r for r in (payload.get("rows") or []) if r.get("bond_id")}
    except Exception:
        return {}


def _load_zt_streak_map(data_dir: Path, day: str) -> Dict[str, int]:
    zt_file = data_dir / "涨停历史缓存.csv"
    if not zt_file.exists():
        zt_file = Path(ZT_CACHE_FILE)
    if not zt_file.exists():
        return {}
    out: Dict[str, int] = {}
    day_compact = day.replace("-", "")
    try:
        df = pd.read_csv(zt_file)
        if df.empty or "日期" not in df.columns or "代码" not in df.columns:
            return {}
        df["日期_s"] = df["日期"].astype(str).str.strip()
        sub = df[df["日期_s"] == day_compact]
        if sub.empty:
            valid_days = [d for d in sorted(df["日期_s"].unique()) if d <= day_compact]
            if valid_days:
                sub = df[df["日期_s"] == valid_days[-1]]
        for _, row in sub.iterrows():
            if str(row.get("类型", "ZT")).strip() != "ZT":
                continue
            digits = "".join(ch for ch in str(row["代码"]) if ch.isdigit())[-6:].zfill(6)
            if len(digits) == 6:
                out[digits] = max(out.get(digits, 0), int(_to_float(row.get("连板数"), 1.0)))
    except Exception:
        pass
    return out


def _offline_cb_candidates(day: str, data_dir: Path, output_dir: Path) -> List[Dict[str, Any]]:
    """无网络/盘后离线兜底：融合同日监控JSON、可转债快照与证据目录构建统一原始候选列表。"""
    candidates_by_code: Dict[str, Dict[str, Any]] = {}

    # 1. 优先读取同日主线抱团与异动监控 JSON（已聚合正股与全市场活跃债）
    mon_path = output_dir / f"主线抱团与异动监控_{day}.json"
    if mon_path.exists():
        try:
            mon = json.loads(mon_path.read_text(encoding="utf-8"))
            stock_px = {str(s.get("code") or "")[-6:]: s for s in (mon.get("stocks") or []) if s.get("code")}
            for b in mon.get("bonds") or []:
                code = str(b.get("code") or "").strip()
                if not code:
                    continue
                sc = "".join(ch for ch in str(b.get("stock_code") or "") if ch.isdigit())[-6:]
                st_info = stock_px.get(sc, {})
                candidates_by_code[code] = {
                    "cb_code": code,
                    "cb_name": b.get("name") or code,
                    "cb_price": _to_float(b.get("price") or b.get("close")),
                    "cb_pct": _to_float(b.get("r1")),
                    "cb_amt_yi": _to_float(b.get("amount_yi")),
                    "cb_turn": _to_float(b.get("turnover")),
                    "stk_code": sc,
                    "stk_name": b.get("stock_name") or st_info.get("name") or "",
                    "stk_price": _to_float(b.get("stock_close") or st_info.get("price")),
                    "stk_pct": _to_float(b.get("stock_r1") if b.get("stock_r1") is not None else st_info.get("r1")),
                    "stk_amt_yi": _to_float(st_info.get("amount_yi")),
                    "premium": _to_float(b.get("premium") if b.get("premium") is not None else b.get("premium_pct")),
                    "conversion_start": b.get("conversion_start") or "",
                }
        except Exception:
            pass

    # 2. 补充读取同日 cb_daily_snapshots 证据目录
    ev = load_same_day_cb_evidence(data_dir, day)
    for r in ev.get("snapshot_rows") or []:
        code = str(r.get("code") or "").strip()
        if not code or code in candidates_by_code:
            continue
        sc = "".join(ch for ch in str(r.get("stock_code") or "") if ch.isdigit())[-6:]
        candidates_by_code[code] = {
            "cb_code": code,
            "cb_name": r.get("name") or code,
            "cb_price": _to_float(r.get("close")),
            "cb_pct": _to_float(r.get("r1")),
            "cb_amt_yi": _to_float(r.get("amount_yi")),
            "cb_turn": 0.0,
            "stk_code": sc,
            "stk_name": r.get("stock_name") or "",
            "stk_price": _to_float(r.get("stock_close")),
            "stk_pct": _to_float(r.get("stock_r1")),
            "stk_amt_yi": 0.0,
            "premium": _to_float(r.get("premium_pct")),
            "conversion_start": r.get("conversion_start") or "",
        }
    return list(candidates_by_code.values())


def _fetch_cb_market_online_fallback(session, day: str, root_data: Path) -> List[Dict[str, Any]]:
    """东财 clist 接口失效时，改用新浪转债行情 + 东财数据中心基础库 + 腾讯正股行情拼装全市场可转债池。"""
    try:
        from cb_action_research import _fetch_base, _fetch_market, _fetch_redeem
    except Exception:
        return []

    try:
        mkt_blob = _fetch_market()
        mkt_rows = [r for r in (mkt_blob.get("rows") or []) if isinstance(r, dict)]
    except Exception:
        mkt_rows = []
    if not mkt_rows:
        return []

    try:
        base_blob = _fetch_base()
        base_map = base_blob.get("rows") if isinstance(base_blob.get("rows"), dict) else {}
    except Exception:
        base_map = {}

    redeem_map: Dict[str, Dict[str, Any]] = {}
    ev_redeem = root_data / "cb_daily_snapshots" / "evidence" / day / "redemption.json"
    if ev_redeem.exists():
        try:
            rd = json.loads(ev_redeem.read_text(encoding="utf-8"))
            for rr in rd.get("rows") or []:
                bid = str(rr.get("bond_id") or "").strip()
                if bid:
                    redeem_map[bid] = rr
        except Exception:
            pass
    if not redeem_map:
        try:
            rd_blob = _fetch_redeem()
            for rr in rd_blob.get("rows") or []:
                bid = str(rr.get("bond_id") or "").strip()
                if bid:
                    redeem_map[bid] = rr
        except Exception:
            pass

    all_cbs: List[Dict[str, Any]] = []
    for row in mkt_rows:
        cb_code = str(row.get("code") or "").strip()
        cb_price = _to_float(row.get("trade") or row.get("quote_close"))
        if not cb_code or cb_price <= 0:
            continue
        term = redeem_map.get(cb_code) or {}
        base = base_map.get(cb_code) or {}
        stk_code = str(term.get("stock_id") or base.get("CONVERT_STOCK_CODE") or "").strip().zfill(6)
        if len(stk_code) != 6 or not stk_code.isdigit():
            continue
        stk_name = str(term.get("stock_nm") or base.get("SECURITY_SHORT_NAME") or "").strip()
        conv_px = _to_float(
            term.get("convert_price")
            or base.get("TRANSFER_PRICE")
            or base.get("INITIAL_TRANSFER_PRICE")
        )
        all_cbs.append({
            "f12": cb_code,
            "f14": str(row.get("name") or term.get("bond_nm") or cb_code).strip(),
            "f2": cb_price,
            "f3": _to_float(row.get("changepercent")),
            "f6": _to_float(row.get("amount")),
            "f8": _to_float(row.get("turnoverratio")),
            "f232": stk_code,
            "f234": stk_name,
            "f235": None,
            "_conv_px": conv_px,
        })
    return all_cbs


def scan_cb_stock_resonance_pool(
    target_date: str = "",
    *,
    allow_network: bool = True,
    data_dir: Path | str | None = None,
    output_dir: Path | str | None = None,
) -> List[Dict[str, Any]]:
    """扫描全市场或同日离线可转债与正股联动，叠加精确强赎倒计时与高溢价T+0风险隔离。"""
    day = _normalize_day(target_date)
    root_data = Path(data_dir) if data_dir is not None else Path(DATA_DIR)
    root_out = Path(output_dir) if output_dir is not None else Path(OUTPUT_DIR)

    raw_rows: List[Dict[str, Any]] = []
    if allow_network:
        from data_sources.http_session import get_session
        session = get_session()
        all_cbs = []
        for page in range(1, 6):
            url = "https://push2.eastmoney.com/api/qt/clist/get"
            params = {
                "pn": page, "pz": 100, "po": 1, "np": 1,
                "ut": "bd1d9ddb04089700cf9c27f6f7426281",
                "fltt": 2, "invt": 2, "fid": "f3", "fs": "b:MK0354",
                "fields": "f12,f14,f2,f3,f6,f8,f232,f233,f234,f235",
            }
            try:
                r = session.get(url, params=params, timeout=5)
                res_json = r.json()
                diff = (res_json.get("data") or {}).get("diff") or [] if isinstance(res_json, dict) else []
                if not diff:
                    break
                all_cbs.extend(diff)
            except Exception:
                break

        if not all_cbs:
            all_cbs = _fetch_cb_market_online_fallback(session, day, root_data)

        if all_cbs:
            stock_codes = []
            for d in all_cbs:
                sc = str(d.get("f232", "")).strip().zfill(6)
                if len(sc) == 6 and sc not in stock_codes:
                    stock_codes.append(sc)
            formatted_stks = [("sh" if sc.startswith(("6", "9")) else "sz" if sc.startswith(("0", "3")) else "bj") + sc for sc in stock_codes]
            stk_quotes: Dict[str, Dict[str, Any]] = {}
            headers = {"User-Agent": "Mozilla/5.0"}
            for i in range(0, len(formatted_stks), 80):
                batch = formatted_stks[i:i + 80]
                try:
                    u = "https://qt.gtimg.cn/q=" + ",".join(batch)
                    r = session.get(u, headers=headers, timeout=5)
                    r.encoding = "gbk"
                    for line in r.text.split(";"):
                        parts = line.strip().split("~")
                        if len(parts) > 38:
                            c = parts[2]
                            stk_quotes[c] = {
                                "price": _to_float(parts[3]),
                                "pct_chg": _to_float(parts[32]),
                                "amount_yi": round(_to_float(parts[37]) / 10000, 2) if parts[37] else 0.0,
                            }
                except Exception:
                    pass
            for d in all_cbs:
                sc = str(d.get("f232", "")).strip().zfill(6)
                sq = stk_quotes.get(sc, {})
                stk_px = sq.get("price", 0.0)
                cb_px = _to_float(d.get("f2"))
                raw_prem = d.get("f235")
                if raw_prem is None and stk_px > 0 and _to_float(d.get("_conv_px")) > 0:
                    premium = round((cb_px / (100.0 * stk_px / _to_float(d.get("_conv_px"))) - 1.0) * 100.0, 2)
                else:
                    premium = _to_float(raw_prem)
                raw_rows.append({
                    "cb_code": str(d.get("f12", "")).strip(),
                    "cb_name": str(d.get("f14", "")).strip(),
                    "cb_price": cb_px,
                    "cb_pct": _to_float(d.get("f3")),
                    "cb_amt_yi": round(_to_float(d.get("f6")) / 1e8, 2),
                    "cb_turn": _to_float(d.get("f8")),
                    "stk_code": sc,
                    "stk_name": str(d.get("f234", "")).strip(),
                    "stk_price": stk_px,
                    "stk_pct": sq.get("pct_chg", 0.0),
                    "stk_amt_yi": sq.get("amount_yi", 0.0),
                    "premium": premium,
                    "conversion_start": "",
                })

    if not raw_rows:
        raw_rows = _offline_cb_candidates(day, root_data, root_out)
    if not raw_rows:
        return []

    zt_streak_map = _load_zt_streak_map(root_data, day)
    redemption_map = _load_redemption_lookup(root_data, day)

    resonance_items: List[Dict[str, Any]] = []
    for row in raw_rows:
        cb_code = str(row["cb_code"])
        cb_name = str(row["cb_name"])
        cb_price = _to_float(row["cb_price"])
        cb_pct = _to_float(row["cb_pct"])
        cb_amt = _to_float(row["cb_amt_yi"])
        cb_turn = _to_float(row["cb_turn"])
        stk_code = str(row["stk_code"])
        stk_name = str(row["stk_name"])
        s_pct = _to_float(row["stk_pct"])
        s_price = _to_float(row["stk_price"])
        s_amt = _to_float(row["stk_amt_yi"])
        premium = _to_float(row["premium"])

        s_streak = zt_streak_map.get(stk_code, 0)
        if s_pct >= 9.8 and s_streak == 0:
            s_streak = 1
        is_stk_zt = (s_pct >= 9.8) or (s_streak >= 1)

        red_info = parse_redemption_fields(
            redemption_map.get(cb_code),
            conversion_start=row.get("conversion_start") or None,
            report_date=day,
        )
        red_countdown = red_info["redemption_countdown"]
        is_redemption_danger = bool(
            red_info.get("redeem_dt")
            or red_info.get("delist_dt")
            or red_info.get("redeem_icon") in ("R", "O")
        )
        is_st_stock = "ST" in stk_name.upper()
        is_high_premium = premium >= 100.0

        # 准入门槛：正股涨停/大涨5%、转债大涨5%、转债成交≥15亿或高危预警
        if not (is_stk_zt or s_pct >= 5.0 or cb_pct >= 5.0 or cb_amt >= 15.0 or is_redemption_danger):
            continue

        if is_redemption_danger:
            tier = "⛔ 强赎/退市红线拦截池"
            tier_badge = "⛔ 条款高危"
            badge_color = "#ef4444"
            logic = f"触发强赎/到期临近红线（{red_countdown}），高溢价存在剧烈杀估值风险。"
            action = "• 实操指令：<b>严格回避！严禁按双飞或低吸逻辑买入</b>，持仓者确认最后转股/交易截止日。"
            pos = "0 仓位"
            stop = "无条件清仓规避条款强赎/退市冲击。"
        elif is_stk_zt and (cb_pct >= 2.0 or cb_amt >= 8.0) and not is_high_premium:
            tier = "🔥 梯队一：低中溢价·正股涨停双飞主攻池"
            tier_badge = "🔥 低溢双飞" if not is_st_stock else "⚠️ ST双飞谨慎"
            badge_color = "#f85149" if not is_st_stock else "#d29922"
            st_warn = "（注意正股带ST退市警示，严控仓位）" if is_st_stock else ""
            logic = f"正股 {stk_name} 涨停({s_streak}板){st_warn}，转债涨幅 {cb_pct:+.2f}%、成交 {cb_amt:.2f} 亿且溢价可控({premium:.1f}%)。"
            action = "• 实操指令：<b>正股封死不破下回踩分时VWAP均价线做T+0！</b> 脉冲+4%~+8%分批兑现，14:55前了结。"
            pos = "0.5~1.0 成" if not is_st_stock else "≤0.3 成"
            stop = "正股炸板翻绿或有效跌破分时均价线。"
        elif is_high_premium and (cb_amt >= 15.0 or cb_pct >= 5.0):
            tier = "🎰 梯队二：高溢价(≥100%)纯筹码日内T+0专池"
            tier_badge = "🎰 高溢纯筹码T+0"
            badge_color = "#bc8cff"
            logic = f"转股溢价率 {premium:.1f}%（≥100%无平价保护），成交 {cb_amt:.2f} 亿、涨幅 {cb_pct:+.2f}%；纯日内资金筹码博弈。"
            action = "• 实操指令：<b>仅限早盘分时回踩VWAP企稳做超短T+0！</b> 禁止将纯筹码债误作价值补涨，严禁隔夜。"
            pos = "≤0.5 成(仅日内)"
            stop = "跌破分时黄线或冲高回落直接日内止损。"
        elif s_pct >= 4.0 and cb_pct >= 2.0:
            tier = "⚡ 梯队三：正股强趋势驱动·转债弹性联动池"
            tier_badge = "⚡ 股驱联动"
            badge_color = "#38bdf8"
            logic = f"正股大涨 {s_pct:+.2f}% 领先冲击，转债联动走强 {cb_pct:+.2f}%（成交 {cb_amt:.2f} 亿，溢价 {premium:.1f}%）。"
            action = "• 实操指令：<b>盯紧正股上板或放量突破瞬间！</b> 转债只等回踩承接再介入，不追高直线脉冲。"
            pos = "0.5 成"
            stop = "正股冲高回落跌破分时均线即止损。"
        elif cb_price >= 300.0 or cb_amt >= 30.0:
            tier = "👑 梯队四：高价百亿量震荡博弈池"
            tier_badge = "👑 高价博弈"
            badge_color = "#e3b341"
            logic = f"绝对债价 {cb_price:.2f} 元、成交 {cb_amt:.2f} 亿，活跃资金接力换手极高。"
            action = "• 实操指令：<b>纯分时VWAP窄幅收割，不留隔夜底仓！</b>"
            pos = "≤0.5 成"
            stop = "跌破分时均价线3分钟立即止损。"
        else:
            tier = "⛔ 梯队五：债强股弱·背离警示区"
            tier_badge = "⛔ 股弱背离"
            badge_color = "#ef4444"
            logic = f"正股走弱({s_pct:+.2f}%)而转债脉冲，溢价率 {premium:.1f}%，警惕诱多回杀。"
            action = "• 实操指令：<b>只作观察不追高！</b> 已有仓位逢冲高减仓。"
            pos = "0 仓位"
            stop = "不新开仓。"

        resonance_items.append({
            "cb_code": cb_code,
            "cb_name": cb_name,
            "cb_price": cb_price,
            "cb_pct": cb_pct,
            "cb_amt_yi": cb_amt,
            "cb_turn": cb_turn,
            "stk_code": stk_code,
            "stk_name": stk_name,
            "stk_price": s_price,
            "stk_pct": s_pct,
            "stk_amt_yi": s_amt,
            "stk_streak": s_streak,
            "premium": premium,
            "redemption_countdown": red_countdown,
            "is_redemption_danger": is_redemption_danger,
            "is_high_premium": is_high_premium,
            "tier": tier,
            "tier_badge": tier_badge,
            "badge_color": badge_color,
            "logic": logic,
            "action": action,
            "pos": pos,
            "stop": stop,
            "is_zt": is_stk_zt,
        })

    # 排序优先级：非强赎高危 > 低中溢价正股双飞共振 > 股驱联动 > 高溢价活跃成交 > 背离/高危
    resonance_items.sort(
        key=lambda x: (
            0 if not x["is_redemption_danger"] else 1,
            1 if (x["is_zt"] and not x["is_high_premium"]) else 0,
            1 if x["is_zt"] else 0,
            x["cb_pct"],
            x["cb_amt_yi"],
        ),
        reverse=False,
    )
    resonance_items.sort(
        key=lambda x: (
            -1 if x["is_redemption_danger"] else (3 if (x["is_zt"] and not x["is_high_premium"]) else 2 if x["is_zt"] else 1 if x["stk_pct"] >= 4.0 else 0),
            x["cb_pct"],
            x["cb_amt_yi"],
        ),
        reverse=True,
    )
    return resonance_items


def render_cb_stock_resonance_panel_html(
    target_date: str = "",
    *,
    allow_network: bool = True,
    data_dir: Path | str | None = None,
    output_dir: Path | str | None = None,
) -> str:
    """生成【🚀 股债联动共振天梯池】独立看板 HTML。"""
    r_date = _normalize_day(target_date)
    items = scan_cb_stock_resonance_pool(
        r_date, allow_network=allow_network, data_dir=data_dir, output_dir=output_dir
    )

    zt_count = sum(1 for x in items if x["is_zt"] and not x["is_redemption_danger"])
    high_prem_count = sum(1 for x in items if x["is_high_premium"] and not x["is_redemption_danger"])
    danger_count = sum(1 for x in items if x["is_redemption_danger"])
    top_amt_total = round(sum(x["cb_amt_yi"] for x in items[:10]), 1)

    table_rows = []
    for item in items[:18]:
        is_black = "0 仓位" in item["pos"] or item["is_redemption_danger"]
        bg_style = "background: rgba(239,68,68,0.08);" if is_black else ""
        stk_zt_mark = (
            f'<span style="background:#f85149;color:#fff;font-size:10px;padding:1px 5px;border-radius:3px;margin-left:4px;">{item["stk_streak"]}板</span>'
            if item["stk_streak"] > 0 else ""
        )
        prem_style = "color:#f85149;font-weight:700;" if item["is_high_premium"] else "color:#3fb950;"

        table_rows.append(f"""
        <tr style="border-bottom:1px solid #21262d;{bg_style}">
          <td style="padding:10px 12px;white-space:nowrap;">
            <div style="font-weight:800;color:#f0f6fc;font-size:13.5px;display:flex;align-items:center;">
              <span>{_e(item['stk_name'])}</span>{stk_zt_mark}
            </div>
            <div style="font-size:11px;color:#8b949e;font-family:monospace;">{_e(item['stk_code'])}</div>
          </td>
          <td style="padding:10px 12px;text-align:right;">
            <div style="font-weight:700;color:#f0f6fc;font-size:13px;">{_fmt(item['stk_price'], 2)}</div>
            <div>{_pct_span(item['stk_pct'])}</div>
          </td>
          <td style="padding:10px 12px;white-space:nowrap;">
            <div style="font-weight:800;color:#bc8cff;font-size:13.5px;">{_e(item['cb_name'])}</div>
            <div style="font-size:11px;color:#8b949e;font-family:monospace;">{_e(item['cb_code'])}</div>
            <span style="font-size:10px;color:{item['badge_color']};border:1px solid {item['badge_color']}44;background:rgba(255,255,255,0.05);padding:1px 6px;border-radius:4px;display:inline-block;margin-top:2px;">
              {_e(item['tier_badge'])}
            </span>
          </td>
          <td style="padding:10px 12px;text-align:right;">
            <div style="font-weight:700;color:#f0f6fc;font-size:13px;">{_fmt(item['cb_price'], 2)}</div>
            <div>{_pct_span(item['cb_pct'])}</div>
          </td>
          <td style="padding:10px 12px;text-align:right;font-weight:700;color:#e3b341;white-space:nowrap;">
            {_fmt(item['cb_amt_yi'], 2, ' 亿')}
          </td>
          <td style="padding:10px 12px;text-align:right;font-size:12px;">
            <div style="{prem_style}">{_fmt(item['premium'], 1, '%')}</div>
            <div style="font-size:10.5px;color:#8b949e;max-width:155px;white-space:normal;text-align:right;margin-top:2px;">{_e(item['redemption_countdown'])}</div>
          </td>
          <td style="padding:10px 12px;font-size:12px;color:#8b949e;line-height:1.45;max-width:230px;">
            {_e(item['logic'])}
          </td>
          <td style="padding:10px 12px;font-size:12.5px;color:#f0f6fc;line-height:1.55;background:rgba(0,0,0,0.18);">
            {item['action']}
          </td>
          <td style="padding:10px 12px;text-align:center;font-weight:800;color:#e3b341;white-space:nowrap;">
            {_e(item['pos'])}
          </td>
          <td style="padding:10px 12px;font-size:12px;color:#ff7b72;line-height:1.45;">
            {_e(item['stop'])}
          </td>
        </tr>
        """)

    if not table_rows:
        table_rows.append('<tr><td colspan="10" style="padding:22px;text-align:center;color:#8b949e;">当前证据日期暂未发现高弹性股债联动与活跃转债样本，请待收盘快照同步后复查。</td></tr>')

    return f"""<!-- cb-stock-resonance-pool:start -->
<section id="sec-cb-stock-resonance" class="report-section" style="margin:28px 0;background:linear-gradient(180deg, #161c28 0%, #0d1117 100%);border:1px solid #388bfd;border-left:5px solid #ff7b72;border-radius:14px;padding:22px 24px;box-shadow:0 8px 32px rgba(0,0,0,0.4);">
  <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:18px;border-bottom:1px solid #30363d;padding-bottom:14px;">
    <div>
      <h2 style="margin:0;font-size:20px;font-weight:900;color:#f0f6fc;display:flex;align-items:center;gap:10px;">
        <span>🚀 股债共振双飞天梯池 · 强赎防雷与双轨弹性监控</span>
        <span style="font-size:11.5px;background:rgba(255,123,114,0.15);color:#ff7b72;border:1px solid rgba(255,123,114,0.4);padding:3px 10px;border-radius:14px;font-weight:700;">
          低中溢价双飞 × 高溢价(≥100%)纯筹码T+0 隔离监控
        </span>
      </h2>
      <div style="color:#8b949e;font-size:13px;margin-top:6px;line-height:1.5;">
        数据基准日：<b style="color:#f0f6fc;">{_e(r_date)}</b> ｜ 严格区分「正股涨停锁仓共振」与「高溢价纯筹码博弈」，强制接入集思录精确强赎倒计时拦截退市/公告强赎红线。
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
      <span style="background:#21262d;border:1px solid #30363d;color:#c9d1d9;font-size:12px;padding:5px 12px;border-radius:6px;">
        正股涨停共振: <b style="color:#f85149;">{zt_count} 只</b>
      </span>
      <span style="background:#21262d;border:1px solid #30363d;color:#c9d1d9;font-size:12px;padding:5px 12px;border-radius:6px;">
        高溢价纯筹码T+0: <b style="color:#bc8cff;">{high_prem_count} 只</b>
      </span>
      <span style="background:#21262d;border:1px solid #30363d;color:#c9d1d9;font-size:12px;padding:5px 12px;border-radius:6px;">
        强赎/退市红线拦截: <b style="color:#ef4444;">{danger_count} 只</b>
      </span>
      <span style="background:#21262d;border:1px solid #30363d;color:#c9d1d9;font-size:12px;padding:5px 12px;border-radius:6px;">
        前10成交合计: <b style="color:#58a6ff;">{top_amt_total} 亿</b>
      </span>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:12px;margin-bottom:18px;font-size:12.5px;line-height:1.55;">
    <div style="background:#0d1117;border:1px solid #30363d;border-left:4px solid #f85149;border-radius:8px;padding:10px 14px;">
      <b style="color:#f85149;font-size:13px;">① 低中溢价(&lt;100%)正股涨停才享安全垫</b><br>
      <span style="color:#c9d1d9;">当正股涨停封死且转股溢价可控时，大资金溢出买债具有平价锚支撑；若转股溢价≥100%，则纯属分时筹码博弈，绝不按正股涨跌盲目估算转债目标。</span>
    </div>
    <div style="background:#0d1117;border:1px solid #30363d;border-left:4px solid #bc8cff;border-radius:8px;padding:10px 14px;">
      <b style="color:#bc8cff;font-size:13px;">② 严控强赎计数与暂不赎回重算日到期</b><br>
      <span style="color:#c9d1d9;">已公告强赎或临近最后交易日转债强制清零仓位；「暂不赎回保护期」到期前5日内的品种需重点防重算触发杀溢价。</span>
    </div>
    <div style="background:#0d1117;border:1px solid #30363d;border-left:4px solid #e3b341;border-radius:8px;padding:10px 14px;">
      <b style="color:#e3b341;font-size:13px;">③ 分时VWAP做T与 14:55 纪律</b><br>
      <span style="color:#c9d1d9;">不在+15%直线拉升段追买，只等正股稳健下回踩转债分时均价线低吸，高溢价债坚决日内了结不隔夜。</span>
    </div>
  </div>

  <div style="overflow-x:auto;border:1px solid #30363d;border-radius:10px;background:#0d1117;">
    <table style="width:100%;border-collapse:collapse;font-size:12.5px;min-width:1040px;">
      <thead>
        <tr style="background:#1c2128;color:#8b949e;border-bottom:1px solid #30363d;text-align:left;">
          <th style="padding:10px 12px;width:11%;">A股正股标的</th>
          <th style="padding:10px 12px;width:8%;text-align:right;">正股价/涨跌</th>
          <th style="padding:10px 12px;width:12%;">对应联动转债</th>
          <th style="padding:10px 12px;width:8%;text-align:right;">转债价/涨跌</th>
          <th style="padding:10px 12px;width:8%;text-align:right;">转债成交</th>
          <th style="padding:10px 12px;width:13%;text-align:right;">溢价与强赎倒计时</th>
          <th style="padding:10px 12px;width:14%;">双轨定位逻辑</th>
          <th style="padding:10px 12px;width:18%;">日内 T+0 执行指令</th>
          <th style="padding:10px 12px;width:6%;text-align:center;">仓位</th>
          <th style="padding:10px 12px;width:8%;">撤退底线</th>
        </tr>
      </thead>
      <tbody>
        {"".join(table_rows)}
      </tbody>
    </table>
  </div>
</section>
<!-- cb-stock-resonance-pool:end -->"""


def render_cb_resonance_entry(
    target_date: str = "",
    *,
    is_site_mode: bool = False,
    prefix: str = "",
) -> str:
    """渲染股债共振双飞天梯池精炼入口卡，完整池明细由独立专项页承载。"""
    r_date = _normalize_day(target_date)
    href = f"{prefix}cb_resonance/{r_date}.html" if is_site_mode else f"股债共振双飞天梯池_{r_date}.html"
    return (
        f'<!-- cb-resonance-entry:start -->'
        f'<section class="report-section cb-resonance-entry" data-report-date="{_e(r_date)}" '
        f'style="margin:18px 0;padding:18px 20px;background:#161b22;border:1px solid #30363d;'
        f'border-left:4px solid #f0883e;border-radius:10px">'
        f'<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">'
        f'<div><h3 style="margin:0 0 6px;color:#f0f6fc;font-size:16px;">🚀 股债共振双飞天梯池 · 强赎防雷专项</h3>'
        f'<div style="font-size:12.5px;color:#8b949e;">低中溢价双飞弹性 × 高溢价纯筹码 T+0 × 强赎倒计时防雷（独立专项监控页）</div></div>'
        f'<a href="{_e(href)}" style="display:inline-block;padding:8px 14px;background:#bd561d;border-radius:6px;'
        f'color:#fff;text-decoration:none;font-size:12.5px;font-weight:700;white-space:nowrap;">进入股债共振天梯池 →</a>'
        f'</div></section><!-- cb-resonance-entry:end -->'
    )


def export_resonance_standalone_report(
    target_date: str = "",
    *,
    allow_network: bool = True,
    data_dir: Path | str | None = None,
    output_dir: Path | str | None = None,
    site_dir: Path | str | None = None,
) -> str:
    """生成并导出独立的股债共振监控池研报，并同步归档至 site/cb_resonance/。"""
    import json
    r_date = _normalize_day(target_date)
    out_root = Path(output_dir) if output_dir is not None else Path(OUTPUT_DIR)
    site_root = Path(site_dir) if site_dir is not None else (out_root / "site")
    items = scan_cb_stock_resonance_pool(
        r_date, allow_network=allow_network, data_dir=data_dir, output_dir=out_root
    )
    zt_count = sum(1 for x in items if x["is_zt"] and not x["is_redemption_danger"])
    high_prem_count = sum(1 for x in items if x["is_high_premium"] and not x["is_redemption_danger"])
    danger_count = sum(1 for x in items if x["is_redemption_danger"])
    top_amt_total = round(sum(x["cb_amt_yi"] for x in items[:10]), 1)
    panel_html = render_cb_stock_resonance_panel_html(
        r_date, allow_network=allow_network, data_dir=data_dir, output_dir=out_root
    )

    def _build_doc(back_href: str) -> str:
        raw = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="report-date" content="{_e(r_date)}">
    <title>{_e(r_date)} 股债共振双飞天梯池 · 强赎防雷监控中心</title>
    <style>
        body {{
            background: #090e15;
            color: #e6edf3;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Microsoft YaHei", sans-serif;
            margin: 0;
            padding: 20px;
        }}
        .container {{
            max-width: 1440px;
            margin: 0 auto;
        }}
        .top-back {{
            margin-bottom: 14px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 13px;
        }}
        .top-back a {{
            color: #58a6ff;
            text-decoration: none;
            font-weight: 600;
        }}
    </style>
</head>
<body>
    <div class="container">
        <div class="top-back">
            <a href="{_e(back_href)}">← 返回主线强度追踪大报告</a>
            <span style="color:#8b949e;">报告日期：{_e(r_date)}</span>
        </div>
        {panel_html}
    </div>
</body>
</html>"""
        from report_theme import apply_report_theme
        return apply_report_theme(raw)

    local_html = _build_doc("主线强度追踪.html")
    site_html = _build_doc(f"../reports/{r_date}.html")

    out_p = out_root / "股债共振双飞天梯池_最新.html"
    out_p.parent.mkdir(parents=True, exist_ok=True)
    out_p.write_text(local_html, encoding="utf-8")

    dated_p = out_root / f"股债共振双飞天梯池_{r_date}.html"
    dated_p.write_text(local_html, encoding="utf-8")

    # 同步导出同日轻量结构化 JSON，供主报告结论聚合离线直读（不重复触发网络请求）
    json_p = out_root / f"股债共振双飞天梯池_{r_date}.json"
    json_payload = {
        "report_date": r_date,
        "stats": {
            "zt_count": zt_count,
            "high_prem_count": high_prem_count,
            "danger_count": danger_count,
            "top_amt_total": top_amt_total,
        },
        "items": items[:20],
    }
    json_p.write_text(json.dumps(json_payload, ensure_ascii=False, indent=2), encoding="utf-8")

    cb_site_dir = site_root / "cb_resonance"
    cb_site_dir.mkdir(parents=True, exist_ok=True)
    (cb_site_dir / f"{r_date}.html").write_text(site_html, encoding="utf-8")
    from plan_page_io import can_update_latest
    existing = [p.stem for p in cb_site_dir.glob("????-??-??.html")]
    if can_update_latest(cb_site_dir / "latest.html", r_date, existing):
        (cb_site_dir / "latest.html").write_text(site_html, encoding="utf-8")
    return str(out_p)


if __name__ == "__main__":
    p = export_resonance_standalone_report()
    print("生成报告完成:", p)
