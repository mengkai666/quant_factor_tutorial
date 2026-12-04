"""Behavior checks for dated news, dynamic families and report integration (offline)."""
from datetime import datetime
from types import SimpleNamespace
import json

import pandas as pd
import pytest

from hot_theme_sources import CN, classify_watch, collect_evidence, fetch_watch, _write
from hot_theme_research import (discover_families, evaluate_families, explicit_families,
                                render_evidence, rotation_rows)


DAY = '2026-11-27'
NOW = datetime(2026, 11, 27, 22, tzinfo=CN)


def article(title='“福”字辈活跃', day=DAY, ident=1, content='福星股份、福达股份涨停。'):
    return dict(id=ident, title=title, content=content, date=day,
                published_at=day + 'T14:00:00+08:00', kind=classify_watch(title, content),
                url=f'https://www.cls.cn/detail/{ident}', stocks=[], plates=[])


def evidence(items=()):
    return dict(schema=1, target_date=DAY, observed_at=NOW.isoformat(), sources={
        'watch': dict(available=True, value=dict(items=list(items), status='完整窗口'))})


def universe():
    return [dict(code=f'{i:06}', name=name) for i, name in enumerate(
        ['福星股份', '福达股份', '福安药业', '福莱新材'] + [f'样本{n}' for n in range(36)], 1)]


def quote(code, pct=10, day=DAY):
    return dict(code=code, name='福' + code, price=11, prev_close=10, open=10,
                high=11, low=10, pct_chg=pct, amount_wan=10000, amplitude=10,
                turnover=2, quote_date=day)


@pytest.mark.parametrize('title', ['人气板块及个股点评', '午评：题材轮动', '11月27日连板股分析', '11月27日涨停分析'])
def test_editorial_watch_selection(title):
    assert classify_watch(title, '正文') == '点评复盘'


def test_news_is_not_user_comments_or_unqualified_family_evidence():
    assert classify_watch('芯片板块走强', '正文') == '盘面快讯'
    assert explicit_families('光模块与光伏板块走强') == []
    assert ('福',) in explicit_families('“福”字辈走强')
    assert ('光', '阳') in explicit_families('“阳/光”字辈走强')


def test_new_family_discovered_without_fixed_dictionary():
    found = discover_families(universe(), ['000001', '000002'], evidence([article()]))
    assert found[0]['terms'] == ['福']
    assert found[0]['origin'] == '财联社明确提及'
    assert len(found[0]['members']) == 4


def test_algorithm_candidate_needs_population_baseline_and_is_not_news_confirmed():
    candidates = discover_families(universe(), ['000001', '000002', '000003'], evidence())
    assert candidates[0]['terms'] == ['福']
    result = evaluate_families(candidates, {f'{i:06}': quote(f'{i:06}') for i in range(1, 5)}, evidence())
    assert result[0]['status_badge'] == '统计候选 · 行情活跃'
    assert '未获财联社' in result[0]['feature']
    assert discover_families(universe(), [r['code'] for r in universe()], evidence()) == []


def test_partial_quotes_do_not_confirm_family_and_no_forced_three():
    ev = evidence([article()])
    candidates = discover_families(universe(), ['000001', '000002'], ev)
    lines = evaluate_families(candidates, {'000001': quote('000001')}, ev)
    assert len(lines) == 1
    assert lines[0]['status_badge'] == '待行情验证'
    assert lines[0]['coverage'] == .25
    assert '1/4' in lines[0]['leader_desc']


def test_day_topic_terms_do_not_become_statistical_name_families():
    ev = evidence()
    ev['sources']['kpl'] = dict(available=True, value=dict(plates=[dict(plate_name='福', stocks=[])]))
    assert discover_families(universe(), ['000001', '000002', '000003'], ev) == []


def test_old_news_is_labeled_as_background_not_today_confirmation():
    ev = evidence([article(day='2026-11-26')])
    candidates = discover_families(universe(), ['000001', '000002'], ev)
    rows = evaluate_families(candidates, {f'{i:06}': quote(f'{i:06}') for i in range(1, 5)}, ev)
    assert '新闻提及 · 行情共振' not in rows[0]['status_badge']
    assert '近期背景' in render_evidence(ev)


def raw_row(ident, when, title='人气板块及个股点评'):
    return dict(id=ident, ctime=int(datetime.fromisoformat(when).timestamp()),
                title=title, content='<b>正文</b>', stock_list=None, plate_list=None)


class FeedSession:
    def __init__(self, pages):
        self.pages = iter(pages)
        self.params = []

    def get(self, url, params, timeout):
        self.params.append(params)
        response = next(self.pages)
        if isinstance(response, Exception):
            raise response
        return SimpleNamespace(raise_for_status=lambda: None, json=lambda: response)


