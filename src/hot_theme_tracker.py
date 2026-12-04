# -*- coding: utf-8 -*-
"""热门板块、暗线字辈与焦点个股深度实操研判模块 (hot_theme_tracker.py)

财联社看盘点评/复盘发现线索，板块异动与多周期强度、开盘啦复盘题材交叉观察。
名称线索来自新闻明确表述或涨停名称集中度，无固定字辈名单。
同日报价验证候选；规则生成的观察文案与供应商原文分开展示。
"""
from __future__ import annotations

import argparse
import html
import os
import re
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional
import pandas as pd

_HERE = Path(__file__).resolve().parent
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

from paths import DATA_DIR, SECURITY_MASTER_CACHE, ZT_CACHE_FILE
from data_sources.kaipanla_client import KaiPanLaClient
from hot_theme_sources import CN, collect_evidence, day_string, source_value, _write, read_snapshot
from hot_theme_research import (clean_code, discover_families, evaluate_families,
                                topic_support, watch_items)
from hot_theme_learning import learn_hot_themes
from hot_theme_learning_view import topic_explanation


def _e(val: Any) -> str:
    """HTML转义."""
    return html.escape(str(val if val is not None else ""), quote=True)


def _fmt(val: Any, digits: int = 2, suffix: str = "", signed: bool = False) -> str:
    if val is None or val == "":
        return "—"
    try:
        n = float(val)
        sign = "+" if (signed and n > 0) else ""
        return f"{sign}{n:.{digits}f}{suffix}"
    except (ValueError, TypeError):
        return str(val)


def _pct_span(val: Any) -> str:
    if val is None or val == "":
        return '<span style="color:#8b949e">—</span>'
    try:
        n = float(val)
        col = "#f85149" if n > 0 else "#3fb950" if n < 0 else "#8b949e"
        return f'<span style="color:{col};font-weight:700">{n:+.2f}%</span>'
    except (ValueError, TypeError):
        return f'<span>{_e(val)}</span>'


def get_latest_market_date() -> str:
    """动态获取本地最新已归档交易日 (YYYY-MM-DD)."""
    if os.path.exists(ZT_CACHE_FILE):
        try:
            df = pd.read_csv(ZT_CACHE_FILE)
            if not df.empty and '日期' in df.columns:
                valid_dates = {day_string(str(d).strip().removesuffix('.0')) for d in df['日期'].dropna()}
                valid_dates.discard('')
                if valid_dates:
                    return max(valid_dates)
        except Exception:
            pass
    return datetime.now(CN).strftime("%Y-%m-%d")


def fetch_realtime_quotes(stock_codes: List[str]) -> Dict[str, Dict[str, Any]]:
    """批量从行情接口获取股票最新盘口量价数据 (无任何写死代码)."""
    if not stock_codes:
        return {}
    
    # 格式化为腾讯代码
    formatted = []
    for c in stock_codes:
        c_clean = str(c).strip().replace("sh", "").replace("sz", "").replace("bj", "").zfill(6)
        prefix = "sh" if c_clean.startswith(('6', '9')) else "sz" if c_clean.startswith(('0', '3')) else "bj"
        formatted.append(f"{prefix}{c_clean}")
    
    quotes: Dict[str, Dict[str, Any]] = {}
    if not formatted:
        return quotes

    # 分批次请求 (每批最多 60 只)，复用绕过代理的会话避免超时卡顿
    from data_sources.http_session import get_session
    session = get_session()
    batch_size = 60
    headers = {"User-Agent": "Mozilla/5.0"}
    for i in range(0, len(formatted), batch_size):
        batch = formatted[i:i + batch_size]
        try:
            url = "https://qt.gtimg.cn/q=" + ",".join(batch)
            r = session.get(url, headers=headers, timeout=6)
            r.encoding = "gbk"
            for line in r.text.split(";"):
                line = line.strip()
                if not line:
                    continue
                parts = line.split("~")
                if len(parts) > 38:
                    code = parts[2]
                    name = parts[1]
                    now = float(parts[3]) if parts[3] else 0.0
                    pre = float(parts[4]) if parts[4] else 0.0
                    open_p = float(parts[5]) if parts[5] else 0.0
                    high = float(parts[33]) if parts[33] else 0.0
                    low = float(parts[34]) if parts[34] else 0.0
                    pct = float(parts[32]) if parts[32] else 0.0
                    turn = float(parts[38]) if parts[38] else 0.0
                    amount = float(parts[37]) if parts[37] else 0.0 # 万元
                    amp = ((high - low) / pre * 100) if pre > 0 else 0.0
                    
                    quotes[code] = {
                        "code": code,
                        "name": name,
                        "price": now,
                        "prev_close": pre,
                        "open": open_p,
                        "high": high,
                        "low": low,
                        "pct_chg": pct,
                        "turnover": turn,
                        "amount_wan": amount,
                        "amplitude": amp,
                        "quote_date": day_string(parts[30][:8]),
                        "quote_time": parts[30],
                    }
        except Exception as e:
            print(f"[hot_theme_tracker] 实时行情分批抓取异常: {e}")
    return quotes


