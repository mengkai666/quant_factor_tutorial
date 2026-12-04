"""聚合与渲染各外部专项子页的实时结论到主报告底部.

只消费当日结构化快照/JSON或主流程内存对象，不在主报告渲染期主动发起网络请求，
确保离线单元测试安全与同日证据一致性。
"""
from __future__ import annotations

from html import escape
import json
from pathlib import Path
from typing import Any


def _e(value: Any) -> str:
    return escape(str(value if value is not None else ''), quote=True)


def _read_json(path: Path) -> dict[str, Any]:
    try:
        if path.is_file():
            data = json.loads(path.read_text(encoding='utf-8-sig'))
            return data if isinstance(data, dict) else {}
    except (OSError, ValueError, TypeError):
        pass
    return {}


def _fmt_pct(val: Any) -> str:
    if not isinstance(val, (int, float)):
        return '—'
    color = '#f85149' if val > 0 else ('#3fb950' if val < 0 else '#8b949e')
    return f'<span style="color:{color};font-weight:700;">{val:+.2f}%</span>'


def _fmt_num(val: Any, digits: int = 2, suffix: str = '') -> str:
    if not isinstance(val, (int, float)):
        return '—'
    return f'{val:.{digits}f}{suffix}'


def _short(text: Any, limit: int = 96) -> str:
    s = str(text or '').strip()
    if len(s) <= limit:
        return s
    return s[: limit - 1] + '…'


