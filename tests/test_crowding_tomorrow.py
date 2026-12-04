from datetime import date, timedelta

import pytest

from crowding_tomorrow import (bond_plan, build_tomorrow_plan, minute_profile,
                              price_structure, sector_plans, stock_plan)
from crowding_tomorrow_view import render_plan


def history():
    dates = [(date(2026, 9, 1) + timedelta(days=i)).isoformat() for i in range(35)]
    bars = [dict(date=d, open=10+i*.05, high=10.4+i*.05, low=9.8+i*.05,
                 close=10.2+i*.05, volume=1000+i*2) for i, d in enumerate(dates)]
    return dates, bars


def stock_record():
    dates, bars = history()
    return dates, dict(code='sz002001', name='样本股', series=bars, themes=['样本板块'],
                       price=bars[-1]['close'], price_as_of=dates[-1], flags=[], vendor=[],
                       excess5=5.0, amount_yi=3.0, r1=1.0)


def test_reference_prices_ignore_future_bars_and_require_complete_sessions():
    dates, bars = history()
    good = price_structure(bars, dates, dates[-1])
    assert good['ready']
    assert good['stop_reference'] < good['zone_low'] <= good['zone_high'] <= good['close']
    assert good['first_resistance'] > good['close']
    future = dict(bars[-1], date='2099-01-01', high=9999)
    assert price_structure(bars+[future], dates+['2099-01-01'], dates[-1]) == good
    assert not price_structure(bars[:-5]+bars[-4:], dates, dates[-1])['ready']
    assert not price_structure(bars[:-1], dates, dates[-1])['ready']


def test_new_high_does_not_invent_overhead_price_or_profit_target():
    dates, bars = history()
    bars[-1].update(open=15.0, high=16.0, close=16.0, low=14.0)
    p = price_structure(bars, dates, dates[-1])
    assert p['first_resistance'] is None
    assert p['reference_rr'] is None


def test_extended_structure_and_inconsistent_quote_do_not_enable_new_positions():
    dates, stock = stock_record()
    stock['series'][-1].update(open=15, high=16, close=16, low=14)
    stock['price'] = 16
    p = stock_plan(stock, dates, dates[-1], {})
    assert not p['action_eligible']
    assert '不能计算' in p['flat']
    stock['price'] = 10
    p = stock_plan(stock, dates, dates[-1], {})
    assert not p['structure']['ready']
    assert p['priority'] == 4


@pytest.mark.parametrize('flags,kind', [(['公告已确认'], 'event'), (['潜在压异动观察'], 'near')])
def test_event_and_near_threshold_do_not_become_new_position_candidates(flags, kind):
    dates, stock = stock_record()
    stock['flags'] = flags
    p = stock_plan(stock, dates, dates[-1], {})
    assert not p['action_eligible']
    assert p['risk_class'] == kind
    assert '不列主动新仓' in p['flat']
    assert p['signal_status'] == '明日尚未发生'
    assert p['conditions'] == []
    assert '当日新增股票不能假设当日止损' in p['execution_note']


@pytest.mark.parametrize('unknown_upside', [False, True])
def test_missing_peer_and_low_or_unknown_rr_are_only_reference_factors(unknown_upside):
    dates, stock = stock_record()
    if unknown_upside:
        stock['series'][-1].update(open=11.8, high=12.2, close=12.2, low=11.5)
        stock['price'] = 12.2
    sector = dict(priority=1, core={'code': stock['code'], 'name': stock['name']}, companion=None)
    p = stock_plan(stock, dates, dates[-1], {'样本板块': sector})
    assert p['structure']['reference_rr'] is None if unknown_upside else p['structure']['reference_rr'] < 2
    assert p['action_eligible']
    assert p['conditions'] == [p['primary_trigger']]
    assert '第一根5分钟线' in p['primary_trigger']
    assert all(term not in p['primary_trigger'] for term in ('指数', '同伴', '2:1', '15分钟', '两根'))
    assert '暂无同日同伴' in p['soft_factors'][0]
    assert not p['objections']
    assert p['signal_status'] == '明日尚未发生'


def test_missing_concept_clears_entry_instructions():
    dates, stock = stock_record()
    report = dict(report_date=dates[-1], stocks=[stock], bonds=[], sectors=[], source_ok=False,
                  environment=dict(indices=[], breadth=None))
    plan = build_tomorrow_plan(report, {}, dates + ['2026-10-06'])
    result = plan['stocks'][0]
    assert not result['concept']['available']
    assert not result['action_eligible']
    assert result['conditions'] == []
    assert '本轮不安排新增' in result['primary_trigger']
    assert result['flat'] == result['primary_trigger']