def get_hot_themes_and_stocks_data(target_date: Optional[str] = None, *, refresh: bool = False) -> Dict[str, Any]:
    """Generate a dated report from news evidence, sector context and same-day quotes."""
    kpl = KaiPanLaClient()
    
    # 格式化目标日期
    latest_mkt_date = get_latest_market_date()
    t_date = target_date or latest_mkt_date
    if len(t_date) == 8 and t_date.isdigit():
        t_date = f"{t_date[:4]}-{t_date[4:6]}-{t_date[6:]}"
    t_date_compact = t_date.replace("-", "")
    evidence = collect_evidence(t_date, DATA_DIR, refresh=refresh)
    learning = learn_hot_themes(evidence, DATA_DIR)

    # 1. 加载股票主表 security_master.csv (5538只全A证券)，建立动态映射
    sm_df = pd.DataFrame()
    code_to_name: Dict[str, str] = {}
    code_to_ind: Dict[str, str] = {}
    if os.path.exists(SECURITY_MASTER_CACHE):
        try:
            sm_df = pd.read_csv(SECURITY_MASTER_CACHE)
            sm_df['clean_code'] = sm_df['code'].astype(str).str.replace(r'^[a-zA-Z]+', '', regex=True).str.zfill(6)
            code_to_name = dict(zip(sm_df['clean_code'], sm_df['name']))
            code_to_ind = dict(zip(sm_df['clean_code'], sm_df['industry'].fillna('热点主线')))
        except Exception as exc:
            print(f"  [hot_theme_tracker] 读取证券主表警告: {exc}")

    # 2. 加载本地涨停历史缓存中该日期的真实涨停池
    zt_df_today = pd.DataFrame()
    today_zt_codes: List[str] = []
    if os.path.exists(ZT_CACHE_FILE):
        try:
            all_zt_df = pd.read_csv(ZT_CACHE_FILE)
            if '日期' in all_zt_df.columns:
                zt_sub = all_zt_df[all_zt_df['日期'].astype(str) == t_date_compact]
                if '类型' in zt_sub.columns:
                    zt_sub = zt_sub[zt_sub['类型'] == 'ZT']
                if not zt_sub.empty:
                    zt_df_today = zt_sub.copy()
                    zt_df_today['clean_code'] = zt_df_today['代码'].astype(str).str.replace(r'^[a-zA-Z]+', '', regex=True).str.zfill(6)
                    today_zt_codes = zt_df_today['clean_code'].tolist()
        except Exception as exc:
            print(f"  [hot_theme_tracker] 读取当日涨停池警告: {exc}")

    # 3. 获取开盘啦连板天梯与板块数据
    kpl_topics = source_value(evidence, 'kpl', {})
    # The ladder endpoint has no date; use it only with a contemporaneous dated
    # KPL response. Historical runs use the local dated limit-up pool instead.
    kpl_observed = evidence.get('sources', {}).get('kpl', {}).get('observed_at', '')
    ladder_data = kpl.get_zhangting_tianti() if (
        kpl_topics and kpl_observed[:10] == datetime.now(CN).date().isoformat()
        and t_date == datetime.now(CN).date().isoformat()
        and day_string(kpl_topics.get('date')) == t_date
    ) else {}
    stocks_raw = ladder_data.get("stocks", []) if isinstance(ladder_data, dict) else []
    # Dated KPL recap groups include tags, core concepts and individual reasons.
    plate_groups = [[p.get('plate_code'), p['plate_name'], p.get('stock_count', len(p.get('stocks', []))),
                     '', ','.join(clean_code(s.get('code')) for s in p.get('stocks', []) if clean_code(s.get('code')))]
                    for p in sorted(kpl_topics.get('plates', []), key=lambda p: int(p.get('stock_count') or 0), reverse=True)]

    # 4. 纯动态构建行情抓取股票池 (绝不包含写死代码)
    query_codes_set = set()
    
    # 4.1 当日所有涨停股代码
    for c in today_zt_codes:
        query_codes_set.add(c)

    # 4.2 连板天梯高标
    for s in stocks_raw[:25]:
        c = s.get("code")
        if c:
            query_codes_set.add(str(c).replace("sh", "").replace("sz", "").replace("bj", "").zfill(6))

    # 4.3 热门板块组成分股
    for pg in plate_groups[:6]:
        if len(pg) > 4 and pg[4]:
            c_list = str(pg[4]).split(",")
            for c in c_list:
                c_clean = c.strip().replace("sh", "").replace("sz", "").replace("bj", "").zfill(6)
                if c_clean:
                    query_codes_set.add(c_clean)

    # 新闻明确提及 + 全市场名称集中度生成候选，不保留固定字辈词表。
    securities = sm_df.to_dict('records') if not sm_df.empty else []
    families = discover_families(securities, today_zt_codes, evidence)
    for family in families:
        query_codes_set.update(family['members'])
    # 重点点评中关联的股票也进入行情观察池。
    for article in watch_items(evidence):
        for stock in article.get('stocks', []):
            code = clean_code(stock.get('StockID') or stock.get('code'))
            if code in code_to_name:
                query_codes_set.add(code)
        if article['kind'] == '点评复盘':
            for code, name in code_to_name.items():
                if name and name in article['content']:
                    query_codes_set.add(code)

    quote_path = Path(DATA_DIR) / 'hot_theme_quotes' / f'{t_date}.json'
    saved_quotes = read_snapshot(quote_path)
    quotes = {code: q for code, q in saved_quotes.get('quotes', {}).items()
              if q.get('quote_date') == t_date}
    requested = sorted(query_codes_set)
    missing = requested if refresh else [code for code in requested if code not in quotes]
    live_quotes = fetch_realtime_quotes(missing)
    quotes.update({code: q for code, q in live_quotes.items() if q.get('quote_date') == t_date})
    if quotes:
        _write(quote_path, {'schema': 1, 'target_date': t_date,
                            'observed_at': datetime.now(CN).isoformat(), 'quotes': quotes})
    quote_note = (f'同日行情覆盖 {sum(code in quotes for code in requested)}/{len(requested)} 只候选；'
                  '缺失或日期不符的报价不进入均值与筛选。')
    dynamic_name_lines = evaluate_families(families, quotes, evidence)

    # Detailed cards follow the same learned multi-source ordering as the summary.
    dynamic_breakout_themes = []
    ranked_topics = []
    selected_topics = learning['hot'] or [t for t in learning['topics'] if t['kpl_count'] and not t['cooling']][:4]
    for topic in selected_topics:
        for pg in plate_groups:
            if pg[1] in topic['group_names']:
                support = topic_support(pg[1], evidence)
                support['articles'] = topic['references'][:3]
                support['learned'] = topic
                ranked_topics.append((topic['score'], pg, support))
    # 查询排序后展示方向的成分，避免热榜重排后引用未覆盖的行情。
    extra_codes = {c for _, pg, _ in ranked_topics[:4] for c in pg[4].split(',') if c and c not in quotes}
    if extra_codes:
        quotes.update({c: q for c, q in fetch_realtime_quotes(sorted(extra_codes)).items()
                       if q.get('quote_date') == t_date})
        if quotes:
            _write(quote_path, {'schema': 1, 'target_date': t_date,
                                'observed_at': datetime.now(CN).isoformat(), 'quotes': quotes})
    for _, pg, support in ranked_topics[:4]:
        plate_name, zt_count = pg[1], int(pg[2])
        stk_codes = [c for c in pg[4].split(',') if c]
        p_quotes = sorted((quotes[c] for c in stk_codes if c in quotes),
                          key=lambda q: (q['code'] in today_zt_codes, q['amount_wan']), reverse=True)
        lead = p_quotes[0] if p_quotes else None
        kpl_plate = next((p for p in kpl_topics.get('plates', []) if p['plate_name'] == plate_name), {})
        reasons = [{'name': s['name'], 'tags': s.get('tags'), 'concept': s.get('core_concept'),
                    'reason': s.get('reason_text', '')}
                   for s in kpl_plate.get('stocks', []) if clean_code(s.get('code')) in {q['code'] for q in p_quotes[:2]}]
        linked = ['开盘啦题材复盘']
        if support['articles']:
            linked.append('财联社看盘提及')
        if support['anchors']:
            linked.append('财联社同日异动')
        if support['rotations']:
            linked.append('财联社板块强度')
        feat = topic_explanation(support['learned'])
        if support['rotations']:
            feat += ' 相关板块：' + '、'.join(f"{r['name']} 今日 {r['change1']}" for r in support['rotations']) + '。'
        dynamic_breakout_themes.append({
            'category': '热门题材', 'name': f'{plate_name} (涨停 {zt_count} 只)',
            'tag': plate_name, 'feature': feat, 'phase': support['learned']['stage'],
            'status_badge': support['learned']['stage'], 'badge_color': '#58a6ff',
            'stocks': [q['code'] for q in p_quotes[:5]],
            'core_leader': f"{lead['name']} ({lead['code']})" if lead else '同日报价待补',
            'leader_desc': (f"已覆盖样本成交额居前：{lead['pct_chg']:+.2f}%，成交 {lead['amount_wan']/10000:.2f} 亿；"
                            if lead else '') + f'同日行情覆盖 {len(p_quotes)}/{len(stk_codes)}。',
            'tactic': '核验评论中的持续性条件，并观察同题材后续承接；多源提及不等于买入信号。',
            'evidence': support['articles'], 'kpl_reasons': reasons,
        })

    # ================= 动态提炼三：焦点个股规则筛选（候选池范围） =================
    # 纯量化算法挑选当日最具有实战与战法教学意义的 4 大角色：
    # 1. 空间高度龙 (全市场连板数最高者)
    # 2. 假反包诱多巨震典型 (振幅巨大、高开低走杀入深水)
    # 3. 退潮跌停杀跌典型 (跌停封死、成交巨大代表亏钱效应)
    # 4. 低位爆发大容量核心 (首板或二板，成交金额最大)
    
    selected_focus_stocks: List[Dict[str, Any]] = []
    used_focus_codes = set()

    # 角色 1：全市场空间高度龙
    top_dragon_code = None
    top_dragon_height = 1
    if not zt_df_today.empty and '连板数' in zt_df_today.columns:
        zt_sorted = zt_df_today.sort_values(by='连板数', ascending=False)
        top_row = zt_sorted.iloc[0]
        top_dragon_code = str(top_row['clean_code'])
        top_dragon_height = int(top_row['连板数'])
    elif stocks_raw:
        sorted_ladder = sorted(stocks_raw, key=lambda x: int(x.get("height", 1)), reverse=True)
        top_stock = sorted_ladder[0]
        top_dragon_code = str(top_stock.get("code", "")).replace("sh", "").replace("sz", "").replace("bj", "").zfill(6)
        top_dragon_height = int(top_stock.get("height", 1))

    if top_dragon_code and top_dragon_code in quotes:
        used_focus_codes.add(top_dragon_code)
        q = quotes[top_dragon_code]
        s_name = q["name"]
        price = q["price"]
        pct = q["pct_chg"]
        amt_yi = q["amount_wan"] / 10000
        ind = code_to_ind.get(top_dragon_code, "连板主线")
        selected_focus_stocks.append({
            "code": top_dragon_code,
            "name": s_name,
            "concept": f"{ind} / 市场高度标杆",
            "role": f"当日涨停池最高连板 ({top_dragon_height}连板)",
            "tactic_code": "同日连板高度观察",
            "action_tag": "观察高位承接",
            "action_color": "#d29922",
            "why_sell_morning": f"当日涨停池内连板高度居前 ({top_dragon_height}板，同日报价 {price:.2f} 元，{pct:+.2f}%)，成交 {amt_yi:.2f} 亿元。并列高度与报价缺失情况需要另行核验。",
            "core_logic": "连板高度来自同日涨停池；尚未核验前期压力位及梯队断档，不据此推断突破成功。",
            "tomorrow_plan": "【后续观察】核验次日竞价、换手和同题材承接；开板或放量回落时重新评估持续性。",
            "quote": q
        })

    # 角色 2：假反包诱多出逃巨震典型 (振幅 >= 8%, 高开, 收盘绿, 成交额大)
    fake_rebound_candidates = [
        q for q in quotes.values()
        if q["code"] not in used_focus_codes
        and q["amplitude"] >= 8.0
        and q["open"] > q["prev_close"]
        and q["pct_chg"] < -1.0
    ]
    fake_rebound_candidates.sort(key=lambda x: (x["amplitude"], x["amount_wan"]), reverse=True)
    if fake_rebound_candidates:
        fr_q = fake_rebound_candidates[0]
        fr_code = fr_q["code"]
        used_focus_codes.add(fr_code)
        s_name = fr_q["name"]
        price = fr_q["price"]
        pct = fr_q["pct_chg"]
        open_p = fr_q["open"]
        amp = fr_q["amplitude"]
        amt_yi = fr_q["amount_wan"] / 10000
        ind = code_to_ind.get(fr_code, "高位题材")
        selected_focus_stocks.append({
            "code": fr_code,
            "name": s_name,
            "concept": f"{ind} / 高开回落样本",
            "role": "焦点复盘样本 · 高开回落",
            "tactic_code": "高开、振幅和收盘涨跌幅筛选",
            "action_tag": "观察回落风险",
            "action_color": "#f85149",
            "why_sell_morning": f"当日高开至 {open_p:.2f} 元，振幅 {amp:.2f}%，最新同日报价 {price:.2f} 元 ({pct:+.2f}%)。日内振幅不等于实际持仓亏损。",
            "core_logic": "这里只识别高开回落形态；未核验断板历史和逐笔资金，不判定主力出货，也不引用固定反包概率。",
            "tomorrow_plan": "【后续观察】结合新闻后续进展和同题材走势，观察是否恢复当日开盘价与有效承接。",
            "quote": fr_q
        })

    # 角色 3：周期见顶出清 / 退潮跌停重灾区典型 (跌停 <= -9.5%, 成交额大)
    drop_candidates = [
        q for q in quotes.values()
        if q["code"] not in used_focus_codes
        and q["pct_chg"] <= -7.0
    ]
    drop_candidates.sort(key=lambda x: (x["pct_chg"], -x["amount_wan"]))
    if drop_candidates:
        dr_q = drop_candidates[0]
        dr_code = dr_q["code"]
        used_focus_codes.add(dr_code)
        s_name = dr_q["name"]
        pct = dr_q["pct_chg"]
        price = dr_q["price"]
        amt_yi = dr_q["amount_wan"] / 10000
        ind = code_to_ind.get(dr_code, "退潮题材")
        selected_focus_stocks.append({
            "code": dr_code,
            "name": s_name,
            "concept": f"{ind} / 周期见顶退潮",
            "role": "较大跌幅观察样本",
            "tactic_code": "同日较大跌幅筛选",
            "action_tag": "观察下跌风险",
            "action_color": "#f85149",
            "why_sell_morning": f"同日报价 {price:.2f} 元 ({pct:+.2f}%)，成交 {amt_yi:.2f} 亿元；按候选池跌幅排序入选，不代表跌停封死。",
            "core_logic": "跌幅只能说明当日走弱，需结合公告、新闻和题材同伴判断原因。",
            "tomorrow_plan": "【后续观察】关注新信息、成交承接与同题材是否同步修复。",
            "quote": dr_q
        })

    # 角色 4：低位新题材爆发容量核心 (首板或二板，成交额巨大)
    vol_candidates = [
        q for q in quotes.values()
        if q["code"] not in used_focus_codes
        and q["code"] in today_zt_codes
    ]
    vol_candidates.sort(key=lambda x: x["amount_wan"], reverse=True)
    if vol_candidates:
        vl_q = vol_candidates[0]
        vl_code = vl_q["code"]
        used_focus_codes.add(vl_code)
        s_name = vl_q["name"]
        price = vl_q["price"]
        pct = vl_q["pct_chg"]
        amt_yi = vl_q["amount_wan"] / 10000
        ind = code_to_ind.get(vl_code, "低位新题材")
        selected_focus_stocks.append({
            "code": vl_code,
            "name": s_name,
            "concept": f"{ind} / 涨停成交额观察",
            "role": "涨停成交额居前样本",
            "tactic_code": "同日涨停池内成交额筛选",
            "action_tag": "观察题材承接",
            "action_color": "#3fb950",
            "why_sell_morning": f"同日涨停池样本，报价 {price:.2f} 元 ({pct:+.2f}%)，成交 {amt_yi:.2f} 亿元；并不据此推断低位或新题材启动。",
            "core_logic": "以涨停池身份与成交额入选，题材属性采用开盘啦标签及新闻交叉核验。",
            "tomorrow_plan": "【后续观察】关注次日量价延续、题材分歧与新闻催化是否仍有效。",
            "quote": vl_q
        })

    # 组装动态焦点股票结构
    dynamic_focus_stocks = []
    for item in selected_focus_stocks:
        q = item["quote"]
        stock_news = [a for a in watch_items(evidence)
                      if item['name'] in (a['title'] + ' ' + a['content'])]
        stock_news.sort(key=lambda a: (a['date'] == t_date, a['kind'] == '点评复盘', a['published_at']), reverse=True)
        stock_reasons = [s for p in kpl_topics.get('plates', []) for s in p.get('stocks', [])
                         if clean_code(s.get('code')) == item['code']]
        concept = ' / '.join(dict.fromkeys(str(s.get('core_concept') or s.get('tags') or '')
                                           for s in stock_reasons if s.get('core_concept') or s.get('tags')))
        dynamic_focus_stocks.append({
            "code": item["code"],
            "name": item["name"],
            "concept": concept or item["concept"],
            "role": item["role"],
            "tactic_code": item["tactic_code"],
            "action_tag": item["action_tag"],
            "action_color": item["action_color"],
            "why_sell_morning": item["why_sell_morning"],
            "core_logic": item["core_logic"],
            "tomorrow_plan": item["tomorrow_plan"],
            "price": q["price"],
            "pct_chg": q["pct_chg"],
            "open": q["open"],
            "high": q["high"],
            "low": q["low"],
            "turnover": q["turnover"],
            "amount_wan": q["amount_wan"],
            "amplitude": q["amplitude"],
            "evidence": stock_news[:3],
            "kpl_reason": stock_reasons[0].get('reason_text', '') if stock_reasons else '',
        })

    return {
        "target_date": t_date,
        "name_lines": dynamic_name_lines,
        "breakout_themes": dynamic_breakout_themes,
        "focus_stocks": dynamic_focus_stocks,
        "quotes": quotes,
        "plate_groups": plate_groups,
        "evidence": evidence,
        "learning": learning,
        "quote_note": quote_note,
        "updated_at": datetime.now(CN).strftime("%Y-%m-%d %H:%M:%S")
    }


