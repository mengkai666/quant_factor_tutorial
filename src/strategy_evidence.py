"""Read-only, public inspection of report rules and independent evidence.

This view never grants permission or maps HTML prose to machine rules. It uses
the exact dated audit and the existing validation contract without importing
paths.py (whose initialization can repair live data files).
"""
from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re

from strategy_qualification import (
    MIN_VALIDATION_SAMPLES, RULE_VERSION, STRATEGIES, STRATEGY_OUTCOME,
    assess_validation, load_validation_records, rule_fingerprint,
)


LABELS = {
    "validated": "证据核验通过", "missing": "缺少验证证据", "invalid": "证据未通过核验",
    "rules_changed": "规则与证据不一致", "expired": "证据已过有效期",
    "not_yet_effective": "证据尚未生效", "not_passed": "验证未通过或已撤销",
    "unbound": "未绑定结构化规则",
}
AUDIT_LABELS = {
    "loaded": "已核对同日审计", "missing": "缺少同日审计快照",
    "invalid": "审计快照损坏或格式不支持", "date_mismatch": "审计与预案日期不一致",
    "fingerprint_mismatch": "审计内容校验不一致", "dates_missing": "预案日期不完整",
    "rules_missing": "审计未保留结构化策略",
}
RECOVERY = {
    "validated": "证据仅适用于下列规则与日期；计划许可和盘中触发仍由原决策流程判断。",
    "missing": "补充当前策略和规则指纹对应的独立样本外验证记录，再重新核验。",
    "invalid": "检查样本唯一性、费用、结果成熟时间、评估时间及验证文件格式。",
    "rules_changed": "对变更后的规则重新独立验证；旧规则的结果不能沿用。",
    "expired": "提供覆盖预案基准日和目标日的有效验证记录。",
    "not_yet_effective": "检查评估时间与有效期；尚未生效的证据不能用于该预案。",
    "not_passed": "核对最后一条验证记录的结论；已撤销的记录不能回退到旧通过结果。",
    "unbound": "通过主线报告流程保存同日审计和结构化规则；文字标题不能用于匹配验证证据。",
}
ISSUE_LABELS = {
    "validation_rule_fingerprint_mismatch": "当前规则指纹与证据不同",
    "validation_rule_version_mismatch": "规则版本不一致",
    "validation_outcome_definition_id_mismatch": "收益结果口径不一致",
    "validation_schema_version_mismatch": "验证记录格式不支持",
    "validation_strategy_id_mismatch": "策略标识不一致",
    "validation_status_mismatch": "最后一条验证结论未通过",
    "validation_method_mismatch": "未采用独立样本外验证",
    "validation_source_missing": "缺少验证来源",
    "validation_evidence_ref_missing": "缺少证据引用",
    "invalid_report_or_target_date": "预案日期无效",
    "invalid_validation_dates": "验证日期不完整或顺序无效",
    "validation_not_effective": "验证有效期未覆盖该预案",
    "validation_sample_count_invalid": "样本数不足或声明数量不一致",
    "validation_sample_invalid": "存在重复、未成熟或不符合口径的样本",
    "strategy_not_registered": "策略未注册",
    "rules_missing": "未保留完整的结构化规则",
    "validation_file_invalid": "验证文件无法读取或格式不支持",
    "validation_record_missing": "未找到该策略的验证记录",
}


def _dict(value):
    return value if isinstance(value, dict) else {}


def _text(value, fallback=""):
    return value[:160] if isinstance(value, str) else fallback


def _day(value):
    try:
        return value if isinstance(value, str) and date.fromisoformat(value).isoformat() == value else None
    except ValueError:
        return None


def _fingerprint(value):
    return value if isinstance(value, str) and re.fullmatch(r"[0-9a-f]{64}", value) else None


def _reject_constant(_):
    raise ValueError("non-finite JSON number")


