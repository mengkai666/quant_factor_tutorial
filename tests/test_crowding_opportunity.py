import pytest

from crowding_opportunity import benchmark, deviation_research, recovery_stage


def test_classification_indices_are_not_headline_indices():
    assert benchmark('sz002579') == 'sz399107'
    assert benchmark('sz301132') == 'sz399102'
    assert benchmark('sh605058') == 'sh000002'
    assert benchmark('sh688629') == 'sh000688'
    assert benchmark('bj920060') is None


def test_index_drop_can_trigger_threshold_at_same_stock_price():
    stocks = [100.0] * 30 + [199.0]
    flat = deviation_research(stocks, [100.0] * 31)
    falling = deviation_research(stocks, [100.0] * 30 + [98.0])
    assert flat['status'] == 'near'
    assert falling['dev10'] == pytest.approx(101)
    assert falling['status'] == 'threshold'


def test_shorter_subwindow_is_not_lost_in_fixed_window():
    stocks = [150.0] * 20 + [100.0] * 10 + [201.0]
    result = deviation_research(stocks, [100.0] * 31)
    assert result['dev30'] == pytest.approx(101)
    assert result['fixed30'] == pytest.approx(34)


def test_missing_session_is_not_compressed_into_safe_regulation_result():
    stocks = [100.0] * 31
    stocks[-12] = None
    result = deviation_research(stocks, [100.0] * 31)
    assert result['status'] == 'missing'
    assert result['dev10'] is None
    assert result['next_cap_pct'] is None


def test_next_session_rolls_base_before_computing_cap():
    stocks = [50.0] + [100.0] * 30
    result = deviation_research(stocks, [100.0] * 31)
    assert result['fixed30'] == pytest.approx(100)
    assert result['next30'] == pytest.approx(0)
    assert result['next_cap_pct'] == pytest.approx(100)
    worse_index = deviation_research(stocks, [100.0] * 31, index_change=-2)
    assert worse_index['next_cap_pct'] == pytest.approx(98)


def test_fallen_core_and_missing_price_preserve_identity():
    formal = {'code': 'sz301578', 'first_admitted': '2026-11-11', 'metrics': {'r5': -25}}
    original = dict(formal)
    assert recovery_stage(formal, [110, 108, 106, 104, 100, 83])[0] == '大跌监测'
    assert recovery_stage(formal, [110, 108, None, 104, 100, 83])[0] == '数据待补'
    assert formal == original


def test_flat_quotes_do_not_confirm_recovery():
    assert recovery_stage({'metrics': {}}, [100.0] * 6)[0] != '修复待确认'


def test_rebound_after_large_fall_is_observed_without_confirming_repair():
    row = {'first_admitted': '2026-11-10', 'metrics': {'r5': -25}}
    assert recovery_stage(row, [100, 95, 90, 80, 70, 77])[0] == '反抽观察'


@pytest.mark.parametrize('depth,prefix', [('reports', '../'), ('site', '')])
def test_dated_enhanced_link_survives_site_rebasing(depth, prefix):
    from publish_site import _rebase_main_nav_links
    source = '<a href="主线抱团增强研究_2026-11-20.html">同日抱团增强</a>'
    assert f'href="{prefix}crowding_opportunity/2026-11-20.html"' in _rebase_main_nav_links(source, depth)
