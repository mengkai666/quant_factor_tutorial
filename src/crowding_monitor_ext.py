"""抱团监控增强扩展：动态发现高标个股与活跃转债、强赎结构化解析、巨潮异动公告自动重置、滑窗释放及板块三维热度。"""
from __future__ import annotations

import csv
import math
import os
from pathlib import Path
import re

from cb_redemption_utils import load_same_day_cb_evidence, parse_redemption_fields


def normalize_stock_code(code: str | None) -> str:
    """将任意格式股票代码统一为 sh/sz/bj + 6位数字。"""
    text = str(code or '').strip().lower()
    m = re.search(r'(?:(sh|sz|bj)[._]?)?(\d{6})', text)
    if not m:
        return ''
    prefix, digits = m.group(1), m.group(2)
    if not prefix:
        prefix = 'sh' if digits.startswith(('5', '6', '9')) else 'bj' if digits.startswith(('4', '8', '92')) else 'sz'
    return f'{prefix}{digits}'


def _safe_float(value) -> float | None:
    try:
        v = float(value)
        return v if math.isfinite(v) else None
    except (TypeError, ValueError):
        return None


def _parse_date_str(value) -> str:
    digits = re.sub(r'\D', '', str(value or ''))
    if len(digits) >= 8:
        return f'{digits[:4]}-{digits[4:6]}-{digits[6:8]}'
    return ''


def resolve_data_dir(explicit: Path | str | None = None) -> Path:
    """优先使用显式参数或环境变量 QF_DATA_DIR，保障测试目录隔离。"""
    if explicit is not None:
        return Path(explicit)
    env = os.environ.get('QF_DATA_DIR')
    if env:
        return Path(env)
    return Path(__file__).resolve().parent.parent / 'data'


def collect_dynamic_cb_and_stock_codes(data_dir: Path | str, day: str, ladder: dict | None,
                                       baseline: dict | None) -> tuple[set[str], list[str], dict]:
    """除旧基线外，动态纳入当日连板高标股、同日转债快照与成交/涨幅前排转债。"""
    root = resolve_data_dir(data_dir)
    extra_stocks: set[str] = set()
    bond_codes: list[str] = []
    seen_bonds: set[str] = set()

    def add_bond(code_str: str | None):
        c = str(code_str or '').strip()
        if re.fullmatch(r'1[12]\d{4}', c) and c not in seen_bonds:
            seen_bonds.add(c)
            bond_codes.append(c)

    for b in (baseline or {}).get('bonds', []):
        add_bond(b.get('code'))
        sc = normalize_stock_code(b.get('stock_code'))
        if sc:
            extra_stocks.add(sc)

    # 1. 同日连板梯队（从 KPL 梯队与本地涨停缓存同步收集高标）
    for group in (ladder or {}).get('ladder', []) or []:
        for s in group.get('stocks', []) or []:
            sc = normalize_stock_code(s.get('code'))
            if sc:
                extra_stocks.add(sc)
    for s in (ladder or {}).get('stocks', []) or []:
        sc = normalize_stock_code(s.get('code') if isinstance(s, dict) else s)
        if sc:
            extra_stocks.add(sc)

    zt_path = root / '涨停历史缓存.csv'
    day_compact = day.replace('-', '')
    zt_stock_codes: set[str] = set()
    if zt_path.exists():
        try:
            with zt_path.open('r', encoding='utf-8-sig', newline='') as fh:
                rows = [r for r in csv.DictReader(fh) if str(r.get('日期', '')).strip() == day_compact and str(r.get('类型', '')).strip() == 'ZT']
            rows.sort(key=lambda r: float(r.get('连板数') or 0), reverse=True)
            for idx, r in enumerate(rows):
                sc = normalize_stock_code(r.get('代码'))
                if sc and (float(r.get('连板数') or 0) >= 2 or idx < 25):
                    extra_stocks.add(sc)
                if sc:
                    zt_stock_codes.add(sc)
        except Exception:
            pass

    # 2. 同日已落地的可转债快照与集思录市场/强赎证据
    same_day_cb = load_same_day_cb_evidence(root, day)
    for row in same_day_cb.get('snapshot_rows', []):
        add_bond(row.get('code'))
        sc = normalize_stock_code(row.get('stock_code'))
        if sc:
            extra_stocks.add(sc)

    # 将涨停正股对应的可转债也纳入监控（股债双飞池核心来源）
    redeem_stock_to_bonds: dict[str, list[str]] = {}
    for raw in same_day_cb.get('redemption_rows', []):
        bid = str(raw.get('bond_id') or '').strip()
        sc = normalize_stock_code(raw.get('stock_id'))
        if bid and sc:
            redeem_stock_to_bonds.setdefault(sc, []).append(bid)
    for sc in zt_stock_codes:
        for bid in redeem_stock_to_bonds.get(sc, []):
            add_bond(bid)
            extra_stocks.add(sc)

    # 同日转债成交额前18 + 涨幅 >= 5% 前12
    mkt = same_day_cb.get('market_rows', [])
    for row in sorted(mkt, key=lambda r: float(r.get('amount') or 0), reverse=True)[:18]:
        add_bond(row.get('code'))
    for row in sorted([r for r in mkt if float(r.get('changepercent') or 0) >= 5.0],
                      key=lambda r: float(r.get('changepercent') or 0), reverse=True)[:12]:
        add_bond(row.get('code'))

    bond_symbols = [('sh' if c.startswith('11') else 'sz') + c for c in bond_codes[:40]]
    return extra_stocks, bond_symbols, same_day_cb


