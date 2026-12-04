"""Render a reviewed, dated editorial alongside frozen market evidence."""
from __future__ import annotations

import argparse
import hashlib
from html import escape
import json
from pathlib import Path
import re

import markdown

ROOT=Path(__file__).resolve().parents[1]


def read(path): return json.loads(path.read_text(encoding='utf-8'))
def num(v): return '—' if v is None else f'{v:.2f}'
def pct(v): return '—' if v is None else f'{v:+.2f}%'
def table(headers,rows):
    return '\n|'+'|'.join(headers)+'|\n|'+'|'.join(['---']*len(headers))+'|\n'+''.join('|'+ '|'.join(str(v).replace('|','／').replace('\n',' ') for v in r)+'|\n' for r in rows)+'\n'


CSS='''
:root{--ink:#172d49;--muted:#53657b;--bg:#f4f7fb;--paper:#fff;--blue:#245ed8;--teal:#157d83;--red:#b34b54;--line:#d5dfed;--soft:#e8effa}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:76px}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.8 "Microsoft YaHei","Segoe UI",sans-serif}a{color:var(--blue);text-underline-offset:3px}.shell{max-width:1160px;margin:auto;padding:28px 30px 64px}h1{text-wrap:balance;font:700 clamp(29px,4vw,44px)/1.25 "DengXian","Microsoft YaHei",sans-serif;letter-spacing:-1px;margin:16px 0}h2{font-size:27px;line-height:1.45;margin:48px 0 20px;padding-top:22px;border-top:2px solid var(--ink)}h3{font-size:21px;line-height:1.5;margin:24px 0 12px}p{margin:13px 0}.topline{background:var(--ink);color:white;padding:10px 24px;font-size:13px}.hero{display:grid;grid-template-columns:1.4fr 1fr;gap:32px;padding:10px 0 26px}.eyebrow{font-size:13px;letter-spacing:2px;color:var(--teal);font-weight:700}.stamp{font:13px/1.8 Consolas,"Microsoft YaHei",sans-serif;color:var(--muted)}.lede{font-size:18px;line-height:1.8}.rail{background:var(--paper);border:1px solid var(--line);padding:22px;border-radius:12px;align-self:center}.rail div{padding:10px 0;border-bottom:1px solid var(--line)}.rail div:last-child{border:0}.rail b{display:block}.rail span{font-size:13px;color:var(--muted)}.jump{position:sticky;top:0;z-index:3;background:var(--bg);display:flex;gap:10px 22px;flex-wrap:wrap;border-block:1px solid var(--line);padding:11px 0}.jump a{font-size:14px;font-weight:600;text-decoration:none}.notice,blockquote{border-left:4px solid var(--blue);background:var(--soft);padding:13px 20px;margin:20px 0}.notice p{margin:5px 0}.note{color:var(--muted);font-size:13px}.table-wrap{overflow-x:auto;max-width:100%;margin:22px 0;border:1px solid var(--line);border-radius:8px;background:white}table{border-collapse:collapse;width:100%;font-size:13px;line-height:1.7}th{background:var(--soft);text-align:left}td,th{padding:11px 13px;border-bottom:1px solid var(--line);min-width:85px;vertical-align:top}td:first-child{font-weight:600;white-space:nowrap}td:last-child{min-width:130px}tr:last-child td{border:0}ul,ol{padding-left:24px}li{margin:8px 0}.filters{display:flex;align-items:end;gap:16px;flex-wrap:wrap;margin:18px 0}label{display:grid;gap:6px;font-size:13px;color:var(--muted)}input,select,button{font:14px "Microsoft YaHei",sans-serif;padding:10px 12px;border:1px solid #8fa5c2;border-radius:5px;background:#fff;color:var(--ink);min-height:42px}button{cursor:pointer}.case-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.case{background:var(--paper);padding:23px;border:1px solid var(--line);border-radius:12px;min-width:0}.case h3{margin:10px 0}.tag{font-size:12px;color:var(--teal);font-weight:700}.state{font-size:13px;color:var(--muted);line-height:1.6}.case .headline{font-size:18px;font-weight:600}.case p{font-size:14px}.action{border-left:3px solid var(--teal);padding:3px 0 3px 14px;margin-top:16px}.action.fail{border-color:var(--red)}details{border-top:1px solid var(--line);padding-top:12px;margin-top:16px}summary{cursor:pointer;font-size:14px;color:var(--blue)}.chart-panel{padding:22px;border:1px solid var(--line);background:white;border-radius:12px}.chart-panel svg{display:block;width:100%;height:auto;overflow:hidden}.readout{font:14px/1.7 Consolas,"Microsoft YaHei",sans-serif;background:var(--soft);padding:10px 14px;min-height:52px}input[type=range]{width:100%;padding:0;accent-color:var(--blue)}.charts{display:grid;grid-template-columns:1.3fr 1fr;gap:22px}.foot{border-top:1px solid var(--line);margin-top:40px;padding-top:22px;font-size:13px;color:var(--muted)}[hidden]{display:none!important}:focus-visible{outline:3px solid var(--blue);outline-offset:3px}pre,code{overflow-wrap:anywhere}pre{white-space:pre-wrap}.source-list li{font-size:13px;overflow-wrap:anywhere}.downloads{display:flex;gap:18px;flex-wrap:wrap}
@media(max-width:800px){.hero,.charts,.case-grid{grid-template-columns:1fr}.hero{gap:10px}.shell{padding:22px 18px 46px}.rail{padding:14px 20px}.rail div{padding:7px 0}.lede{font-size:16px}.case{padding:19px}.chart-panel{padding:15px}.jump{gap:9px 15px}.jump a{font-size:13px}h2{font-size:23px}.filters label{flex:1 1 125px}.filters input,.filters select{max-width:100%;width:100%}.stamp{font-size:12px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}@media print{body{background:white}.shell{max-width:none;padding:0}.jump,.filters,input[type=range]{display:none}.case-grid,.charts{display:block}.case,.chart-panel{break-inside:avoid;margin:20px 0}.table-wrap{overflow:visible}table{font-size:10px}td,th{padding:6px}.hero{display:block}.rail{display:none}a{color:inherit}}
'''

