"""Standalone monitor: source clocks, threshold paths and conditional playbooks."""

from report_theme import themed_report
from html import escape
import json

from crowding_tomorrow_view import CSS as TOMORROW_CSS, JS as TOMORROW_JS, render_plan


def _build_entry_parts(day, *, is_site=False, prefix='', report=None, original_href=None,
                       collapse_decision=False, split_drawer=False):
    from crowding_decision_view import render_decision
    report = report or {}
    href = f'{prefix}crowding_monitor/{day}.html' if is_site else f'主线抱团与异动监控_{day}.html'
    base = report.get('baseline_date') or '同日归档'
    count = report.get('source_count')
    count_text = f' · {count}条供应商提醒' if count is not None else ''
    original = (f'<a href="{escape(original_href, quote=True)}" style="display:inline-block;padding:10px 16px;'
                f'border:1px solid #9bb5cd;color:#e8eef5;border-radius:5px;text-decoration:none">'
                f'查看原报告正文（主线内） →</a>') if original_href else ''
    decision_obj = report.get('tomorrow', {}).get('decision')
    decision_html = render_decision(decision_obj, compact=True, href=href)
    card_summary_html = ''
    drawer_html = ''
    if collapse_decision and decision_html:
        headline = escape(str((decision_obj or {}).get('headline') or ''), quote=True)
        stance = escape(str((decision_obj or {}).get('stance') or ''), quote=True)
        summary_line = (
            f'<p style="margin:8px 0 4px;color:#f0f6fc;font-weight:600;font-size:13px">{headline}</p>'
            f'<p style="margin:0 0 8px;color:#b6c8db;font-size:12px">{stance}</p>'
        ) if (headline or stance) else ''
        drawer_title = '展开查看明日完整决策表（板块 / 股票 / 转债 / 暂不做）'
        if split_drawer:
            card_summary_html = summary_line
            headline_suffix = f' · {headline}' if headline else ''
            drawer_html = (
                f'<div class="bottom-decision-drawer">'
                f'<details data-keep-collapsed="1" style="margin:12px 0 0;background:#161b22;border:1px solid #30363d;'
                f'border-left:4px solid #e8b66a;border-radius:10px;padding:12px 16px;">'
                f'<summary style="cursor:pointer;color:#e8b66a;font-size:13px;font-weight:700">{drawer_title}{headline_suffix}</summary>'
                f'<div style="margin-top:12px">{decision_html}</div>'
                f'</details></div>'
            )
            decision_block = ''
        else:
            decision_block = (
                f'{summary_line}'
                f'<details data-keep-collapsed="1" style="margin-top:8px">'
                f'<summary style="cursor:pointer;color:#e8b66a;font-size:12px;font-weight:600">{drawer_title}</summary>'
                f'<div style="margin-top:8px">{decision_html}</div>'
                f'</details>'
            )
    else:
        decision_block = decision_html
    sec_style = ('margin:0;padding:18px 20px;border:1px solid #54718f;border-left:5px solid #e8b66a;'
                 'background:#182637;border-radius:10px;color:#e8eef5') if collapse_decision else (
                 'margin:24px 0;padding:24px;border:1px solid #54718f;border-left:5px solid #e8b66a;'
                 'background:#182637;border-radius:10px;color:#e8eef5')
    card_html = f'''<!-- crowding-monitor-entry:start -->
<section id="sec-crowding-monitor" data-monitor-date="{escape(day)}" style="{sec_style}">
<div style="font-size:12px;color:#b6c8db">监控更新 {escape(day)}{count_text} · 抱团底稿 {escape(base)} · 各来源日期独立展示</div>
<h2 style="margin:10px 0;color:#fff;font-size:{'19px' if collapse_decision else '23px'}">主线抱团与异动监控</h2>
<p style="color:#cedae7">明日板块优先级 · 股票持有与加减仓条件 · 转债日内计划 · 指数三情景 · 异动与压异动提醒</p>
{card_summary_html}
<div class="crowding-monitor-actions" style="display:flex;flex-wrap:wrap;gap:12px"><a href="{escape(href, quote=True)}" style="display:inline-block;padding:{'8px 14px' if collapse_decision else '11px 18px'};background:#e8b66a;color:#172737;border-radius:5px;font-weight:700;text-decoration:none">打开明日预案与异动监控 →</a>{original}</div>
{decision_block}
</section><!-- crowding-monitor-entry:end -->'''
    return card_html, drawer_html


