"""Short, source-linked conclusions from dated catalysts, not price headlines.

The news feed's explicit 消息面 paragraph supplies the event. We never invent
an event from a gain/rank, or treat an institutional forecast as a delivered
order. The interpretation is a separate field and remains rule based.
"""
from __future__ import annotations

from datetime import date
import re

from hot_theme_learning import canonical
from hot_theme_sources import day_string, plain, source_value


def _terms(topic):
    return {t for t in topic.get('aliases', []) + topic.get('related_names', []) +
            [topic['name']] if len(t) >= 2}


def _event_kind(text):
    if re.search(r'不及预期|需求下降|订单减少|取消订单|亏损|停产|终止|减持|配售|处罚|辟谣|否认|不实', text):
        return '风险消息'
    if re.search(r'短缺|紧缺|供不应求|供应瓶颈|需求已超供应|供给紧张', text):
        return '供需变化'
    if re.search(r'研报|测算|分析师|机构预计|TrendForce预计', text):
        return '机构预期'
    if re.search(r'大会|论坛', text) and re.search(r'表示|判断|预计|认为', text):
        return '产业预期'
    if re.search(r'规划|政策|印发|意见稿|补贴|鼓励|支持', text):
        return '政策催化'
    if re.search(r'标准|质量管理体系', text):
        return '行业规范'
    if re.search(r'论文|技术议程|研发|新产品|技术突破|发布.*产品', text):
        return '技术进展'
    if re.search(r'订单|放量|交付|签订|中标', text):
        return '订单进展'
    return '相关事件'


def _short_event(text, limit=108):
    text = plain(text)
    text = re.sub(r'^(?:据《[^》]+》报道，|消息面上[，：]?|消息面[，：]?)', '', text)
    text = re.sub(r'\s+', '', text)
    # Retain the named forecaster/speaker and all forecast verbs. Prefer a full
    # first sentence over arbitrary clipping midway through a number or unit.
    sentences = re.split(r'(?<=[。；])', text)
    first = sentences[0]
    if len(first) <= limit:
        return first.rstrip('。；')
    boundary = max(first.rfind('，', 0, limit), first.rfind('；', 0, limit))
    if boundary >= 35:
        return first[:boundary] + '…'
    return first[:limit].rstrip('，；。') + '…'


def catalyst_candidates(topic, evidence):
    target = evidence['target_date']
    terms = _terms(topic)
    direct = {canonical(t) for t in topic.get('aliases', []) + [topic['name']]}
    result, seen = [], set()
    for item in source_value(evidence, 'watch', {}).get('items', []):
        day = day_string(item.get('published_at'))
        if not day or day != item.get('date') or not 0 <= (date.fromisoformat(target) - date.fromisoformat(day)).days <= 6:
            continue
        body = plain(item.get('content'))
        event = re.split(r'消息面(?:上)?[，,：:\s]*', body, maxsplit=1)
        if len(event) != 2 or not event[1].strip():
            continue
        title, text = item.get('title', ''), event[1].strip()
        title_hits = {term for term in terms if term in title}
        event_hits = {term for term in terms if term in text}
        if not title_hits and not event_hits:
            continue
        # A risk paragraph in a falling sector must not become a bullish cause.
        kind = _event_kind(text)
        if kind == '风险消息' or re.search(r'下挫|走弱|领跌|下跌|跌停', title):
            continue
        fingerprint = re.sub(r'\W', '', text)
        if fingerprint in seen:
            continue
        seen.add(fingerprint)
        age = (date.fromisoformat(target) - date.fromisoformat(day)).days
        score = (8 * bool(title_hits) + 3 * bool(event_hits) +
                 2 * any(canonical(t) in direct for t in title_hits) - 2 * age)
        result.append({'id': item.get('id'), 'title': title, 'url': item.get('url', ''),
                       'published_at': item['published_at'], 'date': day,
                       'kind': kind, 'text': text, 'summary': _short_event(text),
                       'source': '财联社', 'score': score,
                       'freshness': '当日相关催化' if day == target else '前期催化延续'})
    result.sort(key=lambda r: (r['score'], r['published_at']), reverse=True)
    return result


def _interpret(topic, event):
    if event is None:
        return ('板块活跃已获验证，独立新闻催化尚不明确。', '看强势能否延续，暂不归因于单一消息。')
    kind, text = event['kind'], event['text']
    if topic.get('stage') == '分歧后修复':
        return ('利好叠加前期下跌后的修复，当前先按反弹观察。', '看核心成分能否持续走强，确认修复是否延续。')
    if kind == '供需变化':
        return ('供给偏紧支撑景气预期，延续关键在价格与交付。', '看供需缺口能否转化为企业量价改善。')
    if kind == '政策催化':
        return ('政策与板块强势共振，属于当前主线候选。', '看规划落地、项目建设及订单兑现。')
    if kind == '产业预期':
        return ('远期产业预期发酵，当前更偏题材与情绪驱动。', '看核心股承接及实际订单，产能愿景尚待兑现。')
    if kind == '机构预期':
        return ('需求扩张预期支撑走强，持续性取决于订单兑现。', '看产业链交付与业绩能否跟上机构预期。')
    if kind == '技术进展':
        return ('技术进展强化产业链预期，商业化兑现仍是关键。',
                '看技术落地与客户验证，论文入选不等同新增量产。' if '论文' in text else '看技术落地及商业订单。')
    if kind == '行业规范':
        return ('行业规范提供催化，板块强度仍需订单支撑。', '看企业产品验证与订单兑现。')
    if kind == '订单进展':
        return ('订单线索与板块强势共振，重点跟踪交付兑现。', '看订单覆盖范围及后续交付。')
    return ('事件与板块走强相呼应，持续性仍看后续兑现。', '看事件进展与核心成分承接。')


def build_conclusions(learning, evidence):
    """Each sector gets one relevant event, a position, and one follow-up test."""
    briefs = []
    for topic in learning.get('hot', []):
        candidates = catalyst_candidates(topic, evidence)
        event = candidates[0] if candidates else None
        conclusion, follow = _interpret(topic, event)
        rotations = [r for r in topic.get('rotations', []) if r['change'] is not None and r['days'] == 1]
        rotations.sort(key=lambda r: (r.get('related', False), r['rank']))
        metric = rotations[0] if rotations else None
        if metric:
            strength = f"{metric['name']} {'今日' if metric['days'] == 1 else str(metric['days'])+'日'} {metric['change']:+.2f}%"
        else:
            strength = ''
        count = topic.get('kpl_count', 0)
        stats = ([strength] if strength else []) + ([f"开盘啦 {count} 只涨停"] if count else [])
        briefs.append({'name': topic['name'], 'stage': topic['stage'], 'conclusion': conclusion,
                       'follow': follow, 'event': event, 'metric': metric, 'kpl_count': count,
                       'stats': ' · '.join(stats), 'references': topic.get('references', [])[:1]})
    # Summarize the actual category of the selected evidence, not a fixed market
    # conclusion. A repair theme is explicitly called out once at the top.
    active = [b['name'] for b in briefs if b['stage'] != '分歧后修复']
    repair = [b['name'] for b in briefs if b['stage'] == '分歧后修复']
    summary = ('主线候选：' + '、'.join(active[:5]) + '。') if active else ''
    if repair:
        summary += '、'.join(repair) + '先按修复行情观察。'
    cooling = [t['name'] for t in learning.get('cooling', [])]
    return {'briefs': briefs, 'summary': summary or '当前证据不足以形成主线判断。',
            'cooling': '、'.join(cooling) + '走弱，暂降观察优先级。' if cooling else ''}
