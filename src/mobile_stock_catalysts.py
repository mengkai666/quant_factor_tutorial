# -*- coding: utf-8 -*-
"""APP 端个股板块、概念、涨停原因与财联社电报新闻催化融合模块。

整合两路核心数据源：
1. 开盘啦 (KaiPanLaClient.get_plate_resumption + 本地 hot_theme_evidence 快照兜底)：
   分属板块、核心概念、题材标签与涨停长文本原因。
2. 财联社 (CLSClient.get_stock_up_reason + get_telegraph_list / dingpan.live)：
   `/quote/stock/up_reason` 板块与业务逻辑、以及实时电报直击/同题材消息催化。
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
from typing import Any, Dict, Iterable, List

from paths import DATA_DIR

_CN_TZ = timezone(timedelta(hours=8))
_GENERIC_PLATES = {"其他", "其它", "未知", "待定", "核心", "主线热点", "主线风向标", "重点自选", ""}
_GENERIC_TAGS = {"国有企业", "地方国企", "央企", "央国企", "融资融券", "深股通", "沪股通", "转融券", "专精特新"}
_GENERIC_KW = {"概念", "板块", "题材", "主线", "核心", "龙头", "个股", "股票", "科技", "集团", "股份", "行业"}


def _clean_code6(value: Any) -> str:
    digits = "".join(ch for ch in str(value or "") if ch.isdigit())
    return digits[-6:] if len(digits) >= 6 else ""


def _to_cls_symbol(value: Any) -> str:
    raw = str(value or "").strip().lower()
    code6 = _clean_code6(raw)
    if not code6:
        return ""
    if raw[:2] in ("sh", "sz", "bj"):
        return raw[:2] + code6
    if code6.startswith(("4", "8", "92")):
        return "bj" + code6
    if code6.startswith(("6", "9")):
        return "sh" + code6
    return "sz" + code6


def _clean_reason_text(raw: Any, limit: int = 160) -> str:
    text = re.sub(r"\s+", " ", str(raw or "")).strip()
    if not text:
        return ""
    text = re.sub(r"据\d{4}年[^，。；：:\s]{1,24}(?:表示|公告|称)?[，,:：\s]*", "", text)
    text = re.sub(r"\s+", " ", text).strip(" ；;，,")
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip(" ，,;；:：") + "…"


def _split_tokens(text: Any) -> List[str]:
    items = [t.strip() for t in re.split(r"[+、,，/|；;\s]+", str(text or "")) if t.strip()]
    return [t for t in items if t not in _GENERIC_PLATES]


def _format_telegraph_time(ts: Any) -> str:
    try:
        val = int(float(ts))
        if val > 10**12:
            val //= 1000
        if val > 10**9:
            return datetime.fromtimestamp(val, tz=_CN_TZ).strftime("%m-%d %H:%M")
    except (TypeError, ValueError, OSError):
        pass
    text = str(ts or "").strip()
    if len(text) >= 16 and text[4] == "-":
        return text[5:16].replace("T", " ")
    return text[:16]


def _build_kpl_index(plate_resumption: Dict[str, Any] | None, report_date: str) -> Dict[str, Dict[str, Any]]:
    index: Dict[str, Dict[str, Any]] = {}
    plates = (plate_resumption or {}).get("plates") if isinstance(plate_resumption, dict) else None
    if plates:
        for plate in plates:
            if not isinstance(plate, dict):
                continue
            p_name = str(plate.get("plate_name") or "").strip()
            for stock in plate.get("stocks") or []:
                if not isinstance(stock, dict):
                    continue
                code6 = _clean_code6(stock.get("code") or stock.get("symbol"))
                if not code6:
                    continue
                cur = index.setdefault(code6, {
                    "plates": [],
                    "core_concepts": [],
                    "tags": [],
                    "reason": "",
                })
                if p_name and p_name not in _GENERIC_PLATES and p_name not in cur["plates"]:
                    cur["plates"].append(p_name)
                for c in _split_tokens(stock.get("core_concept")):
                    if c not in cur["core_concepts"]:
                        cur["core_concepts"].append(c)
                for t in _split_tokens(stock.get("tags")):
                    if t not in cur["tags"]:
                        cur["tags"].append(t)
                r_txt = _clean_reason_text(stock.get("reason_text"), limit=150)
                if r_txt and len(r_txt) > len(cur["reason"]):
                    cur["reason"] = r_txt

    if not index and report_date:
        try:
            from stock_evidence import load_kpl_stock_map
            cached = load_kpl_stock_map(report_date)
            for code6, item in cached.items():
                index[code6] = {
                    "plates": _split_tokens(item.get("plate")),
                    "core_concepts": _split_tokens(item.get("concept")),
                    "tags": _split_tokens(item.get("tags")),
                    "reason": str(item.get("leading_reason") or "").strip(),
                }
        except Exception:
            pass
    return index


def _load_cls_up_reasons(cls_client: Any, symbols: Iterable[str]) -> Dict[str, Dict[str, Any]]:
    result: Dict[str, Dict[str, Any]] = {}
    if cls_client is None:
        return result
    batch_codes = sorted({s for s in (_to_cls_symbol(c) for c in symbols) if s})
    if not batch_codes:
        return result

    raw_map: Dict[str, str] = {}
    for start in range(0, len(batch_codes), 40):
        chunk = batch_codes[start : start + 40]
        try:
            got = cls_client.get_stock_up_reason(chunk) or {}
            if isinstance(got, dict):
                raw_map.update(got)
        except Exception:
            continue

    for sym, text in raw_map.items():
        code6 = _clean_code6(sym)
        if not code6 or not isinstance(text, str) or not text.strip():
            continue
        if "|" in text:
            head, body = text.split("|", 1)
        else:
            head, body = "", text
        result[code6] = {
            "concepts": _split_tokens(head),
            "reason": _clean_reason_text(body, limit=150),
        }
    return result


def _collect_telegraphs(cls_client: Any, dingpan_module: Dict[str, Any] | None, report_date: str) -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []
    seen: set[str] = set()

    def _add(rows: Iterable[Any], *, default_source: str = "财联社电报") -> None:
        for row in rows or []:
            if not isinstance(row, dict):
                continue
            title = str(row.get("title") or "").strip()
            content = str(row.get("content") or row.get("brief") or "").strip()
            if not (title or content):
                continue
            key = f"{row.get('id') or ''}|{title[:60] or content[:60]}"
            if key in seen:
                continue
            seen.add(key)
            stock_codes = {_clean_code6(s.get("code") or s.get("StockID")) for s in (row.get("stock_list") or []) if isinstance(s, dict)}
            stock_names = {str(s.get("name") or s.get("Name") or "").strip() for s in (row.get("stock_list") or []) if isinstance(s, dict)}
            plate_names = {str(p.get("name") or "").strip() for p in (row.get("plate_list") or []) if isinstance(p, dict)}
            items.append({
                "title": title or _clean_reason_text(content, limit=64),
                "brief": _clean_reason_text(row.get("brief") or content, limit=110),
                "full_text": f"{title} {content}",
                "time_str": _format_telegraph_time(row.get("time") or row.get("published_at") or ""),
                "is_red": bool(row.get("is_red") or str(row.get("level") or "").upper() in {"A", "B"}),
                "stock_codes": stock_codes - {""},
                "stock_names": stock_names - {""},
                "plate_names": plate_names - {""},
                "source": default_source,
            })

    if isinstance(dingpan_module, dict):
        _add(dingpan_module.get("live") or [])
        th = dingpan_module.get("telegraph_highlights") or {}
        if isinstance(th, dict):
            _add(th.get("top3") or [])
            _add(th.get("important") or [])

    if cls_client is not None and len(items) < 60:
        try:
            _add(cls_client.get_telegraph_list(category="", rn=80) or [])
        except Exception:
            pass
        try:
            _add(cls_client.get_telegraph_list(category="red", rn=40) or [])
        except Exception:
            pass

    if report_date:
        ev_path = Path(DATA_DIR) / "hot_theme_evidence" / f"{report_date}.json"
        if ev_path.exists():
            try:
                ev = json.loads(ev_path.read_text(encoding="utf-8"))
                watch_rows = ((ev.get("sources") or {}).get("watch") or {}).get("value", {}).get("items") or []
                for w in watch_rows:
                    if not isinstance(w, dict):
                        continue
                    _add([{
                        "id": w.get("url") or w.get("title"),
                        "title": w.get("title") or "",
                        "brief": _clean_reason_text(w.get("content") or "", limit=110),
                        "content": w.get("content") or "",
                        "time": w.get("published_at") or "",
                        "is_red": w.get("kind") == "点评复盘",
                        "stock_list": w.get("stocks") or [],
                        "plate_list": [],
                    }], default_source="财联社看盘")
            except Exception:
                pass
    return items


def _match_telegraph_catalysts(
    *,
    name: str,
    code6: str,
    keywords: List[str],
    telegraphs: List[Dict[str, Any]],
    limit: int = 2,
) -> List[Dict[str, Any]]:
    scored: List[tuple[int, Dict[str, Any]]] = []
    clean_kws = [
        kw for kw in dict.fromkeys(keywords)
        if len(kw) >= 2 and kw not in _GENERIC_KW and kw not in _GENERIC_PLATES and kw not in _GENERIC_TAGS
    ]
    for idx, item in enumerate(telegraphs):
        full_text = item["full_text"]
        direct = (
            (code6 and code6 in item["stock_codes"])
            or (name and (name in item["stock_names"] or name in full_text))
        )
        score = 0
        if direct:
            score = 120
            match_type = "个股直击"
        else:
            hit_plates = sum(1 for kw in clean_kws if any(kw in p or p in kw for p in item["plate_names"]))
            hit_text = sum(1 for kw in clean_kws if kw in full_text)
            if hit_plates or hit_text:
                score = hit_plates * 25 + hit_text * 15
                match_type = "题材催化"
            else:
                continue
        if item["is_red"]:
            score += 8
        # 优先保留靠前的最新快讯，同时按匹配度排序
        scored.append((score * 1000 - idx, {
            "title": item["title"],
            "brief": item["brief"],
            "time_str": item["time_str"],
            "is_red": item["is_red"],
            "match_type": match_type,
            "source": item.get("source") or "财联社电报",
        }))

    scored.sort(key=lambda pair: pair[0], reverse=True)
    picked: List[Dict[str, Any]] = []
    seen_titles: set[str] = set()
    for _, news in scored:
        key = news["title"][:45]
        if key in seen_titles:
            continue
        seen_titles.add(key)
        picked.append(news)
        if len(picked) >= limit:
            break
    return picked


def _merge_limit_reason(kpl_reason: str, cls_reason: str) -> tuple[str, str]:
    sources: List[str] = []
    if kpl_reason:
        sources.append("开盘啦")
    if cls_reason:
        sources.append("财联社")

    if kpl_reason and cls_reason:
        # 提取两段首尾句去重互补，避免字数过长
        k_head = kpl_reason[:24]
        if k_head and k_head in cls_reason:
            merged = cls_reason if len(cls_reason) >= len(kpl_reason) else kpl_reason
        elif cls_reason[:20] in kpl_reason:
            merged = kpl_reason
        else:
            merged = f"{_clean_reason_text(kpl_reason, limit=95)}；【财联社补充】{_clean_reason_text(cls_reason, limit=85)}"
        return merged, "开盘啦+财联社"
    if kpl_reason:
        return kpl_reason, "开盘啦"
    if cls_reason:
        return cls_reason, "财联社"
    return "", ""


def enrich_mobile_bundle_stock_catalysts(
    *,
    cls_client: Any = None,
    plate_resumption: Dict[str, Any] | None = None,
    dingpan_module: Dict[str, Any] | None = None,
    mood_module: Dict[str, Any] | None = None,
    focus_stocks: List[Dict[str, Any]] | None = None,
    strategy_module: Dict[str, Any] | None = None,
    report_date: str = "",
) -> None:
    """原地补齐 APP 各板块个股的板块归属、核心概念、涨停原因与财联社电报催化。"""
    targets: List[tuple[Dict[str, Any], str]] = []
    for row in (mood_module or {}).get("tianti_stocks") or []:
        if isinstance(row, dict):
            targets.append((row, str(row.get("plate_name") or "")))
    for row in focus_stocks or []:
        if isinstance(row, dict):
            targets.append((row, str(row.get("sector") or "")))
    for card in (strategy_module or {}).get("baotuan_stock_targets") or []:
        if not isinstance(card, dict):
            continue
        card_sector = str(card.get("sector") or "")
        for detail in card.get("stock_details") or []:
            if isinstance(detail, dict):
                targets.append((detail, card_sector))

    if not targets:
        return

    all_codes = [row.get("code") or row.get("symbol") for row, _ in targets]
    kpl_map = _build_kpl_index(plate_resumption, report_date)
    cls_map = _load_cls_up_reasons(cls_client, all_codes)
    telegraphs = _collect_telegraphs(cls_client, dingpan_module, report_date)

    for row, fallback_sector in targets:
        code6 = _clean_code6(row.get("code") or row.get("symbol"))
        name = str(row.get("name") or "").strip()
        kpl_info = kpl_map.get(code6) or {}
        cls_info = cls_map.get(code6) or {}

        # 1. 分属板块（拒绝无意义的 "其他"）
        raw_sector = str(row.get("plate_name") or row.get("sector") or fallback_sector or "").strip()
        kpl_plates = [p for p in (kpl_info.get("plates") or []) if p not in _GENERIC_PLATES]
        cls_concepts = [c for c in (cls_info.get("concepts") or []) if c not in _GENERIC_PLATES and c not in _GENERIC_TAGS]
        if raw_sector not in _GENERIC_PLATES:
            plate_label = raw_sector
        elif kpl_plates:
            plate_label = kpl_plates[0]
        elif cls_concepts:
            plate_label = cls_concepts[0]
        else:
            plate_label = "主线概念"

        # 2. 核心概念列表（优先开盘啦核心概念 + 财联社概念，其次补过滤后的题材标签）
        ordered_concepts: List[str] = []
        for candidate in [
            *(kpl_info.get("core_concepts") or []),
            *cls_concepts,
            *kpl_plates,
            *(kpl_info.get("tags") or []),
        ]:
            clean = str(candidate or "").strip()
            if clean and clean not in _GENERIC_PLATES and clean not in _GENERIC_TAGS and clean not in ordered_concepts:
                ordered_concepts.append(clean)
        concept_tags = ordered_concepts[:4]

        # 3. 涨停 / 核心驱动原因（开盘啦 + 财联社互证互补）
        limit_reason, reason_source = _merge_limit_reason(
            str(kpl_info.get("reason") or ""),
            str(cls_info.get("reason") or ""),
        )

        # 4. 对应新闻消息催化（财联社电报直击 + 同板块高优催化）
        kw_pool = [plate_label, *concept_tags, fallback_sector]
        catalyst_news = _match_telegraph_catalysts(
            name=name,
            code6=code6,
            keywords=kw_pool,
            telegraphs=telegraphs,
            limit=2,
        )

        if not row.get("sector") or row.get("sector") in _GENERIC_PLATES:
            row["sector"] = plate_label
        if not row.get("plate_name") or row.get("plate_name") in _GENERIC_PLATES:
            row["plate_name"] = plate_label
        row["sector_label"] = plate_label
        row["concept_tags"] = concept_tags
        if limit_reason:
            row["limit_reason"] = limit_reason
            row["reason_source"] = reason_source
        row["catalyst_news"] = catalyst_news
