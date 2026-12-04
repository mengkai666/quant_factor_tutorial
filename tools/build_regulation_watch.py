"""Dated regulation watch: preserve evidence, distinguish estimates and notices."""
from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import sys

import pandas as pd
import requests

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
sys.path.insert(0, str(ROOT / 'tools'))
from abnormal_study_v2 import board_of, normalize, index_for, clean_json, prepare_prices, feature_at
from abnormal_case_math import rounded_limit
from generate_abnormal_lianban_study import fetch_indices

TZ = timezone(timedelta(hours=8))
EXTRA = ['sz002724', 'sh603278', 'sz301313', 'sz300006', 'sz300949', 'sh600825', 'sh605255']
URL = 'https://money.finance.sina.com.cn/quotes_service/api/json_v2.php/CN_MarketData.getKLineData'


def save(path, data):
    path.write_text(json.dumps(clean_json(data), ensure_ascii=False, indent=2, allow_nan=False), encoding='utf-8')


def flat_projection(path, index_rows, steps=5):
    """All eligible numerical subwindows; price/index held flat, no notice resets."""
    stock = path.set_index('date').close_used.to_dict()
    ix = index_rows.set_index('date').index_close.to_dict()
    dates = sorted(ix)
    p_now, i_now = stock.get(dates[-1]), ix[dates[-1]]
    if not p_now or p_now <= 0:
        return []
    # Artificial future identifiers are only offsets, never claimed trading dates.
    ps = [stock.get(d) for d in dates]
    ids = [ix[d] for d in dates]
    out = []
    for step in range(steps + 1):
        if step:
            ps.append(p_now); ids.append(i_now)
        constraints = []
        for window, threshold in [(10, 1), (30, 2)]:
            choices = []
            for lag in range(1, window + 1):
                span = ps[-lag-1:]
                if len(span) != lag + 1 or any(v is None or pd.isna(v) or v <= 0 for v in span):
                    continue
                base = ps[-lag-1]
                price = base * (threshold + i_now / ids[-lag-1])
                choices.append((price, lag))
            if choices:
                price, lag = min(choices)
                constraints.append({'window':window, 'price':price, 'lag':lag, 'space_pct':(price/p_now-1)*100})
        if constraints:
            tight = min(constraints,key=lambda r:r['price'])
            out.append({'step':step, 'flat_price':p_now, 'constraints':constraints, **tight})
    return out


def fetch_bars(code, cutoff):
    session = requests.Session(); session.trust_env = False
    r = session.get(URL, params={'symbol':code,'scale':240,'ma':'no','datalen':100},timeout=20)
    r.raise_for_status()
    rows = []
    for x in r.json():
        if x['day'][:10] > cutoff:
            continue
        row = {'date':x['day'][:10], **{k:float(x[k]) for k in ['open','high','low','close','volume']}}
        if not 0 < row['low'] <= min(row['open'],row['close']) <= max(row['open'],row['close']) <= row['high']:
            raise ValueError(f'Invalid OHLC {code}/{row["date"]}')
        rows.append(row)
    if not rows or rows[-1]['date'] != cutoff:
        raise ValueError(f'Missing cutoff {code}')
    return {'code':code,'url':r.url,'fetched_at':datetime.now(TZ).isoformat(),'rows':rows,'volume_unit':'股'}


