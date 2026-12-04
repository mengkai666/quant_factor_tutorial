"""站点发布 (Publish Site) — 把每日报告归档成一个"有记忆的网站"。

产品化第一步: 从"一封邮件/一个本地 HTML"变成"一个每天更新、可翻历史的网址"。

职责单一, 不含任何业务计算:
  1. 把当日生成的 OUTPUT_HTML 复制进 site/reports/YYYY-MM-DD.html (归档, 不覆盖历史)
  2. 扫描 site/reports/ 下所有历史报告, 重新生成 site/index.html (首页索引 + 最新报告直达)
  3. 生成 site/latest.html (始终指向最新一期, 方便固定链接分享)

本地与 CI 通用:
  - 本地: 直接在 output/site/ 下累积 (site/ 已 gitignore)
  - CI:   跑批前把 gh-pages 分支内容检出到 output/site/, 跑完部署回 gh-pages (keep_files)
          => 历史报告跨运行持久化

调首页样式/文案只改本文件。
"""

from report_theme import themed_report
from report_theme import restyle_reports, strip_report_theme
import os
import re
import shutil
from datetime import datetime
from pathlib import Path
from report_integrity import validate_rendered_report, parse_report_integrity, validate_report_integrity, ReportIntegrityError
from research_subpages import add_research_entry, add_research_parent, remove_research_entry
from trading_playbook_links import add_main_entry, package_playbooks, remove_main_entry


def _fmt_date(d):
    """将 datetime、YYYY-MM-DD 或 YYYYMMDD 统一为 YYYY-MM-DD。"""
    if hasattr(d, 'strftime'):
        return d.strftime('%Y-%m-%d')

    text = str(d or '').strip()
    if re.fullmatch(r'\d{8}', text):
        return f'{text[:4]}-{text[4:6]}-{text[6:]}'
    if re.fullmatch(r'\d{4}-\d{2}-\d{2}', text):
        return text
    raise ValueError(f'Invalid report date: {d!r}')

_REPORT_DATE_META_RE = re.compile(
    r'''<meta\s+name=["']report-date["']\s+content=["'](\d{4}-\d{2}-\d{2})["']\s*/?>''',
    re.IGNORECASE,
)


def extract_report_date(output_html):
    """读取报告内嵌的权威业务日期；无有效元数据时返回 ``None``。"""
    path = os.fspath(output_html)
    if not os.path.isfile(path):
        return None
    try:
        with open(path, 'r', encoding='utf-8') as source:
            # 日期元数据固定写在 head，限制读取大小避免扫描整份大报告。
            head = source.read(64 * 1024)
    except (OSError, UnicodeError):
        return None

    match = _REPORT_DATE_META_RE.search(head)
    if not match:
        return None
    try:
        date_str = _fmt_date(match.group(1))
        datetime.strptime(date_str, '%Y-%m-%d')
    except ValueError:
        return None
    return date_str


def _scan_reports(reports_dir, max_date=None):
    """扫描不晚于 max_date 的归档，返回 [(date_str, filename)] 按日期倒序。"""
    if not os.path.isdir(reports_dir):
        return []
    if isinstance(max_date, datetime):
        max_date = _fmt_date(max_date)
    elif max_date is not None:
        max_date = str(max_date)
    pat = re.compile(r'^(\d{4}-\d{2}-\d{2})\.html$')
    items = []
    for name in os.listdir(reports_dir):
        m = pat.match(name)
        if m and (max_date is None or m.group(1) <= max_date):
            items.append((m.group(1), name))
    items.sort(key=lambda x: x[0], reverse=True)
    return items


def _same_report_content(left, right):
    """Allow only the owned navigation block to differ across directory depths."""
    if left == right:
        return True
    try:
        from mainline_report_layout import normalize_layout_navigation
        def normalized(value):
            return normalize_layout_navigation(remove_main_entry(remove_research_entry(strip_report_theme(value.decode('utf-8')))))
        return normalized(left) == normalized(right)
    except UnicodeError:
        return False


def resolve_generated_report_date(output_html, reports_dir, run_date=None):
    """返回本次运行实际生成的、最接近运行日的报告日期。

    运行日不一定是交易日，数据源也可能暂时只能返回最近一个已完成交易日。
    因此发布校验不能直接把自然日拼成 ``reports/YYYY-MM-DD.html``；必须在
    ``reports_dir`` 中寻找与当前生成文件业务内容一致的真实归档（仅忽略本模块导航差异），并且排除
    运行日之后的未来归档。找不到匹配归档时返回 ``None``，绝不伪造日期。
    """
    output_path = os.fspath(output_html)
    reports_path = os.fspath(reports_dir)
    if not os.path.isfile(output_path) or not os.path.isdir(reports_path):
        return None

    run_date = _fmt_date(datetime.now() if run_date is None else run_date)
    try:
        with open(output_path, 'rb') as source:
            output_bytes = source.read()
    except OSError:
        return None

    embedded_date = extract_report_date(output_path)
    if embedded_date:
        if embedded_date > run_date:
            return None
        candidate = os.path.join(reports_path, f'{embedded_date}.html')
        try:
            with open(candidate, 'rb') as archived:
                return embedded_date if _same_report_content(archived.read(), output_bytes) else None
        except OSError:
            return None

    for date_str, filename in _scan_reports(reports_path, max_date=run_date):
        candidate = os.path.join(reports_path, filename)
        try:
            with open(candidate, 'rb') as archived:
                if _same_report_content(archived.read(), output_bytes):
                    return date_str
        except OSError:
            continue
    return None


