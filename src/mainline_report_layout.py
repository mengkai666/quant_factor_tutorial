"""Compose the daily report around review and plan, using already rendered evidence.

This presentation boundary never fetches quotes or recomputes a recommendation.
Large evidence tables and research retain their original dates and source links.
"""
from __future__ import annotations

from copy import deepcopy
from html import escape
import json
from pathlib import Path
import re
import shutil

from bs4 import BeautifulSoup, Tag

VERSION = "review-plan-v1"
KINDS = {"data": "板块与梯队", "structure": "周期与结构", "research": "专项研究"}


def _text(node):
    return node.get_text(" ", strip=True) if node else ""


def _clean(value):
    return re.sub(r"^[^\w\u3400-\u9fff【]+", "", str(value)).strip()


def _html(node):
    return str(node) if node else ""


def _section(title, content, ident="", extra=""):
    if not content:
        return ""
    anchor = f' id="{ident}"' if ident else ''
    return (f'<section class="report-block"{anchor}><div class="block-heading">'
            f'<h3>{escape(title)}</h3>{extra}</div>{content}</section>')


def _table(headers, rows, cls=""):
    if not rows:
        return '<p class="empty-evidence">该项证据未提供。</p>'
    return (f'<div class="report-table-scroll" tabindex="0"><table class="report-table {cls}"><thead><tr>'
            + "".join(f'<th scope="col">{escape(x)}</th>' for x in headers)
            + '</tr></thead><tbody>'
            + "".join('<tr>' + "".join(f'<td>{cell}</td>' for cell in row) + '</tr>' for row in rows)
            + '</tbody></table></div>')


def _link(href, label, cls="detail-link"):
    return f'<a class="{cls}" href="{escape(href, quote=True)}">{escape(label)} <span aria-hidden="true">↗</span></a>'


def _plain_table(table, *, drop_columns=()):
    if table is None:
        return ""
    rows = table.select("tr")
    headers = [_clean(_text(c)) for i, c in enumerate(rows[0].find_all(["th", "td"], recursive=False)) if i not in drop_columns]
    values = [[escape(_clean(_text(c))) for i, c in enumerate(row.find_all(["td", "th"], recursive=False)) if i not in drop_columns]
              for row in rows[1:]]
    return _table(headers, values)


def _mainline_rows(soup):
    table = soup.select_one(".ml-data-table")
    if not table or len(table.select("tr")) < 2:
        return []
    branches = table.select("tr")[1].select("td")
    offset, rows = 0, []
    order = {"S": 0, "A": 1, "B": 2, "C": 3, "D": 4, "E": 5}
    for cell in table.select("tr")[0].select(".ml-header"):
        name = _text(cell).split(" (")[0]
        grade = next((x[7:] for x in cell.get("class", []) if x.startswith("rating-")), "—")
        count = int(cell.get("colspan", 1))
        selected = branches[offset:offset + count]
        offset += count
        selected.sort(key=lambda x: order.get(_text(x.select_one("small")).replace("级", "").rstrip("+"), 9))
        rows.append((name, grade, _text(cell.select_one(".trend-tag")),
                     " · ".join(_text(x) for x in selected[:3]), order.get(grade, 9)))
    return sorted(rows, key=lambda row: row[-1])


def _candidate_rows(soup):
    rows = []
    for group in soup.select(".dbd-action-group"):
        heading = group.find("div", recursive=False)
        group_name = _text(heading.find("b")) if heading else ""
        position = _text(heading.find("span")) if heading else ""
        for card in group.select(".candidate-card"):
            pieces = card.find_all("div", recursive=False)
            if len(pieces) < 3:
                continue
            identity = pieces[0]
            name = _text(identity.find("b"))
            code = re.search(r"\b(?:sh|sz|bj)\d{6}\b", _text(identity))
            price = re.search(r"参考收盘\s*([\d.]+)", _text(identity))
            role = identity.find_all("span", recursive=False)
            facts = pieces[1].find_all("span", recursive=False)
            fields = {}
            for b in card.find_all("b"):
                label = _text(b).strip("：:")
                if label in ("触发条件", "失效底线"):
                    fields[label] = _text(b.parent).replace(_text(b), "", 1).strip()
            rows.append([
                f'<strong>{escape(name)}</strong><small>{escape(code.group() if code else "代码未提供")}</small>',
                escape(_text(role[-1]) if role else group_name) + '<small>' + escape(_text(facts[0]) if facts else group_name) + '</small>',
                escape(price.group(1) if price else "未提供"),
                escape(_text(facts[1]) if len(facts) > 1 else "未提供") + '<small>' + escape(position) + '</small>',
                escape(fields.get("触发条件", "未提供")),
                escape(fields.get("失效底线", "未提供")),
            ])
    return rows


