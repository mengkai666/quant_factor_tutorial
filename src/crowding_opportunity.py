"""Dated crowding opportunity research: retain fallen leaders and gate every scenario.

Reads project facts without changing market caches. Prices are research references;
regulation reconstruction does not replace exchange notices or reset periods.
"""
from __future__ import annotations

from datetime import datetime, timezone, timedelta
import json
import math
from pathlib import Path

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
TZ = timezone(timedelta(hours=8))
INDEX_NAMES = {'sh000001': '上证指数', 'sz399001': '深证成指', 'sz399006': '创业板指',
               'sh000688': '科创50', 'sh000016': '上证50', 'sh000002': '上证A股',
               'sz399107': '深证A股', 'sz399102': '创业板综'}


def read_json(path):
    try:
        value = json.loads(Path(path).read_text(encoding='utf-8-sig'))
        return value if isinstance(value, dict) else {}
    except (OSError, ValueError):
        return {}


def number(value):
    try:
        value = float(value)
        return value if math.isfinite(value) else None
    except (ValueError, TypeError):
        return None


def benchmark(code):
    if code.startswith('bj'):
        return None
    if code.startswith(('sh688', 'sh689')):
        return 'sh000688'
    if code.startswith(('sz300', 'sz301')):
        return 'sz399102'
    return 'sh000002' if code.startswith('sh') else 'sz399107'


def deviation_research(prices, indices, *, stock_change=0.0, index_change=0.0):
    """Shared-calendar aligned closes. Include fixed and 1..N subwindows.

    A missing session remains missing; never compress the window. Projection means
    the next session, with the supplied hypothetical index and stock returns.
    """
    empty = {'status': 'missing', 'dev10': None, 'dev30': None, 'fixed10': None,
             'fixed30': None, 'next_cap_pct': None, 'bases': [], 'index_close': None}
    if len(prices) != len(indices) or len(prices) < 31:
        return empty
    p, ix = [number(v) for v in prices[-31:]], [number(v) for v in indices[-31:]]
    if any(v is None or v <= 0 for v in p + ix):
        return empty
    current = lambda n: 100 * (p[-1] / p[-n-1] - ix[-1] / ix[-n-1])
    bases = [{'lag': n, 'stock': p[-n], 'index': ix[-n]} for n in range(1, 31)]
    next_ix = ix[-1] * (1 + index_change / 100)
    if next_ix <= 0 or stock_change <= -100:
        raise ValueError('Hypothetical changes must leave positive prices')
    caps = [100 * ((b['stock'] * (threshold / 100 + next_ix / b['index'])) / p[-1] - 1)
            for w, threshold in ((10, 100), (30, 200)) for b in bases if b['lag'] <= w]
    next_p = p[-1] * (1 + stock_change / 100)
    projected = lambda w: max(100 * (next_p / b['stock'] - next_ix / b['index'])
                               for b in bases if b['lag'] <= w)
    dev10, dev30 = max(current(n) for n in range(1, 11)), max(current(n) for n in range(1, 31))
    status = 'threshold' if dev10 >= 100 or dev30 >= 200 else 'near' if dev10 >= 80 or dev30 >= 170 else 'below'
    return {'status': status, 'dev10': dev10, 'dev30': dev30,
            'fixed10': current(10), 'fixed30': current(30),
            'down10': min(current(n) for n in range(1, 11)),
            'down30': min(current(n) for n in range(1, 31)),
            'next_cap_pct': min(caps), 'next10': projected(10), 'next30': projected(30),
            'bases': bases, 'stock_close': p[-1], 'index_close': ix[-1]}


