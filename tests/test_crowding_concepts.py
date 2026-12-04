from crowding_concepts import build_concepts, refined_sectors
from crowding_tomorrow import build_tomorrow_plan
from crowding_concept_view import render_catalogue


DAY = '2026-11-25'


def fixture():
    stocks = [dict(code='sz301059', name='金三江', price_as_of=DAY, amount_yi=2, r1=-3),
              dict(code='sh688300', name='联瑞新材', price_as_of=DAY, amount_yi=3, r1=1),
              dict(code='sh603324', name='盛剑科技', price_as_of=DAY, amount_yi=4, r1=10)]
    profiles = {s['code']: dict(code=s['code'], business=b, observed_at=DAY, url='https://example.com/profile',
                               published_at=None) for s,b in zip(stocks, ['沉淀法二氧化硅', '电子填料', '半导体工艺废气治理'])}
    row = ['603324', '盛剑科技', 0, '', 10, 0, 0, 1, 0, '首板', 1, '光刻胶', 0, 0, 0, 0,
           '光刻胶', '公司不包括光刻胶产品，主要为剥离液配套清洗试剂。']
    report = dict(report_date=DAY, stocks=stocks, bonds=[], sectors=[], source_ok=False,
                  environment=dict(indices=[], breadth=None))
    evidence = dict(fetched_at=DAY, business_profiles=profiles,
                    market_raw=dict(date=DAY, errcode='0', list=[dict(ZSName='芯片', StockList=[row])]))
    return report, evidence


def test_market_label_does_not_override_negative_business_evidence():
    report, evidence = fixture()
    concepts = build_concepts(report, evidence)
    c = concepts['sh603324']
    assert c['primary'] == '光刻胶配套清洗材料'
    assert c['trading']['core'] == '光刻胶'
    assert '不包括' in c['boundaries'][0]
    assert c['current_driver']
    assert refined_sectors(report, concepts)[0]['name'] == '半导体材料'


def test_same_silica_word_does_not_merge_unrelated_end_markets():
    report, evidence = fixture()
    c = build_concepts(report, evidence)
    assert c['sz301059']['group'] == '二氧化硅材料'
    assert c['sh688300']['group'] == '半导体材料'
    assert c['sz301059']['peer_codes'] == []
    assert 'sh603324' in c['sh688300']['peer_codes']
    assert not c['sh688300']['current_driver']


def test_future_and_stale_observations_cannot_become_current_evidence():
    report, evidence = fixture()
    evidence['fetched_at'] = '2026-11-26'
    for p in evidence['business_profiles'].values():
        p['observed_at'] = '2026-11-26'
    c = build_concepts(report, evidence, registry={})
    assert all(not x['available'] for x in c.values())
    evidence['fetched_at'] = DAY
    evidence['market_raw']['date'] = '2026-11-24'
    for p in evidence['business_profiles'].values():
        p['observed_at'] = '2025-01-01'
    assert all(not x['available'] for x in build_concepts(report, evidence, registry={}).values())
    # Reviewed knowledge acquired later is not backfilled into historical reports.
    report['report_date'] = '2026-11-24'
    assert all(not x['available'] for x in build_concepts(report, evidence).values())


def test_profile_must_match_exact_stock_identifier():
    report, evidence = fixture()
    evidence['market_raw'] = {}
    evidence['business_profiles']['sz301059']['code'] = 'sh688300'
    c = build_concepts(report, evidence, registry={})
    assert not c['sz301059']['available']


def test_bond_inherits_exact_underlying_and_keeps_trading_risk():
    report, evidence = fixture()
    report['bonds'] = [dict(code='123273', name='三江转债', stock_code='sz301059', stock_name='金三江',
                            premium=600, stock_r1=-3, terms_status='待核')]
    p = build_tomorrow_plan(report, evidence, [DAY, '2026-11-26'])
    b = p['bonds'][0]
    assert b['concept']['group'] == '二氧化硅材料'
    assert '金三江' in b['concept']['inheritance']
    assert not b['eligible_for_confirmation']
    assert '高溢价' in b['concept']['bond_readthrough']
    assert p['concept_coverage']['covered'] == 3
    assert p['concept_coverage']['current_drivers'] == 1


def test_no_current_driver_is_inferred_from_business_only():
    report, evidence = fixture()
    evidence['market_raw'] = {}
    p = build_tomorrow_plan(report, evidence, [DAY, '2026-11-26'])
    assert p['sectors'] == []
    assert all(not s['action_eligible'] for s in p['stocks'])


def test_catalogue_escapes_source_labels():
    p = dict(concept_groups=[dict(name='<img onerror=bad()>', stocks=[], bonds=[])])
    html = render_catalogue(p)
    assert '<img onerror' not in html
    assert '&lt;img' in html


def test_malformed_or_empty_vendor_reason_is_not_evidence():
    report, evidence = fixture()
    evidence['market_raw']['list'][0]['StockList'][0][17] = None
    c = build_concepts(report, evidence)
    assert not c['sh603324']['current_driver']
    assert c['sh603324']['primary'] != '光刻胶'
