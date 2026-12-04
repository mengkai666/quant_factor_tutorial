import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'src'))
from lianban_analogs import enrich, snapshot, outcome, select_analogs, limit_price

def sample():
    dates=[f'{i:03}' for i in range(50)];p=10;rows=[]
    for i,d in enumerate(dates):
        prev=p
        if 32<=i<=36:p=limit_price(p)
        elif i==37:p*=1.03
        rows.append({'date':d,'open':prev,'high':max(p,prev),'low':min(p,prev),'close':p,'volume':100})
    return dates,rows

def test_prefix_unchanged_when_future_corrupted():
    dates,rows=sample();a=enrich(rows,dates);expected=snapshot(a,37,'a','A')
    rows[-1]['close']=999
    assert snapshot(enrich(rows,dates),37,'a','A')==expected
    assert expected['stage']=='首次断板' and expected['prior_height']==5

def test_intraday_touch_is_not_close_limit():
    dates,rows=sample();rows[37]['high']=limit_price(rows[36]['close'])
    assert enrich(rows,dates)[37]['limit'] is False

def test_missing_session_not_compressed():
    dates,rows=sample();a=enrich([r for r in rows if r['date']!=dates[34]],dates)
    assert a[34] is None and a[35]['streak']==0
    assert snapshot(a,38,'a','A') is None
    assert outcome(a,32)['complete'] is False

def test_no_lookahead_success_filter_or_same_stock_votes():
    dates,rows=sample();p=enrich(rows,dates);c=snapshot(p,37,'a','A')
    h={**c,'date':'036','code':'b','outcome5':{'complete':False}}
    winner={**h,'code':'c','volume_ratio':3,'outcome5':{'complete':True,'return':20}}
    future={**h,'code':'d','date':'039'}
    result=select_analogs(c,[c,h,{**h,'date':'035'},winner,future])
    assert [r['code'] for r in result]==['b','c']
    assert not result[0]['outcome5']['complete']

def test_incomplete_outcome_and_corporate_action_block():
    dates,rows=sample();p=enrich(rows,dates)
    assert not outcome(p,47)['complete']
    assert not outcome(p,37,blocked_edges=[40])['complete']
    assert snapshot(p,37,'a','A',blocked_edges=[34]) is None
    assert limit_price(5.55)==6.11

def test_later_outcome_is_not_visible_to_earlier_query():
    dates,rows=sample();p=enrich(rows,dates);c=snapshot(p,37,'a','A')
    h={**c,'date':'036','code':'b','outcome5':{'complete':True,'end_date':'040','return':20}}
    assert select_analogs(c,[h])[0]['outcome5']=={'complete':False,'reason':'截至观察日尚未走完'}