JS=r'''
const data=JSON.parse(document.getElementById('chart-data').textContent);
const select=document.getElementById('chart-stock'), slider=document.getElementById('day-slider');
const fmt=(n)=>Number(n).toFixed(2), signed=(n)=>(n>=0?'+':'')+fmt(n)+'%';
function draw(){
 const s=data.find(x=>x.code===select.value),rs=s.bars.slice(-25),n=rs.length;
 slider.max=n-1;if(+slider.value>=n)slider.value=n-1;
 const active=+slider.value, W=670,H=310,L=51,R=18,T=18,B=38;
 const lo=Math.min(...rs.map(r=>r.low))*.98,hi=Math.max(...rs.map(r=>r.high))*1.02;
 const x=(i)=>L+(i+.5)*(W-L-R)/n,y=(v)=>T+(hi-v)/(hi-lo)*(H-T-B);
 let v='';for(let k=0;k<=4;k++){let val=lo+(hi-lo)*k/4;v+=`<line x1="${L}" y1="${y(val)}" x2="${W-R}" y2="${y(val)}" stroke="#d5dfed"/><text x="${L-7}" y="${y(val)+4}" text-anchor="end" font-size="18" fill="#53657b">${fmt(val)}</text>`;}
 v+=`<rect x="${x(active)-(W-L-R)/n/2}" y="${T}" width="${(W-L-R)/n}" height="${H-T-B}" fill="#e8effa"/>`;
 rs.forEach((r,i)=>{let c=r.close>=r.open?'#b34b54':'#157d83';v+=`<line x1="${x(i)}" y1="${y(r.high)}" x2="${x(i)}" y2="${y(r.low)}" stroke="${c}" stroke-width="1.2"/><rect x="${x(i)-6}" y="${Math.min(y(r.open),y(r.close))}" width="12" height="${Math.max(1.5,Math.abs(y(r.open)-y(r.close)))}" fill="${c}"/>`;if(i===0||i===n-1||i===Math.floor(n/2))v+=`<text x="${x(i)}" y="${H-12}" text-anchor="middle" font-size="18" fill="#53657b">${r.date.slice(5)}</text>`;});
 document.getElementById('price-chart').innerHTML=v;
 let r=rs[active];document.getElementById('price-readout').textContent=`${s.name} · ${r.date}　开 ${fmt(r.open)} / 高 ${fmt(r.high)} / 低 ${fmt(r.low)} / 收 ${fmt(r.close)}　${r.limit_label||''}`;
 let ps=s.flat_projection,W2=510,H2=310,L2=52,R2=18,T2=22,B2=42,max=Math.max(...ps.map(q=>q.space_pct),10)*1.18,min=Math.min(0,...ps.map(q=>q.space_pct));
 const px=(i)=>L2+i*(W2-L2-R2)/5,py=(a)=>T2+(max-a)/(max-min)*(H2-T2-B2);let z='';
 for(let k=0;k<=4;k++){let a=min+(max-min)*k/4;z+=`<line x1="${L2}" y1="${py(a)}" x2="${W2-R2}" y2="${py(a)}" stroke="#d5dfed"/><text x="${L2-6}" y="${py(a)+4}" text-anchor="end" fill="#53657b" font-size="18">${a.toFixed(0)}%</text>`;}
 z+=`<polyline points="${ps.map((q,i)=>`${px(i)},${py(q.space_pct)}`).join(' ')}" fill="none" stroke="#245ed8" stroke-width="3"/>`;
 ps.forEach((q,i)=>{z+=`<circle cx="${px(i)}" cy="${py(q.space_pct)}" r="4" fill="#245ed8"/><text x="${px(i)}" y="${py(q.space_pct)-10}" text-anchor="middle" fill="#172d49" font-size="18">${q.space_pct.toFixed(1)}%</text><text x="${px(i)}" y="${H2-13}" text-anchor="middle" fill="#53657b" font-size="18">T+${q.step}</text>`;});
 document.getElementById('space-chart').innerHTML=z;
 document.getElementById('space-readout').textContent=`T=11月10日收盘；T+1=11月11日。股价、指数保持不变，仅观察起点移出窗口。未模拟公告重置与异动次数。`;
}
select.addEventListener('change',()=>{slider.value=24;draw()});slider.addEventListener('input',draw);slider.value=24;draw();
const search=document.getElementById('stock-search'),filter=document.getElementById('group-filter');
function apply(){let n=0;document.querySelectorAll('[data-case]').forEach(el=>{let ok=el.dataset.search.includes(search.value.trim())&&(filter.value==='全部'||el.dataset.group===filter.value);el.hidden=!ok;if(ok)n++;});document.getElementById('case-count').textContent=`显示 ${n} / ${data.length} 只`;}
search.addEventListener('input',apply);filter.addEventListener('change',apply);apply();
'''


