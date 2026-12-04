"""Grounded, dated theme discovery and observation memory (no model API required).

Vocabulary comes from provider groups/tags and news subjects, never a hot-sector
allowlist. Relations are tagged stock co-occurrences, not equivalences. Initial
scores are explicit rules; later bounded calibration uses observable next-snapshot
sector strength, not claimed investment returns. Missing ranks are censored.
"""
from __future__ import annotations

from collections import Counter, defaultdict
from datetime import date, timedelta
import math
from pathlib import Path
import re

from hot_theme_sources import _write, day_string, plain, read_snapshot, source_value

ENGINE = 1
NEWS_DAYS = 7
BASE_WEIGHTS = {"news": .35, "rotation": .25, "breadth": .30, "anchor": .10}
# Terminology normalization only; these aliases do not create candidates.
ALIASES = {"半导体芯片": "芯片", "半导体": "芯片", "人形机器人": "机器人",
           "印制电路板": "PCB", "印刷电路板": "PCB"}
GENERIC = {"其他", "其它", "其他原因", "ST", "市场", "全市场", "个股", "题材", "热点",
           "相关", "部分", "多只", "上述", "高位", "短线", "科技", "指数", "今日", "A股", "人气", "电子"}
POSITIVE = re.compile(r"走强|走高|领涨|拉升|爆发|大涨|反弹|修复|回暖|活跃|涨停|上涨|涨超|涨逾|连板|新高|回流|上攻")
NEGATIVE = re.compile(r"走弱|领跌|下挫|回落|大跌|下跌|跌停|跌超|跌逾|退潮|降温|调整|杀跌|兑现|松动|分化|涨幅收窄")
CONDITIONAL = re.compile(r"(?:如果|一旦|倘若|若|有望|或将|可能|预计|警惕|谨防|能否|是否|关注|尚待|需待|等待|避免|有待)")


def canonical(value):
    name = plain(value).strip('“”「」【】()（）:： ')
    name = re.sub(r'^(?:(?:今日|昨日|早盘|午后|盘中|尾盘|上午|下午|其中|此外|相关|部分|强势的))+', '', name)
    name = re.sub(r"(?:概念股|概念|板块|产业链|产业|方向)$", "", name)
    name = re.sub(r"(?:概念|板块)$", "", name)
    name = re.sub(r"(?:相关|等)$", "", name)
    name = name.upper() if re.fullmatch(r"[a-zA-Z0-9]+", name) else name
    return ALIASES.get(name, name)


def _valid(name):
    return (2 <= len(name) <= 14 and name not in GENERIC and
            bool(re.fullmatch(r"[\u4e00-\u9fffA-Za-z0-9·+]+", name)) and not name.isdigit())


def _code(value):
    value = re.sub(r"^(sh|sz|bj)", "", str(value or "").lower())
    return value.zfill(6) if value.isdigit() and len(value) <= 6 else ""


def _tags(stock):
    words = re.split(r"[、,，/+\s]+", str(stock.get("tags") or ""))
    words.append(str(stock.get("core_concept") or ""))
    return {canonical(w) for w in words if _valid(canonical(w))}


def _news(snapshots, target):
    start = (date.fromisoformat(target) - timedelta(days=NEWS_DAYS - 1)).isoformat()
    unique, fingerprints = {}, set()
    for snap in sorted(snapshots, key=lambda s: s["target_date"], reverse=True):
        for item in source_value(snap, "watch", {}).get("items", []):
            stamp_day = day_string(item.get("published_at"))
            if not start <= stamp_day <= target or item.get("date") != stamp_day:
                continue
            # The feed repeats titles inside the body. Deduplicate syndicated
            # copies even if assigned different ids, but retain different days.
            body = plain(item.get("content"))
            body = re.sub(r"^【[^】]*】", "", body).strip()
            fingerprint = (stamp_day, re.sub(r"\W+", "", body or item.get("title", "")))
            ident = str(item.get("id") or item.get("url") or fingerprint)
            if ident not in unique and fingerprint not in fingerprints:
                unique[ident] = {**item, "body": body}
                fingerprints.add(fingerprint)
    return sorted(unique.values(), key=lambda a: a.get("published_at", ""))