def _read_audit(data_dir, report_date, target_date):
    if not report_date or not target_date or target_date < report_date:
        return "dates_missing", {}
    try:
        raw = json.loads((data_dir / "report_audit" / f"{report_date}.json").read_text(encoding="utf-8-sig"),
                         parse_constant=_reject_constant)
    except FileNotFoundError:
        return "missing", {}
    except (OSError, ValueError):
        return "invalid", {}
    doc = _dict(raw)
    ctx = _dict(doc.get("context"))
    if (doc.get("schema_version") != "report-audit/v1" or ctx.get("schema_version") != "report-context/v1"
            or not isinstance(doc.get("lineage"), dict)):
        return "invalid", {}
    if (doc.get("report_date") != report_date or ctx.get("report_date") != report_date
            or ctx.get("target_trade_date") != target_date):
        return "date_mismatch", {}
    try:
        encoded = json.dumps({key: doc[key] for key in ("report_date", "context", "lineage")},
                             ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)
    except ValueError:
        return "invalid", {}
    if hashlib.sha256(encoded.encode("utf-8")).hexdigest() != doc.get("fingerprint"):
        return "fingerprint_mismatch", {}
    plans = ctx.get("scenario_plans")
    if not isinstance(plans, list) or any(not isinstance(p, dict) for p in plans):
        return "invalid", {}
    ids = [p.get("scenario_id") for p in plans]
    if any(not isinstance(sid, str) or not sid for sid in ids) or len(set(ids)) != len(ids):
        return "invalid", {}
    return ("loaded" if plans else "rules_missing"), doc


def _has_rules(plan):
    triggers = plan.get("trigger_rules")
    if (plan.get("schema_version") != "scenario-plan/v1" or not isinstance(triggers, dict)
            or set(triggers) != {"auction", "early_0935", "confirm_1000", "afternoon"}):
        return False
    groups = list(triggers.values()) + [plan.get("invalidation_rules"), plan.get("position_adjustment_rules")]
    if any(not isinstance(group, list) or not group or any(not isinstance(r, dict) or not r for r in group)
           for group in groups):
        return False
    for group in list(triggers.values()) + [plan["invalidation_rules"]]:
        if any(not all(isinstance(r.get(k), str) and r[k] for k in ("rule_id", "metric", "operator")) for r in group):
            return False
    if any(not all(isinstance(r.get(k), str) and r[k] for k in ("rule_id", "condition", "action"))
           for r in plan["position_adjustment_rules"]):
        return False
    floor, ceiling = plan.get("position_floor"), plan.get("position_ceiling")
    return (type(floor) in (int, float) and type(ceiling) in (int, float) and 0 <= floor <= ceiling <= 1)


def _evidence_status(assessment, record, report_date, target_date):
    if assessment["status"] == "validated":
        return "validated"
    issues = assessment["issues"]
    if record.get("status") != "passed":
        return "not_passed"
    if any(key in issues for key in ("validation_rule_fingerprint_mismatch", "validation_rule_version_mismatch",
                                    "validation_outcome_definition_id_mismatch")):
        return "rules_changed"
    end, start = _day(record.get("valid_until")), _day(record.get("valid_from"))
    if end and end < target_date:
        return "expired"
    evaluated = assessment.get("evaluated_at")
    assessed = (datetime.fromisoformat(evaluated).astimezone(timezone(timedelta(hours=8))).date().isoformat()
                if evaluated else None)
    if (start and start > report_date) or (assessed and assessed > report_date):
        return "not_yet_effective"
    return "invalid"


def _published_state(ctx, plan, fingerprint, report_date, target_date):
    """Historical label only. Newly supplied evidence cannot alter this value."""
    qualification = _dict(_dict(ctx.get("quality")).get("strategy_qualification"))
    row = _dict(_dict(qualification.get("strategies")).get(plan["scenario_id"]))
    if (qualification.get("schema_version") != "strategy-qualification-set/v1"
            or qualification.get("report_date") != report_date or qualification.get("target_trade_date") != target_date
            or row.get("rule_fingerprint") != fingerprint or row.get("rule_version") != RULE_VERSION):
        return "unknown"
    if row.get("plan_permitted") is False:
        return "not_permitted"
    if row.get("plan_permitted") is True and row.get("status") == "eligible":
        return "permitted"
    return "unknown"