def _build_redemption_index(evidence: dict) -> dict[str, dict]:
    index: dict[str, dict] = {}
    for src in (evidence.get('same_day_cb', {}).get('redemption_rows', []),
                evidence.get('bond_terms', {}).get('rows', [])):
        for row in src or []:
            bid = str(row.get('bond_id') or '').strip()
            if bid:
                merged = dict(index.get(bid, {}))
                merged.update(row)
                index[bid] = merged
    return index


def _build_base_stock_map(evidence: dict) -> dict[str, dict]:
    out: dict[str, dict] = {}
    for row in evidence.get('same_day_cb', {}).get('base_rows', []) or []:
        bid = str(row.get('SECURITY_CODE') or '').strip()
        if bid:
            out[bid] = row
    return out


def _enrich_single_bond(row: dict, *, raw_term: dict | None, terms_valid: bool,
                        by_stock: dict[str, dict], day: str, snap_row: dict | None = None,
                        allow_snap_fill: bool = True, terms_time: str | None = None) -> dict:
    """用同日强赎结构化字段与正股信息丰富单条转债记录，严格对齐 monitor/tomorrow/decision 字段契约。"""
    enriched = dict(row)
    # 若快照提供了同日未覆盖字段且实时源未报过期日期，则补齐基础价格与溢价（同时写入 price/close 与 premium/premium_pct）
    if snap_row and allow_snap_fill:
        for k in ('close', 'r1', 'r5', 'r10', 'r20', 'amount_yi', 'premium_pct',
                  'remaining_issue_yi', 'stock_r1', 'conversion_start', 'conversion_price',
                  'source_date', 'stock_name', 'stock_code'):
            if enriched.get(k) is None and snap_row.get(k) is not None:
                enriched[k] = snap_row.get(k)
        if enriched.get('price') is None and enriched.get('close') is not None:
            enriched['price'] = enriched['close']
        if enriched.get('premium') is None and enriched.get('premium_pct') is not None:
            enriched['premium'] = enriched['premium_pct']
        if not enriched.get('bond_as_of') and enriched.get('source_date') == day:
            enriched['bond_as_of'] = day
        if enriched.get('stock_as_of') is None and snap_row.get('stock_source_date') == day:
            enriched['stock_as_of'] = day
        if not enriched.get('redemption_status') or enriched.get('redemption_status') == '同日条款未核验':
            if snap_row.get('redemption_status'):
                enriched['redemption_status'] = snap_row['redemption_status']

    if enriched.get('price') is not None and enriched.get('close') is None:
        enriched['close'] = enriched['price']
    if enriched.get('premium') is not None and enriched.get('premium_pct') is None:
        enriched['premium_pct'] = enriched['premium']

    if raw_term and (terms_valid or snap_row is not None):
        fields = parse_redemption_fields(
            raw_term,
            conversion_start=enriched.get('conversion_start'),
            report_date=day,
        )
        for k, v in fields.items():
            enriched[k] = v
        if not enriched.get('terms_as_of'):
            enriched['terms_as_of'] = terms_time or (day + 'T15:05:00+08:00')
        if not enriched.get('terms_status') or enriched['terms_status'] in ('公告期限待核验', '同日集思录条款核验'):
            enriched['terms_status'] = fields.get('redemption_status_hint') or enriched.get('terms_status')
        if not enriched.get('conversion_price') and _safe_float(raw_term.get('convert_price')):
            enriched['conversion_price'] = _safe_float(raw_term.get('convert_price'))
        if fields.get('redemption_status_hint'):
            enriched['redemption_status'] = fields['redemption_status_hint']
        if fields.get('redeem_dt') or fields.get('delist_dt') or fields.get('redeem_icon') in ('R', 'O'):
            enriched['redemption_blocked'] = True
    else:
        enriched.setdefault('redemption_countdown', enriched.get('redemption_status') or '待核对公司公告')

    sc = normalize_stock_code(enriched.get('stock_code'))
    sr = by_stock.get(sc, {})
    if sc:
        enriched['stock_code'] = sc
    if sr:
        enriched.setdefault('stock_name', sr.get('name'))
        if enriched.get('stock_r1') is None:
            enriched['stock_r1'] = sr.get('r1')
        if enriched.get('stock_as_of') is None:
            enriched['stock_as_of'] = sr.get('price_as_of')
        if not enriched.get('stock_flags'):
            enriched['stock_flags'] = list(sr.get('flags') or [])
        if not enriched.get('stock_events') and sr.get('events'):
            enriched['stock_events'] = sr.get('events')
        enriched['stock_streak'] = sr.get('limit_streak')
        if not enriched.get('theme') or enriched.get('theme') in ('同日活跃转债', '待核验'):
            enriched['theme'] = sr.get('sector') or enriched.get('theme')
    enriched.setdefault('stock_flags', [])
    enriched.setdefault('state', '同日债价待补' if enriched.get('price') is None else '股债条件待确认')

    # 计算股债共振等级
    sr1 = _safe_float(enriched.get('stock_r1'))
    br1 = _safe_float(enriched.get('r1'))
    if sr1 is not None and br1 is not None:
        if sr1 >= 7.0 and br1 >= 5.0:
            enriched['resonance_level'] = '股债双飞共振'
        elif sr1 >= 4.0 and br1 >= 3.0:
            enriched['resonance_level'] = '股债强联动'
        elif br1 >= 5.0 and sr1 < 2.0:
            enriched['resonance_level'] = '债强股弱·纯筹码博弈'
        else:
            enriched['resonance_level'] = '常规跟随'
    else:
        enriched['resonance_level'] = '待联动确认'

    return enriched