def _vocabulary(snapshots, articles):
    vocab, groups, tag_members = {}, defaultdict(set), defaultdict(set)
    group_labels = defaultdict(set)

    def add(label, origin):
        name = canonical(label)
        if _valid(name):
            node = vocab.setdefault(name, {"aliases": set(), "origins": set()})
            node["aliases"].update({plain(label), name})
            node["origins"].add(origin)
            return name
        return ""

    for snap in snapshots:
        for plate in source_value(snap, "kpl", {}).get("plates", []):
            parent = add(plate.get("plate_name"), "开盘啦分组")
            if not parent:
                continue
            group_labels[parent].add(plate["plate_name"])
            for stock in plate.get("stocks", []):
                code = _code(stock.get("code"))
                if code:
                    groups[parent].add(code)
                for label in _tags(stock):
                    child = add(label, "开盘啦标签")
                    if code and child:
                        tag_members[child].add(code)
        for days in (1, 5, 10):
            for row in source_value(snap, f"heat{days}", []):
                add(row.get("plate_name"), "财联社强度")
        for row in source_value(snap, "anchors", []):
            add(row.get("name"), "财联社异动")
    # New subjects can enter through news alone. Conservative syntax prevents
    # an arbitrary stock name or adjective becoming a discovered sector.
    for article in articles:
        for match in re.finditer(r"(?:^|[，。；：、\s】])([\u4e00-\u9fffA-Za-z0-9·]{2,12}?)(?:板块|概念|产业链)(?:股|方向)?", article["title"] + "。" + article["body"]):
            label = re.sub(r"^(?:此外|其中|而|但|随着|受益于|盘面上)", "", match[1])
            if re.search(r'带动|作为|两只|多只|的|等|下游|上游|不过|除去|叠加|赛道|方面|到|行业', canonical(label)):
                continue  # Descriptive phrases are not new sector names.
            add(label, "财联社新闻主题")
    for alias, name in ALIASES.items():
        if name in vocab:
            vocab[name]["aliases"].add(alias)
    # A subtheme must have >=3 observed tagged stocks and substantial overlap.
    # It is related to a parent, never renamed as that parent. Root groups are
    # kept separate even where their stocks overlap (e.g. chips and computing).
    relations = defaultdict(list)
    for child, members in tag_members.items():
        if child in group_labels:
            continue
        for parent, parent_members in groups.items():
            overlap = len(members & parent_members)
            if overlap >= 3 and overlap / len(members) >= .5 and overlap / len(parent_members) >= .08:
                relations[parent].append({"name": child, "count": overlap,
                                          "purity": round(overlap / len(members), 3)})
    for values in relations.values():
        values.sort(key=lambda r: (-r["count"], r["name"]))
    # Explicitly named variants can be related without a stock-count threshold.
    # This covers newly appearing names such as <parent>设备 or <parent>芯片.
    for parent in group_labels:
        for child in vocab:
            if child != parent and child not in group_labels and parent in child and len(parent) >= 2:
                if not any(r["name"] == child for r in relations[parent]):
                    relations[parent].append({"name": child, "count": 0, "purity": None})
    return vocab, group_labels, relations


def _direction(clause):
    """Only observed, local wording gets a direction; forecast/risk stays neutral."""
    positive, negative, risks = False, False, False
    for sign, pattern in ((1, POSITIVE), (-1, NEGATIVE)):
        for match in pattern.finditer(clause):
            prefix = clause[max(0, match.start() - 18):match.start()]
            if CONDITIONAL.search(prefix) or re.search(r"(?:未|不|没有|并未|尚未|难以|未见)(?:明显|持续|全面|出现|继续|再度)?$", prefix):
                risks = True
                continue
            if sign > 0:
                positive = True
            else:
                negative = True
    return positive, negative, risks