def _esc(s):
    """最小 HTML 转义 (结论文本可能含 < > &)。"""
    return (str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))


def _render_verdict(summary):
    """首屏结论卡片: 择时档位 + 一句话理由 + 关键读数 + 数据可信度。

    summary 期望键 (全部可选, 缺失自动降级):
      stance / color / head / play  —— 来自 market_stance.classify_market_stance
      ad / zt / dt / max_h          —— 关键读数
      data_ok (bool) / data_note    —— 数据可信度 (缺失时不显示徽标)
    不传 summary 或为空 -> 返回 '' (首页回落纯归档索引)。
    """
    if not summary:
        return ''
    readiness = summary.get('decision_readiness')
    if isinstance(readiness, dict) and readiness:
        from decision_readiness import render_decision_readiness
        return render_decision_readiness(readiness)
    color = summary.get('color') or '#58a6ff'
    stance = _esc(summary.get('stance') or '—')
    head = _esc(summary.get('head') or '')
    play = _esc(summary.get('play') or '')

    # 关键读数条 (有才显示)
    reads = []
    if summary.get('ad') is not None:
        reads.append(f"A/D <b>{_esc(summary['ad'])}</b>")
    if summary.get('zt') is not None or summary.get('dt') is not None:
        reads.append(f"涨停 <b>{_esc(summary.get('zt', 0))}</b> / 跌停 <b>{_esc(summary.get('dt', 0))}</b>")
    if summary.get('max_h'):
        reads.append(f"最高 <b>{_esc(summary['max_h'])}</b> 板")
    reads_html = ('　|　'.join(reads)) if reads else ''

    # 数据可信度徽标
    badge = ''
    quality = summary.get('data_quality') if isinstance(summary.get('data_quality'), dict) else {}
    if 'data_ok' in summary or quality:
        data_ok = bool(summary.get('data_ok', True))
        if quality:
            data_ok = data_ok and quality.get('status') == 'ok'
        if data_ok:
            badge = ('<span class="badge ok">● 数据完整</span>')
        else:
            note = _esc(summary.get('data_note') or '部分数据缺失/降级')
            badge = (f'<span class="badge warn">▲ 数据降级 · {note}</span>')

    play_html = f'<div class="verdict-play"><b>操作</b> · {play}</div>' if play else ''
    reads_row = f'<div class="verdict-reads">{reads_html}</div>' if reads_html else ''

    return f'''
  <div class="verdict" style="--vc:{color};">
    <div class="verdict-top">
      <span class="verdict-label">今日结论 · 顺逆指数</span>
      {badge}
    </div>
    <div class="verdict-stance">{stance}</div>
    <div class="verdict-head">{head}</div>
    {play_html}
    {reads_row}
  </div>'''


def _render_dashboard_entry(dashboard_date):
    """在 verdict 卡片下方插入的"决策看板"入口卡. dashboard_date 为空则返回空."""
    if not dashboard_date:
        return ''
    return f'''
  <a class="dashboard-entry" href="dashboards/latest.html">
    <div class="de-left">
      <div class="de-label">数据驱动 · 决策看板</div>
      <div class="de-title">6 场景分类器 + 三因子交叉 + 历史胜率</div>
      <div class="de-sub">当日看板 · {dashboard_date} · 覆盖明日 T+1 决策树</div>
    </div>
    <div class="de-right">打开看板 →</div>
  </a>'''


def _render_plan_entry(plan_date):
    """明日预案子页入口卡 (site/plan/latest.html)。plan_date 为空则不挂, 避免死链。"""
    if not plan_date:
        return ''
    day = _esc(plan_date)
    return (f'<a class="dragon-entry" href="plan/latest.html" style="background:linear-gradient(135deg,#121d2f,#16243b);border-left-color:#58a6ff">'
            f'<div class="de-left"><div class="de-label" style="color:#58a6ff">今日复盘 · 明日实战预案</div>'
            f'<div class="de-title">优先级作战手册 (P0~P3 &amp; 黑名单) · 三大情景推演 · 昨日对账</div>'
            f'<div class="de-sub">基于 {day} 真实盘面数据 · 结合微观博弈与游资战法 · 每日自动更新</div></div>'
            f'<div class="de-right" style="color:#58a6ff">查看预案 →</div></a>')


def _render_september_study_entry():
    """已根据需求下线9月底板块大洗牌与房地产主线深研专题入口卡."""
    return ''



def _render_zhao_entry(zhao_date):
    """属于zhao的个股追踪专属作战室入口卡 (site/zhao/latest.html)。"""
    if not zhao_date:
        return ''
    day = _esc(zhao_date)
    return (f'<a class="dragon-entry" href="zhao/latest.html" style="background:linear-gradient(135deg,#1b1428,#251a38);border-left-color:#bc8cff">'
            f'<div class="de-left"><div class="de-label" style="color:#bc8cff">核心持仓追踪 · 属于zhao的专属作战室</div>'
            f'<div class="de-title">🎯 属于zhao的个股追踪 · 每日复盘 · 明日推演 · 操作预案</div>'
            f'<div class="de-sub">吉华集团 / 华映科技 / 焦作万方 / 深圳燃气 / 易明医药 / 锦鸡股份 · 缠论多级别分析 × 游资量价战法 · 基于 {day} 真实盘面</div></div>'
            f'<div class="de-right" style="color:#bc8cff">进入专属作战室 →</div></a>')


