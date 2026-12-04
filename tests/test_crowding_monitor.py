import json
from datetime import date, timedelta

import pytest

from crowding_monitor import (build_report, embed_document, previous_tick,
                             supplier_horizon, tail_pattern, window_metrics)
from crowding_monitor_view import render_document


def paths(n=40):
    dates = [(date(2026, 8, 1) + timedelta(days=i)).isoformat() for i in range(n)]
    stock = [dict(date=d, close=10.0) for d in dates]
    index = [dict(date=d, close=100.0) for d in dates]
    return dates, stock, index


def test_index_drop_lowers_limit_and_inclusive_boundary():
    dates, stock, index = paths()
    flat = window_metrics(stock, index, dates, dates[-1], next_session=True)
    down = window_metrics(stock, index, dates, dates[-1], next_session=True, index_move=-2)
    assert flat[0]['trigger_price'] == pytest.approx(20)
    assert down[0]['trigger_price'] == pytest.approx(19.8)
    assert previous_tick(20) == 19.99
    assert previous_tick(20.005) == 20


def test_next_day_rolls_earliest_base_and_preserves_30_day_channel():
    dates, stock, index = paths()
    stock[-11]['close'] = 5
    today = window_metrics(stock, index, dates, dates[-1])
    tomorrow = window_metrics(stock, index, dates, dates[-1], next_session=True)
    assert today[0]['trigger_price'] == 10
    assert tomorrow[0]['trigger_price'] == 20
    assert tomorrow[1]['trigger_price'] == 15


def test_missing_calendar_session_blocks_window_not_compressed():
    dates, stock, index = paths()
    stock.pop(-6)
    assert all(r['status'] == 'missing' for r in window_metrics(stock, index, dates, dates[-1]))


def test_future_rows_do_not_change_historical_result():
    dates, stock, index = paths()
    day = dates[-1]
    before = window_metrics(stock, index, dates, day)
    stock.append(dict(date='2099-01-01', close=10000))
    index.append(dict(date='2099-01-01', close=1))
    assert window_metrics(stock, index, dates + ['2099-01-01'], day) == before


def test_supplier_today_next_basis_are_inferred_from_prices_not_marker():
    q = dict(date='2026-11-25', preclose=10, price=11)
    assert supplier_horizon(dict(required_change_pct=20, trigger_price=12, state_mark=99), q, q['date']) == 'today'
    assert supplier_horizon(dict(required_change_pct=10, trigger_price=12.1, state_mark=99), q, q['date']) == 'next'
    assert supplier_horizon(dict(required_change_pct=20, trigger_price=12), q, '2026-11-24') == 'unknown'
    assert supplier_horizon(dict(required_change_pct=20, trigger_price=12), dict(q, price=10), q['date']) == 'unknown'


def minutes(day, prices):
    return [dict(date=day, timestamp=f'{day} {time}:00', close=price) for time, price in zip(
        ['14:30', '14:35', '14:40', '14:45', '14:50', '14:55', '15:00'], prices)]


def test_tail_retreat_can_still_cross_but_does_not_prove_intent():
    dates, stock, index = paths()
    sm = minutes(dates[-1], [20.2, 20.3, 20.2, 20.1, 20.2, 20.1, 20.01])
    im = minutes(dates[-1], [100]*7)
    r = tail_pattern(stock, index, sm, im, dates, dates[-1])
    assert r['status'] == 'failed'
    assert '不证明主观控价' in r['note']
    assert tail_pattern(stock, index, sm[:-1], im, dates, dates[-1])['status'] == 'missing'


def test_index_fall_can_cross_even_if_stock_does_not_rise():
    dates, stock, index = paths()
    sm = minutes(dates[-1], [19.9]*7)
    im = minutes(dates[-1], [100, 100, 99.9, 99.5, 99.2, 99, 98])
    r = tail_pattern(stock, index, sm, im, dates, dates[-1])
    assert r['status'] == 'crossed'
    assert r['price_change_pct'] == 0
    assert r['threshold_change_pct'] < 0


def fixture_report(tmp_path, *, alert_day='2026-09-09', requested='2026-09-09', notices=None, evidence_update=None):
    dates, stock, index = paths()
    data = tmp_path / 'data'
    data.mkdir(exist_ok=True)
    (data / 'trading_calendar_cache.csv').write_text('trade_date\n'+'\n'.join(dates), encoding='utf-8')
    evidence = {'requested_date': requested, 'fetched_at': requested+'T16:00:00+08:00',
                'alerts': {'available': True, 'date': alert_day, 'alerts': [dict(code='002148', name='测试',
                    required_change_pct=10, trigger_price=11, status_text='未达到严重异动条件')]},
                'daily': {'sz002148': {'rows': stock}, 'sz399107': {'rows': index}},
                'quotes': {'sz002148': dict(date=dates[-1], price=10, preclose=9, limit_up=9.9)},
                'market_raw': {'date': dates[-1], 'errcode': '0', 'nums': {'SZJS': 10, 'XDJS': 90}, 'list': []}}
    evidence.update(evidence_update or {})
    return build_report(dates[-1], data_dir=data, output_dir=tmp_path, evidence=evidence, notices=notices or [])