def test_watch_paginates_deduplicates_and_excludes_future_and_old_rows():
    latest = raw_row(1, '2026-11-27T15:00:00+08:00')
    session = FeedSession([
        dict(code=0, data=dict(roll_data=[latest, raw_row(2, '2026-11-27T23:00:00+08:00')])),
        dict(code=0, data=dict(roll_data=[latest, raw_row(3, '2026-11-27T09:00:00+08:00'),
                                       raw_row(4, '2026-11-26T23:59:59+08:00')]))])
    result = fetch_watch(DAY, client=SimpleNamespace(session=session), lookback_days=1, now=NOW)
    assert [r['id'] for r in result['items']] == [1, 3]
    assert result['complete'] is True
    assert session.params[0]['category'] == 'watch'
    assert int(session.params[1]['last_time']) < int(session.params[0]['last_time'])
    assert session.params[0]['sign'] != session.params[1]['sign']
    assert result['items'][0]['content'] == '正文'


def test_watch_partial_failure_is_visible():
    session = FeedSession([dict(code=0, data=dict(roll_data=[raw_row(1, '2026-11-27T15:00:00+08:00')])),
                           RuntimeError('offline')])
    result = fetch_watch(DAY, client=SimpleNamespace(session=session), now=NOW)
    assert len(result['items']) == 1
    assert result['status'] == '部分覆盖'
    assert 'offline' in result['error']


def test_failed_refresh_preserves_same_day_good_evidence(tmp_path):
    path = tmp_path / 'hot_theme_evidence' / f'{DAY}.json'
    old = evidence([article()])
    _write(path, old)
    result = collect_evidence(DAY, tmp_path, refresh=True, now=NOW,
                              fetchers={'watch': lambda: {'items': [], 'error': 'offline'}})
    assert result['sources']['watch']['value']['items'][0]['id'] == 1
    assert result['sources']['watch']['refresh_error']


def test_partial_refresh_keeps_previously_collected_articles(tmp_path):
    old = evidence([article(ident=1)])
    old['sources']['watch']['value']['complete'] = True
    _write(tmp_path / 'hot_theme_evidence' / f'{DAY}.json', old)
    result = collect_evidence(DAY, tmp_path, refresh=True, now=NOW, fetchers={
        'watch': lambda: {'items': [article(ident=2)], 'complete': False, 'error': 'timeout'}})
    value = result['sources']['watch']['value']
    assert {a['id'] for a in value['items']} == {1, 2}
    assert value['complete'] is True
    assert '部分更新' in value['status']
    assert 'timeout' in render_evidence(result)


def test_history_does_not_fetch_live_heat_or_accept_wrong_kpl_day(tmp_path):
    def must_not_call():
        pytest.fail('live heat called for history')
    result = collect_evidence('2026-11-26', tmp_path, now=NOW, fetchers={
        'heat1': must_not_call,
        'kpl': lambda: {'date': DAY, 'plates': [{'plate_name': '芯片'}]},
        'anchors': lambda: [{'time': DAY + ' 10:00:00', 'name': '芯片'}]})
    assert result['sources']['heat1']['available'] is False
    assert result['sources']['kpl']['available'] is False
    assert result['sources']['anchors']['value'] == []


def test_cache_for_another_date_is_not_used(tmp_path):
    wrong = evidence([article()])
    wrong['target_date'] = '2026-11-26'
    _write(tmp_path / 'hot_theme_evidence' / f'{DAY}.json', wrong)
    result = collect_evidence(DAY, tmp_path, now=NOW, fetchers={'watch': lambda: {'items': []}})
    assert result['sources']['watch']['available'] is False


def test_period_rankings_are_not_daily_rank_change_and_escape_titles():
    ev = evidence([article(title='<script>alert(1)</script>点评')])
    ev['sources'].update({
        'heat1': {'available': True, 'value': [{'plate_code': 'c1', 'plate_name': '芯片', 'change': '+3%'}]},
        'heat5': {'available': True, 'value': [{'plate_code': 'c1', 'plate_name': '芯片', 'change': '+8%'}]}})
    assert rotation_rows(ev)[0]['state'] == '今日与5日均居前'
    rendered = render_evidence(ev)
    assert '<script>' not in rendered
    assert '不同周期名次' in rendered