def render_hot_theme_section(data: Dict[str, Any], is_site_mode: bool = False) -> str:
    """Render one concise set of sector conclusions with visible sources."""
    from hot_theme_conclusion_view import render_section
    return render_section(data)


def build_hot_theme_section(target_date: Optional[str] = None, is_site_mode: bool = False, *, refresh: bool = False) -> str:
    """对外的统一主生成入口：纯动态提取数据并渲染 HTML."""
    try:
        data = get_hot_themes_and_stocks_data(target_date, refresh=refresh)
        return render_hot_theme_section(data, is_site_mode=is_site_mode)
    except Exception as e:
        print(f"[hot_theme_tracker] 生成失败: {e}")
        return f'<div style="color:red;padding:10px;">热门题材组件生成异常: {_e(e)}</div>'


def update_main_report_and_site(target_date: Optional[str] = None, *, refresh: bool = False) -> bool:
    """独立运行更新流水线：重新生成热门题材看板，并注入 output/主线强度追踪.html."""
    t_dt = target_date or get_latest_market_date()
    print(f"[{datetime.now().strftime('%H:%M:%S')}] 正在以 {t_dt} 执行热门题材与焦点个股动态刷新 (看盘点评、板块轮动与题材复盘)...")
    new_section_html = build_hot_theme_section(t_dt, is_site_mode=False, refresh=refresh).strip()
    if '<section class="hot-theme-section"' not in new_section_html:
        print('  [警告] 生成未成功，保留已有报告。')
        return False
    
    report_path = Path(_HERE).parent / "output" / "主线强度追踪.html"
    if not report_path.exists():
        print(f"  [提示] 目标文件未找到: {report_path}")
        return False
        
    content = report_path.read_text(encoding="utf-8")
    
    # 查找并替换现有的 hot-theme-section
    pattern = r'<section class="hot-theme-section".*?</section>'
    if re.search(pattern, content, flags=re.DOTALL):
        old_section = re.search(pattern, content, flags=re.DOTALL).group(0)
        old_date = re.search(r'数据基准日:\s*<b[^>]*>([^<]+)</b>', old_section)
        if old_date and day_string(old_date.group(1)) != day_string(t_dt):
            print('  [警告] 主报告日期与请求日期不一致，未覆盖。')
            return False
        heading = re.search(r'<h2\b[^>]*\bid="([^"]+)"', old_section)
        if heading:
            new_section_html = new_section_html.replace('<h2 ', f'<h2 id="{_e(heading.group(1))}" ', 1)
        updated_content = re.sub(pattern, lambda _: new_section_html, content, count=1, flags=re.DOTALL)
        report_path.write_text(updated_content, encoding="utf-8")
        print(f"  ✔ 成功将最新动态研判注入: {report_path} (文件大小: {len(updated_content)/1024:.1f} KB)")
        return True
    elif '<!-- trusted-hot-theme-section -->' in content:
        updated_content = content.replace('<!-- trusted-hot-theme-section -->', new_section_html)
        report_path.write_text(updated_content, encoding="utf-8")
        print(f"  ✔ 成功基于占位符注入: {report_path}")
        return True
    else:
        # 在 hot_stock_html 之后插入
        marker = 'class="section-title">🌟 热点股票 & 属性词云</h2>'
        if marker in content:
            parts = content.split(marker, 1)
            closing_idx = parts[1].find('</div>\n\n')
            if closing_idx != -1:
                insert_pos = closing_idx + 8
                new_full = parts[0] + marker + parts[1][:insert_pos] + "\n" + new_section_html + "\n" + parts[1][insert_pos:]
                report_path.write_text(new_full, encoding="utf-8")
                print(f"  ✔ 成功在热点股票之后追加注入: {report_path}")
                return True
    print("  [警告] 未找到合适的注入锚点")
    return False


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="热门题材与焦点个股多源证据更新器")
    parser.add_argument("--date", type=str, default="", help="指定分析日期 (YYYY-MM-DD 或 YYYYMMDD)")
    parser.add_argument("--update", action="store_true", help="是否直接更新主报告 output/主线强度追踪.html")
    parser.add_argument("--refresh", action="store_true", help="重新抓取证据与行情，失败时保留同日缓存")
    args = parser.parse_args()

    r_date = args.date or get_latest_market_date()
    if args.update or not args.date:
        update_main_report_and_site(r_date, refresh=args.refresh)
    else:
        out_html = build_hot_theme_section(r_date, refresh=args.refresh)
        print(f"生成的 HTML 长度: {len(out_html)} 字符")