def render_entry(day, *, is_site=False, prefix='', report=None, original_href=None, collapse_decision=False):
    """渲染异动监控入口卡片；独立页或单块模式直接内含完整或折叠决策表。"""
    card_html, _ = _build_entry_parts(
        day,
        is_site=is_site,
        prefix=prefix,
        report=report,
        original_href=original_href,
        collapse_decision=collapse_decision,
        split_drawer=False,
    )
    return card_html


def render_entry_split(day, *, is_site=False, prefix='', report=None, original_href=None):
    """返回 (紧凑入口卡片, 全宽折叠决策抽屉)，避免在多列网格窄卡片内横向溢出。"""
    return _build_entry_parts(
        day,
        is_site=is_site,
        prefix=prefix,
        report=report,
        original_href=original_href,
        collapse_decision=True,
        split_drawer=True,
    )


CSS = r'''
:root{--bg:#edf2f7;--paper:#fff;--ink:#21354b;--muted:#62758b;--line:#d3dee9;--blue:#245d8b;--red:#b5314e;--green:#23776d;--amber:#91621b;--soft:#e4edf5}*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:85px}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.7 "Microsoft YaHei","PingFang SC",sans-serif}a{color:var(--blue);text-underline-offset:4px}button,input,select{font:inherit}button{cursor:pointer}button,select,input{border:1px solid #9cafc1;border-radius:5px;background:white;color:var(--ink);min-height:42px;padding:8px 12px}button:hover{background:var(--soft)}:focus-visible{outline:3px solid #447eae;outline-offset:3px}h1,h2,h3,p{margin-top:0}h1{font:700 clamp(28px,3.1vw,44px)/1.35 "Microsoft JhengHei","Microsoft YaHei",sans-serif;letter-spacing:.5px;margin-bottom:12px}h2{font-size:23px;margin-bottom:7px}h3{font-size:17px;margin-bottom:10px}.num{font-family:Bahnschrift,"Cascadia Mono",Consolas,monospace;font-variant-numeric:tabular-nums}.muted{color:var(--muted)}.small{font-size:12px}.up{color:var(--red)}.down{color:var(--green)}.risk{color:var(--red)}.tag{display:inline-block;font-size:11px;line-height:1.6;padding:3px 7px;border-radius:4px;background:var(--soft);color:var(--blue);margin:2px 4px 2px 0}.tag.risk{background:#f9e8ee;color:var(--red)}.tag.warn{background:#fbf0dc;color:var(--amber)}.bar{background:#21354b;color:#e7eef6}.bar-inner{max-width:1320px;padding:11px 26px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:20px}.bar a{color:#e7eef6;font-size:12px}.brand{font-weight:700;letter-spacing:1px}.shell{max-width:1320px;margin:auto;padding:28px 26px 64px}.top{display:grid;grid-template-columns:1.4fr 1fr;gap:32px;align-items:center}.eyebrow{font:12px Consolas,"Microsoft YaHei",sans-serif;letter-spacing:1px;color:var(--muted);margin-bottom:12px}.lede{font-size:16px;max-width:720px}.clock{padding:14px 18px;background:#e0eaf4;border-radius:8px;border:1px solid #c2d2e1}.clock div{display:flex;justify-content:space-between;gap:18px;padding:5px 0;font-size:12px}.clock b{font-weight:600}.nav{position:sticky;top:0;z-index:10;display:flex;gap:22px;overflow:auto;white-space:nowrap;padding:15px 0;margin:24px 0;background:var(--bg);border-block:1px solid var(--line)}.nav a{font-size:13px;text-decoration:none;font-weight:600}.section{margin-top:38px}.section-head{display:flex;justify-content:space-between;gap:22px;align-items:end;margin-bottom:18px}.section-head p{font-size:12px;color:var(--muted);margin:0;max-width:650px}.panel{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:22px;min-width:0}.priority-grid{display:grid;grid-template-columns:1.1fr 1fr;gap:20px}.priority{border-top:4px solid var(--red)}.priority h3{font-size:24px}.priority-title{display:flex;justify-content:space-between;gap:16px;align-items:center}.alert-row{padding:12px 0;border-bottom:1px solid var(--line)}.alert-row:last-child{border-bottom:0}.alert-row p{margin:6px 0;font-size:13px}.evidence{font-size:12px;padding:10px 13px;background:#f4f7fa;margin:10px 0;border-left:3px solid #89a3ba}.path-title{display:flex;justify-content:space-between;gap:12px;font-size:12px;margin:12px 0}.path svg{width:100%;height:auto;display:block}.path svg text{font-family:Consolas,"Microsoft YaHei",sans-serif}.empty{padding:20px;border:1px dashed #aabaca;color:var(--muted);border-radius:6px}.indices{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}.index{background:#fff;padding:15px 16px;border:1px solid var(--line);border-radius:8px;min-width:0}.index b{display:block;font-size:24px;font-weight:600;margin:4px 0}.environment{padding:15px 20px;background:#dce8f1;border-left:4px solid var(--blue);margin:15px 0}.breadth{display:flex;height:8px;background:#d6dfe8;border-radius:8px;overflow:hidden;margin:12px 0}.breadth .rise{background:var(--red)}.breadth .fall{background:var(--green)}.facts{display:flex;gap:24px;flex-wrap:wrap;font-size:12px}.facts b{font-size:18px;margin-left:6px}.toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin-bottom:16px}.toolbar label{display:grid;gap:4px;font-size:12px;color:var(--muted)}.toolbar input{width:240px}.toolbar .count{margin-left:auto;font-size:12px;color:var(--muted)}.table-wrap{max-width:100%;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:9px}table{border-collapse:collapse;width:100%;font-size:12px}th{background:#e4edf5;text-align:left;white-space:nowrap}td,th{padding:12px 14px;border-bottom:1px solid var(--line);vertical-align:top}td p{margin:4px 0}td:first-child{min-width:130px}td:nth-child(3){min-width:190px}td:last-child{min-width:250px}tr:last-child td{border:0}td .name{font-weight:700;font-size:14px}.sub{font-size:11px;color:var(--muted)}.table-wrap button{font-size:12px;padding:5px 9px;min-height:34px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.sector .n{font:36px Bahnschrift,Consolas,monospace;color:var(--blue)}.sector .members{font-size:12px;margin-top:12px;line-height:1.9}.scenario{border-top:3px solid var(--blue)}.scenario p{font-size:13px}.conditions{display:grid;grid-template-columns:90px 1fr;gap:8px 12px;font-size:12px}.conditions b{color:var(--blue)}.conditions .invalid{color:var(--red)}.calc{display:grid;grid-template-columns:1fr 1fr;gap:24px}.calc-fields{display:grid;gap:17px}.calc-fields label{display:grid;gap:7px;font-size:13px}.calc-fields input[type=range]{width:100%;padding:0;accent-color:var(--blue);min-height:26px}.calc-readout{background:#e5eef6;border-radius:8px;padding:20px}.calc-price{font:36px Bahnschrift,Consolas,monospace;margin:10px 0}.rule-box{border-left:4px solid #d4a050;padding:12px 18px;background:#fbf3e5;margin:18px 0;font-size:13px}.sources{display:grid;grid-template-columns:1fr 1fr;gap:20px}.sources li{font-size:12px;margin:9px 0;overflow-wrap:anywhere}details{margin-top:10px}summary{cursor:pointer;color:var(--blue);font-size:12px}.foot{margin-top:38px;padding-top:18px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}[hidden]{display:none!important}.stock-list{display:flex;flex-wrap:wrap;gap:8px}.stock-list button{font-size:12px}.notice{border-left:3px solid var(--red);padding:12px 16px;background:#f9eaf0;font-size:13px}.noauth{font-size:12px;border:1px solid var(--line);padding:8px 12px;border-radius:5px;color:var(--muted)}
@media(max-width:1000px){.indices{grid-template-columns:repeat(3,1fr)}.grid{grid-template-columns:repeat(2,1fr)}.top{grid-template-columns:1fr 1fr}.priority-grid{grid-template-columns:1fr 1fr}}
@media(max-width:720px){.shell{padding:22px 14px 40px}.bar-inner{padding:12px 14px}.top,.priority-grid,.calc,.sources,.grid{grid-template-columns:1fr}.top{gap:12px}.section-head{display:block}.section-head p{margin-top:8px}.panel{padding:17px}.indices{gap:8px}.index{padding:12px 9px}.index b{font-size:21px}.index .small{font-size:10px}.toolbar label{flex:1 1 135px}.toolbar input,.toolbar select{width:100%;min-width:0}.toolbar .count{margin:0}.clock div{gap:10px}.priority h3{font-size:21px}.nav{gap:20px}.lede{font-size:14px}.section{margin-top:30px}.facts{gap:14px}.bar-inner .small{display:none}.conditions{grid-template-columns:65px 1fr}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}@media print{.nav,.toolbar,button,.calc-fields{display:none}.shell{padding:0}.panel{break-inside:avoid}.table-wrap{overflow:visible}body{background:white}.priority-grid,.grid{display:block}.panel{margin-bottom:15px}}
'''


