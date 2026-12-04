"""Build dated, stage-aligned research evidence and a repeatable watch list."""
from __future__ import annotations
import argparse
from collections import Counter
import json
from pathlib import Path
import sys
import pandas as pd

ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/'src'))
from lianban_analogs import enrich,snapshot,outcome,select_analogs,deviations,FEATURES

def read(p):return json.loads(p.read_text(encoding='utf-8'))
def save(p,o):p.write_text(json.dumps(o,ensure_ascii=False,indent=2,allow_nan=False),encoding='utf-8')

def build(out):
    universe=read(out/'universe.json');cutoff=universe['cutoff'];start=universe['start'];names=universe['names']
    pools=read(out/'historical_pools.json');em=read(out/'em_pool.json');market=read(out/'market_snapshot.json')
    bars={c:read(out/'bars'/f'{c}.json') for c in names}
    indexes={c:read(out/'bars'/f'{c}.json') for c in ['sh000002','sz399107']}
    calendar=[r['date'] for r in indexes['sh000002']['rows'] if r['date']<=cutoff]
    if calendar[-1]!=cutoff:raise ValueError('Index missing cutoff')
    paths={c:enrich(v['rows'],calendar) for c,v in bars.items()}
    ixpaths={c:enrich(v['rows'],calendar) for c,v in indexes.items()}
    close=pd.read_csv(ROOT/'data/price_history_cache.csv',usecols=['date','code','close_raw','close_qfq'])
    close=close[close.code.isin(names)&close.date.ge(calendar[0])&close.date.le(cutoff)]
    validation={'cutoff':cutoff,'requested_symbols':len(names),'calendar_sessions':len(calendar),
        'raw_overlap_checks':0,'raw_overlap_mismatches':[],'quote_checks':0,'quote_mismatches':[],
        'quote_cross_provider_fields':0,'quote_same_provider_fields':0,
        'pool_streak_mismatches':[],'blocked_edges':{},'stale_codes':[],'excluded_current':[]}
    local={(r.code,r.date):(r.close_raw,r.close_qfq) for r in close.itertuples()}
    blocked={}
    for c,path in paths.items():
        edges=[]
        for i,r in enumerate(path):
            if not r:continue
            key=(c,r['date'])
            if key in local:
                raw,qfq=local[key]
                if pd.notna(raw):
                    validation['raw_overlap_checks']+=1
                    if abs(r['close']-raw)>.011:validation['raw_overlap_mismatches'].append([c,r['date'],r['close'],raw]);edges.append(i)
                prev=path[i-1] if i else None
                old=local.get((c,prev['date'])) if prev else None
                if old and all(pd.notna(x) and x>0 for x in [raw,qfq,*old]):
                    if abs((raw/qfq)/(old[0]/old[1])-1)>.002:edges.append(i)
            if r['ret'] is not None and abs(r['ret'])>10.6:edges.append(i)
        blocked[c]=sorted(set(edges))
        if edges:validation['blocked_edges'][c]=sorted(set(edges))
        if path[-1] is None:validation['stale_codes'].append(c)
    quote=read(out/'closing_quotes.json')
    for q in quote['rows']:
        if q['code'] not in paths:continue
        p=paths[q['code']];r=p[-1]
        if not r:validation['quote_mismatches'].append([q['code'],'missing latest']);continue
        for k in ['open','high','low','close']:
            validation['quote_checks']+=1
            validation['quote_same_provider_fields' if r.get('source')=='tencent' else 'quote_cross_provider_fields']+=1
            if abs(q[k]-r[k])>.011:validation['quote_mismatches'].append([q['code'],k,q[k],r[k]])
        if not q['timestamp'].startswith(cutoff.replace('-','')) or q['timestamp'][8:12]<'1500':
            validation['quote_mismatches'].append([q['code'],'not a close quote',q['timestamp']])
    admitted={}
    for r in pools:
        if r['code'] in names and (r.get('limit_count') or 0)>=2 and 'ST' not in r['name'].upper():
            admitted[r['code']]=min(r['date'],admitted.get(r['code'],cutoff))
    currentpool={('sh' if r['c'].startswith('60') else 'sz')+r['c']:r for r in em['pool'] if r['c'].startswith(('60','00')) and 'ST' not in r['n'].upper()}
    for c,r in currentpool.items():
        if r['lbc']>=2:admitted.setdefault(c,cutoff)
    history=[]
    for c,path in paths.items():
        for i,date in enumerate(calendar):
            if date<max(start,admitted.get(c,cutoff)):continue
            f=snapshot(path,i,c,names[c],blocked[c])
            if f:
                f['outcome5']=outcome(path,i,5,blocked[c]);f['outcome10']=outcome(path,i,10,blocked[c]);history.append(f)
    prevdate=calendar[-2]
    previous={r['code']:r for r in pools if r['date']==prevdate and (r.get('limit_count') or 0)>=2 and r['code'] in names}
    candidates=set(c for c,r in currentpool.items() if r['lbc']>=2)|set(previous)|{'sz002242','sz000678'}
    current=[]
    for c in sorted(candidates):
        f=snapshot(paths[c],len(calendar)-1,c,names[c],blocked[c])
        if f is None:
            validation['excluded_current'].append(c);continue
        pool=currentpool.get(c)
        if pool and pool['lbc']!=f['streak']:validation['pool_streak_mismatches'].append([c,pool['lbc'],f['streak']])
        f['pool']=pool;f['previous_streak']=previous.get(c,{}).get('limit_count',paths[c][-2]['streak'])
        f['regulation']=deviations(paths[c],ixpaths['sh000002' if c.startswith('sh') else 'sz399107'],len(calendar)-1)
        f['matches']=select_analogs(f,history,5)
        f['observation']='推进观察' if f['streak']>=2 else ('断板跟踪' if f['stage']=='首次断板' else '整理观察')
        f['matched_sample_count']=len(f['matches'])
        current.append(f)
    current.sort(key=lambda x:(-x['streak'],-x['prior_height'],x['code']))
    # Include yesterday's two-board failures even if no older three-board anchor exists.
    breaks=[]
    for c,r in previous.items():
        path=paths[c];t=path[-1]
        if t and not t['limit']:
            breaks.append({'code':c,'name':names[c],'previous_streak':r['limit_count'],'close':t['close'],
                'change':t['ret'],'high':t['high'],'low':t['low'],'volume_vs_yesterday':t['volume']/path[-2]['volume']})
    bar_payload={c:[r for r in p if r and r['date']>='2026-08-17'] for c,p in paths.items()}
    states=Counter(x['stage'] for x in history)
    # Descriptive break outcomes: one earliest first break per stock, selection independent of future.
    first={}
    for e in sorted(history,key=lambda x:(x['date'],x['code'])):
        if e['stage']=='首次断板':first.setdefault(e['code'],e)
    stats={}
    for label,condition in [('全部',lambda x:True),('断板仍收涨',lambda x:x['change']>0),('断板收跌',lambda x:x['change']<=0)]:
        es=[e for e in first.values() if condition(e)];known=[e for e in es if e['outcome5']['complete']]
        returns=pd.Series([e['outcome5']['return'] for e in known],dtype=float)
        stats[label]={'n':len(es),'complete5':len(known),'unresolved':len(es)-len(known),
            'positive5':sum(e['outcome5']['return']>0 for e in known),
            'median5':float(returns.median()) if len(returns) else None}
    payload={'cutoff':cutoff,'start':start,'calendar':calendar,'source_dates':{'em':str(em['qdate']),'kpl':market['themes']['date'],
        'quote':quote['fetched_at']},'names':names,'current':current,'breaks':breaks,'bars':bar_payload,
        'universe_count':len(names),'sample_states':dict(states),'sample_events':len(history),
        'sample_stocks':len(set(x['code'] for x in history)),'descriptive_stats':stats,'features':FEATURES,
        'validation':validation,'all_current_pool':list(currentpool.values()),'pool_total':em['tc'],
        'theme_snapshot_previous':market['themes'],'history':history}
    save(out/'analysis.json',payload);save(out/'validation.json',validation)
    pd.DataFrame([{k:v for k,v in x.items() if not isinstance(v,(dict,list))} for x in current]).to_csv(out/'watchlist.csv',index=False,encoding='utf-8-sig')
    pd.DataFrame([{**{k:v for k,v in x.items() if not isinstance(v,(dict,list))},
                   't5_complete':x['outcome5']['complete'],'t5_return':x['outcome5'].get('return')} for x in history]).to_csv(out/'stage_history.csv',index=False,encoding='utf-8-sig')
    print(json.dumps({k:v for k,v in payload.items() if k in ['sample_states','sample_events','sample_stocks','descriptive_stats']},ensure_ascii=False))
    print(json.dumps(validation,ensure_ascii=False)[:5500])
    for x in current:
        print(x['name'],x['stage'],x['streak'],'前高',x['prior_peak'],'量比',round(x['volume_ratio'],2),
            '日量',round(x['volume_vs_yesterday'],2), '匹配',[(m['name'],m['date'],round(m['similarity']),m['outcome5']) for m in x['matches'][:3]])

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--out',required=True);a=ap.parse_args();build(Path(a.out))
