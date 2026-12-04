"""Direct fallback adapters for limit-up and limit-down pools.

The endpoint contracts are based on the Apache-2.0 a-stock-data project
(simonlin1212/a-stock-data, V3.6.0), adapted to this project's provider model.
"""
from __future__ import annotations

from datetime import datetime, timezone
import re
import time

import pandas as pd
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

from limit_events import (
    COMMON_EVENT_FIELDS, LIMIT_EVENT_FIELDS, extract_limit_event_fields,
    limit_event_provenance,
)


SOURCE_COLUMNS = ["code", "name", "limit_count"]
# Only documented semantic names, never guessed numeric THS field IDs.
EASTMONEY_EVENT_ALIASES = {
    "first_limit_time": ("fbt",), "last_limit_time": ("lbt",),
    "limit_up_fund": ("fund",), "turnover_rate": ("hs",),
    "float_market_cap": ("ltsz",),
    "break_count": ("zbc",),
}
THS_EVENT_ALIASES = {
    "first_limit_time": ("first_limit_up_time",),
    "last_limit_time": ("last_limit_up_time",),
    "limit_up_fund": ("order_amount",),
    "amount": ("turnover",), "float_market_cap": ("currency_value",),
    "break_count": ("open_num",), "board_type": ("limit_up_type",),
}
DEFAULT_HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json,text/plain,*/*",
}
THS_FIELDS = (
    "199112,10,9001,330323,330324,330325,9002,330329,"
    "133971,133970,1968584,3475914,9003,9004"
)


def _retry_session() -> requests.Session:
    session = requests.Session()
    session.trust_env = False
    retry = Retry(
        total=2,
        connect=2,
        read=2,
        backoff_factor=0.4,
        status_forcelist=(429, 500, 502, 503, 504),
        allowed_methods=frozenset({"GET"}),
    )
    session.mount("https://", HTTPAdapter(max_retries=retry))
    return session


def _empty_frame() -> pd.DataFrame:
    return pd.DataFrame(columns=SOURCE_COLUMNS)


def _parse_limit_count(value) -> int:
    if value is None or (isinstance(value, float) and pd.isna(value)):
        return 1
    if isinstance(value, (int, float)):
        return max(1, int(value))
    matches = re.findall(r"(\d+)\s*板", str(value))
    return max(1, int(matches[-1])) if matches else 1


def _rows_to_frame(rows, *, count_key: str | None, aliases=None,
                   pool_type: str = "ZT", metadata=None) -> pd.DataFrame:
    if not isinstance(rows, list):
        raise ValueError("pool rows must be a list")
    metadata = metadata or {}
    if not rows:
        frame = _empty_frame()
        frame.attrs.update(metadata, discarded_rows=0, pool_type=pool_type,
                           population_scope="closing_limit_pool")
        return frame

    normalized = []
    discarded = 0
    for item in rows:
        if not isinstance(item, dict):
            discarded += 1
            continue
        code = str(item.get("c", item.get("code", ""))).strip()
        if not re.fullmatch(r"\d{6}", code):
            discarded += 1
            continue
        name = str(item.get("n", item.get("name", "")) or "").strip()
        count = _parse_limit_count(item.get(count_key) if count_key else None)
        row = {"code": code, "name": name, "limit_count": count}
        # fund/fbt/lbt/zbc in a DOWN pool do not describe up-limit events.
        # Explicit canonical up-event facts, if supplied, remain unambiguous.
        fields = (LIMIT_EVENT_FIELDS if pool_type == "ZT" else
                  tuple(field for field in LIMIT_EVENT_FIELDS
                        if field in COMMON_EVENT_FIELDS or field in item))
        field_aliases = (aliases if pool_type == "ZT" else
                         {key: value for key, value in (aliases or {}).items()
                          if key in COMMON_EVENT_FIELDS})
        row.update(extract_limit_event_fields(item, aliases=field_aliases, fields=fields))
        row.update(limit_event_provenance(item, metadata))
        normalized.append(row)
    if not normalized:
        raise ValueError("pool contains no valid stock rows")
    frame = pd.DataFrame(normalized, columns=SOURCE_COLUMNS)
    extra_columns = dict.fromkeys(key for row in normalized for key in row
                                 if key not in SOURCE_COLUMNS)
    for column in extra_columns:
        # pandas must not turn an absent count into NaN or False into numpy.bool_.
        frame[column] = pd.Series([row.get(column) for row in normalized], dtype=object)
    frame.attrs.update(metadata, discarded_rows=discarded, pool_type=pool_type,
                       population_scope="closing_limit_pool")
    return frame

class EastmoneyLimitPoolSource:
    """Direct push2ex adapter for the Eastmoney limit pools."""

    BASE_URL = "https://push2ex.eastmoney.com"
    UT = "7eea3edcaed734bea9cbfc24409ed989"

    def __init__(self, session=None, min_interval: float = 1.0,
                 clock=None, sleep=None, now=None):
        self.session = session or _retry_session()
        self.min_interval = max(0.0, float(min_interval))
        self.clock = clock or time.monotonic
        self.sleep = sleep or time.sleep
        self._last_call = None
        self.now = now or (lambda: datetime.now(timezone.utc))

    def fetch_zt(self, date: str) -> pd.DataFrame:
        return self._fetch("getTopicZTPool", "fbt:asc", date, "lbc")

    def fetch_dt(self, date: str) -> pd.DataFrame:
        return self._fetch("getTopicDTPool", "fund:asc", date, None)

    def _fetch(self, endpoint: str, sort: str, date: str,
               count_key: str | None) -> pd.DataFrame:
        self._throttle()
        params = {
            "ut": self.UT,
            "dpt": "wz.ztzt",
            "Pageindex": 0,
            "pagesize": 10000,
            "sort": sort,
            "date": datetime.strptime(date[:10], "%Y-%m-%d").strftime("%Y%m%d"),
        }
        response = self.session.get(
            f"{self.BASE_URL}/{endpoint}",
            params=params,
            headers={**DEFAULT_HEADERS, "Referer": "https://quote.eastmoney.com/"},
            timeout=10,
        )
        response.raise_for_status()
        payload = response.json()
        if not isinstance(payload, dict) or payload.get("rc") != 0:
            rc = payload.get("rc") if isinstance(payload, dict) else "missing"
            raise ValueError(f"response business error rc={rc}")
        data = payload.get("data") if isinstance(payload, dict) else None
        if not isinstance(data, dict) or "pool" not in data:
            raise ValueError("response missing data.pool")
        return _rows_to_frame(
            data["pool"], count_key=count_key, aliases=EASTMONEY_EVENT_ALIASES,
            pool_type="ZT" if count_key else "DT",
            metadata=limit_event_provenance(
                data, payload, trade_date=date[:10], source="eastmoney_push2ex",
                fetched_at=self.now(), date_aliases=("qdate",),
            ),
        )

    def _throttle(self) -> None:
        if self._last_call is not None:
            wait = self.min_interval - (self.clock() - self._last_call)
            if wait > 0:
                self.sleep(wait)
        self._last_call = self.clock()


class ThsLimitUpSource:
    """Independent-domain fallback for the THS limit-up explanation pool."""

    URL = "https://data.10jqka.com.cn/dataapi/limit_up/limit_up_pool"

    def __init__(self, session=None, now=None):
        if session is None:
            session = requests.Session()
            session.trust_env = False
        self.session = session
        self.now = now or (lambda: datetime.now(timezone.utc))

    def fetch_zt(self, date: str) -> pd.DataFrame:
        response = self.session.get(
            self.URL,
            params={
                "page": 1,
                "limit": 200,
                "field": THS_FIELDS,
                "filter": "HS,GEM2STAR",
                "order_field": "330324",
                "order_type": "0",
                "date": datetime.strptime(date[:10], "%Y-%m-%d").strftime("%Y%m%d"),
            },
            headers=DEFAULT_HEADERS,
            timeout=10,
        )
        response.raise_for_status()
        payload = response.json()
        if not isinstance(payload, dict) or payload.get("status_code") != 0:
            status = payload.get("status_code") if isinstance(payload, dict) else "missing"
            raise ValueError(f"response business error status_code={status}")
        data = payload.get("data") if isinstance(payload, dict) else None
        if (not isinstance(data, dict) or "info" not in data
                or not isinstance(data["info"], list)):
            raise ValueError("response missing data.info")
        return _rows_to_frame(
            data["info"], count_key="high_days", aliases=THS_EVENT_ALIASES,
            metadata=limit_event_provenance(data, payload, trade_date=date[:10],
                                            source="ths_limit_up", fetched_at=self.now()),
        )


class KaiPanLaLimitPoolSource:
    """Direct adapter for KaiPanLa limit-up ladder and reasons."""

    def __init__(self, client=None, now=None):
        from .kaipanla_client import KaiPanLaClient
        self.client = client or KaiPanLaClient()
        self.now = now or (lambda: datetime.now(timezone.utc))

    def fetch_zt(self, date: str) -> pd.DataFrame:
        tianti = self.client.get_zhangting_tianti()
        stocks = tianti.get("stocks", [])
        if not stocks:
            raise ValueError("KaiPanLa returned empty tianti stocks")
        rows = []
        for s in stocks:
            rows.append({
                "code": s["code"],
                "name": s["name"],
                "limit_count": s.get("height", 1),
                "first_limit_time": s.get("first_limit_time"),
                "float_market_cap": s.get("float_market_val"),
                "plate_name": s.get("plate_name"),
            })
        return _rows_to_frame(
            rows, count_key="limit_count", aliases=None,
            metadata=limit_event_provenance(
                {}, {}, trade_date=date[:10], source="kaipanla_tianti", fetched_at=self.now()
            ),
        )


class ClsLimitPoolSource:
    """Direct adapter for CLS continuous limit-up analysis."""

    def __init__(self, client=None, now=None):
        from .cls_client import CLSClient
        self.client = client or CLSClient()
        self.now = now or (lambda: datetime.now(timezone.utc))

    def fetch_zt(self, date: str) -> pd.DataFrame:
        date_param = datetime.strptime(date[:10], "%Y-%m-%d").strftime("%Y%m%d")
        resp = self.client._get(self.client.QUOTE_BASE, "/v2/quote/a/plate/up_down_analysis",
                                date=date_param, up_limit=1)
        data = resp.get("data", {})
        ladder_groups = data.get("continuous_limit_up", [])
        if not ladder_groups:
            raise ValueError("CLS returned empty continuous_limit_up groups")
        rows = []
        for group in ladder_groups:
            height = group.get("height", 1)
            for s in group.get("stock_list", []):
                raw_code = s.get("secu_code", "")
                code = re.sub(r"[^\d]", "", raw_code)
                if len(code) == 6:
                    rows.append({
                        "code": code,
                        "name": s.get("secu_name", ""),
                        "limit_count": height,
                    })
        if not rows:
            raise ValueError("CLS parsed 0 valid limit up stocks")
        return _rows_to_frame(
            rows, count_key="limit_count", aliases=None,
            metadata=limit_event_provenance(
                data, resp, trade_date=date[:10], source="cls_up_down", fetched_at=self.now()
            ),
        )