JS = r'''
const D=JSON.parse(document.getElementById('monitor-data').textContent),$=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(x,d=2)=>x==null?'—':Number(x).toFixed(d), pct=x=>x==null?'—':`${x>=0?'+':''}${fmt(x)}%`, tone=x=>x==null?'muted':x>=0?'up':'down';
const tag=(s,r=false)=>`<span class="tag ${r?'risk':''}">${esc(s)}</span>`;
function drawPath(t){
 if(!t||t.points.length<2)return '<div class="empty">缺少同步的尾盘分钟证据；保持待核验。</div>';
 const p=t.points,W=560,H=195,L=52,R=12,T=18,B=34,values=p.flatMap(x=>[x.price,x.trigger_price]),lo=Math.min(...values)*.999,hi=Math.max(...values)*1.001;
 const x=i=>L+i*(W-L-R)/(p.length-1),y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
 let s='';for(let k=0;k<4;k++){let v=lo+(hi-lo)*k/3;s+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#d3dee9"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="#62758b">${fmt(v,3)}</text>`}
 for(const [key,color,dash] of [['price','#245d8b',''],['trigger_price','#b5314e','5 4']])s+=`<polyline points="${p.map((v,i)=>`${x(i)},${y(v[key])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="${dash}"/>`;
 p.forEach((v,i)=>{s+=`<circle cx="${x(i)}" cy="${y(v.price)}" r="3" fill="#245d8b"><title>${v.time} 价格${fmt(v.price)} / 数值线${fmt(v.trigger_price,4)}</title></circle>`;if(i===0||i===p.length-1||i===Math.floor(p.length/2))s+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle" font-size="12" fill="#62758b">${v.time}</text>`});
 return `<div class="path-title"><span>${esc(t.date)} · 蓝线：股价</span><span class="risk">虚线：随指数变化的数值触发线</span></div><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="尾盘股价与动态异动参考线">${s}</svg>`;
}
function priority(){
 const rows=D.stocks.filter(s=>s.notices.length||s.vendor.some(a=>a.supplier_crossed)||s.tails.some(t=>['failed','crossed'].includes(t.status)));
 $('#priority').innerHTML=rows.length?rows.slice(0,6).map(s=>{
 let t=s.tails.find(t=>t.status==='failed')||s.tails.find(t=>t.status==='crossed')||s.tails.at(-1),v=s.vendor.find(a=>a.supplier_crossed);
 return `<article class="panel priority"><div class="priority-title"><h3>${esc(s.name)} <span class="small muted num">${esc(s.code.slice(2))}</span></h3><span class="num ${tone(s.r1)}">${pct(s.r1)}</span></div>${s.flags.map(f=>tag(f,true)).join('')}
 ${s.notices.filter(n=>n.kind==='issuer_serious').map(n=>`<div class="evidence"><b>${esc(n.event_date)} · 公告确认 ${fmt(n.deviation_pct)}%</b><br>${esc(n.summary)} <a href="${esc(n.url)}" target="_blank" rel="noopener">公告依据 ↗</a></div>`).join('')}
 ${v?`<div class="evidence">${esc(v.source_date)} · 供应商提示${esc(v.status_text)}：${fmt(v.deviation_pct)}%。正式公告另核验。</div>`:''}
 <div class="path">${drawPath(t)}</div><p class="small num">${t?.points?.length?`收盘 ${fmt(t.points.at(-1).price)} / 数值线 ${fmt(t.points.at(-1).trigger_price,4)} 元`:""}</p><p><b>${esc(t?.label||'尾盘待核验')}</b></p><p class="small muted">${esc(t?.note||'')} </p>
 ${s.notices.filter(n=>n.kind==='broker_monitor').map(n=>`<p class="small"><a href="${esc(n.url)}" target="_blank" rel="noopener">${esc(n.title)}</a>：${esc(n.summary)}${n.valid_until<D.report_date?'【原期限已到，当前状态待复核】':''}</p>`).join('')}
 <div class="notice">${esc(s.action)}。${esc(s.invalidation)}</div></article>`
 }).join(''):'<div class="empty">当前证据中没有已确认或尾盘越线事件。接口缺失时不代表市场没有异动。</div>';
}
function markets(){
 $('#indices').innerHTML=D.environment.indices.map(r=>`<div class="index"><span class="small">${esc(r.name)}</span><b class="num ${tone(r.r1)}">${pct(r.r1)}</b><span class="small muted">5日 ${pct(r.r5)}<br>证据 ${esc(r.as_of||'待补')}</span></div>`).join('');
 $('#environment').innerHTML=`<b>${esc(D.environment.state)}</b><div class="small">${esc(D.environment.action)}</div><div class="breadth"><span class="rise" style="width:${(D.environment.breadth??0)*100}%"></span><span class="fall" style="width:${D.environment.breadth==null?0:(1-D.environment.breadth)*100}%"></span></div><div class="facts"><span>上涨占比<b class="num">${D.environment.breadth==null?'—':fmt(D.environment.breadth*100)+'%'}</b></span><span>涨停<b class="num">${D.environment.limit_up??'—'}</b></span><span>跌停<b class="num">${D.environment.limit_down??'—'}</b></span><span>昨日涨停表现<b class="num">${pct(D.environment.yesterday_limit_return)}</b></span></div>`;
}
function vendorText(a){const label={today:'当日',next:'下一交易日',unknown:'适用日待核'}[a.horizon];return `<p>${tag(label)}${esc(a.rule)}<br><span class="num">偏离 ${fmt(a.deviation_pct)}% · 参考价 ${fmt(a.trigger_price)}</span><br><span class="sub">基准收盘累计涨幅 ${pct(a.required_change_pct)} / 距当前价 ${pct(a.gap_from_current_pct)}</span>${a.one_limit_can_cross?'<br><span class="risk">一个涨停可到参考线</span>':''}</p>`}
function stocks(){
 const q=$('#search').value.trim().toLowerCase(), f=$('#filter').value;
 const list=D.stocks.filter(s=>(s.name+s.code+s.themes.join('')+(s.concept?.primary||'')+(s.concept?.why||'')).toLowerCase().includes(q)&&(f==='all'||f==='watch'&&s.flags.length||f==='cross'&&s.flags.some(v=>/确认|触发|越线/.test(v))||f==='limit'&&s.vendor.some(a=>a.one_limit_can_cross&&a.horizon==='next')||f==='press'&&s.flags.includes('潜在压异动观察')||f==='custom'&&s.r20>=300));
 $('#stock-count').textContent=`显示 ${list.length} / ${D.stocks.length} 只；原始提醒 ${D.source_count} 条 / ${D.source_stock_count} 只`;
 $('#stock-body').innerHTML=list.map(s=>`<tr><td><div class="name">${esc(s.name)}</div><div class="sub num">${esc(s.code.slice(2))}</div><span class="num">${fmt(s.price)}　<span class="${tone(s.r1)}">${pct(s.r1)}</span></span><div class="sub">${esc(s.price_as_of||'同日价待补')}</div><button data-select="${esc(s.code)}">查看情景</button></td><td>${s.flags.map(f=>tag(f,/确认|触发|越线/.test(f))).join('')||tag('普通跟踪')}${s.monitored?tag('API重点监控',true):''}<div class="sub">${esc(s.concept?.primary||s.themes.join(' / ')||'题材待核')}</div>${s.concept?.concept_alignment&&s.concept.concept_alignment.includes('跨界')?tag('跨界防退潮',true):''}<details><summary>概念归类依据</summary><p class="small">${esc(s.concept?.why||'资料待补')}</p></details></td><td>${s.vendor.map(vendorText).join('')||'<span class="muted">供应商未列提醒；不等于无风险</span>'}</td><td>${s.metrics.map(m=>`<p>${m.label}：<b class="num">${fmt(m.max_deviation)}%</b>${(m.sliding_release||[]).length?`<br><span class="sub">滑窗释放：${m.sliding_release.slice(0,2).map(sr=>`${sr.offset}移出${(sr.expiring_base_date||'').slice(5)}→${fmt(sr.flat_dev_pct,1)}%`).join(' / ')}</span>`:''}</p>`).join('')}<div class="sub">基准 ${esc(s.index_name||'待核')}<br>公告/滑窗滚动测算</div></td><td><p>5日相对分类指数 <b class="num">${pct(s.excess5)}</b></p><p>自定义20日涨幅 <b class="num">${pct(s.r20)}</b></p><p>${esc(s.action)}</p><details><summary>身份与失效条件</summary><p>${esc(s.previous_identity||'新观察')}（底稿 ${esc(s.identity_as_of||'无')}）</p><p>${esc(s.invalidation)}</p>${(s.event_history||[]).map(e=>`<p class="sub">${esc(e.event_date)} · ${esc(e.summary)}（首次记录 ${esc(e.observed_on)}）</p>`).join('')}</details></td></tr>`).join('')||'<tr><td colspan="5"><div class="empty">当前筛选没有匹配记录。可以清空关键词或切换“全部”。</div></td></tr>';
 document.querySelectorAll('[data-select]').forEach(b=>b.addEventListener('click',()=>{$('#calc-stock').value=b.dataset.select;calculate();$('#simulation').scrollIntoView({behavior:'smooth'})}));
}
function calculate(){
 const s=D.stocks.find(s=>s.code===$('#calc-stock').value);if(!s)return;
 const indexMove=Number($('#index-move').value),stockMove=Number($('#stock-move').value);
 $('#index-value').textContent=pct(indexMove);$('#stock-value').textContent=pct(stockMove);
 const pm=new Map(s.series.map(r=>[r.date,r.close])),im=new Map(s.index_series.map(r=>[r.date,r.close])),ds=D.calendar.filter(d=>d<=D.report_date),last=pm.get(D.report_date),ix=im.get(D.report_date);
 let constraints=[];
 for(const rule of D.rules){let dates=ds.slice(-rule.window),valid=dates.length===rule.window&&dates.every(d=>pm.get(d)>0&&im.get(d)>0);if(!valid||!(last>0&&ix>0))continue;let caps=dates.map(d=>({price:pm.get(d)*(rule.threshold/100+ix*(1+indexMove/100)/im.get(d)),date:d})),c=caps.reduce((a,b)=>a.price<b.price?a:b);constraints.push({...c,label:rule.label})}
 if(constraints.length!==D.rules.length){$('#calc-result').innerHTML='<div class="empty">完整10/30日共同交易日数据不足，暂停数值情景。</div>';return}
 const tight=constraints.reduce((a,b)=>a.price<b.price?a:b),p=last*(1+stockMove/100),below=(Math.ceil(Number(tight.price.toFixed(10))*100)-1)/100;
 $('#calc-result').innerHTML=`<span class="small">下一交易日 · ${esc(tight.label)}为较紧通道</span><div class="calc-price">${fmt(tight.price,4)} <span class="small">元 / 数值触发参考</span></div><p>假设股价 <b class="num">${fmt(p,3)}</b> · ${p>=tight.price?'<b class="risk">达到数值线</b>':'尚未达到此数值线'}</p><p>低于数值线的最后一档：<b class="num">${fmt(below)}</b> 元</p><p class="small">该档价位仅是按0.01元取整的研究结果；公告重置、次数通道与指数继续变化均可能改变判断。</p><div class="evidence">${constraints.map(c=>`${esc(c.label)}：${fmt(c.price,4)}元 · 基准收盘 ${esc(c.date)}`).join('<br>')}</div><p class="small muted">${esc(s.index_name)}变动假设 ${pct(indexMove)}。下一交易日已先滚动窗口；同一股价下，指数下跌会降低数值触发价。供应商提示与本地结果可能因重置口径不同而不一致。</p>`;
}
function sectors(){
 $('#sectors').innerHTML=D.sectors.map(s=>`<article class="panel sector"><h3>${esc(s.name)} ${tag(s.state)}</h3><span class="n">${s.count}</span> <span class="small muted">只涨停题材样本</span><p class="small">剔除单只后仍有 <b>${s.without_leader_count}</b> 只；数量以证券代码去重。</p><div class="members">${s.members.map(r=>`${esc(r.name)} <span class="muted">${esc(r.height_text)}</span>`).join(' · ')}</div><div class="evidence">${esc(s.watch)}</div><p class="small muted">${esc(s.scope)}</p></article>`).join('')||'<div class="empty">缺少同日题材证据，未沿用旧题材为今日主线。</div>';
 const ds=D.stocks.filter(s=>D.discoveries.includes(s.code));$('#discoveries').innerHTML=ds.length?ds.map(s=>`<button data-discovery="${esc(s.code)}">${esc(s.name)} <span class="num">RS5 ${pct(s.excess5)}</span></button>`).join(''):'<span class="muted">当前样本没有同时满足题材线索与5日相对强势的无警示对象。</span>';
 document.querySelectorAll('[data-discovery]').forEach(b=>b.addEventListener('click',()=>{$('#search').value=b.dataset.discovery;$('#filter').value='all';stocks();$('#stock-watch').scrollIntoView({behavior:'smooth'})}));
 $('#bond-body').innerHTML=D.bonds.map(b=>`<tr><td><b>${esc(b.name)}</b><div class="sub num">${esc(b.code)}</div><div class="sub">${esc(b.concept?.primary||'概念待核')} ${b.resonance_level?tag(b.resonance_level,/双飞/.test(b.resonance_level)):''}</div><details><summary>为什么归类</summary><p class="small">${esc(b.concept?.why||'资料待补')}</p></details></td><td>${esc(b.stock_name||'正股待核')}<div class="num ${tone(b.stock_r1)}">${pct(b.stock_r1)}</div><div class="sub">正股 ${esc(b.stock_as_of||'待补')}</div></td><td>${b.stock_flags.map(f=>tag(f,true)).join('')||tag(b.state)}</td><td>${b.price==null?'同日债价与溢价待补':fmt(b.price,3)+' / '+fmt(b.premium)+'%'}<div class="sub">保留身份；债证据 ${esc(b.bond_as_of||'待补')}</div></td><td>${esc(b.watch)}<div class="sub"><b>强赎：</b>${esc(b.redemption_countdown||b.terms_status||'待补')}</div><details><summary>条款供应商记录</summary><p>${esc(b.terms_status||"待补")}</p><p class="sub">采集 ${esc(b.terms_as_of||"待补")}；公司公告仍须复核。</p></details></td></tr>`).join('')||'<tr><td colspan="5">没有已归档的转债观察对象。</td></tr>';
}
$('#search').addEventListener('input',stocks);$('#filter').addEventListener('change',stocks);
$('#reset').addEventListener('click',()=>{$('#search').value='';$('#filter').value='all';stocks()});
$('#calc-stock').innerHTML=D.stocks.map(s=>`<option value="${esc(s.code)}">${esc(s.name)} ${esc(s.code.slice(2))}</option>`).join('');
for(const id of ['calc-stock','index-move','stock-move'])$('#'+id).addEventListener('input',calculate);
$('#download').addEventListener('click',()=>{let blob=new Blob([JSON.stringify(D,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`主线抱团与异动监控_${D.report_date}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
priority();markets();stocks();calculate();sectors();
'''


