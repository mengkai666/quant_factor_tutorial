"""Decision-first panels for a dated crowding monitor; no live trade claims."""
from html import escape
from crowding_concept_view import CSS as CONCEPT_CSS, JS as CONCEPT_JS, render_catalogue


CSS = r'''
.tomorrow-top{margin-top:22px}.decision-board{background:#21354b;color:#edf4fa;border-radius:10px;overflow:hidden}.decision-lead{padding:26px 28px;border-bottom:1px solid #53667a}.decision-lead h2{font-size:29px;line-height:1.4;color:white}.decision-lead p{margin:0;color:#cfdfed}.decision-rows{display:grid;grid-template-columns:repeat(3,1fr)}.decision-rows>div{padding:22px 26px;border-right:1px solid #53667a}.decision-rows>div:last-child{border:0}.decision-rows b{display:block;color:#f2c780;margin-bottom:8px;font-size:15px}.decision-rows p{margin:0;font-size:13px}.scenario-switch{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0}.scenario-switch button{background:#fff;border:1px solid #93a8bc}.scenario-switch button[aria-pressed=true]{background:#245d8b;color:#fff;border-color:#245d8b}.scenario-now{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:20px;background:#dfeaf3;border-left:4px solid #245d8b;padding:20px}.scenario-now h3{margin:0 0 8px;font-size:15px}.scenario-now p{font-size:13px;margin:0}.anchor-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}.anchor-strip>div{background:#fff;border:1px solid #d3dee9;padding:14px;border-radius:6px;font-size:12px}.sector-memo{margin-top:20px}.sector-row{display:grid;grid-template-columns:180px 1fr 1fr;gap:22px;padding:22px 0;border-bottom:1px solid #d3dee9}.sector-row:last-child{border:0}.sector-row h3{margin:0 0 6px;font-size:20px}.sector-row p{font-size:13px;margin:7px 0}.sector-role{padding:9px 12px;background:#eaf1f7;border-radius:5px;font-size:12px}.sector-row .small{font-size:11px}.shortlist{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.shortlist button{font-size:12px;min-height:36px}.shortlist button[aria-pressed=true]{border:2px solid #245d8b;background:#e4edf5}.plan-controls{display:flex;flex-wrap:wrap;gap:14px;align-items:end}.plan-controls label{display:grid;gap:5px;font-size:12px}.plan-controls select{max-width:100%}.plan-controls label:first-child{flex:1;min-width:180px}.plan-controls label:first-child select{width:100%}.stock-decision{padding:24px 0 0}.decision-heading{display:flex;gap:18px;justify-content:space-between;align-items:baseline}.decision-heading h3{font-size:27px;margin:0}.decision-thesis{font-size:14px;margin:14px 0}.price-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.price-grid>div{border:1px solid #d3dee9;border-radius:6px;padding:11px 13px}.price-grid small{display:block;color:#62758b;font-size:11px}.price-grid b{display:block;font:21px Bahnschrift,Consolas,monospace;margin-top:5px}.action-lead{padding:17px 20px;border-left:4px solid #245d8b;background:#e6eff6;margin:18px 0;font-size:15px}.action-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}.action-box{border-top:2px solid #8ca7bf;padding-top:13px;font-size:13px}.action-box b{display:block;margin-bottom:7px;font-size:15px}.action-box p{margin:0}.action-box.negative{border-color:#b5314e}.open-branches{display:grid;grid-template-columns:repeat(3,1fr);gap:13px;margin:18px 0}.open-branches>div{background:#f2f6fa;padding:15px;font-size:12px;border-radius:6px}.open-branches b{display:block;margin-bottom:7px}.pending-conditions{padding:12px 0;display:grid;grid-template-columns:1fr 1fr;gap:9px}.pending-conditions div{font-size:12px;color:#3d5871}.pending-conditions div:before{content:'○ ';color:#91621b}.plan-risk{padding:13px 17px;background:#fbf0e4;border-left:3px solid #c49243;font-size:12px;margin:16px 0}.bond-classification{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.bond-classification span{font-size:12px}.schedule{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}.schedule>div{background:white;border:1px solid #d3dee9;padding:17px;border-radius:6px}.schedule b{font:17px Bahnschrift,Consolas,monospace;color:#245d8b;display:block;margin-bottom:12px}.schedule p{font-size:12px;margin:0}.risk-calc{display:grid;grid-template-columns:1fr 1fr;gap:24px}.risk-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}.risk-fields label{display:grid;gap:4px;font-size:12px}.risk-fields input{width:100%;min-width:0}.plan-detail-summary{font-size:12px;margin-top:10px}.plan-grid-legend{font-size:12px;color:#62758b;margin:10px 0}.plan-scope{font-size:12px;color:#62758b;margin:16px 0 0}.price-strip{height:10px;background:#cddbe7;border-radius:5px;overflow:hidden;margin:10px 0}.price-strip>span{display:block;height:100%;background:#245d8b}.bond-list-table button{white-space:nowrap;min-height:32px;font-size:12px}.bond-list-table td:last-child{min-width:160px}
.action-box p b{display:inline;font-size:inherit;margin:0}
@media(max-width:1000px){.sector-row{grid-template-columns:150px 1fr}.sector-row>div:last-child{grid-column:2}.schedule{grid-template-columns:repeat(3,1fr)}}
@media(max-width:720px){.decision-lead{padding:21px 18px}.decision-lead h2{font-size:24px}.decision-rows,.scenario-now,.anchor-strip,.sector-row,.action-grid,.open-branches,.risk-calc{grid-template-columns:1fr}.decision-rows>div{border-right:0;border-bottom:1px solid #53667a;padding:17px 18px}.sector-row>div:last-child{grid-column:auto}.sector-row{gap:10px}.scenario-now{padding:17px}.price-grid{grid-template-columns:repeat(2,1fr)}.price-grid b{font-size:19px}.schedule{grid-template-columns:1fr 1fr}.pending-conditions{grid-template-columns:1fr}.decision-heading{display:block}.decision-heading h3{font-size:23px}.plan-controls{align-items:stretch}.plan-controls label{width:100%}.decision-thesis{font-size:13px}.scenario-switch button{flex:1;font-size:12px}.risk-fields{grid-template-columns:1fr 1fr}}
'''


