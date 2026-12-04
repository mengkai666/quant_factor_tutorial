"""合并同日抱团研究，并将主报告中的重复全文替换为一个摘要入口。

只读取已有数据并更新静态页面，不运行行情流水线或发布流程。
"""
from __future__ import annotations

import argparse
from datetime import datetime
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT / 'src') not in sys.path:
    sys.path.insert(0, str(ROOT / 'src'))

from crowding_report_hub import export_consolidated_report, render_main_entry

_SECTIONS = (
    r'<!-- baotuan-deep-analysis:start -->.*?<!-- baotuan-deep-analysis:end -->',
    r'<!-- crowding-report-entry:start -->.*?<!-- crowding-report-entry:end -->',
    r'<!-- crowding-plan-panel:start -->.*?<!-- crowding-plan-panel:end -->',
    r'<!-- cb-tracking-teaser:start -->.*?<!-- cb-tracking-teaser:end -->',
    r'<section\b[^>]*class=["\'][^"\']*\bbaotuan-teaser\b[^"\']*["\'][^>]*>.*?</section>',
)


def _matches(document):
    matches = []
    for pattern in _SECTIONS:
        matches.extend(re.finditer(pattern, document, flags=re.S))
    return sorted(matches, key=lambda match: match.start())


def _without_research_sections(document):
    for pattern in _SECTIONS:
        document = re.sub(pattern, '', document, flags=re.S)
    return document


def rewrite_main_document(document, day, *, report_context=None, is_site_mode=False, prefix=''):
    entry = render_main_entry(day, report_context=report_context, is_site_mode=is_site_mode, prefix=prefix)
    matches = _matches(document)
    if not matches:
        return document, {'updated': False, 'reason': '没有发现需合并的抱团区块'}
    # 全文块优先成为入口所在位置；避免移动主报告其他区块。
    primary = next((m for m in matches if 'baotuan-deep-analysis:start' in m.group() or
                    'crowding-report-entry:start' in m.group() or 'crowding-plan-panel:start' in m.group()), matches[0])
    changed = document
    for match in reversed(matches):
        changed = changed[:match.start()] + (entry if match is primary else '') + changed[match.end():]
    if _without_research_sections(document) != _without_research_sections(changed):
        raise ValueError('合并涉及抱团区块之外的内容，未采用修改')
    if changed.count('<!-- crowding-report-entry:start -->') != 1:
        raise ValueError('主报告综合入口数量不正确')
    return changed, {'updated': changed != document, 'merged_sections': len(matches),
                     'mainline_content_preserved': True}


def _report_day(document):
    match = re.search(r'<meta\b(?=[^>]*name=["\']report-date["\'])(?=[^>]*content=["\'](\d{4}-\d{2}-\d{2})["\'])[^>]*>', document, re.I)
    return match.group(1) if match else None


def consolidate(day, *, output_dir=None, data_dir=None):
    output = Path(output_dir or ROOT / 'output')
    data = Path(data_dir or ROOT / 'data')
    context = json.loads((output / 'audit' / f'{day}.json').read_text(encoding='utf-8-sig')).get('context') or {}
    if context.get('report_date') != day:
        raise ValueError('审计日期与合并日期不一致')
    backup = output / 'report_merge_backups' / datetime.now().strftime('%Y%m%d_%H%M%S_%f')
    changed = []

    def write_page(path, body):
        raw = path.read_bytes() if path.exists() else None
        encoded = body.encode('utf-8')
        if raw == encoded:
            return
        if raw is not None:
            dest = backup / path.relative_to(output)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(raw)
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(encoded)

    # 为独立页最新入口留存现有内容。
    for path in (output / '抱团研究与明日预案.html', output / 'site/crowding_plan/latest.html'):
        if path.exists():
            dest = backup / path.relative_to(output)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(path.read_bytes())
    report = export_consolidated_report(day, report_context=context, output_dir=output, data_dir=data)
    targets = [(output / '主线强度追踪.html', False, ''),
               (output / 'site/reports' / f'{day}.html', True, '../'),
               (output / 'site/latest.html', True, ''),
               (output / 'site/reports/latest.html', True, '../')]
    for path, site_mode, prefix in targets:
        if not path.exists():
            continue
        original = path.read_text(encoding='utf-8-sig')
        if _report_day(original) != day:
            continue
        body, result = rewrite_main_document(original, day, report_context=context,
            is_site_mode=site_mode, prefix=prefix)
        if result.get('updated'):
            write_page(path, body)
            changed.append({'path': str(path), **result})
    dated = output / 'site/reports' / f'{day}.html'
    latest = output / 'site/reports/latest.html'
    if dated.exists() and latest.exists():
        old_day = _report_day(latest.read_text(encoding='utf-8-sig'))
        if old_day and old_day < day:
            body = dated.read_text(encoding='utf-8-sig')
            write_page(latest, body)
            changed.append({'path': str(latest), 'updated': True, 'latest_synced_from': str(dated)})
    result = {'report_date': day, 'target_trade_date': report['target_trade_date'],
              'report': report, 'changed_main_pages': changed, 'backup': str(backup),
              'network_requested': False, 'journal_appended': False,
              'scope': '抱团区块合并与主报告入口同步'}
    (output / f'crowding_report_merge_{day}.json').write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--date', required=True)
    args = parser.parse_args()
    print(json.dumps(consolidate(args.date), ensure_ascii=False, indent=2))
