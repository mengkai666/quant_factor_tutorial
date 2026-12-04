"""Dated crowding, index and abnormal-move research. No trading authorizations.

Supplier, reconstructed and announced events remain different evidence classes.
Unknown dates, missing sessions and reset uncertainty never become safe headroom.
"""
from __future__ import annotations

from datetime import datetime, timedelta
from decimal import Decimal, ROUND_CEILING
from pathlib import Path
import re
import shutil
import statistics

from crowding_monitor_data import INDEX_NAMES, TZ, normalize, read, save

ROOT = Path(__file__).resolve().parents[1]
RULES = [{'window': 10, 'threshold': 100.0, 'label': '10日100%'},
         {'window': 30, 'threshold': 200.0, 'label': '30日200%'}]
RULE_SOURCES = [
    {'title': '深交所交易规则（2026年修订）5.4.4—5.4.5', 'url': 'https://docs.static.szse.cn/www/lawrules/rule/trade/W020260424690713155663.pdf'},
    {'title': '上交所交易规则（2026年修订）', 'url': 'https://www.sse.com.cn/lawandrules/sselawsrules2025/stocks/exchange/c/c_20260424_10816482.shtml'}]


def num(value):
    import math
    try:
        value = float(value)
        return value if math.isfinite(value) else None
    except (ValueError, TypeError):
        return None


def benchmark(code):
    if code.startswith(('sz300', 'sz301')):
        return 'sz399102'
    if code.startswith(('sh688', 'sh689')):
        return 'sh000688'
    return 'sz399107' if code.startswith('sz') else 'sh000002' if code.startswith('sh') else None


def previous_tick(threshold, tick=0.01):
    """Highest representable price STRICTLY below an inclusive threshold."""
    if num(threshold) is None or threshold <= 0:
        return None
    unit = Decimal(str(tick))
    return float((Decimal(str(threshold)) / unit).to_integral_value(rounding=ROUND_CEILING) * unit - unit)


def window_metrics(stock_rows, index_rows, dates, day, *, next_session=False, index_move=0.0):
    """Aligned raw-price research. Full windows required, no gap compression."""
    calendar = [d for d in dates if d <= day]
    stocks = {r['date']: r for r in stock_rows if r['date'] <= day}
    indices = {r['date']: r for r in index_rows if r['date'] <= day}
    if not calendar or calendar[-1] != day:
        return []
    ps = [num(stocks.get(d, {}).get('close')) for d in calendar]
    ix = [num(indices.get(d, {}).get('close')) for d in calendar]
    anchor = ps[-1]
    if next_session:
        ps.append(anchor)
        ix.append(ix[-1] * (1 + index_move / 100) if ix[-1] else None)
    result = []
    for rule in RULES:
        n, threshold = rule['window'], rule['threshold']
        p, i = ps[-n-1:], ix[-n-1:]
        if len(p) != n + 1 or any(v is None or v <= 0 for v in p + i):
            result.append(dict(rule, status='missing', max_deviation=None, trigger_price=None))
            continue
        choices = []
        for lag in range(1, n + 1):
            cap = p[-lag-1] * (threshold / 100 + i[-1] / i[-lag-1])
            dev = 100 * (p[-1] / p[-lag-1] - i[-1] / i[-lag-1])
            choices.append({'lag': lag, 'cap': cap, 'deviation': dev})
        tight = min(choices, key=lambda c: c['cap'])
        result.append(dict(rule, status='research', max_deviation=max(c['deviation'] for c in choices),
                           fixed_deviation=choices[-1]['deviation'], trigger_price=tight['cap'],
                           below_tick=previous_tick(tight['cap']), binding_lag=tight['lag'],
                           required_change_pct=(tight['cap'] / anchor - 1) * 100,
                           base_price=anchor, next_session=next_session))
    return result


