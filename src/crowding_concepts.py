"""Explainable, dated business / trading-theme attribution for stocks and bonds."""
from collections import defaultdict
from datetime import date
import json
from pathlib import Path
import re

from crowding_monitor_data import normalize

REGISTRY = Path(__file__).resolve().parents[1] / 'docs/research/crowding-concepts.json'
KPL_URL = 'https://apphwshhq.kaipanhong.com/w1/api/index.php'
BUSINESS_RULES = [
    ('PCB', r'印制电路板|PCB'), ('医疗流通', r'医药批发|医疗产品流通'),
    ('药品研发制造', r'医药|药品|药物|原料药|中成药|儿童药'),
    ('水产养殖与加工', r'海水养殖|海水增养殖'), ('饲料与养殖', r'饲料'),
    ('商品零售', r'零售|超市'), ('出版传媒', r'出版'), ('影视传媒', r'影视'),
    ('数据中心服务', r'数据中心|IDC'), ('工业自动化', r'机器人|传动设备|机床'),
    ('工业化工', r'甲醇|钛白粉'), ('航空零部件', r'航空零件'),
    ('数字创意', r'数字|文化'), ('小家电', r'小家电'), ('能源服务', r'天然气'),
    ('食品', r'食品'), ('建筑与地产', r'房地产|住宅|桥梁'),
    ('电子制造', r'电子|声学'), ('纺织', r'面料|丝绸'), ('环境治理', r'固废|污水')]
BUSINESS_BOUNDARIES = {
    'PCB': '印制电路板是明确业务；本页主营资料未细分服务器、汽车和消费电子收入，不能把全部PCB收入当AI算力收入。',
    '汽车电子': '汽车电子零部件与自动驾驶整套系统不同；未取得具体产品和收入证据前，不自动升级为智能驾驶核心。',
    '智能安防': '安防方案与运营服务是业务依据；不能只因涉及识别或监测，就视为人形机器人或AI模型主营。',
    '有色金属物流': '归类依据是有色金属运输、仓储与交割服务，不是矿山开采；金属涨价不能直接推导物流利润同比例增长。',
    '小家电': '归属来自小家电设计制造与销售；同属消费不代表与百货零售有相同利润驱动，未核验机器人或AI业务不额外贴标签。',
    '精密光学': '精密光学元件与光通信模块、光刻机整机是不同产品；需要逐项客户、用途及收入证明后才能扩大归类。',
    '乳酸及衍生材料': '乳酸与衍生产品可以作为材料产业线索；本条主营资料不足以确认具体降解材料项目的产能、投产时间和利润贡献。',
    '聚苯乙烯材料': '依据为聚苯乙烯高分子材料，未据此认定芯片材料或机器人零部件已经形成业务。'}


def _date_ok(value, day, max_age=None):
    try:
        age = (date.fromisoformat(day) - date.fromisoformat(str(value)[:10])).days
        return age >= 0 and (max_age is None or age <= max_age)
    except (TypeError, ValueError):
        return False


def read_registry(day):
    try:
        registry = json.loads(REGISTRY.read_text(encoding='utf-8'))
        if not _date_ok(registry.get('reviewed_at'), day) or day > registry['valid_until']:
            return {}
        return registry
    except (OSError, ValueError, KeyError):
        return {}


def business_label(text, reviewed=None):
    if reviewed:
        return reviewed
    return next((label for label, pattern in BUSINESS_RULES if re.search(pattern, text)), '主营业务待细分')


def boundary_from_reason(reason):
    # Preserve negatives and stage qualifiers. A supplier label never overrides them.
    clauses = re.split(r'[；。\n]', reason)
    keys = r'不涉及|不包括|没有|暂无|未大规模|未形成|比例较低|占比.*(?:低|小)|尚处于|早期|试点|研发|测试|送样|验证|参股|拟|规划|爬坡'
    selected = [x.strip() for x in clauses if re.search(keys, x)]
    return '；'.join(selected[:3]) or '该题材依据来自供应商复盘；尚未逐项核对原始公告、收入占比和订单兑现。'


