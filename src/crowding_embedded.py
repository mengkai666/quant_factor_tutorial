"""Preserve the original embedded research as explicitly dated historical text."""
from html import escape
from pathlib import Path
import re

from crowding_monitor_data import read


def _bond_anchor(body):
    if 'id="sec-original-cb-plan"' in body:
        return body
    return re.sub(r'(?=<!--\s*【核心实战矩阵四】)',
                  '<span id="sec-original-cb-plan" style="display:block;scroll-margin-top:20px"></span>\n',
                  body, count=1)


def render_original_links(body):
    if '<!-- baotuan-deep-analysis:start -->' not in body:
        return ''
    bond_href = '#sec-original-cb-plan' if 'id="sec-original-cb-plan"' in body else '#sec-baotuan-focus'
    links = [(bond_href, '直达原转债抱团分析'), ('#sec-baotuan-focus', '原抱团研究全文')]
    if '<!-- cb-stock-resonance-pool:start -->' in body:
        links.append(('#sec-cb-stock-resonance', '原股债共振表'))
    links.append(('#sec-crowding-monitor', '本轮明日预案与异动监控'))
    return ('<!-- crowding-original-links:start --><nav aria-label="抱团研究快捷入口" '
            'style="margin:22px 0 12px;padding:14px 18px;background:#161b22;border:1px solid #30363d;'
            'border-radius:8px;display:flex;flex-wrap:wrap;gap:16px">' +
            ''.join(f'<a href="{href}" style="color:#58a6ff;font-weight:600">{label} →</a>' for href, label in links) +
            '</nav><!-- crowding-original-links:end -->')


def place_main_research(document):
    """Keep the full original research in its main-report slot before the ladder."""
    ladder = r'<h2\b[^>]*>[^<]*主线天梯[^<]*</h2>'
    if not re.search(ladder, document):
        return document
    # Older insertion paths placed the new entry inside the original wrapper.
    # Detach it first so moving the wrapper cannot carry a second entry along.
    monitor = r'<!-- crowding-monitor-entry:start -->.*?<!-- crowding-monitor-entry:end -->'
    match = re.search(monitor, document, re.S)
    monitor_body = match.group() if match else ''
    if match:
        document = re.sub(monitor + r'\n?', '', document, count=1, flags=re.S)
    blocks = []
    for key in ('baotuan-deep-analysis', 'cb-stock-resonance-pool'):
        wrapped = f'crowding-original-{key}'
        marker = wrapped if f'<!-- {wrapped}:start -->' in document else key
        pattern = rf'<!-- {marker}:start -->.*?<!-- {marker}:end -->'
        match = re.search(pattern, document, re.S)
        if match:
            blocks.append(_bond_anchor(match.group()))
            document = re.sub(pattern + r'\n?', '', document, count=1, flags=re.S)
    if monitor_body:
        blocks.append(monitor_body)
    if not blocks:
        return document
    document = re.sub(r'<!-- crowding-original-links:start -->.*?<!-- crowding-original-links:end -->\n?',
                      '', document, flags=re.S)
    body = '\n'.join(blocks).replace('请查看上方新版监控。', '请查看本轮明日预案与异动监控。')
    links = render_original_links(body)
    bundle = (links + '\n' if links else '') + body + '\n'
    return re.sub(ladder, lambda m: bundle + m.group(), document, count=1)


def render_saved_sections(day, *, output_dir, is_site=False, prefix=''):
    """Read the recovered snapshot; never regenerate old text with live quotes."""
    archive = read(Path(output_dir) / 'crowding_monitor' / 'embedded_research.json') or {}
    sections = {}
    for item in archive.get('sections', []):
        key = item.get('key')
        if key not in ('baotuan-deep-analysis', 'cb-stock-resonance-pool'):
            continue
        source_day = item.get('section_date', '')
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', source_day) or source_day > day:
            continue
        body = item.get('html', '')
        if not body.startswith(f'<!-- {key}:start -->') or not body.endswith(f'<!-- {key}:end -->'):
            continue
        body = _bond_anchor(body)
        # The former standalone resonance page is also present below, in full.
        body = body.replace('href="股债共振双飞天梯池_最新.html"', 'href="#sec-cb-stock-resonance"')
        if is_site:
            from publish_site import _rebase_main_nav_links
            body = _rebase_main_nav_links(body, 'reports' if prefix == '../' else 'site')
        title = '原抱团分析全文' if key == 'baotuan-deep-analysis' else '原股债共振表'
        if source_day < day:
            notice = (f'<aside style="margin:24px 0 0;padding:14px 18px;border:1px solid #66788b;'
                      f'border-left:4px solid #e8b66a;border-radius:6px;background:#182637;color:#e8eef5">'
                      f'<strong>{title} · 历史留档</strong><br>'
                      f'原正文标注日期：{escape(source_day)}；原主报告日期：{escape(str(archive.get("main_report_date", "待核")))}。'
                      f'保留当时原文，未用本轮行情重算；其中“实时”“明日”及价格、判断均属于原报告。'
                      f'当前概念归类、行情及异动条件请查看本轮明日预案与异动监控。</aside>')
            sections[key] = (f'<!-- crowding-original-{key}:start -->\n{notice}\n{body}\n'
                             f'<!-- crowding-original-{key}:end -->')
        else:
            sections[key] = body
    return sections
