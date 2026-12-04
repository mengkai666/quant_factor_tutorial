"""Evidence-derived next-session research for stock holding and intraday bonds.

All future conditions remain pending. Heuristic cutoffs are disclosed parameters,
not historical hit rates, order instructions or portfolio allocations.
"""
from __future__ import annotations

import math
import re
import statistics


PARAMETERS = {'breadth_repair': 35, 'breadth_strong': 50, 'extension_atr': 2,
              'high_open_atr': .75, 'zone_atr': .15, 'reference_rr': 2,
              'high_premium': 100, 'confirmation_bars': 1}


def number(value):
    try:
        value = float(value)
        return value if math.isfinite(value) else None
    except (TypeError, ValueError):
        return None


def fmt(value, digits=2):
    return '待补' if value is None else f'{value:.{digits}f}'


def price_structure(rows, calendar, day, *, tick=.01):
    """No gap compression, future bars, stale prices or synthetic targets."""
    dates = sorted(set(d for d in calendar if d <= day))[-21:]
    lookup = {r['date']: r for r in rows if r.get('date', '') <= day}
    if not dates or dates[-1] != day or day not in lookup:
        return {'ready': False, 'reason': '缺同日收盘结构'}
    aligned = [lookup.get(d) for d in dates]
    required = ('open', 'high', 'low', 'close', 'volume')
    if len(aligned) < 21 or any(not r or any(number(r.get(k)) is None for k in required)
                               or not 0 < r['low'] <= min(r['open'], r['close']) <= max(r['open'], r['close']) <= r['high']
                               or r['volume'] < 0 for r in aligned):
        return {'ready': False, 'reason': '缺连续21个交易日原始OHLCV，暂停价格计划'}
    current, previous = aligned[-1], aligned[-2]
    close, low, high = current['close'], current['low'], current['high']
    ma5 = statistics.mean(r['close'] for r in aligned[-5:])
    ma10 = statistics.mean(r['close'] for r in aligned[-10:])
    tr = [max(r['high'] - r['low'], abs(r['high'] - p['close']), abs(r['low'] - p['close']))
          for p, r in zip(aligned[:-1], aligned[1:])][-14:]
    atr = statistics.mean(tr)
    if atr <= 0:
        return {'ready': False, 'reason': '有效波动区间不足'}
    anchor_candidates = [v for v in (ma5, previous['high'], low) if v <= close]
    anchor = max(anchor_candidates)
    zone_low, zone_high = max(low, anchor - PARAMETERS['zone_atr'] * atr), min(close, anchor + PARAMETERS['zone_atr'] * atr)
    stop = max(tick, min(low, anchor - .5 * atr) - tick)
    # Already reclaimed highs below the latest close are not overhead resistance.
    resistances = sorted({r['high'] for r in aligned[-20:] if r['high'] > max(zone_high, close) + tick})
    resistance = resistances[0] if resistances else None
    rr = (resistance - zone_high) / (zone_high - stop) if resistance and zone_high > stop else None
    volume_base = statistics.mean(r['volume'] for r in aligned[-6:-1])
    return {'ready': True, 'date': day, 'close': close, 'open': current['open'], 'high': high, 'low': low,
            'previous_high': previous['high'], 'previous_close': previous['close'],
            'low3': min(r['low'] for r in aligned[-3:]), 'high20': max(r['high'] for r in aligned[-20:]),
            'ma5': ma5, 'ma10': ma10, 'atr14': atr, 'extension_atr': (close - ma5) / atr,
            'volume_ratio5': current['volume'] / volume_base if volume_base else None,
            'close_location': (close - low) / (high - low) if high > low else None,
            'one_price': high - low < tick / 2, 'gap_up': close + PARAMETERS['high_open_atr'] * atr,
            'gap_down': close - PARAMETERS['high_open_atr'] * atr,
            'zone_low': zone_low, 'zone_high': zone_high, 'stop_reference': stop,
            'first_resistance': resistance, 'reference_rr': rr,
            'reference_rr_basis': '以回踩带上沿为假设买价、结构线为风险端、最近已见高点为收益端；未扣成本，非预期收益'}


