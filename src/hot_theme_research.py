"""Evidence-led name families and topic cross-checks; no fixed family names."""
from __future__ import annotations

from collections import Counter
import html
import re
from statistics import mean, median

from hot_theme_sources import plain, source_value

GENERIC_WORDS = {"股份", "集团", "科技", "实业", "控股", "发展", "有限", "公司", "新材", "材料", "电子"}


def clean_code(value):
    text = str(value or "").strip().lower()
    text = re.sub(r"^(sh|sz|bj)", "", text)
    return text.zfill(6) if text.isdigit() and len(text) <= 6 else ""


def _name(value):
    return re.sub(r"^(?:\*?ST|[NC])|[ＡAＢBＵUＷW退＊*\s]", "", str(value), flags=re.I)


def watch_items(evidence):
    return source_value(evidence, "watch", {}).get("items", [])


def explicit_families(text):
    """Only explicit name-family wording is news evidence, not industry co-mentions."""
    patterns = [
        r'[“「『"\']([\u4e00-\u9fff]{1,4}(?:[/、和与][\u4e00-\u9fff]{1,4})*)[”」』"\']\s*(?:字辈|字头|系(?:个股|股票))',
        r'(?:^|[，。；：\s【])([\u4e00-\u9fff]{1,2})(字辈|字头)',
        r'名称(?:含有|含|带有|带)[“「『"\']([\u4e00-\u9fff]{1,4})[”」』"\']',
    ]
    groups = []
    for pattern in patterns:
        for match in re.finditer(pattern, text):
            words = tuple(sorted(set(re.split(r"[/、和与]", match.group(1)))))
            if all(word and word not in GENERIC_WORDS for word in words) and words not in groups:
                groups.append(words)
    return groups


def discover_families(securities, limit_up_codes, evidence, *, max_candidates=6):
    """Compare limit-up concentration with the entire security universe as baseline."""
    names = {clean_code(row["code"]): _name(row["name"]) for row in securities
             if clean_code(row.get("code")) and row.get("name")}
    zt = set(limit_up_codes) & names.keys()
    base_rate = len(zt) / len(names) if names else 0
    explicit = {}
    for item in watch_items(evidence):
        for terms in explicit_families(item["title"] + " " + item["content"]):
            explicit.setdefault(terms, []).append(item)
    # Industry terms are topic evidence, not name-play evidence. Build this
    # exclusion set from the day's sources instead of a fixed family dictionary.
    industry_terms = set()
    for plate in source_value(evidence, 'kpl', {}).get('plates', []):
        industry_terms.add(plate.get('plate_name', ''))
        for stock in plate.get('stocks', []):
            industry_terms.update(re.split(r'[、,，/+\s]+', str(stock.get('tags') or '')))
            industry_terms.add(str(stock.get('core_concept') or ''))
    for days in (1, 5, 10):
        industry_terms.update(r.get('plate_name', '') for r in source_value(evidence, f'heat{days}', []))
    tokens = Counter()
    for code in zt:
        name = names[code]
        tokens.update({name[i:i + width] for width in (1, 2, 3)
                       for i in range(len(name) - width + 1)
                       if re.fullmatch(r"[\u4e00-\u9fff]+", name[i:i + width])
                       and not any(w in name[i:i + width] for w in GENERIC_WORDS)
                       and name[i:i + width] not in industry_terms
                       and not (width > 1 and any(name[i:i + width] in term for term in industry_terms if term))})
    possible = set(explicit) | {(word,) for word, count in tokens.items() if count >= 3}
    candidates = []
    for terms in possible:
        members = sorted(code for code, name in names.items() if any(t in name for t in terms))
        hits = sorted(set(members) & zt)
        enrichment = (len(hits) / len(members) / base_rate) if members and base_rate else 0
        refs = explicit.get(terms, [])
        # Names are a hypothesis. Without editorial evidence require exceptional
        # concentration; common company suffixes alone are not a family signal.
        if len(members) < 2 or (not refs and (len(hits) < 3 or len(members) < 4 or enrichment < 2.5)):
            continue
        if not refs and len(terms) == 1 and (terms[0] in "股份集团科技实业控股发展有限公司材料电子"):
            continue
        candidates.append({"terms": list(terms), "members": members, "zt_codes": hits,
                           "enrichment": round(enrichment, 2), "baseline_limit_rate": base_rate,
                           "evidence": refs, "origin": "财联社明确提及" if refs else "名称统计候选"})
    candidates.sort(key=lambda c: (bool(c["evidence"]), c["enrichment"], len(c["zt_codes"]),
                                  sum(map(len, c["terms"])), "/".join(c["terms"])), reverse=True)
    selected = []
    for candidate in candidates:
        members = set(candidate["members"])
        if any(len(members & set(s["members"])) / len(members | set(s["members"])) >= 0.7 for s in selected):
            continue
        selected.append(candidate)
        if len(selected) >= max_candidates:
            break
    return selected