@themed_report
def render_document(report, *, is_site=False):
    day = report['report_date']
    back = '../latest.html' if is_site else '主线强度追踪.html'
    base = report.get('baseline_date')
    baseline_link = f'../crowding_opportunity/{base}.html' if is_site else f'主线抱团增强研究_{base}.html'
    payload = json.dumps(report, ensure_ascii=False, allow_nan=False).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')
    tomorrow = render_plan(report.get('tomorrow'))
    status = f'已取得 {report["source_count"]} 条 / {report["source_stock_count"]} 只' if report['source_ok'] else '同日接口不可用，当前提醒未确认'
    rules = ''.join(f'<li><a href="{escape(s["url"], quote=True)}" target="_blank" rel="noopener">{escape(s["title"])}</a></li>' for s in report['rule_sources'])
    limitations = ''.join(f'<li>{escape(s)}</li>' for s in report['limitations'])
    return f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><meta name="report-date" content="{day}"><title>{day} 主线抱团与异动监控 · 明日预案</title><style>{CSS}{TOMORROW_CSS}</style></head><body>
<div class="bar"><div class="bar-inner"><span class="brand">主线研究 / 异动观察</span><span class="small">指数 → 板块 → 核心 → 股债 → 触发与失效</span><a href="{back}">返回主线强度追踪 ↗</a></div></div>
<main class="shell"><header class="top"><div><div class="eyebrow">观察日期 {day} · 盘后证据与条件预案</div><h1>股票怎么拿，<br>转债怎么做日内。</h1><p class="lede">每只股、每只债先说明概念归属和关联依据，再制定持有、触发与退出条件。明日不满足条件时，明确放弃哪一笔。</p><span class="tag warn">盘后条件预案 · 盘中触发待确认</span></div><div class="clock"><div><span>异动接口</span><b>{escape(status)}</b></div><div><span>接口时间</span><b class="num">{escape(report.get('source_timestamp') or '待补')}</b></div><div><span>身份底稿 / 本轮行情</span><b class="num">{escape(base or '未提供')} / {day}</b></div><div><span>页面生成</span><b class="num">{escape(report['generated_at'][:19])}</b></div><div><span>更新方式</span><b>跑批或命令刷新；页面自身不轮询</b></div></div></header>
<nav class="nav" aria-label="页面章节"><a href="#tomorrow-plan">明日总预案</a><a href="#concept-map">概念与依据</a><a href="#sector-plan">板块取舍</a><a href="#stock-plan">股票持有</a><a href="#bond-plan">转债日内</a><a href="#session-plan">盘中顺序</a><a href="#priority-watch">异动重点</a><a href="#stock-watch">异动监控</a><a href="#simulation">临界价模拟</a><a href="#sources">证据</a></nav>
{tomorrow}
<section id="priority-watch"><div class="section-head"><div><h2>新增越线与重点复核</h2><span class="small muted">公告、供应商提示与分钟形态，分别标识</span></div><p>“尾盘回落仍越线”是可观察的价格过程；“有人故意压异动”需要额外证据。</p></div><div id="priority" class="priority-grid"></div></section>
<section class="section" id="market"><div class="section-head"><h2>指数环境决定观察重点</h2><p>大盘、风格与个股广度共同看；分类指数另外用于异动测算。</p></div><div id="indices" class="indices"></div><div id="environment" class="environment"></div></section>
<section class="section" id="stock-watch"><div class="section-head"><h2>个股异动监控台</h2><p>{escape(report['scope'])}。候选不是全市场完备名单；潜在压异动仅列临界观察，未证明控价行为。</p></div><div class="toolbar"><label>名称 / 代码 / 题材<input id="search" type="search" placeholder="例如：北纬科技 / 002148"></label><label>监控分组<select id="filter"><option value="watch">有提醒的个股</option><option value="all">全部跟踪</option><option value="cross">公告 / 已触发 / 尾盘越线</option><option value="limit">下一交易日涨停可触线</option><option value="press">潜在压异动观察</option><option value="custom">自定义20日300%</option></select></label><button id="reset">清空筛选</button><button id="download">导出本期数据</button><span id="stock-count" class="count" aria-live="polite"></span></div><div class="table-wrap"><table><thead><tr><th>个股 / 同日价格</th><th>提醒与身份</th><th>供应商阈值 · 适用日</th><th>本地价格重建</th><th>相对强度与下一步</th></tr></thead><tbody id="stock-body"></tbody></table></div></section>
<section class="section" id="simulation"><div class="section-head"><h2>指数变化，临界价也会变化</h2><p>下一交易日先滚动窗口，再加入假设股价与对应分类指数涨幅。</p></div><div class="panel calc"><div class="calc-fields"><label>选择个股<select id="calc-stock"></select></label><label>下一交易日分类指数变化 <b id="index-value" class="num"></b><input id="index-move" type="range" min="-3" max="3" step="0.1" value="0"></label><label>下一交易日个股变化 <b id="stock-value" class="num"></b><input id="stock-move" type="range" min="-10" max="20" step="0.1" value="0"></label><p class="small muted">滑杆是研究假设，未限制为该股可交易的涨跌幅。实际涨停价须单独核验；本地数值未处理监管重置。</p></div><div id="calc-result" class="calc-readout" aria-live="polite"></div></div></section>
<section class="section" id="themes"><div class="section-head"><h2>板块扩散与潜在抱团</h2><p>同日题材样本 → 个股相对强度 → 首次分歧检验。形成主线需要跨日确认。</p></div><div id="sectors" class="grid"></div><div class="panel" style="margin-top:18px"><h3>新线索观察池</h3><p class="small muted">同日题材样本中，5日表现超过对应分类指数、且当前未列风险标签的研究对象。只在已采集样本中比较；尚未确认新主线。</p><div id="discoveries" class="stock-list"></div><p class="small" style="margin-top:14px">升级路径：首次观察 → 跨日留存 → 首次分歧 → 恢复扩散。失效对象继续留在日期归档；单日价格强势不直接升级为交易信号。</p></div></section>
<section class="section" id="bonds"><div class="section-head"><h2>转债与正股，分开核验后联动</h2><p>正股更新不代表债价同步更新；缺同日债价时保留名字与风险提示。</p></div><div class="table-wrap"><table><thead><tr><th>转债</th><th>对应正股</th><th>正股风险 / 状态</th><th>债价 / 转股溢价</th><th>等待确认</th></tr></thead><tbody id="bond-body"></tbody></table></div><p class="small muted" style="margin-top:10px">同一题材的股票与转债应合并看风险集中度。当前未接入持仓与盘口，未计算组合仓位或实际可成交量。</p></section>
<section class="section" id="sources"><div class="section-head"><h2>规则、时间与证据</h2></div><div class="rule-box"><b>规则校正：</b>正式累计偏离监控采用10个交易日100%、30个交易日200%；另有同向异动次数等条件。20日300%单列为自定义个股区间涨幅观察。次数通道仅转述供应商，不根据涨停次数自行推断。</div><div class="sources"><div class="panel"><h3>已核对的来源</h3><ul>{rules}<li>开盘啦 StockBidYiDong.GetPianLiZhi_Index：保留原始时间、规则、参考价与状态。</li><li>新浪日线及5分钟行情；腾讯带时间戳报价与当日涨跌停价。</li><li>发行人公告与券商提示的原文链接位于重点提醒卡片。</li></ul>{f'<a href="{baseline_link}">查看{base}完整抱团底稿 →</a>' if base else ''}</div><div class="panel"><h3>使用边界</h3><ul>{limitations}</ul><p class="small muted">本轮采集错误 {len(report['errors'])} 项；原始证据和历次快照保存在独立研究目录。</p></div></div></section>
<footer class="foot">主线强度追踪 · 独立研究页 · {day}　｜　价格形态、供应商提醒与公告事实分别记录。<noscript>本页交互需要启用JavaScript。</noscript></footer></main><script type="application/json" id="monitor-data">{payload}</script><script>{JS}\n{TOMORROW_JS}</script></body></html>'''
