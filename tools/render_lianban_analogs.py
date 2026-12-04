"""Standalone chart and evidence report; no CDN or market connection on opening."""
from __future__ import annotations
import argparse
from html import escape
import json
from pathlib import Path
import re
import markdown

def read(p):return json.loads(p.read_text(encoding='utf-8'))
def pct(x):return '—' if x is None else f'{x:+.2f}%'
def table(head,rows):
    return '\n|'+'|'.join(head)+'|\n|'+'|'.join(['---']*len(head))+'|\n'+''.join('|'+ '|'.join(str(v).replace('|','／').replace('\n',' ') for v in r)+'|\n' for r in rows)+'\n'

CSS=r'''
:root{--ink:#162b43;--muted:#52687d;--blue:#205ddd;--teal:#087e80;--red:#c23c51;--green:#168166;--line:#d4dfec;--bg:#f3f6fa;--paper:#fff;--soft:#e9eff8}*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:90px}body{margin:0;color:var(--ink);background:var(--bg);font:16px/1.8 "Microsoft YaHei",sans-serif}.wrap{max-width:1220px;padding:28px 30px 64px;margin:auto}header{background:#132d4c;color:white}.hero{max-width:1220px;margin:auto;padding:42px 30px 35px;display:grid;grid-template-columns:1.6fr 1fr;gap:45px}.eyebrow{font-size:13px;letter-spacing:2px;color:#9ed4de}h1{font:700 clamp(30px,4vw,46px)/1.35 "DengXian","Microsoft YaHei",sans-serif;letter-spacing:-1px;margin:14px 0 18px}.intro{font-size:18px;color:#d2dfef;max-width:760px}.hero aside{align-self:center;border-left:2px solid #779cb7;padding-left:25px}.hero b{font-size:28px;display:block;color:#fff}.hero aside p{margin:13px 0;font-size:13px;color:#bdcfe1}.stamp{font-size:12px;color:#abc3da;line-height:1.8}.nav{position:sticky;top:0;z-index:5;display:flex;gap:10px 23px;flex-wrap:wrap;padding:13px 0;background:var(--bg);border-bottom:1px solid var(--line)}a{color:var(--blue);text-underline-offset:3px}.nav a{font-size:14px;text-decoration:none;font-weight:600}h2{font-size:28px;line-height:1.45;margin:44px 0 18px;border-top:2px solid var(--ink);padding-top:24px}h3{font-size:21px;line-height:1.5;margin:24px 0 12px}p{margin:12px 0}small,.muted,.note{color:var(--muted);font-size:13px}.notice{border-left:4px solid var(--blue);background:var(--soft);padding:14px 20px;margin:22px 0}.notice p{margin:4px 0}.notice.warn{border-color:var(--red)}.two{display:grid;grid-template-columns:1fr 1fr;gap:22px}.box,.watchcard{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:23px;min-width:0}.box h3{margin-top:6px}.stageflow{display:flex;gap:8px;flex-wrap:wrap;margin:20px 0}.stageflow div{flex:1 1 150px;background:var(--paper);border-top:3px solid var(--teal);padding:14px}.stageflow b{display:block}.stageflow span{font-size:13px;color:var(--muted)}.filters{display:flex;gap:12px 18px;align-items:end;flex-wrap:wrap;margin:14px 0}label{font-size:13px;display:grid;gap:6px;color:var(--muted)}select,input,button{font:14px "Microsoft YaHei",sans-serif;padding:10px 12px;border:1px solid #8c9fb5;border-radius:5px;min-height:42px;background:#fff;color:var(--ink);max-width:100%}button{cursor:pointer}button:hover{background:var(--soft)}button.active{background:var(--ink);color:white}.quick{display:flex;gap:8px;flex-wrap:wrap}.quick button{padding:7px 11px;font-size:12px;min-height:36px}.chartbox{border:1px solid var(--line);background:#fff;padding:20px;border-radius:10px;min-width:0}.chartbox svg{display:block;width:100%;height:auto}.chartscroll{overflow-x:auto}.readout{background:var(--soft);font:14px/1.8 Consolas,"Microsoft YaHei",sans-serif;padding:10px 14px;min-height:70px}.chartbox input[type=range]{width:100%;padding:0;min-height:30px;accent-color:var(--blue)}.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:12px}.legend span::before{content:'—';font-weight:bold;font-size:18px;margin-right:5px}.legend .red{color:var(--red)}.legend .green{color:var(--green)}.legend .blue{color:var(--blue)}.legend .orange{color:#bc7a14}.legend .teal{color:var(--teal)}.tag{font-size:12px;font-weight:700;color:var(--teal)}.watchcard h3{margin:7px 0}.watchcard p{font-size:14px}.condition{border-left:3px solid var(--teal);padding-left:13px}.condition.fail{border-color:var(--red)}details{border-top:1px solid var(--line);padding-top:12px;margin-top:15px}summary{cursor:pointer;color:var(--blue);font-size:14px}.table-wrap{overflow:auto;border:1px solid var(--line);background:#fff;border-radius:8px;margin:18px 0}table{border-collapse:collapse;width:100%;font-size:13px;line-height:1.7}th,td{padding:11px 13px;text-align:left;border-bottom:1px solid var(--line);vertical-align:top;min-width:85px}th{background:var(--soft);white-space:nowrap}td:first-child{font-weight:600}tr:last-child td{border-bottom:0}li{margin:7px 0}ul,ol{padding-left:25px}.paths{font-size:14px}.paths td:last-child{min-width:240px}.timeline .date{font-family:Consolas,monospace;color:var(--teal);font-size:13px}.timeline p{font-size:14px;margin:4px 0 17px}.timeline button{font-size:12px;min-height:30px;padding:3px 8px;margin-left:8px}.metric{font:700 27px/1.4 Consolas,sans-serif}.downloads{display:flex;gap:12px 22px;flex-wrap:wrap;font-size:14px}.source-list{font-size:13px}.source-list li{overflow-wrap:anywhere}.footer{margin-top:45px;border-top:1px solid var(--line);padding-top:22px;font-size:13px;color:var(--muted)}:focus-visible{outline:3px solid var(--blue);outline-offset:3px}.nowrap{white-space:nowrap}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px}
@media(max-width:820px){.two,.hero{grid-template-columns:1fr}.hero{padding:30px 20px;gap:10px}.hero aside{display:flex;flex-wrap:wrap;gap:15px 30px;border-left:0;border-top:1px solid #49637e;padding:12px 0 0}.hero aside p{margin:0}.hero b{font-size:24px}.wrap{padding:18px 16px 40px}.intro{font-size:16px}.nav{gap:8px 14px}.nav a{font-size:12px}h2{font-size:24px}.box,.watchcard{padding:18px}.chartbox{padding:13px}.filters label{flex:1 1 125px;min-width:0}.filters select{width:100%}.readout{font-size:12px}.chartscroll svg{min-width:610px}.chartscroll{scrollbar-width:thin}.note{font-size:12px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}@media print{header{background:#fff;color:#162b43}.hero{display:block}.hero aside,.nav,.filters,.quick,button,input{display:none}.intro,.stamp{color:#52687d}.wrap{padding:0}.two{display:block}.watchcard,.box{break-inside:avoid;margin:15px 0}.table-wrap{overflow:visible}th,td{font-size:10px;padding:5px}h2{break-after:avoid}}
'''

