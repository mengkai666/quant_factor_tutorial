"""Observable-stage analog research. Scores are distances, never probabilities."""
from __future__ import annotations
from decimal import Decimal, ROUND_HALF_UP
import math
from statistics import mean


def limit_price(previous):
    return float((Decimal(str(previous))*Decimal('1.10')).quantize(Decimal('.01'),rounding=ROUND_HALF_UP))


def enrich(rows, calendar):
    """Do not compress absent/zero-volume exchange sessions into adjacent boards."""
    lookup={r['date']:r for r in rows}; out=[]; streak=0
    for i,date in enumerate(calendar):
        r=lookup.get(date)
        if not r or r['volume']<=0:
            out.append(None);streak=0;continue
        r=dict(r);prev=out[-1] if out else None
        r['idx']=i;r['limit']=False;r['streak']=0
        if prev:
            r['ret']=(r['close']/prev['close']-1)*100
            r['limit']=abs(r['close']-limit_price(prev['close']))<0.004
            streak=streak+1 if r['limit'] else 0
            r['streak']=streak
        else:streak=0;r['ret']=None
        r['one_price']=bool(r['limit'] and abs(r['high']-r['low'])<.004)
        out.append(r)
    return out


def snapshot(path,i,code,name,blocked_edges=()):
    """All inputs are prefix-only. Outcomes are computed by a separate function."""
    if i<30 or not path[i] or any(x is None for x in path[i-30:i+1]):return None
    if any(j in blocked_edges for j in range(i-30,i+1)):return None
    r=path[i]; n=r['streak']; start=i-n+1 if n else i+1
    # Previous completed >=3 run, identifiable by its subsequent non-limit bar.
    prior=[j for j in range(max(1,start-31),min(start-1,i))
           if path[j] and path[j]['streak']>=3 and path[j+1] and not path[j+1]['limit']]
    anchor=prior[-1] if prior else None
    oldh=path[anchor]['streak'] if anchor is not None else 0
    age=i-anchor if anchor is not None else 0
    pause=start-anchor-1 if anchor is not None and n else age
    if n>=2:stage='再连板' if oldh else '连板推进'
    elif n==1 and oldh:stage='再板试探'
    elif n==0 and oldh:stage='首次断板' if age==1 else ('断板整理' if age<=5 else '波段整理')
    else:return None
    prev=path[i-1]; last20=path[i-19:i+1]; width=r['high']-r['low']
    peak=max(x['high'] for x in path[i-20:i]);base=path[start-1]['close'] if n else (path[anchor]['close'] if anchor is not None else prev['close'])
    v5=mean(x['volume'] for x in path[i-5:i]);v3=mean(x['volume'] for x in path[i-3:i])
    runrows=path[start:i+1] if n else []
    ma5=mean(x['close'] for x in path[i-4:i+1]);ma10=mean(x['close'] for x in path[i-9:i+1])
    return {'code':code,'name':name,'date':r['date'],'idx':i,'stage':stage,'streak':n,
        'prior_height':oldh,'age':age,'pause':pause,'anchor_date':path[anchor]['date'] if anchor is not None else None,
        'close':r['close'],'open':r['open'],'high':r['high'],'low':r['low'],'change':r['ret'],
        'amplitude':width/prev['close']*100,'body':(r['close']-r['open'])/prev['close']*100,
        'upper_wick':(r['high']-max(r['open'],r['close']))/prev['close']*100,
        'close_location':(r['close']-r['low'])/width if width else 1,
        'volume_ratio':r['volume']/v5,'volume_vs_yesterday':r['volume']/prev['volume'],
        'recent_volume_ratio':v3/mean(x['volume'] for x in path[i-8:i-3]),
        'return10':(r['close']/path[i-10]['close']-1)*100,
        'return20':(r['close']/path[i-20]['close']-1)*100,
        'peak_distance':(r['close']/peak-1)*100,'prior_peak':peak,
        'limit20':sum(x['limit'] for x in last20),'one_price_run':sum(x['one_price'] for x in runrows),
        'one_price_fraction':sum(x['one_price'] for x in runrows)/n if n else 0,
        'ma5':ma5,'ma10':ma10,'ma5_distance':(r['close']/ma5-1)*100,
        'anchor_return':(r['close']/base-1)*100,
        'last5_low':min(x['low'] for x in path[i-4:i+1]),
        'episode':f'{code}/{path[anchor]["date"] if anchor is not None else path[start]["date"]}'}


def outcome(path,i,days=5,blocked_edges=()):
    if i+days>=len(path):return {'complete':False,'reason':'窗口未满'}
    span=path[i:i+days+1]
    if any(x is None for x in span):return {'complete':False,'reason':'缺交易日/停牌'}
    if any(j in blocked_edges for j in range(i+1,i+days+1)):return {'complete':False,'reason':'除权/异常参考价'}
    base=span[0]['close']
    return {'complete':True,'end_date':span[-1]['date'],'return':(span[-1]['close']/base-1)*100,
        'max_close_gain':(max(x['close'] for x in span[1:])/base-1)*100,
        'min_close_return':(min(x['close'] for x in span[1:])/base-1)*100,
        'next_limit':span[1]['limit'],'future_limit_count':sum(x['limit'] for x in span[1:])}


FEATURES=[('streak',1,2),('prior_height',2,1.5),('pause',5,1),('limit20',4,1),
    ('return10',30,1),('return20',50,.75),('peak_distance',12,1.25),
    ('amplitude',8,1.25),('body',8,.5),('close_location',.5,1),
    ('volume_ratio',1.5,1.5),('recent_volume_ratio',1.5,.75),('one_price_fraction',.5,1.5)]


def distance(a,b):
    return sum(w*min(abs(a[k]-b[k])/s,3) for k,s,w in FEATURES)/sum(w for _,_,w in FEATURES)


def select_analogs(current,history,k=5):
    """No future-availability/success filter; keep incomplete results. One vote per stock."""
    pool=[h for h in history if h['date']<current['date'] and h['code']!=current['code']
          and h['stage']==current['stage'] and abs(h['streak']-current['streak'])<=1
          and (not current['prior_height'] or abs(h['prior_height']-current['prior_height'])<=2)]
    ranked=sorted(pool,key=lambda h:(distance(current,h),h['date'],h['code']))
    selected=[];seen=set()
    for h in ranked:
        if h['code'] in seen:continue
        seen.add(h['code']);d=distance(current,h)
        visible=dict(h)
        for key in ['outcome5','outcome10']:
            if visible.get(key,{}).get('end_date','')>current['date']:
                visible[key]={'complete':False,'reason':'截至观察日尚未走完'}
        selected.append({**visible,'distance':d,'similarity':100/(1+d)})
        if len(selected)==k:break
    return selected


def deviations(path,index_path,i):
    result={}
    for window in [10,30]:
        values=[]
        for lag in range(1,window+1):
            if i<lag or any(x is None for x in path[i-lag:i+1]) or any(x is None for x in index_path[i-lag:i+1]):continue
            s0,s1=path[i-lag]['close'],path[i]['close']; ix0,ix1=index_path[i-lag]['close'],index_path[i]['close']
            values.append((((s1/s0-1)-(ix1/ix0-1))*100,lag,path[i-lag]['date']))
        if values:
            v,lag,date=max(values);result[f'dev{window}']={'value':v,'lag':lag,'base':date}
    return result
