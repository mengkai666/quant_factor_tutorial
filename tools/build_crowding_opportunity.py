"""Build a separate reviewable crowding page and a main-report integration preview."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
import json
from pathlib import Path
import re
import sys

import requests

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
from crowding_opportunity import INDEX_NAMES, TZ, export_opportunity_report, read_json

SOURCES = [
    {'title': '深交所交易规则（2026年修订）', 'kind': '交易所规则', 'date': '2026-04-24',
     'url': 'https://docs.static.szse.cn/www/lawrules/rule/trade/W020260424690713155663.pdf',
     'finding': '10/30交易日严重异动采用涨跌幅偏离值；另有同向异动次数条件。公告或复牌后的指标重置需另核验。',
     'impact': '每股显示对应分类指数、固定窗口与窗口内最大值；接近阈值时不升级追强预案。'},
    {'title': '上交所交易规则（2026年修订）', 'kind': '交易所规则', 'date': '2026-04-24',
     'url': 'https://www.sse.com.cn/lawandrules/sselawsrules2025/stocks/exchange/c/c_20260424_10816482.shtml',
     'finding': '主板与科创板均有严重异动规定；科创板对应科创50，沪市主板对应上证A股分类指数。',
     'impact': '区分市场和基准；指数下跌会增加同等股价路径的正向偏离值。'},
    {'title': '上交所可转债交易实施细则（2025年3月修订）', 'kind': '交易所规则', 'date': '2025-03-28',
     'url': 'https://www.sse.com.cn/lawandrules/sselawsrules2025/bond/convertible/trading/c/c_20250606_10782995.shtml',
     'finding': '可转债上市首日与后续交易日的涨跌幅、临停和异常波动安排需区分。',
     'impact': '上市次日起通常为20%涨跌幅限制；20%/30%首日临停不可套用到普通交易日。股票10/30阈值不直接套用转债。'},
    {'title': 'Global Electronics Association：PCB供应链短缺预警', 'kind': '产业一手资料', 'date': '2026-11-18',
     'url': 'https://www.electronics.org/node',
     'finding': '协会提示高层数PCB及材料交付约束，AI需求对产能形成挤占。',
     'impact': '支持PCB作为产业催化观察；个股是否受益还需订单、产品结构与公告证据。'},
    {'title': '财联社：PCB概念再度拉升', 'kind': '盘面交叉核验', 'date': '2026-11-20',
     'url': 'https://api3.cls.cn/share/article/2539712?app=&os=ios&sv=867',
     'finding': '当日上午中京电子、澳弘电子、超声电子、满坤科技等出现联动。',
     'impact': '多股联动与项目涨停池交叉核验；盘中报道不证明次日延续。'},
    {'title': '新华财经：11月20日收评', 'kind': '指数与风格核验', 'date': '2026-11-20',
     'url': 'https://www.cnfin.com/gs-lb/detail/20261120/4498149_1.html',
     'finding': '成长指数明显下跌，上证50尾盘收红；PCB和AI漫剧局部走强。',
     'impact': '权重护盘与短线情绪分开判断；新增AI应用观察，未确认普遍修复。'},
    {'title': '福莱新材：不提前赎回福新转债公告（临2026-120）', 'kind': '发行人公告原文', 'date': '2026-10-31',
     'url': 'https://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESH_STOCK/2026/2026-10/2026-10-31/12684132.PDF',
     'finding': '本次不提前赎回期为2026-10-31至2027-01-30，期后重新起算。',
     'impact': '纠正供应商把触发统计期写成不赎回期的歧义；期限有效也不能抵消高溢价风险。'},
    {'title': '集思录可转债数据与赎回列表', 'kind': '供应商数据', 'date': '2026-11-20',
     'url': 'https://www.jisilu.cn/data/cbnew/redeem_list/',
     'finding': '项目已保存同日债价、正股、转股溢价、成交额与赎回标签。',
     'impact': '沿用已存档快照；供应商标签与发行人公告分层展示，缺少公告核验时保留待补状态。'}]


def collect_evidence(day, output):
    path = output / 'crowding_opportunity' / 'evidence' / f'{day}.json'
    path.parent.mkdir(parents=True, exist_ok=True)
    old = read_json(path)
    payload = {'as_of': day, 'fetched_at': datetime.now(TZ).isoformat(), 'indices': {}, 'stocks': {},
               'research_sources': [r for r in SOURCES if r['date'] <= day], 'errors': [],
               'issuer_notices': {'111012': {'date': '2026-10-31', 'valid_until': '2027-01-30',
                                            'summary': '本次不提前赎回：2026-10-31至2027-01-30；期后重新起算',
                                            'url': SOURCES[6]['url']}} if day >= '2026-10-31' else {}}
    source = read_json(output / f'抱团周期分析_{day}.json')
    snapshot = next((r for r in source.get('tracking', {}).get('daily', []) if r.get('date') == day), {})
    rows = [r for r in snapshot.get('rows', []) if r.get('active') or r.get('first_admitted')]
    rows.sort(key=lambda r: (not r.get('active'), -(int((r.get('last_supported') or r.get('first_seen') or '2000-01-01').replace('-', '')))))
    focus = {r['code'] for r in rows[:18]}
    focus.update(['sz002579', 'sz002771', 'sh603324', 'sh605058', 'sz301132', 'sh600327', 'sz002086', 'sz000530'])
    endpoint = 'https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/CN_MarketData.getKLineData'
    def one(code):
        key = 'indices' if code in INDEX_NAMES else 'stocks'
        try:
            with requests.Session() as session:
                session.trust_env = False
                response = session.get(endpoint, params={'symbol': code, 'scale': 240, 'ma': 'no', 'datalen': 120}, timeout=18)
                response.raise_for_status()
                source_rows = response.json()
            if not isinstance(source_rows, list):
                raise ValueError('empty daily response')
            bars = []
            for r in source_rows:
                if r['day'][:10] > day:
                    continue
                values = {k: float(r[k]) for k in ['open', 'high', 'low', 'close', 'volume']}
                if not 0 < values['low'] <= min(values['open'], values['close']) <= max(values['open'], values['close']) <= values['high']:
                    raise ValueError('invalid OHLC')
                bars.append(dict(date=r['day'][:10], **values))
            bars.sort(key=lambda r: r['date'])
            if not bars or bars[-1]['date'] != day:
                raise ValueError('missing cutoff date')
            return key, code, {'rows': bars, 'source': '新浪日线', 'url': response.url, 'as_of': day}, None
        except (requests.RequestException, ValueError, KeyError, TypeError) as exc:
            return key, code, old.get(key, {}).get(code, {}), f'{code}: {type(exc).__name__}'
    with ThreadPoolExecutor(max_workers=6) as executor:
        for key, code, record, error in executor.map(one, sorted(set(INDEX_NAMES) | focus)):
            if record:
                payload[key][code] = record
            if error:
                payload['errors'].append(error)
    path.write_text(json.dumps(payload, ensure_ascii=False, allow_nan=False, indent=2), encoding='utf-8')
    return path


def integration_preview(day, output):
    from crowding_opportunity_view import render_entry
    source = output / '主线强度追踪.html'
    if not source.exists():
        return None
    html = source.read_text(encoding='utf-8')
    # Never graft another date's market report into the integration preview.
    if f'<meta name="report-date" content="{day}">' not in html:
        return None
    entry = render_entry(day, preview=True)
    pattern = r'<!-- (?:crowding-report-entry|baotuan-deep-analysis):start -->.*?<!-- (?:crowding-report-entry|baotuan-deep-analysis):end -->'
    if re.search(pattern, html, re.S):
        html = re.sub(pattern, lambda _: entry, html, count=1, flags=re.S)
    else:
        html = html.replace('</body>', entry + '</body>', 1)
    html = html.replace('<title>', '<title>增强版预览 · ', 1)
    target = output / f'主线强度追踪_抱团增强预览_{day}.html'
    target.write_text(html, encoding='utf-8')
    return target


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--as-of', help='完整盘后报告日期；默认最近审计日')
    parser.add_argument('--refresh-evidence', action='store_true', help='只刷新独立指数与重点股日线证据')
    args = parser.parse_args()
    output = ROOT / 'output'
    days = sorted(p.stem for p in (output / 'audit').glob('????-??-??.json'))
    day = args.as_of or days[-1]
    if args.refresh_evidence:
        collect_evidence(day, output)
    result = export_opportunity_report(day, output_dir=output, integration_preview=True)
    result['integration_preview'] = str(integration_preview(day, output) or '')
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
