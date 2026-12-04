"""News attribution must preserve event provenance, timing and uncertainty."""
from hot_theme_conclusions import build_conclusions, catalyst_candidates
from hot_theme_conclusion_view import render_section

DAY = '2026-11-27'


def article(title, body, ident=1, day=DAY):
    return dict(title=title, content=body, id=ident, date=day, published_at=day+'T09:30:00+08:00',
                url=f'https://www.cls.cn/detail/{ident}')


def topic(name='算力'):
    return dict(name=name, aliases=[name], related_names=[], stage='多日活跃', kpl_count=8,
                rotations=[], references=[])


def evidence(*items):
    return dict(target_date=DAY, sources=dict(watch=dict(available=True,value=dict(items=items))))


def test_price_only_headline_never_becomes_a_catalyst():
    ev=evidence(article('算力板块大涨','算力板块多股涨停，成交额提升。'))
    result=build_conclusions(dict(hot=[topic()]),ev)['briefs'][0]
    assert result['event'] is None
    assert '催化尚不明确' in result['conclusion']


def test_news_event_is_selected_instead_of_price_headline():
    ev=evidence(article('算力板块大涨','算力板块多股涨停。',1),
                article('算力板块走强','算力板块走强。消息面上，某省印发算力规划，鼓励使用国产芯片。',2))
    result=build_conclusions(dict(hot=[topic()]),ev)['briefs'][0]
    assert result['event']['id']==2
    assert result['event']['kind']=='政策催化'
    assert result['event']['url'].endswith('/2')
    assert '多股涨停' not in result['event']['summary']


def test_forecaster_and_forecast_language_are_preserved():
    ev=evidence(article('光通信板块反弹','消息面上，某机构研报测算，光通信市场规模2028年有望达到100亿元。'))
    result=build_conclusions(dict(hot=[topic('光通信')]),ev)['briefs'][0]
    assert result['event']['kind']=='机构预期'
    assert '某机构' in result['event']['summary'] and '有望' in result['event']['summary']
    assert '取决于订单兑现' in result['conclusion']


def test_previous_day_catalyst_is_labelled_and_future_news_rejected():
    ev=evidence(article('PCB板块反弹','消息面上，协会发布PCB紧缺警报。',1,'2026-11-26'),
                article('PCB板块反弹','消息面上，PCB公司中标大订单。',2,'2026-11-28'))
    result=build_conclusions(dict(hot=[topic('PCB')]),ev)['briefs'][0]
    assert result['event']['id']==1
    assert result['event']['freshness']=='前期催化延续'
    page=render_section(dict(target_date=DAY,learning=dict(hot=[topic('PCB')]),evidence=ev))
    assert '前期催化延续' in page and '11-26 09:30' in page


def test_falling_sector_risk_news_is_not_reused_as_bullish_cause():
    ev=evidence(article('算力板块下挫','消息面上，算力公司订单减少。'))
    assert catalyst_candidates(topic(),ev)==[]


def test_unrelated_news_is_not_assigned_to_sector():
    ev=evidence(article('银行板块走强','消息面上，银行政策发布。'))
    assert catalyst_candidates(topic(),ev)==[]


def test_child_catalyst_can_be_associated_but_child_return_stays_named():
    parent=topic('芯片');parent['related_names']=['HBM']
    parent['rotations']=[dict(name='HBM',days=1,change=12,rank=1,related=True)]
    ev=evidence(article('HBM板块走强','消息面上，HBM研发论文进入技术议程。'))
    brief=build_conclusions(dict(hot=[parent]),ev)['briefs'][0]
    assert brief['event']['kind']=='技术进展'
    assert 'HBM 今日 +12.00%' in brief['stats']
    assert '芯片 今日' not in brief['stats']


def test_duplicate_news_is_only_one_candidate():
    a=article('算力板块走强','消息面上，算力规划发布。')
    assert len(catalyst_candidates(topic(),evidence(a,{**a,'id':2})))==1


def test_compact_surface_has_one_card_visible_sources_and_no_algorithm_dump():
    ev=evidence(article('算力板块走强','消息面上，算力规划发布。'))
    page=render_section(dict(target_date=DAY,learning=dict(hot=[topic()]),evidence=ev,
                             breakout_themes=[dict(name='旧版重复板块')]))
    assert page.count('class="learned-theme-card"')==1
    assert '旧版重复板块' not in page
    assert '新闻：财联社' in page and '涨停：开盘啦' in page
    assert '证据分' not in page and '学习记录' not in page and '原文节选' not in page


def test_untrusted_link_is_not_rendered():
    a=article('算力板块走强','消息面上，算力规划发布。');a['url']='javascript:alert(1)'
    page=render_section(dict(target_date=DAY,learning=dict(hot=[topic()]),evidence=evidence(a)))
    assert 'javascript:' not in page
