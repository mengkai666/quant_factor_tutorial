from crowding_decision import build_decision
from crowding_decision_view import render_decision


def fixture():
    concept = dict(primary='测试概念', business_label='测试业务', current_driver=True,
                   trading={'reason':'共同产品\r\n当日解释'}, available=True)
    structure = dict(ready=True, low=10, close=11, ma5=10.5, zone_low=10.3, zone_high=10.6,
                     stop_reference=9.99, first_resistance=12.5, reference_rr=3.1, high=11.5)
    stock = dict(code='sz000001', name='条件股', concept=concept, structure=structure,
                 action_eligible=True, risk_class='normal', reasoning='同日结构通过',
                 excess5=3, peer_text='同伴股', objections=[], holders='未失守昨日低点则偏持有',
                 primary_trigger='回踩后第一根5分钟线收回区间上沿', primary_exit='一根5分钟线失守昨日低点处理可卖旧仓',
                 soft_factors=['同伴只作参考'])
    peer = dict(stock, code='sz000002', name='同伴股', action_eligible=False, objections=['空间不足'])
    risk = dict(stock, code='sz000003', name='事件股', action_eligible=False,
                risk_class='event', risk_note='公告事件，暂停新增', holders='事件风险优先')
    def bond(code, name, premium, heat=False, blocked=False):
        return dict(code=code,name=name,stock_name='条件股',concept=concept,structure=structure,
                    tier=3 if blocked else 1, eligible_for_confirmation=not blocked,overheated=heat,
                    minute={'ready':True},premium=premium,amount_yi=1000 if heat else 5,
                    r1=20 if heat else -2,stock_reference=11,reasoning='同日股债表现',
                    entry='等回踩',exit='跌破回踩低点退出',primary_trigger='第一根5分钟线收回VWAP',
                    primary_exit='跌破回踩低点退出',blockers=['高溢价'] if blocked else [])
    core = {'code':stock['code'],'name':stock['name']}
    companion = {'code':peer['code'],'name':peer['name']}
    sector = dict(name='测试方向',count=2,priority=1,continuation_count=0,repeat_count=0,
                  core=core,companion=companion,thesis='两只首板样本',upgrade='同伴共同转强',failure='同伴转弱')
    plan = dict(ready=True,default_scenario='weak',report_date='2026-11-25',target_date='2026-11-26',
                stocks=[stock,peer,risk],bonds=[bond('123002','大涨债',80,True),bond('123001','修复债',20),bond('123003','高溢价债',600,blocked=True)],
                sectors=[sector],indices=[],scenarios=[{'id':'weak','check':'指数继续弱'},{'id':'repair','check':'指数修复'}])
    report = {'environment':{'up':500,'down':4500,'breadth':.1}}
    return plan, report


def test_weak_market_keeps_candidates_but_does_not_claim_confirmed_entries():
    plan, report = fixture()
    result = build_decision(plan, report)
    assert result['new_stock_watch_count'] == 1
    assert result['confirmed_entry_count'] == 0
    assert result['conditional_stock_count'] == 1
    assert all(row['action_now'] is False for row in result['stock_rows'] + result['bond_rows'])
    assert '主信号出现可试探' in result['stock_rows'][0]['verdict']
    assert result['stock_rows'][0]['trigger'] == plan['stocks'][0]['primary_trigger']
    assert '事件股' in [s['name'] for s in result['excluded']]
    assert '事件股' not in [s['name'] for s in result['stock_rows']]


def test_large_rally_and_high_premium_cannot_win_first_place_by_turnover():
    plan, report = fixture()
    result = build_decision(plan, report)
    assert result['bond_rows'][0]['name'] == '修复债'
    assert result['bond_rows'][1]['role'] == '大涨后降级'
    assert '不追首波' in result['bond_rows'][1]['verdict']
    assert '高溢价债' in [s['name'] for s in result['excluded']]
    assert '高溢价债' not in [s['name'] for s in result['bond_rows']]
    plan['bonds'][1]['minute']['ready'] = False
    result = build_decision(plan, report)
    assert all(b['role'] != '第一观察' for b in result['bond_rows'])


def test_missing_environment_cancels_action_conclusions_even_if_structures_pass():
    plan, report = fixture()
    plan['ready'] = False
    result = build_decision(plan, report)
    assert result['new_stock_watch_count'] == 0
    assert '证据不足' in result['headline']
    assert all('待补' in s['verdict'] for s in result['stock_rows'] + result['bond_rows'])
    assert '暂停日内参与' in result['summary_rows'][2]['text']


def test_same_conclusions_render_in_main_and_detail_with_safe_names():
    plan, report = fixture()
    result = build_decision(plan, report)
    result['stock_rows'][0]['name'] = '<script>unsafe</script>'
    detail = render_decision(result)
    main = render_decision(result, compact=True, href='child.html')
    for html in (detail, main):
        assert '\r' not in html
        assert '<script>unsafe</script>' not in html
        assert '&lt;script&gt;unsafe' in html
        assert '修复债' in html and '大涨后降级' in html
        assert '概念与归类依据' in html
        assert '一个主触发' in html and '一个退出条件' in html
        assert '参考项 · 不必同时满足' in html
    assert 'data-plan-stock="sz000001"' in detail
    assert 'href="child.html#decision-sheet"' in main


def test_strong_scenario_is_still_pending_and_no_candidate_is_not_filled_with_risk():
    plan, report = fixture()
    plan['default_scenario'] = 'strong'
    for stock in plan['stocks']:
        stock['action_eligible'] = False
    result = build_decision(plan, report)
    assert result['confirmed_entry_count'] == 0
    assert result['conditional_stock_count'] == 0
    assert not any(s['role'] == '主信号候选' for s in result['stock_rows'])
    assert '暂无通过静态结构筛选' in result['summary_rows'][1]['text']


def test_repeated_limit_ups_are_not_a_fresh_first_board_cluster():
    from crowding_tomorrow import sector_plans
    stocks = [dict(code='sz000001',name='甲',amount_yi=2,price_as_of='2026-11-25'),
              dict(code='sz000002',name='乙',amount_yi=1,price_as_of='2026-11-25')]
    members = [dict(code=s['code'],name=s['name'],height_text=height) for s,height in zip(stocks,['4天3板','7天5板'])]
    rows = sector_plans(dict(report_date='2026-11-25',stocks=stocks,sectors=[{'name':'算力','members':members}]))
    assert rows[0]['continuation_count'] == 0
    assert rows[0]['repeat_count'] == 2
    assert rows[0]['stage'] == '反复活跃，连板梯队尚未形成'
    assert '均未形成' not in rows[0]['thesis']
