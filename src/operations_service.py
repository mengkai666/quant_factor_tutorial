"""Read-only views over existing artifacts; never recalculate trading decisions."""
from __future__ import annotations

import csv
from datetime import date, datetime
import hashlib
import json
from pathlib import Path
import threading

from runtime_state import AlertJournal, JobTracker, atomic_json, atomic_text, read_json, timestamp
from strategy_evidence import inspect_strategy_evidence


BLOCK_NAMES = {
    "market_overview": "市场概况", "market_heat": "市场热度", "limit_performance": "涨停表现",
    "fund_heat": "资金热力", "index_quotes": "指数行情", "ranking": "个股排行",
    "plate_ranking": "板块排行", "commentary": "市场解读", "blasting": "炸板异动",
    "live": "快讯", "tuyere": "风口", "mainline": "主线", "tuyere_detail": "风口详情",
    "tuyere_drill": "风口成分", "big_rise": "大涨股", "zt_bao": "涨停宝",
    "bse_banner": "北交所概览", "bse": "北交所", "drill": "个股详情",
    "zt_panorama": "涨停全景", "plate_detail": "板块详情", "up_reason": "涨停原因",
    "anchor": "核心锚点", "trading_days": "交易日历", "extra": "补充数据", "us_mapping": "美股映射",
}


def _dict(value):
    return value if isinstance(value, dict) else {}


def _date(value) -> str | None:
    try:
        text = str(value)
        return text if date.fromisoformat(text).isoformat() == text else None
    except (ValueError, TypeError):
        return None


def expected_report_date(calendar_path: Path, observed_at: str) -> str | None:
    """Use a covering exchange calendar and the existing 16:00 close cutoff."""
    try:
        with calendar_path.open(encoding="utf-8-sig", newline="") as f:
            days = sorted({d for row in csv.DictReader(f) if (d := _date(row.get("trade_date")))})
        now = datetime.fromisoformat(observed_at)
        today = now.date().isoformat()
        if not days or days[-1] < today:
            return None
        completed = [d for d in days if d < today or (d == today and now.hour >= 16)]
        return completed[-1] if completed else None
    except (OSError, ValueError):
        return None