def _mentions(articles, vocab, relations, stock_names=()):
    tokens = {alias: name for name, node in vocab.items() for alias in node["aliases"] if len(alias) >= 2}
    if not tokens:
        return {}
    # Longest alternative prevents interpreting 算力芯片 as an independent 算力
    # mention. Any parent propagation below remains explicitly traceable.
    pattern = re.compile("|".join(re.escape(t) for t in sorted(tokens, key=lambda t: (-len(t), t))))
    stock_pattern = re.compile("|".join(re.escape(n) for n in sorted(set(stock_names), key=lambda n: (-len(n), n)))) if stock_names else None
    parents = defaultdict(set)
    for parent, rows in relations.items():
        for row in rows:
            parents[row["name"]].add(parent)
    found = defaultdict(list)
    for article in articles:
        local = {}
        body = article["body"]
        title = article.get("title", "")
        # Do not repeat a title already present in the body.
        text = body if title in body else title + "。" + body
        if stock_pattern:
            text = stock_pattern.sub("个股", text)
        for clause in re.split(r"[，,。；;！？\n]", text):
            matches = list(pattern.finditer(clause))
            if not matches:
                continue
            # Separate opposing subjects even without a comma: 芯片走强而银行下跌.
            # A plain list (芯片、算力集体走强) shares the following predicate.
            boundaries = [0]
            for previous, following in zip(matches, matches[1:]):
                between = clause[previous.end():following.start()]
                if POSITIVE.search(between) or NEGATIVE.search(between) or re.search(r"而|但|却", between):
                    boundaries.append(following.start())
            boundaries.append(len(clause))
            for left, right in zip(boundaries, boundaries[1:]):
                positive, negative, risk = _direction(clause[left:right])
                direct = {tokens[m[0]] for m in matches if left <= m.start() < right}
                for name in direct | {p for n in direct for p in parents[n]}:
                    entry = local.setdefault(name, {"positive": False, "negative": False, "risk": False, "via": set()})
                    entry["positive"] |= positive
                    entry["negative"] |= negative
                    entry["risk"] |= risk
                    entry["via"].update(direct & {r["name"] for r in relations.get(name, [])})
        for name, flags in local.items():
            found[name].append({"id": article.get("id"), "title": article["title"], "url": article.get("url", ""),
                                "published_at": article["published_at"], "date": article["date"],
                                "kind": article.get("kind"), **flags, "via": sorted(flags["via"])})
    return found


def _daily(refs):
    days = defaultdict(lambda: {"positive": 0, "negative": 0, "neutral": 0, "risk": 0, "net": 0})
    for ref in refs:
        row = days[ref["date"]]
        weight = 2 if ref.get("kind") == "点评复盘" else 1
        for key in ("positive", "negative", "risk"):
            row[key] += int(ref[key])
        row["neutral"] += int(not ref["positive"] and not ref["negative"])
        row["net"] += weight * (int(ref["positive"]) - int(ref["negative"]))
    return [{"date": day, **values} for day, values in sorted(days.items())]


def _percent(row):
    try:
        number = float(str(row.get("change", "")).replace("%", ""))
        return number if math.isfinite(number) else None
    except (ValueError, TypeError):
        return None


def _dated_snapshot(snapshot):
    """Defend against a cached source assigned to the wrong report date."""
    sources = dict(snapshot.get('sources', {}))
    day = snapshot['target_date']
    for key in ('kpl', 'heat1', 'heat5', 'heat10'):
        source = sources.get(key, {})
        if not source.get('available'):
            continue
        stamp = (source.get('value') or {}).get('date') if key == 'kpl' else source.get('observed_at')
        if stamp and day_string(stamp) != day:
            sources[key] = {**source, 'available': False}
    return {**snapshot, 'sources': sources}