def recovery_stage(row, closes):
    """A loss never deletes identity; missing observations cannot confirm repair."""
    values = [number(v) for v in closes[-6:]]
    if len(values) < 6 or any(v is None or v <= 0 for v in values):
        return '数据待补', '保留原身份，补齐连续价格后复核'
    r1 = (values[-1] / values[-2] - 1) * 100
    m = row.get('metrics') or {}
    if r1 <= -7:
        return '大跌监测', '先看停止创新低、抛压收敛和同类止跌'
    if r1 > 3 and values[-1] < sum(values[-5:]) / 5:
        return '反抽观察', '有价格反弹，尚未收回MA5，继续观察第二次回踩'
    if number(m.get('r5')) is not None and m['r5'] <= -15:
        return '大跌监测', '短期回撤仍大，核对止跌低点与抛压收敛'
    if values[-1] > values[-2] >= values[-3] and values[-1] >= sum(values[-5:]) / 5:
        return '修复待确认', '已满足两日非下跌与MA5；还需量能、同类跟随和分时承接'
    if row.get('active') and row.get('qualified_today'):
        return ('修复待确认' if '旧团' in str(row.get('status')) else '延续观察'), '复核量价持续性、同类跟随和承接'
    return '分歧观察', '核对前低、MA5和板块跟随，不以单日反弹确认修复'