def collect(out, cutoff, offline=False):
    source = ROOT/'data/price_history_cache.csv'
    before = (source.stat().st_size,source.stat().st_mtime_ns)
    prices = pd.read_csv(source,usecols=['date','code','close_raw','close_qfq'])
    dates = sorted(prices.loc[prices.date.le(cutoff),'date'].unique())[-76:]
    if not dates or dates[-1] != cutoff:
        raise ValueError('Local daily cache does not contain requested close date')
    prices=prices[prices.date.isin(dates)].copy()
    master=pd.read_csv(ROOT/'data/security_master.csv')
    alerts=json.loads((out/'alert_snapshot.json').read_text(encoding='utf-8'))
    # Current supplier names take precedence over an older security master.
    for a in alerts.get('alerts',[]):
        code=normalize(a['code'])
        if code in set(master.code): master.loc[master.code.eq(code),'name']=a['name']
        else: master=pd.concat([master,pd.DataFrame([{'code':code,'name':a['name']}])],ignore_index=True)
    ip=out/'index_snapshot.json'
    if not offline:
        save(ip,{'fetched_at':datetime.now(TZ).isoformat(),'rows':fetch_indices(dates[0],cutoff)})
    indices=pd.DataFrame(json.loads(ip.read_text(encoding='utf-8'))['rows'])
    indices['date']=pd.to_datetime(indices.date)
    for code in ['sh000002','sz399107','sz399102']:
        if str(indices.loc[indices.index_code.eq(code),'date'].max())[:10]!=cutoff:
            raise ValueError(f'Stale index {code}')
    indices=indices[indices.date.isin(pd.to_datetime(dates))]
    pool=pd.DataFrame(columns=['code','date'])
    p=prepare_prices(prices,master,indices,pool,pd.to_datetime(dates))
    latest=p[p.date.eq(pd.Timestamp(cutoff))].copy()
    candidates=latest[latest.signal].sort_values('dev10_pct',ascending=False)
    keep=['code','name','board','close_raw','close_used','dev10_pct','dev30_pct','fixed_dev10_pct','fixed_dev30_pct','dev10_lag','dev30_lag','dev10_base_date','dev30_base_date','kind']
    candidates[keep].to_csv(out/'close_screen.csv',index=False,encoding='utf-8-sig')
    # Numerical candidates and vendor alerts are both kept; neither is official status.
    codes=sorted(set(candidates.code)|{normalize(a['code']) for a in alerts.get('alerts',[])}|set(EXTRA))
    errors=[]
    evidence=out/'bars'; evidence.mkdir(exist_ok=True)
    def one(code):
        path=evidence/f'{code}.json'
        try:
            if not offline: save(path,fetch_bars(code,cutoff))
            return code,json.loads(path.read_text(encoding='utf-8'))
        except Exception as e:
            return code,{'error':str(e)}
    with ThreadPoolExecutor(max_workers=4) as executor:
        bars=dict(executor.map(one,codes))
    results=[]; supplementary=[]
    for code in codes:
        h=p[p.code.eq(code)].copy()
        if h.empty:
            raw=bars[code]
            supplementary.append({'code':code,'reason':'本地主价格库缺少该股；仅展示独立行情，不混入4401股筛查分母',
                                  'evidence':raw,'alert':[a for a in alerts.get('alerts',[]) if normalize(a['code'])==code]})
            continue
        row=h.iloc[-1]
        if str(row.date)[:10]!=cutoff: continue
        f=feature_at(h,int(row.date_idx)) or {}
        raw=bars[code]
        if raw.get('error'): errors.append(f'{code}: {raw["error"]}'); continue
        b=pd.DataFrame(raw['rows']).set_index('date')
        last=b.iloc[-1]; prev=b.iloc[-2]
        matches=[]
        for r in h.tail(31).to_dict('records'):
            d=str(r['date'])[:10]
            if d in b.index: matches.append(abs(float(r['close_raw'])-b.loc[d,'close'])<.011)
        rate=.2 if board_of(code)=='创业板' else .1
        seq=[]
        rows=raw['rows']
        for j,x in enumerate(rows):
            if j==0: continue
            limit=rounded_limit(rows[j-1]['close'],rate)
            label='涨停' if abs(x['close']-limit)<.005 else ('触板未封' if x['high']>=limit-.005 else '非涨停')
            x['limit_label']=label
            x['change_pct']=(x['close']/rows[j-1]['close']-1)*100
        ma5=b.close.tail(5).mean(); ma10=b.close.tail(10).mean()
        recent_low=b.low.tail(3).min(); prior_high=b.high.iloc[-6:-1].max()
        result={k:row[k] for k in keep}
        result.update(features=f, bars=rows[-35:], source_url=raw['url'],
            last_day_change_pct=(last.close/prev.close-1)*100,
            ma5=ma5,ma10=ma10,recent_low=recent_low,prior_high=prior_high,
            volume_ratio5=last.volume/b.volume.iloc[-6:-1].mean(),
            raw_qfq_ratio=float(row.close_raw/row.close_used),
            price_check={'matched':sum(matches),'compared':len(matches),'mismatched':len(matches)-sum(matches)},
            flat_projection=flat_projection(h,indices[indices.index_code.eq(index_for(code))]),
            alert=[a for a in alerts.get('alerts',[]) if normalize(a['code'])==code])
        results.append(result)
    after=(source.stat().st_size,source.stat().st_mtime_ns)
    manifest={'generated_at':datetime.now(TZ).isoformat(),'price_as_of':cutoff,'alert_as_of':alerts.get('date'),
        'alert_fetched_at':alerts.get('fetched_at'),'screen_stocks':len(latest),'numerical_candidates':len(candidates),
        'full10':int(latest.fixed_dev10_pct.notna().sum()),'full30':int(latest.fixed_dev30_pct.notna().sum()),
        'errors':errors,'inputs_unchanged':before==after,'method':'区间收益之差；1..N子窗口覆盖预警；未处理公告重置；非正式名单'}
    save(out/'watch_payload.json',{'meta':manifest,'stocks':results,'alerts':alerts,'supplementary':supplementary})
    p[p.code.isin(codes)][['code','date','close_raw','close_used','dev10_pct','dev30_pct']].to_csv(out/'daily_deviation_paths.csv',index=False,encoding='utf-8-sig')
    save(out/'collection_validation.json',manifest)
    print(json.dumps(manifest,ensure_ascii=False))
    print(pd.DataFrame([{k:r.get(k) for k in ['code','name','close_raw','dev10_pct','dev30_pct','ma5','ma10','recent_low','prior_high','last_day_change_pct']} for r in results]).round(2).to_string(index=False))


if __name__=='__main__':
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--as-of',required=True)
    ap.add_argument('--out',required=True)
    ap.add_argument('--offline',action='store_true')
    a=ap.parse_args(); out=Path(a.out);out.mkdir(parents=True,exist_ok=True)
    collect(out,a.as_of,a.offline)