def _scenario_table(soup):
    scenarios = soup.select(".dbd-scen")
    if not scenarios:
        return ""
    headers = ["核验时点"] + [_text(x.select_one(".dbd-scen-name")) for x in scenarios]
    rows = []
    phases = [("竞价", "09:25 · 竞价"), ("9:35", "09:35 · 承接"),
              ("10:00", "10:00 · 扩散"), ("午后", "午后 · 持续性"), ("失效", "撤销条件")]
    for token, label in phases:
        cells = [escape(label)]
        for scenario in scenarios:
            items = [_text(li) for li in scenario.select("li") if _text(li).startswith(token)]
            cells.append('<ul class="evidence-list">' + ''.join(f'<li>{escape(x)}</li>' for x in items) + '</ul>' if items else '未提供')
        rows.append(cells)
    rows.append(["原情景仓位"] + [escape(_text(x.select_one(".dbd-scen-pos"))) for x in scenarios])
    return _table(headers, rows, "scenario-table")


def _position_disagreement(soup):
    cap = re.search(r"(\d+(?:\.\d+)?\s*[-–至]\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?)\s*成", _text(soup.select_one(".dbd-hbig")))
    caps = []
    for node in soup.select(".dbd-scen-pos"):
        value = re.search(r"(\d+(?:\.\d+)?\s*[-–至]\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?)\s*成", _text(node))
        if value:
            caps.append(value.group())
    if cap and any(re.sub(r"\s", "", x) != re.sub(r"\s", "", cap.group()) for x in caps):
        return f'仓位口径待核对：执行计划为 {cap.group()}；情景树分别为 {"、".join(caps)}。原报告未给出统一后的仓位值。'
    return ""


def _count_disagreements(soup):
    # Do not merge different taxonomies into an invented single count.
    result = []
    text = _text(soup.select_one(".daily-fupan-section"))
    wrapper = soup.select_one(".wrapper")
    rebound = next((x for x in wrapper.find_all("div", recursive=False) if "反弹分类复盘" in _text(x)[:60]), None)
    rebound_text = _text(rebound)
    for name, *_ in _mainline_rows(soup):
        a = re.search(re.escape(name) + r"\s*[（(]\s*(\d+)只涨停", text)
        b = re.search(re.escape(name) + r"\s*[（(]今日涨停\s*(\d+)只", rebound_text)
        if a and b and a.group(1) != b.group(1):
            result.append(f'{name}涨停数：盘面复盘 {a.group(1)} 只，反弹分类 {b.group(1)} 只；口径未统一。')
    return result


def _dated_href(href, day, *, site_mode):
    """Historical pages must not silently navigate to a later trading day's plan."""
    if not href or href.startswith(("#", "http:", "https:", "mailto:", "javascript:")):
        return href
    aliases = {
        "今日复盘与明日预案_最新.html": "plan",
        "zhao个股追踪_最新.html": "zhao", "数据问题与决策审计_最新.html": "diagnostics",
        "股债共振双飞天梯池_最新.html": "cb_resonance", "抱团研究与明日预案.html": "crowding_plan",
        "细分板块强势轨迹_最新.html": "sub_tracks", "可转债抱团复盘与追踪.html": "cb_baotuan",
    }
    filename = href.split("#")[0].removeprefix("./")
    if filename in aliases:
        return ("../" if site_mode else "site/") + aliases[filename] + f"/{day}.html"
    href = re.sub(r"/(latest)\.html", f"/{day}.html", href)
    if site_mode and href.startswith("site/"):
        href = "../" + href[5:]
    return href


