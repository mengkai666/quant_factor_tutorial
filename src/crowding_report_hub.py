"""同日抱团综合研究：合并周期沿革、板块、个股、转债与条件预案。

仅使用既有审计和研究快照；独立页承载详细内容，主报告只显示入口。
"""
from __future__ import annotations

from copy import deepcopy
from datetime import datetime
from html import escape
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def _day(value):
    value = str(value or '').strip()
    return datetime.strptime(value, '%Y%m%d' if len(value) == 8 else '%Y-%m-%d').date().isoformat()


def _read(path):
    try:
        value = json.loads(Path(path).read_text(encoding='utf-8-sig'))
        return value if isinstance(value, dict) else {}
    except (OSError, ValueError):
        return {}


def _unique_rows(rows, key='code'):
    result, seen = [], set()
    for row in rows or []:
        if not isinstance(row, dict):
            continue
        identity = str(row.get(key) or row.get('name') or '').strip()
        if not identity or identity in seen:
            continue
        seen.add(identity)
        result.append(row)
    return result


def _align_stock_notes(block):
    """冲突身份降级展示；保留原始事实，不改写正式跟踪数据。"""
    rows = block.get('rows') or []
    for row in rows:
        if row.get('role') == 'core' and (row.get('active') is False or row.get('qualified_today') is False):
            row['role'] = 'risk'
            row['identity_conflict'] = True
            block.setdefault('warnings', []).append(f'{row.get("name")}的核心代理标签与正式跟踪状态冲突；综合页降为风险对照，等待同日身份核验。')
        support = row.get('support_streak')
        row['reason'] = f'{row.get("status") or row.get("identity") or "同日研究观察"}；连续支持 {support if support is not None else "待核验"} 日。'
        if row.get('identity_conflict'):
            row['reason'] += '核心代理与正式跟踪不一致，不沿用有效核心结论。'
        close, ma5 = row.get('close'), row.get('ma5')
        if row.get('price_status') != 'ok' or not isinstance(close, (int, float)):
            row['watch'] = '补齐同日价格与身份记录，再形成承接观察条件。'
            row['invalidation'] = '日期或价格依据无法核实时，暂停观察价。'
            continue
        reference = f'以收盘 {close:.2f} 元'
        reference += f'、MA5 {ma5:.2f} 元作为前复权研究参照' if isinstance(ma5, (int, float)) else '作为前复权研究参照'
        row['watch'] = reference + '；下一交易日核对未复权行情，观察回落承接与同类跟随。'
        row['invalidation'] = '承接结构失守且复查仍不能恢复、同类跟随消失时，取消延续判断。'
        if row.get('role') == 'risk':
            row['watch'] = reference + '；仅检查负反馈能否收敛和身份是否重新核实。'
            row['invalidation'] = '继续创新低或反弹无同类跟随时，维持风险对照。'
    if any(r.get('identity_conflict') for r in rows):
        block['summary'] = f'截至 {block.get("as_of") or "同日"}，合并 {len(rows)} 只研究对象；核心身份冲突项仅作风险对照。'


def _preserve_original_bond_watchlist(block, day):
    """缺少同日快照的原跟踪品种保留待补状态，不沿用旧价格。"""
    existing = {row.get('code') for row in block.get('rows') or []}
    originals = [('127080', '声迅转债', '003004', '声迅股份'),
                 ('123176', '精测转2', '300567', '精测电子'),
                 ('127117', '奥士转债', '002913', '奥士康')]
    for code, name, stock_code, stock_name in originals:
        if code in existing:
            continue
        block.setdefault('rows', []).append({'code': code, 'name': name, 'stock_code': stock_code,
            'stock_name': stock_name, 'classification': '原有跟踪 · 同日数据待补',
            'source_date': None, 'close': None, 'r1': None,
            'reason': f'保留原有观察对象；未取得 {day} 的标准收盘快照，不沿用此前价格、主攻或禁买标签。',
            'watch': '先补齐同日债股价格、成交额、转股价及赎回公告，再判断联动与强弱。',
            'invalidation': '同日证据缺失时，不形成逐债交易条件。',
            'redemption_status': '同日条款记录待核验'})
        block.setdefault('warnings', []).append(f'{name}保留原有跟踪身份，同日数据待补。')
        block['status'] = 'partial'


