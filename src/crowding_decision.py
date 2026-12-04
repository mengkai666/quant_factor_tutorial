"""Explicit, dated conclusions from the same evidence and constraints as the detail page."""


def f(value, digits=2):
    return '待补' if value is None else f'{value:.{digits}f}'


def concept_reason(concept):
    correction, review, trade = (concept.get(k) or {} for k in ('correction', 'review', 'trading'))
    if correction.get('reason'):
        return correction['reason']
    if review.get('reason'):
        return review['reason'] + (' 当日催化尚未确认。' if not concept.get('current_driver') else '')
    if trade:
        return f'当日复盘归为“{concept["primary"]}”；业务底座为{concept.get("business_label", "待核")}。' + str(trade.get('reason') or '')[:170]
    return f'主营资料归为{concept.get("business_label", "待核")}；目前是产业关联，当日催化尚未确认。'


def stock_row(stock, role, ready, weak):
    p, c = stock['structure'], stock['concept']
    result = {'code': stock['code'], 'name': stock['name'], 'concept': c['primary'],
              'concept_reason': concept_reason(c), 'role': role, 'kind': 'stock',
              'action_now': False, 'structural_candidate': bool(stock['action_eligible'])}
    if not ready or not p.get('ready'):
        return dict(result, verdict='证据待补，暂停价格计划', why=stock['reasoning'],
                    trigger='补齐同日行情、指数和交易日历后重新生成。', failure='缺数据时不沿用旧价格作为明日计划。')
    if stock['action_eligible']:
        verdict = '已有仓偏持有；主信号出现可试探' if weak else '回踩收回可参与；信号待发生'
        why = (f'结构筛选通过，5日相对强度{f(stock.get("excess5"))}个百分点；'
               f'参考空间/风险{f(p["reference_rr"])}只作比较，不设2:1强制门槛。')
        trigger = stock['primary_trigger']
    else:
        verdict = '只管理已有仓，不列新增首选'
        why = '；'.join(stock['objections']) or stock['reasoning']
        trigger = stock['holders']
    return dict(result, verdict=verdict, why=why, trigger=trigger, failure=stock['primary_exit'],
                soft_factors=stock.get('soft_factors', []))


def bond_row(bond, role, ready):
    p, c = bond['structure'], bond['concept']
    result = {'code': bond['code'], 'name': bond['name'], 'concept': c['primary'],
              'concept_reason': f'{bond["name"]}对应{bond["stock_name"]}。' + concept_reason(c),
              'role': role, 'kind': 'bond', 'action_now': False, 'why': bond['reasoning']}
    if not ready:
        verdict, trigger = '证据待补，暂停日内参与', '先补齐指数、广度及交易日历，不沿用候选顺序执行。'
    elif not bond['eligible_for_confirmation']:
        verdict, trigger = '本轮放弃常规日内参与', '；'.join(bond['blockers'])
    elif not bond['minute']['ready']:
        verdict, trigger = '分钟证据待补', '缺完整分时，先补证据，不按成交额提升优先级。'
    elif bond.get('overheated'):
        verdict, trigger = '已大涨，降为换手观察；不追首波', bond['entry']
    elif bond['tier'] == 1:
        verdict = '债端回踩均价收回，可试日内' if (bond.get('r1') or 0) <= 0 else '偏做日内回踩，主信号待发生'
        trigger = bond['primary_trigger']
    else:
        verdict, trigger = '股债均弱，暂列修复备选', bond['entry']
    return dict(result, verdict=verdict, trigger=trigger, failure=bond['primary_exit'],
                soft_factors=bond.get('soft_factors', []))