def _collect_research(soup, day, site_mode):
    selectors = [
        (".crowding-report-entry a", "抱团综合研究与预案", "周期 · 核心与跟随 · 债股联动"),
        ("#sec-crowding-opportunity a", "抱团机会追踪", "旧核心修复 · 新抱团比较"),
        ("#sec-crowding-monitor > a", "异动监控", "异动阈值 · 失效条件"),
        (".cb-resonance-entry a", "股债共振", "转债弹性 · 强赎条款"),
        (".research-subpage-entry a", "多板块观察", "板块候选 · 近期多板股"),
        (".dbd-diagnostics-entry a", "数据与决策审计", "缺失项 · 门禁 · 决策留痕"),
    ]
    rows, seen = [], set()
    for selector, label, detail in selectors:
        a = soup.select_one(selector)
        if a and a.get("href"):
            href = _dated_href(a["href"], day, site_mode=site_mode)
            seen.add(href)
            rows.append((href, label, detail))
    for a in soup.select("#sec-war-room-hub a, .sub-tracks-drawer a"):
        href = _dated_href(a.get("href", ""), day, site_mode=site_mode)
        if not href or href in seen or href.startswith("#"):
            continue
        seen.add(href)
        label = _clean(_text(a))
        # Teasers contain whole paragraphs; only use their subject as a link label.
        if "sub-tracks-drawer" in a.parent.get("class", []) or "独立全屏" in label:
            label = "细分板块强势轨迹"
        label = label.replace("进入", "").replace("作战室", "").replace("专属室", "").replace("→", "").replace("↗", "").strip()
        rows.append((href, label, ""))
    return ''.join(f'<a class="research-link" href="{escape(href, quote=True)}"><strong>{escape(label)}</strong><span>{escape(detail)}</span><b aria-hidden="true">↗</b></a>' for href, label, detail in rows)


def _source_chunks(soup):
    """Read direct-child groups so script/data dependencies travel with charts."""
    wrapper = soup.select_one(".wrapper")
    nodes = [x for x in wrapper.children if isinstance(x, Tag)]
    groups = {}
    for i, node in enumerate(nodes):
        if node.name == "h2":
            chunk = [node]
            for sibling in nodes[i + 1:]:
                if sibling.name in ("h2", "section") or (sibling.name == "div" and sibling.get("class") in (["leader-tracker"], ["rating-bar"])):
                    break
                chunk.append(sibling)
            groups[_text(node)] = chunk
    # Older generators kept the strong-stock ladder outside the visible report.
    # It belongs in the evidence page and must remain available after the split.
    for hidden in wrapper.select('.report-hidden-block'):
        children = [x for x in hidden.children if isinstance(x, Tag)]
        for i, node in enumerate(children):
            if node.name == 'h2':
                end = next((j for j in range(i + 1, len(children)) if children[j].name == 'h2'), len(children))
                groups[_text(node)] = children[i:end]
    return nodes, groups


def _chunk(groups, keyword):
    return groups.get(next((name for name in groups if keyword in name), ""), [])