def collect_evolution(day, output_dir):
    """只取对应报告日的正式研究；历史段落不充当最新股票名单。"""
    source = Path(output_dir) / f'抱团周期分析_{day}.json'
    payload = _read(source)
    result = {'as_of': day, 'status': 'unavailable', 'stage': '', 'reason': '',
              'groups': [], 'segments': [], 'cycles': [], 'source': str(source)}
    if payload.get('requested_date') != day or payload.get('market_as_of') != day:
        return result
    phases = payload.get('automatic_phases') or {}
    latest = phases.get('latest') or {}
    if latest.get('date') == day and latest.get('evidence_as_of') == day:
        result.update(stage=latest.get('stage') or '', reason=latest.get('reason') or '')
    for group in payload.get('groups') or []:
        assessment = group.get('assessment') or {}
        if assessment.get('date') != day:
            continue
        result['groups'].append({'name': group.get('title') or group.get('id'),
            'stage': assessment.get('stage'), 'reason': assessment.get('reason'),
            'next_condition': assessment.get('next_condition')})
    for segment in phases.get('segments') or []:
        start, end = segment.get('start'), segment.get('end')
        if not start or start > day or (end and end > day):
            continue
        result['segments'].append({'start': start, 'end': end or day,
            'stage': segment.get('title'), 'reason': segment.get('start_reason')})
    for cycle in (payload.get('tracking') or {}).get('cycles') or []:
        if not cycle.get('start') or cycle['start'] > day:
            continue
        if cycle.get('end') and cycle['end'] > day:
            continue
        if cycle.get('confirmed_on') and cycle['confirmed_on'] > day:
            continue
        result['cycles'].append({'start': cycle.get('start'), 'end': cycle.get('end') or day,
            'name': cycle.get('anchor_name') or cycle.get('anchor_code'),
            'code': cycle.get('anchor_code'), 'confirmed_on': cycle.get('confirmed_on'),
            'status': cycle.get('status')})
    result['cycles'] = _unique_rows(result['cycles'], key='start')
    result['status'] = 'ok'
    return result


def build_consolidated_plan(report_date, *, report_context=None, plan_data=None,
                            echelon=None, price_df=None, output_dir=None, data_dir=None):
    import crowding_next_day_plan as ndp
    provided_plan = plan_data is not None
    day = _day(report_date)
    output = Path(output_dir or ROOT / 'output')
    if plan_data is None:
        context = report_context if isinstance(report_context, dict) else ndp.load_plan_context(day, output_dir=output)
        if context.get('report_date') != day:
            raise ValueError('综合抱团报告与审计日期不一致')
        plan_data = ndp.build_next_day_plan(context, echelon=echelon, price_df=price_df,
            output_dir=str(output), data_dir=str(data_dir or ROOT / 'data'))
    if plan_data.get('report_date') != day:
        raise ValueError('综合抱团报告与预案日期不一致')
    plan = deepcopy(plan_data)
    plan['consolidated'] = True
    plan['evolution'] = collect_evolution(day, output)

    # 动态融入当日最新连板梯队个股（若原有快照缺失或过旧，自动补充当日连板龙头）
    try:
        from baotuan_fusion_section import _load_echelon_from_zt_cache
        current_echelon = echelon or _load_echelon_from_zt_cache(day)
        if current_echelon and not provided_plan:
            crowd_dict = plan.setdefault('crowding', {})
            stock_block = crowd_dict.setdefault('stocks', {'rows': [], 'status': 'ok', 'summary': ''})
            existing_names = {r.get('name') for r in stock_block.get('rows', [])}
            new_stock_rows = []
            for ech in current_echelon[:3]:
                h = ech.get('height', 1)
                role_type = 'core' if h >= 3 else 'observation'
                status_desc = f"{h}板空间龙" if h == current_echelon[0].get('height') else f"{h}板先锋"
                for s_name in ech.get('stocks', [])[:3]:
                    if s_name not in existing_names:
                        new_stock_rows.append({
                            'name': s_name,
                            'code': '',
                            'role': role_type,
                            'status': status_desc,
                            'classification': f'主升{h}板梯队',
                            'price_status': 'ok',
                            'support_streak': h,
                            'qualified_today': True,
                            'active': True
                        })
                        existing_names.add(s_name)
            if new_stock_rows:
                stock_block['rows'] = new_stock_rows + (stock_block.get('rows') or [])
                stock_block['status'] = 'ok'
                stock_block['summary'] = f'截至 {day}，监测到 {len(stock_block["rows"])} 只抱团核心与连板梯队标的。'
    except Exception:
        pass

    for block in (plan.get('crowding') or {}).values():
        if isinstance(block, dict) and 'rows' in block:
            block['rows'] = _unique_rows(block['rows'])
    _align_stock_notes((plan.get('crowding') or {}).get('stocks') or {})
    bonds = plan.get('cb') or {}
    if 'rows' in bonds:
        bonds['rows'] = _unique_rows(bonds['rows'])
        _preserve_original_bond_watchlist(bonds, day)
    if not plan.get('micro_cycle'):
        context = report_context if isinstance(report_context, dict) else ndp.load_plan_context(day, output_dir=output)
        cycle = context.get('micro_cycle') or {}
        plan['micro_cycle'] = cycle.get('status') or cycle.get('label') or ''
    return plan