def aligned_return(rows, dates, day, n):
    calendar = [d for d in dates if d <= day][-n-1:]
    prices = {r['date']: num(r.get('close')) for r in rows if r['date'] <= day}
    values = [prices.get(d) for d in calendar]
    if len(values) != n + 1 or not values or calendar[-1] != day or any(v is None or v <= 0 for v in values):
        return None
    return 100 * (values[-1] / values[0] - 1)


def supplier_horizon(alert, quote, source_day):
    """Infer basis from prices, not undocumented state_mark alone."""
    required, trigger = num(alert.get('required_change_pct')), num(alert.get('trigger_price'))
    if quote.get('date') != source_day or required is None or required <= -100 or not trigger:
        return 'unknown'
    implied = trigger / (1 + required / 100)
    today = abs(implied - (quote.get('preclose') or -100)) <= .015
    tomorrow = abs(implied - (quote.get('price') or -100)) <= .015
    if today == tomorrow:
        return 'unknown'
    return 'today' if today else 'next'


def tail_pattern(stock_rows, index_rows, stock_minutes, index_minutes, dates, day):
    """Matched five-minute CLOSE path; no assertion about intent or order flow."""
    sr = [r for r in stock_minutes if r.get('date') == day and '14:30:00' <= r['timestamp'][11:19] <= '15:00:00']
    im = {r['timestamp']: r for r in index_minutes if r.get('date') == day}
    points = []
    for r in sr:
        ir = im.get(r['timestamp'])
        if not ir:
            continue
        sp = [x for x in stock_rows if x['date'] < day] + [dict(date=day, close=r['close'])]
        ip = [x for x in index_rows if x['date'] < day] + [dict(date=day, close=ir['close'])]
        constraints = [x for x in window_metrics(sp, ip, dates, day) if x.get('trigger_price') is not None]
        if len(constraints) != len(RULES):
            continue
        tight = min(constraints, key=lambda x: x['trigger_price'])
        points.append({'time': r['timestamp'][11:16], 'price': r['close'], 'trigger_price': tight['trigger_price'],
                       'index_close': ir['close'], 'gap_pct': (tight['trigger_price'] / r['close'] - 1) * 100,
                       'rule': tight['label']})
    result = {'date': day, 'points': points, 'status': 'missing', 'label': '尾盘证据不足',
              'note': '需要同一时刻的个股与分类指数5分钟收盘；不能据日K认定压异动。'}
    if len(points) < 6 or points[-1]['time'] != '15:00':
        return result
    first, last = points[0], points[-1]
    close_cross = last['price'] >= last['trigger_price']
    close_near = abs(last['gap_pct']) <= 0.5
    retreat = last['price'] < max(p['price'] for p in points[:-1])
    was_below = any(p['price'] < p['trigger_price'] for p in points[:-1])
    if close_cross and close_near and retreat:
        status, label = 'failed', '尾盘回落仍越线 · 疑似压异动未守住'
    elif close_cross and was_below:
        status, label = 'crossed', '尾盘由线下转为越线'
    elif not close_cross and close_near and retreat:
        status, label = 'held', '尾盘回落留在线下 · 疑似压异动形态'
    else:
        status, label = 'observed', '尾盘路径已记录'
    result.update(status=status, label=label, close_gap_pct=last['gap_pct'],
                  price_change_pct=(last['price'] / first['price'] - 1) * 100,
                  threshold_change_pct=(last['trigger_price'] / first['trigger_price'] - 1) * 100,
                  note='研究重建，未处理公告重置与除权；尾盘回落不证明主观控价。5分钟线不能还原最后集合竞价逐笔过程。')
    return result


def select_baseline(day, output):
    paths = sorted(p for p in Path(output).glob('主线抱团增强研究_????-??-??.json') if p.stem[-10:] <= day)
    for path in reversed(paths):
        value = read(path)
        if value.get('report_date') == path.stem[-10:]:
            return value
    return {}


def latest_evidence(day, output):
    choices = []
    for path in (Path(output) / 'crowding_monitor' / 'evidence').glob('????-??-??T*.json'):
        if path.name[:10] <= day:
            choices.append(path)
    return read(sorted(choices)[-1]) if choices else {}