def _aux_document(source, body, title, day, main_name, filenames, *, chart_scripts=""):
    head = deepcopy(source.head)
    if head.title:
        head.title.string = f"{title} · {day}"
    # JSON provenance stays intact; only executable scripts necessary for this page load.
    for script in list(head.find_all("script")):
        if script.get("type") != "application/json":
            script.decompose()
    for style in source.select("body style"):
        head.append(deepcopy(style))
    css = BeautifulSoup('<style>' + _css() + '</style>', "html.parser").style
    head.append(css)
    if chart_scripts or 'chart-container' in body or 'sentimentChart' in body:
        asset = source.new_tag("script", src="echarts.min.js")
        head.append(asset)
        from web_assets import _MISSING_NOTICE_JS
        notice = _MISSING_NOTICE_JS.replace('ECharts CDN 不可达', '本地图表资源缺失').replace(
            '.chart-container, .chart-wrap', '.chart-container, .chart-wrap, #sentimentChart')
        head.append(BeautifulSoup(notice, 'html.parser').script)
    nav = _navigation(main_name, filenames, current=title)
    return (f'<!DOCTYPE html><html lang="zh-CN" data-report-theme="mainline" data-report-layout="{VERSION}">{head}'
            f'<body class="focused-report evidence-page"><div class="report-shell">{nav}'
            f'<header class="report-header"><div><p class="report-eyebrow">主线强度追踪 / {day}</p><h1>{title}</h1></div></header>'
            f'<main>{body}</main><footer class="report-footer">{_link(main_name, "返回复盘与预案")}</footer></div>'
            + chart_scripts + '</body></html>')


def _navigation(main_name, filenames, current="复盘与预案"):
    links = [(main_name, "复盘与预案")] + [(filenames[k], v) for k, v in KINDS.items()]
    return '<nav class="report-pages" aria-label="报告页面">' + ''.join(
        f'<a href="{escape(href, quote=True)}"' + (' aria-current="page"' if label == current else '') + f'>{label}</a>'
        for href, label in links) + '</nav>'


def _css():
    return Path(__file__).with_name("mainline_report_layout.css").read_text(encoding="utf-8")


def _canonical_date_meta(document, day):
    # Existing offline publishers consume the name-first meta convention.
    return re.sub(r'<meta\b(?=[^>]*\bname="report-date")[^>]*>',
                  f'<meta name="report-date" content="{day}">', document)


def normalize_layout_navigation(document):
    """Ignore only composer-owned links when comparing local and archived reports."""
    if f'data-report-layout="{VERSION}"' not in document:
        return document
    def normalize(match):
        return re.sub(r'href="[^"]+"', 'href="#main-report"', match.group(), count=1)
    return re.sub(r'<nav class="report-pages".*?</nav>', normalize, document, count=1, flags=re.S)