def test_report_filters_wrong_quote_day_and_excludes_down_pool(tmp_path, monkeypatch):
    import hot_theme_tracker as tracker
    pd.DataFrame(universe()).assign(industry='测试').to_csv(tmp_path / 'master.csv', index=False)
    pd.DataFrame([
        {'日期': 20261127, '类型': 'ZT', '代码': '000001', '连板数': 3},
        {'日期': 20261127, '类型': 'DT', '代码': '000002', '连板数': 9},
    ]).to_csv(tmp_path / 'limits.csv', index=False)
    monkeypatch.setattr(tracker, 'DATA_DIR', str(tmp_path))
    monkeypatch.setattr(tracker, 'SECURITY_MASTER_CACHE', str(tmp_path / 'master.csv'))
    monkeypatch.setattr(tracker, 'ZT_CACHE_FILE', str(tmp_path / 'limits.csv'))
    ev = evidence([article()])
    monkeypatch.setattr(tracker, 'collect_evidence', lambda *a, **k: ev)
    monkeypatch.setattr(tracker, 'fetch_realtime_quotes', lambda codes: {
        c: quote(c, day='2026-11-28' if c == '000002' else DAY) for c in codes})
    result = tracker.get_hot_themes_and_stocks_data(DAY)
    assert '000002' not in result['quotes']
    assert result['focus_stocks'][0]['code'] == '000001'
    assert '3连板' in result['focus_stocks'][0]['role']
    rendered = tracker.render_hot_theme_section(result)
    assert '焦点个股结论' in rendered
    assert '3连板' in rendered
    assert '7.6%' not in rendered
    assert '每日纯动态运算' not in rendered


def test_kpl_reasons_retained_in_data_but_long_excerpts_not_rendered(tmp_path, monkeypatch):
    import hot_theme_tracker as tracker
    pd.DataFrame(universe()).assign(industry='测试').to_csv(tmp_path / 'master.csv', index=False)
    pd.DataFrame([{'日期': 20261127, '类型': 'ZT', '代码': '000001', '连板数': 2}]).to_csv(tmp_path / 'limits.csv', index=False)
    monkeypatch.setattr(tracker, 'DATA_DIR', str(tmp_path))
    monkeypatch.setattr(tracker, 'SECURITY_MASTER_CACHE', str(tmp_path / 'master.csv'))
    monkeypatch.setattr(tracker, 'ZT_CACHE_FILE', str(tmp_path / 'limits.csv'))
    ev = evidence([article(title='芯片板块点评')])
    ev['sources']['kpl'] = dict(available=True, observed_at='2026-01-01T12:00:00+08:00', value=dict(date=DAY, plates=[
        dict(plate_code='k1', plate_name='芯片', stock_count=1, stocks=[
            dict(code='000001', name='福星股份', tags='芯片', core_concept='光刻机', reason_text='供应商逐股原因')])]))
    monkeypatch.setattr(tracker, 'collect_evidence', lambda *a, **k: ev)
    monkeypatch.setattr(tracker, 'fetch_realtime_quotes', lambda codes: {c: quote(c) for c in codes})
    result = tracker.get_hot_themes_and_stocks_data(DAY)
    assert result['breakout_themes'][0]['evidence'][0]['title'] == '芯片板块点评'
    assert result['breakout_themes'][0]['kpl_reasons'][0]['reason'] == '供应商逐股原因'
    assert '供应商逐股原因' not in tracker.render_hot_theme_section(result)


def test_report_patch_preserves_other_sections_and_directory_anchor(tmp_path, monkeypatch):
    import hot_theme_tracker as tracker
    report = tmp_path / 'output' / '主线强度追踪.html'
    report.parent.mkdir()
    before = '<header>keep me</header>'
    after = '<footer>also keep</footer>'
    old = f'<section class="hot-theme-section"><h2 id="sec-8">old</h2>数据基准日: <b>{DAY}</b></section>'
    report.write_text(before + old + after, encoding='utf-8')
    monkeypatch.setattr(tracker, '_HERE', tmp_path / 'src')
    monkeypatch.setattr(tracker, 'build_hot_theme_section', lambda *a, **k: '\n<section class="hot-theme-section"><h2 class="title">new</h2></section>\n')
    assert tracker.update_main_report_and_site(DAY)
    result = report.read_text(encoding='utf-8')
    assert result.startswith(before) and result.endswith(after)
    assert '<h2 id="sec-8"' in result
    assert result == before + '<section class="hot-theme-section"><h2 id="sec-8" class="title">new</h2></section>' + after


def test_report_patch_failure_and_wrong_day_do_not_overwrite(tmp_path, monkeypatch):
    import hot_theme_tracker as tracker
    report = tmp_path / 'output' / '主线强度追踪.html'
    report.parent.mkdir()
    old = f'<section class="hot-theme-section">数据基准日: <b>{DAY}</b></section>'
    report.write_text(old, encoding='utf-8')
    monkeypatch.setattr(tracker, '_HERE', tmp_path / 'src')
    monkeypatch.setattr(tracker, 'build_hot_theme_section', lambda *a, **k: '<div>error</div>')
    assert not tracker.update_main_report_and_site(DAY)
    monkeypatch.setattr(tracker, 'build_hot_theme_section', lambda *a, **k: '<section class="hot-theme-section"><h2>new</h2></section>')
    assert not tracker.update_main_report_and_site('2026-11-26')
    assert report.read_text(encoding='utf-8') == old