def market_environment(evidence, day, dates):
    raw = evidence.get('market_raw', {})
    raw_day = raw.get('date')
    stats = raw.get('nums', {}) if raw_day == day and str(raw.get('errcode')) == '0' else {}
    up, down = num(stats.get('SZJS')), num(stats.get('XDJS'))
    breadth = up / (up + down) if up is not None and down is not None and up + down > 0 else None
    indices = []
    for code, name in INDEX_NAMES.items():
        if code in ('sh000002', 'sz399107', 'sz399102'):
            continue
        rows = evidence.get('daily', {}).get(code, {}).get('rows', [])
        visible = [r for r in rows if r['date'] <= day]
        indices.append({'code': code, 'name': name, 'as_of': visible[-1]['date'] if visible else None,
                        'r1': aligned_return(visible, dates, day, 1), 'r5': aligned_return(visible, dates, day, 5),
                        'series': visible[-20:]})
    by_code = {r['code']: r for r in indices}
    large, small = by_code['sh000300'].get('r1'), by_code['sh000852'].get('r1')
    if breadth is None or large is None or small is None:
        state = '环境待补'
    elif breadth < .35:
        state = '权重与广度背离 · 防守观察' if large > 0 else '指数与广度偏弱 · 防守观察'
    elif breadth >= .65 and large > 0 and small > 0:
        state = '指数与广度共振 · 等待主线持续确认'
    else:
        state = '结构分化 · 比较新旧方向'
    return {'as_of': day, 'stats_as_of': raw_day, 'state': state, 'up': up, 'down': down,
            'breadth': breadth, 'limit_up': num(stats.get('ZT')), 'limit_down': num(stats.get('DT')),
            'broken_ratio': num(stats.get('ZBL')), 'yesterday_limit_return': num(stats.get('yestRase')),
            'indices': indices, 'action': '条件研究；未通过独立策略验证，不生成买卖授权'}