def calibrate(history, target):
    """Only completed earlier observations train weights. Unranked != negative.

    Deduplicate parent/subtheme observations by provider sector code per date.
    Outcome: next stored day (<=7 days later) is positive and in that day's top10.
    This censored sample is explicitly NOT a backtest or a trading win rate.
    """
    history = sorted((h for h in history if h.get("engine") == ENGINE and h.get("target_date", "") < target),
                     key=lambda h: h["target_date"])
    samples = []
    for before, after in zip(history, history[1:]):
        if not 0 < (date.fromisoformat(after["target_date"]) - date.fromisoformat(before["target_date"])).days <= 7:
            continue
        outcomes = {r["code"]: r for r in after.get("market_observations", [])}
        seen = set()
        for topic in before.get("topics", []):
            code = topic.get("observation_code")
            if not code or code in seen or code not in outcomes:
                continue
            seen.add(code)
            result = outcomes[code]
            if result.get("change") is None:
                continue
            samples.append({"day": before["target_date"], "features": topic["features"],
                            "continued": result["change"] > 0 and result["rank"] <= 10})
    days = len({s["day"] for s in samples})
    weights = dict(BASE_WEIGHTS)
    active = len(samples) >= 20 and days >= 5
    if active:
        baseline = (sum(s["continued"] for s in samples) + 2) / (len(samples) + 4)
        for key, base in BASE_WEIGHTS.items():
            selected = [s for s in samples if (s["features"].get(key) or 0) >= .5]
            if len(selected) >= 10:
                rate = (sum(s["continued"] for s in selected) + 10 * baseline) / (len(selected) + 10)
                weights[key] = base * min(1.25, max(.75, rate / baseline))
        total = sum(weights.values())
        weights = {k: round(v / total, 5) for k, v in weights.items()}
    return {"weights": weights, "samples": len(samples), "days": days, "active": active,
            "label": "已启用历史延续观察校准" if active else "历史样本积累中，使用初始证据权重",
            "outcome": "下次有记录日仍上涨且进入当日涨幅榜前10；未入榜不算失败，不是收益胜率"}