def _render_chan_entry(chan_date):
    """缠论结构分析子页入口卡 (site/chan/latest.html)。"""
    if not chan_date:
        return ''
    day = _esc(chan_date)
    return (f'<a class="dragon-entry" href="chan/latest.html" style="border-left-color:#8ab4f8">'
            f'<div class="de-left"><div class="de-label" style="color:#8ab4f8">缠论结构 · 笔 / 中枢 / 买卖点 / 背驰</div>'
            f'<div class="de-title">🧩 缠论结构分析 · 指数区间套 × 板块结构矩阵 × 焦点个股</div>'
            f'<div class="de-sub">日线+周线笔与中枢 · 三买/二买/一买/背驰 · 战法板块回测 · 基于 {day} 收盘</div></div>'
            f'<div class="de-right" style="color:#8ab4f8">查看结构 →</div></a>')


def _render_baotuan_entry(baotuan_date):
    """抱团周期演进与新周期试错子页入口卡 (site/baotuan/latest.html)。"""
    if not baotuan_date:
        return ''
    day = _esc(baotuan_date)
    return (f'<a class="dragon-entry" href="baotuan/latest.html" style="background:linear-gradient(135deg,#131b2e,#1e1b4b);border-left-color:#8b5cf6">'
            f'<div class="de-left"><div class="de-label" style="color:#a78bfa">抱团周期演进 · 瓦解出清与新周期试错分析</div>'
            f'<div class="de-title">🔄 各周期抱团演进全景谱系 · 接力链追踪 · 瓦解出清后新周期试错雷达 · 淘汰死刑黑名单</div>'
            f'<div class="de-sub">老抱团出清即新周期试错起点 · 9.28锂电/化工/医药试水 · 8.31消费农业接力链实证 · 科技避坑死刑雷达 · 基于 {day} 真实盘面</div></div>'
            f'<div class="de-right" style="color:#a78bfa">查看抱团谱系 →</div></a>')


def _render_crowding_entry(crowding_date):
    """抱团周期研究入口；只有子页生成成功时才出现。"""
    if not crowding_date:
        return ''
    return (f'<a class="dragon-entry" href="crowding/latest.html" style="border-left-color:#b9a5f4">'
            f'<div class="de-left"><div class="de-label" style="color:#b9a5f4">抱团 · 证据核验与周期试错</div>'
            f'<div class="de-title">分周期复盘 × 旧团瓦解 × 新团试错 × 条件战法</div>'
            f'<div class="de-sub">研究截至 {_esc(crowding_date)} · 数据时钟见子页 · 不将候选当成已确认龙头</div></div>'
            f'<div class="de-right" style="color:#b9a5f4">查看抱团 →</div></a>')