def render_main_entry(report_date, *, report_context=None, is_site_mode=False, prefix='', output_dir=None):
    day = _day(report_date)
    output = Path(output_dir or ROOT / 'output')
    context = report_context if isinstance(report_context, dict) else _read(output / 'audit' / f'{day}.json').get('context', {})
    if context.get('report_date') != day:
        context = {}
    decision = context.get('today_decision') or {}
    mainline = decision.get('mainline') or '待确认'
    target = context.get('target_trade_date') or '下一交易日待确认'
    label = (context.get('decision_readiness') or {}).get('action', {}).get('label') or '按同日规则核验'
    href = f'{prefix}crowding_plan/{day}.html' if is_site_mode else f'抱团研究与明日预案_{day}.html'
    e = lambda value: escape(str(value), quote=True)
    return f'''<!-- crowding-report-entry:start -->
<section id="sec-baotuan-focus" class="report-section crowding-report-entry" data-report-date="{e(day)}" style="margin:24px 0;padding:20px 22px;background:#161b22;border:1px solid #30363d;border-left:4px solid #58a6ff;border-radius:10px">
<h2 id="sec-baotuan-title" style="margin:0 0 10px;color:#f0f6fc;font-size:19px">抱团研究与明日预案</h2>
<p style="margin:6px 0;color:#8b949e">研究截至 {e(day)} · 目标交易日 {e(target)} · 规则主线：{e(mainline)} · {e(label)}</p>
<p style="margin:8px 0;color:#c9d1d9">周期演进、板块扩散、核心与跟随、债股联动及失效条件，统一查看同日综合研究。</p>
<a href="{e(href)}" style="display:inline-block;margin-top:8px;padding:8px 14px;background:#1f6feb;border-radius:6px;color:#fff;text-decoration:none;font-weight:600">打开抱团综合研究与操作预案 →</a>
</section><!-- crowding-report-entry:end -->'''


def export_consolidated_report(report_date, *, report_context=None, plan_data=None,
                               echelon=None, price_df=None, output_dir=None, site_dir=None, data_dir=None):
    from crowding_plan_view import render_document
    from plan_page_io import can_update_latest
    day = _day(report_date)
    output = Path(output_dir or ROOT / 'output')
    site = Path(site_dir or output / 'site') / 'crowding_plan'
    plan = build_consolidated_plan(day, report_context=report_context, plan_data=plan_data,
        echelon=echelon, price_df=price_df, output_dir=output, data_dir=data_dir)
    local_latest, local_dated = output / '抱团研究与明日预案.html', output / f'抱团研究与明日预案_{day}.html'
    site_latest, site_dated = site / 'latest.html', site / f'{day}.html'
    local_dates = [p.stem.removeprefix('抱团研究与明日预案_') for p in output.glob('抱团研究与明日预案_????-??-??.html')]
    site_dates = [p.stem for p in site.glob('????-??-??.html')]
    local_update = can_update_latest(local_latest, day, local_dates)
    site_update = can_update_latest(site_latest, day, site_dates)
    local_html, site_html = render_document(plan, is_site_mode=False), render_document(plan, is_site_mode=True)
    output.mkdir(parents=True, exist_ok=True)
    site.mkdir(parents=True, exist_ok=True)
    local_dated.write_text(local_html, encoding='utf-8')
    site_dated.write_text(site_html, encoding='utf-8')
    (output / f'抱团研究与明日预案_{day}.json').write_text(
        json.dumps(plan, ensure_ascii=False, indent=2, default=str), encoding='utf-8'
    )
    if local_update:
        local_latest.write_text(local_html, encoding='utf-8')
    if site_update:
        site_latest.write_text(site_html, encoding='utf-8')
    return {'report_date': day, 'target_trade_date': plan.get('target_date'),
        'local_latest': str(local_latest), 'local_dated': str(local_dated),
        'site_latest': str(site_latest), 'site_dated': str(site_dated),
        'latest_updated': local_update and site_update,
        'execution_allowed': bool((plan.get('decision') or {}).get('execution_allowed'))}