JS=r'''
const D=JSON.parse(document.querySelector('#data').textContent), E=JSON.parse(document.querySelector('#editorial').textContent);
const $=id=>document.getElementById(id), fmt=(x,n=2)=>x==null?'—':Number(x).toFixed(n), pct=x=>(x>=0?'+':'')+fmt(x)+'%';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=(tag,attrs,body='')=>`<${tag} ${Object.entries(attrs).map(([k,v])=>`${k}="${v}"`).join(' ')}>${body}</${tag}>`;
const line=(x1,y1,x2,y2,color,w=1,dash='')=>svg('line',{x1,y1,x2,y2,stroke:color,'stroke-width':w,...(dash?{'stroke-dasharray':dash}:{})});
const txt=(x,y,s,color='#52687d',anchor='start',size=12)=>svg('text',{x,y,fill:color,'text-anchor':anchor,'font-size':size,'font-family':'Microsoft YaHei, sans-serif'},esc(s));
const colors={up:'#c23c51',down:'#168166',blue:'#205ddd',teal:'#087e80',orange:'#bc7a14'};
const mainCodes=[...new Set([...E.cases.map(x=>x.code),...E.watch.map(x=>x.code),...D.current.map(x=>x.code),...D.history.map(x=>x.code)])];
$('symbol').innerHTML=mainCodes.map(c=>`<option value="${c}">${esc(D.names[c])} · ${c.slice(2)}</option>`).join('');
let shown=[], candleCode='sz002242';
function candle(){
 const code=$('symbol').value,rows=D.bars[code];candleCode=code;const max=rows.length-1;
 $('cut').max=max;if(+$('cut').value>max)$('cut').value=max;
 const end=+$('cut').value,count=+$('span').value;shown=rows.slice(Math.max(0,end-count+1),end+1);
 $('chart-title').textContent=D.names[code]+' · 日K与成交量';$('candle-date').textContent='显示截至 '+rows[end].date;
 const W=1050,H=490,L=68,R=26,T=25,B=312,VB=416,VT=345,iw=W-L-R;
 const support=E.watch.find(x=>x.code===code);let prices=shown.flatMap(x=>[x.high,x.low]);
 if(support&&end===max)prices.push(support.support,support.trigger);
 let lo=Math.min(...prices)*.975,hi=Math.max(...prices)*1.03;const y=v=>B-(v-lo)/(hi-lo)*(B-T),x=i=>L+(i+.5)*iw/shown.length,volmax=Math.max(...shown.map(r=>r.volume)),barw=Math.max(2,Math.min(12,iw/shown.length*.68));
 let s=txt(L,16,'价格 / 元');for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4;s+=line(L,y(v),W-R,y(v),'#e4eaf1')+txt(L-8,y(v)+4,fmt(v),'#52687d','end');}
 s+=txt(L,337,'成交量 / 万股')+txt(L-8,VT+8,fmt(volmax/1e4,0),'#52687d','end');
 for(const [n,color] of [[5,colors.orange],[10,colors.blue]]){
  let pts=[];for(let i=0;i<shown.length;i++){const abs=rows.indexOf(shown[i]);if(abs>=n-1){let segment=rows.slice(abs-n+1,abs+1);pts.push(x(i)+','+y(segment.reduce((z,r)=>z+r.close,0)/n));}}
  if(pts.length)s+=svg('polyline',{points:pts.join(' '),fill:'none',stroke:color,'stroke-width':1.8});
 }
 const notes=E.cases.find(a=>a.code===code)?.timeline||[];
 shown.forEach((r,i)=>{const color=r.close>=r.open?colors.up:colors.down,xx=x(i),yy=Math.min(y(r.open),y(r.close)),hh=Math.max(1.5,Math.abs(y(r.open)-y(r.close)));
  s+=line(xx,y(r.high),xx,y(r.low),color,1.4)+svg('rect',{x:xx-barw/2,y:yy,width:barw,height:hh,fill:color});
  s+=svg('rect',{x:xx-barw/2,y:VB-r.volume/volmax*(VB-VT),width:barw,height:r.volume/volmax*(VB-VT),fill:color,opacity:.7});
  if(r.limit)s+=svg('circle',{cx:xx,cy:y(r.high)-7,r:2.5,fill:colors.up});
  if(i%Math.max(1,Math.ceil(shown.length/9))===0||i===shown.length-1)s+=txt(xx,440,r.date.slice(5),'#52687d','middle',11);
  if(notes.some(a=>a[0]===r.date))s+=line(xx,T,xx,B,'#087e8055',1,'3 4')+txt(xx,459+(notes.findIndex(a=>a[0]===r.date)%2)*14,r.date.slice(5),'#087e80','middle',10);
  s+=svg('rect',{x:xx-iw/shown.length/2,y:T,width:iw/shown.length,height:VB-T,fill:'transparent','data-bar':i,tabindex:0,role:'button','aria-label':`${r.date} 收盘${r.close}`});
 });
 if(support&&end===max){for(const [v,label,col] of [[support.support,'承接参照',colors.teal],[support.trigger,'确认参照',colors.blue]])s+=line(L,y(v),W-R,y(v),col,1,'5 4')+txt(W-R,y(v)-5,label+' '+fmt(v),col,'end',11);}
 $('candles').innerHTML=s;$('candles').setAttribute('viewBox',`0 0 ${W} ${H}`);readout(shown.length-1);
 $('candles').querySelectorAll('[data-bar]').forEach(n=>{n.addEventListener('pointerenter',()=>readout(+n.dataset.bar));n.addEventListener('click',()=>readout(+n.dataset.bar));n.addEventListener('focus',()=>readout(+n.dataset.bar));});
}
function readout(i){const r=shown[i];$('readout').textContent=`${D.names[candleCode]}  ${r.date}　开 ${fmt(r.open)}　高 ${fmt(r.high)}　低 ${fmt(r.low)}　收 ${fmt(r.close)}　${pct(r.ret)}　成交 ${fmt(r.volume/1e4,0)} 万股　${r.streak?r.streak+' 连板':'未封涨停'}${r.one_price?' · 一字':''}`;}
function jump(code,date){$('symbol').value=code;const rows=D.bars[code];$('cut').max=rows.length-1;$('cut').value=date?Math.max(0,rows.findIndex(r=>r.date===date)):rows.length-1;candle();$('kline').scrollIntoView({behavior:'smooth'});}
$('symbol').onchange=()=>{$('cut').max=D.bars[$('symbol').value].length-1;$('cut').value=$('cut').max;candle();};$('span').onchange=candle;$('cut').oninput=candle;
$('latest').onclick=()=>{$('cut').value=$('cut').max;candle();};
document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>jump(b.dataset.jump,b.dataset.date));
$('cut').max=D.bars.sz002242.length-1;$('cut').value=$('cut').max;candle();
const current=D.current.filter(x=>x.matches.length);$('current').innerHTML=current.map(x=>`<option value="${x.code}">${esc(x.name)} · ${x.stage} ${x.streak||''}</option>`).join('');
$('current').value='sz002708';
function choices(){const c=current.find(x=>x.code===$('current').value);$('analog').innerHTML=c.matches.map((x,i)=>`<option value="${i}">${esc(x.name)} ${x.date} · ${fmt(x.similarity,0)}/100</option>`).join('');$('future').checked=false;comparison();}
function comparison(){const c=current.find(x=>x.code===$('current').value),h=c.matches[+$('analog').value],future=$('future').checked;
 const get=(q,after)=>{const rows=D.bars[q.code],idx=rows.findIndex(r=>r.date===q.date),base=rows[idx].close;return rows.map((r,i)=>({t:i-idx,v:r.close/base*100,date:r.date})).filter(x=>x.t>=-15&&x.t<=after);};
 const a=get(c,0),b=get(h,future?10:0),all=[...a,...b],W=1050,H=340,L=68,R=32,T=28,B=290,end=future?10:1;
 const lo=Math.min(...all.map(x=>x.v))-5,hi=Math.max(...all.map(x=>x.v))+5,x=t=>L+(t+15)/(end+15)*(W-L-R),y=v=>B-(v-lo)/(hi-lo)*(B-T);
 let s='';for(let i=0;i<=4;i++){let v=lo+(hi-lo)*i/4;s+=line(L,y(v),W-R,y(v),'#e4eaf1')+txt(L-9,y(v)+4,fmt(v,0),'#52687d','end');}
 if(future)s+=svg('rect',{x:x(0),y:T,width:W-R-x(0),height:B-T,fill:'#f8f1df',opacity:.7})+txt(x(0)+10,T+17,'先例后续 · 当时未知','#926710');
 s+=line(x(0),T,x(0),B,'#52687d',1,'4 4')+line(L,y(100),W-R,y(100),'#bac8d8',1,'4 4');
 for(const [arr,col] of [[b,colors.teal],[a,colors.blue]])s+=svg('polyline',{points:arr.map(r=>x(r.t)+','+y(r.v)).join(' '),stroke:col,'stroke-width':2.5,fill:'none'});
 for(const t of [-15,-10,-5,0,5,10].filter(t=>t<=end))s+=txt(x(t),315,t===0?'观察日 T':'T'+(t>0?'+':'')+t,'#52687d','middle');
 $('compare').setAttribute('viewBox',`0 0 ${W} ${H}`);$('compare').innerHTML=s;
 $('compare-readout').textContent=`当前：${c.name} ${c.date}，${c.stage} ${c.streak||0}板；先例：${h.name} ${h.date}，${h.stage} ${h.streak||0}板。形态分 ${fmt(h.similarity,0)}/100，只表示接近程度。`;
 $('after-readout').textContent=future?(h.outcome5.complete?`先例随后5个交易日收盘变化 ${pct(h.outcome5.return)}，最低收盘变化 ${pct(h.outcome5.min_close_return)}，不是可成交收益。`:`先例5日结果：${h.outcome5.reason}，不纳入完整样本分母。`):'后续走势默认隐藏。比较只使用观察日及之前的形态；勾选后可查看截至本报告日已经发生的先例后续。';
 $('match-body').innerHTML=c.matches.map(h=>`<tr><td>${esc(h.name)}</td><td>${h.date}</td><td>${h.stage} ${h.streak||0}板</td><td>${fmt(h.similarity,0)}/100</td><td>${future?(h.outcome5.complete?pct(h.outcome5.return):esc(h.outcome5.reason)):'点击上方查看后验'}</td></tr>`).join('');
}
$('current').onchange=choices;$('analog').onchange=comparison;$('future').onchange=comparison;choices();
'''