def _rebase_main_nav_links(html: str, target_depth: str) -> str:
    """将主报告中的子页快捷导航链接根据目标深度调整为正确的相对路径."""
    if not html:
        return html
    if target_depth == 'reports':
        replacements = [
            ('href="抱团研究与明日预案.html"', 'href="../crowding_plan/latest.html"'),
            ('href="股债共振双飞天梯池_最新.html"', 'href="../cb_resonance/latest.html"'),
            ('href="细分板块强势轨迹_最新.html"', 'href="../sub_tracks/latest.html"'),
            ('href="本地导航入口.html"', 'href="../index.html"'),
            ('href="site/dashboards/latest.html"', 'href="../dashboards/latest.html"'),
            ('href="数据问题与决策审计_最新.html"', 'href="../diagnostics/latest.html"'),
            ('href="今日复盘与明日预案_最新.html"', 'href="../plan/latest.html"'),
            ('href="zhao个股追踪_最新.html"', 'href="../zhao/latest.html"'),
            ('href="缠论结构分析_最新.html"', 'href="../chan/latest.html"'),
            ('href="抱团周期分析_最新.html"', 'href="../crowding/latest.html"'),
            ('href="site/baotuan/latest.html"', 'href="../baotuan/latest.html"'),
            ('href="site/cb_baotuan/latest.html"', 'href="../cb_baotuan/latest.html"'),
            ('href="cb_baotuan/latest.html"', 'href="../cb_baotuan/latest.html"'),
            ('href="可转债抱团复盘与追踪.html"', 'href="../cb_baotuan/latest.html"'),
            ('href="baotuan/latest.html"', 'href="../baotuan/latest.html"'),
            ('href="site/plan/latest.html"', 'href="../plan/latest.html"'),
            ('href="site/zhao/latest.html"', 'href="../zhao/latest.html"'),
            ('href="site/crowding/latest.html"', 'href="../crowding/latest.html"'),
            ("href='./今日复盘与明日预案_最新.html'", "href='../plan/latest.html'"),
            ("href='./zhao个股追踪_最新.html'", "href='../zhao/latest.html'"),
            ('href="annual_height_research.html"', 'href="../research/annual_height_research.html"'),
            ("href='annual_height_research.html'", "href='../research/annual_height_research.html'"),
            ('href="9月底板块大洗牌与房地产战法深研.html"', 'href="../research/september_regime_and_real_estate_study.html"'),
            ("href='9月底板块大洗牌与房地产战法深研.html'", "href='../research/september_regime_and_real_estate_study.html'"),
        ]
    elif target_depth == 'site':
        replacements = [
            ('href="抱团研究与明日预案.html"', 'href="crowding_plan/latest.html"'),
            ('href="股债共振双飞天梯池_最新.html"', 'href="cb_resonance/latest.html"'),
            ('href="细分板块强势轨迹_最新.html"', 'href="sub_tracks/latest.html"'),
            ('href="本地导航入口.html"', 'href="index.html"'),
            ('href="site/dashboards/latest.html"', 'href="dashboards/latest.html"'),
            ('href="数据问题与决策审计_最新.html"', 'href="diagnostics/latest.html"'),
            ('href="今日复盘与明日预案_最新.html"', 'href="plan/latest.html"'),
            ('href="zhao个股追踪_最新.html"', 'href="zhao/latest.html"'),
            ('href="缠论结构分析_最新.html"', 'href="chan/latest.html"'),
            ('href="抱团周期分析_最新.html"', 'href="crowding/latest.html"'),
            ('href="site/baotuan/latest.html"', 'href="baotuan/latest.html"'),
            ('href="site/cb_baotuan/latest.html"', 'href="cb_baotuan/latest.html"'),
            ('href="可转债抱团复盘与追踪.html"', 'href="cb_baotuan/latest.html"'),
            ('href="site/plan/latest.html"', 'href="plan/latest.html"'),
            ('href="site/zhao/latest.html"', 'href="zhao/latest.html"'),
            ('href="site/crowding/latest.html"', 'href="crowding/latest.html"'),
            ("href='./今日复盘与明日预案_最新.html'", "href='plan/latest.html'"),
            ("href='./zhao个股追踪_最新.html'", "href='zhao/latest.html'"),
            ('href="annual_height_research.html"', 'href="research/annual_height_research.html"'),
            ("href='annual_height_research.html'", "href='research/annual_height_research.html'"),
            ('href="9月底板块大洗牌与房地产战法深研.html"', 'href="research/september_regime_and_real_estate_study.html"'),
            ("href='9月底板块大洗牌与房地产战法深研.html'", "href='research/september_regime_and_real_estate_study.html'"),
        ]
    else:
        return html

    out = html
    if target_depth in ('reports', 'site'):
        plan_prefix = '../crowding_plan/' if target_depth == 'reports' else 'crowding_plan/'
        out = re.sub(r'href="抱团研究与明日预案_(\d{4}-\d{2}-\d{2})\.html"',
                     lambda match: f'href="{plan_prefix}{match.group(1)}.html"', out)
        opportunity_prefix = '../crowding_opportunity/' if target_depth == 'reports' else 'crowding_opportunity/'
        out = re.sub(r'href="主线抱团增强研究_(\d{4}-\d{2}-\d{2})\.html"',
                     lambda match: f'href="{opportunity_prefix}{match.group(1)}.html"', out)
        monitor_prefix = '../crowding_monitor/' if target_depth == 'reports' else 'crowding_monitor/'
        out = re.sub(r'href="主线抱团与异动监控_(\d{4}-\d{2}-\d{2})\.html"',
                     lambda match: f'href="{monitor_prefix}{match.group(1)}.html"', out)
        cb_res_prefix = '../cb_resonance/' if target_depth == 'reports' else 'cb_resonance/'
        out = re.sub(r'href="股债共振双飞天梯池_(\d{4}-\d{2}-\d{2})\.html"',
                     lambda match: f'href="{cb_res_prefix}{match.group(1)}.html"', out)
        tracks_prefix = '../sub_tracks/' if target_depth == 'reports' else 'sub_tracks/'
        out = re.sub(r'href="细分板块强势轨迹_(\d{4}-\d{2}-\d{2})\.html"',
                     lambda match: f'href="{tracks_prefix}{match.group(1)}.html"', out)
        if target_depth == 'reports':
            out = out.replace('href="research_briefs/', 'href="../research_briefs/')
    for src, dst in replacements:
        out = out.replace(src, dst)
    return out


def _render_research_entry(research_date):
    if not research_date:
        return ''
    day = _esc(research_date)
    return (f'<div class="verdict" style="margin:16px 0;padding:18px;border:1px solid #30363d;border-radius:12px">'
            f'<a href="research_briefs/research_brief_{day}.html" style="color:#58a6ff;text-decoration:none">'
            f'<strong>多板块观察 →</strong><div style="margin-top:6px;font-size:13px">'
            f'每板块3只重点股 · 近期多板轨迹 · {day}</div></a></div>')


@themed_report
def _render_index(reports, updated_at, summary=None, dashboard_date=None, research_date=None,
                  plan_date=None, zhao_date=None, chan_date=None, baotuan_date=None, crowding_date=None):
    """生成首页 HTML。reports: [(date_str, filename)] 已按日期倒序。

    dashboard_date: 提供后在首页顶部插入"当日决策看板"卡片入口。

    summary: 可选结论 dict, 渲染到首屏 (见 _render_verdict)。缺失时首页为纯归档索引。
    """
    if not reports:
        latest_date, latest_file = '—', ''
    else:
        latest_date, latest_file = reports[0]

    verdict_html = _render_verdict(summary)

    # 归档列表按 "年-月" 分组, 更像产品的时间线
    groups = {}
    for date_str, fname in reports:
        ym = date_str[:7]  # YYYY-MM
        groups.setdefault(ym, []).append((date_str, fname))

    archive_html = []
    for ym in sorted(groups.keys(), reverse=True):
        rows = ''.join(
            f'<a class="day" href="reports/{fname}">{date_str[8:]}</a>'
            for date_str, fname in groups[ym]
        )
        archive_html.append(
            f'<div class="month"><div class="month-label">{ym}</div>'
            f'<div class="days">{rows}</div></div>'
        )
    archive_block = ''.join(archive_html) or '<p class="empty">暂无历史报告</p>'

    total = len(reports)
    latest_href = f'reports/{latest_file}' if latest_file else '#'

    return f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="index, follow">