def build_decision(plan, report):
    ready, weak = plan['ready'], plan['default_scenario'] == 'weak'
    stocks, bonds, sectors = plan['stocks'], plan['bonds'], plan['sectors']
    by_code = {s['code']: s for s in stocks}
    env = report['environment']
    candidates = [s for s in stocks if s['action_eligible']]
    usable = [s for s in sectors if s['priority'] < 3 and s['count'] >= 2]
    primary = next((s for s in usable if s['priority'] == 1), None)
    primary_name = primary['name'] if primary else None
    title = (f'防守为主；{primary_name}先看延续，尚不能确认新主线' if primary_name and weak else
             f'{primary_name}先核验延续；股票回踩、转债日内确认' if primary_name else
             '没有足够同伴支持主线结论，先管理已有仓') if ready else '关键证据不足，本轮不输出进攻结论'
    stance = (f'弱市缩小参与范围，已有强势仓偏持有；前排出现一个主触发可试探，不强制等待指数全面修复。'
              if weak and ready else '个股只看一个主触发、一个退出条件；指数和同伴用于调整进攻程度。' if ready else
              '行情或环境资料未齐；名单仅供复核，当前不具备执行条件。')
    if primary:
        stance += f'{primary_name}在本观察样本中优先，首板数量和题材标签尚不能证明资金持续抱团。'
    facts = [f'上涨{f(env.get("up"),0)}家 / 下跌{f(env.get("down"),0)}家；上涨占比{f(env.get("breadth")*100 if env.get("breadth") is not None else None)}%。']
    facts.extend(f'{i["name"]}{f(i["change"])}%，收盘{f(i["close"])} / 当日低点{f(i["low"])}。' for i in plan['indices'])
    sector_rows = []
    for index, sector in enumerate(usable[:4]):
        core, peer = sector['core'], sector['companion']
        names = '、'.join(m['name'] for m in (core, peer) if m)
        if not sector['continuation_count'] and not sector.get('repeat_count'):
            verdict = '首板新线，只能判断有扩散线索；跨日留存未确认'
        elif not sector['continuation_count']:
            verdict = '反复活跃的旧线；不能当全新首板启动'
        else:
            verdict = '已有连续梯队；持仓看承接，新仓不追后排'
        if not ready:
            verdict = '环境证据待补，暂停方向升级'
        sector_rows.append({'name': sector['name'], 'rank': index+1, 'anchors': names,
                            'verdict': verdict, 'why': sector['thesis'],
                            'concept_reason': concept_reason(by_code[core['code']]['concept']),
                            'trigger': sector['upgrade'], 'failure': sector['failure']})
    selected = [(s, '主信号候选') for s in candidates[:2]]
    seen = {s['code'] for s, _ in selected}
    anchors = [m for sec in usable[:3] for m in (sec['core'], sec['companion']) if m]
    for member in anchors:
        stock = by_code.get(member['code'])
        if stock and stock['code'] not in seen and len(selected) < 6:
            selected.append((stock, '已有仓观察'))
            seen.add(stock['code'])
    stock_rows = [stock_row(s, role, ready, weak) for s, role in selected]
    pending = [b for b in bonds if b['tier'] == 1 and b['eligible_for_confirmation']
               and not b.get('overheated') and b['minute']['ready']]
    pending.sort(key=lambda b: (b['premium'] if b['premium'] is not None else float('inf'), -(b.get('amount_yi') or 0)))
    hot = [b for b in bonds if b['eligible_for_confirmation'] and b.get('overheated')]
    repair = [b for b in bonds if b['tier'] == 2 and not b.get('overheated')]
    chosen = [(b, '第一观察' if n == 0 else '备选观察') for n, b in enumerate(pending[:2])]
    chosen += [(b, '大涨后降级') for b in hot[:1]]
    chosen += [(b, '修复后备选') for b in repair[:1]]
    bond_rows = [bond_row(b, role, ready) for b, role in chosen]
    excluded = []
    for stock in stocks:
        if stock['risk_class'] not in ('event', 'near'):
            continue
        excluded.append({'name': stock['name'], 'code': stock['code'], 'kind': 'stock',
                         'concept': stock['concept']['primary'], 'why': stock['risk_note'],
                         'action': stock['holders'], 'concept_reason': concept_reason(stock['concept'])})
    for bond in bonds:
        if bond['eligible_for_confirmation']:
            continue
        excluded.append({'name': bond['name'], 'code': bond['code'], 'kind': 'bond',
                         'concept': bond['concept']['primary'], 'why': '；'.join(bond['blockers']),
                         'action': '不列本轮常规日内对象；约束解除后重新核验。',
                         'concept_reason': concept_reason(bond['concept'])})
    names = '、'.join(s['name'] for s in candidates[:2])
    bond_names = '、'.join(b['name'] for b in pending[:2]) or '暂无完整日内确认候选'
    stock_summary = ('暂无通过静态结构筛选的新增对象，先管理已有仓。' if ready and not candidates else
                     f'先看{names}。回踩收回主信号出现可试探；指数弱只降低进攻程度，不统一清空机会。' if weak and ready else
                     f'{names}只列盘中确认候选，目前无已触发信号。' if ready else '证据不足，当前不安排新增。')
    bond_summary = f'先核验{bond_names}；' + ('、'.join(b['name'] for b in hot[:2]) + '已大涨，降级等换手。' if hot else '不预设开盘直接参与。')
    if not ready:
        bond_summary = '关键证据不足，暂停日内参与；原名单只供补数据后复核。'
    from crowding_tomorrow_ext import build_cb_tracks, build_stock_tracks
    stock_tracks = build_stock_tracks(report, stocks)
    cb_tracks = build_cb_tracks(bonds, report.get('bonds') or [])
    return {'schema': 'crowding-decision/v2', 'report_date': plan['report_date'], 'target_date': plan['target_date'],
            'headline': title, 'stance': stance, 'facts': facts, 'primary_sector': primary_name,
            'sector_rows': sector_rows, 'stock_rows': stock_rows, 'bond_rows': bond_rows, 'excluded': excluded,
            'space_dragon_rows': stock_tracks['space_dragon_rows'],
            'trend_core_rows': stock_tracks['trend_core_rows'],
            'broken_recovery_rows': stock_tracks['broken_recovery_rows'],
            'speculative_bond_rows': cb_tracks['speculative_bond_rows'],
            'cb_stock_resonance_rows': cb_tracks['cb_stock_resonance_rows'],
            'confirmed_entry_count': 0, 'conditional_stock_count': len(candidates),
            'new_stock_watch_count': len(candidates) if ready else 0,
            'execution_policy': '一个主触发 + 一个退出条件；指数、同伴、收益风险比均为参考项',
            'summary_rows': [{'label': '板块结论', 'text': f'{primary_name}排第一观察；先看核心承接，同伴跟随加分。' if primary_name and ready else '当前不确认新主线。'},
                             {'label': '股票结论', 'text': stock_summary}, {'label': '转债结论', 'text': bond_summary}],
            'upgrade': next(s['check'] for s in plan['scenarios'] if s['id'] == 'repair'),
            'cancel': next(s['check'] for s in plan['scenarios'] if s['id'] == 'weak'),
            'no_trade': '主触发未出现就继续等，不因到了10:00或指数未翻红就取消全天机会；出现退出信号则处理，不等待多项共振。',
            'basis': '排序先排事件、缺数和高溢价，再区分股债关系与前日大涨；同组按溢价、成交额排核验顺序。板块只覆盖本次同日题材样本，尚无跨日持续性结论；排序未经收益验证。'}