def build_concepts(report, evidence, registry=None):
    day = report['report_date']
    registry = read_registry(day) if registry is None else registry
    if registry and (not _date_ok(registry.get('reviewed_at'), day) or day > registry.get('valid_until', day)):
        registry = {}
    reviews = {r['code']: r for r in registry.get('reviews', [])
               if not r.get('source_date') or _date_ok(r['source_date'], day)}
    market = evidence.get('market_raw', {})
    trading = {}
    if (market.get('date') == day and str(market.get('errcode')) == '0'
            and _date_ok(evidence.get('fetched_at'), day)):
        for sector in market.get('list', []):
            for row in sector.get('StockList', []):
                if not isinstance(row, list) or len(row) < 18 or not normalize(row[0]):
                    continue
                if not isinstance(row[16], str) or not isinstance(row[17], str) or not row[16].strip() or not row[17].strip():
                    continue
                trading[normalize(row[0])] = {'core': str(row[16]).strip(), 'tags': str(row[11]),
                    'reason': str(row[17]).strip(), 'broad_group': sector.get('ZSName'),
                    'height_text': str(row[9]), 'date': day,
                    'source': {'title': '开盘啦：核心概念及涨停原因（供应商复盘）', 'url': KPL_URL,
                               'date': day, 'route': 'DailyLimitResumption.GetPlateInfo_w38',
                               'fields': 'StockList[11]题材标签 / [16]核心概念 / [17]原因',
                               'observed_at': evidence.get('fetched_at')}}
    from crowding_monitor_ext import load_security_master_map
    sec_master = load_security_master_map(evidence.get('data_dir'))
    concepts = {}
    for stock in report['stocks']:
        code, digits = stock['code'], stock['code'][-6:]
        profile = evidence.get('business_profiles', {}).get(code, {})
        if (profile.get('code') != code or not _date_ok(profile.get('observed_at'), day, 120)
                or (profile.get('published_at') and not _date_ok(profile['published_at'], day))):
            profile = {}
        review, trade = reviews.get(digits), trading.get(code)
        business = (review or {}).get('business_override') or profile.get('business', '')
        label = business_label(business, registry.get('business_labels', {}).get(digits)) if business else '业务资料待补'
        sm_info = sec_master.get(code) or {}
        sm_industry = sm_info.get('industry') or ''
        sources = []
        if profile:
            sources.append({'title': profile.get('provider', '公司资料'), 'url': profile.get('url'),
                            'date': profile.get('published_at'), 'observed_at': profile.get('observed_at')})
        reasons, boundary = [], []
        if business:
            reasons.append(f'主营资料：{business} 因此业务底座归入“{label}”。')
            boundary.append(profile.get('limitation', '业务归类不代表当日催化。'))
            if label in BUSINESS_BOUNDARIES:
                boundary.insert(0, BUSINESS_BOUNDARIES[label])
        if review:
            sources.append({'title': review['title'], 'url': review['url'], 'date': review.get('source_date'),
                            'observed_at': registry.get('reviewed_at')})
            if review.get('extra_source'):
                sources.append(dict(review['extra_source'], observed_at=registry.get('reviewed_at')))
            reasons.append(review['reason'])
            boundary.insert(0, review['boundary'])
        correction = registry.get('corrections', {}).get(digits, {}) if trade else {}
        primary = correction.get('concept') or (trade or {}).get('core') or (review or {}).get('concept') or label
        group = correction.get('group') or (trade or {}).get('core') or (review or {}).get('group') or label
        alignment = '待核验'
        if sm_industry and primary:
            if any(k in sm_industry for k in (primary[:2], label[:2])) or any(k in (business or '') for k in (primary[:2],)):
                alignment = f'主业与题材一致（主档：{sm_industry}）'
            elif trade and sm_industry not in primary:
                alignment = f'跨界概念外溢（主档属“{sm_industry}”，需防消息退潮）'
                boundary.insert(0, f'行业交叉校验：证券主档行业为“{sm_industry}”，非核心纯正“{primary}”主业，警惕短线跟风退潮。')
        if trade:
            reasons.insert(0, correction.get('reason') or f'开盘啦当日将该股列为“{trade["core"]}”；下面保留逐股原因，作为当日交易题材的供应商解释。')
            sources.insert(0, trade['source'])
            boundary.insert(0, boundary_from_reason(trade['reason']))
        if not reasons:
            reasons = ['缺可追溯主营资料和当日题材原因，暂不按名称、涨幅或同音字推断概念。']
        status = '当日题材 · 供应商解释' if trade else '产业关联 · 当日催化未确认' if business or review else '分类待补'
        concepts[code] = {'stock_code': code, 'primary': primary, 'group': group, 'business_label': label,
                          'business': business, 'status': status, 'trading': trade,
                          'security_master_industry': sm_industry or None,
                          'concept_alignment': alignment,
                          'stage': (review or {}).get('kind') or ('见逐条原因与兑现边界' if trade else '主营资料归类'),
                          'why': ' '.join(reasons), 'boundaries': [x for x in boundary if x],
                          'sources': sources, 'review': review, 'correction': correction,
                          'current_driver': bool(trade), 'available': bool(business or trade or review),
                          'peer_codes': [], 'peers': []}
    by_code = {s['code']: s for s in report['stocks']}
    for code, concept in concepts.items():
        # Sharing the reviewed group is explicit; generic risk buckets are not industrial peers.
        candidates = [s for s in report['stocks'] if s['code'] != code and concepts[s['code']]['available']
                      and concepts[s['code']]['group'] == concept['group']
                      and concept['group'] not in ('ST板块', 'ST摘帽', '并购重组', '其他', '主营业务待细分', '业务资料待补')
                      and s.get('price_as_of') == day and 'ST' not in s.get('name', '').upper()]
        candidates.sort(key=lambda s: (concepts[s['code']]['current_driver'], s.get('amount_yi') or 0), reverse=True)
        for s in candidates[:3]:
            c = concepts[s['code']]
            concept['peers'].append({'code': s['code'], 'name': s['name'].strip(), 'concept': c['primary'],
                                    'basis': '同日复盘同题材' if c['current_driver'] else '相同产业关联，需盘中确认',
                                    'why': c['why'], 'r1': s.get('r1'), 'risk': '；'.join(s.get('flags', []))})
        concept['peer_codes'] = [p['code'] for p in concept['peers']]
        peer_names = '、'.join(p['name'] for p in concept['peers'])
        concept['tomorrow'] = (f'围绕“{concept["group"]}”参考{peer_names}与{by_code[code]["name"].strip()}的相对表现；同伴共振只作加分，执行以标的自身主触发为准。'
                               if peer_names else f'“{concept["group"]}”在本观察池尚缺独立同伴，先按个股结构管理，不认定板块扩散。')
        concept['tomorrow'] += ('该股有当日题材解释，明日仍须验证留存；同伴分化或公告否定关联时撤销扩散预案。' if concept['current_driver'] else
                                '当前只有产业关联，须补同日催化或同组扩散证据；不因归类完成就提高新仓优先级。')
    return concepts


def refined_sectors(report, concepts):
    """Only current, reason-bearing KPL members qualify as a dated theme sample."""
    groups = defaultdict(list)
    for stock in report['stocks']:
        c = concepts[stock['code']]
        if not c['current_driver']:
            continue
        groups[c['group']].append({'code': stock['code'], 'name': stock['name'],
                                  'height_text': c['trading']['height_text'], 'change': stock.get('r1')})
    return [{'name': name, 'members': members} for name, members in groups.items()]


def concept_catalogue(stocks, bonds):
    groups = defaultdict(lambda: {'stocks': [], 'bonds': [], 'current_count': 0})
    for s in stocks:
        c = s['concept']
        groups[c['group']]['stocks'].append(s['code'])
        groups[c['group']]['current_count'] += bool(c['current_driver'])
    for b in bonds:
        groups[b['concept']['group']]['bonds'].append(b['code'])
    return sorted((dict(name=n, **v) for n,v in groups.items()), key=lambda g: (-g['current_count'], -len(g['bonds']), g['name']))