def build_report_pages(document, *, main_name, site_mode=False):
    """Return main HTML and same-directory companion files. Idempotent for exports."""
    if f'data-report-layout="{VERSION}"' in document:
        return document, {}
    soup = BeautifulSoup(document, "html.parser")
    date_meta = soup.find("meta", attrs={"name": "report-date"})
    # A partial render should stay visible instead of being converted into empty sections.
    if not date_meta or not soup.select_one(".dbd-wrap") or not soup.select_one(".daily-fupan-section"):
        return document, {}
    day = date_meta["content"]
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", day):
        raise ValueError("主报告缺少有效交易日期")
    filenames = {key: f"mainline_{key}_{day}.html" for key in KINDS}
    for a in soup.find_all("a", href=True):
        a["href"] = _dated_href(a["href"], day, site_mode=site_mode)
    nodes, groups = _source_chunks(soup)
    auxiliary = {key: [] for key in KINDS}
    for title, key, words in [
        ("主线与板块", "data", ["主线方向状态", "大主线强度", "细分板块热力"]),
        ("涨停与强势股梯队", "data", ["涨停梯队属性", "涨停板天梯", "主线天梯", "N日强势股"]),
        ("情绪周期", "structure", ["连板高度分析", "短线情绪周期"]),
    ]:
        content = []
        for word in words:
            content.extend(x for x in _chunk(groups, word) if "sub-tracks-drawer" not in x.get("class", []))
        auxiliary[key].append(_section(title, ''.join(map(str, content))))
    # The vertical table gives every branch a readable column; the former 38-column
    # matrix forced individual Chinese characters onto separate lines.
    if _mainline_rows(soup):
        full_table = soup.select_one('.ml-data-table')
        branches = full_table.select('tr')[1].select('td')
        offset, rows = 0, []
        for cell in full_table.select('.ml-header'):
            count = int(cell.get('colspan', 1))
            grade = next((x[7:] for x in cell.get('class', []) if x.startswith('rating-')), '—')
            rows.append([escape(_text(cell).split(' (')[0]), escape(grade), escape(_text(cell.select_one('.trend-tag'))),
                         escape(' · '.join(_text(x) for x in branches[offset:offset + count]))])
            offset += count
        order = {escape(row[0]): index for index, row in enumerate(_mainline_rows(soup))}
        rows.sort(key=lambda row: order.get(row[0], len(order)))
        old = ''.join(map(str, _chunk(groups, '主线方向状态')))
        if old:
            auxiliary['data'][0] = auxiliary['data'][0].replace(old, _section('主线与分支评级', _table(['方向', '评级', '趋势', '全部分支'], rows)))
    for selector, title, key in [
        (".trend-regime", "长期趋势及约束", "structure"),
        (".leader-tracker", "高标与梯队承接", "structure"),
        (".chan-sec", "缠论结构", "structure"),
        (".hot-theme-section", "题材结论与新闻来源", "research"),
        (".daily-fupan-section", "盘面原始记录与核心股依据", "data"),
        (".dbd-action-plan", "候选股原始依据", "data"),
        (".dbd-evidence", "盘面因子明细", "structure"),
    ]:
        node = soup.select_one(selector)
        if node:
            node = deepcopy(node)
            if node.name == "details":
                node["open"] = ""
            auxiliary[key].append(_section(title, str(node)))
    for node in nodes:
        text = _text(node)
        if node.name == "div" and ("指数阶段 × 板块共振" in text[:80] or "反弹分类复盘" in text[:60]):
            auxiliary["structure"].append(str(node))
    micro = soup.select_one('.micro-cycle-section')
    if micro and not any(str(micro) in part for part in auxiliary['structure']):
        auxiliary['structure'].append(_section('短周期结构', str(micro)))
    research_links = _collect_research(soup, day, site_mode)
    auxiliary["research"].insert(0, _section("同日报告", f'<div class="research-links">{research_links}</div>', "research-links"))
    tactics = soup.select_one("#sec-tactics-section")
    if tactics:
        for table in tactics.select("table"):
            auxiliary["research"].append(_section("补充观察与战法依据", _plain_table(table)))
    # Legacy mobile history extraction consumes these fields. Preserve just its
    # input, separately from visible prose, so a layout change cannot reset KPIs.
    history_nodes = soup.select('.dbd-gauge-score, .dbd-gauge-mood, .dbd-pos-value, .dbd-kpi, .dbd-hint, #sec-tactics-recap-section table, #sec-tactics-section table')
    turnover = re.search(r'(\d+\.\d+万亿)', document)
    history_html = ''.join(map(str, history_nodes)) + (f'<span>{turnover.group(1)}</span>' if turnover else '')
    history_payload = json.dumps({'report_date': day, 'html': history_html}, ensure_ascii=False).replace('<', '\\u003c')
    auxiliary['data'].append(f'<script type="application/json" id="report-history-extract">{history_payload}</script>')

    # Review: single metrics strip, then claim/evidence pairs, mainline ranking and audit.
    metrics = []
    for item in soup.select(".f-metrics-strip .f-m-item"):
        metrics.append(f'<div><span>{escape(_text(item.select_one(".label")))}</span><strong>{escape(_text(item.select_one(".val")))}</strong><small>{escape(_text(item.select_one(".sub")))}</small></div>')
    for item in soup.select(".dbd-market-facts > div"):
        fields = item.find_all("div", recursive=False)
        if len(fields) > 1 and _text(fields[0]) in ("二进三", "空间结构"):
            metrics.append(f'<div><span>{escape(_text(fields[0]))}</span><strong>{escape(_text(fields[1]))}</strong></div>')
    facts = '<div class="session-metrics">' + ''.join(metrics) + '</div>'
    thesis = _text(soup.select_one(".dbd-desc"))
    evidence_rows = []
    trend = soup.select_one(".trend-regime")
    if trend:
        evidence_rows.append(["趋势约束", escape(_text(trend.select_one(".tr-headline"))),
                              escape('；'.join(_text(x) for x in trend.select(".tr-sub")[:2]))])
    for row in soup.select(".dbd-evidence table tr")[1:]:
        cells = row.find_all("td")
        if len(cells) >= 4:
            evidence_rows.append([escape(_text(cells[0])), escape(_text(cells[2])), escape(_text(cells[1]) + '；' + _text(cells[3]))])
    review = _section("盘面结论与证据", f'<p class="review-thesis">{escape(thesis)}</p>' + facts
                      + _table(["判断维度", "结论", "依据"], evidence_rows), "review-verdict")
    if micro:
        micro_head = _text(micro.select_one('.micro-cycle-head'))
        if micro_head:
            review += _section('短周期状态', '<p>' + escape(micro_head) + '</p>', 'review-cycle', _link(filenames['structure'], '周期证据'))

    mainlines = _mainline_rows(soup)
    mainline_table = _table(["方向", "强度评级", "强度趋势", "靠前分支"],
                           [[f'<strong>{escape(name)}</strong>', f'<span class="grade grade-{grade}">{escape(grade)}</span>', escape(trend), escape(branches)]
                            for name, grade, trend, branches, _ in mainlines])
    review += _section("主线排序", mainline_table + '<p class="source-note">按强度评级排序；强度趋势与当日涨跌分列。</p>', "review-mainlines", _link(filenames['data'], '完整板块数据'))
    theme_rows = []
    for card in soup.select(".learned-theme-card"):
        theme_rows.append([escape(_text(card.select_one("h3"))), escape(_text(card.select_one(".theme-verdict"))),
                           escape(_text(card.select_one(".theme-metric"))), escape(_text(card.select_one(".theme-follow")).removeprefix("后续看点："))])
    if theme_rows:
        review += _section("题材判断与验证", _table(["题材", "当前判断", "盘面证据", "后续验证"], theme_rows), "review-themes", _link(filenames['research'], '新闻与出处'))
    core = soup.select_one(".f-simple-table")
    ladder = soup.select(".ladder-compact .ladder-line")
    if ladder:
        review += _section("梯队结构", _table(["连板高度", "当日成分"],
            [[escape(_text(x.select_one('.ladder-tier'))), escape(_text(x.select_one('.ladder-stocks')))] for x in ladder]),
            "review-ladder", _link(filenames['data'], '完整涨停天梯'))
    if core:
        compact = deepcopy(core)
        for extra in compact.select("td:last-child small"):
            extra.decompose()
        review += _section("核心股表现", _plain_table(compact), "review-stocks", _link(filenames['data'], '概念与成交依据'))
    recap = soup.select_one("#sec-tactics-recap-section")
    audit = next((table for table in recap.select("table") if "昨日推演预案" in _text(table)), None) if recap else None
    if audit:
        # Remove self-evaluation badges; keep the prediction, outcome and learning.
        review += _section("昨日预案对账", _plain_table(audit, drop_columns=(3,)), "review-audit")
    elif recap:
        review += _section("昨日预案对账", '<p>' + escape(_text(recap)) + '</p>', "review-audit")
    else:
        review += _section("昨日预案对账", '<p class="empty-evidence">本期未提供可核验的昨日预案对账。</p>', "review-audit")
    discrepancies = _count_disagreements(soup)
    if discrepancies:
        review += '<aside class="evidence-gap">' + '<br>'.join(escape(x) for x in discrepancies) + '</aside>'

    # Plan: keep one actionable roster. Full narrative/secondary roster lives in evidence.
    plan_date_match = re.search(r'(\d{4}-\d{2}-\d{2})\s*操盘推演', _text(tactics))
    plan_date = plan_date_match.group(1) if plan_date_match else "目标交易日未提供"
    plan = f'<p class="plan-thesis">{escape(_text(soup.select_one(".dbd-hbig")))}</p>'
    gate = soup.select_one('.dbd-today-three > div > div:last-child')
    if gate:
        plan += f'<p class="source-note">{escape(_text(gate))}</p>'
    switches = []
    for item in soup.select(".dbd-today-watch"):
        pieces = item.find_all("div", recursive=False)
        if pieces:
            switches.append('<article class="plan-switch"><h3>' + escape(_text(pieces[0])) + '</h3>'
                            + ''.join(f'<p>{escape(_text(x))}</p>' for x in pieces[1:]) + '</article>')
    plan += '<div class="plan-switches">' + ''.join(switches) + '</div>'
    mismatch = _position_disagreement(soup)
    if mismatch:
        plan += '<aside class="evidence-gap">' + escape(mismatch) + '</aside>'
    # Keep the original long-term restriction beside execution conditions, not buried in research.
    restriction = _text(soup.select_one(".tr-act"))
    if restriction:
        plan += _section("趋势约束", '<p>' + escape(restriction) + '</p>', "plan-constraint")
    radars = []
    if tactics:
        for b in tactics.find_all("b"):
            if _text(b) == "目标：":
                container = b.parent.parent
                fields = {}
                for label in container.find_all("b"):
                    fields[_text(label)] = _clean(_text(label.parent).split(_text(label), 1)[-1])
                radars.append([escape(fields.get("目标：", "")), escape(fields.get("门槛：", "")), escape(fields.get("推演：", ""))])
    if radars:
        plan += _section("竞价观察", _table(["观察对象", "触发门槛", "分歧与失效判断"], radars), "plan-auction")
    plan += _section("盘中情景核验", _scenario_table(soup), "plan-scenarios")
    plan += _section("条件候选与风险锚", _table(["标的", "角色 / 主线", "参考收盘", "动作 / 仓位", "触发条件", "失效条件"], _candidate_rows(soup), "candidate-table"), "plan-candidates", _link(filenames['data'], '选股依据'))
    original_note = next((_text(x) for x in soup.select('.dbd-action-plan > div') if _text(x).startswith('注：')), '')
    if original_note:
        plan += f'<p class="source-note">{escape(original_note)}</p>'
    quality = soup.select_one(".dbd-diagnostics-entry")
    if quality:
        plan += '<p class="source-note">' + escape(_text(quality).split('·')[0]) + ' · ' + _link(filenames['research'] + '#research-links', '数据与决策审计') + '</p>'

    head_metadata = ''.join(str(x) for x in soup.head.find_all(["meta", "script"], recursive=False)
                            if x.name == "meta" or x.get("type") == "application/json")
    provenance = _text(soup.select_one(".dashboard-header .subtitle"))
    # Business dates are fixed; do not carry a generation-time 'one day old' banner forward.
    header = (f'<header class="report-header"><div><p class="report-eyebrow">主线强度追踪</p>'
              f'<h1>复盘与预案</h1></div><div class="report-dates"><span>复盘 <b>{day}</b></span>'
              f'<span>预案 <b>{escape(plan_date)}</b></span></div></header>')
    nav = _navigation(main_name, filenames)
    rail = '<nav class="reading-rail" aria-label="页内导航"><a href="#review">复盘</a><a href="#review-mainlines">主线</a><a href="#review-audit">对账</a><a href="#plan">预案</a><a href="#plan-candidates">标的</a></nav>'
    body = (f'{nav}{header}<div class="report-layout">{rail}<main>'
            f'<section class="report-part" id="review"><div class="part-heading"><span>01</span><h2>复盘</h2><time>{day}</time></div>{review}</section>'
            f'<section class="report-part" id="plan"><div class="part-heading"><span>02</span><h2>预案</h2><time>{escape(plan_date)}</time></div>{plan}</section>'
            f'</main></div><footer class="report-footer">{escape(provenance)}<div>'
            + ' '.join(_link(filenames[k], v) for k, v in KINDS.items()) + '</div></footer>')
    main = (f'<!DOCTYPE html><html lang="zh-CN" data-report-layout="{VERSION}"><head>{head_metadata}'
            f'<title>主线强度追踪 · {day} 复盘与预案</title><style>{_css()}</style></head>'
            f'<body class="focused-report"><div class="report-shell">{body}</div></body></html>')
    chart_scripts = ''.join(str(script) for script in soup.body.find_all("script", recursive=False) if "mlChart" in script.get_text())
    pages = {filenames[k]: _aux_document(soup, ''.join(auxiliary[k]), title, day, main_name, filenames,
                                        chart_scripts=chart_scripts if k == "data" else "")
             for k, title in KINDS.items()}
    return _canonical_date_meta(main, day), {name: _canonical_date_meta(content, day) for name, content in pages.items()}


