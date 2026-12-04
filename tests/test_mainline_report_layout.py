"""Regression tests for evidence relocation, historical links and publication."""
import json
from pathlib import Path

from bs4 import BeautifulSoup
import pytest

from mainline_report_layout import build_report_pages, package_report_pages, write_report_pages
from publish_site import extract_report_date, resolve_generated_report_date
from report_integrity import parse_report_integrity
from report_theme import apply_report_theme


@pytest.fixture
def source():
    metadata = json.dumps({"schema": "report-integrity/v1", "report_date": "2026-11-27", "metrics": {"degraded_modules": ["breadth"]}})
    return f'''<!doctype html><html><head><meta name="report-date" content="2026-11-27">
    <meta name="viewport" content="width=device-width,initial-scale=1"><script id="report-integrity" type="application/json">{metadata}</script>
    <title>主线报告</title><script src="https://example.invalid/echarts.js"></script></head><body><div class="wrapper">
    <div class="dashboard-header"><h1>主线报告</h1><div class="subtitle">市场数据截止 2026-11-27</div></div>
    <section class="dbd-wrap"><div class="dbd-desc">广度修复，高标仍需验证。</div>
    <div class="dbd-hbig">条件计划 · 主攻测试主线（2-4 成）</div>
    <section class="dbd-today-three"><div><div>今日只看三件事</div><div>观察模式，未获执行许可</div></div>
    <article class="dbd-today-watch"><div>市场开关</div><div>仅观察，不下单</div><div>未触发不执行</div></article></section>
    <div class="dbd-market-facts"><div><div>二进三</div><div>3/8（38%）</div></div></div>
    <section class="dbd-action-plan"><section class="dbd-action-group"><div><b>进攻组</b><span>单票不超过 1 成</span></div>
    <article class="candidate-card"><div><div><b>测试核心</b><span>sh600001</span><span>参考收盘 22.07</span></div><span>首选</span></div>
    <div><span>高度：2板 · 板块：测试主线</span><span>仅观察，不下单</span></div>
    <div><div><b>触发条件：</b>首次回封且同题材至少 2 只保持红盘</div><div><b>失效底线：</b>跌破昨日收盘且题材无跟随</div></div></article></section>
    <div>注：参考收盘来自报告日，受 T+1 约束。</div></section>
    <div class="dbd-tree"><div class="dbd-scen"><div class="dbd-scen-name">主线延续</div><ul><li>竞价：核心承接</li><li>9:35 确认</li><li>失效：核心断板</li></ul><div class="dbd-scen-pos">仓位 · 4-7 成</div></div></div>
    <div class="dbd-diagnostics-entry">数据状态：部分内容待补齐 · <a href="site/diagnostics/latest.html">审计</a></div></section>
    <section class="daily-fupan-section"><div class="f-metrics-strip"><div class="f-m-item"><div class="label">上涨家数</div><div class="val">5376</div><div class="sub">占比 96.8%</div></div></div>
    <div class="ladder-compact"><div class="ladder-line"><span class="ladder-tier">6板</span><span class="ladder-stocks">测试核心</span></div></div>
    <p>原始盘面记录</p></section>
    <section id="sec-tactics-recap-section"><table><tr><th>核验维度</th><th>昨日推演预案</th><th>今日盘面实况</th><th>验证结论</th><th>得失要点</th></tr><tr><td>空间</td><td>观察五进六</td><td>成功晋级</td><td>完全命中</td><td>五板断层</td></tr></table></section>
    <h2>大主线强度走势</h2><div class="chart-container" id="mlChart"></div>
    <h2>连板高度分析</h2><div class="chart-container" id="lianbanChart"></div><script>echarts.init(document.getElementById('lianbanChart'));</script>
    <section id="sec-tactics-section"><span>2026-11-27 对账 → 2026-11-30 操盘推演</span></section>
    <section class="crowding-report-entry"><a href="抱团研究与明日预案_2026-11-27.html">抱团研究</a></section>
    <h2>热点股票 &amp; 属性词云</h2><p>装饰词云</p>
    </div><script>echarts.init(document.getElementById('mlChart'));</script></body></html>'''


