# -*- coding: utf-8 -*-
"""同日个股板块、细分概念与涨停领涨原因提取助手（仅读取本地已缓存证据，不触发额外网络请求）。"""
from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any

from paths import DATA_DIR

_CACHE: dict[str, dict[str, dict[str, Any]]] = {}


def _clean_code(value: Any) -> str:
    text = re.sub(r"^(?:sh|sz|bj)", "", str(value or "").strip().lower())
    if "." in text:
        text = text.split(".")[0]
    return text.zfill(6) if text.isdigit() and len(text) <= 6 else ""


def _normalize_day(report_date: Any) -> str:
    digits = re.sub(r"\D", "", str(report_date or ""))
    if len(digits) >= 8:
        return f"{digits[:4]}-{digits[4:6]}-{digits[6:8]}"
    return ""


def _summarize_reason(raw: Any, limit: int = 88) -> str:
    text = re.sub(r"\s+", " ", str(raw or "")).strip()
    if not text:
        return ""
    # 去掉过于冗长的“据2026年半年报/投资者关系活动记录表”模板前缀，保留核心业务事实
    text = re.sub(r"据\d{4}年[^，。；：:\s]{1,24}(?:表示|公告|称)?[，,:：\s]*", "", text)
    text = re.sub(r"\s+", " ", text).strip(" ；;，,")
    if len(text) <= limit:
        return text
    return text[:limit - 1].rstrip(" ，,;；:：") + "…"


def load_kpl_stock_map(report_date: Any, *, data_dir: str | Path | None = None) -> dict[str, dict[str, Any]]:
    """读取 data/hot_theme_evidence/{day}.json 的 KPL 板块、概念标签、封单额与领涨原因。"""
    day_iso = _normalize_day(report_date)
    if not day_iso:
        return {}
    base_dir = Path(data_dir or DATA_DIR)
    cache_key = f"{base_dir}:{day_iso}"
    if cache_key in _CACHE:
        return _CACHE[cache_key]

    path = base_dir / "hot_theme_evidence" / f"{day_iso}.json"
    if not path.exists():
        return {}
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}

    kpl = ((payload.get("sources") or {}).get("kpl") or {}).get("value") or {}
    plates = kpl.get("plates") if isinstance(kpl, dict) else []
    stock_map: dict[str, dict[str, Any]] = {}
    for plate in plates or []:
        if not isinstance(plate, dict):
            continue
        plate_name = str(plate.get("plate_name") or "").strip()
        for stock in plate.get("stocks") or []:
            if not isinstance(stock, dict):
                continue
            code = _clean_code(stock.get("code") or stock.get("symbol"))
            if not code:
                continue
            entry = stock_map.setdefault(code, {
                "plates": [],
                "concepts": [],
                "tags": [],
                "reason": "",
                "order_amount_yi": None,
            })
            if plate_name and plate_name not in entry["plates"]:
                entry["plates"].append(plate_name)
            core = str(stock.get("core_concept") or "").strip()
            if core and core not in entry["concepts"]:
                entry["concepts"].append(core)
            for tag in re.split(r"[、,，/]+", str(stock.get("tags") or "")):
                tag = tag.strip()
                if tag and tag not in entry["tags"]:
                    entry["tags"].append(tag)
            if not entry["reason"]:
                entry["reason"] = _summarize_reason(stock.get("reason_text"))
            raw_amt = stock.get("order_amount")
            try:
                amt = float(raw_amt) if raw_amt is not None else 0.0
            except (TypeError, ValueError):
                amt = 0.0
            if amt > 0:
                amt_yi = round(amt / 1e8, 2)
                if entry["order_amount_yi"] is None or amt_yi > entry["order_amount_yi"]:
                    entry["order_amount_yi"] = amt_yi

    result: dict[str, dict[str, Any]] = {}
    for code, entry in stock_map.items():
        merged_concepts = list(dict.fromkeys(entry["concepts"] + entry["tags"]))
        result[code] = {
            "plate": " / ".join(entry["plates"][:3]),
            "concept": " / ".join(merged_concepts[:3]),
            "tags": "、".join(merged_concepts[:4]),
            "leading_reason": entry["reason"],
            "order_amount_yi": entry["order_amount_yi"],
        }
    _CACHE[cache_key] = result
    return result


def build_stock_reason_text(row: dict[str, Any]) -> str:
    """把个股的概念、封单与领涨原因拼成紧凑的单行说明。"""
    parts = []
    concept = str(row.get("concept") or row.get("sub") or "").strip()
    plate = str(row.get("kpl_plate") or "").strip()
    tags_or_concept = concept or plate
    if tags_or_concept:
        parts.append(f"概念：{tags_or_concept}")
    order_yi = row.get("order_amount_yi")
    if isinstance(order_yi, (int, float)) and order_yi > 0:
        parts.append(f"封单 {order_yi:.2f}亿")
    reason = str(row.get("leading_reason") or "").strip()
    if reason:
        parts.append(reason)
    return " · ".join(parts)