def test_stale_alerts_do_not_become_current(tmp_path):
    r = fixture_report(tmp_path, alert_day='2026-09-08')
    assert not r['source_ok']
    assert r['source_count'] == 0
    assert not r['stocks'][0]['vendor']


def test_next_day_limit_is_derived_from_current_price_and_quote_limit(tmp_path):
    r = fixture_report(tmp_path)
    v = r['stocks'][0]['vendor'][0]
    assert v['horizon'] == 'next'
    assert v['limit_price'] == 11
    assert v['one_limit_can_cross'] is True
    assert v['gap_from_current_pct'] == pytest.approx(10)


def test_future_evidence_and_notices_are_excluded(tmp_path):
    r = fixture_report(tmp_path, requested='2026-09-10', notices=[dict(code='sz002148', name='测试',
        known_at='2026-09-10T08:00:00+08:00', event_date='2026-09-09', kind='issuer_serious')])
    assert not r['source_ok']
    assert not r['stocks']


def test_notice_survives_absence_from_supplier_list_and_price_decline(tmp_path):
    r = fixture_report(tmp_path, alert_day='2026-09-08', notices=[dict(code='sz002148', name='测试',
        known_at='2026-09-09T08:00:00+08:00', event_date='2026-09-08', kind='issuer_serious')])
    assert '公告已确认' in r['stocks'][0]['flags']
    assert r['execution_allowed'] is False


def test_prior_trigger_survives_supplier_disappearance_without_future_events(tmp_path):
    event = dict(code='sz002148', name='测试', event_date='2026-09-08',
                 observed_on='2026-09-08', kind='supplier_crossed', summary='供应商已触发')
    future = dict(event, code='sz002685', event_date='2026-09-10')
    (tmp_path / '主线抱团与异动监控_2026-09-08.json').write_text(
        json.dumps({'events': [event, future]}), encoding='utf-8')
    r = fixture_report(tmp_path, alert_day='2026-09-08')
    assert r['events'] == [event]
    assert r['stocks'][0]['event_history'] == [event]
    assert '历史异动持续跟踪' in r['stocks'][0]['flags']
    assert not any(s['code'] == future['code'] for s in r['stocks'])


@pytest.mark.parametrize('quote_day', ['2026-09-08', '2026-09-09', '2026-09-10'])
def test_bond_price_requires_same_day_and_terms_need_current_clock(tmp_path, quote_day):
    baseline = {'report_date': '2026-09-08', 'bonds': [dict(code='123001', name='测试转债',
        stock_code='002148', stock_name='测试', source_date='2026-09-08', close=999, premium_pct=900)]}
    (tmp_path / '主线抱团增强研究_2026-09-08.json').write_text(json.dumps(baseline), encoding='utf-8')
    changes = {'bond_quotes': {'sz123001': dict(code='sz123001', date=quote_day, price=120)},
               'bond_terms': {'retrieved_at': '2026-09-08T08:00:00+00:00',
                              'rows': [dict(bond_id='123001', convert_price='10')]}}
    stale = fixture_report(tmp_path, evidence_update=changes)['bonds'][0]
    assert stale['price'] == (120 if quote_day == '2026-09-09' else None)
    assert stale['premium'] is None
    assert stale['terms_as_of'] is None
    changes['bond_terms']['retrieved_at'] = '2026-09-08T16:00:00+00:00'  # Shanghai next day
    fresh = fixture_report(tmp_path, evidence_update=changes)['bonds'][0]
    if quote_day == '2026-09-09':
        assert fresh['premium'] == pytest.approx(20)
        assert fresh['bond_as_of'] == '2026-09-09'
    else:
        assert fresh['premium'] is None


def test_page_escapes_untrusted_script_closing_text(tmp_path):
    r = fixture_report(tmp_path)
    r['stocks'][0]['name'] = '</script><script>alert(1)</script>'
    html = render_document(r)
    assert '</script><script>alert(1)' not in html
    assert '\\u003c/script' in html
    assert '20日300%' in html


