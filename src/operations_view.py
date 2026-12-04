"""Portable status page shared by local HTTP, static hosting and app assets."""
from pathlib import Path

from runtime_state import atomic_text


PAGE = r'''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>运行与数据状态 · 量化投研</title>
<link rel="icon" href="data:,">
<style>
:root{color-scheme:dark;--bg:#0d1117;--panel:#161b22;--soft:#1c232d;--line:#30363d;--ink:#e6edf3;--muted:#8b949e;--accent:#58a6ff;--red:#f85149;--amber:#d29922;--green:#3fb950}
:root[data-theme="light"]{color-scheme:light;--bg:#f5f7fa;--panel:#fff;--soft:#edf1f6;--line:#cdd6e0;--ink:#182333;--muted:#576576;--accent:#075eae;--red:#b92b2b;--amber:#85610e;--green:#197c3b}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.65 "Segoe UI","Microsoft YaHei",sans-serif}main{max-width:1220px;margin:auto;padding:28px 24px 48px}a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}button{font:inherit;cursor:pointer;color:var(--ink);background:var(--soft);border:1px solid var(--line);border-radius:7px;padding:8px 14px}button:disabled{cursor:default;opacity:.55}button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:4px}nav,.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}nav{justify-content:space-between;padding-bottom:24px;border-bottom:1px solid var(--line)}h1{font:650 30px/1.3 "Microsoft YaHei UI","Segoe UI",sans-serif;margin:26px 0 8px;letter-spacing:.02em}h2{font-size:17px;margin:0}h3{font-size:14px;margin:0 0 4px}p{margin:6px 0}.muted,small{color:var(--muted)}.mono,time{font-family:Consolas,"SFMono-Regular",monospace;font-variant-numeric:tabular-nums}.badge{font-size:12px;border:1px solid var(--line);padding:3px 9px;border-radius:5px;white-space:nowrap}.error,.failed,.interrupted{color:var(--red)}.warning,.date_mismatch,.unknown,.unavailable{color:var(--amber)}.passed,.available,.succeeded,.resolved{color:var(--green)}.info,.running{color:var(--accent)}.headline{justify-content:space-between;align-items:flex-end;margin-bottom:24px}.dates{display:grid;grid-template-columns:repeat(4,1fr);background:var(--panel);border:1px solid var(--line);border-top:3px solid var(--accent);border-radius:10px;margin:20px 0 8px}.date{padding:19px 22px;min-width:0}.date+.date{border-left:1px solid var(--line)}.date strong{display:block;font:600 21px/1.7 Consolas,monospace;white-space:nowrap}.grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:18px;margin-top:22px}.panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:20px;min-width:0}.panel-head{justify-content:space-between;margin-bottom:16px}.wide{grid-column:1/-1}.alerts{display:grid;gap:10px}.alert{padding:12px 14px;background:var(--soft);border-radius:6px;border-left:3px solid var(--amber)}.alert.error{border-left-color:var(--red)}.alert.resolved{border-left-color:var(--green)}.alert p{color:var(--muted);font-size:13px;overflow-wrap:anywhere}.tabs{display:flex;gap:6px}.tabs button{font-size:12px;padding:5px 10px}.tabs button[aria-pressed="true"]{border-color:var(--accent);color:var(--accent)}.table-wrap{overflow:auto;max-height:430px}table{width:100%;border-collapse:collapse;text-align:left;font-size:13px}th{font-weight:500;color:var(--muted);background:var(--panel);position:sticky;top:0}td,th{border-bottom:1px solid var(--line);padding:9px 8px}td{overflow-wrap:anywhere}.steps{display:flex;gap:12px;flex-wrap:wrap;margin-top:16px}.step{padding:10px 14px;border:1px solid var(--line);border-radius:6px;flex:1;min-width:170px}.step span{display:block;color:var(--muted);font-size:12px;margin-top:5px}.primary{background:var(--accent);color:var(--bg);border-color:var(--accent);font-weight:600}.empty{padding:20px 0;color:var(--muted)}.reports a{display:block;border:1px solid var(--line);border-radius:6px;padding:12px;flex:1;min-width:150px}.reports small{display:block}.foot{margin-top:24px;border-top:1px solid var(--line);padding-top:14px;font-size:12px}#feedback{min-height:24px;color:var(--amber)}details summary{cursor:pointer;font-weight:600}details .table-wrap{margin-top:14px}
.evidence-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin:16px 0}.evidence-card{border:1px solid var(--line);border-radius:7px;padding:16px;min-width:0}.evidence-card .row{justify-content:space-between;align-items:flex-start}.evidence-card p,.evidence-card li{font-size:13px;overflow-wrap:anywhere}.evidence-card ul{padding-left:20px;margin:8px 0}.evidence-card details{border-top:1px solid var(--line);padding-top:10px;margin-top:12px}.evidence-card summary{font-size:12px;color:var(--muted)}.evidence-card code{display:block;font:12px/1.6 Consolas,monospace;overflow-wrap:anywhere;color:var(--muted)}.evidence-next{border-left:2px solid var(--accent);padding-left:10px;margin-top:12px!important}.evidence-note{padding:12px 14px;background:var(--soft);border-radius:6px}.text-scenarios{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.text-scenarios span{border:1px dashed var(--line);border-radius:5px;padding:6px 10px;font-size:12px}.validated{color:var(--green)}.missing,.invalid,.rules_changed,.expired,.not_yet_effective,.not_passed,.unbound{color:var(--amber)}
@media(max-width:740px){main{padding:18px 14px 32px}h1{font-size:25px}.grid{grid-template-columns:1fr}.dates{grid-template-columns:1fr 1fr}.date{padding:14px}.date strong{font-size:18px}.date:nth-child(3){border-left:0;border-top:1px solid var(--line)}.date:nth-child(4){border-top:1px solid var(--line)}.panel{padding:16px}.headline{gap:16px}.panel-head{align-items:flex-start}.mono{overflow-wrap:anywhere}}
</style></head><body><main>
<nav><a href="index.html">← 返回量化投研终端</a><div class="row"><span id="channel" class="badge">正在读取状态</span><button id="theme" type="button">切换外观</button></div></nav>
<div class="row headline"><div><h1>运行与数据状态</h1><p class="muted">核对数据日期，跟踪更新进度，查看异常与恢复记录。</p></div><button id="reload" type="button">重新读取状态</button></div>
<div id="feedback" role="status" aria-live="polite"></div>
<div class="dates" aria-label="数据日期核对">
<div class="date"><small>行情交易日</small><strong id="market-date">—</strong></div>
<div class="date"><small>预案基准日</small><strong id="report-date">—</strong></div>
<div class="date"><small>预案目标日</small><strong id="target-date">—</strong></div>
<div class="date"><small>质量检查日期</small><strong id="quality-date">—</strong></div></div>
<p class="muted"><span id="quality" class="badge">待核验</span> <span id="generated">尚未取得生成时间</span></p>
<p id="date-note" class="muted"></p>
<div class="grid">
<section class="panel wide"><div class="row panel-head"><div><h2>更新任务</h2><p id="job-name" class="muted">尚无运行记录</p></div><div class="row"><span id="job-status" class="badge">未运行</span><button id="refresh" class="primary" type="button" disabled>更新数据</button></div></div><p id="job-message" class="muted"></p><div id="steps" class="steps"></div><small id="refresh-note">本地服务连接后可以更新数据；静态页面展示导出时的记录。</small></section>
<section id="strategy-evidence" class="panel wide"><div class="row panel-head"><div><h2>策略规则与验证证据</h2><p id="evidence-count" class="muted">正在读取策略记录</p></div><span id="audit-state" class="badge">待核验</span></div><p id="evidence-note" class="muted"></p><div id="evidence-empty" class="evidence-note" hidden></div><div id="evidence-cards" class="evidence-grid"></div><div id="text-scenarios"></div><details><summary>验证要求与补齐方式</summary><p id="evidence-requirements" class="muted"></p><p id="evidence-next" class="muted"></p></details></section>
<section class="panel"><div class="row panel-head"><h2>异常记录 <span id="alert-count" class="muted"></span></h2><div class="tabs"><button id="active-tab" aria-pressed="true" type="button">当前</button><button id="history-tab" aria-pressed="false" type="button">历史</button></div></div><div id="alerts" class="alerts"></div></section>
<section class="panel"><div class="row panel-head"><h2>各模块实际来源</h2><span id="source-count" class="muted"></span></div><div class="table-wrap"><table><thead><tr><th>模块</th><th>实际来源</th><th>状态</th></tr></thead><tbody id="sources"></tbody></table></div><small>“可用”仅表示本次数据包包含该来源信息。</small></section>
<section class="panel wide"><div class="row panel-head"><h2>报告入口</h2><span class="muted">最近一期可读报告</span></div><div id="reports" class="row reports"></div></section>
<section class="panel wide"><details><summary id="focus-title">关注池与观察条件</summary><p class="muted">沿用现有报告中的观察条件；完整推演请打开交易预案。</p><div class="table-wrap"><table><thead><tr><th>股票</th><th>板块 / 池类型</th><th>观察条件</th><th>失效 / 防守条件</th></tr></thead><tbody id="focus"></tbody></table></div></details></section>
</div><div class="foot muted"><span id="snapshot-time"></span> <span id="snapshot-id" class="mono"></span></div>
</main><script src="operations-data.js"></script><script>
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const names = {passed:'检查通过',failed:'未通过',date_mismatch:'日期不一致',unknown:'待核验',unavailable:'缺失',available:'可用',idle:'尚未运行',running:'执行中',succeeded:'已完成',interrupted:'已中断',opened:'发现',changed:'变更',resolved:'已恢复'};
  let snapshot = null, live = false, history = false, timer = null, loading = false;
  const text = (id, value) => { $(id).textContent = value || '—'; };
  const node = (tag, content, className) => { const n=document.createElement(tag); if(content!=null)n.textContent=content; if(className)n.className=className; return n; };
  function badge(id, status){text(id, names[status] || '待核验'); $(id).className='badge '+(Object.hasOwn(names,status)?status:'unknown');}
  function renderAlerts(){
    const list=history?snapshot.alerts.history:snapshot.alerts.active, box=$('alerts');box.replaceChildren();
    text('alert-count',snapshot.alerts.active.length?'· '+snapshot.alerts.active.length+' 项':'· 无异常');
    $('active-tab').setAttribute('aria-pressed',String(!history));$('history-tab').setAttribute('aria-pressed',String(history));
    if(!list.length){box.append(node('p',history?'暂无异常变化记录。':'当前没有已检测到的异常。','empty'));return;}
    list.forEach(item=>{const a=node('article',null,'alert '+(item.state==='resolved'?'resolved':item.severity));a.append(node('h3',(history?'['+(names[item.state]||item.state)+'] ':'')+item.title),node('p',item.detail));if(history)a.append(node('small',item.observed_at));box.append(a);});
  }
  function renderEvidence(e){
    const cards=$('evidence-cards'),prose=$('text-scenarios'),empty=$('evidence-empty');cards.replaceChildren();prose.replaceChildren();
    if(!e){text('evidence-count','当前快照未包含策略证据');text('audit-state','待补充');$('audit-state').className='badge warning';['evidence-note','evidence-requirements','evidence-next'].forEach(id=>$(id).textContent='');empty.hidden=false;empty.textContent='重新导出状态快照后可查看策略证据。';return;}
    text('audit-state',e.audit.label);$('audit-state').className='badge '+(e.audit.status==='loaded'?'info':'warning');
    const fileNames={loaded:'已读取',missing:'缺失',invalid:'无法读取'};
    text('evidence-count',e.summary.total+' 项审计策略 · '+e.summary.validated+' 项证据核验通过 · 验证文件'+(fileNames[e.validation_file_status]||'待核验'));
    text('evidence-note',e.note);empty.hidden=e.items.length>0;empty.textContent=e.audit.label+'。'+e.next_step;
    const permissionNames={permitted:'原预案记录：已允许条件计划',not_permitted:'原预案记录：未允许条件计划',unknown:'原预案许可：未留存可核对记录'};
    e.items.forEach(s=>{
      const card=node('article',null,'evidence-card'),head=node('div',null,'row');head.append(node('h3',s.title),node('span',s.label,'badge '+s.status));card.append(head);
      card.append(node('p',s.purpose==='research'?'观察 / 防守分支':'条件策略','muted'),node('p',permissionNames[s.published_plan_state]||permissionNames.unknown,'muted'));
      const v=s.validation;
      if(v){card.append(node('p','有效期 '+(v.valid_from||'未知')+' → '+(v.valid_until||'未知'),'mono'),node('p','有效样本 '+v.sample_size+' / 声明 '+(v.declared_sample_size??'未知')+' · 评估 '+(v.evaluated_at||'未知'),'muted'));}
      if(s.reasons.length){const list=node('ul');s.reasons.forEach(reason=>list.append(node('li',reason)));card.append(list);}
      card.append(node('p',s.next_step,'evidence-next'));
      const detail=node('details');detail.append(node('summary','核对规则版本与证据'));
      [['策略',s.strategy_id],['规则版本',s.rule_version],['当前规则指纹',s.rule_fingerprint],['证据规则指纹',s.evidence_fingerprint]].forEach(([key,value])=>{detail.append(node('p',key,'muted'),node('code',value||'未留存'));});
      if(v)detail.append(node('p','验证来源：'+(v.source_provided?'已提供':'缺失')+' · 证据引用：'+(v.evidence_ref_provided?'已提供':'缺失')+'。详细研究记录请在本地核对。','muted'));
      card.append(detail);cards.append(card);
    });
    if(e.text_scenarios.length){prose.append(node('p','移动端文字场景 · 尚未与审计策略逐条绑定','muted'));const list=node('div',null,'text-scenarios');e.text_scenarios.forEach(s=>list.append(node('span',s.title+' · '+s.label)));prose.append(list);}
    const r=e.requirements;text('evidence-requirements','至少 '+r.min_unique_samples+' 个独立样本外样本；逐项核对规则、费用、结果成熟时间及有效期。样本数量本身不代表策略有效。');text('evidence-next',e.next_step);
  }
  function render(data){
    snapshot=data;const m=data.meta;
    text('market-date',m.market_date);text('report-date',m.report_date);text('target-date',m.target_date);text('quality-date',data.quality.checked_date);
    badge('quality',data.quality.status);text('generated','数据包生成于 '+(m.generated_at||'未知'));text('date-note',m.date_note);
    text('channel',live?'本地服务已连接':'静态快照');text('snapshot-time','状态采集于 '+data.observed_at);text('snapshot-id','· '+data.snapshot_id);
    const j=data.job;badge('job-status',j.status);text('job-name',j.name||'尚无运行记录');text('job-message',j.message||[j.started_at&&('开始 '+j.started_at),j.finished_at&&('结束 '+j.finished_at)].filter(Boolean).join(' / '));
    $('steps').replaceChildren();(j.steps||[]).forEach(s=>{const a=node('div',s.name,'step');a.append(node('span',names[s.status]||s.status,s.status));$('steps').append(a);});
    $('refresh').disabled=!live||j.status==='running';$('refresh').textContent=live&&j.status==='running'?'更新进行中':'更新数据';
    text('refresh-note',live?'数据更新在后台执行；重复请求会复用当前任务。':'当前为导出快照；连接本地服务后可查看实时任务并更新数据。');
    renderAlerts();renderEvidence(data.strategy_evidence);$('sources').replaceChildren();
    data.sources.forEach(s=>{const row=node('tr');row.append(node('td',s.label),node('td',s.source||'—'),node('td',names[s.status],s.status));$('sources').append(row);});
    if(!data.sources.length){const row=node('tr'),cell=node('td','尚无模块来源信息');cell.colSpan=3;row.append(cell);$('sources').append(row);}
    text('source-count',data.sources.filter(s=>s.status==='available').length+' / '+data.sources.length+' 可用');
    $('reports').replaceChildren();data.reports.forEach(r=>{const a=node(r.url?'a':'span',r.label);if(r.url)a.href=r.url;a.append(node('small',r.date||'尚未生成'));$('reports').append(a);});
    text('focus-title','关注池与观察条件 · '+data.focus_pool.length+' 只');$('focus').replaceChildren();data.focus_pool.forEach(s=>{const row=node('tr');row.append(node('td',(s.name||'')+' '+(s.code||'')),node('td',(s.sector||'—')+' / '+(s.pool_type||'—')),node('td',s.entry_rule||'未提供'),node('td',s.defense_rule||'未提供'));$('focus').append(row);});
  }
  async function get(url){const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),3000);try{const r=await fetch(url,{cache:'no-store',signal:controller.signal});if(!r.ok)throw Error('HTTP '+r.status);const d=await r.json();if(d.schema_version!=='operations/v1')throw Error('状态格式不匹配');return d;}finally{clearTimeout(timeout);}}
  async function load(){
    if(loading)return;loading=true;clearTimeout(timer);$('reload').disabled=true;
    try{
      let data=null;live=false;
      if(location.protocol!=='file:'){try{data=await get('/api/operations/latest');live=true;}catch(_){} if(!data){try{data=await get('operations.json');}catch(_){}}}
      data=data||window.__OPERATIONS__;
      if(data){render(data);text('feedback',live?'状态已连接本地服务。':'当前显示导出快照，任务状态与异常记录以采集时间为准。');$('feedback').style.color=live?'var(--muted)':'var(--amber)';}
      else{text('feedback','尚无状态快照。请运行 python tools/export_operations.py 后重新打开。');text('channel','尚无快照');$('refresh').disabled=true;}
    }catch(_){text('feedback','状态文件无法读取，请重新导出后再试。');$('refresh').disabled=true;}
    finally{loading=false;$('reload').disabled=false;if(live)timer=setTimeout(load,snapshot&&snapshot.job.status==='running'?1500:30000);}
  }
  $('refresh').onclick=async()=>{if(!live)return;$('refresh').disabled=true;try{const r=await fetch('/api/refresh',{method:'POST'});if(!r.ok)throw Error('HTTP '+r.status);await r.json();await load();}catch(_){text('feedback','更新请求未能确认，请重新读取任务状态后再试。');$('refresh').disabled=false;}};
  $('reload').onclick=load;$('active-tab').onclick=()=>{history=false;if(snapshot)renderAlerts();};$('history-tab').onclick=()=>{history=true;if(snapshot)renderAlerts();};
  try{document.documentElement.dataset.theme=localStorage.getItem('operations-theme')||'dark';}catch(_){}
  $('theme').onclick=()=>{const theme=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=theme;try{localStorage.setItem('operations-theme',theme);}catch(_){}};
  load();
})();
</script></body></html>'''


def install_operations_page(directory: Path) -> None:
    atomic_text(directory / "operations.html", PAGE)
    index = directory / "index.html"
    if not index.exists():
        return
    content = index.read_text(encoding="utf-8")
    if 'id="operations-link"' in content:
        return
    marker = "<!-- 当前状态 -->"
    link = '<a id="operations-link" href="operations.html" style="display:block;padding:12px 0;color:var(--sky);">运行与数据状态 →</a>'
    if marker in content:
        atomic_text(index, content.replace(marker, marker + "\n      " + link, 1))
