"""Concept evidence and a searchable stock/bond catalogue."""
from html import escape

CSS = r'''
.concept-panel{margin:18px 0;padding:20px;background:#f2f6f6;border:1px solid #bacdcd;border-left:4px solid #27736e;border-radius:6px}.concept-panel h4{margin:0 0 10px;font-size:16px}.concept-topline{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px}.concept-columns{display:grid;grid-template-columns:1fr 1fr;gap:20px}.concept-columns p{font-size:13px;margin:6px 0 12px}.concept-why{font-size:14px!important;line-height:1.85}.concept-evidence{white-space:pre-wrap;font-size:13px;line-height:1.9;background:#fff;padding:14px;border-radius:4px}.concept-sources{display:grid;gap:7px;font-size:11px;margin-top:14px;overflow-wrap:anywhere}.concept-panel ul{padding-left:19px;font-size:12px}.concept-next{padding-top:12px;border-top:1px solid #cad8d8;font-size:13px}.concept-peer{margin:8px 0;padding:9px;background:#fff;font-size:12px}.concept-peer span{display:block;margin-top:4px}.concept-filter{display:grid;grid-template-columns:1fr 190px 190px;gap:12px;margin:16px 0}.concept-filter label{font-size:12px;display:grid;gap:6px;min-width:0}.concept-filter input,.concept-filter select{width:100%;min-width:0;box-sizing:border-box}.concept-catalogue table{min-width:760px}.concept-catalogue td{vertical-align:top}.concept-catalogue td:nth-child(3){max-width:520px;min-width:260px}.concept-catalogue .reason-brief{font-size:12px;line-height:1.8;margin-top:5px}.concept-stats{display:flex;gap:12px;flex-wrap:wrap;font-size:12px}.concept-stats b{color:#226c67}.concept-group-chips{display:flex;gap:7px;flex-wrap:wrap;margin:14px 0}.concept-group-chips button{font-size:12px;min-height:35px}.concept-group-chips button[aria-pressed=true]{background:#27736e;color:#fff}.concept-original{font-size:12px;color:#6b5b45}.concept-summary{font-size:12px;line-height:1.8;margin-top:7px;max-width:360px}
.concept-catalogue{max-height:540px;overflow:auto;overscroll-behavior:contain}.concept-catalogue thead{position:sticky;top:0;z-index:1;background:#edf3f6}
@media(max-width:700px){.concept-columns{grid-template-columns:1fr;gap:5px}.concept-panel{padding:14px}.concept-filter{grid-template-columns:1fr 1fr}.concept-filter label:first-child{grid-column:1/-1}.concept-group-chips{max-height:155px;overflow:auto}.concept-catalogue table{min-width:700px}}
'''