def enrich_and_merge_cb_rows(bonds: list[dict], *, by_stock: dict[str, dict],
                             bond_market: dict[str, dict], bond_quotes: dict[str, dict],
                             evidence: dict, day: str, terms_time: str | None,
                             data_dir: Path | str | None = None) -> list[dict]:
    """补齐基线遗漏的同日活跃/涨停共振转债，并写入精准强赎倒计时字段。"""
    redeem_index = _build_redemption_index(evidence)
    base_map = _build_base_stock_map(evidence)
    same_day_cb = evidence.get('same_day_cb')
    if same_day_cb is None and data_dir is not None:
        same_day_cb = load_same_day_cb_evidence(resolve_data_dir(data_dir), day)
    same_day_cb = same_day_cb or {}
    snap_by_code = {str(r.get('code') or '').strip(): r for r in same_day_cb.get('snapshot_rows', []) if r.get('code')}
    raw_market_rows = evidence.get('bond_market', {}).get('rows', []) or []
    # 如果测试或现场行情中已明确返回了非当日的旧市场行情，则严格保持过期拦截，不用本地快照掩盖过期状态
    has_stale_live_market = bool(raw_market_rows) and not bond_market
    terms_valid = bool(terms_time and str(terms_time)[:10] == day) or bool(same_day_cb.get('redemption_rows'))
    if same_day_cb.get('redemption_rows'):
        for rr in same_day_cb['redemption_rows']:
            bid = str(rr.get('bond_id') or '').strip()
            if bid:
                merged = dict(rr)
                merged.update(redeem_index.get(bid, {}))
                redeem_index[bid] = merged

    result: list[dict] = []
    present: set[str] = set()
    for row in bonds:
        code = str(row.get('code') or '').strip()
        if code:
            present.add(code)
        fresh_mkt = bond_market.get(code)
        enriched_in = dict(row)
        if enriched_in.get('r1') is None and fresh_mkt and _safe_float(fresh_mkt.get('changepercent')) is not None:
            enriched_in['r1'] = _safe_float(fresh_mkt.get('changepercent'))
        result.append(_enrich_single_bond(
            enriched_in,
            raw_term=redeem_index.get(code),
            terms_valid=terms_valid,
            by_stock=by_stock,
            day=day,
            snap_row=snap_by_code.get(code),
            allow_snap_fill=not has_stale_live_market,
            terms_time=terms_time,
        ))

    if has_stale_live_market:
        return result

    # 动态发现今日新增活跃/共振转债
    candidates: list[dict] = []
    for sr in same_day_cb.get('snapshot_rows', []):
        c = str(sr.get('code') or '').strip()
        if c and c not in present:
            candidates.append(dict(sr))

    mkt_pool = list(bond_market.values()) or [
        r for r in same_day_cb.get('market_rows', []) if str(r.get('quote_date') or '')[:10] == day
    ]
    total_amt = sum(float(r.get('amount') or 0) for r in mkt_pool) or 0.0
    sorted_mkt = sorted(
        mkt_pool,
        key=lambda r: (1 if float(r.get('changepercent') or 0) >= 8.0 else 0,
                       float(r.get('amount') or 0)),
        reverse=True,
    )
    added_from_mkt = 0
    for mr in sorted_mkt:
        c = str(mr.get('code') or '').strip()
        if not c or c in present or any(x.get('code') == c for x in candidates):
            continue
        term = redeem_index.get(c, {})
        base = base_map.get(c, {})
        sc = normalize_stock_code(term.get('stock_id') or base.get('CONVERT_STOCK_CODE'))
        st = by_stock.get(sc, {})
        pct = _safe_float(mr.get('changepercent'))
        amt_yi = round(float(mr.get('amount') or 0) / 1e8, 2) if mr.get('amount') else None
        is_resonant = bool(st and (_safe_float(st.get('r1')) or 0) >= 6.0)
        is_surge = pct is not None and pct >= 5.0
        is_liquid = amt_yi is not None and amt_yi >= 3.0
        if not (is_resonant or is_surge or (is_liquid and added_from_mkt < 12)):
            continue
        added_from_mkt += 1
        close = _safe_float(mr.get('trade') or mr.get('quote_close') or mr.get('price'))
        conv_px = _safe_float(term.get('convert_price'))
        sprice = _safe_float(term.get('sprice')) or (st.get('close') if st else None)
        prem = None
        if close and conv_px and conv_px > 0 and sprice and sprice > 0:
            prem = round((close / (100.0 * sprice / conv_px) - 1.0) * 100.0, 2)
        amt_share = round(float(mr.get('amount') or 0) / total_amt * 100.0, 2) if total_amt > 0 and mr.get('amount') else None
        q = bond_quotes.get(c, {})
        candidates.append({
            'code': c,
            'name': mr.get('name') or term.get('bond_nm') or c,
            'stock_code': sc,
            'stock_name': term.get('stock_nm') or base.get('SECURITY_SHORT_NAME') or st.get('name') or '',
            'stock_flags': list(st.get('flags') or []),
            'stock_as_of': st.get('price_as_of') or (day if st.get('r1') is not None else None),
            'theme': st.get('sector') or ('高溢价活跃债' if (prem is not None and prem >= 100) else '同日活跃转债'),
            'stage': '高关注异动债' if is_surge else '高成交活跃债',
            'state': '同日债价待补' if close is None else '股债条件待确认',
            'source_date': mr.get('quote_date') or q.get('date') or day,
            'bond_as_of': mr.get('quote_date') or q.get('date') or day,
            'price': close,
            'close': close,
            'r1': pct,
            'r5': None,
            'r10': None,
            'r20': None,
            'amount_yi': amt_yi,
            'amount_share_pct': amt_share,
            'premium': prem,
            'premium_pct': prem,
            'conversion_price': conv_px,
            'remaining_issue_yi': _safe_float(term.get('curr_iss_amt')),
            'stock_r1': st.get('r1') if st else None,
            'stock_events': st.get('events') if st else [],
            'conversion_start': term.get('convert_dt') or '',
            'terms_as_of': terms_time or (day + 'T15:05:00+08:00') if term else None,
            'terms_status': re.sub(r'<[^>]+>', '', str(term.get('force_redeem') or '公告期限待核验')) if term else '同日条款待核验',
            'redemption_status': '同日集思录条款核验' if term else '同日条款待核验',
            'redemption_blocked': False,
            'watch': '关注股债联动持续性；若属高溢价纯筹码博弈（>=100%）仅限日内分时强弱观察，禁止隔夜重仓。',
        })

    for cand in candidates:
        c = str(cand.get('code') or '').strip()
        if not c or c in present:
            continue
        present.add(c)
        result.append(_enrich_single_bond(
            cand,
            raw_term=redeem_index.get(c),
            terms_valid=terms_valid,
            by_stock=by_stock,
            day=day,
            snap_row=snap_by_code.get(c),
            allow_snap_fill=True,
            terms_time=terms_time,
        ))
        if len(result) >= 30:
            break

    return result