<meta name="description" content="A股短线主线强度追踪与量化投研决策终端，提供每日市场情绪周期、连板高度梯队、板块回调跟踪与次日实战预案。">
<meta name="keywords" content="A股量化,主线追踪,情绪周期,连板梯队,龙头接替,实战预案,股票量化投研">
<title>主线强度追踪 · A股短线主线终端</title>
<style>
  :root {{ color-scheme: dark; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    font-family: -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif;
    background: #0d1117; color: #e6edf3; line-height: 1.6;
    min-height: 100vh; padding: 48px 20px;
  }}
  .wrap {{ max-width: 880px; margin: 0 auto; }}
  header {{ margin-bottom: 40px; }}
  h1 {{ font-size: 28px; font-weight: 700; letter-spacing: -0.5px; }}
  .tagline {{ color: #8b949e; font-size: 15px; margin-top: 8px; }}
  .hero {{
    background: linear-gradient(135deg, #161b22, #1c2128);
    border: 1px solid #30363d; border-radius: 14px;
    padding: 28px 32px; margin: 32px 0 40px;
    display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 20px;
  }}
  .hero-info .label {{ color: #8b949e; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; }}
  .hero-info .date {{ font-size: 32px; font-weight: 700; margin-top: 4px; }}
  .hero-info .sub {{ color: #8b949e; font-size: 13px; margin-top: 6px; }}
  .btn {{
    background: #238636; color: #fff; text-decoration: none;
    padding: 12px 28px; border-radius: 10px; font-size: 15px; font-weight: 600;
    transition: background .15s; white-space: nowrap;
  }}
  .btn:hover {{ background: #2ea043; }}
  .section-title {{ font-size: 14px; color: #8b949e; text-transform: uppercase;
    letter-spacing: 1px; margin-bottom: 16px; }}
  .month {{ margin-bottom: 20px; }}
  .month-label {{ font-size: 13px; color: #6e7681; margin-bottom: 8px; }}
  .days {{ display: flex; flex-wrap: wrap; gap: 8px; }}
  .day {{
    display: inline-block; min-width: 44px; text-align: center;
    background: #161b22; border: 1px solid #30363d; border-radius: 8px;
    padding: 8px 12px; color: #58a6ff; text-decoration: none; font-size: 14px;
    transition: border-color .15s, background .15s;
  }}
  .day:hover {{ border-color: #58a6ff; background: #1c2333; }}
  .empty {{ color: #6e7681; }}
  .verdict {{
    background: linear-gradient(135deg, #12171e, #171d26);
    border: 2px solid var(--vc); border-left-width: 6px; border-radius: 14px;
    padding: 24px 28px; margin: 0 0 24px;
    box-shadow: 0 0 24px color-mix(in srgb, var(--vc) 22%, transparent);
  }}
  .verdict-top {{ display: flex; align-items: center; justify-content: space-between;
    flex-wrap: wrap; gap: 10px; margin-bottom: 10px; }}
  .verdict-label {{ color: #8b949e; font-size: 12px; text-transform: uppercase;
    letter-spacing: 1px; font-weight: 700; }}
  .badge {{ font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }}
  .badge.ok {{ color: #3fb950; background: rgba(63,185,80,.12); border: 1px solid rgba(63,185,80,.35); }}
  .badge.warn {{ color: #d29922; background: rgba(210,153,34,.12); border: 1px solid rgba(210,153,34,.4); }}
  .verdict-stance {{ font-size: 30px; font-weight: 800; color: var(--vc); margin-bottom: 8px; letter-spacing: -0.5px; }}
  .verdict-head {{ color: #e6edf3; font-size: 15px; margin-bottom: 6px; }}
  .verdict-play {{ color: #c9d1d9; font-size: 14px; margin-bottom: 10px; }}
  .verdict-play b {{ color: var(--vc); }}
  .verdict-reads {{ color: #8b949e; font-size: 13px; padding-top: 8px; border-top: 1px solid #21262d; }}
  .verdict-reads b {{ color: #e6edf3; }}
  .dashboard-entry {{
    display: flex; align-items: center; justify-content: space-between;
    gap: 20px; text-decoration: none;
    background: linear-gradient(135deg, #1a1e2e, #16202e);
    border: 1px solid #30363d; border-left: 4px solid #58a6ff;
    border-radius: 12px; padding: 18px 24px; margin-bottom: 20px;
    transition: border-color .15s, transform .15s, box-shadow .15s;
  }}
  .dashboard-entry:hover {{ border-color: #58a6ff; transform: translateX(2px);
    box-shadow: 0 4px 16px rgba(88,166,255,.18); }}
  .de-label {{ color: #58a6ff; font-size: 11px; text-transform: uppercase;
    letter-spacing: 1.5px; font-weight: 700; }}
  .de-title {{ color: #e6edf3; font-size: 16px; font-weight: 700; margin-top: 3px; }}
  .de-sub {{ color: #8b949e; font-size: 12px; margin-top: 4px; }}
  .de-right {{ color: #58a6ff; font-size: 14px; font-weight: 600; white-space: nowrap; }}
  .dragon-entry {{
    display: flex; align-items: center; justify-content: space-between;
    gap: 20px; text-decoration: none;
    background: linear-gradient(135deg, #241c14, #2a1d13);
    border: 1px solid #30363d; border-left: 4px solid #d29922;
    border-radius: 12px; padding: 18px 24px; margin-bottom: 20px;
    transition: border-color .15s, transform .15s, box-shadow .15s;
  }}
  .dragon-entry:hover {{ border-color: #d29922; transform: translateX(2px);
    box-shadow: 0 4px 16px rgba(210,153,34,.18); }}
  .dragon-entry .de-label {{ color: #d29922; }}
  .dragon-entry .de-right {{ color: #d29922; }}
  footer {{ margin-top: 48px; color: #6e7681; font-size: 12px; text-align: center; }}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <h1>主线强度追踪</h1>
    <div class="tagline">每天收盘后自动更新 · 告诉你明天主线在哪、该进攻还是防御</div>
  </header>

  {verdict_html}

  {_render_research_entry(research_date)}
  {_render_dashboard_entry(dashboard_date)}

  {_render_baotuan_entry(baotuan_date)}
  {_render_zhao_entry(zhao_date)}
  {_render_plan_entry(plan_date)}
  {_render_chan_entry(chan_date)}

  {_render_crowding_entry(crowding_date)}

  <div class="hero">
    <div class="hero-info">
      <div class="label">最新报告</div>
      <div class="date">{latest_date}</div>
      <div class="sub">共 {total} 期历史 · 更新于 {updated_at}</div>
    </div>
    <a class="btn" href="{latest_href}">查看最新报告 →</a>
  </div>

  <div class="section-title">历史归档</div>
  {archive_block}

  <footer>数据自动跑批生成 · 仅供研究参考, 不构成投资建议</footer>
</div>
</body>
</html>'''


def publish(output_html, site_dir, report_date=None, summary=None, dashboard_html=None,
            diagnostics_html=None, research_html=None, plan_html=None,
            zhao_html=None, chan_html=None, baotuan_html=None, crowding_html=None):
    """把 output_html 归档进 site_dir 并重建首页。

    Args:
        output_html:    当日生成的报告 HTML 绝对路径。
        site_dir:       站点根目录 (本地为 output/site, CI 为检出的 gh-pages)。
        report_date:    兼容性日期参数；报告内嵌日期存在时仅作为一致性参考。
        summary:        可选结论 dict (择时档位 + 数据可信度), 渲染到首页首屏; 缺失则首页为纯归档索引。
        dashboard_html: 可选决策看板 HTML 字符串; 提供后归档到 dashboards/YYYY-MM-DD.html
                        并生成 dashboards/latest.html, 首页顶部加入口。
        plan_html:      可选明日预案子页 HTML; 提供后归档到 plan/YYYY-MM-DD.html 并生成 plan/latest.html, 首页挂入口。
        zhao_html:      可选属于zhao的个股追踪独立页 HTML; 提供后归档到 zhao/YYYY-MM-DD.html 并生成 zhao/latest.html, 首页挂入口。
        chan_html:      可选缠论结构分析子页 HTML; 提供后归档到 chan/YYYY-MM-DD.html 并生成 chan/latest.html, 首页挂入口。
        baotuan_html:   可选抱团周期演进与新周期试错子页 HTML; 提供后归档到 baotuan/YYYY-MM-DD.html 并生成 baotuan/latest.html, 首页挂入口。

    Returns:
        (archived_path, index_path) 或 None (源文件不存在时)。
    """
    if not os.path.exists(output_html):
        print(f"  [publish] 源报告不存在, 跳过发布: {output_html}")
        return None

    validate_rendered_report(output_html)

    embedded_date = extract_report_date(output_html)
    explicit_date = _fmt_date(report_date) if report_date is not None else None
    if embedded_date:
        if explicit_date and explicit_date != embedded_date:
            print(
                f"  [publish] 日期参数 {explicit_date} 与报告日期 {embedded_date} 不一致，"
                "按报告内嵌日期归档"
            )
        report_date = embedded_date
    elif report_date is None:
        try:
            from time_utils import get_latest_date
            report_date = get_latest_date()
        except Exception:
            report_date = datetime.now()

    date_str = _fmt_date(report_date)
    if crowding_html:
        crowding_meta = re.search(r'<meta name="report-date" content="(\d{4}-\d{2}-\d{2})">', crowding_html)
        if not crowding_meta or crowding_meta.group(1) != date_str:
            raise ReportIntegrityError('抱团研究日期与主报告不一致；请按独立研究日期导出，不得伪装历史报告')
    if baotuan_html:
        baotuan_meta = re.search(r'<meta name="report-date" content="(\d{4}-\d{2}-\d{2})">', baotuan_html)
        if not baotuan_meta or baotuan_meta.group(1) != date_str:
            raise ReportIntegrityError('抱团周期日期与主报告不一致；请按独立研究日期导出')
    # Every destination is known before writes; none may alias the input main page.
    destinations = [Path(site_dir) / 'reports' / f'{date_str}.html',
                    Path(site_dir) / 'latest.html', Path(site_dir) / 'index.html']
    for enabled, directory, filename in (
            (dashboard_html, 'dashboards', f'{date_str}.html'),
            (diagnostics_html, 'diagnostics', f'{date_str}.html'),
            (plan_html, 'plan', f'{date_str}.html'),
            (zhao_html, 'zhao', f'{date_str}.html'),
            (chan_html, 'chan', f'{date_str}.html'),
            (crowding_html, 'crowding', f'{date_str}.html'),
            (baotuan_html, 'baotuan', f'{date_str}.html'),
            (research_html is not None, 'research_briefs', f'research_brief_{date_str}.html')):
        if enabled:
            destinations.extend((Path(site_dir) / directory / filename, Path(site_dir) / directory / 'latest.html'))
    if Path(output_html).resolve() in {p.resolve() for p in destinations}:
        raise ReportIntegrityError('发布目标不能覆盖输入主报告')
    research_date = None
    child_document = None
    update_research_latest = False
    if research_html is not None:
        metadata = validate_report_integrity(parse_report_integrity(research_html))
        heading_date = _REPORT_DATE_META_RE.search(research_html)
        if (metadata.get('schema') != 'report-integrity/v2'
                or metadata.get('purpose') != 'research_observation'
                or metadata.get('report_date') != date_str
                or heading_date is None or heading_date.group(1) != date_str):
            raise ReportIntegrityError('研究子页用途或日期与主报告不一致')
        research_date = date_str
        child_document = add_research_parent(research_html, f'../reports/{date_str}.html')
        from research_brief_io import research_latest_update_allowed
        update_research_latest = research_latest_update_allowed(
            os.path.join(site_dir, "research_briefs", "latest.html"), date_str)

    with open(output_html, 'r', encoding='utf-8', newline='') as source:
        main_document = remove_research_entry(source.read())
    from annual_height_view import package_annual_study
    archived_document, latest_document = package_annual_study(
        main_document, Path(output_html).parent, site_dir
    )
    focused_report = 'data-report-layout="review-plan-v1"' in main_document
    if focused_report:
        from mainline_report_layout import package_report_pages
        archived_document, latest_document = package_report_pages(
            main_document, Path(output_html).parent, site_dir, date_str)
    if research_date and not focused_report:
        child_name = f'research_brief_{date_str}.html'
        archived_document = add_research_entry(archived_document, f'../research_briefs/{child_name}', report_date=date_str)
        latest_document = add_research_entry(latest_document, f'research_briefs/{child_name}', report_date=date_str)

    archived_document = _rebase_main_nav_links(archived_document, 'reports')
    latest_document = _rebase_main_nav_links(latest_document, 'site')
    package_playbooks(Path(output_html).parent, site_dir, date_str)
    if not focused_report:
        archived_document = add_main_entry(archived_document, Path(output_html).parent, date_str, '../')
        latest_document = add_main_entry(latest_document, Path(output_html).parent, date_str)

    reports_dir = os.path.join(site_dir, 'reports')
    os.makedirs(reports_dir, exist_ok=True)
    archived = os.path.join(reports_dir, f'{date_str}.html')
    with open(archived, 'w', encoding='utf-8', newline='') as target:
        target.write(archived_document)
    reports_latest = os.path.join(reports_dir, 'latest.html')
    existing_report_dates = [
        p.stem for p in Path(reports_dir).glob('????-??-??.html')
    ]
    if not existing_report_dates or date_str >= max(existing_report_dates):
        with open(reports_latest, 'w', encoding='utf-8', newline='') as target:
            target.write(archived_document)
    with open(os.path.join(site_dir, 'latest.html'), 'w', encoding='utf-8', newline='') as target:
        target.write(latest_document)

    if research_date:
        child_dir = os.path.join(site_dir, 'research_briefs')
        os.makedirs(child_dir, exist_ok=True)
        child_files = [f'research_brief_{date_str}.html'] + (['latest.html'] if update_research_latest else [])
        for filename in child_files:
            with open(os.path.join(child_dir, filename), 'w', encoding='utf-8', newline='') as target:
                target.write(child_document)

    # === 决策看板归档 (方案 B 第 3 步) ===
    dashboard_date = None
    if dashboard_html:
        dashboards_dir = os.path.join(site_dir, 'dashboards')
        os.makedirs(dashboards_dir, exist_ok=True)
        dash_archived = os.path.join(dashboards_dir, f'{date_str}.html')
        with open(dash_archived, 'w', encoding='utf-8') as f:
            f.write(dashboard_html)
        # dashboards/latest.html: 固定链接, 始终等于最新看板
        with open(os.path.join(dashboards_dir, 'latest.html'), 'w', encoding='utf-8') as f:
            f.write(dashboard_html)
        dashboard_date = date_str
        print(f"  [publish] 已归档决策看板 {date_str} → {dash_archived}")

    if diagnostics_html:
        diagnostics_dir = os.path.join(site_dir, 'diagnostics')
        os.makedirs(diagnostics_dir, exist_ok=True)
        diag_archived = os.path.join(diagnostics_dir, f'{date_str}.html')
        with open(diag_archived, 'w', encoding='utf-8') as f:
            f.write(diagnostics_html)
        with open(os.path.join(diagnostics_dir, 'latest.html'), 'w', encoding='utf-8') as f:
            f.write(diagnostics_html)
        print(f"  [publish] 已归档数据审计页 {date_str} → {diag_archived}")

    # === 明日预案子页归档 ===
    plan_date = None
    if plan_html:
        plan_dir = os.path.join(site_dir, 'plan')
        os.makedirs(plan_dir, exist_ok=True)
        for name in (f'{date_str}.html', 'latest.html'):
            with open(os.path.join(plan_dir, name), 'w', encoding='utf-8') as f:
                f.write(plan_html)
        plan_date = date_str
        print(f"  [publish] 已归档明日预案 {date_str} → {os.path.join(plan_dir, f'{date_str}.html')}")

    # === 属于zhao的个股追踪子页归档 ===
    zhao_date = None
    if zhao_html:
        zhao_dir = os.path.join(site_dir, 'zhao')
        os.makedirs(zhao_dir, exist_ok=True)
        for name in (f'{date_str}.html', 'latest.html'):
            with open(os.path.join(zhao_dir, name), 'w', encoding='utf-8') as f:
                f.write(zhao_html)
        zhao_date = date_str
        print(f"  [publish] 已归档属于zhao的个股追踪 {date_str} → {os.path.join(zhao_dir, f'{date_str}.html')}")

    # === 缠论结构分析子页归档 ===
    chan_date = None
    if chan_html:
        chan_dir = os.path.join(site_dir, 'chan')
        os.makedirs(chan_dir, exist_ok=True)
        for name in (f'{date_str}.html', 'latest.html'):
            with open(os.path.join(chan_dir, name), 'w', encoding='utf-8') as f:
                f.write(chan_html)
        chan_date = date_str
        print(f"  [publish] 已归档缠论结构分析 {date_str} → {os.path.join(chan_dir, f'{date_str}.html')}")

    # === 抱团周期演进与新周期试错子页归档 ===
    baotuan_date = None
    if baotuan_html:
        baotuan_dir = os.path.join(site_dir, 'baotuan')
        os.makedirs(baotuan_dir, exist_ok=True)
        from crowding_view import write_crowding_latest
        Path(baotuan_dir, f'{date_str}.html').write_text(baotuan_html, encoding='utf-8')
        baotuan_date = write_crowding_latest(Path(baotuan_dir, 'latest.html'), baotuan_html, date_str)
        print(f"  [publish] 已归档抱团周期分析 {date_str} → {os.path.join(baotuan_dir, f'{date_str}.html')}")

    reports = _scan_reports(reports_dir, max_date=date_str)
    generated_now = datetime.now()
    updated_at = (generated_now.strftime('%Y-%m-%d %H:%M') if _fmt_date(generated_now) <= date_str
                  else f'{date_str}（报告口径）')
    # 抱团研究只在独立子页完整生成后归档，不把老缓存日期隐去。
    crowding_date = None
    if crowding_html:
        crowding_dir = os.path.join(site_dir, 'crowding')
        os.makedirs(crowding_dir, exist_ok=True)
        from crowding_view import write_crowding_latest
        Path(crowding_dir, f'{date_str}.html').write_text(crowding_html, encoding='utf-8')
        crowding_date = write_crowding_latest(Path(crowding_dir, 'latest.html'), crowding_html, date_str)

    index_path = os.path.join(site_dir, 'index.html')
    with open(index_path, 'w', encoding='utf-8') as f:
        f.write(_render_index(reports, updated_at, summary, dashboard_date=dashboard_date,
                              research_date=research_date, plan_date=plan_date,
                              zhao_date=zhao_date, chan_date=chan_date,
                              baotuan_date=baotuan_date, crowding_date=crowding_date))

    # 允许搜索引擎抓取本站量化投研报告
    robots_path = os.path.join(site_dir, 'robots.txt')
    with open(robots_path, 'w', encoding='utf-8') as f:
        f.write("User-agent: *\nAllow: /\n")

    # 本地专属: 同时在 site_dir 的父目录 (本地 output/ 根目录) 下维护一份本地导航入口，方便本地直接双击打开
    try:
        local_nav_dir = os.path.dirname(os.path.abspath(site_dir))
        local_nav_path = os.path.join(local_nav_dir, '本地导航入口.html')
        local_nav_alias = os.path.join(local_nav_dir, 'index.html')
        _local_index_html = _render_index(
            reports, updated_at, summary, dashboard_date=dashboard_date,
            research_date=research_date, plan_date=plan_date,
            zhao_date=zhao_date, chan_date=chan_date,
            baotuan_date=baotuan_date, crowding_date=crowding_date
        )
        _local_index_html = _local_index_html.replace('href="dashboards/', 'href="site/dashboards/')
        _local_index_html = _local_index_html.replace('href="chan/', 'href="site/chan/')
        _local_index_html = _local_index_html.replace('href="crowding/', 'href="site/crowding/')
        _local_index_html = _local_index_html.replace('href="baotuan/', 'href="site/baotuan/')
        _local_index_html = _local_index_html.replace('href="plan/', 'href="今日复盘与明日预案_最新.html" data-orig="plan/')
        _local_index_html = _local_index_html.replace('href="zhao/', 'href="zhao个股追踪_最新.html" data-orig="zhao/')
        _local_index_html = _local_index_html.replace('href="research/september_regime_and_real_estate_study.html"', 'href="9月底板块大洗牌与房地产战法深研.html"')
        _local_index_html = _local_index_html.replace('href="reports/', 'href="site/reports/')
        _local_index_html = _local_index_html.replace('href="research_briefs/', 'href="site/research_briefs/')
        with open(local_nav_path, 'w', encoding='utf-8') as f:
            f.write(_local_index_html)
        with open(local_nav_alias, 'w', encoding='utf-8') as f:
            f.write(_local_index_html)
    except Exception as _e:
        pass

    restyle_reports(output_dir=Path(output_html).parent, site_dir=site_dir)
    print(f"  [publish] 已归档 {date_str} → {archived}")
    print(f"  [publish] 首页已重建 ({len(reports)} 期) → {index_path}")
    return archived, index_path


def open_site(url=None):
    """在系统默认浏览器中打开 GitHub Pages 站点。

    本地跑批结束后调用; CI (无桌面) 不应调用。
    url 缺省取 paths.SITE_URL; 可用环境变量 SITE_URL 覆盖。
    返回 True 表示已发起打开, False 表示跳过/失败。
    """
    if url is None:
        try:
            from paths import SITE_URL as _default
            url = _default
        except Exception:
            url = os.environ.get(
                'SITE_URL',
                'https://mengkai666.github.io/quant_factor_tutorial/',
            )
    if not url:
        print('  [publish] SITE_URL 为空, 跳过打开站点')
        return False
    try:
        import webbrowser
        print(f'  🌐 正在浏览器中打开 GitHub Pages: {url}')
        webbrowser.open(url)
        return True
    except Exception as e:
        print(f'  [警告] 打开 GitHub Pages 失败: {e}')
        return False