JS = r'''
function conceptPanel(c,isBond=false){
 if(!c)return '<div class="concept-panel">概念依据待补。</div>';
 const safeLink=s=>/^https?:\/\//i.test(s.url||'')?`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>`:esc(s.title);
 const peers=(c.peers||[]).map(p=>`<div class="concept-peer"><b>${esc(p.name)}</b> · ${esc(p.concept)}<span>${esc(p.basis)} · 收盘涨跌 ${pct(p.r1)}${p.risk?' · '+esc(p.risk):''}</span><details><summary>为什么是同伴</summary><p>${esc(p.why)}</p></details></div>`).join('');
 return `<section class="concept-panel"><h4>${isBond?'正股概念怎样传到这只债':'概念归属 · 为什么这样分'}</h4><div class="concept-topline">${tag(c.primary)}${tag(c.status)}${tag(c.stage)}</div>${isBond?`<p class="concept-why"><b>${esc(c.inheritance)}</b></p>`:''}<div class="concept-columns"><div><b>归类依据</b><p class="concept-why">${esc(c.why)}</p><p class="small">业务底座：${esc(c.business_label)}</p>${c.trading?`<p class="concept-original">接口原分类：${esc(c.trading.broad_group)} → ${esc(c.trading.core)}<br>其他标签：${esc(c.trading.tags)}（标签清单不代表逐一兑现）</p><details><summary>展开 ${esc(c.trading.date)} 逐股题材原因</summary><p class="concept-evidence">${esc(c.trading.reason)}</p><p class="small muted">${esc(c.trading.source.route)} · ${esc(c.trading.source.fields)}</p></details>`:'<p class="small muted">本次当日涨停复盘未返回该股原因；产业关联可用于观察，不能写成已确认的当日上涨原因。</p>'}</div><div><b>兑现边界 / 反证</b><ul>${(c.boundaries||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul><b>同概念核验对象</b>${peers||'<p class="small muted">当前采集范围内未配齐；不按名称相似或涨幅接近凑同伴。</p>'}</div></div><p class="concept-next"><b>对明日的意义</b>　${esc(c.tomorrow)}</p>${isBond?`<p class="concept-next"><b>债端还要再过一关</b>　${esc(c.bond_readthrough)}</p>`:''}<details><summary>查看来源与资料时间（${(c.sources||[]).length}项）</summary><div class="concept-sources">${(c.sources||[]).map(s=>`<div>${safeLink(s)} · 发布 ${esc(s.date||'来源未标日期')} · 本页获知 ${esc((s.observed_at||'未记录').slice(0,19))}</div>`).join('')}</div></details></section>`;
}
function renderConceptCatalogue(){
 const q=$('#concept-search').value.trim().toLowerCase(),g=$('#concept-group').value,k=$('#concept-kind').value;
 const records=[...TP.stocks.map(s=>({kind:'stock',record:s})),...TP.bonds.map(b=>({kind:'bond',record:b}))].filter(({kind,record:r})=>
  (k==='all'||k===kind)&&(g==='all'||r.concept.group===g)&&(!q||[r.name,r.code,r.stock_name,r.concept.primary,r.concept.group,r.concept.business_label,r.concept.why,r.concept.trading?.reason].join(' ').toLowerCase().includes(q)));
 $('#concept-count').textContent=`当前显示 ${records.length} 项 · 同一产业归属不等于同日资金共振`;
 $('#concept-catalogue-body').innerHTML=records.map(({kind,record:r})=>{const c=r.concept;return `<tr><td><button data-concept-${kind}="${esc(r.code)}">${esc(r.name)}</button><div class="sub num">${esc(r.code)}</div><div class="sub">${kind==='bond'?'转债 → '+esc(r.stock_name):'股票'}</div></td><td>${tag(c.primary)}<div class="sub">业务：${esc(c.business_label)}</div><div class="sub">${esc(c.status)}</div></td><td><div class="reason-brief">${esc(c.review?.reason||c.correction?.reason||c.trading?.reason||c.why)}</div><div class="sub">边界：${esc(c.boundaries?.[0]||'资料待核')}</div></td><td>${esc(r.label)}<div class="sub">${esc(kind==='bond'?c.bond_readthrough:c.tomorrow)}</div></td></tr>`}).join('')||'<tr><td colspan="4">没有匹配结果，请清空关键词或切回全部概念。</td></tr>';
 document.querySelectorAll('[data-concept-group]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.conceptGroup===g)));
}
function initConcepts(){
 if(!$('#concept-group'))return;
 $('#concept-group').innerHTML='<option value="all">全部概念</option>'+TP.concept_groups.map(g=>`<option value="${esc(g.name)}">${esc(g.name)} · ${g.stocks.length}股 / ${g.bonds.length}债</option>`).join('');
 for(const id of ['concept-search','concept-group','concept-kind'])$('#'+id).addEventListener(id==='concept-search'?'input':'change',renderConceptCatalogue);
 $('#concept-map').addEventListener('click',ev=>{
  const group=ev.target.closest('[data-concept-group]');if(group){$('#concept-group').value=group.dataset.conceptGroup;renderConceptCatalogue();return}
  for(const kind of ['stock','bond']){const el=ev.target.closest(`[data-concept-${kind}]`);if(el){$('#plan-'+kind).value=el.dataset[kind==='stock'?'conceptStock':'conceptBond'];if(kind==='stock')stockDecision();else bondDecision();$('#'+kind+'-plan').scrollIntoView({behavior:'smooth'});return}}
 });
 renderConceptCatalogue();
}
'''


def render_catalogue(plan):
    e = lambda value: escape(str(value), quote=True)
    coverage = plan.get('concept_coverage', {})
    chips = ''.join(f'<button data-concept-group="{e(g["name"])}" aria-pressed="false">{e(g["name"])} · {len(g["stocks"])}股 / {len(g["bonds"])}债</button>'
                    for g in plan.get('concept_groups', []))
    return f'''<section class="section" id="concept-map"><div class="section-head"><div><h2>先说清炒什么，再讨论明日怎么做</h2><span class="small muted">主营业务 → 具体概念 → 关联路径与兑现边界 → 股票 / 转债应对</span></div></div><div class="panel"><div class="concept-stats"><span><b>{coverage.get('covered',0)}/{coverage.get('stocks',0)}</b> 只股票有归类依据</span><span><b>{coverage.get('bond_covered',0)}/{coverage.get('bonds',0)}</b> 只债已映射正股概念</span><span><b>{coverage.get('current_drivers',0)}</b> 只具有当日供应商题材解释</span></div><p class="small muted">当日题材来自开盘啦逐股原因；产业关联来自主营资料、公司报告和产品页。没有当日原因的品种作为潜在线索，不能据此认定已抱团。股票与对应债只算一个公司敞口。</p><div class="concept-group-chips"><button data-concept-group="all" aria-pressed="true">全部</button>{chips}</div><div class="concept-filter"><label>搜索名称、代码、概念或产品<input id="concept-search" placeholder="例如：机器人、PCB、硅、风语" type="search"></label><label>概念分组<select id="concept-group" aria-label="概念分组"></select></label><label>标的类型<select id="concept-kind" aria-label="标的类型"><option value="all">股票与转债</option><option value="stock">仅股票</option><option value="bond">仅转债</option></select></label></div><p id="concept-count" class="small muted" aria-live="polite"></p><details open><summary>逐个查看归类理由；点击名称打开完整明日预案</summary><div class="table-wrap concept-catalogue"><table><thead><tr><th>标的 / 正股</th><th>概念划分</th><th>为什么归入这里</th><th>明日定位</th></tr></thead><tbody id="concept-catalogue-body"></tbody></table></div></details></div></section>'''