def build_opportunity_report(report_date, *, output_dir=None, data_dir=None, report_context=None, price_df=None):
    from crowding_plan_data import build_crowding_plan_data
    day = pd.Timestamp(str(report_date)).date().isoformat()
    output, data = Path(output_dir or ROOT / 'output'), Path(data_dir or ROOT / 'data')
    context = report_context or read_json(output / 'audit' / f'{day}.json').get('context', {})
    if context.get('report_date') != day:
        raise ValueError('抱团增强研究必须与主报告同日')
    source = read_json(output / f'抱团周期分析_{day}.json')
    if source.get('requested_date') != day or source.get('market_as_of') != day:
        raise ValueError('缺少同日正式抱团追踪快照')
    snapshot = next((r for r in source.get('tracking', {}).get('daily', []) if r.get('date') == day), {})
    tracking = {r['code']: dict(r) for r in snapshot.get('rows', []) if r.get('code')}
    crowding = build_crowding_plan_data(day, output_dir=output, data_dir=data, report_context=context)
    sectors = crowding['sectors'].get('rows', [])
    historical_sectors = {}
    for path in sorted((output / 'research_briefs').glob('research_brief_????-??-??.json')):
        observed = path.stem[-10:]
        if observed > day or observed < source.get('window_start', day):
            continue
        payload = read_json(path)
        if payload.get('report_date') != observed:
            continue
        for sector in payload.get('sectors', []):
            if sector.get('name'):
                historical_sectors[sector['name']] = dict(sector, last_seen=observed)
    current_names = {s['name'] for s in sectors}
    sector_archive = [{'name': r['name'], 'last_seen': r['last_seen'],
                       'last_count': r.get('limit_up_count'), 'last_height': r.get('max_height'),
                       'state': '旧主线留档 · 同日题材样本待补',
                       'watch': '恢复题材成员与同日广度，比较旧核心止跌及新增首板；不把退出领先榜当作板块消失'}
                      for r in historical_sectors.values() if r['name'] not in current_names]
    daily = read_json(data / 'report_daily_snapshots' / f'{day}.json')
    limit_rows = daily.get('limit_pool_rows', [])
    limits = {r.get('code'): r for r in limit_rows if r.get('code')}
    sector_codes = {s['code']: r['name'] for r in sectors for s in r.get('stocks', [])}
    if day == '2026-11-20':
        defensive = [('sh601939', '建设银行'), ('sh600900', '长江电力'), ('sh601398', '工商银行'),
                     ('sh601998', '中信银行'), ('sh601857', '中国石油')]
        sectors.append({'name': '红利防守', 'as_of': day, 'limit_up_count': None, 'streak_count': None,
                        'max_height': None, 'change': None, 'history': [], 'subsectors': [],
                        'scope': '新华财经同日风格线索 · 非涨停题材统计',
                        'stocks': [{'code': c, 'name': n, 'current_height': 0} for c, n in defensive]})
        for code, name in defensive:
            sector_codes[code] = '红利防守'
            tracking.setdefault(code, {'code': code, 'name': name, 'status': '风格候选',
                                      'metrics': {}, 'active': False, 'first_admitted': None,
                                      'first_seen': day, 'identity': '风格候选'})
    bonds_today = read_json(data / 'cb_daily_snapshots' / f'{day}.json')
    if bonds_today.get('as_of') != day:
        bonds_today = {}
    bond_rows = {r['code']: dict(r) for r in bonds_today.get('rows', []) if r.get('source_date') == day}
    # Previous high-attention bonds remain visible even when absent from today's list.
    bond_history = {}
    for path in sorted((data / 'cb_daily_snapshots').glob('????-??-??.json')):
        if path.stem > day:
            continue
        payload = read_json(path)
        if payload.get('as_of') != path.stem:
            continue
        for r in payload.get('rows', []):
            if r.get('source_date') == path.stem:
                bond_history.setdefault(r['code'], []).append(dict(r, date=path.stem))
    for code, history in bond_history.items():
        if code not in bond_rows and any((number(r.get('amount_yi')) or 0) >= 20 for r in history):
            last = history[-1]
            bond_rows[code] = {'code': code, 'name': last['name'], 'stock_code': last.get('stock_code'),
                               'stock_name': last.get('stock_name'), 'source_date': None,
                               'last_seen': last['date'], 'close': None, 'r1': None, 'premium_pct': None,
                               'redemption_status': '同日数据待补', 'retained': True}
    for code, name, stock_code, stock_name in [('127080', '声迅转债', '003004', '声迅股份'),
                                               ('123176', '精测转2', '300567', '精测电子'),
                                               ('127117', '奥士转债', '002913', '奥士康')]:
        bond_rows.setdefault(code, {'code': code, 'name': name, 'stock_code': stock_code,
                                    'stock_name': stock_name, 'source_date': None, 'retained': True,
                                    'close': None, 'r1': None, 'redemption_status': '原有观察对象 · 同日数据待补'})
    master = pd.read_csv(data / 'security_master.csv', dtype={'code': str}).set_index('code')['name'].to_dict()
    for code, r in limits.items():
        # Board height is evidence of attention, never a verified crowding identity.
        if r.get('level', r.get('连板数', 1)) >= 2 or code in sector_codes:
            tracking.setdefault(code, {'code': code, 'name': r.get('name') or master.get(code, code),
                                      'status': '连板/板块观察', 'metrics': {}, 'active': False,
                                      'qualified_today': False, 'first_admitted': None,
                                      'first_seen': day, 'identity': '主线候选'})
    for r in bond_rows.values():
        digits = r.get('stock_code') or ''
        if len(digits) == 6:
            code = ('sh' if digits.startswith('6') else 'sz') + digits
            sector_codes.setdefault(code, '债股联动')
            tracking.setdefault(code, {'code': code, 'name': r.get('stock_name') or master.get(code, code),
                                      'status': '转债正股观察', 'metrics': {}, 'active': False,
                                      'first_admitted': None, 'first_seen': day, 'identity': '债股观察'})
    codes = set(tracking)
    if isinstance(price_df, pd.DataFrame) and {'code', 'date', 'close_raw', 'close_qfq'} <= set(price_df):
        frame = price_df[['code', 'date', 'close_raw', 'close_qfq']].copy()
    else:
        frame = pd.read_csv(data / 'price_history_cache.csv', usecols=['code', 'date', 'close_raw', 'close_qfq'], dtype={'code': str})
    frame['date'] = frame['date'].astype(str).str[:10]
    calendar = sorted(set(frame.loc[frame['date'].le(day), 'date']))[-65:]
    if not calendar or calendar[-1] != day:
        raise ValueError('未取得报告日价格截面')
    frame = frame[frame['date'].isin(calendar) & frame['code'].isin(codes)].drop_duplicates(['code', 'date'], keep='last')
    evidence = read_json(output / 'crowding_opportunity' / 'evidence' / f'{day}.json')
    if evidence.get('as_of') != day:
        evidence = {}
    index_records = evidence.get('indices', {})
    index_paths, market_indices = {}, []
    for code, record in index_records.items():
        by_date = {r['date']: r for r in record.get('rows', []) if r['date'] <= day}
        index_paths[code] = by_date
        now, prev = by_date.get(day), by_date.get(calendar[-2])
        if now and prev:
            market_indices.append({'code': code, 'name': INDEX_NAMES.get(code, code), 'close': now['close'],
                                   'r1': 100 * (now['close'] / prev['close'] - 1),
                                   'series': [dict(date=d, close=by_date[d]['close']) for d in calendar[-15:] if d in by_date]})
    market_indices.sort(key=lambda r: list(INDEX_NAMES).index(r['code']))
    stock_bars = evidence.get('stocks', {})
    stocks = []
    for code, formal in tracking.items():
        group = frame[frame['code'].eq(code)].set_index('date').reindex(calendar)
        closes = [number(v) for v in group['close_qfq']]
        raw = number(group.loc[day, 'close_raw'])
        m = dict(formal.get('metrics') or {})
        for n in (1, 5, 10, 20, 30):
            tail = closes[-n-1:]
            if len(tail) == n + 1 and all(v is not None and v > 0 for v in tail):
                m[f'r{n}'] = (tail[-1] / tail[0] - 1) * 100
        ma5 = sum(closes[-5:]) / 5 if all(v is not None and v > 0 for v in closes[-5:]) else None
        stage, check = recovery_stage(dict(formal, metrics=m), closes)
        formal_status = formal.get('status', '研究观察')
        if stage == '修复待确认' and '旧团' not in formal_status:
            stage = '延续观察' if formal.get('active') else '新线索'
            check = '价格相对强势；继续核验多日确认、换手量能和同题材跟随'
        old = bool(formal.get('first_admitted')) and (not formal.get('active') or stage in ('大跌监测', '反抽观察', '分歧观察') or '旧' in formal_status)
        kind = 'old' if old else 'current' if formal.get('active') else 'new'
        if kind == 'new' and not formal.get('qualified_today') and code not in sector_codes:
            kind = 'archive'
        if kind == 'new' and stage == '延续观察':
            stage = '新线索'
        idx = benchmark(code)
        index_values = [number(index_paths.get(idx, {}).get(d, {}).get('close')) for d in calendar]
        regulation = deviation_research(closes, index_values) if idx else {'status': 'not_applicable', 'dev10': None, 'dev30': None}
        regulation.update(index_code=idx, index_name=INDEX_NAMES.get(idx), official_status='未核验交易所公告及重置', basis='qfq_reconstruction')
        bars = [r for r in stock_bars.get(code, {}).get('rows', []) if r.get('date') == day]
        bar = bars[-1] if bars else {}
        low, high = number(bar.get('low')), number(bar.get('high'))
        history_bars = [r for r in stock_bars.get(code, {}).get('rows', []) if r.get('date') <= day]
        previous_volumes = [number(r.get('volume')) for r in history_bars[-6:-1]]
        relative_volume = (number(bar.get('volume')) / (sum(previous_volumes) / 5)
                           if number(bar.get('volume')) and len(previous_volumes) == 5 and
                           all(v is not None and v > 0 for v in previous_volumes) else None)
        observation = f'收回本日收盘{raw:.2f}元后，第二次回踩不破盘中确认的承接位' if raw else '补齐同日行情后，记录第二次回踩承接位'
        invalidation = f'跌破本日低点{low:.2f}元且不能收回，取消修复/延续预案' if low else '跌破事先记录的盘中前低且不能收回，取消修复/延续预案'
        if stage == '大跌监测':
            observation = '先停止创新低，再收回大跌日收盘；缩量回踩守住新确认低点，且至少2只同类同步修复'
        if stage == '反抽观察':
            observation = '第二次回踩守住止跌低点，并收回MA5；反弹放量、回踩缩量需另核验'
        stocks.append(dict(formal, kind=kind, stage=stage, check=check, formal_status=formal_status,
                           name=formal.get('name') or master.get(code, code), raw_close=raw, ma5=ma5,
                           raw_low=low, raw_high=high, metrics=m, sector=sector_codes.get(code, '价格强势观察 · 题材待核验'),
                           relative_volume=relative_volume,
                           amount_yi=number(limits.get(code, {}).get('amount')) / 1e8 if number(limits.get(code, {}).get('amount')) else None,
                           height=limits.get(code, {}).get('level', 0), regulation=regulation,
                           observation=observation, invalidation=invalidation,
                           series=[{'date': d, 'close': v} for d, v in zip(calendar[-30:], closes[-30:])],
                           evidence_date=day if raw else None))
    def priority(r):
        return (0 if r['code'] in sector_codes and r['height'] >= 2 else 1 if r.get('active') else 2 if r.get('first_admitted') else 3,
                -(int((r.get('last_supported') or r.get('first_seen') or '2000-01-01').replace('-', ''))),
                -(number(r['metrics'].get('r5')) or 0), r['code'])
    stocks.sort(key=priority)
    supported_recently = sorted((r for r in stocks if r['kind'] == 'old'),
                                key=lambda r: r.get('last_supported') or '', reverse=True)[:16]
    focus_codes = {r['code'] for r in supported_recently} | {r['code'] for r in stocks if r.get('active') or r['height'] >= 2}
    for r in stocks:
        r['focus'] = r['code'] in focus_codes
    stock_by_code = {r['code']: r for r in stocks}
    bonds = []
    total_cb_amount = number(bonds_today.get('summary', {}).get('total_amount_yi'))
    for code, r in bond_rows.items():
        history = bond_history.get(code, [])
        current_close = number(r.get('close'))
        closes_cb = [number(h.get('close')) for h in history]
        peak = max((v for v in closes_cb if v is not None), default=None)
        dd = (current_close / peak - 1) * 100 if current_close and peak else None
        premium = number(r.get('premium_pct'))
        conversion = r.get('conversion_start')
        blocked = bool(r.get('lifecycle_blocked'))
        state = '数据待补' if not r.get('source_date') else '大跌监测' if (number(r.get('r1')) or 0) <= -7 or (number(r.get('r5')) or 0) <= -15 else '债股联动观察' if (number(r.get('r1')) or 0) > 0 and (number(r.get('stock_r1')) or 0) > 0 else '债股背离观察'
        if blocked:
            state = '生命周期受限'
        theme = 'PCB' if code in ('111024', '123287', '127117') else 'AI应用' if code == '113643' else '独立转债观察'
        warn = []
        if premium is not None and premium >= 80:
            warn.append(f'转股溢价{premium:.1f}%，债价回撤可能明显大于正股')
        if conversion and conversion > day:
            warn.append(f'尚未进入转股期（{conversion}），当前不能以转股退出')
        issuer = (evidence.get('issuer_notices') or {}).get(code)
        notice = dict(issuer) if issuer and issuer.get('date', '') <= day else None
        if notice and notice.get('valid_until', '') < day:
            notice = None
        if not notice:
            warn.append('强赎信息仅供应商标注或待核验；未完成发行人公告核对')
        stock_digits = r.get('stock_code', '')
        sc = ('sh' if stock_digits.startswith('6') else 'sz') + stock_digits if stock_digits else ''
        observation = '正股与同题材先企稳；转债回踩VWAP后再走强、买卖价差可接受，才进入条件观察'
        if state == '大跌监测':
            observation = '保留原债追踪；债股停止创新低、债价第二次回踩守住低点且溢价不继续扩张，再观察修复'
        if state == '数据待补':
            observation = '补齐同日债股行情、成交额与条款，再恢复逐债判断'
        bonds.append(dict(r, stage=state, kind='old' if state in ('大跌监测', '数据待补') else 'new' if history and history[0]['date'] >= calendar[-5] else 'current',
                          theme=theme, dd_history=dd, history_start=history[0]['date'] if history else None,
                          history=[{'date': h['date'], 'close': h.get('close'), 'r1': h.get('r1'), 'amount_yi': h.get('amount_yi')} for h in history],
                          amount_share_pct=(r.get('amount_yi') or 0) / total_cb_amount * 100 if total_cb_amount and r.get('source_date') else None,
                          warnings=warn, issuer_notice=notice, observation=observation,
                          stock_regulation=stock_by_code.get(sc, {}).get('regulation', {}),
                          invalidation='正股破位、债价跌破承接区、溢价快速扩张或条款期限变动时，取消新增预案'))
    bonds.sort(key=lambda r: (r.get('source_date') is None, -(number(r.get('amount_yi')) or 0)))
    sentiment = pd.read_csv(data / 'sentiment_history_cache.csv', dtype={'日期': str})
    row = sentiment[sentiment['日期'].eq(day.replace('-', ''))]
    counts = row.iloc[-1].to_dict() if not row.empty else {}
    fact = context.get('facts', {}).get('market_snapshot', daily)
    market = {'up': number(counts.get('up')), 'down': number(counts.get('down')),
              'limit_up': fact.get('limit_up'), 'limit_down': fact.get('limit_down'),
              'up_share': fact.get('breadth_ratio'), 'promotion_rate': fact.get('promotion_rate'),
              'height': fact.get('max_height'), 'indices': market_indices,
              'phase': source.get('automatic_phases', {}).get('latest', {}).get('stage', '待核验'),
              'execution_allowed': bool(context.get('today_decision', {}).get('execution_allowed')),
              'default_action': context.get('today_decision', {}).get('default_action', '观察条件'),
              'mainline': context.get('today_decision', {}).get('mainline', '待核验')}
    for sector in sectors:
        sector['state'] = '风格切换待确认' if sector['name'] == '红利防守' else '核心集中 / 扩散收缩' if sector['name'] == market['mainline'] and (sector.get('change') or 0) < 0 else '首板扩散 / 待连续确认' if sector.get('streak_count', 0) == 0 else '延续观察'
        sector['watch'] = '至少2只同题材出现可成交的换手走强，并持续至10:00；中位梯队承接和新增首板同时改善'
        sector['invalidation'] = '高标失守且中位梯队掉队、题材扩散继续收缩，取消新增预案'
        sector['bonds'] = [r['name'] for r in bonds if r['theme'] in sector.get('subsectors', []) or r['theme'] == sector['name']]
    scenarios = [
        {'id': 'defense', 'title': '退潮延续', 'action': '防守观察，取消新增预案',
         'trigger': '指数继续创新低；上涨占比未改善、跌停不收敛；高标与中位梯队同步走弱',
         'stocks': '交大昂立、辰奕智能等只记录止跌过程；真视通、盛剑科技只作高标反馈锚',
         'bonds': '盛德、微导、茂莱等大跌债留池；不因T+0追求翻本',
         'invalid': '指数止跌且市场宽度、接力和主线扩散同时恢复，重新评估修复分支'},
        {'id': 'repair', 'title': '旧核心修复', 'action': '先确认止跌，再观察二次回踩',
         'trigger': '指数不再创新低；跌停反馈收敛；旧核心收回大跌日收盘并有至少2只同类修复',
         'stocks': '大东方、东方海洋等反弹后须收回MA5；冰山冷热比较连续修复与板块跟随',
         'bonds': '奥士、微导等债股同步企稳且溢价不扩张；记录VWAP与可成交价差',
         'invalid': '再次破止跌低点、只有孤立拉升或监管/条款核验失败，取消升级'},
        {'id': 'rotation', 'title': '新抱团形成', 'action': '比较新旧强度，等待连续确认',
         'trigger': '主线至少2只换手核心持续走强；扩散和成交额同步；至少2个完整交易日保持相对强势',
         'stocks': 'PCB看中京电子、澳弘电子、满坤科技联动；算力比较华胜天成、北纬科技与连板高标',
         'bonds': '澳弘/满坤与PCB联动；风语转债观察AI应用扩散；高溢价债单列风险',
         'invalid': '核心轮流脉冲、后排无跟随、次日低开破位或靠近严重异动界线，取消追强预案'},
        {'id': 'resonance', 'title': '指数与情绪共振', 'action': '条件改善后分步评估，禁止直接沿用旧价',
         'trigger': '指数回收开盘跌幅；上涨占比与连板晋级率同时提升；主线扩散恢复且监管空间重算',
         'stocks': '优先比较有换手和承接的核心；首笔条件与新增条件分别记录',
         'bonds': '正股先确认，转债再看溢价、VWAP、盘口与公告期限',
         'invalid': '环境转弱、跌破记录的承接位或条款发生变化，停止新增；A股T+1不能假定当日退出'}]
    if day != '2026-11-20':
        old_names = '、'.join(r['name'] for r in supported_recently[:4]) or '原有核心'
        leader_names = '、'.join(r['name'] for r in stocks if r.get('active') or r['height'] >= 2)[:100] or '同日核心'
        bond_names = '、'.join(r['name'] for r in bonds[:4]) or '同日债股观察对象'
        for scenario in scenarios:
            scenario['stocks'] = f'旧核心：{old_names}；同日强势对象：{leader_names}。逐股按详细触发/失效条件复核。'
            scenario['bonds'] = f'{bond_names}等逐债核验正股、溢价与公告；同日缺数的原债保留待补。'
    return {'schema': 'crowding-opportunity/v1', 'report_date': day,
            'target_date': context.get('target_trade_date'), 'generated_at': datetime.now(TZ).isoformat(),
            'market': market, 'sectors': sectors, 'sector_archive': sector_archive,
            'stocks': stocks, 'bonds': bonds,
            'scenarios': scenarios, 'sources': evidence.get('research_sources', []),
            'source_errors': evidence.get('errors', []),
            'limitations': ['抱团是价格、梯队与交易注意力代理；缺少账户持仓证据时不认定机构资金抱团。',
                            '旧核心身份来自同日正式追踪；回放使用当前缓存重建，不能声称当时实时选中。',
                            '异动为前复权价格重建，未核验无涨跌幅日、除权细节、公告重置及其他触发条款。',
                            'MA5和路径使用前复权；收盘/日低使用未复权同日参考。未接入盘中VWAP和买卖盘口。',
                            '研究条件未完成策略验证，沿用主报告不开新仓状态；不输出胜率或自动下单。']}


