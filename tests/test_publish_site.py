from publish_site import resolve_generated_report_date


def test_resolve_generated_report_date_accepts_latest_real_trade_date(tmp_path):
    output_html = tmp_path / "主线强度追踪.html"
    reports_dir = tmp_path / "reports"
    reports_dir.mkdir()
    output_html.write_text("report-2026-08-07", encoding="utf-8")
    (reports_dir / "2026-08-07.html").write_text(
        "report-2026-08-07", encoding="utf-8"
    )

    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) == "2026-08-07"


def test_resolve_generated_report_date_prefers_today_when_today_report_exists(tmp_path):
    output_html = tmp_path / "主线强度追踪.html"
    reports_dir = tmp_path / "reports"
    reports_dir.mkdir()
    output_html.write_text("same-content", encoding="utf-8")
    (reports_dir / "2026-08-07.html").write_text("same-content", encoding="utf-8")
    (reports_dir / "2026-08-12.html").write_text("same-content", encoding="utf-8")

    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) == "2026-08-12"


def test_resolve_generated_report_date_does_not_select_future_report(tmp_path):
    output_html = tmp_path / "主线强度追踪.html"
    reports_dir = tmp_path / "reports"
    reports_dir.mkdir()
    output_html.write_text("report", encoding="utf-8")
    (reports_dir / "2026-08-13.html").write_text("report", encoding="utf-8")

    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) is None

def test_resolve_generated_report_date_uses_embedded_date_only_when_archive_matches(tmp_path):
    output_html = tmp_path / "主线强度追踪.html"
    reports_dir = tmp_path / "reports"
    reports_dir.mkdir()
    content = (
        '<!doctype html><head><meta name="report-date" content="2026-08-12">'
        '</head><body>current</body>'
    )
    output_html.write_text(content, encoding="utf-8")
    (reports_dir / "2026-08-07.html").write_text(content, encoding="utf-8")

    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) is None

    (reports_dir / "2026-08-12.html").write_text("different", encoding="utf-8")
    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) is None

    (reports_dir / "2026-08-12.html").write_text(content, encoding="utf-8")
    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) == "2026-08-12"


def test_resolve_generated_report_date_rejects_future_embedded_date(tmp_path):
    output_html = tmp_path / "主线强度追踪.html"
    reports_dir = tmp_path / "reports"
    reports_dir.mkdir()
    content = (
        '<!doctype html><head><meta name="report-date" content="2026-08-13">'
        '</head><body>future</body>'
    )
    output_html.write_text(content, encoding="utf-8")
    (reports_dir / "2026-08-13.html").write_text(content, encoding="utf-8")

    assert resolve_generated_report_date(
        output_html, reports_dir, run_date="2026-08-12"
    ) is None


def test_degraded_quality_never_gets_a_green_complete_badge_even_with_legacy_data_ok():
    from bs4 import BeautifulSoup
    from publish_site import _render_verdict
    html = _render_verdict({
        "data_ok": True, "data_quality": {"status": "degraded"},
        "stance": "数据待核验", "data_note": "炸板字段缺失",
    })
    soup = BeautifulSoup(html, "html.parser")
    assert soup.select_one(".badge.ok") is None
    assert "数据完整" not in soup.get_text()
    assert "数据降级" in soup.get_text()


def test_homepage_uses_the_shared_readiness_conclusion_not_a_conflicting_legacy_stance():
    from bs4 import BeautifulSoup
    from publish_site import _render_verdict
    html = _render_verdict({
        "data_ok": True, "stance": "中性震荡", "head": "旧标题", "play": "旧动作",
        "decision_readiness": {
            "report_date": "2026-09-03", "publication_mode": "observation",
            "data": {"status": "ready", "label": "通过", "scope": "核心行情"},
            "strategy": {"status": "unverified", "label": "尚未验证"},
            "signal": {"status": "not_evaluable", "label": "不可评估"},
            "action": {"status": "no_new_positions", "label": "不开新仓", "reason": "策略数据缺失"},
            "issues": [], "recheck_conditions": ["补齐炸板、回封数据后重新评估"],
            "execution_ready": False, "plan_permitted": False,
        },
    })
    soup = BeautifulSoup(html, "html.parser")
    panel = soup.select_one(".decision-readiness")
    assert panel is not None
    assert panel["data-action-status"] == "no_new_positions"
    assert "旧动作" not in soup.get_text()
    assert "重新评估" in panel.get_text()


def test_publish_archives_diagnostics_page_and_rebases_report_links(tmp_path):
    from publish_site import publish

    report_html = (
        '<!doctype html><html><head><meta name="report-date" content="2026-09-03">'
        '<script id="report-integrity" type="application/json">'
        '{"schema":"report-integrity/v1","report_date":"2026-09-03","market_date":"2026-09-03",'
        '"metrics":{"quadrant_rows":1,"representative_rows":1,"code_fallback_count":0,'
        '"chinese_name_coverage":100.0,"price_coverage_pct":99.0,"critical_blocked":[],'
        '"degraded_modules":[],"quality_disclosures":[]}}</script></head>'
        '<body><h1>主线</h1><a href="数据问题与决策审计_最新.html">审计</a></body></html>'
    )
    src = tmp_path / "report.html"
    src.write_text(report_html, encoding="utf-8")
    site = tmp_path / "site"

    publish(str(src), str(site), report_date="2026-09-03",
            dashboard_html="<html><body>dash</body></html>",
            diagnostics_html="<html><body>diag</body></html>")

    diag_archived = (site / "diagnostics" / "2026-09-03.html").read_text(encoding="utf-8")
    diag_latest = (site / "diagnostics" / "latest.html").read_text(encoding="utf-8")
    assert "<body>diag</body>" in diag_archived and 'data-report-theme="mainline"' in diag_archived
    assert "<body>diag</body>" in diag_latest and 'data-report-theme="mainline"' in diag_latest
    assert 'href="../diagnostics/latest.html"' in (site / "reports" / "2026-09-03.html").read_text(encoding="utf-8")
    assert 'href="diagnostics/latest.html"' in (site / "latest.html").read_text(encoding="utf-8")