def write_report_pages(document, output_path, *, site_mode=False):
    path = Path(output_path)
    main, pages = build_report_pages(document, main_name=path.name, site_mode=site_mode)
    for name, content in pages.items():
        (path.parent / name).write_text(content, encoding="utf-8")
    if pages:
        asset = Path(__file__).resolve().parents[1] / "mobile_app" / "reports" / "echarts.min.js"
        if asset.exists() and asset.resolve() != (path.parent / asset.name).resolve():
            shutil.copy2(asset, path.parent / asset.name)
    return main


def package_report_pages(main_document, output_dir, site_dir, day):
    """Package companion files with local, archive and latest navigation intact."""
    from publish_site import _rebase_main_nav_links
    if f'data-report-layout="{VERSION}"' not in main_document:
        return main_document, main_document
    output, site = Path(output_dir), Path(site_dir)
    parsed = BeautifulSoup(main_document, "html.parser")
    main_link = parsed.select_one('.report-pages a[aria-current="page"]')
    main_name = main_link['href'] if main_link else '主线强度追踪.html'
    reports = site / "reports"
    reports.mkdir(parents=True, exist_ok=True)
    for kind in KINDS:
        filename = f"mainline_{kind}_{day}.html"
        path = output / filename
        if not path.exists():
            raise FileNotFoundError(f"主报告配套页缺失: {filename}")
        from annual_height_view import package_annual_study
        content, _ = package_annual_study(path.read_text(encoding="utf-8"), output, site)
        content = _rebase_main_nav_links(content, 'reports')
        content = content.replace(f'href="{main_name}"', f'href="{day}.html"')
        # Research links are explicitly dated before publication.
        content = re.sub(r'href="site/([^\"]+)"', r'href="../\1"', content)
        (reports / filename).write_text(content, encoding="utf-8")
    asset = output / "echarts.min.js"
    if asset.exists():
        if asset.resolve() != (reports / asset.name).resolve():
            shutil.copy2(asset, reports / asset.name)
    archived = main_document.replace(f'href="{main_name}"', f'href="{day}.html"')
    latest = main_document.replace(f'href="{main_name}"', 'href="latest.html"')
    latest = re.sub(r'href="(mainline_(?:data|structure|research)_[^\"]+)"', r'href="reports/\1"', latest)
    return archived, latest


def copy_mobile_report(source_path, destination):
    """Copy a split report as a bundle, retaining same-directory navigation."""
    source, destination = Path(source_path), Path(destination)
    document = source.read_text(encoding='utf-8')
    if f'data-report-layout="{VERSION}"' not in document:
        shutil.copy2(source, destination)
        return
    meta = BeautifulSoup(document, 'html.parser').find('meta', attrs={'name': 'report-date'})
    day = meta['content']
    destination.write_text(document.replace(f'href="{source.name}"', f'href="{destination.name}"'), encoding='utf-8')
    for kind in KINDS:
        name = f'mainline_{kind}_{day}.html'
        content = (source.parent / name).read_text(encoding='utf-8')
        content = content.replace(f'href="{source.name}"', f'href="{destination.name}"')
        (destination.parent / name).write_text(content, encoding='utf-8')
    asset = source.parent / 'echarts.min.js'
    if asset.exists() and asset.resolve() != (destination.parent / asset.name).resolve():
        shutil.copy2(asset, destination.parent / asset.name)