def build_report(day, *, output_dir=None, data_dir=None, evidence=None, notices=None):
    datetime.fromisoformat(day)
    output, data = Path(output_dir or ROOT / 'output'), Path(data_dir or ROOT / 'data')
    evidence = evidence if evidence is not None else latest_evidence(day, output)
    if str(evidence.get('requested_date', '')) > day or str(evidence.get('fetched_at', ''))[:10] > day:
        evidence = {}
    calendar_path = data / 'trading_calendar_cache.csv'
    all_dates = sorted(set(d.strip()[:10] for d in calendar_path.read_text(encoding='utf-8-sig').splitlines()[1:]
                           if re.fullmatch(r'\d{4}-\d{2}-\d{2}', d.strip())))
    dates = [d for d in all_dates if d <= day]
    baseline = select_baseline(day, output)
    base_day = baseline.get('report_date')
    previous_paths = sorted(p for p in output.glob('主线抱团与异动监控_????-??-??.json') if p.stem[-10:] <= day)
    previous = read(previous_paths[-1]) if previous_paths else {}
    prior_events = [e for e in previous.get('events', [])
                    if e.get('observed_on', '9999') <= day and e.get('event_date', '9999') <= day]
    alert_source = evidence.get('alerts', {})
    source_day = alert_source.get('date')
    source_ok = bool(alert_source.get('available')) and source_day == day
    # A failed current collection must remain failed; stale observations never count as current.
    alerts = alert_source.get('alerts', []) if source_ok else []
    monitors = alert_source.get('zdjk_list', []) if source_ok else []
    from crowding_monitor_ext import (compute_sliding_release, enrich_and_merge_cb_rows,
                                     load_cninfo_reset_notices)
    if notices is None:
        base_notices = read(ROOT / 'docs/research/crowding-monitor-notices.json').get('records', [])
        auto_notices = load_cninfo_reset_notices(data, day)
        seen_notice = {(n.get('code'), n.get('event_date')) for n in base_notices}
        notices = list(base_notices) + [n for n in auto_notices if (n.get('code'), n.get('event_date')) not in seen_notice]
    notices = [n for n in notices if n.get('known_at', '')[:10] <= day and n.get('event_date', '') <= day]
    official_by = {}
    for notice in notices:
        official_by.setdefault(notice['code'], []).append(notice)
    codes = set(evidence.get('daily', {})) - set(INDEX_NAMES)
    codes.update(normalize(r.get('code', '')) for r in alerts)
    codes.update(normalize(r.get('StockID', '')) for r in monitors if isinstance(r, dict))
    codes.update(official_by)
    codes.update(e['code'] for e in prior_events)
    codes.discard('')
    names = {r['code']: r['name'] for r in baseline.get('stocks', [])}
    names.update({normalize(r.get('code', '')): r.get('name') for r in alerts})
    names.update({normalize(r.get('StockID', '')): r.get('StockName') for r in monitors if isinstance(r, dict)})
    names.update({n['code']: n['name'] for n in notices})
    for event in prior_events:
        names.setdefault(event['code'], event['name'])
    raw_market = evidence.get('market_raw', {})
    same_market = raw_market.get('date') == day and str(raw_market.get('errcode')) == '0'
    sectors, themes = [], {}
    for sector in raw_market.get('list', []) if same_market else []:
        members = []
        seen = set()
        for raw in sector.get('StockList', []):
            if not isinstance(raw, list) or len(raw) < 10:
                continue
            code = normalize(raw[0])
            if not code or code in seen:
                continue
            seen.add(code)
            names[code] = raw[1]
            themes.setdefault(code, []).append(sector['ZSName'])
            members.append({'code': code, 'name': raw[1], 'change': num(raw[4]), 'height_text': str(raw[9])})
        count = len(members)
        sectors.append({'name': sector.get('ZSName'), 'date': day, 'count': count, 'members': members,
                        'without_leader_count': max(0, count - 1),
                        'state': '多股线索 · 持续性待验证' if count >= 3 else '局部线索 · 扩散待验证',
                        'watch': '下一完整交易日比较成员留存与新增；首次分歧后检查核心、容量股与同伴是否一起恢复。',
                        'scope': '供应商涨停题材样本；剔除一只后的数量不是全板块广度或资金流'})
    baseline_by = {r['code']: r for r in baseline.get('stocks', [])}
    stocks = []
    for code in sorted(codes):
        rows = evidence.get('daily', {}).get(code, {}).get('rows', [])
        rows = [r for r in rows if r['date'] <= day]
        index_code = benchmark(code)
        ir = evidence.get('daily', {}).get(index_code, {}).get('rows', [])
        q = evidence.get('quotes', {}).get(code, {})
        q = q if q.get('date') == day else {}
        current = rows[-1] if rows and rows[-1]['date'] == day else {}
        price = q.get('price') or current.get('close')
        metrics = window_metrics(rows, ir, dates, day) if index_code else []
        for m in metrics:
            m['sliding_release'] = compute_sliding_release(rows, ir, dates, day, int(m.get('window') or 10))
        projected = window_metrics(rows, ir, dates, day, next_session=True) if index_code else []
        vendor = []
        for alert in alerts:
            if normalize(alert.get('code', '')) != code:
                continue
            horizon = supplier_horizon(alert, q, day)
            required = num(alert.get('required_change_pct'))
            trigger = num(alert.get('trigger_price'))
            limit = q.get('limit_up') if horizon == 'today' else None
            # For next session derive exchange rate only from the quote's verified current limits.
            rate = ((q['limit_up'] / q['preclose'] - 1) * 100) if q.get('preclose') and q.get('limit_up') else None
            rounded_rate = min((5, 10, 20, 30), key=lambda x: abs(x - rate)) if rate is not None else None
            if rounded_rate is not None and abs(rate - rounded_rate) > .3:
                rounded_rate = None
            if horizon == 'next' and rounded_rate is not None and price:
                from decimal import ROUND_HALF_UP
                limit = float((Decimal(str(price)) * (1 + Decimal(rounded_rate) / 100)).quantize(Decimal('.01'), rounding=ROUND_HALF_UP))
            crossed = '已触发' in str(alert.get('status_text', ''))
            one_limit = not crossed and trigger is not None and limit is not None and trigger <= limit
            vendor.append({**{k: v for k, v in alert.items() if k != 'raw'}, 'horizon': horizon,
                           'source_date': source_day, 'one_limit_can_cross': one_limit,
                           'limit_price': limit, 'limit_basis': '同日报价涨停价' if horizon == 'today' else '由同日报价幅度推算；次日制度变化需复核',
                           'gap_from_current_pct': (trigger / price - 1) * 100 if trigger and price else None,
                           'supplier_crossed': crossed})
        known = official_by.get(code, [])
        minute_rows = evidence.get('minutes', {}).get(code, {}).get('rows', [])
        minute_indices = evidence.get('minutes', {}).get(index_code, {}).get('rows', [])
        last_days = [d for d in dates if d <= day][-2:]
        tails = [tail_pattern(rows, ir, minute_rows, minute_indices, dates, d) for d in last_days]
        r1, r5, r20 = (aligned_return(rows, dates, day, n) for n in (1, 5, 20))
        style_return = aligned_return(ir, dates, day, 5)
        baseline_row = baseline_by.get(code, {})
        flags = []
        if any(n.get('kind') == 'issuer_serious' for n in known):
            flags.append('公告已确认')
        if any(a['supplier_crossed'] for a in vendor):
            flags.append('供应商已触发')
        if any(t['status'] in ('failed', 'crossed') for t in tails):
            flags.append('尾盘越线复核')
        if any(a['one_limit_can_cross'] and a['horizon'] == 'next' for a in vendor):
            flags.append('下一交易日涨停可触线')
        if any(a['one_limit_can_cross'] and a['horizon'] == 'today' for a in vendor):
            flags.append('当日涨停情景')
        caps = [m for m in projected if m.get('trigger_price') is not None]
        tight = min(caps, key=lambda m: m['trigger_price']) if len(caps) == len(RULES) else None
        if not known and not any(a['supplier_crossed'] for a in vendor) and (
                any(t['status'] == 'held' for t in tails) or (tight and 0 < tight['required_change_pct'] <= 3)
                or any(a['one_limit_can_cross'] and a['horizon'] == 'next' for a in vendor)):
            flags.append('潜在压异动观察')
        if r20 is not None and r20 >= 300:
            flags.append('自定义20日300%')
        if any(e['code'] == code for e in prior_events) and not any('确认' in f or '触发' in f or '越线' in f for f in flags):
            flags.append('历史异动持续跟踪')
        stocks.append({'code': code, 'name': q.get('name') or names.get(code, code),
                        'price': price, 'quote_timestamp': q.get('timestamp'), 'price_as_of': day if current or q else None,
                        'amount_yi': q.get('amount_yi'),
                        'r1': r1, 'r5': r5, 'r20': r20, 'excess5': r5 - style_return if r5 is not None and style_return is not None else None,
                        'index_code': index_code, 'index_name': INDEX_NAMES.get(index_code),
                        'themes': themes.get(code, []), 'flags': flags, 'vendor': vendor, 'notices': known,
                        'metrics': metrics, 'projected': projected, 'tails': tails,
                        'monitored': any(normalize(m.get('StockID', '')) == code for m in monitors if isinstance(m, dict)),
                        'previous_identity': baseline_row.get('stage'), 'identity_as_of': base_day,
                        'series': rows[-35:], 'index_series': [r for r in ir if r['date'] <= day][-35:],
                        'action': '取消追强预案，复核公告与下日承接' if flags and any('确认' in f or '触发' in f or '越线' in f for f in flags) else '等待指数环境、同伴扩散与价格结构共同确认',
                        'invalidation': '核心与同伴同步走弱、承接低点失守或监管条件变化，取消原预案；日线未确认盘中成交。'})
    stocks.sort(key=lambda r: (0 if '公告已确认' in r['flags'] else 1 if '供应商已触发' in r['flags'] else 2 if '尾盘越线复核' in r['flags'] else 3 if r['flags'] else 4, -(r.get('excess5') or -999)))
    discoveries = [r for r in stocks if r['themes'] and not r['flags'] and r['excess5'] is not None and r['excess5'] > 0]
    discoveries.sort(key=lambda r: -r['excess5'])
    bonds = []
    by_stock = {r['code']: r for r in stocks}
    bond_market = {str(b['code']): b for b in evidence.get('bond_market', {}).get('rows', []) if b.get('quote_date') == day}
    bond_quotes = {q['code'][2:]: q for q in evidence.get('bond_quotes', {}).values() if q.get('date') == day}
    terms_time = evidence.get('bond_terms', {}).get('retrieved_at')
    try:
        terms_day = datetime.fromisoformat(terms_time).astimezone(TZ).date().isoformat()
    except (TypeError, ValueError):
        terms_day = None
    bond_terms = {str(b.get('bond_id')): b for b in evidence.get('bond_terms', {}).get('rows', [])} if terms_day == day else {}
    for old in baseline.get('bonds', []):
        s = by_stock.get(normalize(old.get('stock_code', '')), {})
        fresh = bond_market.get(old['code'], {})
        quote = bond_quotes.get(old['code'], {})
        term = bond_terms.get(old['code'], {})
        bond_price = num(quote.get('price')) or num(fresh.get('quote_close'))
        conversion = num(term.get('convert_price'))
        premium = (bond_price / (s['price'] * 100 / conversion) - 1) * 100 if bond_price and conversion and s.get('price_as_of') == day and s.get('price') else None
        if bond_price is None and old.get('source_date') == day:
            bond_price, premium = old.get('close'), old.get('premium_pct')
        bonds.append({'code': old['code'], 'name': old['name'], 'stock_name': old.get('stock_name'),
                      'stock_code': normalize(old.get('stock_code', '')), 'stock_flags': s.get('flags', []),
                      'stock_r1': s.get('r1'), 'stock_as_of': s.get('price_as_of'),
                      'bond_as_of': day if fresh or quote else old.get('source_date'), 'price': bond_price,
                      'bond_source': quote.get('source') or (evidence.get('bond_market', {}).get('source') if fresh else None),
                      'premium': premium, 'conversion_price': conversion,
                      'terms_as_of': terms_time if term else None,
                      'terms_status': re.sub(r'<[^>]+>', '', str(term.get('force_redeem') or '公告期限待核验')),
                      'state': '同日债价待补' if bond_price is None else '股债条件待确认',
                      'watch': '正股异动风险优先核验；补齐债价、溢价、赎回期限、VWAP与可成交价差。'})
    bonds = enrich_and_merge_cb_rows(
        bonds, by_stock=by_stock, bond_market=bond_market, bond_quotes=bond_quotes,
        evidence=evidence, day=day, terms_time=terms_time, data_dir=data,
    )
    environment = market_environment(evidence, day, dates)
    source_time = alert_source.get('time')
    events = {(e['code'], e['event_date'], e['kind']): dict(e) for e in prior_events}
    for stock in stocks:
        additions = [(n['event_date'], 'issuer_serious', n.get('summary', '公告已确认')) for n in stock['notices'] if n.get('kind') == 'issuer_serious']
        additions += [(day, 'supplier_crossed', a['status_text']) for a in stock['vendor'] if a['supplier_crossed']]
        additions += [(t['date'], 'tail_failed', t['label']) for t in stock['tails'] if t['status'] in ('failed', 'crossed')]
        for event_day, kind, summary in additions:
            events.setdefault((stock['code'], event_day, kind), {'code': stock['code'], 'name': stock['name'],
                'event_date': event_day, 'kind': kind, 'summary': summary, 'observed_on': day})
    for stock in stocks:
        stock['event_history'] = [e for e in events.values() if e['code'] == stock['code']]
    report = {'schema': 'crowding-monitor/v2', 'report_date': day, 'generated_at': datetime.now(TZ).isoformat(),
            'baseline_date': base_day, 'source_date': source_day, 'source_ok': source_ok,
            'source_timestamp': datetime.fromtimestamp(source_time, TZ).isoformat() if isinstance(source_time, (int, float)) else None,
            'fetched_at': evidence.get('fetched_at'), 'source_count': len(alerts),
            'source_stock_count': len({a.get('code') for a in alerts}),
            'environment': environment, 'calendar': dates[-40:], 'stocks': stocks, 'sectors': sorted(sectors, key=lambda s: -s['count']),
            'discoveries': [r['code'] for r in discoveries], 'bonds': bonds,
            'events': sorted(events.values(), key=lambda e: (e['event_date'], e['code'], e['kind'])),
            'baseline_action': baseline.get('market', {}).get('default_action'),
            'execution_allowed': False, 'strategy_status': '条件研究 · 未验证',
            'errors': evidence.get('errors', []), 'scope': evidence.get('scope', '尚未采集实时证据'),
            'rules': RULES, 'rule_sources': RULE_SOURCES,
            'limitations': ['20日300%为自定义个股区间涨幅观察，不是交易所严重异动规则。',
                'API提醒是供应商判断；公告确认、数值重建和重点监控分别展示。',
                '本地价格重建未处理完整公告重置、除权和无涨跌幅日，不作为正式认定或安全买价。',
                '潜在压异动为临界价格形态，不证明资金意图；分钟路径不等于逐笔或委托证据。',
                '个股样本来自页面列示范围，未扫描全市场；题材为涨停样本，不代表全板块广度。',
                '盘后API可同时返回当日与下一交易日提醒；涨幅以其基准收盘计算，不是距现价的剩余涨幅。']}
    from crowding_tomorrow import build_tomorrow_plan
    ev_ctx = dict(evidence, data_dir=str(data))
    rp_ctx = dict(report, data_dir=str(data))
    report['tomorrow'] = build_tomorrow_plan(rp_ctx, ev_ctx, all_dates)
    stock_concepts = {s['code']: s['concept'] for s in report['tomorrow']['stocks']}
    bond_concepts = {b['code']: b['concept'] for b in report['tomorrow']['bonds']}
    for stock in report['stocks']:
        stock['concept'] = stock_concepts.get(stock['code'])
    for bond in report['bonds']:
        bond['concept'] = bond_concepts.get(bond['code'])
    return report