JS = r'''
const TP=D.tomorrow;
let planScenario=TP?.default_scenario||'weak';
const showPlanPrice=(label,value,digits=2)=>`<div><small>${esc(label)}</small><b>${fmt(value,digits)}</b></div>`;
function scenarioPlan(){
 if(!TP)return;let s=TP.scenarios.find(s=>s.id===planScenario);
 $('#scenario-readout').innerHTML=`<div><h3>盘中如何归类 · ${esc(s.title)}</h3><p>${esc(s.check)}</p></div><div><h3>股票偏持有</h3><p>${esc(s.stocks)}</p></div><div><h3>转债做日内</h3><p>${esc(s.bonds)}</p></div>`;
 document.querySelectorAll('[data-plan-scenario]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.planScenario===planScenario)));
 stockDecision();bondDecision();
}
function stockDecision(){
 if(!TP)return;const s=TP.stocks.find(x=>x.code===$('#plan-stock').value);if(!s)return;
 const p=s.structure,holding=$('#position-mode').value==='holding',scenario=TP.scenarios.find(x=>x.id===planScenario);
 let gate=!TP.ready?'同日关键证据不足，暂停新增。':!s.action_eligible?'该股存在结构、事件或关键证据约束，当前不列新增首选。':planScenario==='weak'?'走弱情景：已有仓偏持有，主信号出现可试探；缩小参与范围，不必等指数翻红。':'只等下方一个主触发，当前仍待发生；指数、同伴与收益风险比作为参考。';
 const trigger=TP.ready?s.primary_trigger:'同日关键证据不足，暂停新增。';
 const reference=p.ready?`<div class="price-grid">${showPlanPrice('前日收盘',p.close)}${showPlanPrice('前日低点 / 原仓观察',p.low)}${showPlanPrice('MA5 / 趋势承接',p.ma5)}${showPlanPrice('MA10 / 趋势结构',p.ma10)}${showPlanPrice('回踩带下沿',p.zone_low)}${showPlanPrice('回踩带上沿',p.zone_high)}${showPlanPrice('结构失效参考',p.stop_reference)}${showPlanPrice('最近历史压力',p.first_resistance)}</div><p class="plan-grid-legend">价格基于 ${esc(s.evidence_date)} 原始日线；明日若除权、停牌或规则变化需重算。回踩带是研究位置，达到价格本身不构成买点。</p>`:'';
 $('#stock-decision').innerHTML=`<div class="decision-heading"><h3>${esc(s.name)} <span class="small num">${esc(s.code.slice(2))}</span></h3><div>${tag(s.concept.primary)} ${tag(s.label,s.priority>=3)}</div></div><p class="decision-thesis">${esc(s.reasoning)}</p>
 <div class="action-lead"><b>${holding?'若已经持有':'若目前空仓'} · ${esc(scenario.title)}</b><p style="margin:8px 0 0">${esc(holding?s.holders:s.flat)}</p></div><div class="plan-risk">${esc(gate)}</div>
 <div class="action-grid"><div class="action-box" data-primary-trigger><b>一个主触发 · 新增 / 加仓</b><p>${esc(trigger)}</p><p class="small muted">${esc(s.add)}</p></div><div class="action-box negative" data-primary-exit><b>一个退出条件 · 可卖旧仓</b><p>${esc(s.primary_exit)}</p></div></div>
 <p class="plan-scope">${esc(s.execution_note)}</p><details class="plan-detail-summary"><summary>参考信息与持仓细节 · 不增加入场门槛</summary><p>${s.soft_factors.map(esc).join('；')}</p>${reference}${p.ready?`<p>参考收益风险比：<b class="num">${fmt(p.reference_rr)}</b> ${p.reference_rr==null?'（缺可用上方压力，不虚构目标）':''}；2:1只作比较，不强制达标。${esc(p.reference_rr_basis)}。</p>`:''}<p>${esc(s.invalidation)}</p><p><b>盈利管理：</b>${esc(s.take_profit)}</p><p><b>当前限制：</b>${esc(s.objections.join('；')||'无额外入场限制；信号可能失效，按退出线管理。')}</p><div class="open-branches">${s.open_cases.map(x=>`<div><b>${esc(x.case)}</b>${esc(x.action)}</div>`).join('')}</div></details>${conceptPanel(s.concept)}`;
 document.querySelectorAll('[data-plan-stock]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.planStock===s.code)));
}
function bondDecision(){
 if(!TP)return;const b=TP.bonds.find(x=>x.code===$('#plan-bond').value);if(!b){$('#bond-decision').innerHTML='<div class="empty">尚无转债证据。</div>';return}
 const p=b.structure,m=b.minute,scenario=TP.scenarios.find(x=>x.id===planScenario);
 const trigger=!TP.ready?'关键证据待补，暂停新增。':!b.eligible_for_confirmation?b.primary_trigger:!m.ready?'分钟证据待补，补齐后按债端主信号观察。':b.primary_trigger;
 const reference=p.ready?`<div class="price-grid">${showPlanPrice('前日收盘',p.close,3)}${showPlanPrice('前日高点 / 压力参考',p.high,3)}${showPlanPrice('前日低点 / 风险参考',p.low,3)}${showPlanPrice('前日尾盘低点',m.ready?m.late_low:null,3)}</div><div class="price-strip" title="收盘在前日高低区间中的位置"><span style="width:${(p.close_location??0)*100}%"></span></div>`:'';
 $('#bond-decision').innerHTML=`<div class="decision-heading"><h3>${esc(b.name)} <span class="small num">${esc(b.code)}</span></h3>${tag(b.label,b.tier>=3)}</div><p class="decision-thesis">${esc(b.reasoning)}</p><div class="bond-classification">${tag(b.concept.primary)}${tag(b.relation)}${tag('对应正股 '+b.stock_name)}${tag('溢价 '+fmt(b.premium)+'%',b.premium>=100)}${tag('日内计划')}</div>
 <div class="action-lead"><b>${esc(scenario.title)} · 转债应对</b><p style="margin:8px 0 0">${esc(!TP.ready?'关键证据待补，暂停新增。':b.eligible_for_confirmation?scenario.bonds:'本轮不进入常规日内池；'+b.blockers.join('；'))}</p></div>
 <div class="action-grid"><div class="action-box" data-primary-trigger><b>一个主触发 · 债端回踩</b><p>${esc(trigger)}</p></div><div class="action-box negative" data-primary-exit><b>一个退出条件 · 日内认错</b><p>${esc(b.primary_exit)}</p></div></div><p class="plan-scope">${esc(b.cutoff)}</p><details class="plan-detail-summary"><summary>参考信息与盈利管理 · 不增加入场门槛</summary><p>${b.soft_factors.map(esc).join('；')}</p>${reference}<p class="plan-grid-legend">${esc(b.levels_note)}</p>${m.ready?`<p class="small muted">前日5分钟覆盖${m.bars}根；尾盘变化${pct(m.late_change)}、尾盘成交量占比${fmt(m.late_volume_share)}%。不将5分钟典型价冒充逐笔VWAP。</p>`:`<p class="small muted">${esc(m.reason)}</p>`}<p>${esc(b.profit)}</p><p>${esc(b.cost_check)}</p></details><details><summary>条款与分组依据</summary><p class="small">${esc(b.terms_status||'待核验')}；最后交易日 ${esc(b.last_trading_day||'该表未列')}，到期日 ${esc(b.maturity||'待核验')}。开盘前核对公司公告。</p><p class="small">排序使用证据日的股债关系、结构与条款；前日大涨者先降级等换手，同组再比较溢价和成交额。分钟证据完整后，只等债端主触发；排序不代表盈利概率。</p></details>${conceptPanel(b.concept,true)}`;
 document.querySelectorAll('[data-plan-bond]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.planBond===b.code)));
}
function planRiskCalc(){
 const input=id=>{let raw=$('#'+id).value.trim();return raw===''?null:Number(raw)},e=input('risk-entry'),s=input('risk-stop'),t=input('risk-target'),cost=input('risk-cost');
 if(e==null||s==null||t==null||cost==null||![e,s,t,cost].every(Number.isFinite)||!(e>s&&s>0&&t>e&&cost>=0)){$('#risk-result').innerHTML='<p>填入实际拟成交价、风险位置、可解释的压力位置和预估往返成本。价格关系须为压力位 ＞ 拟成交价 ＞ 风险位置。</p>';return}
 const fee=e*cost/100,loss=e-s+fee,gain=t-e-fee,ratio=gain/loss;
 $('#risk-result').innerHTML=`<span class="small">假设成交后 · 含预估往返成本</span><div class="calc-price">${fmt(ratio)} <span class="small">收益 / 风险</span></div><p>每股或每张风险约 <b class="num">${fmt(loss,3)}</b> 元，参考空间 <b class="num">${fmt(gain,3)}</b> 元。</p><p>${gain<=0?'参考空间已被预估成本覆盖，应重新检查拟成交价与成本。':ratio>=2?'参考空间高于2:1，可用于比较候选；仍只按标的主信号执行。':'参考空间低于2:1，进攻倾向适当降低；不因这一数值单独否决主信号。'}不调整压力位来美化结果。</p><p class="small">这不是盈利预测。股票T+1、跳空与转债滑点可能使实际损失超过计算值。</p>`;
}
function initTomorrow(){
 if(!TP)return;
 $('#plan-stock').innerHTML=TP.stocks.map(s=>`<option value="${esc(s.code)}">${esc(s.name)} · ${esc(s.concept.primary)} · ${esc(s.label)}</option>`).join('');
 $('#plan-bond').innerHTML=TP.bonds.map(b=>`<option value="${esc(b.code)}">${esc(b.name)} · ${esc(b.concept.primary)} · ${esc(b.label)}</option>`).join('');
 document.querySelectorAll('[data-plan-stock]').forEach(b=>b.addEventListener('click',()=>{$('#plan-stock').value=b.dataset.planStock;stockDecision();$('#stock-plan').scrollIntoView({behavior:'smooth'})}));
 document.querySelectorAll('[data-plan-bond]').forEach(b=>b.addEventListener('click',()=>{$('#plan-bond').value=b.dataset.planBond;bondDecision();$('#bond-plan').scrollIntoView({behavior:'smooth'})}));
 document.querySelectorAll('[data-plan-scenario]').forEach(b=>b.addEventListener('click',()=>{planScenario=b.dataset.planScenario;scenarioPlan()}));
 for(const id of ['plan-stock','position-mode'])$('#'+id).addEventListener('change',stockDecision);
 $('#plan-bond').addEventListener('change',bondDecision);
 for(const id of ['risk-entry','risk-stop','risk-target','risk-cost'])$('#'+id).addEventListener('input',planRiskCalc);
 initConcepts();scenarioPlan();planRiskCalc();
}
initTomorrow();
'''