def render(out):
    d=read(out/'analysis.json');e=read(out/'editorial.json');cur={x['code']:x for x in d['current']}
    if d['cutoff']!=e['cutoff']:
        raise ValueError('Editorial date differs from data: review the new closing observations first')
    if d['validation']['quote_mismatches'] or d['validation']['pool_streak_mismatches']:
        raise ValueError('Current quote or board-count disagreement requires review before rendering')
    md=['# 多板领涨股：从个体K线到阶段预警\n',
    f'研究截止 **{d["cutoff"]}收盘**；本轮采集在15:30之后。开盘啦仍返回11/10，本报告以日期已核验的东财11/11涨停池、新浪日K和腾讯收盘报价为当日依据。',
    '**核心结论：九阳代表高板后平台抬升与趋势延伸；襄阳代表回撤后反复修复。先判断阶段，再比较量价、题材响应与监管条件。模仿是相似路径假设，不能证明资金意图，也不提供确定涨幅。**',
    '“襄阳股份”按前文的襄阳轴承（000678）处理。九阳股份代码002242。']
    for case in e['cases']:
        md += ['\n## '+case['title'],case['summary'],table(['日期','阶段','K线与当时可知证据'],case['timeline']),case['lesson'],'反证：'+case['counter']]
    md+=['\n## 从两只股票提炼通用路径',table(['路径','已知信号','升级条件','失效条件'],[
        ['连板推进','2—3板开始纳入；4板以上跟踪一字占比与量价','首次开板仍封住、次日承接与同伴晋级','放量收阴、收盘靠近日低，关键价位收不回'],
        ['高板后横向整理','≥3板断后收盘仍强、核心低点未破','2—5日稳住后收盘越过整理最高，再板或连续站稳','低点下移、放量长阴，突破后跌回平台'],
        ['回撤后再次修复','旧核心回撤、重新出现涨停或大阳','先收回旧高，再连板或站稳；证据分层积累','反包只有一天、重回平台下方或再跌停'],
        ['连板转趋势','后续不连板但高低点、MA5/MA10逐步抬升','回踩有承接、突破前高，量能保持稳定','放量跌破关键平台/均线，次日不能收回'],
        ['加速后失败','一字后开板、大量成交却收盘弱','先修复关键位才取消失败预警','破位继续、同伴退潮，停止套用成功先例']]),
        '阈值是可检验的观察规则，尚未做样本外参数验证。2—5日、2—3日等窗口是本轮预设工作尺度，不是自然规律；指标冲突时保留多条路径。']
    md+=['\n## 11/11收盘的重点预警']
    for w in e['watch']:
        x=cur[w['code']];md += [f'### {x["name"]}（{w["code"][2:]}）｜{w["tier"]}',
            '**对应路径：**'+w['prototype'],w['view'],'**升级：**'+w['confirm'],'**降级/失效：**'+w['fail'],w['caution']]
    ladder=sorted([x for x in d['all_current_pool'] if x['lbc']>=2],key=lambda r:(-r['lbc'],r['c']))
    md+=['\n## 完整连板观察池',
        f'东财当日池共{d["pool_total"]}条；过滤至非ST沪深主板后{len(d["all_current_pool"])}条，其中≥2板 **{len(ladder)}只**。最高4板为日出东方、大东方。这个数量是该供应商口径，不能当作全市场各源完全一致的家数。',
        table(['股票','代码','连板','收盘','换手率','开板次数','观察重点'],[
            [r['n'],r['c'],r['lbc'],f'{r["p"]/1000:.2f}',f'{r["hs"]:.2f}%',r['zbc'],
             next((w['tier'] for w in e['watch'] if w['code'].endswith(r['c'])),'复牌/缺日单列，暂不评分' if r['c']=='002623' else '低位晋级候选，尚不足指定历史领涨模板')]
            for r in ladder]),
        '亚玛顿池标3板，但11/3—11/9在两家日线源均无交易行；为避免把停牌/缺失自动压缩成普通交易日，本轮不计算它的连续日特征相似度。它仍保留在完整天梯与成交条件观察中。',
        '昨日≥2板但今日未封的13只也保留，避免只看晋级赢家：',
        table(['股票','昨日板数','今日收盘','涨跌幅','成交/昨日'],[[r['name'],r['previous_streak'],r['close'],pct(r['change']),f'{r["volume_vs_yesterday"]:.2f}倍'] for r in d['breaks']])]
    md+=['\n## 同阶段匹配与反例',
        f'冻结候选{d["universe_count"]}只；9/7—11/11得到{d["sample_stocks"]}只股票的{d["sample_events"]}个合格阶段观察点。观察点不是独立事件或交易次数。入选依据是当时已达到2板，或当日已进入涨停池；不按后来是否走牛挑样本。',
        '先约束同阶段、当前板数差不超过1，已有前段高度时相差不超过2；再比较13项前缀特征。每只历史股票只保留最接近的一次，最多5只；同一股票不能给自己投票；先例日期必须早于当前观察日。未完成结果照样保留，不能因为结果未知就从近邻中删除。',
        '特征：连板数、前段高度、间隔天数、20日涨停数、10/20日涨幅、距此前20日最高价、当日振幅、实体、收盘位置、成交量/此前5日均量、此前3日/再往前5日均量、一字占比。成交量倍数不等于换手率，换手率另列东财数据。',
        '距离为按预设尺度归一化后的加权绝对差，单项差异上限3；形态分=100/(1+距离)。权重未用后续收益拟合，形态分不是胜率。题材、监管未纳入相似度分数，而作为单独核实的确认条件。',
        table(['当前','自动先例','同阶段日','形态分','先例后5日收盘变化'],[
            [cur[c]['name'],h['name'],h['date'],f'{h["similarity"]:.0f}/100',pct(h['outcome5'].get('return')) if h['outcome5']['complete'] else h['outcome5']['reason']]
            for c in ['sz002708','sh603366','sz002578'] for h in cur[c]['matches']]),
        '上表所有先例按形态自动选取，没有按正收益重新排序。闽发的前5个近邻大多上涨，仍不能把小样本集中表现当概率；它们共享近期市场环境，也不独立。',
        '另看更宽的首次断板样本：每只股票只取研究窗内第一次≥3板后的断板，按日期选择，不按结果选择。',
        table(['样本分组','股票数','完整5日','未完成/缺失','5日收涨个数','5日中位数'],[[k,v['n'],v['complete5'],v['unresolved'],v['positive5'],pct(v['median5'])] for k,v in d['descriptive_stats'].items()]),
        '这是当前可观察样本的描述，不是择时策略回测；收盘到收盘变化不含手续费、滑点、涨停买不到与跌停卖不出的约束。样本窗口短、题材相关、历史池覆盖不全，不能据此声称系统已有获利能力。']
    md+=['\n## 题材与监管，作为独立证据层',
        '机器人/轴承、传媒游戏、消费/家电等标签首先要分清主营、公开事件和市场叙事。同名“阳/洋/羊”“东方”只能记为当时市场叙事，不能代替经营关联或资金行为证据。开盘啦题材快照实际为11/10，所以本轮不把它用于统计11/11全市场题材助力；当前题材同步性列为待持续确认条件。',
        '九阳已澄清不存在传闻中的华为战略合作；襄阳相关精密轴承业务规模较小。日出东方11/11公告说明生产经营未发生重大变化。价格继续走强和基本面已兑现是不同证据，不能相互替代。',
        table(['股票','10日内最大偏离代理','30日内最大偏离代理','含义'],[
            [cur[c]['name'],pct(cur[c]['regulation']['dev10']['value']),pct(cur[c]['regulation']['dev30']['value']),
             '30日数值临界附近，另核公告重算与次数渠道' if c=='sz002242' else ('10日数值接近100%，继续上涨需逐日重算' if c=='sz002578' else '数值渠道与量价证据分开看')]
            for c in ['sz002242','sz002578','sz000678','sz002708','sh600715','sh603366','sh600327']]),
        '偏离代理=个股区间累计收益−对应分类指数区间收益，遍历1至10/30个交易日子窗口，主板深市用深证A指、沪市用上证A指。没有还原所有正式公告后的计算起点调整，也没有完整重建10日内同向异常次数，不能将本表视为交易所已认定。主板10日+100%、30日+200%是相应数值渠道；另外还有10日4次同向异常等渠道。',
        '断板不自动重置监管；严重异常、重点监控、停牌分别核验；不把100%当作股价硬上限。九阳慢涨接近30日代理阈值，正说明“改走趋势”不等于全部监管压力消失。此前早盘监管页维持原时点，本页为独立收盘研究。']
    md+=['\n## 每日运行与预警升级',
        '1. 收盘后冻结当日天梯、昨日全部连板及各股日K；核对来源日期、涨停价、停牌与公司行动。\n2. 按推进、首次断板、整理、再板、再连板分组，更新关键高低点与量能基准。\n3. 对每个候选只匹配更早的同阶段前缀，同时记录成功、失败和未走完的近邻。\n4. 盘前重新查公告、停复牌与监管状态；盘中观察开板回封及题材同伴；收盘才确认该日连板数。\n5. 满足表中条件升级，破坏条件降级；没有新证据就维持观察，不能为维持“模仿”结论不断放宽标准。\n6. 在下一交易日、T+3、T+5记录结果。执行层另核涨停可成交、T+1与跌停流动性，研究信号不直接当成交。',
        '阶段预警分为：候选入池→量价条件出现→突破/再连板确认→失效撤销。本次已生成冻结观察与条件清单；尚未设置后台定时推送，也没有把11/11收盘已知的走势写成11/10曾发出的预测。',
        '后续验证应按日期滚动划分训练/评估期，与“同阶段但不做相似度排序”的基线比较；相同股票/行情段去重，对未完成样本与不可成交情况单列。先验证能否提高未来5日路径判断，再谈交易策略收益。',
        '\n## 数据核验与边界',
        f'350只原始日K与本地raw收盘重合核对{d["validation"]["raw_overlap_checks"]:,}条，发现1处差异（敦煌种业600354，8/24）；受影响观察窗口已阻断。33只关注股合计132个开高低收字段与腾讯报价一致，其中32只128项为新浪与腾讯跨源核对；光洋最新日K由腾讯补充，其4项属于同源接口核对，收盘26.59另与东财涨停池相符。已评分的18只当日连板股与东财板数一致。日线原始文件、补充来源、误差及排除项均留档。',
        '历史ST身份、IPO状态、公司行动资料并非完整时点数据库。当前/当时池名为ST的股票不纳入，发现复权因子跳变、异常参考价或缺日时，阻断受影响30日前缀及相应未来结果。仍可能漏掉未被源数据识别的状态变化，因此称保守研究样本，不称全市场无偏回测。',
        '日K只能证明开高低收和全天成交，不能还原日内先后与主动买卖。回封次数和最后封板时间来自涨停池；无分时证据时不推断“洗盘”“出货”或主力意图。',
        '\n## 数据与来源',*[f'- [{title}]({url})' for title,url in e['sources']]]
    report='\n\n'.join(md);(out/'report.md').write_text(report,encoding='utf-8')
    content=markdown.markdown(report,extensions=['tables'])
    content=re.sub(r'<table>', '<div class="table-wrap"><table>',content).replace('</table>','</table></div>')
    # The HTML leads with interactions; full methodology remains a readable document below.
    cards=''
    for w in e['watch']:
        x=cur[w['code']];cards+=f'''<article class="watchcard"><div class="tag">{escape(w['tier'])}</div><h3>{escape(x['name'])} <small>{w['code'][2:]}</small></h3><p class="metric">{x['close']:.2f} <small>{x['streak']}板 · {escape(x['stage'])}</small></p><p>{escape(w['view'])}</p><p class="condition"><b>升级条件</b><br>{escape(w['confirm'])}</p><p class="condition fail"><b>降级 / 失效</b><br>{escape(w['fail'])}</p><details><summary>对应先例与不同之处</summary><p>{escape(w['prototype'])}</p><p>{escape(w['caution'])}</p></details><button data-jump="{w['code']}">在K线中查看</button></article>'''
    cases=''
    for case in e['cases']:
        timeline=''.join(f'<div class="date">{date} <button data-jump="{case["code"]}" data-date="{date}">停在当天</button></div><b>{escape(title)}</b><p>{escape(body)}</p>' for date,title,body in case['timeline'])
        cases+=f'<article class="box timeline"><div class="tag">个股原型 · {case["code"][2:]}</div><h3>{escape(case["title"])}</h3><p>{escape(case["summary"])}</p>{timeline}<div class="notice"><b>通用条件</b><p>{escape(case["lesson"])}</p></div><p><b>必须保留的反证：</b>{escape(case["counter"])}</p></article>'
    quick=''.join(f'<button data-jump="{c}">{escape(d["names"][c])}</button>' for c in ['sz002242','sz000678','sz002708','sh600715','sh603366','sz002578','sh600108','sz002790'])
    html=f'''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,"><title>多板领涨与模仿路径 · 2026.11.11</title><style>{CSS}</style></head><body>
<header><div class="hero"><div><div class="eyebrow">PRICE ACTION / 阶段证据研究</div><h1>从领涨个股<br>到可验证的走势预警</h1><p class="intro">九阳的横向整理、襄阳的反复修复，给当前连板提供两种参照。先判断处在哪一步，再观察它能否走到下一步。</p><div class="stamp">冻结于 2026-11-11 收盘 · 15:30后采集 · 沪深非ST主板<br>本页为独立收盘研究；形态相似不是上涨概率。</div></div><aside><p><b>19 只</b>供应商池内现有≥2连板</p><p><b>4 板</b>日出东方 / 大东方</p><p><b>2,311 个</b>258只股票的阶段观察点</p></aside></div></header>
<main class="wrap"><nav class="nav"><a href="#conclusion">当前判断</a><a href="#kline">交互K线</a><a href="#cases">两条原型</a><a href="#watch">条件预警</a><a href="#analogs">同阶段对照</a><a href="#research">完整研究</a></nav>
<section id="conclusion"><div class="notice"><b>先看这三条：</b><p>光洋股份 / 文投控股：已有二次启动结构，下一步看突破后的承接。<br>日出东方 / 大东方：仍在连板推进，尤其注意一字打开后的差异。<br>闽发铝业：7板后首日断板，目前只进入整理观察，尚未确认复制九阳。</p></div><div class="notice warn"><b>一处必须校正的历史口径</b><p>襄阳轴承10/29盘中触及6板，收盘18.75、涨6.47%，实际是5板后断板。上午新闻标题不能代替收盘日K。</p></div><div class="stageflow"><div><b>01 连板推进</b><span>看加速与换手质量</span></div><div><b>02 断板分歧</b><span>看收盘位置与关键低点</span></div><div><b>03 平台整理</b><span>看低点、成交、同伴</span></div><div><b>04 再次确认</b><span>突破 / 再连板 / 趋势</span></div><div><b>05 失效撤销</b><span>破位后及时降级</span></div></div></section>
<section id="kline"><h2>把判断放回当时的K线</h2><p>红涨绿跌，红点表示收盘涨停。可拖动日期，只看截至当天的走势；点击案例中的“停在当天”可回到信号出现时。</p><div class="chartbox"><div class="quick">{quick}</div><div class="filters"><label>个股<select id="symbol"></select></label><label>可见日数<select id="span"><option value="40">40日</option><option value="60" selected>60日</option><option value="90">90日</option></select></label><button id="latest">回到最新收盘</button></div><h3 id="chart-title"></h3><div class="legend"><span class="red">上涨 / 涨停点</span><span class="green">下跌</span><span class="orange">MA5</span><span class="blue">MA10</span><span class="teal">案例日期 / 承接位</span></div><div class="chartscroll"><svg id="candles" role="img" aria-label="日K线与成交量"></svg></div><div id="readout" class="readout" aria-live="polite"></div><label id="candle-date" for="cut"></label><input id="cut" type="range" min="0" step="1"><p class="note">移动端可横向拖动图表。原始未复权价格；本图按个股有效交易行排列，停牌/缺日未补画。跨缺日或公司行动的阶段匹配会被阻断。历史注释用于复盘，不代表当时已发出预测。</p></div></section>
<section id="cases"><h2>从个体到原型：两条不同路径</h2><div class="two">{cases}</div></section>
<section id="watch"><h2>下一交易阶段：满足什么才升级</h2><p>以下是2026-11-11收盘后建立的条件清单，面向后续交易日。参照价是技术观察点，遇公司行动需重算；盘中触碰与收盘失守分别记录。</p><div class="two">{cards}</div></section>
<section id="analogs"><h2>同阶段先例，连同失败一起看</h2><p>观察日收盘统一为100。蓝色是当前路径，青色是先例；先例后续默认隐藏。自动选取只使用当时已知的价格与成交特征，每只股票最多一个先例。</p><div class="chartbox"><div class="filters"><label>当前候选<select id="current"></select></label><label>较早的同阶段先例<select id="analog"></select></label><label style="display:flex;align-items:center;gap:8px"><input type="checkbox" id="future">查看先例随后10日（后验）</label></div><div class="legend"><span class="blue">当前候选</span><span class="teal">历史先例</span></div><div class="chartscroll"><svg id="compare" role="img" aria-label="同阶段归一化收盘对照"></svg></div><div id="compare-readout" class="readout"></div><p id="after-readout" class="note"></p><div class="table-wrap"><table><thead><tr><th>先例</th><th>观察日</th><th>阶段</th><th>形态分</th><th>随后5日</th></tr></thead><tbody id="match-body"></tbody></table></div><p class="note">形态分不是胜率；先例允许板数相差1、前段高度相差2。图中日序按个股有效交易行排列，缺日结果标为不完整。收益是收盘变化，未模拟成交。</p></div></section>
<section id="research"><h2>完整研究、通用规则与证据</h2><div class="downloads"><a href="report.md">完整文字报告</a><a href="watchlist.csv">观察名单</a><a href="stage_history.csv">阶段样本</a><a href="alert_conditions.json">逐股预警条件</a><a href="validation.json">数据核验</a><a href="../regulation_watch_20261111/index.html">此前监管早盘研究</a></div><details><summary>展开完整研究：全19只天梯、断板名单、方法、监管与来源</summary>{content}</details></section><div class="footer">当前条件清单已生成，未设置定时推送。历史样本的成功与失败用于校准判断；本报告不把相似形态当作未来走势承诺。</div></main>
<script id="data" type="application/json">{json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')}</script><script id="editorial" type="application/json">{json.dumps(e,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')}</script><script>{JS}</script></body></html>'''
    (out/'index.html').write_text(html,encoding='utf-8')
    (out/'alert_conditions.json').write_text(json.dumps({'created_after_close':d['cutoff'],'valid_from':'下一交易日',
        'kind':'条件预警，尚未有后续确认','watch':e['watch'],'no_scheduled_delivery':True},ensure_ascii=False,indent=2),encoding='utf-8')
    print('Rendered',out/'index.html',len(html))

if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--out',required=True);a=ap.parse_args();render(Path(a.out))