def export_report(day, *, output_dir=None, data_dir=None, evidence=None):
    from crowding_monitor_view import render_document
    output = Path(output_dir or ROOT / 'output')
    report = build_report(day, output_dir=output, data_dir=data_dir, evidence=evidence)
    site = output / 'site' / 'crowding_monitor'
    site.mkdir(parents=True, exist_ok=True)
    save(output / f'主线抱团与异动监控_{day}.json', report)
    local = output / f'主线抱团与异动监控_{day}.html'
    local.write_text(render_document(report), encoding='utf-8')
    (site / f'{day}.html').write_text(render_document(report, is_site=True), encoding='utf-8')
    existing = sorted(p.stem[-10:] for p in output.glob('主线抱团与异动监控_????-??-??.json'))
    if not existing or day >= existing[-1]:
        (output / '主线抱团与异动监控.html').write_text(render_document(report), encoding='utf-8')
        (site / 'latest.html').write_text(render_document(report, is_site=True), encoding='utf-8')
    return {'report_date': day, 'local': str(local), 'site': str(site / f'{day}.html'),
            'stocks': len(report['stocks']), 'alerts': report['source_count'], 'source_ok': report['source_ok']}


def embed_document(document, day, *, is_site=False, prefix='', report=None, saved_sections=None):
    from crowding_monitor_view import render_entry
    saved_sections = saved_sections or {}
    has_original = '<!-- baotuan-deep-analysis:start -->' in document or 'baotuan-deep-analysis' in saved_sections
    original_href = (f'{prefix}latest.html#sec-baotuan-focus' if is_site else
                     '主线强度追踪.html#sec-baotuan-focus') if has_original else None
    entry = render_entry(day, is_site=is_site, prefix=prefix, report=report, original_href=original_href)
    nav_href = f'{prefix}crowding_monitor/{day}.html' if is_site else f'主线抱团与异动监控_{day}.html'
    document = re.sub(r'href="(?:主线抱团与异动监控_|(?:\.\./)?crowding_monitor/)\d{4}-\d{2}-\d{2}\.html"',
                      lambda _: f'href="{nav_href}"', document)
    pattern = r'<!-- crowding-monitor-entry:start -->.*?<!-- crowding-monitor-entry:end -->'
    if re.search(pattern, document, re.S):
        document = re.sub(pattern, lambda _: entry, document, count=1, flags=re.S)
    elif '<!-- baotuan-deep-analysis:start -->' in document:
        document = document.replace('<!-- baotuan-deep-analysis:start -->',
                                    entry + '\n<!-- baotuan-deep-analysis:start -->', 1)
    elif '<div class="hero">' in document:
        document = document.replace('<div class="hero">', entry + '<div class="hero">', 1)
    else:
        document = document.replace('</body>', entry + '</body>', 1)
    missing = [body for key, body in saved_sections.items() if f'<!-- {key}:start -->' not in document]
    restored = '\n'.join(missing)
    # Remove only the empty anchors left behind by the earlier replacement.
    for ident in re.findall(r'\bid="([^"]+)"', restored):
        document = document.replace(f'<span id="{ident}"></span>', '')
    if restored:
        document = document.replace(entry, entry + '\n' + restored, 1)
    from crowding_embedded import place_main_research
    return place_main_research(document)