def export_opportunity_report(report_date, *, output_dir=None, site_dir=None, data_dir=None, report_context=None, price_df=None, integration_preview=False):
    from crowding_opportunity_view import render_opportunity
    from plan_page_io import can_update_latest
    output = Path(output_dir or ROOT / 'output')
    site = Path(site_dir or output / 'site') / 'crowding_opportunity'
    report = build_opportunity_report(report_date, output_dir=output, data_dir=data_dir,
                                      report_context=report_context, price_df=price_df)
    day = report['report_date']
    report['integration_preview'] = bool(integration_preview)
    output.mkdir(parents=True, exist_ok=True)
    site.mkdir(parents=True, exist_ok=True)
    local = output / f'主线抱团增强研究_{day}.html'
    web = site / f'{day}.html'
    local.write_text(render_opportunity(report), encoding='utf-8')
    web.write_text(render_opportunity(report, is_site_mode=True), encoding='utf-8')
    (output / f'主线抱团增强研究_{day}.json').write_text(json.dumps(report, ensure_ascii=False, allow_nan=False, indent=2), encoding='utf-8')
    latest = output / '主线抱团增强研究.html'
    if can_update_latest(latest, day, [p.stem.removeprefix('主线抱团增强研究_') for p in output.glob('主线抱团增强研究_????-??-??.html')]):
        latest.write_text(render_opportunity(report), encoding='utf-8')
    if can_update_latest(site / 'latest.html', day, [p.stem for p in site.glob('????-??-??.html')]):
        (site / 'latest.html').write_text(render_opportunity(report, is_site_mode=True), encoding='utf-8')
    return {'report_date': day, 'local_dated': str(local), 'site_dated': str(web),
            'stock_count': len(report['stocks']), 'bond_count': len(report['bonds'])}