def load_cninfo_reset_notices(data_dir: Path | str, day: str) -> list[dict]:
    """从本地巨潮公告缓存自动识别近45个自然日（<= report_date）严重异常波动重置公告，并补齐股票简称。"""
    import datetime as dt
    root = resolve_data_dir(data_dir)
    path = root / 'cninfo_announcement_cache.csv'
    if not path.exists():
        return []
    sm = load_security_master_map(root)
    try:
        min_day = (dt.date.fromisoformat(day) - dt.timedelta(days=45)).isoformat()
    except ValueError:
        min_day = ''
    records: list[dict] = []
    seen: set[tuple[str, str]] = set()
    try:
        with path.open('r', encoding='utf-8-sig', newline='') as fh:
            for row in csv.DictReader(fh):
                title = str(row.get('title') or '').strip()
                if '严重异常波动' not in title:
                    continue
                ann_day = _parse_date_str(row.get('ann_date'))
                if not ann_day or ann_day > day or (min_day and ann_day < min_day):
                    continue
                code = normalize_stock_code(row.get('code'))
                if not code or (code, ann_day) in seen:
                    continue
                seen.add((code, ann_day))
                stock_name = (sm.get(code) or {}).get('name') or title.split('：')[0][:8] or code[-6:]
                records.append({
                    'code': code,
                    'name': stock_name,
                    'event_date': ann_day,
                    'known_at': ann_day + 'T00:00:00+08:00',
                    'kind': 'issuer_serious',
                    'title': title,
                    'summary': f'巨潮公告自动识别（{ann_day}）：{title}',
                    'url': str(row.get('url') or '').strip(),
                    'deviation_pct': None,
                    'note': f'巨潮公告自动重置识别：{title}',
                    'source': 'cninfo_auto',
                })
    except Exception:
        return []
    return records