def rotation_rows(evidence):
    windows = {days: source_value(evidence, f"heat{days}", []) for days in (1, 5, 10)}
    positions = {days: {r.get("plate_code"): (i + 1, r) for i, r in enumerate(rows)}
                 for days, rows in windows.items()}
    rows = []
    for item in windows[1][:12]:
        code = item.get("plate_code")
        day_rank = positions[1][code][0]
        five = positions[5].get(code)
        ten = positions[10].get(code)
        rows.append({"code": code, "name": item.get("plate_name"), "rank1": day_rank,
                     "change1": item.get("change"), "rank5": five[0] if five else None,
                     "change5": five[1].get("change") if five else None,
                     "rank10": ten[0] if ten else None, "change10": ten[1].get("change") if ten else None,
                     "inflow": item.get("inflow_str"),
                     "state": "今日与5日均居前" if five and five[0] <= 10 else "今日排名靠前，观察延续"})
    return rows


def topic_support(name, evidence, member_codes=()):
    """Keep explicit name and stock-overlap matches distinguishable."""
    refs = []
    for item in watch_items(evidence):
        if name and name in (item["title"] + " " + item["content"]):
            refs.append(item)
    refs.sort(key=lambda r: (r["date"] == evidence["target_date"], r["kind"] == "点评复盘", r["published_at"]), reverse=True)
    rotations = [r for r in rotation_rows(evidence) if r["name"] == name or
                 (len(name) >= 2 and name in (r["name"] or ""))]
    anchors = [r for r in source_value(evidence, "anchors", []) if r.get("name") == name or
               (len(name) >= 2 and name in (r.get("name") or ""))]
    return {"articles": refs[:3], "rotations": rotations[:3], "anchors": anchors[:4]}


def evaluate_families(candidates, quotes, evidence):
    out = []
    plates = source_value(evidence, "kpl", {}).get("plates", [])
    for candidate in candidates:
        members = candidate["members"]
        values = [quotes[c] for c in members if c in quotes]
        covered = len(values)
        coverage = covered / len(members)
        average = mean(q["pct_chg"] for q in values) if values else None
        middle = median(q["pct_chg"] for q in values) if values else None
        same_day_news = [r for r in candidate["evidence"] if r["date"] == evidence["target_date"]]
        active = coverage >= 0.8 and len(candidate["zt_codes"]) >= 2 and middle is not None and middle > 1
        status = ("新闻提及 · 行情共振" if same_day_news else "统计候选 · 行情活跃") if active else "待行情验证"
        ranked = sorted(values, key=lambda q: (q["code"] in candidate["zt_codes"], q["amount_wan"]), reverse=True)
        leader = ranked[0] if ranked else None
        related = []
        member_set = set(members)
        for plate in plates:
            overlap = member_set & {clean_code(s.get("code")) for s in plate.get("stocks", [])}
            if len(overlap) >= 2:
                related.append((len(overlap), plate["plate_name"]))
        related.sort(reverse=True)
        related_names = [name for _, name in related[:3]]
        feature = (f"{candidate['origin']}；全市场同名成分 {len(members)} 只，"
                   f"当日涨停池命中 {len(candidate['zt_codes'])} 只，涨停集中度为全市场基准的 {candidate['enrichment']:.2f} 倍。")
        if related_names:
            feature += " 开盘啦题材交集：" + "、".join(related_names) + "（名称交集不代表同一驱动）。"
        if not candidate["evidence"]:
            feature += " 未获财联社字辈表述佐证。"
        avg_text = f"{average:+.2f}%" if average is not None else "缺失"
        out.append({"category": "字辈线索", "name": "“" + "/".join(candidate["terms"]) + "”名称线索",
                    "tag": candidate["origin"], "feature": feature,
                    "phase": status, "status_badge": status, "badge_color": "#58a6ff" if active else "#d29922",
                    "stocks": [q["code"] for q in ranked[:5]],
                    "core_leader": f"{leader['name']} ({leader['code']})" if leader else "暂无同日行情",
                    "leader_desc": f"同日行情覆盖 {covered}/{len(members)}；已覆盖成分均涨跌 {avg_text}。",
                    "tactic": "观察成分共同强弱及次日持续性；名称相同本身不是买卖依据。",
                    "avg_pct": average, "evidence": candidate["evidence"][:3],
                    "news_backed": bool(same_day_news),
                    "coverage": coverage, "enrichment": candidate["enrichment"],
                    "related_themes": related_names})
    return out


