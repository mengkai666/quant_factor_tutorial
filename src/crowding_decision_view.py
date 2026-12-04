"""Readable conclusions shared by the main report and the detailed monitor."""
from html import escape


CSS = '''
.decision-sheet{margin:20px 0;background:#fff;color:#21354b;border:1px solid #b9cbdc;border-radius:8px;padding:22px;line-height:1.7}.decision-sheet *{box-sizing:border-box}.decision-sheet h3{margin:0 0 8px;font-size:21px;color:#21354b}.decision-sheet h4{margin:22px 0 8px;font-size:16px;color:#21354b}.decision-sheet p{margin:6px 0}.decision-sheet .decision-note{font-size:12px;color:#62758b}.decision-sheet .decision-facts{padding:12px 15px;background:#edf3f8;border-left:3px solid #54718f;font-size:12px}.decision-sheet .decision-row{display:grid;grid-template-columns:minmax(140px,.8fr) minmax(190px,1.25fr) minmax(250px,1.8fr);gap:20px;padding:17px 0;border-bottom:1px solid #d3dee9;font-size:13px;overflow-wrap:anywhere}.decision-sheet .decision-row:last-child{border:0}.decision-sheet .decision-row strong{font-size:15px}.decision-sheet .decision-role{font-size:12px;color:#91621b}.decision-sheet .decision-name{display:block;font-size:16px;font-weight:700;margin:5px 0}.decision-sheet .decision-kind{display:block;font-size:12px;color:#245d8b}.decision-sheet .decision-failure{color:#9a3245}.decision-sheet details{margin-top:6px;font-size:12px}.decision-sheet summary{cursor:pointer;color:#245d8b}.decision-sheet button{margin-top:9px;min-height:36px;padding:6px 10px;border:1px solid #9cafc1;border-radius:5px;background:#f4f7fa;color:#21354b;font:inherit;cursor:pointer}.decision-sheet a{color:#245d8b}.decision-sheet table{width:100%;border-collapse:collapse;margin:8px 0 14px;background:#f9fbfd;border:1px solid #d3dee9;border-radius:6px}.decision-sheet th{text-align:left;background:#edf3f8;color:#334a62;font-weight:600;padding:8px 10px;border-bottom:1px solid #c9d7e5;white-space:nowrap}.decision-sheet td{padding:8px 10px;border-bottom:1px solid #e1e9f1;vertical-align:top;color:#21354b}.decision-sheet .decision-gates{border-top:2px solid #54718f;padding-top:12px;margin-top:16px;font-size:13px}.decision-sheet .decision-exclusion{padding:9px 0;border-bottom:1px solid #d3dee9;font-size:12px}@media(max-width:720px){.decision-sheet{padding:17px}.decision-sheet .decision-row{grid-template-columns:1fr;gap:9px}.decision-sheet h3{font-size:19px}}
'''