class OperationsService:
    def __init__(self, root: Path, *, data_dir: Path | None = None):
        self.root = Path(root)
        self.data_dir = Path(data_dir) if data_dir is not None else self.root / "data"
        runtime = self.root / "output" / "runtime"
        self.jobs = JobTracker(runtime)
        self.alerts = AlertJournal(runtime / "alerts.json")
        self._guard = threading.Lock()

    def snapshot(self) -> dict:
        with self._guard:
            return self._snapshot()

    def _snapshot(self) -> dict:
        observed_at = timestamp()
        bundle = read_json(self.root / "mobile_app" / "bundle.json")
        meta = _dict(bundle.get("meta"))
        strategy = _dict(bundle.get("tab_strategy"))
        dingpan = _dict(bundle.get("tab_dingpan"))
        report_date = _date(strategy.get("report_date")) or _date(meta.get("report_date"))
        target_date = _date(strategy.get("target_date")) or _date(meta.get("target_date"))
        market_date = _date(_dict(dingpan.get("trading_days")).get("closest"))
        expected_date = expected_report_date(self.data_dir / "trading_calendar_cache.csv", observed_at)
        freshness = "unknown"
        if report_date and expected_date:
            freshness = "current" if report_date == expected_date else ("stale" if report_date < expected_date else "ahead")
        quality_raw = read_json(self.data_dir / "market_data_quality.json")
        checked_date = _date(quality_raw.get("target_date"))
        # A cached passing result for a different date does not validate this report.
        if not quality_raw:
            quality_status = "unavailable"
        elif not checked_date or not report_date:
            quality_status = "unknown"
        elif checked_date != report_date:
            quality_status = "date_mismatch"
        elif quality_raw.get("critical"):
            quality_status = "failed"
        elif quality_raw.get("ok") is True:
            quality_status = "passed"
        elif quality_raw.get("ok") is False:
            quality_status = "failed"
        else:
            quality_status = "unknown"

        sources = _dict(dingpan.get("sources")) or _dict(meta.get("dingpan_sources"))
        unavailable = dingpan.get("unavailable") or []
        if not isinstance(unavailable, list):
            unavailable = []
        keys = sorted(set(sources) | {str(x) for x in unavailable})
        source_rows = [{"key": k, "label": BLOCK_NAMES.get(k, k), "source": sources.get(k) or None,
                        "status": "unavailable" if k in unavailable or not sources.get(k) else "available"}
                       for k in keys]
        issues = []

        def issue(key, title, detail, severity="warning"):
            issues.append({"key": key, "title": title, "detail": detail, "severity": severity})

        if not bundle:
            issue("bundle_missing", "数据包无法读取", "尚未生成数据包或文件损坏，请运行数据更新。", "error")
        if quality_status != "passed":
            labels = {"unavailable": "未找到质量检查", "unknown": "质量状态待核验",
                      "date_mismatch": "质量检查日期与报告不一致", "failed": "质量检查未通过"}
            issue("quality", labels[quality_status],
                  f"报告基准日 {report_date or '未知'}；质量检查日期 {checked_date or '未知'}。",
                  "error" if quality_status == "failed" else "warning")
        for row in source_rows:
            if row["status"] == "unavailable":
                issue("source:" + row["key"], row["label"] + "暂不可用", "本次数据包未提供该模块，请等待数据源恢复。")
        if not source_rows:
            issue("sources_unknown", "数据源状态缺失", "数据包未提供各模块的来源信息。")
        if dingpan.get("degraded") or meta.get("dingpan_degraded"):
            issue("source_fallback", "部分数据已使用备用源", "请结合下方实际来源核对数据口径。", "info")
        if market_date and report_date and market_date != report_date:
            issue("report_market_date", "行情与预案日期不同", f"行情交易日 {market_date}；预案基准日 {report_date}。")
        if not report_date:
            issue("report_date_unknown", "预案基准日缺失", "生成时间不能替代行情交易日或预案日期。")
        if freshness == "stale":
            issue("stale_report", "预案尚未更新到最近收盘日", f"日历确认的最近收盘日为 {expected_date}，当前预案基准日为 {report_date}。")
        elif freshness == "ahead":
            issue("ahead_report", "预案日期超出已收盘交易日", f"最近收盘日为 {expected_date}，请核对预案日期 {report_date}。")
        elif freshness == "unknown":
            issue("freshness_unknown", "预案时效尚未核验", "本地交易日历覆盖不足或预案日期缺失，无法确认是否为最近收盘日。")
        job = self.jobs.current()
        if job.get("status") in {"failed", "interrupted"}:
            issue("job_failed:" + str(job.get("job_id", "unknown")), "上次更新未完成", job.get("message") or "请查看本地运行日志并重新更新。", "error")

        evidence = inspect_strategy_evidence(self.data_dir, report_date=report_date, target_trade_date=target_date,
                                             scenarios=strategy.get("scenarios"))
        if evidence["audit"]["status"] != "loaded" and evidence["text_scenarios"]:
            issue("strategy_audit", evidence["audit"]["label"], "文字场景尚不能绑定验证证据；请查看策略规则与验证证据。")
        elif evidence["items"] and evidence["summary"]["validated"] < evidence["summary"]["total"]:
            issue("strategy_evidence", "部分策略证据尚未通过核验",
                  f"同日审计包含 {evidence['summary']['total']} 项策略，其中 {evidence['summary']['validated']} 项证据核验通过。")

        manifest = read_json(self.root / "mobile_app" / "reports" / "manifest.json")
        reports = []
        for kind, label in (("plan", "交易预案"), ("mainline", "主线报告"), ("crowd", "抱团研究"), ("cb", "转债研究")):
            dates = manifest.get(kind)
            dates = sorted({_date(d) for d in dates if _date(d)}, reverse=True) if isinstance(dates, list) else []
            latest = next((d for d in dates if (self.root / "mobile_app" / "reports" / f"{kind}_{d}.html").is_file()), None)
            reports.append({"kind": kind, "label": label, "date": latest,
                            "url": f"reports/{kind}_{latest}.html" if latest else None})
        focus = bundle.get("tab_focus")
        focus_fields = ("code", "name", "sector", "pool_type", "entry_rule", "defense_rule", "latest_close", "height")
        focus = [{key: item.get(key) for key in focus_fields} for item in focus if isinstance(item, dict)] if isinstance(focus, list) else []
        decision_fields = ("title", "action_slogan", "recommended_position", "is_melt", "melt_text",
                           "iron_rules", "checklist", "avoid_list", "scenarios", "morning_card")
        quality = {"status": quality_status, "checked_date": checked_date, "report_date": report_date,
                   "freshness": freshness, "expected_report_date": expected_date,
                   "critical": quality_raw.get("critical", []), "warnings": quality_raw.get("warnings", [])}
        payload = {"schema_version": "operations/v1", "meta": {
            "generated_at": meta.get("updated_at"), "report_date": report_date,
            "target_date": target_date, "market_date": market_date,
            "quality_status": quality_status, "report_freshness": freshness,
            "date_note": "交易日来自数据包内日历；生成时间不代表行情时间，来源可用不代表质量校验通过。"},
            "quality": quality, "sources": source_rows,
            "decision": {k: strategy.get(k) for k in decision_fields}, "focus_pool": focus,
            "reports": reports, "job": job, "strategy_evidence": evidence}
        canonical = json.dumps(payload, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        payload["snapshot_id"] = hashlib.sha256(canonical.encode("utf-8")).hexdigest()[:20]
        payload["observed_at"] = observed_at
        payload["alerts"] = self.alerts.update(issues, observed_at)
        return payload

    def resource(self, name: str) -> dict:
        snapshot = self.snapshot()
        key = {"focus-pool": "focus_pool", "jobs": "job", "strategy-evidence": "strategy_evidence"}.get(name, name)
        return {"schema_version": "operations-resource/v1", "snapshot_id": snapshot["snapshot_id"],
                "observed_at": snapshot["observed_at"], "meta": snapshot["meta"], "data": snapshot[key]}

    def export(self) -> dict:
        snapshot = self.snapshot()
        from operations_view import install_operations_page
        directories = [self.root / "mobile_app", self.root / "output" / "site" / "mobile"]
        directories.extend(path for app in ("android_app", "flutter_app")
                           if (path := self.root / app / "assets").is_dir())
        for directory in directories:
            directory.mkdir(parents=True, exist_ok=True)
            atomic_json(directory / "operations.json", snapshot)
            # External script fallback also works for file:// Android assets.
            atomic_text(directory / "operations-data.js", "window.__OPERATIONS__ = " +
                        json.dumps(snapshot, ensure_ascii=False, allow_nan=False).replace("<", "\\u003c") + ";\n")
            install_operations_page(directory)
        return snapshot