def board_height(text):
    match = re.search(r'(\d+)连板', str(text))
    return int(match.group(1)) if match else 1


def risk_class(stock):
    flags = stock.get('flags', [])
    if stock.get('monitored') or any('确认' in f or '触发' in f or '越线' in f for f in flags):
        return 'event', '异动事件优先，暂停新增'
    if 'ST' in stock.get('name', '').upper():
        return 'special', '风险警示品种，单列观察'
    if stock.get('vendor') or '潜在压异动观察' in flags:
        return 'near', '异动临界，取消追高'
    return 'normal', '未列接口提醒；仍需盘前复核'


def sector_plans(report):
    stocks = {s['code']: s for s in report['stocks']}
    result = []
    for sector in report['sectors']:
        members = sector['members']
        ranked = sorted(members, key=lambda m: (board_height(m.get('height_text')), stocks.get(m['code'], {}).get('amount_yi') or 0,
                                                stocks.get(m['code'], {}).get('excess5') or 0), reverse=True)
        core = ranked[0] if ranked else None
        if not core:
            continue
        others = ranked[1:]
        companion = max(others, key=lambda m: stocks.get(m['code'], {}).get('amount_yi') or 0) if others else None
        elasticity = next((m for m in ranked if m['code'].startswith(('sz30', 'sh68'))), None)
        consecutive = sum(board_height(m.get('height_text')) >= 2 for m in members)
        repeated = sum(int(match.group(1)) >= 2 for m in members
                       if (match := re.search(r'\d+天(\d+)板', str(m.get('height_text', '')))))
        risks = sum(risk_class(stocks.get(m['code'], {}))[0] != 'normal' for m in members)
        current = [stocks[m['code']] for m in members if m['code'] in stocks and stocks[m['code']].get('price_as_of') == report['report_date']]
        rs = [s['excess5'] for s in current if s.get('excess5') is not None]
        excluded = sector['name'] in ('其他', 'ST板块', 'ST摘帽', '并购重组')
        stage = ('高位接力，先检验分歧承接' if consecutive else
                 '反复活跃，连板梯队尚未形成' if repeated else '首板集群，等待第二天留存')
        companion_name = companion['name'].strip() if companion else '尚缺第二只同伴'
        core_name = core['name'].strip()
        if excluded:
            thesis = '分类缺少共同产业逻辑或包含特殊风险，不把数量直接视为可持有主线。'
            action = '保留事件观察，不列常规持仓优先方向。'
        elif consecutive == 0 and repeated:
            thesis = f'{len(members)}只样本中{repeated}只是多日反复涨停；暂未形成连续涨停梯队，不能归为全新首板集群。'
            action = f'已有仓先看{core_name}承接，新增按所选个股的回踩信号；{companion_name}延续只提高方向排序。'
        elif consecutive == 0:
            thesis = f'{len(members)}只样本均未形成连续涨停梯队；广度先出现，跨日持续性仍未证明。'
            action = f'先看{core_name}，再看{companion_name}；各自按个股预案的回踩信号处理，不要求两个观察锚同时转强。'
        else:
            thesis = f'{len(members)}只样本中{consecutive}只处于连续涨停，辨识度集中在{core_name}，追价距离比名单数量更重要。'
            action = f'已有核心仓按{core_name}自身退出线管理；新增沿用个股回踩信号，{companion_name}同步修复只作加分。'
        priority = 3 if excluded else 2 if len(members) < 3 or risks >= len(members) / 2 else 1
        result.append({'name': sector['name'], 'priority': priority, 'stage': stage, 'count': len(members),
                       'continuation_count': consecutive, 'repeat_count': repeated, 'risk_count': risks, 'covered': len(current),
                       'median_excess5': statistics.median(rs) if rs else None,
                       'core': core, 'companion': companion, 'elasticity': elasticity,
                       'thesis': thesis, 'action': action,
                       'upgrade': f'先看{core_name}首次分歧后能否收回开盘价；{companion_name}跟随是加分项，不另设同时满足门槛。',
                       'failure': f'{core_name}一根5分钟线收在昨日低点下方，方向降级；同伴独强也不能替代核心修复。',
                       'rotation': '若指数修复而本方向两个观察锚仍弱，降级为防御轮动，资金不因板块昨日涨停多而继续加码。',
                       'scope': '核心按连板高度、样本成交额排序；同伴按其余样本成交额选择，不等同已确认龙头/全板块容量中军。'})
    from crowding_tomorrow_ext import enhance_sector_plans
    return enhance_sector_plans(
        sorted(result, key=lambda s: (s['priority'], -s['count'], -s['continuation_count'])),
        report,
    )