def compute_sliding_release(rows: list[dict], index_rows: list[dict], dates: list[str],
                            day: str, window_days: int, horizon: int = 3) -> list[dict]:
    """预测未来 T+1..T+horizon 日若股价与指数走平，滑窗移出历史旧K线后偏离度如何释放。"""
    if window_days not in (10, 30) or day not in dates:
        return []
    day_idx = dates.index(day)
    stock_by_date = {r['date']: _safe_float(r.get('close')) for r in rows if r.get('date')}
    index_by_date = {r['date']: _safe_float(r.get('close')) for r in index_rows if r.get('date')}
    cur_s = stock_by_date.get(day)
    cur_i = index_by_date.get(day)
    if not cur_s or not cur_i or cur_s <= 0 or cur_i <= 0:
        return []

    threshold = 100.0 if window_days == 10 else 200.0
    forecasts: list[dict] = []
    for offset in range(1, horizon + 1):
        # 向后滚动 offset 日时，最老会被移出窗口的起点下标为 day_idx - window_days + offset - 1
        # 仍留在窗口内的合法起点下标从 day_idx - window_days + offset 到 day_idx
        start_min = day_idx - window_days + offset
        if start_min < 0:
            continue
        devs: list[float] = []
        valid = True
        for base_idx in range(start_min, day_idx + 1):
            d = dates[base_idx]
            bs, bi = stock_by_date.get(d), index_by_date.get(d)
            if not bs or not bi or bs <= 0 or bi <= 0:
                valid = False
                break
            devs.append(((cur_s / bs - 1.0) - (cur_i / bi - 1.0)) * 100.0)
        if not valid or not devs:
            continue
        flat_dev = round(max(devs), 2)
        expiring_idx = start_min - 1
        expiring_date = dates[expiring_idx] if expiring_idx >= 0 else None
        # 仅在 offset==1 时给出一日平盘指数下的触线涨幅上限
        next_cap_pct = None
        if offset == 1:
            caps = []
            for base_idx in range(start_min, day_idx + 1):
                d = dates[base_idx]
                bs, bi = stock_by_date[d], index_by_date[d]
                target_s = bs * ((threshold / 100.0) + (cur_i / bi))
                caps.append((target_s / cur_s - 1.0) * 100.0)
            if caps:
                next_cap_pct = round(min(caps), 2)
        forecasts.append({
            'offset': f'T+{offset}',
            'expiring_base_date': expiring_date,
            'flat_dev_pct': flat_dev,
            'headroom_to_limit': round(threshold - flat_dev, 2),
            'next_cap_pct': next_cap_pct,
        })
    return forecasts


