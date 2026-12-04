"""可转债强赎结构化字段解析与同日证据读取共用辅助工具。"""
from __future__ import annotations

import datetime as dt
import html
import json
from pathlib import Path
import re


def _to_int(value):
    try:
        return None if value in (None, '', '-') else int(value)
    except (TypeError, ValueError):
        return None


def _to_float(value):
    try:
        return None if value in (None, '', '-') else float(value)
    except (TypeError, ValueError):
        return None


def _clean_text(value) -> str:
    if value in (None, '', '-'):
        return ''
    text = re.sub(r'<[^>]+>', ' ', str(value))
    return re.sub(r'\s+', ' ', html.unescape(text)).strip()


def _normalize_date(value) -> str | None:
    text = str(value or '').strip()[:10]
    if not text or not re.fullmatch(r'\d{4}-\d{2}-\d{2}', text):
        return None
    return text


def parse_redemption_fields(raw: dict | None, *, conversion_start: str | None = None,
                            report_date: str | None = None) -> dict:
    """从集思录/交易所条款原始行提取结构化强赎倒计时字段，并生成简明中文状态。"""
    row = raw if isinstance(raw, dict) else {}
    icon = str(row.get('redeem_icon') or '').strip().upper()
    redeem_count = _clean_text(row.get('redeem_count'))
    force_redeem = _clean_text(row.get('force_redeem'))
    redeem_dt = _normalize_date(row.get('redeem_dt'))
    delist_dt = _normalize_date(row.get('delist_dt'))
    recount_dt = _normalize_date(row.get('recount_dt'))
    real_days = _to_int(row.get('redeem_real_days'))
    count_days = _to_int(row.get('redeem_count_days'))
    total_days = _to_int(row.get('redeem_total_days'))
    remain_days = _to_int(row.get('redeem_remain_days'))
    force_redeem_price = _to_float(row.get('force_redeem_price'))
    price_ratio = _clean_text(row.get('redeem_price_ratio')) or None

    conv_start = _normalize_date(conversion_start or row.get('convert_dt') or row.get('conversion_start'))
    day = _normalize_date(report_date)

    # 判定具体强赎倒计时文案
    countdown = ''
    status_hint = '待核对公司公告'
    if redeem_dt:
        countdown = f'已公告强赎（赎回登记/执行 {redeem_dt}）'
        status_hint = '已公告强赎（严控最后转股与折价退市风险）'
    elif delist_dt or '最后交易' in redeem_count or '最后交易' in force_redeem:
        target = delist_dt or force_redeem or redeem_count
        countdown = f'临近到期/最后交易 {target}'
        status_hint = f'临近到期退市（{target}）'
    elif icon in ('R', 'O'):
        countdown = f'强赎/到期预警：{redeem_count or force_redeem or "已触发高危状态"}'
        status_hint = '已公告强赎/到期条款预警（待核公司公告）'
    elif conv_start and day and conv_start > day:
        countdown = f'未到转股期（{conv_start}起转股）'
        status_hint = '未到转股期，暂不触发强赎计数'
    elif icon == 'G' or '不提前赎回' in force_redeem or '暂不' in redeem_count:
        days_left = None
        if recount_dt and day:
            try:
                days_left = (dt.date.fromisoformat(recount_dt) - dt.date.fromisoformat(day)).days
            except ValueError:
                days_left = None
        if days_left is not None and days_left > 0:
            countdown = f'暂不赎回 · 距重算日还有 {days_left} 个自然日（{recount_dt}）'
        elif recount_dt and days_left is not None and days_left <= 0:
            countdown = f'免赎回期将满/已到期（重算日 {recount_dt}）'
        elif recount_dt:
            countdown = f'暂不赎回 · 重算日 {recount_dt}'
        else:
            countdown = '公告暂不提前赎回'
        status_hint = f'暂不赎回（{recount_dt} 后重算）' if recount_dt else '暂不赎回'
    elif real_days is not None and count_days is not None and count_days > 0:
        if real_days >= count_days:
            countdown = f'已满足强赎计数 {real_days}/{count_days} 天，随时可能公告强赎'
            status_hint = f'强赎已触发 {real_days}/{count_days} 天'
        elif real_days > 0 and remain_days is not None and remain_days >= 0:
            countdown = f'强赎计数 {real_days}/{count_days} 天 · 至少还需 {remain_days} 个交易日'
            status_hint = f'强赎计数 {real_days}/{count_days} 天（还需 {remain_days} 日）'
        elif real_days > 0:
            need = max(count_days - real_days, 0)
            countdown = f'强赎计数 {real_days}/{count_days} 天 · 至少还需 {need} 个交易日'
            status_hint = f'强赎计数 {real_days}/{count_days} 天'
        else:
            countdown = f'安全期 · 强赎计数 0/{count_days} 天（{total_days or 30}日窗口）'
            status_hint = f'强赎计数 0/{count_days} 天（未触发强赎阈值）'
    elif redeem_count or force_redeem:
        countdown = redeem_count or force_redeem
        status_hint = countdown

    return {
        'redeem_icon': icon or None,
        'redeem_count': redeem_count or None,
        'redeem_remain_days': remain_days if remain_days is not None and remain_days >= 0 else None,
        'redeem_real_days': real_days,
        'redeem_total_days': total_days,
        'redeem_count_days': count_days,
        'recount_dt': recount_dt,
        'redeem_dt': redeem_dt,
        'delist_dt': delist_dt,
        'force_redeem': force_redeem or None,
        'force_redeem_price': force_redeem_price,
        'redeem_price_ratio': price_ratio,
        'redemption_countdown': countdown or status_hint,
        'redemption_status_hint': status_hint,
    }


def load_same_day_cb_evidence(data_dir: Path | str, day: str) -> dict:
    """加载同日已落地可转债快照与集思录证据；仅当日期严格等于报告日才采纳。"""
    root = Path(data_dir) / 'cb_daily_snapshots'
    out = {'snapshot_rows': [], 'market_rows': [], 'base_rows': [], 'redemption_rows': []}
    snap_path = root / f'{day}.json'
    if snap_path.exists():
        try:
            snap = json.loads(snap_path.read_text(encoding='utf-8'))
            if str(snap.get('as_of') or '')[:10] == day:
                out['snapshot_rows'] = [
                    r for r in (snap.get('rows') or [])
                    if str(r.get('source_date') or day)[:10] == day
                ]
        except Exception:
            pass
    ev_dir = root / 'evidence' / day
    if ev_dir.exists():
        for key, filename in (('market_rows', 'market.json'),
                              ('base_rows', 'base.json'),
                              ('redemption_rows', 'redemption.json')):
            p = ev_dir / filename
            if not p.exists():
                continue
            try:
                payload = json.loads(p.read_text(encoding='utf-8'))
                rows = payload.get('rows') or []
                if key == 'market_rows':
                    rows = [r for r in rows if str(r.get('quote_date') or '')[:10] == day]
                out[key] = rows
            except Exception:
                pass
    return out