def stock_plan(stock, calendar, day, sector_map):
    p = price_structure(stock.get('series', []), calendar, day)
    if p.get('ready') and (stock.get('price_as_of') != day or not stock.get('price')
                           or abs(p['close'] / stock['price'] - 1) > .005):
        p = {'ready': False, 'reason': '同日收盘与报价缺失或不一致，暂停价格计划'}
    kind, risk = risk_class(stock)
    names = stock.get('themes', [])
    sector = next((sector_map[n] for n in names if n in sector_map), None)
    peers = []
    if sector:
        peers = [m['name'].strip() for m in (sector['core'], sector['companion']) if m and m['code'] != stock['code']]
    if stock.get('concept'):
        peers = [m['name'] for m in stock['concept']['peers']]
    peer_text = '、'.join(peers) or '同题材的第二只独立强势股（当前未配齐）'
    result = {'code': stock['code'], 'name': stock['name'], 'themes': names, 'structure': p,
              'risk_class': kind, 'risk_note': risk, 'excess5': stock.get('excess5'),
              'peer_text': peer_text, 'amount_yi': stock.get('amount_yi'), 'signal_status': '明日尚未发生',
              'evidence_date': stock.get('price_as_of'), 'action_eligible': False}
    if not p['ready']:
        result.update(priority=4, label='数据待补', reasoning=p['reason'], holders='缺完整结构，不生成新的加减仓价位；使用已有持仓风险规则。',
                      flat='补齐数据后再制定新仓计划。', add='暂停新增分析', reduce='沿用已有持仓风险规则，不用缺数重算退出价。',
                      invalidation='同日数据缺失', take_profit='不生成目标价。', open_cases=[], conditions=[], objections=[p['reason']],
                      primary_trigger='缺同日结构，暂停新增计划。', primary_exit='沿用已有持仓风险规则，不生成虚假价位。',
                      soft_factors=[], execution_note='当日新增股票不能假设当日止损。')
        return result
    extended = p['extension_atr'] >= PARAMETERS['extension_atr'] or p['one_price']
    broken = p['close'] < p['ma10']
    rs = stock.get('excess5')
    strong = rs is not None and rs > 0 and p['close'] >= p['ma5']
    priority = 3 if kind in ('event', 'special') or broken else 2 if kind == 'near' or extended or not strong else 1
    label = ('事件防守' if kind == 'event' else '特殊风险单列' if kind == 'special' else
             '先修复，再谈持有' if broken else '异动临界，不追高' if kind == 'near' else
             '强势但乖离大，持有与追买分开' if extended else '结构保持，优先等回踩' if strong else '中性观察，等待转强')
    facts = f'收盘{fmt(p["close"])}，MA5 {fmt(p["ma5"])} / MA10 {fmt(p["ma10"])}；5日相对强度{fmt(rs)}个百分点，量比（较前5日）{fmt(p["volume_ratio5"])}。'
    holders = f'已有仓以续持为主，主要看昨日低点{fmt(p["low"])}；未失守就不因同伴一时落后反复交易。MA5 {fmt(p["ma5"])}仅作趋势参考。'
    if kind == 'event':
        holders = f'先处理事件风险；反弹回到{fmt(p["previous_close"])}附近却不能站稳、或再次跌破{fmt(p["low"])}时，优先考虑减仓或退出可卖部分，不补仓摊低。'
    elif kind == 'near':
        holders = f'已有仓以异动临界和同伴承接共同管理；反弹接近供应商参考价时重新核算分类指数与窗口，不能把“低于线一分钱”当作安全持有依据。若失守{fmt(p["low"])}且不能收回，优先减仓评估。'
    elif broken:
        holders = f'收盘已低于MA10 {fmt(p["ma10"])}；反抽不能收回MA5 {fmt(p["ma5"])}时偏减仓，不再追加同伴确认。'
    elif extended:
        holders = f'已有仓看趋势延续；高开冲高后跌回昨收{fmt(p["close"])}，可先兑现部分可卖仓。远离MA5不追高追加。'
    stop, zlo, zhi = p['stop_reference'], p['zone_low'], p['zone_high']
    rr_ok = p['reference_rr'] is not None and p['reference_rr'] >= PARAMETERS['reference_rr']
    eligible = kind == 'normal' and strong and not broken and not extended and bool(sector and sector['priority'] < 3)
    if not eligible:
        flat = f'{label}：明日不列主动新仓/加仓首选。先看原有风险解除或收回趋势线，之后重新计算计划。'
    else:
        flat = f'回踩{fmt(zlo)}—{fmt(zhi)}后，第一根5分钟线收回{fmt(zhi)}上方，作为试探信号。指数、同伴和VWAP不再叠加为必过门槛。'
    if p['reference_rr'] is None:
        flat += ' 上方压力缺失，收益风险比不能计算；不虚构目标价，以退出线跟踪。'
    elif not rr_ok:
        flat += f' 最近压力{fmt(p["first_resistance"])}较近，参考收益风险比{fmt(p["reference_rr"])}；降低进攻倾向，不再以2:1一刀切否决。'
    objections = []
    if extended:
        objections.append(f'距MA5为{fmt(p["extension_atr"])}倍ATR；高辨识度不等于好买点。' if not p['one_price'] else '当日一价区间，缺可成交的回踩证据。')
    if kind != 'normal':
        objections.append(risk)
    if broken:
        objections.append('趋势线已失守，反抽与趋势反转不能混为一谈。')
    elif not strong:
        objections.append('自身趋势或相对强度尚未进入前排，只管理已有仓。')
    if not sector:
        objections.append('缺当日题材归属证据，暂不列本轮主线新增方向。')
    if sector and sector['priority'] >= 3:
        objections.append('所属分类未通过主线共同逻辑/风险筛选，不列常规新增方向。')
    trigger = (f'回踩{fmt(zlo)}—{fmt(zhi)}后，第一根5分钟线收回{fmt(zhi)}上方。' if eligible else
               f'{label}，本轮以已有仓管理为主，不列新增首选。')
    exit_rule = f'一根5分钟线收在昨日低点{fmt(p["low"])}下方，减持可卖旧仓；不等指数或同伴确认。'
    result.update(priority=priority, label=label, reasoning=facts, holders=holders, flat=flat,
                  add='加仓沿用同一个回踩信号；弱市以首次试探为主，不连续追加。' if eligible else '本轮不安排新增或加仓。',
                  reduce=exit_rule,
                  invalidation=f'结构失效参考{fmt(stop)}；它是风险评估位置，跳空、跌停和T+1均可能使实际损失更大。',
                  take_profit=(f'先观察历史压力{fmt(p["first_resistance"])}，冲高缩量/同伴不跟随时考虑分批兑现；有效站上后改用首轮回踩低点跟踪，不把压力价当必达目标。' if p['first_resistance'] else
                               '处于缺少上方历史压力的区域，不虚构目标价；保留强势仓并以抬高的回踩低点/MA5跟踪退出。'),
                  open_cases=[{'case': f'高开 ≥ {fmt(p["gap_up"])}', 'action': '放弃开盘追价，仍只等同一个回踩信号；已有仓偏持有。'},
                              {'case': f'平开附近 {fmt(p["gap_down"])}—{fmt(p["gap_up"])}', 'action': '按主触发处理，不再追加首15分钟突破条件。'},
                              {'case': f'低开 ≤ {fmt(p["gap_down"])}', 'action': f'仍以昨日低点{fmt(p["low"])}为退出线；触发退出线时取消当次试探。'}],
                  conditions=[trigger] if eligible else [], primary_trigger=trigger, primary_exit=exit_rule,
                  soft_factors=[f'{peer_text}同步转强是加分项，不要求全部同步。' if peers else '暂无同日同伴；这不单独否决自身主信号。',
                                f'参考收益风险比{fmt(p["reference_rr"])}只作空间比较，未知时不补造目标。',
                                '指数影响进攻程度，不要求多指数、上涨占比同时达标。'],
                  execution_note='当日新增股票不能假设当日止损；价格线不保证实际成交。',
                  objections=objections, action_eligible=eligible)
    return result


