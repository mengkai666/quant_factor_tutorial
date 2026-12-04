"""Opt-in public evidence collection for the independent crowding monitor.

Never updates the production price cache. Every response retains its actual clock.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, TimeoutError as FuturesTimeoutError, as_completed
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
import time

import requests

TZ = timezone(timedelta(hours=8))
INDEX_NAMES = {'sh000001': '上证指数', 'sh000300': '沪深300', 'sh000852': '中证1000',
               'sz399006': '创业板指', 'sh000688': '科创50', 'sh000016': '上证50',
               'sh000002': '上证A股', 'sz399107': '深证A股', 'sz399102': '创业板综'}
SINA_KLINE = 'https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/CN_MarketData.getKLineData'


def read(path):
    try:
        value = json.loads(Path(path).read_text(encoding='utf-8-sig'))
        return value if isinstance(value, dict) else {}
    except (OSError, ValueError):
        return {}


def save(path, payload):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + '.tmp')
    temporary.write_text(json.dumps(payload, ensure_ascii=False, allow_nan=False, indent=2), encoding='utf-8')
    temporary.replace(path)


def normalize(code):
    code = str(code)
    if re.fullmatch(r'(sh|sz|bj)\d{6}', code):
        return code
    if not re.fullmatch(r'\d{6}', code):
        return ''
    return ('sh' if code.startswith('6') else 'sz' if code.startswith(('0', '3')) else 'bj') + code


def session():
    s = requests.Session()
    s.trust_env = False
    s.headers['User-Agent'] = 'Mozilla/5.0'
    return s


def fetch_bars(code, day, scale=240):
    with session() as s:
        r = s.get(SINA_KLINE, params={'symbol': code, 'scale': scale, 'ma': 'no',
                                     'datalen': 100 if scale == 240 else 240}, timeout=15)
        r.raise_for_status()
        data = r.json()
    if not isinstance(data, list) or not data:
        raise ValueError('empty bar response')
    rows = []
    for item in data:
        stamp = str(item['day'])
        if stamp[:10] > day:
            continue
        bar = {key: float(item[key]) for key in ('open', 'high', 'low', 'close', 'volume')}
        if not 0 < bar['low'] <= min(bar['open'], bar['close']) <= max(bar['open'], bar['close']) <= bar['high']:
            raise ValueError('invalid OHLC')
        rows.append(dict(date=stamp[:10], timestamp=stamp, **bar))
    if not rows:
        raise ValueError('no bars before requested day')
    return {'code': code, 'as_of': rows[-1]['date'], 'source': '新浪行情', 'price_basis': 'raw',
            'scale': scale, 'url': r.url, 'fetched_at': datetime.now(TZ).isoformat(), 'rows': rows}


def fetch_quotes(codes):
    result = {}
    if not codes:
        return result
    with session() as s:
        r = s.get('https://qt.gtimg.cn/q=' + ','.join(codes), timeout=15)
        r.raise_for_status()
        body = r.content.decode('gb18030')
    for line in body.split(';'):
        values = line.split('~')
        if len(values) < 49 or not re.fullmatch(r'\d{14}', values[30]):
            continue
        symbol = re.search(r'v_((?:sh|sz|bj)\d{6})=', line)
        code = symbol.group(1) if symbol else normalize(values[2])
        if code not in codes:
            continue
        try:
            result[code] = {'code': code, 'name': values[1], 'price': float(values[3]),
                            'preclose': float(values[4]), 'change_pct': float(values[32]),
                            'open': float(values[5]), 'high': float(values[33]), 'low': float(values[34]),
                            'bid': float(values[9]), 'ask': float(values[19]),
                            'amount_yi': float(values[37]) / 10000,
                            'limit_up': float(values[47]), 'limit_down': float(values[48]),
                            'timestamp': datetime.strptime(values[30], '%Y%m%d%H%M%S').replace(tzinfo=TZ).isoformat(),
                            'date': datetime.strptime(values[30], '%Y%m%d%H%M%S').date().isoformat(),
                            'source': '腾讯同日行情'}
        except (ValueError, IndexError):
            continue
    return result


def collect(day, output, *, baseline=None, focus=(), data_dir=None):
    from crowding_monitor_ext import resolve_data_dir
    from data_sources.kaipanla_client import KaiPanLaClient
    data_root = resolve_data_dir(data_dir)
    now = datetime.now(TZ)
    if day != now.date().isoformat():
        raise ValueError('实时接口只允许采集上海当日；历史重建请使用已冻结证据')
    out = Path(output) / 'crowding_monitor' / 'evidence'
    out.mkdir(parents=True, exist_ok=True)
    client = KaiPanLaClient(timeout=15)
    client.session.trust_env = False
    alerts = client.get_abnormal_alerts()
    alerts['fetched_at'] = now.isoformat()
    # Both raw market date and raw content are retained: never stamp stale stats as today.
    market = client._call('DailyLimitResumption', 'GetPlateInfo_w38', st=100, Index=0)
    ladder = client.get_zhangting_tianti()
    codes = {normalize(r.get('code', '')) for r in alerts.get('alerts', [])}
    codes.update(normalize(r.get('StockID', '')) for r in alerts.get('zdjk_list', []) if isinstance(r, dict))
    codes.update(normalize(c) for c in focus)
    previous_reports = sorted(p for p in Path(output).glob('主线抱团与异动监控_????-??-??.json') if p.stem[-10:] <= day)
    if previous_reports:
        codes.update(e['code'] for e in read(previous_reports[-1]).get('events', []))
    for sector in market.get('list', []) if isinstance(market, dict) else []:
        codes.update(normalize(r[0]) for r in sector.get('StockList', []) if isinstance(r, list) and len(r) > 1)
    from crowding_monitor_ext import collect_dynamic_cb_and_stock_codes
    baseline = baseline or {}
    codes.update(r['code'] for r in baseline.get('stocks', [])[:16])
    codes.update(normalize(r.get('stock_code', '')) for r in baseline.get('bonds', []))
    extra_stocks, bond_symbols, same_day_cb = collect_dynamic_cb_and_stock_codes(
        data_root, day, ladder, baseline
    )
    codes.update(extra_stocks)
    codes.discard('')
    evidence = {'schema': 'crowding-monitor-evidence/v1', 'requested_date': day,
                'fetched_at': now.isoformat(), 'alerts': alerts, 'market_raw': market,
                'ladder': ladder, 'daily': {}, 'minutes': {}, 'bond_daily': {}, 'bond_minutes': {}, 'quotes': {}, 'errors': [],
                'focus_codes': sorted(normalize(c) for c in focus), 'scope': '供应商提醒及重点监控 + 当日全部涨停题材样本 + 既有抱团前16 + 转债观察池全部正股 + 手动关注'}
    requests_to_run = [('daily', c, 240) for c in sorted(codes | set(INDEX_NAMES))]
    requests_to_run.extend(('bond_daily', c, 240) for c in bond_symbols)
    requests_to_run.extend(('bond_minutes', c, 5) for c in bond_symbols)
    minute_codes = {normalize(c) for c in focus}
    minute_codes.update(normalize(r.get('code', '')) for r in alerts.get('alerts', []))
    minute_codes.update(normalize(r.get('StockID', '')) for r in alerts.get('zdjk_list', []) if isinstance(r, dict))
    minute_codes.discard('')
    minute_codes.update(['sz399107', 'sz399102', 'sh000002', 'sh000688'])
    requests_to_run.extend(('minutes', c, 5) for c in sorted(minute_codes))

    def one(task):
        kind, code, scale = task
        try:
            return kind, code, fetch_bars(code, day, scale), None
        except Exception as exc:
            return kind, code, None, {'kind': kind, 'code': code, 'error': type(exc).__name__}

    # 加总墙钟上限并在超时时非阻塞关闭线程池，防止单个接口卡死导致整批日报无限挂起。
    pool = ThreadPoolExecutor(max_workers=12)
    timed_out = False
    completed_tasks = set()
    futures = {pool.submit(one, task): task for task in requests_to_run}
    try:
        for future in as_completed(futures, timeout=60):
            task = futures[future]
            completed_tasks.add(task)
            kind, code, record, error = future.result()
            if record:
                evidence[kind][code] = record
            if error:
                evidence['errors'].append(error)
    except FuturesTimeoutError:
        timed_out = True
        for future, task in futures.items():
            if task not in completed_tasks:
                future.cancel()
                evidence['errors'].append({'kind': task[0], 'code': task[1], 'error': 'TimeoutError'})
    finally:
        pool.shutdown(wait=not timed_out, cancel_futures=True)
    try:
        evidence['quotes'] = fetch_quotes(sorted(codes))
    except Exception as exc:
        evidence['errors'].append({'kind': 'quotes', 'error': type(exc).__name__})
    try:
        evidence['bond_quotes'] = fetch_quotes(bond_symbols)
    except Exception as exc:
        evidence['errors'].append({'kind': 'bond_quotes', 'error': type(exc).__name__})
    from cb_action_research import _fetch_market, _fetch_redeem
    b_pool = ThreadPoolExecutor(max_workers=2)
    b_timed_out = False
    futures_b = {kind: b_pool.submit(fetcher) for kind, fetcher in [('bond_market', _fetch_market), ('bond_terms', _fetch_redeem)]}
    try:
        for kind, future in futures_b.items():
            try:
                evidence[kind] = future.result(timeout=35)
            except Exception as exc:
                b_timed_out = True
                evidence['errors'].append({'kind': kind, 'error': type(exc).__name__})
    finally:
        b_pool.shutdown(wait=not b_timed_out, cancel_futures=True)
    from crowding_concept_data import collect_business_profiles
    evidence['same_day_cb'] = same_day_cb
    evidence['business_profiles'], profile_errors = collect_business_profiles(codes, data_dir=data_root)
    evidence['errors'].extend(profile_errors)
    # Keep each observation, even failures. An unsuccessful fetch never overwrites prior evidence.
    name = now.strftime('%Y-%m-%dT%H%M%S%f') + '.json'
    path = out / name
    save(path, evidence)
    return path