def embed_existing(day, *, output_dir=None):
    from crowding_embedded import render_saved_sections
    output = Path(output_dir or ROOT / 'output')
    report = read(output / f'主线抱团与异动监控_{day}.json')
    if not report:
        raise ValueError('先生成可查看的独立页，再更新入口')
    paths = [(output / '主线强度追踪.html', False, ''), (output / 'site/latest.html', True, ''),
             (output / 'site/reports' / f'{day}.html', True, '../'),
             (output / 'site/reports/latest.html', True, '../'),
             (output / 'site/index.html', True, ''), (output / '本地导航入口.html', False, ''),
             (output / 'index.html', False, '')]
    backup = output / 'crowding_monitor' / 'backups' / datetime.now(TZ).strftime('%Y%m%dT%H%M%S%f')
    changed = []
    for path, site, prefix in paths:
        if not path.exists():
            continue
        old = path.read_text(encoding='utf-8')
        is_dated_report = path.parent == output / 'site/reports'
        if is_dated_report:
            meta = re.search(r'<meta\b(?=[^>]*name=["\']report-date["\'])(?=[^>]*content=["\']([^"\']+)["\'])[^>]*>', old, re.I)
            if not meta or meta.group(1) != day:
                continue
        sections = render_saved_sections(day, output_dir=output, is_site=site, prefix=prefix)
        # Navigation homes link to the full main report rather than duplicate it.
        is_main = path.name == '主线强度追踪.html' or path == output / 'site/latest.html' or is_dated_report
        new = embed_document(old, day, is_site=site, prefix=prefix, report=report,
                             saved_sections=sections if is_main else None)
        if not is_main and 'baotuan-deep-analysis' in sections:
            from crowding_monitor_view import render_entry
            href = 'latest.html#sec-baotuan-focus' if site else '主线强度追踪.html#sec-baotuan-focus'
            entry = render_entry(day, is_site=site, prefix=prefix, report=report, original_href=href)
            new = re.sub(r'<!-- crowding-monitor-entry:start -->.*?<!-- crowding-monitor-entry:end -->',
                         lambda _: entry, new, count=1, flags=re.S)
        if old == new:
            continue
        backup_path = backup / path.relative_to(output)
        backup_path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, backup_path)
        path.write_text(new, encoding='utf-8')
        changed.append(str(path))
    return changed