def inspect_strategy_evidence(data_dir: Path, *, report_date, target_trade_date, scenarios=None) -> dict:
    """Return only public metadata. Never write audits, evidence, or decisions."""
    data_dir = Path(data_dir)
    report_date, target_date = _day(report_date), _day(target_trade_date)
    audit_status, audit = _read_audit(data_dir, report_date, target_date)
    loaded = load_validation_records(data_dir / "strategy_validation.json")
    ctx = _dict(audit.get("context"))
    items = []
    for plan in ctx.get("scenario_plans", []):
        sid = plan["scenario_id"]
        row = {"strategy_id": sid if sid in STRATEGIES else None, "title": _text(plan.get("title"), "未命名策略"),
               "purpose": "conditional_trade" if STRATEGIES.get(sid, {}).get("trade") else "research",
               "rule_version": RULE_VERSION, "rule_fingerprint": None, "evidence_fingerprint": None,
               "published_plan_state": "unknown", "validation": None}
        record = next((r for r in reversed(loaded["records"]) if r.get("strategy_id") == sid), None)
        if not _has_rules(plan):
            status, issues = "unbound", ["rules_missing"]
        else:
            fingerprint = rule_fingerprint(plan)
            row["rule_fingerprint"] = fingerprint
            row["published_plan_state"] = _published_state(ctx, plan, fingerprint, report_date, target_date)
            if loaded["status"] == "invalid":
                status, issues = "invalid", ["validation_file_invalid"]
            elif record is None:
                status, issues = "missing", ["validation_record_missing"]
            else:
                assessment = assess_validation(plan, record, report_date=report_date, target_trade_date=target_date)
                status, issues = _evidence_status(assessment, record, report_date, target_date), assessment["issues"]
                row["evidence_fingerprint"] = _fingerprint(record.get("rule_fingerprint"))
                # Source strings and evidence references can contain private local paths.
                # Expose presence only; do not export samples, returns, or raw error text.
                row["validation"] = {key: assessment[key] for key in (
                    "sample_size", "declared_sample_size", "evaluated_at", "valid_from", "valid_until")}
                row["validation"].update(source_provided=bool(assessment["source"]),
                                         evidence_ref_provided=bool(assessment["evidence_ref"]))
        row.update(status=status, label=LABELS[status], issues=issues,
                   reasons=[ISSUE_LABELS.get(code, "验证契约未满足") for code in issues], next_step=RECOVERY[status])
        items.append(row)
    prose = [{"title": _text(s.get("name") or s.get("title"), "未命名文字场景"),
              "status": "unbound", "label": LABELS["unbound"]}
             for s in (scenarios if isinstance(scenarios, list) else []) if isinstance(s, dict)]
    return {"schema_version": "strategy-evidence-inspection/v1", "purpose": "inspection_only",
            "report_date": report_date, "target_trade_date": target_date,
            "audit": {"status": audit_status, "label": AUDIT_LABELS[audit_status],
                      "fingerprint": audit.get("fingerprint")},
            "validation_file_status": loaded["status"], "items": items, "text_scenarios": prose,
            "summary": {"total": len(items), "validated": sum(r["status"] == "validated" for r in items),
                        "unbound_text": len(prose)},
            "requirements": {"rule_version": RULE_VERSION, "outcome_definition_id": STRATEGY_OUTCOME,
                             "min_unique_samples": MIN_VALIDATION_SAMPLES, "method": "out_of_sample"},
            "note": "按预案基准日和目标日核验同日主线审计中的策略。证据通过不追认原计划许可，也不表示盘中条件已触发。",
            "next_step": ("通过主线报告流程生成对应日期的审计快照，再导出状态页。"
                          if audit_status != "loaded" else "规则变更后需提供匹配的新证据，并通过原报告流程重新生成预案。")}