CSS += CONCEPT_CSS
JS = CONCEPT_JS + JS

def render_plan(plan):
    from crowding_decision_view import render_decision
    if not plan:
        return ''
    e = lambda value: escape(str(value if value is not None else '待补'), quote=True)
    f = lambda value: '待补' if value is None else f'{value:.2f}'
    summary = ''.join(f'<div><b>{e(r["label"])}</b><p>{e(r["text"])}</p></div>' for r in plan['summary_rows'])
    switches = ''.join(f'<button data-plan-scenario="{e(s["id"])}" aria-pressed="false">{e(s["title"])}</button>' for s in plan['scenarios'])
    anchors = ''.join(f'<div><b>{e(i["name"])}</b><br>前日低点 <span class="num">{f(i["low"])}</span> · 收盘 <span class="num">{f(i["close"])}</span><br>先看是否守低，再看能否收回收盘价</div>' for i in plan['indices'])
    sector_rows = []
    for s in plan['sectors']:
        core, peer, elastic = s['core'], s['companion'], s['elasticity']
        role = f'辨识度观察：{e(core["name"])}（{e(core["height_text"])}）<br>成交额同伴：{e(peer["name"] if peer else None)}'
        if elastic:
            role += f'<br>弹性观察：{e(elastic["name"])}'
        buttons = ''.join(f'<button data-plan-stock="{e(m["code"])}">看{e(m["name"].strip())}预案 →</button>' for m in (core, peer) if m and any(x['code'] == m['code'] for x in plan['stocks']))
        sector_type = s.get("sector_type") or ""
        breadth_note = (f'<br>全板块上涨 {s["sector_up_ratio_pct"]}%（均幅 {s.get("sector_avg_pct", 0):+.2f}% / 样本{s.get("sector_member_count")}只）'
                        if s.get("sector_up_ratio_pct") is not None else '')
        max_h_note = f' · 最高{s["max_height"]}板' if s.get("max_height") else ''
        sector_rows.append(f'<article class="sector-row"><div><h3>{e(s["name"])}</h3><span class="tag">{e("优先核验" if s["priority"] == 1 else "次序观察" if s["priority"] == 2 else "单列不追")}</span>' + (f' <span class="tag">{e(sector_type)}</span>' if sector_type else '') + f'<p>{e(s["stage"])}</p><p class="small muted">{s["count"]}只涨停样本 · 其中{s["continuation_count"]}只连板{e(max_h_note)} · {s["risk_count"]}只有风险提示<br>同日行情覆盖{s["covered"]}/{s["count"]}{breadth_note}</p></div><div><p><b>概念依据</b>　{e(s.get("concept_basis", "依据待补"))}</p><p class="small muted">{e(s.get("concept_boundary", ""))}</p><p><b>为什么看它</b>　{e(s["thesis"])}</p><div class="sector-role">{role}</div><p>{e(s["action"])}</p><div class="shortlist">{buttons}</div></div><div><p><b>升级条件</b>　{e(s["upgrade"])}</p><p class="risk"><b>撤销条件</b>　{e(s["failure"])}</p><p>{e(s["rotation"])}</p><p class="small muted">{e(s["scope"])}</p></div></article>')
    top_sectors = ''.join(sector_rows[:5])
    rest_sectors = f'<details><summary>展开其他{len(sector_rows)-5}个方向的预案</summary>{"".join(sector_rows[5:])}</details>' if len(sector_rows) > 5 else ''
    focus = set(plan['focus_codes'])
    stock_buttons = ''.join(f'<button data-plan-stock="{e(s["code"])}" aria-pressed="false">{e(s["name"])} · {e(s["label"])}</button>' for s in plan['stocks'] if s['code'] in focus)
    bond_buttons = ''.join(f'<button data-plan-bond="{e(b["code"])}" aria-pressed="false">{e(b["name"])} · {e(b["relation"])}</button>' for b in plan['bonds'][:6])
    bond_rows = ''.join(f'<tr><td><button data-plan-bond="{e(b["code"])}">{e(b["name"])}</button></td><td>{e(b["stock_name"])}<div class="concept-summary"><b>{e(b["concept"]["primary"])}</b><br>{e(b["concept"].get("review",{}).get("reason") if b["concept"].get("review") else b["concept"]["why"])}</div></td><td>{e(b["relation"])}<div class="sub">{e(b.get("resonance_level") or "")}</div></td><td class="num">{f(b["premium"])}%<div class="sub">余额 {f(b.get("remaining_issue_yi"))}亿</div></td><td>{e(b["label"])}<div class="sub">{e(b.get("redemption_countdown") or "待核公告")}</div><div class="sub">{e("；".join(b["blockers"]))}</div></td></tr>' for b in plan['bonds'])
    timeline = ''.join(f'<div><b>{e(t["time"])}</b><p>{e(t["task"])}</p></div>' for t in plan['timeline'])
    risk_notes = ''.join(f'<li>{e(n)}</li>' for n in plan['risk_notes'])
    sources = ' · '.join(f'<a href="{e(s["url"])}" target="_blank" rel="noopener">{e(s["title"])}</a>' for s in plan['sources'])
    return f'''
<section id="tomorrow-plan" class="tomorrow-top"><div class="decision-board"><div class="decision-lead"><div class="small" style="color:#b5ccdf;margin-bottom:10px">收盘证据 {e(plan['report_date'])} → 交易日预案 {e(plan['target_date'])} · {e(plan['profile'])}</div><h2>{e(plan['headline'])}</h2><p>{e(plan['conclusion'])}</p></div><div class="decision-rows">{summary}</div></div>
{render_decision(plan.get('decision'))}
<div class="scenario-switch" aria-label="手动选择明日假设情景">{switches}</div><p class="small muted">切换的是假设应对，不是实时行情判断；开盘后按下面的条件自行归类。当前默认情景来自盘后证据。</p><div id="scenario-readout" class="scenario-now" aria-live="polite"></div><div class="anchor-strip">{anchors}</div></section>
{render_catalogue(plan)}
<section class="section" id="sector-plan"><div class="section-head"><div><h2>板块先排顺序，再写撤销条件</h2><span class="small muted">当前证据能支持什么，以及明天必须补上什么</span></div><p>按细分概念重组当日样本，剔除ST与事件分类后，按广度与连续梯队排序；没有把涨停样本当全板块资金流。</p></div><div class="panel sector-memo">{top_sectors}{rest_sectors}</div></section>
<section class="section" id="stock-plan"><div class="section-head"><div><h2>股票：已有仓怎么拿，空仓在哪等</h2><span class="small muted">持有优先；重点股提供具体价格结构、高低开分支、加减仓和退出逻辑</span></div></div><div class="shortlist">{stock_buttons}</div><div class="panel"><div class="plan-controls"><label>选择股票<select id="plan-stock" aria-label="选择股票"></select></label><label>按哪种情况阅读<select id="position-mode"><option value="holding">若已有可卖持仓</option><option value="flat">若目前空仓</option></select></label></div><div id="stock-decision" class="stock-decision" aria-live="polite"></div></div></section>
<section class="section" id="bond-plan"><div class="section-head"><div><h2>转债：只做有退出方案的日内交易</h2><span class="small muted">先分清股债共振、股强债弱、独立情绪与同步走弱</span></div><p>高溢价、正股异动和条款风险先降级；具体入场锚点由明日分时产生。</p></div><div class="shortlist">{bond_buttons}</div><div class="panel"><div class="plan-controls"><label>选择转债<select id="plan-bond" aria-label="选择转债"></select></label></div><div id="bond-decision" class="stock-decision" aria-live="polite"></div></div><details class="panel" style="margin-top:15px"><summary>全部转债排序与降级原因（{len(plan['bonds'])}只）</summary><div class="table-wrap bond-list-table" style="margin-top:15px"><table><thead><tr><th>转债预案</th><th>正股</th><th>当日关系</th><th>转股溢价</th><th>明日定位</th></tr></thead><tbody>{bond_rows}</tbody></table></div></details></section>
<section class="section" id="session-plan"><div class="section-head"><h2>明日按时间执行核验</h2><p>没有触发也算执行计划；条件已失效就撤销。</p></div><div class="schedule">{timeline}</div></section>
<section class="section" id="risk-plan"><div class="section-head"><h2>空间与成本参考 · 不设固定2:1门槛</h2><p>股票和对应转债合并计入同一风险敞口；未读取持仓，不替你设仓位。</p></div><div class="panel risk-calc"><div class="risk-fields"><label>拟成交价<input id="risk-entry" type="number" min="0" step="0.001" inputmode="decimal" placeholder="实际拟成交价"></label><label>结构风险位置<input id="risk-stop" type="number" min="0" step="0.001" inputmode="decimal" placeholder="不能为放大仓位任意缩窄"></label><label>有依据的压力位置<input id="risk-target" type="number" min="0" step="0.001" inputmode="decimal" placeholder="缺历史依据可留空"></label><label>预估往返成本＋滑点（%）<input id="risk-cost" type="number" min="0" step="0.01" inputmode="decimal" placeholder="按实际费率与盘口填写"></label></div><div id="risk-result" class="calc-readout" aria-live="polite"></div></div><details style="margin-top:15px"><summary>参数、适用边界与交易规则</summary><ul class="small">{risk_notes}</ul><p class="small">{sources}</p><p class="small">数据与未来触发分开记录；预案不自动下单。每只标的只设一个主触发和一个退出条件，指数、同伴、收益风险比为参考。VWAP和单根5分钟确认需明日行情，当前均待发生。</p></details></section>
'''