def test_review_plan_relocates_evidence_without_changing_facts_or_gates(source):
    main, pages = build_report_pages(source, main_name="2026-11-27.html", site_mode=True)
    parsed = BeautifulSoup(main, "html.parser")
    assert [x.get_text() for x in parsed.select('h2')] == ['复盘', '预案']
    assert '5376' in main and '22.07' in main and '3/8（38%）' in main
    assert '仅观察，不下单' in main and '未触发不执行' in main
    assert '首次回封且同题材至少 2 只保持红盘' in main
    assert '跌破昨日收盘且题材无跟随' in main
    assert '仓位口径待核对' in main and '2-4 成' in main and '4-7 成' in main
    assert '观察五进六' in main and '成功晋级' in main and '五板断层' in main
    assert '完全命中' not in main and '装饰词云' not in main
    assert not parsed.select('script:not([type="application/json"])')
    assert '原始盘面记录' in pages['mainline_data_2026-11-27.html']
    assert '装饰词云' not in ''.join(pages.values())
    assert parse_report_integrity(source) == parse_report_integrity(main)


def test_companion_charts_keep_matching_containers_and_scripts(source):
    _, pages = build_report_pages(source, main_name="2026-11-27.html", site_mode=True)
    for kind, chart in [('data', 'mlChart'), ('structure', 'lianbanChart')]:
        soup = BeautifulSoup(pages[f'mainline_{kind}_2026-11-27.html'], 'html.parser')
        assert soup.find(id=chart)
        assert any(chart in x.get_text() for x in soup.select('script:not([src])'))
        assert soup.select_one('script[src="echarts.min.js"]')
        ids = [x['id'] for x in soup.select('[id]')]
        assert len(ids) == len(set(ids))
    assert not BeautifulSoup(pages['mainline_research_2026-11-27.html'], 'html.parser').select('script[src]')


def test_recomposition_and_theme_are_idempotent(source):
    main, pages = build_report_pages(source, main_name='report.html')
    assert build_report_pages(main, main_name='report.html') == (main, {})
    for content in [main, *pages.values()]:
        assert apply_report_theme(content) == content


def test_partial_report_is_left_intact_and_missing_fields_are_explicit(source):
    assert build_report_pages('<html><body>partial</body></html>', main_name='x.html') == ('<html><body>partial</body></html>', {})
    source = source.replace('<b>触发条件：</b>', '<b>未提供的字段：</b>')
    main, _ = build_report_pages(source, main_name='x.html')
    soup = BeautifulSoup(main, 'html.parser')
    assert soup.select_one('.candidate-table tbody td:nth-child(5)').get_text() == '未提供'


def test_publish_preserves_date_integrity_and_archive_navigation(source, tmp_path):
    output = tmp_path / 'report.html'
    main = write_report_pages(source, output)
    output.write_text(main, encoding='utf-8')
    site = tmp_path / 'site'
    archived, latest = package_report_pages(main, tmp_path, site, '2026-11-27')
    archive = site / 'reports/2026-11-27.html'
    archive.write_text(archived, encoding='utf-8')
    assert extract_report_date(output) == '2026-11-27'
    assert extract_report_date(archive) == '2026-11-27'
    assert resolve_generated_report_date(output, archive.parent, run_date='2026-11-30') == '2026-11-27'
    assert 'href="reports/mainline_data_2026-11-27.html"' in latest
    research = site / 'reports/mainline_research_2026-11-27.html'
    html = research.read_text(encoding='utf-8')
    assert 'href="2026-11-27.html"' in html
    assert 'href="../diagnostics/2026-11-27.html"' in html
    assert 'href="../crowding_plan/2026-11-27.html"' in html
    assert 'latest.html' not in html
    archive.write_text(archived.replace('5376', '9999'), encoding='utf-8')
    assert resolve_generated_report_date(output, archive.parent, run_date='2026-11-30') is None


