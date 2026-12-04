"""Dated evidence for the hot-theme report: CLS watch, sector movement and KPL.

The web watch feed needs a signature for each page; the existing app client uses
a fixed signature and must remain unchanged. Undated heat rankings are snapshots
of the observation day, never silently backfilled into an earlier report.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, time, timedelta, timezone
import hashlib
import html
import json
from pathlib import Path
import re
from time import monotonic
from urllib.parse import urlencode

from data_sources.cls_client import CLSClient
from data_sources.kaipanla_client import KaiPanLaClient

CN = timezone(timedelta(hours=8))
SCHEMA = 1


def plain(value):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", str(value or "")))).strip()


def day_string(value):
    text = str(value or "").strip()
    try:
        if re.fullmatch(r"\d{8}", text):
            return datetime.strptime(text, "%Y%m%d").date().isoformat()
        return date.fromisoformat(text[:10]).isoformat()
    except ValueError:
        return ""


def article_time(value):
    try:
        return datetime.fromtimestamp(float(value), CN)
    except (ValueError, TypeError, OverflowError, OSError):
        return None


def _write(path, payload):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False), encoding="utf-8")
    temp.replace(path)


def read_snapshot(path):
    try:
        value = json.loads(Path(path).read_text(encoding="utf-8"))
        return value if isinstance(value, dict) and value.get("schema") == SCHEMA else {}
    except (OSError, ValueError):
        return {}


def classify_watch(title, body):
    """Prioritize editorial/recap posts without confusing user comments with news."""
    if re.search(r"点评|复盘|收评|午评|早评|盘前|盘后|解读|连板股分析|涨停分析|市场焦点股|市场回顾|盘面总结", title):
        return "点评复盘"
    if re.search(r"字辈|字头|谐音|玄学|名称炒作", title + " " + body):
        return "字辈线索"
    return "盘面快讯"


def fetch_watch(target_date, *, client=None, lookback_days=3, max_pages=16,
                budget_seconds=30, now=None):
    """Read a bounded window, keep publication times, and disclose partial coverage."""
    target = date.fromisoformat(day_string(target_date))
    now = now or datetime.now(CN)
    start = datetime.combine(target - timedelta(days=lookback_days - 1), time.min, CN)
    end = min(datetime.combine(target + timedelta(days=1), time.min, CN), now)
    client = client or CLSClient(timeout=6)
    cursor = int(end.timestamp())
    seen, items = set(), []
    complete, error, pages = False, "", 0
    deadline = monotonic() + budget_seconds
    for _ in range(max_pages):
        if monotonic() >= deadline:
            break
        params = {"app": "CailianpressWeb", "category": "watch", "os": "web",
                  "refresh_type": "1", "rn": "20", "sv": "7.7.5", "last_time": str(cursor)}
        signing = urlencode(sorted(params.items()))
        params["sign"] = hashlib.md5(hashlib.sha1(signing.encode()).hexdigest().encode()).hexdigest()
        try:
            resp = client.session.get("https://www.cls.cn/v1/roll/get_roll_list", params=params,
                                      timeout=min(6, max(0.1, deadline - monotonic())))
            resp.raise_for_status()
            payload = resp.json()
            if str(payload.get("code", payload.get("errno"))) not in ("0", "200"):
                raise ValueError("看盘接口返回非成功状态")
            rows = (payload.get("data") or {}).get("roll_data")
            if not isinstance(rows, list):
                raise ValueError("看盘接口结构不匹配")
        except (ValueError, TypeError, AttributeError, OSError) as exc:
            error = str(exc)
            break
        except Exception as exc:
            error = f"{type(exc).__name__}: {exc}"
            break
        pages += 1
        timestamps = []
        for row in rows:
            if not isinstance(row, dict) or row.get("is_ad") or not row.get("id"):
                continue
            stamp = article_time(row.get("ctime"))
            if stamp is None:
                continue
            timestamps.append(int(stamp.timestamp()))
            if stamp < start or stamp >= end or row["id"] in seen:
                continue
            seen.add(row["id"])
            title, body = plain(row.get("title")), plain(row.get("content") or row.get("brief"))
            items.append({"id": row["id"], "title": title or body[:60], "content": body,
                          "published_at": stamp.isoformat(), "date": stamp.date().isoformat(),
                          "kind": classify_watch(title, body),
                          "url": f"https://www.cls.cn/detail/{row['id']}",
                          "stocks": row.get("stock_list") or [], "plates": row.get("plate_list") or []})
        if timestamps and min(timestamps) < int(start.timestamp()):
            complete = True
            break
        if not timestamps:
            break  # Empty is not proof of full historical coverage.
        next_cursor = min(timestamps) - 1
        if next_cursor >= cursor:
            error = "看盘翻页游标未推进"
            break
        cursor = next_cursor
    return {"items": sorted(items, key=lambda x: x["published_at"], reverse=True),
            "complete": complete, "pages": pages, "error": error,
            "window_start": start.isoformat(), "window_end": end.isoformat(),
            "status": "完整窗口" if complete else ("部分覆盖" if items else "暂不可用")}


def collect_evidence(target_date, data_dir, *, refresh=False, now=None, fetchers=None):
    """Cache by report day. A failed refresh cannot replace earlier good evidence."""
    target_date = day_string(target_date)
    if not target_date:
        raise ValueError("需要有效的报告日期")
    now = now or datetime.now(CN)
    path = Path(data_dir) / "hot_theme_evidence" / f"{target_date}.json"
    cached = read_snapshot(path)
    if cached.get("target_date") != target_date:
        cached = {}
    if cached and not refresh:
        try:
            age = (now - datetime.fromisoformat(cached["observed_at"])).total_seconds()
            has_watch = cached.get('sources', {}).get('watch', {}).get('available')
            if (0 <= age < 900) or (target_date < now.date().isoformat() and has_watch):
                return cached
        except (KeyError, ValueError):
            pass
    jobs = fetchers or {
        "watch": lambda: fetch_watch(target_date, now=now),
        "anchors": lambda: CLSClient(timeout=6).get_transaction_anchor(target_date),
        "kpl": lambda: KaiPanLaClient(timeout=6).get_plate_resumption(),
        "heat1": lambda: CLSClient(timeout=6).get_fund_heat(num=30, way="change", days=1),
        "heat5": lambda: CLSClient(timeout=6).get_fund_heat(num=30, way="change", days=5),
        "heat10": lambda: CLSClient(timeout=6).get_fund_heat(num=30, way="change", days=10),
    }
    # Heat has no provider date. Do not call live heat when replaying a past day.
    jobs = {key: fn for key, fn in jobs.items()
            if key not in {"heat1", "heat5", "heat10"} or target_date == now.date().isoformat()}

    def run(item):
        key, fn = item
        try:
            return key, fn(), ""
        except Exception as exc:
            return key, None, f"{type(exc).__name__}: {exc}"

    result = {"schema": SCHEMA, "target_date": target_date, "observed_at": now.isoformat(), "sources": {}}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for key, value, error in pool.map(run, jobs.items()):
            if key == "kpl" and value and day_string(value.get("date")) != target_date:
                value, error = None, "接口交易日与报告日期不一致"
            if key == "anchors" and value:
                value = [v for v in value if day_string(v.get("time")) == target_date]
            ok = bool(value) and (key != "watch" or bool(value.get("items")))
            previous = cached.get("sources", {}).get(key, {})
            if not ok and previous.get("available"):
                failure = error or (value.get('error') if isinstance(value, dict) else '')
                result["sources"][key] = {**previous, "refresh_error": failure or "本次返回空，保留同日缓存"}
                continue
            if key == 'watch' and ok and previous.get('available'):
                prior = previous.get('value') or {}
                merged = {item['id']: item for item in prior.get('items', [])}
                merged.update({item['id']: item for item in value['items']})
                value['items'] = sorted(merged.values(), key=lambda item: item['published_at'], reverse=True)
                if prior.get('complete') and not value.get('complete'):
                    value['complete'] = True
                    value['status'] = '完整缓存窗口（本次部分更新）'
            result["sources"][key] = {"available": ok, "value": value,
                                      "observed_at": now.isoformat(), "error": error or ("" if ok else "未返回有效数据")}
    for key in ("heat1", "heat5", "heat10"):
        if key not in result["sources"]:
            result["sources"][key] = cached.get("sources", {}).get(key) or {
                "available": False, "value": [], "error": "历史日缺少当日轮动快照"}
    _write(path, result)
    return result


def source_value(evidence, key, default):
    source = evidence.get("sources", {}).get(key, {})
    return source.get("value") if source.get("available") else default