def test_sector_excludes_misc_and_selects_named_peer_without_duplicate():
    stocks = [dict(code='sz002001', name='甲', amount_yi=5, price_as_of='2026-11-25', excess5=5),
              dict(code='sz002002', name='乙', amount_yi=10, price_as_of='2026-11-25', excess5=4)]
    members = [dict(code=s['code'], name=s['name'], height_text='3连板' if i == 0 else '首板') for i,s in enumerate(stocks)]
    report = dict(report_date='2026-11-25', stocks=stocks,
                  sectors=[dict(name='工业', members=members), dict(name='其他', members=members)])
    plans = sector_plans(report)
    assert plans[0]['core']['name'] == '甲'
    assert plans[0]['companion']['name'] == '乙'
    assert plans[1]['priority'] == 3


def bond_fixture():
    dates, stock = stock_record()
    _, bars = history()
    evidence = dict(bond_daily={'sz123001': {'rows': bars}},
                    bond_quotes={'sz123001': dict(date=dates[-1], price=bars[-1]['close'], change_pct=2, amount_yi=1)},
                    bond_terms={'rows': [dict(bond_id='123001', maturity_dt='2030-01-01')]})
    bond = dict(code='123001', name='样本转债', stock_code=stock['code'], stock_name=stock['name'],
                price=bars[-1]['close'], premium=20, stock_r1=1, terms_as_of=dates[-1],
                bond_as_of=dates[-1], stock_as_of=dates[-1], terms_status='未见已公告赎回标记')
    return dates, stock, evidence, bond


@pytest.mark.parametrize('reason', ['premium', 'redemption', 'stale', 'stock_event', 'missing_premium', 'missing_change'])
def test_bond_high_activity_cannot_override_risk_exclusions(reason):
    dates, stock, evidence, bond = bond_fixture()
    if reason == 'premium':
        bond['premium'] = 600
    elif reason == 'redemption':
        evidence['bond_terms']['rows'][0]['delist_dt'] = '2026-10-06'
    elif reason == 'stale':
        bond['bond_as_of'] = '2026-09-01'
    elif reason == 'missing_premium':
        bond['premium'] = None
    elif reason == 'missing_change':
        evidence['bond_quotes']['sz123001'].pop('change_pct')
    else:
        stock['flags'] = ['公告已确认']
    p = bond_plan(bond, stock, evidence, dates, dates[-1], '2026-10-06')
    assert p['tier'] == 3
    assert not p['eligible_for_confirmation']
    assert p['blockers']
    assert '本轮不安排' in p['entry']


def test_stock_strong_bond_weak_requires_bond_confirmation_and_intraday_exit():
    dates, stock, evidence, bond = bond_fixture()
    evidence['bond_quotes']['sz123001']['change_pct'] = -2
    p = bond_plan(bond, stock, evidence, dates, dates[-1], '2026-10-06')
    assert p['relation'] == '股强债弱，等待债端确认'
    assert '不能仅凭正股上涨买债' in p['entry']
    assert '14:50' in p['cutoff']
    assert '第一根5分钟线' in p['primary_trigger']
    assert p['primary_exit'] == p['exit']
    assert all(term not in p['primary_trigger'] for term in ('正股', '指数', '同伴', '15分钟'))
    assert p['signal_status'] == '明日日内触发待发生'


def test_minute_context_cannot_use_future_or_incomplete_session():
    assert not minute_profile([dict(date='2099-01-01', timestamp='2099-01-01 15:00:00')], '2026-11-25')['ready']


def test_target_uses_trading_calendar_and_missing_environment_does_not_enable_actions():
    report = dict(report_date='2026-11-27', stocks=[], bonds=[], sectors=[], source_ok=False,
                  environment=dict(indices=[], breadth=None))
    p = build_tomorrow_plan(report, {}, ['2026-11-27', '2026-11-30'])
    assert p['target_date'] == '2026-11-30'
    assert p['ready'] is False
    assert p['default_scenario'] == 'weak'
    p['headline'] = '<script>alert(1)</script>'
    html = render_plan(p)
    assert '<script>alert(1)</script>' not in html
    assert '&lt;script&gt;' in html
    assert p['execution_policy']['signal_confirmation_bars'] == 1
    assert not any(p['execution_policy'][k] for k in ('index_is_entry_gate', 'peers_are_entry_gate', 'rr_is_entry_gate'))
    assert p['decision']['confirmed_entry_count'] == 0
