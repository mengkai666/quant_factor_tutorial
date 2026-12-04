"""Evidence behavior, real date boundaries and self-calibration eligibility."""
from copy import deepcopy
from datetime import date, timedelta

from hot_theme_learning import ENGINE, BASE_WEIGHTS, calibrate, canonical, learn_hot_themes, synthesize
from hot_theme_learning_view import render_learning
from hot_theme_sources import _write

DAY = '2026-11-27'


def article(text, day=DAY, ident=1, title='盘面点评'):
    return dict(id=ident, title=title, content=text, date=day, published_at=day+'T15:00:00+08:00',
                kind='点评复盘', url=f'https://www.cls.cn/detail/{ident}')


def plate(name, count=5, tags=None, start=1):
    return dict(plate_name=name, stock_count=count, stocks=[dict(code=f'{i:06}', name=f'样本{i}',
                tags=tags or name, core_concept=tags or name) for i in range(start, start+count)])


def evidence(items=(), plates=(), heat=(), day=DAY, anchors=()):
    values = dict(watch=dict(items=list(items), complete=True),
                  kpl=dict(date=day, plates=list(plates)), heat1=list(heat), anchors=list(anchors))
    return dict(schema=1, target_date=day, sources={k: dict(available=True, value=v) for k,v in values.items()})


def topic(result, name):
    return next(t for t in result['topics'] if t['name']==name)


def test_opposing_subjects_are_separated_even_without_comma():
    result=synthesize(evidence([article('芯片板块走强而银行板块下跌。')], [plate('芯片'),plate('银行', start=20)]))
    assert topic(result,'芯片')['today_positive']==1
    assert topic(result,'芯片')['today_negative']==0
    assert topic(result,'银行')['today_positive']==0
    assert topic(result,'银行')['cooling']
    assert '银行' not in [t['name'] for t in result['hot']]


def test_forecasts_negation_and_risks_are_not_confirmed_price_strength():
    result=synthesize(evidence([article('芯片板块未走强。若芯片板块反弹需观察量能。警惕银行板块下跌。')],
                               [plate('芯片'),plate('银行',start=20)]))
    assert topic(result,'芯片')['today_positive']==0
    assert topic(result,'银行')['today_negative']==0
    assert topic(result,'芯片')['trajectory'][0]['risk']==1


def test_stock_names_do_not_count_as_sector_mentions():
    group=plate('创新药')
    group['stocks'][0]['name']='创新药业'
    result=synthesize(evidence([article('创新药业涨停。')],[group]))
    assert topic(result,'创新药')['today_positive']==0


def test_new_unknown_news_theme_can_enter_without_fixed_sector_list():
    result=synthesize(evidence([article('量子测控板块持续走强。')], heat=[
        dict(plate_name='量子测控',plate_code='new',change='+4.5%')]))
    assert result['hot'][0]['name']=='量子测控'
    assert result['hot'][0]['stage']=='窗口内新出现'


def test_news_time_adverbs_are_not_learned_as_new_subthemes():
    assert canonical('早盘PCB概念')=='PCB'
    result=synthesize(evidence([article('早盘PCB概念走强。')],[plate('PCB概念')]))
    assert not topic(result,'PCB')['subthemes']


def test_descriptive_phrases_are_not_new_sector_names():
    result=synthesize(evidence([article('成长赛道中半导体芯片板块领跌。带动华为算力概念走强。')], [plate('芯片'),plate('算力')]))
    assert not any(t['name'].startswith(('成长','带动')) for t in result['topics'])
    assert topic(result,'芯片')['today_negative']==1


def test_same_article_or_syndicated_copy_is_not_counted_twice():
    a=article('芯片板块走强。')
    result=synthesize(evidence([a,a,{**a,'id':2}], [plate('芯片')]))
    assert result['coverage']['articles']==1
    assert topic(result,'芯片')['today_positive']==1


def test_multiple_sentences_from_one_article_count_once_per_topic():
    result=synthesize(evidence([article('芯片板块走强。芯片板块多股涨停。')],[plate('芯片')]))
    assert topic(result,'芯片')['today_positive']==1


def test_aliases_and_learned_subthemes_do_not_merge_distinct_parents():
    result=synthesize(evidence([article('半导体芯片板块反弹。星际通信概念走强。')],
        [plate('芯片',tags='星际通信',count=4),plate('算力',tags='星际通信',count=2,start=10)],
        heat=[dict(plate_name='星际通信',plate_code='s',change='+6%')]))
    chips=topic(result,'芯片')
    assert chips['today_positive']==1
    assert any(t['name']=='星际通信' for t in chips['subthemes'])
    assert chips['rotations'][0]['related'] is True
    assert '算力' not in chips['aliases']
    assert '星际通信' not in [t['name'] for t in result['hot']]