def minute_profile(rows, day):
    current = sorted((r for r in rows if r.get('date') == day), key=lambda r: r['timestamp'])
    if not current or current[-1]['timestamp'][11:16] != '15:00':
        return {'ready': False, 'reason': '缺同日完整尾盘分钟数据'}
    late = [r for r in current if r['timestamp'][11:16] >= '14:30']
    if len(current) < 40 or len(late) < 6:
        return {'ready': False, 'reason': '分钟覆盖不足'}
    volume = sum(r.get('volume', 0) for r in current)
    return {'ready': True, 'bars': len(current), 'last_close': current[-1]['close'],
            'late_low': min(r['low'] for r in late), 'late_high': max(r['high'] for r in late),
            'late_change': (late[-1]['close'] / late[0]['open'] - 1) * 100,
            'late_volume_share': sum(r.get('volume', 0) for r in late) / volume * 100 if volume else None,
            'date': day}


def bond_plan(bond, stock, evidence, calendar, day, target):
    symbol = ('sh' if bond['code'].startswith('11') else 'sz') + bond['code']
    p = price_structure(evidence.get('bond_daily', {}).get(symbol, {}).get('rows', []), calendar, day, tick=.001)
    minute = minute_profile(evidence.get('bond_minutes', {}).get(symbol, {}).get('rows', []), day)
    quote = evidence.get('bond_quotes', {}).get(symbol, {})
    quote = quote if quote.get('date') == day else {}
    term = next((t for t in evidence.get('bond_terms', {}).get('rows', []) if str(t.get('bond_id')) == bond['code']), {}) if bond.get('terms_as_of') else {}
    last_trade = str(term.get('delist_dt') or '')[:10]
    maturity = str(term.get('maturity_dt') or '')[:10]
    lifecycle_blocked = bool(term.get('redeem_icon') in ('R', 'O') or
                             (target and last_trade and last_trade <= target) or (target and maturity and maturity <= target))
    price, premium, sr = bond.get('price'), bond.get('premium'), bond.get('stock_r1')
    br = number(quote.get('change_pct'))
    amount = number(quote.get('amount_yi'))
    kind, _ = risk_class(stock)
    special = premium is not None and premium >= PARAMETERS['high_premium']
    if br is None or sr is None:
        relation = '股债同日涨跌待补'
    elif br > 0 and sr <= 0:
        relation = '债强股弱，独立情绪交易'
    elif br > 0 and sr > 0:
        relation = '股债同向走强'
    elif br <= 0 and sr > 0:
        relation = '股强债弱，等待债端确认'
    else:
        relation = '股债同步走弱，先等修复'
    coherent = bool(p.get('ready') and price and abs(p['close'] / price - 1) <= .005)
    blockers = []
    if br is None or sr is None or premium is None:
        blockers.append('同日股债涨跌或转股溢价缺失')
    if not coherent or bond.get('bond_as_of') != day or bond.get('stock_as_of') != day:
        blockers.append('同日股债结构缺失或报价不一致')
    if lifecycle_blocked:
        blockers.append('临近/已到最后交易日或已有赎回、到期标记')
    if not term:
        blockers.append('条款记录缺失')
    if kind in ('event', 'special', 'near'):
        blockers.append('正股处于异动/特殊风险观察')
    if special:
        blockers.append(f'溢价{fmt(premium)}%，不把债价落后理解为低估补涨')
    tier = 3 if blockers else 1 if sr is not None and sr > 0 else 2
    overheated = br is not None and br >= 10
    label = ('暂不列常规日内池' if blockers else '大涨后只等换手，不追首波' if overheated else
             '股强债弱，先等债端转强' if tier == 1 and br is not None and br <= 0 else
             '优先核验股债共振' if tier == 1 else '修复后再进观察')
    stock_level = stock.get('price')
    thesis = f'{relation}：正股{fmt(sr)}%，转债{fmt(br)}%，溢价{fmt(premium)}%；成交额{fmt(amount)}亿元。'
    if special:
        thesis += '当前主要风险来自溢价和情绪波动，不能用正股上涨推导债价必然跟涨。'
    special_entry = ('前日大涨，降低排序，不追首波直线拉升。' if overheated else
                     '股强债弱时，直接等债端主信号，不能仅凭正股上涨买债。' if sr is not None and sr > 0 and br is not None and br <= 0 else
                     '前日股债均弱，列作备选；仍只看债端主信号。' if sr is not None and sr <= 0 else '')
    trigger = '债价回踩当日VWAP后，第一根5分钟线收回VWAP上方。'
    exit_rule = '跌破本次回踩低点即按实际盘口退出，不等正股或指数确认。'
    result = {'code': bond['code'], 'name': bond['name'], 'stock_code': bond['stock_code'], 'stock_name': bond['stock_name'],
              'tier': tier, 'label': label, 'relation': relation, 'reasoning': thesis, 'blockers': blockers,
              'overheated': overheated,
              'structure': p, 'minute': minute, 'premium': premium, 'r1': br, 'stock_r1': sr, 'amount_yi': amount,
              'remaining_issue_yi': bond.get('remaining_issue_yi'),
              'last_trading_day': last_trade or None, 'maturity': maturity or None,
              'terms_status': bond.get('terms_status'), 'redemption_status': bond.get('redemption_status'),
              'redemption_countdown': bond.get('redemption_countdown'),
              'redeem_remain_days': bond.get('redeem_remain_days'),
              'redeem_real_days': bond.get('redeem_real_days'),
              'recount_dt': bond.get('recount_dt'),
              'resonance_level': bond.get('resonance_level'),
              'signal_status': '明日日内触发待发生',
              'eligible_for_confirmation': not blockers, 'stock_reference': stock_level,
              'mode': '日内计划；不把未结束的交易改成隔夜持仓',
              'entry': special_entry + trigger,
              'primary_trigger': trigger, 'primary_exit': exit_rule,
              'soft_factors': [f'{bond["stock_name"]}转强、同概念扩散是加分项，不要求同时收回各自均价。',
                               '首15分钟高点仅作位置参考，不另设突破门槛。', '指数决定进攻程度，不一刀切取消日内机会。'],
              'breakout': '主方案只做回踩均价后的收回，不再叠加首15分钟突破。',
              'exit': exit_rule,
              'profit': '到前日高点先评估兑现；突破有效则抬高退出参考至最新回踩低点。盈利不能抵消另一只同题材股票的风险上限。',
              'cutoff': '14:30后不再开需要长时间验证的新交易；14:50开始处理日内剩余仓，争取收盘前结束。停牌、流动性不足可能妨碍退出。',
              'cost_check': '使用明日实时买卖价差、费用和实际回踩止损点重算；价差或预期滑点接近风险距离时跳过。当前盘后报价不代表明日可成交。'}
    if p.get('ready'):
        result['levels_note'] = f'昨收{fmt(p["close"],3)} / 前高{fmt(p["high"],3)} / 前低{fmt(p["low"],3)}；这些仅为明日定位，开盘区间、VWAP、回踩低点明日产生。'
    else:
        result['levels_note'] = p['reason']
    if blockers:
        result['entry'] = '本轮不安排常规日内入场：' + '；'.join(blockers) + '。保留路径复核，不因波动大自动升级。'
        result['primary_trigger'] = result['entry']
    return result