def synthesize(evidence, *, snapshots=(), history=()):
    target = day_string(evidence.get("target_date"))
    if not target:
        raise ValueError("热点提炼需要有效报告日期")
    start = (date.fromisoformat(target) - timedelta(days=NEWS_DAYS - 1)).isoformat()
    evidence = _dated_snapshot(evidence)
    available = {s["target_date"]: _dated_snapshot(s) for s in snapshots if start <= s.get("target_date", "") < target}
    available[target] = evidence
    snapshots = [available[d] for d in sorted(available)]
    articles = _news(snapshots, target)
    vocab, groups, relations = _vocabulary(snapshots, articles)
    stock_names = {s.get("name") for snap in snapshots for p in source_value(snap, "kpl", {}).get("plates", [])
                   for s in p.get("stocks", []) if len(s.get("name") or "") >= 3}
    mentions = _mentions(articles, vocab, relations, stock_names)
    calibration = calibrate(history, target)
    plates = source_value(evidence, "kpl", {}).get("plates", [])
    current_groups = defaultdict(list)
    for plate in plates:
        current_groups[canonical(plate.get("plate_name"))].append(plate)
    all_codes = {_code(s.get("code")) for p in plates for s in p.get("stocks", [])} - {""}
    max_count = max([1] + [int(p.get("stock_count") or len(p.get("stocks", []))) for p in plates])
    topics = []
    for name, node in sorted(vocab.items()):
        descendants = {r["name"] for r in relations.get(name, [])}
        relevant = {name} | descendants
        refs = mentions.get(name, [])
        trajectory = _daily(refs)
        today = next((r for r in trajectory if r["date"] == target), {})
        prior = [r for r in trajectory if r["date"] < target and (r["positive"] or r["negative"])]
        today_refs = [r for r in refs if r["date"] == target]
        current = current_groups.get(name, [])
        members = {_code(s.get("code")) for p in current for s in p.get("stocks", [])} - {""}
        count = len(members) or sum(int(p.get("stock_count") or 0) for p in current)
        rotations = []
        for days in (1, 5, 10):
            for rank, row in enumerate(source_value(evidence, f"heat{days}", []), 1):
                if canonical(row.get("plate_name")) in relevant:
                    rotations.append({"name": row["plate_name"], "code": row.get("plate_code"), "days": days,
                                      "rank": rank, "change": _percent(row), "related": canonical(row["plate_name"]) != name})
        anchors = [r for r in source_value(evidence, "anchors", [])
                   if day_string(r.get("time")) == target and canonical(r.get("name")) in relevant]
        up, down = sum(r.get("float") == "up" for r in anchors), sum(r.get("float") == "down" for r in anchors)
        one = [r for r in rotations if r["days"] == 1 and r["change"] is not None]
        positive_rotation = [r for r in one if r["change"] > 0]
        # A parent uses one best related sector, rather than accumulating a bonus
        # for every child. No summing different boards' constituent returns.
        rotation_feature = sum(weight * max((max(0, 1 - (r['rank'] - 1) / 30)
                                 for r in rotations if r['days'] == days and r['change'] is not None and r['change'] > 0), default=0)
                               for days, weight in ((1, .65), (5, .25), (10, .10)))
        old_positive = sum(r["net"] > 0 for r in prior)
        recent_net = sum((.72 ** (date.fromisoformat(target) - date.fromisoformat(r["date"])).days) *
                         max(-3, min(3, r["net"])) for r in trajectory)
        news_feature = max(0, min(1, recent_net / 6))
        if today.get("negative", 0) > today.get("positive", 0):
            news_feature = 0
        features = {
            "news": news_feature if articles else None,
            "rotation": rotation_feature if source_value(evidence, "heat1", []) else None,
            "breadth": min(1, math.log1p(count) / math.log1p(max_count)) if plates else None,
            "anchor": max(0, min(1, (up - down) / 3)) if source_value(evidence, "anchors", []) else None,
        }
        # Missing sources contribute no confirmation. Renormalizing one available
        # source to 100 would falsely imply broad corroboration.
        score = 100 * sum(calibration["weights"][k] * (v or 0) for k, v in features.items())
        confirmation = [label for label, yes in (("看盘正向", today.get("positive", 0) > today.get("negative", 0)),
                        ("题材样本", count >= 3), ("轮动上涨", bool(positive_rotation)), ("向上异动", up > down)) if yes]
        cooling = (today.get("negative", 0) > today.get("positive", 0) and not positive_rotation) or (down > up and not positive_rotation)
        if cooling:
            stage = "今日降温"
        elif today.get("negative") and today.get("positive"):
            stage = "分化活跃"
        elif any(r["net"] < 0 for r in prior[-2:]) and confirmation:
            stage = "分歧后修复"
        elif old_positive and today.get("positive"):
            stage = "多日活跃"
        elif not prior and today.get("positive"):
            stage = "窗口内新出现"
        elif confirmation:
            stage = "当日走强"
        else:
            stage = "证据待补"
        risks = []
        if today.get("negative"):
            risks.append(f"当日仍有 {today['negative']} 条走弱或分化表述")
        if today.get("risk"):
            risks.append(f"{today['risk']} 条含条件或风险表述，未按已发生的上涨计分")
        if any(r['negative'] for r in prior) and not today.get('negative'):
            risks.append("此前新闻存在走弱或内部分化，仍需后续行情验证持续性")
        if any(r["days"] == 10 and r["change"] is not None and r["change"] < 0 for r in rotations):
            risks.append("部分关联方向10日累计仍为负，短期走强尚未完全修复前期跌幅")
        if not prior:
            risks.append("窗口内缺少此前方向记录，不能据此认定是市场首次启动")
        if descendants and rotations:
            risks.append("细分榜单用于关联验证，不等同整个大板块的涨幅")
        prior_observation = next((t for h in sorted(history, key=lambda h: h.get("target_date", ""), reverse=True)
                                  if h.get("engine") == ENGINE and h.get("target_date", "") < target
                                  for t in h.get("topics", []) if t["name"] == name and t.get("kpl_share") is not None), None)
        share = count / len(all_codes) if members and all_codes else None
        share_change = round(share - prior_observation["kpl_share"], 4) if share is not None and prior_observation else None
        refs.sort(key=lambda r: (r["date"], r.get("kind") == "点评复盘", r["published_at"]), reverse=True)
        selected_refs = [r for r in refs if r['date'] == target][:3]
        for day in sorted({r['date'] for r in refs if r['date'] < target}, reverse=True):
            selected_refs.append(next(r for r in refs if r['date'] == day))
        topics.append({"name": name, "aliases": sorted(node["aliases"]), "origins": sorted(node["origins"]),
                       "group_names": sorted(groups.get(name, [])), "subthemes": relations.get(name, [])[:6],
                       "related_names": sorted(descendants),
                       "score": round(score, 1), "features": features, "stage": stage, "cooling": cooling,
                       "confirmations": confirmation, "trajectory": trajectory, "references": selected_refs[:9],
                       "rotations": rotations, "anchor_up": up, "anchor_down": down, "risks": risks,
                       "kpl_count": count, "kpl_share": share, "share_change": share_change,
                       "stocks": [{"code": _code(s.get("code")), "name": s.get("name"), "concept": s.get("core_concept")}
                                  for p in current for s in p.get("stocks", [])][:4],
                       "observation_code": (positive_rotation or one or [{}])[0].get("code"),
                       "today_positive": today.get("positive", 0), "today_negative": today.get("negative", 0)})
    topics.sort(key=lambda r: (-r["score"], -r["kpl_count"], r["name"]))
    eligible = []
    for topic in topics:
        if topic["cooling"] or len(topic["confirmations"]) < 2 or topic["score"] < 25:
            continue
        if any(topic["name"] in parent["related_names"] for parent in eligible):
            continue
        # If a subtheme scores first, later choose the corroborated parent and
        # preserve the child under its breakdown instead of duplicating cards.
        if any(topic["name"] in parent["related_names"] and
               parent["score"] >= 25 and len(parent["confirmations"]) >= 2 and not parent["cooling"] for parent in topics):
            continue
        eligible.append(topic)
    hot = eligible[:6]
    cooling = sorted((t for t in topics if t["cooling"]), key=lambda t: (-t["today_negative"], -t["anchor_down"], t["name"]))[:4]
    news_dates = sorted({a["date"] for a in articles})
    market_dates = sorted({s["target_date"] for s in snapshots if source_value(s, "kpl", {}).get('plates') or source_value(s, "heat1", [])})
    return {"schema": 1, "engine": ENGINE, "target_date": target, "hot": hot, "watchlist": eligible[6:9], "cooling": cooling, "topics": topics,
            "coverage": {"news_days": len(news_dates), "news_dates": news_dates, "articles": len(articles),
                         "market_days": len(market_dates), "market_dates": market_dates,
                         "vocabulary": len(vocab), "relations": sum(map(len, relations.values())),
                         "partial_news": any(not source_value(s, "watch", {}).get("complete") for s in snapshots)},
            "calibration": calibration,
            "market_observations": [{"code": r.get("plate_code"), "rank": i, "change": _percent(r)}
                                    for i, r in enumerate(source_value(evidence, "heat1", []), 1)]}


def learn_hot_themes(evidence, data_dir):
    """Rebuild today's observation idempotently; never read a future memory file."""
    target = evidence["target_date"]
    root = Path(data_dir)
    start = (date.fromisoformat(target) - timedelta(days=NEWS_DAYS - 1)).isoformat()
    memory_start = (date.fromisoformat(target) - timedelta(days=90)).isoformat()
    snapshots, history = [], []
    for path in sorted((root / "hot_theme_evidence").glob("????-??-??.json")):
        if start <= path.stem < target:
            snap = read_snapshot(path)
            if snap.get("target_date") == path.stem:
                snapshots.append(snap)
    for path in sorted((root / "hot_theme_learning").glob("????-??-??.json")):
        if memory_start <= path.stem < target:
            snap = read_snapshot(path)
            if snap.get("target_date") == path.stem:
                history.append(snap)
    result = synthesize(evidence, snapshots=snapshots, history=history)
    # One file per date; re-running never adds another training observation.
    _write(root / "hot_theme_learning" / f"{target}.json", result)
    return result
