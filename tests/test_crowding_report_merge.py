import importlib.util
import json
from pathlib import Path

from crowding_report_hub import build_consolidated_plan, collect_evolution, export_consolidated_report
from crowding_plan_view import render_document


def _plan(day='2026-11-10', target='2026-11-11'):
    stock = {'code': 'sz001219', 'name': '样本股', 'role': 'candidate', 'close': 25.0}
    bond = {'code': '111012', 'name': '样本债', 'close': 850.0}
    return {'report_date': day, 'target_date': target, 'decision': {'execution_allowed': False},
            'crowding': {'stocks': {'rows': [stock, dict(stock)]}, 'sectors': {'rows': []}},
            'cb': {'rows': [bond, dict(bond)]}}


def _tool():
    path = Path(__file__).resolve().parents[1] / 'tools/consolidate_crowding_reports.py'
    spec = importlib.util.spec_from_file_location('consolidate_crowding_reports_test', path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def test_merge_preserves_permission_and_keeps_one_detail_row_per_symbol(tmp_path):
    original = _plan()
    merged = build_consolidated_plan('2026-11-10', plan_data=original, output_dir=tmp_path)
    assert merged['decision'] == original['decision']
    assert len(original['cb']['rows']) == 2
    assert len(merged['crowding']['stocks']['rows']) == 1
    assert sum(row['code'] == '111012' for row in merged['cb']['rows']) == 1
    assert next(row for row in merged['cb']['rows'] if row['code'] == '127080')['close'] is None
    document = render_document(merged, is_site_mode=False)
    assert document.count('<b>样本股</b>') == 1
    assert document.count('<b>样本债</b>') == 1
    assert '当前不开新仓' in document
    assert '盘面风向标锚点' not in document


def test_evolution_rejects_wrong_day_and_preserves_original_baskets(tmp_path):
    path = tmp_path / '抱团周期分析_2026-11-10.json'
    payload = {'requested_date': '2026-11-10', 'market_as_of': '2026-11-09',
               'groups': [{'title': '旧团样本', 'assessment': {'date': '2026-11-10', 'stage': '修复'}}]}
    path.write_text(json.dumps(payload), encoding='utf-8')
    assert collect_evolution('2026-11-10', tmp_path)['groups'] == []
    payload['market_as_of'] = '2026-11-10'
    path.write_text(json.dumps(payload), encoding='utf-8')
    evolution = collect_evolution('2026-11-10', tmp_path)
    assert evolution['groups'][0]['name'] == '旧团样本'
    assert evolution['groups'][0]['stage'] == '修复'


def test_main_rewrite_preserves_charts_and_is_idempotent():
    tool = _tool()
    charts = '<section id="mlChart">主线强度</section><script>const strength=[3,7,4];</script>'
    original = charts + '<!-- baotuan-deep-analysis:start --><table>旧全文</table><!-- baotuan-deep-analysis:end -->'
    original += '<section class="baotuan-teaser"><p>旧周期摘要</p></section>'
    original += '<!-- cb-tracking-teaser:start --><table>重复转债</table><!-- cb-tracking-teaser:end -->'
    merged, result = tool.rewrite_main_document(original, '2026-11-10')
    assert charts in merged
    assert result['merged_sections'] == 3
    assert merged.count('crowding-report-entry:start') == 1
    assert '<table>' not in merged
    assert 'href="抱团研究与明日预案_2026-11-10.html"' in merged
    assert tool.rewrite_main_document(merged, '2026-11-10')[0] == merged
    site, _ = tool.rewrite_main_document(original, '2026-11-10', is_site_mode=True, prefix='../')
    assert 'href="../crowding_plan/2026-11-10.html"' in site


def test_historical_merge_does_not_roll_back_latest_page(tmp_path):
    current = export_consolidated_report('2026-11-10', plan_data=_plan(), output_dir=tmp_path)
    latest = Path(current['local_latest']).read_bytes()
    old = export_consolidated_report('2026-11-09', plan_data=_plan('2026-11-09', '2026-11-10'), output_dir=tmp_path)
    assert old['latest_updated'] is False
    assert Path(current['local_latest']).read_bytes() == latest
    assert Path(old['local_dated']).exists()


def test_identity_conflict_is_visible_without_changing_source_status(tmp_path):
    original = _plan()
    original['crowding']['stocks']['rows'] = [{'code': 'sz001219', 'name': '冲突样本',
        'role': 'core', 'active': False, 'qualified_today': False, 'support_streak': 0,
        'price_status': 'ok', 'close': 25.0, 'ma5': 24.0}]
    merged = build_consolidated_plan('2026-11-10', plan_data=original, output_dir=tmp_path)
    row = merged['crowding']['stocks']['rows'][0]
    assert row['role'] == 'risk'
    assert '不沿用有效核心结论' in row['reason']
    assert original['crowding']['stocks']['rows'][0]['role'] == 'core'
    assert merged['decision'] == original['decision']


def test_published_navigation_uses_matching_dated_child():
    from publish_site import _rebase_main_nav_links
    link = '<a href="抱团研究与明日预案_2026-11-10.html">同日抱团</a>'
    assert 'href="../crowding_plan/2026-11-10.html"' in _rebase_main_nav_links(link, 'reports')
    assert 'href="crowding_plan/2026-11-10.html"' in _rebase_main_nav_links(link, 'site')