def test_embed_is_idempotent_and_preserves_other_report_content():
    html = '<body><p>original</p><a href="股债共振双飞天梯池_最新.html">🚀 股债共振天梯池</a><!-- baotuan-deep-analysis:start --><h2 id="sec-12">old</h2><!-- baotuan-deep-analysis:end --><!-- cb-stock-resonance-pool:start -->old cb<!-- cb-stock-resonance-pool:end --></body>'
    once = embed_document(html, '2026-11-25')
    assert embed_document(once, '2026-11-25') == once
    assert '<p>original</p>' in once and 'id="sec-12"' in once
    assert '<h2 id="sec-12">old</h2>' in once and 'old cb' in once
    assert once.count('crowding-monitor-entry:start') == 1
    assert '股债共振双飞天梯池_最新.html' in once
    assert once.index('crowding-monitor-entry:start') < once.index('baotuan-deep-analysis:start')
    assert '抱团与异动监控' in once
    next_day = embed_document(once, '2026-11-26')
    assert '主线抱团与异动监控_2026-11-25.html' not in next_day
    assert next_day.count('href="主线抱团与异动监控_2026-11-26.html"') == 1


def test_restore_missing_original_preserves_content_and_unique_anchors():
    original = '<!-- baotuan-deep-analysis:start --><section id="sec-baotuan-focus">原研究全文</section><!-- baotuan-deep-analysis:end -->'
    cb = '<!-- cb-stock-resonance-pool:start --><section id="sec-cb-stock-resonance">原股债表</section><!-- cb-stock-resonance-pool:end -->'
    sections = {'baotuan-deep-analysis': original, 'cb-stock-resonance-pool': cb}
    source = '<body><p>主线图表</p><span id="sec-baotuan-focus"></span><span id="sec-cb-stock-resonance"></span></body>'
    result = embed_document(source, '2026-11-25', saved_sections=sections)
    assert '<p>主线图表</p>' in result
    assert original in result and cb in result
    assert result.count('id="sec-baotuan-focus"') == 1
    assert result.count('id="sec-cb-stock-resonance"') == 1
    assert '查看原报告正文（主线内）' in result
    assert embed_document(result, '2026-11-25', saved_sections=sections) == result
    newer = result.replace('原研究全文', '已更新正文')
    assert '已更新正文' in embed_document(newer, '2026-11-26', saved_sections=sections)


@pytest.mark.parametrize('already_restored', [False, True])
def test_original_research_returns_between_dragon_and_ladder(already_restored):
    from crowding_embedded import render_original_links
    original = ('<!-- baotuan-deep-analysis:start --><section id="sec-baotuan-focus">原研究全文'
                '<!-- 【核心实战矩阵四】 转债 --><table><tr><td>原转债预案</td></tr></table>'
                '</section><!-- baotuan-deep-analysis:end -->')
    wrapped = '<!-- crowding-original-baotuan-deep-analysis:start -->历史日期' + original + '<!-- crowding-original-baotuan-deep-analysis:end -->'
    cb = '<!-- cb-stock-resonance-pool:start --><section id="sec-cb-stock-resonance">原股债表</section><!-- cb-stock-resonance-pool:end -->'
    source = ('<body><nav>主线天梯</nav><a class="dragon-teaser">龙头接替</a>\n'
              '<h2 class="section-title" id="sec-10">🪜 主线天梯 (全市场强势股)</h2><table>天梯数据</table>'
              '<p>其余主线内容</p>' + (wrapped + '\n' + cb if already_restored else '') + '</body>')
    sections = {'baotuan-deep-analysis': wrapped, 'cb-stock-resonance-pool': cb}
    result = embed_document(source, '2026-11-25', saved_sections=sections)
    assert result.index('龙头接替') < result.index('crowding-original-links:start')
    assert result.index('原研究全文') < result.index('原转债预案') < result.index('原股债表')
    assert result.index('原股债表') < result.index('crowding-monitor-entry:start') < result.index('<h2 class="section-title" id="sec-10">')
    assert result.count('id="sec-original-cb-plan"') == 1
    assert result.count('id="sec-baotuan-focus"') == 1
    assert 'href="#sec-original-cb-plan"' in result
    assert '<table>天梯数据</table><p>其余主线内容</p>' in result
    assert '历史日期' in result
    assert embed_document(result, '2026-11-25', saved_sections=sections) == result
    assert render_original_links('') == ''


