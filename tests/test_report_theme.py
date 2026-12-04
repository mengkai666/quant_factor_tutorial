from pathlib import Path

import pytest

from report_theme import apply_report_theme, restyle_reports, strip_report_theme, themed_report
from publish_site import resolve_generated_report_date


@pytest.mark.parametrize('document', [
    '<!DOCTYPE html>\r\n<html lang="zh-CN"><head><meta name="report-date" content="2026-11-27">'
    '<script id="report-integrity" type="application/json">{"date":"2026-11-27"}</script>'
    '<style>.up{color:red}.risk{color:orange}</style></head><body>'
    '<a href="../reports/2026-11-27.html#sec-8">返回</a><span class="up">+14.34%</span>'
    '<script>const x="<section>原始内容</section>";</script></body></html>',
    '<!doctype html><html lang=zh-CN><meta charset=utf-8><title>旧专题</title>'
    '<main><table><tr><td>2026-11-27</td></tr></table></main></html>',
])
def test_theme_refresh_is_lossless_and_idempotent(document):
    styled = apply_report_theme(document)
    assert styled != document
    assert strip_report_theme(styled) == document
    assert apply_report_theme(styled) == styled
    assert styled.count('id="mainline-report-theme"') == 1


def test_embedded_panels_and_empty_results_are_unchanged():
    for value in ('', None, '<section><style>.card{color:red}</style>结论</section>'):
        assert themed_report(lambda: value)() == value


def test_batch_refresh_excludes_apps_and_backups(tmp_path):
    document = '<html><head></head><body>原始结论</body></html>'
    names = ['主线强度追踪.html', 'site/index.html', 'site/crowding_monitor/latest.html',
             'site/research/annual_height_paths.html', 'site/mobile/index.html',
             'theme_backups/old.html', 'hot_theme_before_20261128.html',
             'site/research/backups/old.html', 'playwright/preview.html']
    for name in names:
        path = tmp_path / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(document, encoding='utf-8')
    changed = restyle_reports(tmp_path, tmp_path / 'site')
    assert {str(p.relative_to(tmp_path)).replace('\\', '/') for p in changed} == set(names[:4])
    for name in names[4:]:
        assert (tmp_path / name).read_text(encoding='utf-8') == document
    assert restyle_reports(tmp_path, tmp_path / 'site') == []


def test_archive_comparison_ignores_theme_but_keeps_business_differences(tmp_path):
    reports = tmp_path / 'reports'
    reports.mkdir()
    original = '<html><head><meta name="report-date" content="2026-11-27"></head><body>+14.34%</body></html>'
    source = tmp_path / 'main.html'
    source.write_text(original, encoding='utf-8')
    archived = reports / '2026-11-27.html'
    archived.write_text(apply_report_theme(original), encoding='utf-8')
    assert resolve_generated_report_date(source, reports, '2026-11-28') == '2026-11-27'
    archived.write_text(apply_report_theme(original.replace('+14.34%', '+99%')), encoding='utf-8')
    assert resolve_generated_report_date(source, reports, '2026-11-28') is None