def evidence_links(items):
    lines = []
    for item in items:
        if not re.fullmatch(r"https://www\.cls\.cn/detail/\d+", str(item.get("url", ""))):
            continue
        stamp = str(item.get("published_at", ""))[:16].replace("T", " ")
        lines.append(f'<a href="{html.escape(item["url"], quote=True)}" target="_blank" rel="noopener noreferrer" '
                     f'style="color:#79c0ff">{html.escape(stamp)} · {html.escape(item["title"])}</a>')
    return '<br>'.join(lines)


def render_evidence(evidence):
    e = lambda value: html.escape(str(value or ""), quote=True)
    watch = source_value(evidence, "watch", {})
    items = watch.get("items", [])
    commentaries = [r for r in items if r["kind"] in ("点评复盘", "字辈线索")]
    today = evidence.get("target_date")
    today_items = [r for r in commentaries if r["date"] == today]
    past_items = [r for r in commentaries if r["date"] != today]
    chosen = today_items[:6] + past_items[:max(0, 6 - len(today_items))]
    out = ['<div class="hot-theme-evidence" style="margin:18px 0;padding:16px;border:1px solid #30363d;border-radius:8px">',
           '<h3 style="margin:0 0 8px;color:#79c0ff">看盘点评与复盘 · 多源交叉观察</h3>',
           f'<p style="color:#8b949e;font-size:12px">看盘电报 {len(items)} 条；点评/总结/字辈线索 {len(commentaries)} 条；'
           f'抓取覆盖：{e(watch.get("status", "暂不可用"))}。区分当日信息与近期背景，原文观点不等于模型结论。</p>']
    for item in chosen:
        # Excerpts are bounded per article; the complete text remains local input.
        body = plain(item.get("content"))
        excerpt = body.replace("【" + item["title"] + "】", "", 1).strip()[:85]
        label = "当日" if item["date"] == today else "近期背景"
        out.append(f'<div style="margin:10px 0"><b>{e(label)} · {e(item["kind"])}</b> '
                   f'{evidence_links([item])}<p style="margin:4px 0;color:#b1bac4;font-size:12px">'
                   f'原文节选：{e(excerpt)}…</p></div>')
    if not chosen:
        out.append('<p>当前窗口没有可用的点评或总结电报，不据此推断市场没有热点。</p>')
    out.append('<h4>财联社板块轮动观察 · 今日 / 5日 / 10日强度</h4>'
               '<p style="font-size:12px;color:#8b949e">各窗口涨幅榜比较，不把不同周期名次当作昨日升降；未入榜不代表下跌。'
               '无供应商日期的榜单只保留抓取当日快照。</p>')
    rotations = rotation_rows(evidence)
    if rotations:
        out.append('<div style="overflow:auto"><table style="width:100%;font-size:12px;border-collapse:collapse">'
                   '<thead><tr><th>板块</th><th>今日</th><th>5日</th><th>10日</th><th>观察</th></tr></thead><tbody>')
        for row in rotations[:8]:
            cells = [row["name"]] + [f"{row.get('change' + str(d)) or '未入榜'} / " +
                                      (f"第{row['rank' + str(d)]}" if row.get('rank' + str(d)) else '—') for d in (1, 5, 10)] + [row["state"]]
            out.append('<tr>' + ''.join(f'<td style="padding:7px;border-bottom:1px solid #30363d">{e(c)}</td>' for c in cells) + '</tr>')
        out.append('</tbody></table></div>')
    else:
        out.append('<p>该报告日期暂无可用的板块强度快照。</p>')
    anchors = source_value(evidence, "anchors", [])
    if anchors:
        out.append('<p style="font-size:12px">同日盘中异动顺序：' + ' → '.join(
            e(str(a.get("time", ""))[11:16]) + ' ' + e(a.get("name")) +
            ('↑' if a.get("float") == 'up' else '↓' if a.get("float") == 'down' else '')
            for a in sorted(anchors, key=lambda a: str(a.get("time")))[:12]) + '</p>')
    kpl = source_value(evidence, "kpl", {})
    out.append(f'<p style="font-size:12px;color:#8b949e">开盘啦：{len(kpl.get("plates", []))} 个同日复盘题材分组，'
               '保留题材标签、核心概念、逐股原因；覆盖接口返回的复盘题材，不代表完整题材库。</p>')
    labels = {"watch": "财联社看盘", "anchors": "财联社板块异动", "kpl": "开盘啦题材复盘",
              "heat1": "今日强度", "heat5": "5日强度", "heat10": "10日强度"}
    for key, source in evidence.get("sources", {}).items():
        note = source.get("refresh_error") or source.get("error")
        if key == "watch" and source.get("value"):
            note = note or source["value"].get("error")
        if note:
            out.append(f'<p style="font-size:12px;color:#d29922">{e(labels.get(key, key))}：{e(note)}</p>')
    out.append('</div>')
    return ''.join(out)