def test_missing_companion_cannot_be_published_as_a_complete_report(source, tmp_path):
    main, _ = build_report_pages(source, main_name='report.html')
    with pytest.raises(FileNotFoundError, match='配套页缺失'):
        package_report_pages(main, tmp_path, tmp_path / 'site', '2026-11-27')


def test_mobile_copy_keeps_navigation_and_all_three_companions(source, tmp_path):
    from mainline_report_layout import copy_mobile_report
    source_path = tmp_path / '2026-11-27.html'
    main = write_report_pages(source, source_path, site_mode=True)
    source_path.write_text(main, encoding='utf-8')
    mobile = tmp_path / 'mobile'
    mobile.mkdir()
    copy_mobile_report(source_path, mobile / 'mainline_2026-11-27.html')
    for path in mobile.glob('*.html'):
        doc = BeautifulSoup(path.read_text(encoding='utf-8'), 'html.parser')
        for link in doc.select('.report-pages a'):
            assert (mobile / link['href']).exists()
    assert (mobile / 'echarts.min.js').is_file()


def test_history_extraction_is_identical_before_and_after_relayout(source, tmp_path, monkeypatch):
    import sys
    monkeypatch.syspath_prepend(str(Path(__file__).resolve().parents[1] / 'tools'))
    import generate_history_bundles as history
    import plan_parser
    monkeypatch.setattr(history, 'PROJECT_ROOT', tmp_path)
    monkeypatch.setattr(plan_parser, 'get_plan_for_date', lambda *args: {'recommended_position': '仅观察'})
    source = source.replace('<section class="dbd-wrap">', '''<section class="dbd-wrap">
        <b class="dbd-gauge-score">93</b><span class="dbd-gauge-mood">亢奋</span>
        <span class="dbd-kpi">6板</span><span class="dbd-hint">5日压力</span>
        <span class="dbd-kpi">417</span><span class="dbd-hint">昨日 65</span>
        <span class="dbd-kpi">0</span><span class="dbd-hint">跌停</span>
        <span class="dbd-kpi">96.8%</span><span class="dbd-hint">上涨 5376 下跌 177</span>''')
    path = tmp_path / '2026-11-27.html'
    path.write_text(source, encoding='utf-8')
    before = history.parse_report_html(path)
    main = write_report_pages(source, path, site_mode=True)
    path.write_text(main, encoding='utf-8')
    after = history.parse_report_html(path)
    assert before == after
    assert after[0]['tab_mood']['zt_count'] == 417
    assert after[0]['tab_mood']['degree'] == 93


def test_full_publisher_keeps_focused_layout_and_packages_companions(source, tmp_path):
    from publish_site import publish
    soup = BeautifulSoup(source, 'html.parser')
    soup.find(id='report-integrity').string = json.dumps({
        'schema': 'report-integrity/v1', 'report_date': '2026-11-27', 'market_date': '2026-11-27',
        'metrics': {'quadrant_rows': 1, 'representative_rows': 1, 'code_fallback_count': 0,
                    'chinese_name_coverage': 100.0, 'price_coverage_pct': 99.0,
                    'critical_blocked': [], 'degraded_modules': [], 'quality_disclosures': []}})
    path = tmp_path / '主线强度追踪.html'
    path.write_text(write_report_pages(str(soup), path), encoding='utf-8')
    site = tmp_path / 'site'
    publish(str(path), str(site), report_date='2026-11-27')
    assert resolve_generated_report_date(path, site / 'reports', run_date='2026-11-30') == '2026-11-27'
    assert (site / 'reports/mainline_data_2026-11-27.html').is_file()
    latest = (site / 'latest.html').read_text(encoding='utf-8')
    assert 'href="reports/mainline_research_2026-11-27.html"' in latest
    assert 'data-report-layout="review-plan-v1"' in latest