def render_decision(decision, *, compact=False, href=None):
    if not decision:
        return ''
    e = lambda v: escape(str(v if v is not None else '待补').replace('\r\n', '\n').replace('\r', '\n'), quote=True)
    sectors = decision['sector_rows'][:2] if compact else decision['sector_rows']
    stocks = decision['stock_rows'][:3] if compact else decision['stock_rows']
    bonds = decision['bond_rows'][:3] if compact else decision['bond_rows']
    rows = []
    for sector in sectors:
        rows.append(f'<article class="decision-row"><div><span class="decision-role">方向顺序 {sector["rank"]}</span>'
                    f'<strong class="decision-name">{e(sector["name"])}</strong><span class="decision-kind">{e(sector["anchors"])}</span></div>'
                    f'<div><strong>{e(sector["verdict"])}</strong><p>{e(sector["why"])}</p>'
                    f'<details><summary>为什么这样划分</summary>{e(sector["concept_reason"])}</details></div>'
                    f'<div><p><b>看到什么才升级：</b>{e(sector["trigger"])}</p><p class="decision-failure"><b>什么情况下撤销：</b>{e(sector["failure"])}</p></div></article>')
    sector_html = ''.join(rows) or '<p>尚无足够同日样本支持方向取舍。</p>'

    def instruments(items):
        rendered = []
        for item in items:
            button = '' if compact else (f'<button data-plan-{item["kind"]}="{e(item["code"])}">查看{e(item["name"])}完整预案 →</button>')
            factors = (f'<details><summary>参考项 · 不必同时满足</summary>{e("；".join(item["soft_factors"]))}</details>'
                       if item.get('soft_factors') else '')
            rendered.append(f'<article class="decision-row" data-decision-code="{e(item["code"])}"><div><span class="decision-role">{e(item["role"])}</span>'
                            f'<span class="decision-name">{e(item["name"])}</span><span class="decision-kind">{e(item["concept"])}</span>'
                            f'<details><summary>概念与归类依据</summary>{e(item["concept_reason"])}</details>{button}</div>'
                            f'<div><strong>{e(item["verdict"])}</strong><p>{e(item["why"])}</p></div>'
                            f'<div><p><b>一个主触发：</b>{e(item["trigger"])}</p><p class="decision-failure"><b>一个退出条件：</b>{e(item["failure"])}</p>{factors}</div></article>')
        return ''.join(rendered) or '<p>本轮没有符合条件的对象，不补凑名单。</p>'

    excluded = ''.join(f'<div class="decision-exclusion"><b>{e(x["name"])} · {e(x["concept"])}</b>：{e(x["why"])}<br>{e(x["action"])}</div>'
                       for x in decision['excluded'])
    exclusions = (f'<details data-keep-collapsed="1"><summary>明确暂不做的对象（{len(decision["excluded"])}只）与原因</summary>{excluded}</details>') if excluded else ''

    def _track_section(title, items, columns, builder):
        if not items:
            return ''
        shown = items[:3] if compact else items
        ths = ''.join(f'<th>{c}</th>' for c in columns)
        trs = ''.join('<tr>' + ''.join(f'<td>{cell}</td>' for cell in builder(it)) + '</tr>' for it in shown)
        return (f'<h4>{e(title)}（{len(items)}只）</h4>'
                f'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px">'
                f'<thead><tr>{ths}</tr></thead><tbody>{trs}</tbody></table></div>')

    fp = lambda x: '—' if x is None else f'{float(x):+.2f}%'
    fn = lambda x, d=2: '—' if x is None else f'{float(x):.{d}f}'
    space_html = _track_section(
        '股票赛道二 · 空间连板高标观察（仅作高度锚与分歧换手参照）',
        decision.get('space_dragon_rows') or [],
        ['标的/题材', '连板形态', '本日/5日', '乖离/异动红线', '分歧策略与淘汰'],
        lambda r: [
            f'<b>{e(r["name"])}</b><br><span class="decision-note">{e(r["code"])} · {e(r["sector"])}</span>',
            f'<b>{r["limit_streak"]}板</b><br>{e(r["shape"])}',
            f'{fp(r.get("r1"))}<br><span class="decision-note">5日 {fp(r.get("r5"))}</span>',
            f'ATR {fn(r.get("extension_atr"))}<br><span class="decision-note">{e(r.get("sliding_release_summary"))}</span>',
            f'{e(r["tactics"])}<br><span class="decision-failure">淘汰：{e(r["invalidation"])}</span>',
        ],
    )
    trend_html = _track_section(
        '股票赛道三 · 趋势容量大中军与断板老龙监控',
        (decision.get('trend_core_rows') or [])[:5] + (decision.get('broken_recovery_rows') or [])[:4],
        ['标的/题材', '本日/5日', '成交/超额', '趋势与修复纪律'],
        lambda r: [
            f'<b>{e(r["name"])}</b><br><span class="decision-note">{e(r["code"])} · {e(r["sector"])}</span>',
            f'{fp(r.get("r1"))}<br><span class="decision-note">5日 {fp(r.get("r5"))}</span>',
            f'{fn(r.get("amount_yi"))}亿<br><span class="decision-note">{"20日超额 " + fp(r.get("excess20")) if r.get("excess20") is not None else e(r.get("stage", "趋势"))}</span>',
            f'{e(r["tactics"])}<br><span class="decision-failure">边界：{e(r["invalidation"])}</span>',
        ],
    )
    spec_cb_html = _track_section(
        '可转债专项一 · 高溢价（≥100%）纯筹码 T+0 日内活跃观察池',
        decision.get('speculative_bond_rows') or [],
        ['转债/正股', '债涨/正股', '成交/余额', '溢价与强赎倒计时', '日内T+0与禁止过夜红线'],
        lambda r: [
            f'<b>{e(r["name"])}</b><br><span class="decision-note">{e(r["code"])} · {e(r["stock_name"])}</span>',
            f'{fp(r.get("bond_r1"))}<br><span class="decision-note">正股 {fp(r.get("stock_r1"))}</span>',
            f'{fn(r.get("amount_yi"))}亿<br><span class="decision-note">余额 {fn(r.get("remaining_issue_yi"))}亿</span>',
            f'<b>{fn(r.get("premium_pct"), 1)}%</b><br><span class="decision-note">{e(r.get("redemption_countdown"))}</span>',
            f'{e(r["t0_plan"])}<br><span class="decision-failure">{e(r["risk_line"])}</span>',
        ],
    )
    res_cb_html = _track_section(
        '可转债专项二 · 股债双飞主线共振梯队',
        decision.get('cb_stock_resonance_rows') or [],
        ['转债/正股', '共振等级', '正股/债当日', '溢价/余额/强赎倒计时', '联动交易约束'],
        lambda r: [
            f'<b>{e(r["name"])}</b><br><span class="decision-note">{e(r["code"])} · {e(r["stock_name"])}</span>',
            f'<b>{e(r.get("resonance_level"))}</b><br><span class="decision-note">{(str(r["stock_streak"]) + "板") if r.get("stock_streak") else "联动"}</span>',
            f'股 {fp(r.get("stock_r1"))}<br>债 {fp(r.get("bond_r1"))}',
            f'{fn(r.get("premium_pct"), 1)}% / {fn(r.get("remaining_issue_yi"))}亿<br><span class="decision-note">{e(r.get("redemption_countdown"))}</span>',
            f'{e(r["plan"])}<br><span class="decision-failure">{e(r["risk_line"])}</span>',
        ],
    )
    link = f'<p><a href="{e(href)}#decision-sheet">查看逐股与逐债完整结论 →</a></p>' if href else ''
    facts = ' '.join(decision['facts'])
    lead = f'<h3>{e(decision["headline"])}</h3><p>{e(decision["stance"])}</p>' if compact else ''
    return f'''<style>{CSS}</style><section class="decision-sheet" id="{'main-decision-sheet' if compact else 'decision-sheet'}">
<p class="decision-note">明确取舍 · 证据日 {e(decision['report_date'])} → 预案日 {e(decision['target_date'])} · 盘后判断，明日触发尚未发生</p>
<p><b>{e(decision.get('execution_policy', ''))}</b></p>
{lead}<div class="decision-facts"><b>判断依据：</b>{e(facts)}</div>
<h4>板块：排顺序，也说明尚不能确认什么</h4>{sector_html}
<h4>股票主赛道一：回踩低吸候选（区分持有和新增）</h4>{instruments(stocks)}
{space_html}{trend_html}
<h4>转债常规低吸赛道：第一观察、备选和降级</h4>{instruments(bonds)}
{spec_cb_html}{res_cb_html}
{exclusions}<div class="decision-gates"><p><b>指数参考 · 偏积极：</b>{e(decision['upgrade'])}</p><p><b>指数参考 · 偏防守：</b>{e(decision['cancel'])}</p><p><b>等待与退出：</b>{e(decision['no_trade'])}</p></div>
<p class="decision-note">{e(decision['basis'])}</p>{link}</section>'''
