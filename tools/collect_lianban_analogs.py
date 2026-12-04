"""Freeze a bounded research sample, without changing production caches."""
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
sys.path.insert(0, str(ROOT/'src'))
from data_sources.kaipanla_client import KaiPanLaClient
from data_sources.em_dingpan_client import EastmoneyDingpanClient

def save(p, x):
    p.write_text(json.dumps(x, ensure_ascii=False, indent=2, allow_nan=False), encoding='utf-8')

def collect(out, cutoff, start):
    out.mkdir(parents=True, exist_ok=True)
    if (out/'universe.json').exists():
        prior=json.loads((out/'universe.json').read_text(encoding='utf-8'))
        if prior.get('cutoff')!=cutoff or prior.get('start')!=start:
            raise ValueError('Use a new dated folder for a different observation window')
    (out/'bars').mkdir(exist_ok=True)
    cli = KaiPanLaClient(timeout=18); cli.session.trust_env = False
    if not (out/'market_snapshot.json').exists():
        market = {'fetched_at': datetime.now().astimezone().isoformat(),
                  'source': cli.BASE_URL, 'ladder':cli.get_zhangting_tianti(),
                  'themes':cli.get_plate_resumption(), 'alerts':cli.get_abnormal_alerts()}
        save(out/'market_snapshot.json', market)
    market = json.loads((out/'market_snapshot.json').read_text(encoding='utf-8'))
    if not (out/'em_pool.json').exists():
        session=requests.Session();session.trust_env=False
        em=EastmoneyDingpanClient(session=session,timeout=15)
        save(out/'em_pool.json',em._fetch_pool('getTopicZTPool',cutoff,'fbt:asc'))
    em=json.loads((out/'em_pool.json').read_text(encoding='utf-8'))
    if not em or str(em.get('qdate'))!=cutoff.replace('-',''):
        raise ValueError('No dated current pool; do not label yesterday as today')
    if not (out/'em_source.json').exists():
        save(out/'em_source.json',{'source':'https://push2ex.eastmoney.com/getTopicZTPool',
            'qdate':em['qdate'],'local_recorded_at':datetime.now().astimezone().isoformat()})
    pools = []
    for p in sorted((ROOT/'data/limit_events').glob('*.json')):
        if start <= p.stem <= cutoff:
            o=json.loads(p.read_text(encoding='utf-8'))
            for r in o.get('records',[]):
                if r.get('pool_type') == 'ZT': pools.append({**r,'date':p.stem})
    # Inclusion is attaining two boards at the observation date, never later success.
    universe = {r['code']:r['name'] for r in pools if (r.get('limit_count') or 0)>=2
                and r['code'].startswith(('sh60','sz00')) and 'ST' not in r['name'].upper()}
    for r in market['ladder'].get('stocks',[]):
        if r['symbol'].startswith(('sh60','sz00')) and 'ST' not in r['name'].upper():
            universe[r['symbol']]=r['name']
    universe.update({'sz002242':'九阳股份','sz000678':'襄阳轴承'})
    for r in em['pool']:
        if r['c'].startswith(('60','00')) and 'ST' not in r['n'].upper():
            universe[('sh' if r['c'].startswith('60') else 'sz')+r['c']]=r['n']
    save(out/'historical_pools.json',pools)
    save(out/'universe.json',{'start':start,'cutoff':cutoff,'names':universe,
        'rule':'历史日涨停池曾达到≥2连板的非ST沪深主板股票，加当日天梯与点名案例；未按后续收益筛选。历史池覆盖不完全。'})
    def fetch(code):
        path=out/'bars'/f'{code}.json'
        if path.exists():return {'code':code,'status':'cached'}
        try:
            s=requests.Session();s.trust_env=False
            r=s.get('https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/CN_MarketData.getKLineData',
                params={'symbol':code,'scale':240,'ma':'no','datalen':180},timeout=22)
            r.raise_for_status()
            rows=[{'date':x['day'][:10],**{k:float(x[k]) for k in ['open','high','low','close','volume']}}
                  for x in r.json() if x['day'][:10]<=cutoff]
            if not rows or len({x['date'] for x in rows})!=len(rows):raise ValueError('empty/duplicate dates')
            if any(not 0<x['low']<=min(x['open'],x['close'])<=max(x['open'],x['close'])<=x['high'] for x in rows):
                raise ValueError('invalid OHLC')
            save(path,{'code':code,'url':r.url,'fetched_at':datetime.now().astimezone().isoformat(),
                       'rows':rows,'adjustment':'raw','volume_unit':'股'})
            return {'code':code,'status':'ok','rows':len(rows),'last':rows[-1]['date']}
        except Exception as e:return {'code':code,'status':'error','error':str(e)}
    with ThreadPoolExecutor(max_workers=8) as ex: records=list(ex.map(fetch,sorted(universe)+['sh000002','sz399107']))
    save(out/'acquisition_status.json',records)
    # Some Sina series lag a day. Keep the original and append only verified raw Tencent bars.
    def supplement(code):
        path=out/'bars'/f'{code}.json'
        if not path.exists():return {'code':code,'status':'missing'}
        o=json.loads(path.read_text(encoding='utf-8'))
        if o['rows'][-1]['date']==cutoff:return {'code':code,'status':'current'}
        try:
            s=requests.Session();s.trust_env=False
            r=s.get('https://web.ifzq.gtimg.cn/appstock/app/fqkline/get',
                params={'param':f'{code},day,{start},{cutoff},100,'},timeout=15)
            r.raise_for_status();raw=r.json();ts=raw.get('data',{}).get(code,{}).get('day',[])
            rawdir=out/'tencent';rawdir.mkdir(exist_ok=True);save(rawdir/f'{code}.json',raw)
            old={x['date']:x for x in o['rows']}
            overlap=[x for x in ts if x[0] in old]
            if not overlap or any(abs(float(x[2])-old[x[0]]['close'])>0.011 for x in overlap):
                raise ValueError('Tencent/Sina overlap close mismatch')
            new=[{'date':x[0],'open':float(x[1]),'close':float(x[2]),'high':float(x[3]),
                  'low':float(x[4]),'volume':float(x[5])*100,'source':'tencent'}
                 for x in ts if o['rows'][-1]['date']<x[0]<=cutoff]
            if any(not 0<x['low']<=min(x['open'],x['close'])<=max(x['open'],x['close'])<=x['high'] for x in new):
                raise ValueError('invalid supplemental OHLC')
            o['rows'].extend(new);o['supplement']={'url':r.url,'fetched_at':datetime.now().astimezone().isoformat(),
                'overlap_closes_verified':len(overlap),'volume_conversion':'Tencent手 × 100 → 股'};save(path,o)
            return {'code':code,'status':'supplemented' if new else 'still_stale','last':o['rows'][-1]['date']}
        except Exception as e:return {'code':code,'status':'error','error':str(e)}
    with ThreadPoolExecutor(max_workers=6) as ex: supplement_status=list(ex.map(supplement,sorted(universe)+['sh000002','sz399107']))
    save(out/'supplement_status.json',supplement_status)
    candidates={r['symbol'] for r in market['ladder'].get('stocks',[]) if isinstance(r['height'],int) and r['height']>=2}
    candidates.update(r['code'] for r in pools if r['date']==max(x['date'] for x in pools) and (r.get('limit_count') or 0)>=2)
    candidates.update(['sz002242','sz000678'])
    candidates.update(('sh' if r['c'].startswith('60') else 'sz')+r['c'] for r in em['pool'] if r.get('lbc',1)>=2)
    if not (out/'closing_quotes.json').exists():
        s=requests.Session();s.trust_env=False
        r=s.get('https://qt.gtimg.cn/q='+','.join(sorted(candidates)),timeout=20);r.raise_for_status()
        raw=r.content.decode('gbk'); quotes=[]
        (out/'closing_quotes_raw.txt').write_text(raw,encoding='utf-8')
        for code,line in re.findall(r'v_(\w+)="([^"]+)"',raw):
            f=line.split('~')
            if len(f)>34:
                quotes.append({'code':code,'name':f[1],'close':float(f[3]),'previous_close':float(f[4]),
                    'open':float(f[5]),'timestamp':f[30],'change_pct':float(f[32]),'high':float(f[33]),'low':float(f[34])})
        save(out/'closing_quotes.json',{'url':r.url,'fetched_at':datetime.now().astimezone().isoformat(),'rows':quotes})
    print(json.dumps({'universe':len(universe),'bars':len(records),'errors':[r for r in records if r['status']=='error'],
            'kpl_date':market['themes'].get('date'),'em_date':em['qdate'],'em_total':em['tc'],
            'em_ladder':[(r['n'],r['lbc']) for r in em['pool'] if r.get('lbc',1)>=2],
            'supplement_errors':[r for r in supplement_status if r['status'] in ['error','still_stale']]},ensure_ascii=False))

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--out',required=True);ap.add_argument('--cutoff',required=True)
    ap.add_argument('--start',default='2026-09-07');a=ap.parse_args();collect(Path(a.out),a.cutoff,a.start)