def load_security_master_map(data_dir: Path | str | None = None) -> dict[str, dict]:
    """读取全A股证券主档的行业与名称映射，用于交叉验证概念与主业偏差。"""
    root = resolve_data_dir(data_dir)
    path = root / 'security_master.csv'
    if not path.exists():
        return {}
    out: dict[str, dict] = {}
    try:
        with path.open('r', encoding='utf-8-sig', newline='') as fh:
            for row in csv.DictReader(fh):
                code = normalize_stock_code(row.get('code'))
                if code:
                    out[code] = {
                        'name': str(row.get('name') or '').strip(),
                        'industry': str(row.get('industry') or '').strip(),
                        'market': str(row.get('market') or '').strip(),
                    }
    except Exception:
        return {}
    return out


def compute_sector_breadth_map(data_dir: Path | str | None, day: str) -> dict[str, dict]:
    """结合财联社板块成分股映射与本地日线缓存，计算全板块真实广度（非仅涨停样本）。"""
    root = resolve_data_dir(data_dir)
    cls_path = root / 'cls_plate_cache.csv'
    ph_path = root / 'price_history_cache.csv'
    if not cls_path.exists() or not ph_path.exists():
        return {}
    try:
        import pandas as pd
        cls_df = pd.read_csv(cls_path, usecols=['date', 'code', 'sub', 'mainline'])
        day_compact = day.replace('-', '')
        cls_df['date_str'] = cls_df['date'].astype(str).str.strip()
        cls_valid = cls_df[cls_df['date_str'] <= day_compact]
        if cls_valid.empty:
            return {}
        # 最新每个标的最近一次所属的 cls 板块分类（截至 day）
        cls_latest = cls_valid.sort_values('date_str').drop_duplicates(subset=['code'], keep='last').copy()
        cls_latest['code_norm'] = cls_latest['code'].map(normalize_stock_code)

        ph = pd.read_csv(ph_path, usecols=['code', 'date', 'close_qfq', 'close_raw'])
        ph['date'] = ph['date'].astype(str).str.slice(0, 10)
        ph = ph[ph['date'] <= day]
        avail_dates = sorted(ph['date'].unique())
        if len(avail_dates) < 2 or avail_dates[-1] != day:
            return {}
        prev_day = avail_dates[-2]
        cur_p = ph[ph['date'] == day].set_index('code')['close_qfq'].fillna(ph[ph['date'] == day].set_index('code')['close_raw'])
        prev_p = ph[ph['date'] == prev_day].set_index('code')['close_qfq'].fillna(ph[ph['date'] == prev_day].set_index('code')['close_raw'])
        ret_df = ((cur_p / prev_p) - 1.0) * 100.0
        ret_map = {k: float(v) for k, v in ret_df.dropna().items() if math.isfinite(v) and abs(v) < 50}

        cls_latest['pct'] = cls_latest['code_norm'].map(ret_map)
        cls_valid_ret = cls_latest.dropna(subset=['pct'])
        out: dict[str, dict] = {}
        for col in ('sub', 'mainline'):
            for name, grp in cls_valid_ret.groupby(col):
                label = str(name or '').strip()
                if not label or label in ('其它', '其他', 'nan'):
                    continue
                cnt = int(len(grp))
                if cnt <= 0:
                    continue
                up_cnt = int((grp['pct'] > 0).sum())
                avg_pct = round(float(grp['pct'].mean()), 2)
                up_ratio = round(up_cnt / cnt * 100.0, 1)
                prev = out.get(label)
                if not prev or cnt > prev['member_count']:
                    out[label] = {
                        'member_count': cnt,
                        'up_count': up_cnt,
                        'up_ratio_pct': up_ratio,
                        'avg_pct': avg_pct,
                    }
        return out
    except Exception:
        return {}