def test_past_negative_news_then_rebound_is_repair_not_continuous_strength():
    result=synthesize(evidence([article('芯片板块下挫。','2026-11-25',1),
                                article('芯片板块走强。','2026-11-26',2),
                                article('芯片板块爆发。',ident=3)],[plate('芯片')]))
    assert topic(result,'芯片')['stage']=='分歧后修复'
    assert {r['date'] for r in topic(result,'芯片')['references']}=={'2026-11-25','2026-11-26',DAY}
    assert result['coverage']['market_days']==1
    assert '先按修复行情观察' in render_learning(result)


def test_no_future_articles_snapshots_or_vocabulary_leakage():
    today=evidence([article('芯片板块走强。'),article('未来产业板块爆发。','2026-11-28',2)],[plate('芯片')])
    future=evidence([article('未来产业板块爆发。','2026-11-28',2)],[plate('未来产业')],day='2026-11-28')
    result=synthesize(today,snapshots=[future])
    assert result['coverage']['articles']==1
    assert '未来' not in [t['name'] for t in result['topics']]


def test_missing_ranking_or_missing_source_is_never_a_decline():
    result=synthesize(evidence([article('芯片板块走强。','2026-11-26')],[plate('芯片')]))
    assert not topic(result,'芯片')['cooling']
    assert topic(result,'芯片')['features']['rotation'] is None
    assert result['calibration']['samples']==0


def test_wrong_day_sector_and_undated_heat_snapshots_are_not_relabelled():
    ev=evidence([article('芯片板块走强。')],[plate('芯片')],
                heat=[dict(plate_name='芯片',plate_code='c',change='+6%')])
    ev['sources']['kpl']['value']['date']='2026-11-28'
    ev['sources']['heat1']['observed_at']='2026-11-28T10:00:00+08:00'
    result=synthesize(ev)
    assert topic(result,'芯片')['kpl_count']==0
    assert topic(result,'芯片')['features']['rotation'] is None
    assert not result['hot']


def test_negative_return_in_top_rank_does_not_confirm_rising_sector():
    result=synthesize(evidence([article('芯片板块下跌。')],[plate('芯片')],
                               heat=[dict(plate_name='芯片',plate_code='c',change='-2%')]))
    assert topic(result,'芯片')['features']['rotation']==0
    assert not result['hot']


def test_daily_memory_is_idempotent_and_future_memory_is_ignored(tmp_path):
    ev=evidence([article('芯片板块上涨。')],[plate('芯片')])
    first=learn_hot_themes(ev,tmp_path)
    path=tmp_path/'hot_theme_learning'/f'{DAY}.json'
    raw=path.read_bytes()
    _write(tmp_path/'hot_theme_learning'/'2026-11-28.json',{**first,'target_date':'2026-11-28'})
    second=learn_hot_themes(ev,tmp_path)
    assert first==second
    assert path.read_bytes()==raw
    assert second['calibration']['samples']==0


def histories():
    observations=[]
    for i in range(6):
        day=(date(2026,11,19)+timedelta(days=i)).isoformat()
        topics=[dict(name=f'题材{j}',observation_code=f'c{j}',
                     features=dict(news=.8 if j<3 else 0,rotation=.8,breadth=.8,anchor=.2)) for j in range(5)]
        observations.append(dict(schema=1,engine=ENGINE,target_date=day,topics=topics,
            market_observations=[dict(code=f'c{j}',rank=j+1,change=2 if j<3 else -2) for j in range(5)]))
    return observations


def test_calibration_requires_real_completed_dates_and_enough_observations():
    history=histories()
    ready=calibrate(history,DAY)
    assert ready['active'] and ready['samples']==25 and ready['days']==5
    assert ready['weights']['news']>BASE_WEIGHTS['news']
    assert not calibrate(history[:2],DAY)['active']
    # Replaying an old report cannot consume the later outcome observations.
    assert not calibrate(history,'2026-11-21')['active']


def test_unranked_outcomes_are_censored_and_parent_child_samples_deduplicated():
    history=histories()
    for h in history:
        h['topics'].append(deepcopy(h['topics'][0]))
        h['market_observations']=h['market_observations'][:3]
    result=calibrate(history,DAY)
    assert result['samples']==15
    assert not result['active']


def test_learning_render_escapes_external_content():
    result=synthesize(evidence([article('芯片板块走强。')],[plate('芯片')]))
    result['hot'][0]['name']='<script>bad()</script>'
    assert '<script>' not in render_learning(result)
    assert '&lt;script&gt;' in render_learning(result)
    assert '证据分' not in render_learning(result)