def build_tomorrow_plan(report, evidence, calendar):
    from crowding_concepts import build_concepts, refined_sectors, concept_catalogue
    day = report['report_date']
    target = next((d for d in sorted(set(calendar)) if d > day), None)
    concepts = build_concepts(report, evidence)
    report = dict(report, stocks=[dict(s, concept=concepts[s['code']],
                                      themes=[concepts[s['code']]['group']] if concepts[s['code']]['current_driver'] else [])
                                  for s in report['stocks']], sectors=refined_sectors(report, concepts))
    sectors = sector_plans(report)
    for sector in sectors:
        c = concepts[sector['core']['code']]
        sector['concept_basis'] = f'按逐股核心概念归为“{sector["name"]}”，不再只按上层行业拼组。' + c['why']
        sector['concept_boundary'] = '；'.join(c['boundaries'][:1])
    sector_map = {s['name']: s for s in sectors}
    stocks = [stock_plan(s, calendar, day, sector_map) for s in report['stocks']]
    for stock in stocks:
        stock['concept'] = concepts[stock['code']]
        if not stock['concept']['available']:
            stock.update(action_eligible=False, conditions=[], primary_trigger='概念归属缺少来源，本轮不安排新增。',
                         flat='概念归属缺少来源，本轮不安排新增。', add='补齐概念证据后重新生成预案。')
            stock['objections'].append('概念归属缺少来源，暂停依赖板块共振的新仓计划。')
    by_code = {s['code']: s for s in stocks}
    focus = []
    for sector in sectors[:5]:
        if sector['priority'] >= 3:
            continue
        for m in (sector['core'], sector['companion'], sector['elasticity']):
            if m and m['code'] in by_code and m['code'] not in focus:
                focus.append(m['code'])
    risk_codes = [s['code'] for s in stocks if s['risk_class'] in ('event', 'near')][:4]
    focus.extend(c for c in risk_codes if c not in focus)
    stocks.sort(key=lambda s: (focus.index(s['code']) if s['code'] in focus else len(focus), s['priority'], -(s.get('amount_yi') or 0)))
    raw_stocks = {s['code']: s for s in report['stocks']}
    bonds = [bond_plan(b, raw_stocks.get(b['stock_code'], {}), evidence, calendar, day, target) for b in report['bonds']]
    for bond in bonds:
        c = concepts.get(bond['stock_code'])
        # A mismatched / absent underlying cannot borrow another issuer's concept.
        if c is None:
            c = {'available': False, 'primary': '正股映射待核验', 'group': '分类待补', 'business_label': '待补',
                 'why': '报告缺少该正股记录，无法确认概念继承。', 'boundaries': [], 'sources': [],
                 'peers': [], 'trading': None, 'status': '分类待补', 'stage': '待补', 'tomorrow': '暂停题材传导分析。', 'current_driver': False}
        bond['concept'] = dict(c, inheritance=f'{bond["name"]} → {bond["stock_name"]}（{bond["stock_code"]}）→ {c["primary"]}')
        bond['concept']['bond_readthrough'] = (f'正股产业归属为“{c["primary"]}”；债端当前为“{bond["relation"]}”。'
             + ('高溢价使正股概念对债价的解释力受限，仍维持常规日内池排除；不按题材补涨预设回归。' if (bond['premium'] or 0) >= 100 else
                '正股和同概念标的用于解释强弱；执行只看债端主信号，同概念不保证股债同步。'))
        if not c['available']:
            bond['blockers'].append('正股概念依据待补')
            bond.update(tier=3, label='暂不列常规日内池', eligible_for_confirmation=False,
                        entry='缺正股概念依据，暂停按题材传导制定入场。',
                        primary_trigger='缺正股概念依据，暂停按题材传导制定入场。')
    bonds.sort(key=lambda b: (b['tier'], b['overheated'], b['premium'] if b['premium'] is not None else float('inf'), -(b.get('amount_yi') or 0)))
    environment = report['environment']
    breadth = environment.get('breadth')
    indices = []
    for idx in environment['indices']:
        if idx['code'] not in ('sh000300', 'sh000852', 'sz399006'):
            continue
        bar = next((r for r in idx['series'] if r['date'] == day), {})
        indices.append({'name': idx['name'], 'code': idx['code'], 'close': bar.get('close'),
                        'low': bar.get('low'), 'high': bar.get('high'), 'change': idx['r1']})
    ready = bool(report['source_ok'] and target and breadth is not None and len(indices) == 3
                 and all(i['low'] is not None and i['close'] is not None for i in indices))
    default = 'weak' if not ready or breadth < .35 else 'strong' if breadth >= .5 and all((i['change'] or 0) > 0 for i in indices) else 'repair'
    plan = {'schema': 'crowding-tomorrow/v2', 'report_date': day, 'target_date': target,
            'execution_policy': {'name': '一个主触发 + 一个退出条件', 'signal_confirmation_bars': 1,
                                 'index_is_entry_gate': False, 'peers_are_entry_gate': False, 'rr_is_entry_gate': False},
            'profile': '股票偏持有 / 转债日内', 'ready': ready, 'default_scenario': default,
            'parameters': PARAMETERS,
            'sectors': sectors, 'stocks': stocks, 'focus_codes': focus, 'bonds': bonds, 'indices': indices,
            'concept_groups': concept_catalogue(stocks, bonds),
            'concept_coverage': {'stocks': len(stocks), 'covered': sum(s['concept']['available'] for s in stocks),
                                 'current_drivers': sum(s['concept']['current_driver'] for s in stocks),
                                 'bonds': len(bonds), 'bond_covered': sum(b['concept']['available'] for b in bonds)},
            'scenarios': [
                {'id': 'weak', 'title': '继续走弱', 'check': '以中证1000为主要环境参考：持续压在当日VWAP下方，按防守节奏；其他指数与广度只作旁证。',
                 'stocks': '已有强势仓偏持有；前排出现主触发可试探，减少同时参与的对象，不连续追加。',
                 'bonds': '仍可看前排回踩均价信号，降低参与频率、及时兑现；不要求指数先翻红。'},
                {'id': 'repair', 'title': '修复但仍分化', 'check': '中证1000一根5分钟线收回当日VWAP上方，进攻程度可上调；这是节奏参考，不是个股入场门槛。',
                 'stocks': '沿用同一个回踩收回信号；已有强势仓继续持有，不额外等待同伴全部同步。',
                 'bonds': '前排沿用债端回踩均价信号，不追加首15分钟突破确认。'},
                {'id': 'strong', 'title': '指数与主线共振', 'check': '中证1000收回前日收盘上方时偏积极；板块扩散与上涨占比只作加分。',
                 'stocks': '主触发不变，原仓有盈利时可讨论加仓；异动事件和关键缺数仍单独排除。',
                 'bonds': '主触发不变，退出跟随本次回踩低点；不因指数强而取消退出线。'}],
            'timeline': [
                {'time': '09:25', 'task': '核对隔夜公告、强赎/停牌与异动状态；按个股高开、平开、低开分支分类。竞价金额不能证明全天承接。'},
                {'time': '09:30—09:45', 'task': '开始观察主触发，不必等到9:45才行动；股票看回踩带收回，转债看均价收回。'},
                {'time': '09:45—10:00', 'task': '根据指数调整进攻程度，信号仍只看一个；没有触发就继续等，不设10:00之后一律放弃。'},
                {'time': '10:00—10:30', 'task': '按同一主触发继续跟踪；同伴扩散只提升排序，退出线触发则处理。'},
                {'time': '14:30—14:50', 'task': '重新核算动态异动线；股票判断是否继续隔夜，转债减少新开并处理日内剩余仓。'}],
            'risk_notes': ['未读取你的实际持仓、成本和风险预算；“已有持仓”是条件分支，不代表你持有这些标的。',
                          '股票当日新买通常不能当日卖出，结构止损不是当日成交保证；转债虽可日内回转，也可能无法及时退出。',
                          '同一正股及其转债、同题材多个标的合并看风险，不把换品种当成分散。',
                          '35%/50%广度仅用于盘后环境归类，2:1仅为空间参照；单根5分钟确认、0.75ATR高低开均为研究参数，尚无独立收益验证。'],
            'sources': [{'title': '上交所交易规则（2026年修订）：证券交收与回转', 'url': 'https://www.sse.com.cn/lawandrules/sselawsrules2025/stocks/exchange/c/c_20260424_10816482.shtml'},
                        {'title': '上交所可转债交易实施细则：当日回转', 'url': 'https://www.sse.com.cn/lawandrules/sselawsrules2025/bond/convertible/trading/c/c_20250606_10782995.shtml'}]}
    from crowding_decision import build_decision
    plan['decision'] = build_decision(plan, report)
    plan['headline'] = plan['decision']['headline']
    plan['conclusion'] = plan['decision']['stance']
    plan['summary_rows'] = plan['decision']['summary_rows']
    return plan