def render(out):
    p=read(out/'watch_payload.json'); e=read(out/'editorial.json'); q=read(out/'quote_snapshot.json')
    stocks={s['code']:s for s in p['stocks']}; quotes={r['code']:r for r in q['rows']}
    if e['as_of']!=p['meta']['alert_as_of']: raise ValueError('Editorial and live evidence dates differ')
    sources=list(e['sources'])
    for path in sorted((out/'announcements').glob('*_notice.json')):
        a=read(path); sources.append({'id':'ann_'+path.name.split('_')[0],'title':a['date']+' '+a['title']+'（新浪收录公告）','url':a['url']})
    source_by={s['id']:s for s in sources}
    def citations(ids): return '；'.join(f'[{source_by[i]["title"]}]({source_by[i]["url"]})' for i in ids)
    def md(x): return markdown.markdown(x,extensions=['tables','fenced_code'])
    sections=[]
    def add(title,body,ident):
        sections.append((ident,title,body))
    # Keep the same ordering in the report, export, and chart selector.
    order=list(e['stocks']); rows=[]
    for code in order:
        s=stocks[code]; t=e['stocks'][code]; live=quotes[code]
        rows.append([s['name']+' '+code[2:],t['group'],num(s['close_raw']),num(live['price'])+' / '+pct(live['change_pct']),t['status']])
    add('本次观察名单：把“有空间”和“能买”分开',
        '本次没有经过分钟级顺序、成交与同题材强度验证的已确认买入信号。**研究复核顺序为莱美药业、凡拓数创、大业股份**；它们分别代表旧高修复、原监控期之后的再走强、严重异动后的跌深修复。这个排序是条件观察顺序，不是盈利概率排序。\n\n'
        '临界组的首要工作是控制追涨风险。若只希望博弈“尽量不触发累计偏离”，东方海洋、九阳股份当前的参考空间尤其有限。\n'+table(['个股','观察分组','11/10收盘','11/11 10:44快照 / 当日涨跌','已核状态'],rows), 'watch')
    alerts=[]
    for a in p['alerts']['alerts']:
        channel='10日4次同向' if '4次' in a['rule'] else ('30日200%' if '30个' in a['rule'] else '10日100%')
        alerts.append([a['name'],channel,str(a['window_days'])+'日',pct(a['deviation_pct']),pct(a['required_change_pct']),num(a['trigger_price'])])
    add('临界点快照：阳光照明为何不能漏看',
        '以下为开盘啦11月11日10:42:21返回的6条提醒。这里的“累计触发涨幅”以昨日收盘为基准，**不是从10:44现价还可再涨多少**。参考价随指数与起点口径变化，接近它并不等于正式认定。\n'+
        table(['个股','提示通道','供应商区间','提示偏离','当日累计触发涨幅','触发参考价'],alerts)+
        '阳光照明提示偏离14.56%属于供应商给出的2日区间，不能与其他行的10/30日严重累计偏离直接排序。次数通道须有普通异动区间账本；本轮仅保留供应商提示，尚未独立确认完整4次链条。\n\n'
        '本地主板/创业板筛查覆盖4401只，完整10日窗口4401只、完整30日窗口4393只，按10日80%或30日180%的研究预警线筛出4只：东方海洋、九阳股份、闽发铝业、凡拓数创。**这个名单与供应商6条提醒不同，并非一方必然错误**：研究未完整处理公告重置和次数通道；供应商还包含单日较大涨幅即可到线的提前提醒。\n\n'
        '贝特利已补取独立日线，但本地主价格库缺少该股，未混入4401只分母。其11月11日快照34.48、跌8.05%；先等走弱结构修复，不因为参考价41.79较远而入选优先观察。\n\n'
        '重点监控接口本次返回空列表；空列表不足以证明市场没有监控股。因此以下监控状态改用公开券商提示和公司公告核验。', 'alerts')
    status_rows=[
        ['海洋王','明确期内','11/2—11/13','南京证券、川财证券公开提示；11/11仍落在该区间'],
        ['大业股份','严重异动+公开重点监控','具体结束日未核','公司10/31公告；甬兴证券11/2提示重点监控'],
        ['新华传媒、天普股份','公开重点监控已证实','解除状态/期限待核','湘财证券11/3页面（正文落款11/2）仍提示重点监控'],
        ['凡拓数创','原公开期限已届满','原10/26—11/6','不能继续沿用旧期限称其仍在原监控期；也不宣称全部监管风险解除']]
    add('已触发与已监控：日期要有证据',table(['个股','可确认结论','期限','证据边界'],status_rows)+
        '不采用第三方自行预计的“11月12日自动解除”作为新华传媒、天普股份的正式日期；也不将所有严重异动股一律标为同一个10天监管期。'+citations(['monitor_dates','daye_monitor','xinhua_tianpu'])+'。\n\n'
        '截至本轮核验，明确在已知起止区间内的是海洋王；大业、新华、天普有公开监控依据，但未取得完整、实时的撤销或延期清单，故单列为期限待核，不能冒充全市场实时监管全名单。', 'status')
    flatrows=[]
    for code in ['sz002086','sz002242','sz002578','sh600261','sz301313']:
        s=stocks[code]; flatrows.append([s['name']]+[pct(x['space_pct']) for x in s['flat_projection']])
    add('断板与横盘：空间到底何时变化',
        '“少涨一天”与“旧起点移出窗口”是两回事。以下从11月10日收盘开始，假设此后个股价格、分类指数都不变，枚举10/30日有效子窗口，计算较紧通道的临界价格距假定不变股价的百分比。T+1对应11月11日；它是机械情景，**不是预测收益，也不是安全涨幅**。\n'+
        table(['个股','T：11/10','T+1','T+2','T+3','T+4','T+5'],flatrows)+
        '东方海洋的10日低起点较早移出，因此T+2起参考余量明显增加；九阳股份与闽发铝业需要等到T+4附近。凡拓的30日约束在这5步内没有自动释放。阳光照明即使累计通道显示较多余量，也可能先触发次数通道，不能据本表定交易上限。\n\n'
        '这只能支持“临界附近降速可能维持趋势、等待滚动窗口”的假说。要进一步判断是否为有意规避，还需要更完整的分钟价格、委托行为及公告证据。看见断板就归因于监管，会把出货、题材退潮、估值修正和普通获利回吐混为一谈。\n\n'
        '数学口径：D = 个股区间收益 − 对应指数区间收益；10日需要11个收盘价格点。上行临界价格 = 起点前收盘价 ×（阈值小数 + 期末指数/起点前指数）。指数下跌会降低临界价格，且另一个窗口/异动次数可能更早约束。所有情景均未模拟公告重置。', 'space')
    hist=read(ROOT/'output/regulation_research_20261103/stats.json')
    hr=[]
    for g in hist['groups']:
        if g['cohort'] in ['near_only','cross_first'] and g['period']=='post_20260706' and g['split']=='all':
            h=g['h10']; hr.append(['首次接近未越线' if g['cohort']=='near_only' else '首次数值越线',g['board'],g['n'],g['stocks'],h['n'],pct(h['median']),str(h['positive'])+'/'+str(h['n'])])
    paths=[]
    for code,base in [('sz301313','2026-10-23'),('sz002724','2026-10-30'),('sh603278','2026-10-30')]:
        s=stocks[code]; b={r['date']:r['close'] for r in s['bars']};paths.append([s['name'],base,num(b[base]),num(b['2026-11-06']),num(b['2026-11-10']),pct((b['2026-11-10']/b[base]-1)*100)])
    add('历史证据：保留失败，不能只挑“无惧监管”的赢家',
        '**固定历史统计沿用11月3日已完成研究，样本观察期为2026年7月6日至10月30日，尚未将11月之后结果回填。** 分段不意味着7月改变了累计偏离公式；两版均用区间收益差。\n'+
        table(['事件口径','板别','事件数','股票数','后10日完整数','后10日收盘收益中位','后10日上涨数/完整数'],hr)+
        '这些是价格事件后的路径统计，未计实际成交、费用、无法买入/卖出与T+1，不能称交易胜率。不同组有重复股票、事件重叠，且样本覆盖存在缺口。主板接近且未封板子组后10日完整16例，仅3例上涨，中位−15.19%；这支持降低盲目追涨优先级，不支持见到任何断板都卖。\n\n'
        '“横盘2/3/5天后突破回踩”尚未经过严格成交回测。创业板小组尤其受少数股票影响，不能用个别成功故事推断二波概率。完整口径见[原统计与缺数记录](../regulation_research_20261103/stats_notes.html)。\n\n'
        '**本次补充跟踪到11月10日的三个旧案例**，仅作最新路径，不混入上表：\n'+
        table(['个股','对照起点','起点收盘','11/6收盘','11/10收盘','起点至11/10'],paths)+
        '凡拓展现严重异动后仍能修复；海洋王、大业在10月30日极强收盘后仍有显著回撤。两种路径同时存在，说明“触发必跌”和“敢触发就是强庄必涨”都不可靠。这些收益不等于按公告信息可以买到的回报。', 'history')
    add('条件战法：何时升级、何时放弃',
        '''|形态|观察对象|升级条件|放弃条件|
|---|---|---|---|
|临界降速后再走强|东方海洋、九阳股份|守住已确认平台；完整交易日滚动后重新计算所有通道；再发生突破和回踩承接|平台失守，或空间仅来自股价下跌，或次数通道仍紧|
|高位连续加速|闽发铝业、阳光照明|区分未触发与触发路径；若触发，等公告和下个交易日承接重新评估|只因临界价差一分钱就假设有人护盘，或开板后承接明显恶化|
|严重异动后跌深修复|大业股份、海洋王|低点抬高，收复反抽关键位/均线，再突破前一反抽高点|涨停后再次失守关键低点；没有新买盘却不断等待监管结束|
|原监控期限之后再突破|凡拓数创|先核有无新监控/重置消息；回踩77.78保持，再检验81.46与其他通道|到期但价格破位，或研究阈值与供应商冲突仍未解释|
|相对较低累计压力的强势修复|莱美药业、华智数媒|旧高收复后回踩不破，量价与同细分题材同步|仅一只反抽、跨越买区后才看到、或收复失败|

**适合这份证据的核心方法是“状态筛查 → 结构确认 → 条件触发 → 失效退出”。尚不能给出一个已经证实盈利的‘最佳战法’。**

具体执行顺序：

1. 开始新观察时先记录时间，重新核对最新价、指数、停复牌和公司公告。本文所有价位仅对应写明的快照。
2. 先核监管通道，再核平台和题材。看到偏离余量不能跳过承接确认；看到买盘强也不能省略公告风险。
3. 将“突破”和“回踩保持”记录为两个事件；至少需要分钟数据确认先后顺序。日线或一张OHLC快照不能把两件事证明完整。
4. 只有后续满足条件才列入可执行候选；直接高开越过计划区域、涨停无法成交、流动性不足时放弃该次机会。
5. 股票新买当天通常不能卖出，因此即便写了失效价，也必须能承受隔夜跳空与跌停无法退出。不要用极窄的盘中止损距离反推很大仓位。

可用于每日复盘的记录字段：观察开始时间、证券、题材、普通/严重异动公告区间、公开监控起止/未知、10/30日研究偏离、次数通道状态、平台上/下沿、触发时刻、回踩时刻、成交证据、取消原因和次日结果。把未触发、未成交、失败案例都留下，才有条件验证战法。

抱团分析可以复用这个流程：先确认同题材的共同承接，再比较个股结构与规则约束。不能因为股票涨幅受约束，就默认任何可转债都是可替代机会；债股联动、转债交易规则和赎回状态需要独立评估。
''', 'playbook')
    add('规则边界与数据来源',
        '主板普通价格异动主要看3日内±20%，创业板看±30%；严重异动除10日+100%/−50%、30日+200%/−70%，还有10日内主板4次/创业板3次同向异动及交易所认定的其他情形。这些累计值是偏离值，不是个股裸涨幅。'+citations(['sz_rules','sh_rules'])+'。\n\n'
        '基准采用上证A股000002、深证A股399107、创业板综合399102。不能用上证综指、深证成指或创业板指随意替换。研究扫描枚举子窗口以避免漏掉不足整10日的快速上涨，但没有重建全部官方起点/重置路径，因此仅作覆盖预警。\n\n'
        '断板不是法定重置动作；10日100%触发也不能在没有逐通道依据时将30日与次数一起清零。普通异动、严重异动、重点监控、停牌是不同状态。达到累计阈值不等于所有股票自动停牌，也不是此后不得上涨的硬性总涨幅上限。\n\n'
        '本报告的12只主分析股使用新浪100根日线补充OHLC，与本地最近31个交易日内重合收盘价核对；新华传媒有停牌缺行，不能压缩后当成连续交易。总计369个重合收盘点一致，不等于全市场、全时段或独立价格真值验证。贝特利为单独补充日线。腾讯13股快照的昨收也逐只与新浪11月10日收盘核对。\n\n'
        '本地证券主表更新较早，ST名称/新股覆盖不完整；全部4401只筛查不等于交易所全量合资格名单。价格研究使用固定前复权序列，案例价位使用未复权报价。当前12只分析股的末日两种价格一致，但这不能外推为全历史没有公司行为。\n\n'
        '指数、日线、盘中行情、供应商提醒与公告分别保留来源。11月10日湘财提示页本轮因连接/页面抓取失败未作全文依据，故采用已读11月3日页面并保留期限待核。公告列表检索未找到更新，不等于证明不存在其他新公告。', 'audit')
    # Assemble common Markdown and styled HTML without inventing report-time prices.
    body=[]; report=[f'# {e["title"]}\n\n{e["snapshot"]}\n\n{e["thesis"]}\n\n{e["intro"]}\n']
    for ident,title,content in sections:
        body.append(f'<section id="{ident}"><h2>{escape(title)}</h2>{md(content)}</section>')
        report.append(f'\n## {title}\n\n{content}\n')
        if ident=='space':
            options=''.join(f'<option value="{c}">{escape(stocks[c]["name"])}</option>' for c in order)
            body.append('<section class="chart-panel"><h3>并排看：真实价格与机械余量</h3><div class="filters"><label>切换个股<select id="chart-stock">'+options+'</select></label><span class="note">左图只含已收盘日线；右图是假设情景。</span></div><div class="charts"><div><svg id="price-chart" role="img" aria-label="最近25个实际交易日K线" viewBox="0 0 670 310"></svg><label>查看不同交易日<input id="day-slider" type="range" min="0" max="24" value="24"></label><div id="price-readout" class="readout" aria-live="polite"></div></div><div><svg id="space-chart" role="img" aria-label="股价指数不变时的参考余量情景" viewBox="0 0 510 310"></svg><div id="space-readout" class="readout"></div></div></div></section>')
        if ident=='watch':
            groups=list(dict.fromkeys(e['stocks'][c]['group'] for c in order))
            cards=[]
            report.append('\n## 逐股条件与失效分支\n')
            for code in order:
                s=stocks[code];t=e['stocks'][code]
                text=f'### {s["name"]} {code[2:]} · {t["group"]}\n\n**{t["headline"]}**\n\n监管状态：{t["status"]}。\n\n'+t['evidence']+'\n\n'+f'**新观察条件：**{t["watch"]}\n\n**已有仓位：**{t["hold"]}\n\n**失效分支：**{t["fail"]}\n\n**消息检验：**{t["catalyst"]}\n\n'+citations(t['sources'])+'\n'
                report.append(text)
                source_html=md(citations(t['sources']))
                cards.append(f'<article class="case" data-case="1" data-search="{escape(s["name"]+code)}" data-group="{escape(t["group"])}"><span class="tag">{escape(t["group"])} · {code[2:]}</span><h3>{escape(s["name"])}</h3><div class="state">{escape(t["status"])}</div><p class="headline">{escape(t["headline"])}</p><p>{escape(t["evidence"])}</p><div class="action"><b>新观察条件</b><p>{escape(t["watch"])}</p></div><div class="action fail"><b>失效分支</b><p>{escape(t["fail"])}</p></div><details><summary>已有仓位、消息与来源</summary><p>{escape(t["hold"])}</p><p>{escape(t["catalyst"])}</p>{source_html}<p class="note">11/10 MA5 {num(s["ma5"])} · MA10 {num(s["ma10"])} · 量/前5日均量 {num(s["volume_ratio5"])}倍</p></details></article>')
            body.append('<section id="cases"><h2>逐股条件：升级与失效都写清楚</h2><div class="filters"><label>名称或代码<input id="stock-search" type="search" placeholder="例如：东方海洋"></label><label>观察分组<select id="group-filter"><option>全部</option>'+''.join('<option>'+escape(g)+'</option>' for g in groups)+'</select></label><span id="case-count" class="note" aria-live="polite"></span></div><div class="case-grid">'+''.join(cards)+'</div></section>')
    body.append('<section id="sources"><h2>来源与可复核文件</h2><ul class="source-list">'+''.join(f'<li><a href="{escape(s["url"],quote=True)}">{escape(s["title"])}</a></li>' for s in sources)+'</ul><p class="note">以上公告为已阅读正文；行情原响应、提醒与结构化数据一并保留。</p><div class="downloads"><a href="report.md">完整文字报告</a><a href="close_screen.csv">收盘筛查表</a><a href="watch_payload.json">逐股研究数据</a><a href="alert_snapshot.json">10:42原始提醒</a><a href="quote_snapshot.json">10:44行情快照</a><a href="../regulation_research_20261103/index.html">11月3日历史专题</a></div></section>')
    report.append('\n## 来源\n\n'+'\n'.join('- ['+s['title']+']('+s['url']+')' for s in sources))
    report_text='\n'.join(report)
    (out/'report.md').write_text(report_text,encoding='utf-8')
    html=''.join(body)
    html=re.sub(r'<table>.*?</table>',lambda m:'<div class="table-wrap">'+m[0]+'</div>',html,flags=re.S)
    chartdata=json.dumps([stocks[c] for c in order],ensure_ascii=False,allow_nan=False).replace('<','\\u003c')
    result=f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><link rel="icon" href="data:,"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(e["title"])}</title><style>{CSS}</style></head><body><div class="topline">异动与强势股研究 · 2026年11月11日盘中修订</div><main class="shell"><header class="hero"><div><div class="eyebrow">规则约束 / 走势分化 / 条件动作</div><h1>{escape(e["title"])}</h1><p class="lede">{escape(e["thesis"])}</p><p class="stamp">{escape(e["snapshot"])}</p></div><aside class="rail"><div><b>临界观察</b><span>东方海洋 · 九阳股份 · 闽发铝业</span></div><div><b>修复优先复核</b><span>莱美药业 · 凡拓数创 · 大业股份</span></div><div><b>走弱降级</b><span>海洋王 · 奥雅股份</span></div><div><b>次数通道单列</b><span>阳光照明</span></div></aside></header><nav class="jump"><a href="#watch">本次名单</a><a href="#cases">逐股动作</a><a href="#alerts">临界参考</a><a href="#status">监控状态</a><a href="#space">窗口余量</a><a href="#history">历史证据</a><a href="#playbook">战法流程</a><a href="#sources">来源</a></nav><div class="notice"><p>{escape(e["intro"])}</p><p><b>当前定位：条件观察报告。尚无经过分钟成交验证的确定买入信号。</b></p></div>{html}<footer class="foot">价格、规则与行为证据各有边界；把结果按发生时间记录，保留没有触发和失败的样本。本文由冻结证据生成，不能代表后来行情。</footer></main><script id="chart-data" type="application/json">{chartdata}</script><script>{JS}</script></body></html>'
    (out/'index.html').write_text(result,encoding='utf-8')
    checks=[]
    for code,s in stocks.items():
        assert s['price_check']['mismatched']==0
        assert abs(quotes[code]['previous_close']-s['close_raw'])<.011
        assert s['bars'][-1]['date']==p['meta']['price_as_of']
        assert abs(s['raw_qfq_ratio']-1)<1e-6
        checks.append({'code':code,'close_points':s['price_check']['compared'],'quote_previous_close_matches':True})
    assert sum(x['close_points'] for x in checks)==369
    supplement=read(out/'bars/sz301697.json')
    assert abs(supplement['rows'][-1]['close']-quotes['sz301697']['previous_close'])<.011
    refs={i for t in e['stocks'].values() for i in t['sources']};assert refs.issubset(source_by)
    manifest={'editorial_date':e['as_of'],'price_as_of':p['meta']['price_as_of'],'quote_fetched_at':q['fetched_at'],
        'stock_count':len(stocks),'supplementary_stocks':1,'close_check_total':369,'quote_close_checks':13,'checks':checks,
        'files':{f.name:hashlib.sha256(f.read_bytes()).hexdigest() for f in [out/'watch_payload.json',out/'quote_snapshot.json',out/'alert_snapshot.json',out/'editorial.json',out/'index.html',out/'report.md']}}
    (out/'report_validation.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps({k:v for k,v in manifest.items() if k not in ['files','checks']},ensure_ascii=False))


if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('out');a=ap.parse_args();render(Path(a.out))
