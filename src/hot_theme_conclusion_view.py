"""Compact report surface: position, important news, and visible provenance."""
import html
import re

from hot_theme_conclusions import build_conclusions


def _e(value):
    return html.escape(str(value if value is not None else ''), quote=True)


def _news_link(item, label='新闻：财联社'):
    stamp = str(item.get('published_at', ''))[5:16].replace('T', ' ')
    text = label + (' ' + stamp if stamp else '')
    url = str(item.get('url', ''))
    if not re.fullmatch(r'https://www\.cls\.cn/detail/\d+', url):
        return _e(text)
    return (f'<a href="{_e(url)}" title="{_e(item.get("title", ""))}" target="_blank" '
            f'rel="noopener noreferrer">{_e(text)} ↗</a>')


def render_conclusions(learning, evidence):
    result = build_conclusions(learning, evidence)
    out = ['<div class="hot-theme-learning">',
           f'<p class="theme-thesis"><b>判断</b> {_e(result["summary"])}</p>',
           '<div class="theme-brief-grid">']
    for brief in result['briefs']:
        event = brief['event']
        out.append('<article class="learned-theme-card">'
                   f'<header><h3>{_e(brief["name"])}</h3><span>{_e(brief["stage"])}</span></header>'
                   f'<p class="theme-verdict">{_e(brief["conclusion"])}</p>')
        if event:
            timing = ' · 前期催化延续' if event['date'] < evidence['target_date'] else ''
            out.append(f'<p class="theme-news"><b>{_e(event["kind"] + timing)}</b> '
                       f'{_e(event["summary"])}。</p>')
        else:
            out.append('<p class="theme-news">暂无明确事件型催化，现有电报主要描述盘面表现。</p>')
        out.append(f'<p class="theme-follow">后续看点：{_e(brief["follow"])}</p>')
        if brief['stats']:
            out.append(f'<p class="theme-metric">{_e(brief["stats"])}</p>')
        sources = []
        if event:
            sources.append(_news_link(event))
        elif brief['references']:
            sources.append(_news_link(brief['references'][0], '盘面：财联社'))
        if brief['metric']:
            sources.append('涨幅：财联社轮动')
        if brief['kpl_count']:
            sources.append('涨停：开盘啦复盘')
        out.append('<footer class="theme-source">' + ' · '.join(sources) + '</footer></article>')
    out.append('</div>')
    if result['cooling']:
        out.append(f'<p class="theme-cooling"><b>降温</b> {_e(result["cooling"])} '
                   '<span class="theme-source">来源：财联社看盘/异动</span></p>')
    out.append('</div>')
    return ''.join(out)


def _focus_verdict(stock):
    role = stock.get('role', '')
    if '最高连板' in role:
        height = re.search(r'(\d+)连板', role)
        return (f'{height[1]}连板，' if height else '') + '处于高位情绪观察位，后续看换手承接。'
    if '高开回落' in role:
        return '高开回落，承接偏弱；先看能否收复当日开盘价。'
    if '较大跌幅' in role:
        return '当日明显走弱，修复确认前降低观察优先级。'
    if '成交额居前' in role:
        return '涨停且成交额居前，可作为题材强弱观察标的。'
    return stock.get('action_tag') or '继续观察量价与题材表现。'