def test_saved_research_dates_and_site_links(tmp_path):
    from crowding_embedded import render_saved_sections
    archive = tmp_path / 'crowding_monitor' / 'embedded_research.json'
    archive.parent.mkdir()
    archive.write_text(json.dumps({'main_report_date': '2026-11-20', 'sections': [{
        'key': 'baotuan-deep-analysis', 'section_date': '2026-11-23',
        'html': '<!-- baotuan-deep-analysis:start --><a href="抱团研究与明日预案.html">原全文</a><!-- baotuan-deep-analysis:end -->'
    }]}), encoding='utf-8')
    assert render_saved_sections('2026-11-20', output_dir=tmp_path) == {}
    restored = render_saved_sections('2026-11-25', output_dir=tmp_path, is_site=True, prefix='../')['baotuan-deep-analysis']
    assert '原正文标注日期：2026-11-23' in restored
    assert '原主报告日期：2026-11-20' in restored
    assert '历史留档' in restored
    assert 'href="../crowding_plan/latest.html"' in restored


def test_embed_existing_keeps_main_full_and_home_link_only(tmp_path):
    from crowding_monitor import embed_existing
    archive = tmp_path / 'crowding_monitor' / 'embedded_research.json'
    archive.parent.mkdir()
    archive.write_text(json.dumps({'main_report_date': '2026-11-20', 'sections': [{
        'key': 'baotuan-deep-analysis', 'section_date': '2026-11-23',
        'html': '<!-- baotuan-deep-analysis:start --><section id="sec-baotuan-focus">恢复正文</section><!-- baotuan-deep-analysis:end -->'
    }]}), encoding='utf-8')
    (tmp_path / '主线抱团与异动监控_2026-11-25.json').write_text('{"report_date":"2026-11-25"}', encoding='utf-8')
    (tmp_path / 'site').mkdir()
    for name in ['主线强度追踪.html', 'site/latest.html', 'site/index.html', 'index.html']:
        (tmp_path / name).write_text('<body><p>保留主线</p><div class="hero">入口</div></body>', encoding='utf-8')
    assert len(embed_existing('2026-11-25', output_dir=tmp_path)) == 4
    assert embed_existing('2026-11-25', output_dir=tmp_path) == []
    for name in ['主线强度追踪.html', 'site/latest.html']:
        assert '恢复正文' in (tmp_path / name).read_text(encoding='utf-8')
    for name in ['site/index.html', 'index.html']:
        body = (tmp_path / name).read_text(encoding='utf-8')
        assert '恢复正文' not in body
        assert '查看原报告正文（主线内）' in body


def test_same_day_report_gets_full_research_without_changing_old_archive(tmp_path):
    from crowding_monitor import embed_existing
    reports = tmp_path / 'site/reports'
    reports.mkdir(parents=True)
    (tmp_path / '主线抱团与异动监控_2026-11-25.json').write_text('{"report_date":"2026-11-25"}', encoding='utf-8')
    archive = tmp_path / 'crowding_monitor/embedded_research.json'
    archive.parent.mkdir()
    archive.write_text(json.dumps({'sections': [{'key': 'baotuan-deep-analysis', 'section_date': '2026-11-23',
        'html': '<!-- baotuan-deep-analysis:start --><section id="sec-baotuan-focus">原文</section><!-- baotuan-deep-analysis:end -->'}]}), encoding='utf-8')
    body = '<meta name="report-date" content="2026-11-25"><body><h2>主线天梯</h2></body>'
    dated, old = reports / '2026-11-25.html', reports / 'latest.html'
    dated.write_text(body, encoding='utf-8')
    older_body = body.replace('2026-11-25', '2026-11-10')
    old.write_text(older_body, encoding='utf-8')
    assert embed_existing('2026-11-25', output_dir=tmp_path) == [str(dated)]
    result = dated.read_text(encoding='utf-8')
    assert result.index('原文') < result.index('<h2>主线天梯')
    assert 'href="../crowding_monitor/2026-11-25.html"' in result
    assert old.read_text(encoding='utf-8') == older_body
    assert embed_existing('2026-11-25', output_dir=tmp_path) == []


def test_home_entry_is_before_latest_report_and_has_site_link():
    source = '<body><div class="hero">历史报告日期</div></body>'
    result = embed_document(source, '2026-11-25', is_site=True)
    assert result.index('sec-crowding-monitor') < result.index('class="hero"')
    assert 'href="crowding_monitor/2026-11-25.html"' in result
    assert embed_document(result, '2026-11-25', is_site=True) == result


@pytest.mark.parametrize('depth,prefix', [('reports', '../'), ('site', '')])
def test_published_link_points_to_frozen_date(depth, prefix):
    from publish_site import _rebase_main_nav_links
    source = '<a href="主线抱团与异动监控_2026-11-25.html">监控</a>'
    assert f'href="{prefix}crowding_monitor/2026-11-25.html"' in _rebase_main_nav_links(source, depth)