def collect_subpage_conclusions(
    report_date_iso: str,
    *,
    output_dir: str | Path,
    data_dir: str | Path | None = None,
    unified_context: dict[str, Any] | None = None,
    preloaded: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """收集当日各外部子页真实结论（仅读取传入对象与本地当日文件）."""
    out = Path(output_dir)
    ctx = unified_context or {}
    pre = dict(preloaded or {})
    day = str(report_date_iso or '')

    # 1. zhao 个股追踪（优先用传入或进程内缓存）
    zhao_data = pre.get('zhao')
    if zhao_data is None:
        try:
            from zhao_tracker import _ZHAO_TRACKER_DATA_MEMO
            zhao_data = _ZHAO_TRACKER_DATA_MEMO.get(day) or _ZHAO_TRACKER_DATA_MEMO.get(day.replace('-', ''))
        except Exception:
            zhao_data = None

    # 2. 抱团周期分析
    crowding_cycle = pre.get('baotuan_cycle_json') or _read_json(out / f'抱团周期分析_{day}.json')

    # 3. 多板块观察 brief
    research_brief = pre.get('research_brief') or ctx.get('research_brief')
    if not isinstance(research_brief, dict) or research_brief.get('report_date') != day:
        candidate = _read_json(out / 'research_briefs' / f'research_brief_{day}.json')
        research_brief = candidate if candidate.get('report_date') == day else {}

    # 4. 抱团综合研究与明日预案
    crowding_plan = pre.get('crowding_plan') or _read_json(out / f'抱团研究与明日预案_{day}.json')
    if not crowding_plan:
        try:
            from crowding_report_hub import collect_evolution
            evo = collect_evolution(day, out)
            if evo.get('status') == 'ok':
                crowding_plan = {'report_date': day, 'evolution': evo}
        except Exception:
            crowding_plan = {}

    # 5. 主线抱团增强研究
    crowding_opp = pre.get('crowding_opp') or _read_json(out / f'主线抱团增强研究_{day}.json')

    # 6. 主线抱团与异动监控
    crowding_monitor = pre.get('crowding_monitor') or _read_json(out / f'主线抱团与异动监控_{day}.json')

    # 7. 股债共振双飞天梯池
    cb_resonance = pre.get('cb_resonance')
    if not isinstance(cb_resonance, dict):
        cb_resonance = _read_json(out / f'股债共振双飞天梯池_{day}.json')

    # 8. 可转债抱团同日观察（纯读本地快照）
    cb_plan = pre.get('cb_baotuan')
    if not isinstance(cb_plan, dict):
        try:
            from cb_plan_data import load_cb_plan_data
            loaded = load_cb_plan_data(day, output_dir=out, data_dir=data_dir)
            cb_plan = loaded if loaded.get('as_of') == day and loaded.get('rows') else {}
        except Exception:
            cb_plan = {}

    return {
        'day': day,
        'zhao': zhao_data if isinstance(zhao_data, dict) else {},
        'baotuan_cycle': crowding_cycle,
        'research_brief': research_brief if isinstance(research_brief, dict) else {},
        'crowding_plan': crowding_plan if isinstance(crowding_plan, dict) else {},
        'crowding_opp': crowding_opp if isinstance(crowding_opp, dict) else {},
        'crowding_monitor': crowding_monitor if isinstance(crowding_monitor, dict) else {},
        'cb_resonance': cb_resonance if isinstance(cb_resonance, dict) else {},
        'cb_baotuan': cb_plan if isinstance(cb_plan, dict) else {},
    }


def _render_zhao_panel(zhao: dict[str, Any]) -> str:
    dossiers = zhao.get('dossiers') or []
    if not dossiers:
        return ''
    stance = zhao.get('market_stance') or '震荡分化'
    rows_html = []
    for d in dossiers:
        cfg = d.get('config') or {}
        q = d.get('quote') or {}
        chan = d.get('chan') or {}
        action = (d.get('action_plan') or {}).get('summary') or cfg.get('action_instruction') or ''
        levels = (
            f"支{_fmt_num(cfg.get('defensive_support'))} / "
            f"<span style='color:#f85149'>损{_fmt_num(cfg.get('stop_loss_line'))}</span> / "
            f"阻{_fmt_num(cfg.get('key_resistance'))} / "
            f"<span style='color:#3fb950'>标{_fmt_num(cfg.get('take_profit_target'))}</span>"
        )
        chan_txt = chan.get('status') or chan.get('preset') or '—'
        rows_html.append(
            f'<tr style="border-bottom:1px solid #21262d;">'
            f'<td style="padding:8px 10px;white-space:nowrap;"><b style="color:#f0f6fc;">{_e(cfg.get("name"))}</b>'
            f'<div style="font-size:11px;color:#8b949e;">{_e(cfg.get("bare_code") or cfg.get("code"))} · {_e(_short(cfg.get("core_role"), 14))}</div></td>'
            f'<td style="padding:8px 10px;text-align:right;white-space:nowrap;"><b style="color:#e6edf3;">{_fmt_num(q.get("price"))}</b><br>{_fmt_pct(q.get("change_pct"))}</td>'
            f'<td style="padding:8px 10px;color:#d2a8ff;font-size:12px;">{_e(_short(chan_txt, 28))}</td>'
            f'<td style="padding:8px 10px;font-size:11.5px;color:#c9d1d9;white-space:nowrap;">{levels}</td>'
            f'<td style="padding:8px 10px;font-size:12px;color:#f0f6fc;line-height:1.45;">{_e(action)}</td>'
            f'</tr>'
        )
    return (
        '<div class="qt-concl-card" style="background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;padding:16px 18px;margin-bottom:14px;">'
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">'
        f'<div><strong style="color:#f0f6fc;font-size:15.5px;">🎯 属于zhao的个股追踪 · 6股操盘指令结论</strong>'
        f'<span style="margin-left:10px;font-size:12px;color:#bc8cff;">宏观：{ _e(stance) }</span></div>'
        '<a href="site/zhao/latest.html" style="font-size:12px;color:#bc8cff;font-weight:700;text-decoration:none;border:1px solid rgba(188,140,255,0.4);padding:4px 10px;border-radius:6px;">完整 K 线透视 ↗</a>'
        '</div>'
        '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:12.5px;">'
        '<thead><tr style="background:#1c2128;color:#8b949e;text-align:left;">'
        '<th style="padding:7px 10px;">标的 / 定位</th><th style="padding:7px 10px;text-align:right;">收盘 / 涨跌</th>'
        '<th style="padding:7px 10px;">缠论定性</th><th style="padding:7px 10px;">关键点位</th><th style="padding:7px 10px;">明确操盘指令</th>'
        '</tr></thead><tbody>' + ''.join(rows_html) + '</tbody></table></div></div>'
    )


def _render_cycle_and_brief_row(cycle: dict[str, Any], brief: dict[str, Any], *, research_href: str) -> str:
    panels = []
    # Left: 抱团周期分析
    ap = cycle.get('automatic_phases') or {}
    latest = ap.get('latest') or {}
    groups = cycle.get('groups') or []
    if latest or groups:
        stage = latest.get('stage') or '待确认'
        reason = latest.get('reason') or ''
        grp_items = []
        for g in groups[:4]:
            ass = g.get('assessment') or {}
            g_name = g.get('title') or g.get('id') or '观察组'
            g_stage = ass.get('stage') or '—'
            g_reason = _short(ass.get('reason') or '', 42)
            grp_items.append(
                f'<li style="margin:4px 0;"><b style="color:#e3b341;">{_e(g_name)}</b>'
                f' [<span style="color:#79c0ff;">{_e(g_stage)}</span>]：{ _e(g_reason) }</li>'
            )
        panels.append(
            '<div class="qt-concl-card" style="flex:1 1 460px;min-width:0;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;padding:15px 17px;">'
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">'
            f'<strong style="color:#f0f6fc;font-size:15px;">🔄 抱团周期演进：{ _e(stage) }</strong>'
            '<a href="site/baotuan/latest.html" style="font-size:12px;color:#e3b341;font-weight:700;text-decoration:none;border:1px solid rgba(227,179,65,0.4);padding:3px 9px;border-radius:6px;white-space:nowrap;">周期分析页 ↗</a>'
            '</div>'
            f'<div style="font-size:12.5px;color:#c9d1d9;margin-bottom:8px;">{_e(reason)}</div>'
            + (f'<ul style="margin:0;padding-left:18px;font-size:12px;color:#9aa7b4;line-height:1.55;">{"".join(grp_items)}</ul>' if grp_items else '')
            + '</div>'
        )

    # Right: 多板块观察 brief
    sectors = brief.get('sectors') or []
    facts = brief.get('facts') or {}
    if sectors or facts:
        sec_lines = []
        for s in sectors[:4]:
            stocks = '、'.join(f"{st.get('name')}({st.get('current_height', '')}板)" if st.get('current_height') else str(st.get('name')) for st in (s.get('stocks') or [])[:3] if st.get('name'))
            sec_lines.append(
                f'<li style="margin:4px 0;"><b style="color:#79c0ff;">{_e(s.get("name"))}</b>'
                f'（涨停{s.get("limit_up_count", "—")} · 最高{s.get("max_height", "—")}板）：{_e(stocks or "—")}</li>'
            )
        summary_line = ''
        if facts.get('summary') or facts.get('headline'):
            summary_line = f'<div style="font-size:12.5px;color:#c9d1d9;margin-bottom:8px;">{_e(facts.get("summary") or facts.get("headline"))}</div>'
        brief_link = f'<a href="{_e(research_href)}" style="font-size:12px;color:#58a6ff;font-weight:700;text-decoration:none;border:1px solid rgba(88,166,255,0.4);padding:3px 9px;border-radius:6px;white-space:nowrap;">多板块观察页 ↗</a>' if research_href else ''
        panels.append(
            '<div class="qt-concl-card" style="flex:1 1 460px;min-width:0;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;padding:15px 17px;">'
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">'
            '<strong style="color:#f0f6fc;font-size:15px;">📋 多板块观察 · 板块三股代表结论</strong>'
            f'{brief_link}</div>'
            f'{summary_line}'
            + (f'<ul style="margin:0;padding-left:18px;font-size:12px;color:#9aa7b4;line-height:1.55;">{"".join(sec_lines)}</ul>' if sec_lines else '')
            + '</div>'
        )

    if not panels:
        return ''
    return '<div style="display:flex;flex-wrap:wrap;gap:14px;">' + ''.join(panels) + '</div>'


def render_war_room_conclusions_html(
    report_date_iso: str,
    *,
    context: dict[str, Any] | None = None,
    advance_decline: dict[str, Any] | None = None,
    conclusions: dict[str, Any] | None = None,
) -> str:
    """渲染主报告底部 #sec-war-room-hub：外置页面真实核心结论直出."""
    concl = conclusions or {}
    ctx = context or {}
    ad = advance_decline or ctx.get('advance_decline') or {}
    r_date = report_date_iso or '最新'
    research_href = ((ctx.get('research_subpage') or {}).get('href') or
                     (f'research_briefs/research_brief_{r_date}.html' if r_date != '最新' else ''))

    zhao_html = _render_zhao_panel(concl.get('zhao') or {})
    row_html = _render_cycle_and_brief_row(
        concl.get('baotuan_cycle') or {},
        concl.get('research_brief') or {},
        research_href=research_href,
    )

    zt = ad.get('zt', '—')
    dt = ad.get('dt', '—')
    max_h = ad.get('zt_max_height', '—')
    has_rich = bool(zhao_html or row_html)
    fallback_note = (
        '' if has_rich else
        f'<div style="background:#161b22;border:1px solid #30363d;border-radius:10px;padding:12px 16px;font-size:12.5px;color:#9aa7b4;">'
        f'当日涨停 {zt} 家 / 跌停 {dt} 家 · 最高 {max_h} 板；各专项页面完整图谱可通过顶部导航或右侧链接直达。</div>'
    )

    return (
        '<!-- war-room-hub:start -->'
        '<section class="war-room-hub-section" id="sec-war-room-hub" style="margin:26px 0 18px;">'
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;border-bottom:1px solid #21262d;padding-bottom:10px;">'
        '<h2 class="section-title" id="sec-hub-title" style="margin:0;font-size:18px;font-weight:800;color:#f0f6fc;">'
        '⚡ 外置专项研报核心结论汇总</h2>'
        '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:12px;">'
        f'<span style="color:#8b949e;">基准日 <b style="color:#e3b341;">{_e(r_date)}</b></span>'
        '<a href="site/plan/latest.html" style="color:#58a6ff;text-decoration:none;font-weight:600;">复盘预案 ↗</a>'
        '<a href="site/zhao/latest.html" style="color:#bc8cff;text-decoration:none;font-weight:600;">zhao个股 ↗</a>'
        '<a href="site/baotuan/latest.html" style="color:#e3b341;text-decoration:none;font-weight:600;">抱团周期 ↗</a>'
        '<a href="site/cb_baotuan/latest.html" style="color:#00cccc;text-decoration:none;font-weight:600;">可转债抱团 ↗</a>'
        '</div></div>'
        f'{zhao_html}{row_html}{fallback_note}'
        '</section>'
        '<!-- war-room-hub:end -->'
    )


def _render_crowding_plan_section(day: str, plan: dict[str, Any], *, is_site_mode: bool = False) -> str:
    href = f'crowding_plan/{day}.html' if is_site_mode else f'抱团研究与明日预案_{day}.html'
    evo = plan.get('evolution') or {}
    crowd = plan.get('crowding') or {}
    stocks = (crowd.get('stocks') or {}).get('rows') or []
    summary_text = (crowd.get('stocks') or {}).get('summary') or ''
    stage_txt = evo.get('stage') or ''
    stage_reason = evo.get('reason') or ''

    stock_chips = []
    for row in stocks[:8]:
        name = row.get('name') or ''
        if not name:
            continue
        status = row.get('status') or row.get('classification') or ''
        role = row.get('role') or ''
        border = '#f85149' if role == 'risk' else ('#58a6ff' if role == 'core' else '#30363d')
        stock_chips.append(
            f'<span style="background:#0d1117;border:1px solid {border};padding:4px 9px;border-radius:6px;font-size:12px;color:#e6edf3;">'
            f'<b>{_e(name)}</b>' + (f' <small style="color:#8b949e;">{_e(status)}</small>' if status else '') + '</span>'
        )

    body_bits = []
    if stage_txt:
        body_bits.append(
            f'<div style="font-size:12.5px;color:#c9d1d9;margin-bottom:6px;">'
            f'<b style="color:#58a6ff;">同日抱团阶段：</b>{_e(stage_txt)}' + (f' —— {_e(stage_reason)}' if stage_reason else '') + '</div>'
        )
    if summary_text:
        body_bits.append(f'<div style="font-size:12.5px;color:#c9d1d9;margin-bottom:8px;">{_e(summary_text)}</div>')
    if stock_chips:
        body_bits.append('<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:6px;">' + ''.join(stock_chips) + '</div>')
    if not body_bits:
        body_bits.append('<div style="font-size:12.5px;color:#9aa7b4;">周期演进、板块扩散、核心与跟随、债股联动及失效条件见同日综合研究页。</div>')

    return (
        f'<!-- crowding-report-entry:start -->'
        f'<section id="sec-baotuan-focus" class="report-section crowding-report-entry" data-report-date="{_e(day)}" '
        f'style="margin:0;padding:18px 20px;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;">'
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">'
        f'<h3 id="sec-baotuan-title" style="margin:0;color:#f0f6fc;font-size:16px;">👑 抱团综合研究与明日预案 · 核心结论 ({_e(day)})</h3>'
        f'<a href="{_e(href)}" style="padding:5px 12px;background:#1f6feb;border-radius:6px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;white-space:nowrap;">打开抱团综合页 →</a>'
        '</div>'
        + ''.join(body_bits)
        + '</section><!-- crowding-report-entry:end -->'
    )


def _render_crowding_opp_section(day: str, opp: dict[str, Any], *, is_site_mode: bool = False) -> str:
    if not opp:
        return ''
    href = f'crowding_opportunity/{day}.html' if is_site_mode else f'主线抱团增强研究_{day}.html'
    mkt = opp.get('market') or {}
    sectors = opp.get('sectors') or []
    scenarios = opp.get('scenarios') or []

    sec_rows = []
    for s in sectors[:4]:
        sec_rows.append(
            f'<tr style="border-bottom:1px solid #243b55;">'
            f'<td style="padding:6px 8px;color:#f0f6fc;font-weight:700;white-space:nowrap;">{_e(s.get("name"))}</td>'
            f'<td style="padding:6px 8px;color:#79c0ff;white-space:nowrap;">{_e(s.get("state"))}</td>'
            f'<td style="padding:6px 8px;text-align:center;color:#e3b341;white-space:nowrap;">{s.get("limit_up_count", "—")}家 / 最高{s.get("max_height", "—")}板</td>'
            f'<td style="padding:6px 8px;font-size:12px;color:#d0dce8;">{_e(_short(s.get("watch") or "", 64))}</td>'
            f'</tr>'
        )
    scen_pills = []
    for sc in scenarios[:4]:
        scen_pills.append(
            f'<div style="flex:1 1 200px;background:rgba(13,17,23,0.55);border:1px solid #3b5b7a;border-radius:6px;padding:7px 10px;font-size:12px;">'
            f'<b style="color:#9cb8d1;">{_e(sc.get("title"))}：</b><span style="color:#e6edf5;">{_e(sc.get("action"))}</span></div>'
        )

    return (
        f'<!-- crowding-opportunity-entry:start -->'
        f'<section id="sec-crowding-opportunity" class="report-section" data-report-date="{_e(day)}" '
        f'style="margin:0;padding:18px 20px;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;color:var(--rt-text,#f4f4f5);">'
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px;">'
        f'<div><h3 style="margin:0;font-size:16px;color:#fff;">🧪 主线抱团增强研究 · 板块扩散与情景结论</h3>'
        f'<div style="font-size:12px;color:#9cb8d1;margin-top:2px;">规则主线：<b>{_e(mkt.get("mainline") or "—")}</b> · 阶段：{_e(mkt.get("phase") or "—")} · 动作：{_e(mkt.get("default_action") or "待核验")}</div></div>'
        f'<a href="{_e(href)}" style="padding:5px 12px;background:#dbeaf6;color:#18344e;border-radius:6px;font-weight:700;font-size:12px;text-decoration:none;white-space:nowrap;">打开抱团增强页 →</a>'
        '</div>'
        + (
            '<div style="overflow-x:auto;margin-bottom:10px;"><table style="width:100%;border-collapse:collapse;font-size:12px;">'
            '<thead><tr style="background:rgba(13,17,23,0.45);color:#9cb8d1;text-align:left;"><th style="padding:6px 8px;">方向</th><th style="padding:6px 8px;">状态</th><th style="padding:6px 8px;text-align:center;">涨停 / 高度</th><th style="padding:6px 8px;">核心观察条件</th></tr></thead>'
            f'<tbody>{"".join(sec_rows)}</tbody></table></div>' if sec_rows else ''
        )
        + (f'<div style="display:flex;flex-wrap:wrap;gap:8px;">{"".join(scen_pills)}</div>' if scen_pills else '')
        + '</section><!-- crowding-opportunity-entry:end -->'
    )


def _render_crowding_monitor_section(day: str, monitor_report: dict[str, Any], *, is_site_mode: bool = False) -> tuple[str, str]:
    if not monitor_report:
        return '', ''
    href = f'crowding_monitor/{day}.html' if is_site_mode else f'主线抱团与异动监控_{day}.html'
    tom = monitor_report.get('tomorrow') or {}
    dec = tom.get('decision') or {}
    headline = dec.get('headline') or ''
    stance = dec.get('stance') or ''
    basis = dec.get('basis') or ''
    sectors = dec.get('sector_rows') or []
    stocks = dec.get('stock_rows') or []
    bonds = dec.get('bond_rows') or []
    excluded = dec.get('excluded') or []

    highlights = []
    if sectors:
        sec_items = []
        for r in sectors[:2]:
            rank = r.get('rank') or r.get('order')
            rank_txt = f'#{rank} ' if rank else ''
            anchors = r.get('anchors') or r.get('tier') or ''
            anchor_txt = f'({anchors})' if anchors else ''
            verdict = _short(r.get('verdict') or r.get('judgment') or r.get('reason') or r.get('trigger') or '', 36)
            sec_items.append(f"{rank_txt}{r.get('name', '')}{anchor_txt}{('：' + verdict) if verdict else ''}")
        highlights.append(f'<div><b style="color:#e8b66a;">板块顺位：</b>{_e("；".join(sec_items))}</div>')
    if stocks:
        st_txt = '；'.join(
            f"{r.get('name')}（{_short(r.get('trigger') or r.get('verdict'), 28)}）"
            for r in stocks[:3] if r.get('name')
        )
        highlights.append(f'<div><b style="color:#79c0ff;">主线候选：</b>{_e(st_txt)}</div>')
    if bonds:
        bd_txt = '；'.join(
            f"{r.get('name')}（{_short(r.get('verdict') or r.get('trigger'), 30)}）"
            for r in bonds[:2] if r.get('name')
        )
        highlights.append(f'<div><b style="color:#64d8cb;">转债观察：</b>{_e(bd_txt)}</div>')
    if excluded:
        ex_names = '、'.join(str(x.get('name')) for x in excluded[:6] if x.get('name'))
        highlights.append(f'<div><b style="color:#ff8e88;">明确暂不做（{len(excluded)}只）：</b>{_e(ex_names)}{" 等" if len(excluded) > 6 else ""}</div>')

    # Keep `#sec-crowding-monitor > a` as direct child for mainline_report_layout selector compatibility.
    card_html = (
        f'<!-- crowding-monitor-entry:start -->'
        f'<section id="sec-crowding-monitor" data-monitor-date="{_e(day)}" '
        f'style="margin:0;padding:18px 20px;border:1px solid var(--rt-border,rgba(255,255,255,0.08));background:var(--rt-surface,#111114);border-radius:10px;color:var(--rt-text,#f4f4f5);position:relative;">'
        f'<a href="{_e(href)}" style="float:right;padding:5px 12px;background:#e8b66a;color:#172737;border-radius:6px;font-weight:700;font-size:12px;text-decoration:none;white-space:nowrap;">打开异动监控页 →</a>'
        f'<h3 style="margin:0 0 6px;color:#fff;font-size:16px;">🔎 主线抱团与异动监控 · 明日执行结论</h3>'
        + (f'<div style="font-size:13.5px;font-weight:700;color:#f0f6fc;margin-bottom:4px;">{_e(headline)}</div>' if headline else '')
        + (f'<div style="font-size:12px;color:#b6c8db;margin-bottom:8px;">{_e(stance)}{" ｜ " + _e(_short(basis, 90)) if basis else ""}</div>' if (stance or basis) else '')
        + '<div style="font-size:12.5px;color:#e6edf3;line-height:1.6;clear:both;">' + ''.join(highlights) + '</div>'
        '</section><!-- crowding-monitor-entry:end -->'
    )

    from crowding_decision_view import render_decision
    dec_for_view = (
        {
            'report_date': dec.get('report_date') or day,
            'target_date': dec.get('target_date') or '',
            'facts': dec.get('facts') or [],
            **dec,
        }
        if dec else {}
    )
    decision_html = render_decision(dec_for_view, compact=True, href=href) if dec_for_view else ''
    drawer_html = ''
    if decision_html:
        drawer_html = (
            '<div class="bottom-decision-drawer">'
            '<details data-keep-collapsed="1" style="margin:10px 0 0;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));'
            'border-radius:10px;padding:11px 16px;">'
            f'<summary style="cursor:pointer;color:#e8b66a;font-size:12.5px;font-weight:700;">展开查看明日完整决策表（板块 / 股票 / 转债 / 暂不做） · {_e(headline)}</summary>'
            f'<div style="margin-top:12px;">{decision_html}</div>'
            '</details></div>'
        )
    return card_html, drawer_html


def _render_cb_combined_section(day: str, cb_res: dict[str, Any], cb_plan: dict[str, Any], *, is_site_mode: bool = False) -> str:
    res_href = f'cb_resonance/{day}.html' if is_site_mode else f'股债共振双飞天梯池_{day}.html'
    cb_href = 'site/cb_baotuan/latest.html' if not is_site_mode else 'cb_baotuan/latest.html'
    items = cb_res.get('items') or []
    stats = cb_res.get('stats') or {}
    cb_rows = cb_plan.get('rows') or []
    cb_sum = cb_plan.get('summary') or {}

    badges = []
    if stats:
        badges.extend([
            f"正股涨停共振 <b style='color:#f85149'>{stats.get('zt_count', 0)}只</b>",
            f"高溢价T+0 <b style='color:#bc8cff'>{stats.get('high_prem_count', 0)}只</b>",
            f"强赎/退市拦截 <b style='color:#ef4444'>{stats.get('danger_count', 0)}只</b>",
            f"前10成交 <b style='color:#58a6ff'>{stats.get('top_amt_total', 0)}亿</b>",
        ])
    if cb_sum.get('dated_active_nonzero'):
        badges.append(f"活跃转债 <b style='color:#e3b341'>{cb_sum.get('dated_active_nonzero')}只</b>（总成交 {_fmt_num(cb_sum.get('total_amount_yi'))}亿）")
    badge_html = ' &nbsp;|&nbsp; '.join(badges)

    rows_html = []
    for it in items[:8]:
        rows_html.append(
            f'<tr style="border-bottom:1px solid #21262d;">'
            f'<td style="padding:7px 9px;white-space:nowrap;"><b style="color:#f0f6fc;">{_e(it.get("stk_name"))}</b> {_fmt_pct(it.get("stk_pct"))}</td>'
            f'<td style="padding:7px 9px;white-space:nowrap;"><b style="color:#bc8cff;">{_e(it.get("cb_name"))}</b> '
            f'<span style="font-size:11px;color:{_e(it.get("badge_color") or "#8b949e")};">{_e(it.get("tier_badge"))}</span></td>'
            f'<td style="padding:7px 9px;text-align:right;white-space:nowrap;">{_fmt_num(it.get("cb_price"))} ({_fmt_pct(it.get("cb_pct"))})</td>'
            f'<td style="padding:7px 9px;text-align:right;white-space:nowrap;">{_fmt_num(it.get("cb_amt_yi"), 1, "亿")} / 溢{_fmt_num(it.get("premium"), 1, "%")}</td>'
            f'<td style="padding:7px 9px;font-size:11.5px;color:#9aa7b4;">{_e(_short(it.get("redemption_countdown"), 26))}</td>'
            f'<td style="padding:7px 9px;font-size:12px;color:#e6edf3;line-height:1.45;">{_e(_short(it.get("stop") or it.get("logic"), 52))}</td>'
            f'</tr>'
        )
    if not rows_html and cb_rows:
        for r in cb_rows[:6]:
            rows_html.append(
                f'<tr style="border-bottom:1px solid #21262d;">'
                f'<td style="padding:7px 9px;white-space:nowrap;"><b style="color:#f0f6fc;">{_e(r.get("stock_name") or "—")}</b> {_fmt_pct(r.get("stock_r1"))}</td>'
                f'<td style="padding:7px 9px;white-space:nowrap;"><b style="color:#bc8cff;">{_e(r.get("name"))}</b></td>'
                f'<td style="padding:7px 9px;text-align:right;white-space:nowrap;">{_fmt_num(r.get("close"), 3)} ({_fmt_pct(r.get("r1"))})</td>'
                f'<td style="padding:7px 9px;text-align:right;white-space:nowrap;">{_fmt_num(r.get("amount_yi"), 1, "亿")} / 溢{_fmt_num(r.get("premium_pct"), 1, "%")}</td>'
                f'<td style="padding:7px 9px;font-size:11.5px;color:#9aa7b4;">{_e(_short(r.get("redemption_status") or "", 26))}</td>'
                f'<td style="padding:7px 9px;font-size:12px;color:#e6edf3;">{_e(_short(r.get("watch") or r.get("reason") or "", 52))}</td>'
                f'</tr>'
            )

    table_block = (
        '<div style="overflow-x:auto;margin-top:8px;"><table style="width:100%;border-collapse:collapse;font-size:12px;">'
        '<thead><tr style="background:#1c2128;color:#8b949e;text-align:left;">'
        '<th style="padding:7px 9px;">A股正股</th><th style="padding:7px 9px;">联动转债 / 标签</th>'
        '<th style="padding:7px 9px;text-align:right;">转债价 / 当日</th><th style="padding:7px 9px;text-align:right;">成交 / 溢价</th>'
        '<th style="padding:7px 9px;">强赎与转股条款</th><th style="padding:7px 9px;">定位结论与撤退底线</th>'
        '</tr></thead><tbody>' + ''.join(rows_html) + '</tbody></table></div>'
    ) if rows_html else '<div style="font-size:12.5px;color:#9aa7b4;margin-top:6px;">低中溢价双飞弹性 × 高溢价纯筹码 T+0 × 强赎倒计时防雷详见专项页。</div>'

    return (
        f'<!-- cb-resonance-entry:start -->'
        f'<section class="report-section cb-resonance-entry" data-report-date="{_e(day)}" '
        f'style="margin:0;padding:18px 20px;background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:10px;">'
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:6px;">'
        f'<h3 style="margin:0;color:#f0f6fc;font-size:16px;">🚀 可转债抱团 × 股债共振双飞天梯池 · 强赎防雷结论 ({_e(day)})</h3>'
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
        f'<a href="{_e(res_href)}" style="padding:5px 12px;background:#bd561d;border-radius:6px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;white-space:nowrap;">进入股债共振天梯池 →</a>'
        f'<a href="{_e(cb_href)}" style="padding:5px 12px;background:#0e7490;border-radius:6px;color:#fff;text-decoration:none;font-size:12px;font-weight:700;white-space:nowrap;">可转债抱团页 →</a>'
        '</div></div>'
        + (f'<div style="font-size:12px;color:#c9d1d9;margin-bottom:6px;">{badge_html}</div>' if badge_html else '')
        + table_block
        + '</section><!-- cb-resonance-entry:end -->'
    )


def render_bottom_subpage_conclusions_html(
    report_date_iso: str,
    *,
    conclusions: dict[str, Any],
    is_site_mode: bool = False,
    include_opp: bool = True,
) -> tuple[str, str]:
    """渲染底部四大专项结论全展模块，返回 (cards_html, drawer_html)."""
    day = str(report_date_iso or '')
    parts = [_render_crowding_plan_section(day, conclusions.get('crowding_plan') or {}, is_site_mode=is_site_mode)]
    if include_opp and conclusions.get('crowding_opp'):
        parts.append(_render_crowding_opp_section(day, conclusions['crowding_opp'], is_site_mode=is_site_mode))
    elif include_opp:
        from crowding_opportunity_view import render_entry as render_crowding_opp_entry
        parts.append(render_crowding_opp_entry(day, is_site_mode=is_site_mode))

    mon_card, mon_drawer = _render_crowding_monitor_section(
        day, conclusions.get('crowding_monitor') or {}, is_site_mode=is_site_mode
    )
    if mon_card:
        parts.append(mon_card)

    parts.append(_render_cb_combined_section(
        day,
        conclusions.get('cb_resonance') or {},
        conclusions.get('cb_baotuan') or {},
        is_site_mode=is_site_mode,
    ))
    return ''.join(parts), mon_drawer