def render_section(data):
    evidence = data.get('evidence', {})
    day = data.get('target_date', '')
    out = ['<section class="hot-theme-section">', '''<style>
.hot-theme-section{--ht-bg:#161b22;--ht-card:#0d1117;--ht-line:#30363d;--ht-text:#c9d1d9;--ht-accent:#79c0ff;--ht-muted:#8b949e;margin:25px 0 30px;padding:20px;background:var(--ht-bg);border:1px solid var(--ht-line);border-radius:10px;color:var(--ht-text);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',sans-serif}
.hot-theme-section *{box-sizing:border-box}.hot-theme-section h2{font-size:20px;color:var(--ht-accent);margin:0 0 7px}.hot-theme-section .theme-meta{font-size:12px;color:var(--ht-muted);margin:0 0 15px}.hot-theme-section .theme-thesis{font-size:15px;line-height:1.8;margin:0 0 15px;padding:11px 14px;background:var(--ht-card);border-left:3px solid var(--ht-accent)}
.hot-theme-section .theme-brief-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:12px}.hot-theme-section .learned-theme-card{padding:15px;border:1px solid var(--ht-line);border-radius:7px;background:var(--ht-card);min-width:0;display:flex;flex-direction:column}.hot-theme-section .learned-theme-card header{display:flex;justify-content:space-between;align-items:center;gap:10px}.hot-theme-section .learned-theme-card h3{margin:0;color:#f0f6fc;font-size:18px}.hot-theme-section .learned-theme-card header span{font-size:11px;color:#f0883e;white-space:nowrap}
.hot-theme-section .theme-verdict{font-size:14px;font-weight:650;line-height:1.7;margin:10px 0;color:#f0f6fc}.hot-theme-section .theme-news{font-size:12px;line-height:1.8;margin:0 0 9px;overflow-wrap:anywhere}.hot-theme-section .theme-news b{color:var(--ht-accent);font-weight:500}.hot-theme-section .theme-follow{font-size:12px;line-height:1.7;margin:0 0 10px;color:#b1bac4}.hot-theme-section .theme-metric{font-size:11px;color:#f0883e;margin:auto 0 8px;font-variant-numeric:tabular-nums}.hot-theme-section .theme-source{font-size:11px;line-height:1.8;color:var(--ht-muted)}
.hot-theme-section .learned-theme-card footer{padding-top:7px;border-top:1px solid #21262d}.hot-theme-section a{color:var(--ht-accent);text-decoration:none}.hot-theme-section a:hover{text-decoration:underline}.hot-theme-section a:focus-visible{outline:2px solid var(--ht-accent);outline-offset:3px}.hot-theme-section .theme-cooling,.hot-theme-section .theme-family{font-size:12px;line-height:1.8;margin:12px 0}.hot-theme-section .theme-cooling b{color:#d29922}.hot-theme-section .theme-focus{margin-top:14px;border-top:1px solid var(--ht-line);padding-top:12px}.hot-theme-section .theme-focus h3{font-size:14px;margin:0 0 10px}.hot-theme-section .theme-focus-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px}.hot-theme-section .theme-focus-item{font-size:12px;line-height:1.7;padding:10px;background:var(--ht-card);border-radius:5px}.hot-theme-section .theme-focus-item p{margin:3px 0}.hot-theme-section .theme-footnote{font-size:11px;color:var(--ht-muted);margin:14px 0 0;line-height:1.8}
@media(max-width:600px){.hot-theme-section{padding:14px}.hot-theme-section h2{font-size:18px}.hot-theme-section .theme-thesis{font-size:13px}.hot-theme-section .learned-theme-card{padding:12px}}
</style>''', '<h2 class="theme-section-title">🔥 热门板块 · 关键新闻与结论</h2>',
           f'<p class="theme-meta">基准日: <b>{_e(day)}</b></p>',
           render_conclusions(data.get('learning', {}), {**evidence, 'target_date': day})]
    families = [row for row in data.get('name_lines', []) if row.get('news_backed')]
    if families:
        out.append('<p class="theme-family"><b>名称主线</b> ' + '；'.join(
            _e(r['name'] + '：' + r['status_badge']) for r in families[:3]) +
            '。<span class="theme-source">来源：财联社看盘、同日行情</span></p>')
    focus = data.get('focus_stocks', [])[:4]
    if focus:
        out.append('<div class="theme-focus"><h3>焦点个股结论</h3><div class="theme-focus-list">')
        for stock in focus:
            pct = stock.get('pct_chg')
            pct_text = f'{pct:+.2f}%' if isinstance(pct, (int, float)) else '—'
            out.append(f'<div class="theme-focus-item"><b>{_e(stock.get("name"))}</b> '
                       f'<span>{_e(stock.get("code"))} · {_e(pct_text)}</span>'
                       f'<p>{_e(_focus_verdict(stock))}</p>')
            links = [_news_link(stock['evidence'][0], '新闻：财联社')] if stock.get('evidence') else []
            links.append('行情：腾讯')
            if '最高连板' in stock.get('role', '') or '成交额居前' in stock.get('role', ''):
                links.append('涨停：当日涨停池')
            out.append('<div class="theme-source">' + ' · '.join(links) + '</div></div>')
        out.append('</div></div>')
    out.append('</section>')
    return ''.join(out)
