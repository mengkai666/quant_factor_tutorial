"""明日预案多轨道与三维评分扩展：空间连板龙、趋势大中军、断板修复池、高溢价T+0转债专池与股债共振池。"""
from __future__ import annotations

import csv
import math
from pathlib import Path
import re

from crowding_monitor_ext import compute_sector_breadth_map, normalize_stock_code, resolve_data_dir


def _parse_height_text(text: str | None) -> int:
    s = str(text or '').strip()
    if not s:
        return 0
    m = re.search(r'(\d+)\s*(?:连)?板', s)
    if m:
        return int(m.group(1))
    if '首板' in s:
        return 1
    return 0


def _load_zt_streaks(data_dir: str | Path | None, day: str) -> dict[str, int]:
    root = resolve_data_dir(data_dir)
    zt_path = root / '涨停历史缓存.csv'
    if not zt_path.exists() or not day:
        return {}
    day_compact = day.replace('-', '')
    streaks: dict[str, int] = {}
    try:
        with zt_path.open('r', encoding='utf-8-sig', newline='') as fh:
            for row in csv.DictReader(fh):
                if str(row.get('日期', '')).strip() != day_compact or str(row.get('类型', '')).strip() != 'ZT':
                    continue
                code = normalize_stock_code(row.get('代码'))
                if code:
                    streaks[code] = max(streaks.get(code, 0), int(float(row.get('连板数') or 1)))
    except Exception:
        return {}
    return streaks


def _calc_excess20(stock: dict) -> float | None:
    ex20 = _num(stock.get('excess20'))
    if ex20 is not None:
        return ex20
    r20 = _num(stock.get('r20'))
    ir = stock.get('index_series') or []
    if r20 is None or len(ir) < 21:
        return None
    p0 = _num(ir[-21].get('close'))
    p1 = _num(ir[-1].get('close'))
    if not p0 or not p1 or p0 <= 0:
        return None
    idx_r20 = (p1 / p0 - 1.0) * 100.0
    return round(r20 - idx_r20, 2)


def _num(v) -> float | None:
    try:
        x = float(v)
        return x if math.isfinite(x) else None
    except (TypeError, ValueError):
        return None


def _fmt_pct(v) -> str:
    x = _num(v)
    return '—' if x is None else f'{x:+.2f}%'


def _fmt_num(v, digits=2) -> str:
    x = _num(v)
    return '—' if x is None else f'{x:.{digits}f}'


def _sliding_summary(metrics: list[dict] | None) -> str:
    if not metrics:
        return '暂无滑窗预测'
    parts = []
    for m in metrics:
        w = m.get('window')
        sr = m.get('sliding_release') or []
        if not w or not sr:
            continue
        t1 = sr[0]
        cap = t1.get('next_cap_pct')
        cap_txt = f'T+1触线上限{cap:+.1f}%' if cap is not None else ''
        drops = ' / '.join(
            f'{x["offset"]}移出{(x.get("expiring_base_date") or "")[5:]}→走平{x["flat_dev_pct"]:.1f}%'
            for x in sr[:2]
        )
        parts.append(f'{w}日({drops}{"，" + cap_txt if cap_txt else ""})')
    return '；'.join(parts) if parts else '未逼近滑窗红线'


def enhance_sector_plans(plans: list[dict], report: dict) -> list[dict]:
    """用全板块宽度/涨跌占比与连板高度联合重排题材板块，抑制纯首板一日游虚高排名。"""
    if not plans:
        return plans
    day = str(report.get('report_date') or '')[:10]
    breadth_map = {}
    # 仅在报告上下文带入目录或包含真实板块结构时读取全市场板块宽度，避免污染纯合成单测
    has_rich_sectors = any(
        s.get('max_height') is not None or s.get('amount_yi') is not None
        for s in (report.get('sectors') or [])
    )
    if day and (report.get('data_dir') or has_rich_sectors):
        breadth_map = compute_sector_breadth_map(resolve_data_dir(report.get('data_dir')), day)

    raw_by_name = {s.get('name'): s for s in (report.get('sectors') or []) if s.get('name')}
    has_rich_sectors = bool(breadth_map) or any(
        s.get('max_height') is not None or s.get('amount_yi') is not None
        or any(_parse_height_text(m.get('height_text')) >= 2 for m in (s.get('members') or []))
        for s in (report.get('sectors') or [])
    )
    zt_streaks = _load_zt_streaks(report.get('data_dir'), day) if (day and (report.get('data_dir') or has_rich_sectors)) else {}
    enriched: list[dict] = []
    any_rich = bool(breadth_map)
    for s in plans:
        item = dict(s)
        raw = raw_by_name.get(item.get('name'), {})
        max_h = raw.get('max_height')
        if max_h is None:
            members = raw.get('members') or raw.get('stocks') or []
            heights = [
                max(
                    int(_num(st.get('limit_streak')) or 0),
                    _parse_height_text(st.get('height_text')),
                    zt_streaks.get(normalize_stock_code(st.get('code')), 0),
                )
                for st in members
            ]
            max_h = max(heights) if heights else 0
        else:
            max_h = int(max_h)
        item['max_height'] = max_h
        cont = int(item.get('continuation_count') or 0)
        cnt = int(item.get('count') or 0)
        if max_h >= 2 or raw.get('amount_yi') is not None:
            any_rich = True

        bm = breadth_map.get(item.get('name') or '') or {}
        if not bm and item.get('name'):
            sec_nm = str(item['name'])
            for k, v in sorted(breadth_map.items(), key=lambda kv: -len(kv[0])):
                if len(k) >= 2 and (k in sec_nm or sec_nm in k):
                    bm = v
                    break
        item['sector_member_count'] = bm.get('member_count')
        item['sector_up_ratio_pct'] = bm.get('up_ratio_pct')
        item['sector_avg_pct'] = bm.get('avg_pct')

        is_first_pulse = max_h <= 1 and cont == 0 and cnt >= 4
        item['is_first_board_pulse'] = is_first_pulse
        if max_h >= 3 or cont >= 2:
            item['sector_type'] = '主升连板主线'
        elif cont >= 1 or max_h >= 2:
            item['sector_type'] = '梯队接力发酵'
        elif is_first_pulse:
            item['sector_type'] = '纯首板脉冲（缺高标确认）'
        else:
            item['sector_type'] = '分支观察'

        score = cnt * 3.0 + cont * 8.0 + min(max_h, 8) * 6.0
        if bm.get('up_ratio_pct') is not None:
            score += float(bm['up_ratio_pct']) * 0.25
        if bm.get('avg_pct') is not None:
            score += float(bm['avg_pct']) * 3.0
        if is_first_pulse:
            score -= 14.0
        item['composite_score'] = round(score, 2)
        enriched.append(item)

    if any_rich and not report.get('preserve_sector_priority_order'):
        # 保留现有 priority 大类，但当连板高度/梯队明显领先于纯首板脉冲时优先展示主升主线
        enriched.sort(key=lambda s: (
            s['priority'] if not s.get('is_first_board_pulse') else max(s['priority'], 2),
            -s['composite_score'],
            -s['count'],
            -s['continuation_count'],
        ))
    return enriched


def build_stock_tracks(report: dict, stock_plans: list[dict] | None = None) -> dict:
    """构建股票三轨道观察池：空间连板龙、趋势大中军、断板/大跌核心留池。"""
    day = str(report.get('report_date') or '')[:10]
    stocks = report.get('stocks') or []
    plan_by_code = {p.get('code'): p for p in (stock_plans or []) if p.get('code')}
    # 从同日题材成员 height_text 与涨停缓存汇总连板高度
    streak_map: dict[str, int] = {}
    for sec in report.get('sectors') or []:
        for m in (sec.get('members') or sec.get('stocks') or []):
            mc = normalize_stock_code(m.get('code'))
            h = max(int(_num(m.get('limit_streak')) or 0), _parse_height_text(m.get('height_text')))
            if mc and h > 0:
                streak_map[mc] = max(streak_map.get(mc, 0), h)
    if day and (report.get('data_dir') or streak_map):
        for zc, zh in _load_zt_streaks(report.get('data_dir'), day).items():
            streak_map[zc] = max(streak_map.get(zc, 0), zh)

    space_dragons: list[dict] = []
    trend_cores: list[dict] = []
    broken_recovery: list[dict] = []

    for s in stocks:
        code = s.get('code') or ''
        sname = str(s.get('name') or '')
        if 'ST' in sname.upper():
            continue
        p = plan_by_code.get(code) or {}
        ps = p.get('price_structure') or {}
        streak = max(int(_num(s.get('limit_streak')) or 0), streak_map.get(code, 0))
        r1 = _num(s.get('r1'))
        r5 = _num(s.get('r5'))
        ex20 = _calc_excess20(s)
        amt = _num(s.get('amount_yi'))
        one_price = bool(ps.get('one_price'))
        ext = _num(ps.get('extension_atr'))
        reg = s.get('metrics') or []
        reg_max = max((_num(m.get('value_pct')) or 0 for m in reg), default=None)
        sector_name = (
            (p.get('concept') or {}).get('primary')
            or (s.get('concept') or {}).get('primary')
            or (' / '.join(s.get('themes') or []) or None)
            or s.get('sector')
            or '待归因'
        )
        shape = '一字强顶' if one_price else ('缩量连板' if (amt is not None and amt < 5 and streak >= 2) else '换手晋级')

        # 轨道一：空间连板高标（不因 extension_atr >= 2.0 被清出视野）
        if streak >= 2:
            if one_price:
                tactics = f'{streak}连板一字加速，禁止盲目排板追高，仅观察开板回封量价及对板块中军的带动。'
                invalid = '开板剧烈放量炸板且午后无法回封，或板块跟风批量跌停。'
            elif ext is not None and ext >= 2.0:
                tactics = f'{streak}连板高标（乖离ATR={ext:.2f}≥2.0），常规低吸通道关闭；只作空间标杆与分歧回踩5日线观察。'
                invalid = '次日大幅低开反杀跌破MA5且换手衰竭，触发退潮。'
            elif not ps.get('ready'):
                tactics = f'{streak}连板新周期高标（有效连续K线不足21日，暂降级观察近期涨停溢价与MA5承接）。'
                invalid = '断板长阴跌破今日分时均价线。'
            else:
                tactics = f'{streak}连板且偏离仍在可控区，关注弱转强换手分歧低吸确认。'
                invalid = '跌破MA5或同梯队后排补跌。'
            space_dragons.append({
                'code': code,
                'name': s.get('name') or code,
                'sector': sector_name,
                'limit_streak': streak,
                'shape': shape,
                'r1': r1,
                'r5': r5,
                'amount_yi': amt,
                'extension_atr': ext,
                'reg_max_pct': reg_max,
                'sliding_release_summary': _sliding_summary(reg),
                'tactics': tactics,
                'invalidation': invalid,
            })

        # 轨道二：趋势容量大中军（成交活跃 + 中期超额强势，非纯连板情绪博弈）
        if (amt is not None and amt >= 10.0) or (ex20 is not None and ex20 >= 12.0 and streak <= 2):
            if r1 is None or (r1 <= -5.0):
                pass
            elif (ex20 or 0) >= 8.0 or (r5 or 0) >= 6.0:
                trend_cores.append({
                    'code': code,
                    'name': s.get('name') or code,
                    'sector': sector_name,
                    'r1': r1,
                    'r5': r5,
                    'excess20': ex20,
                    'amount_yi': amt,
                    'extension_atr': ext,
                    'tactics': f'容量中军（日成交{_fmt_num(amt)}亿，20日超额{_fmt_pct(ex20)}）；按MA5/MA10均线趋势回踩低吸跟踪。',
                    'invalidation': '放量长阴有效跌破10日均线或板块成交额跌回均值一半以下。',
                })

        # 轨道三：断板/大跌核心持续追踪池（老龙切换与反抽验证）
        flags_txt = ' '.join(str(f) for f in (s.get('flags') or []))
        is_broken = bool(
            (r1 is not None and r1 <= -5.5)
            or (r5 is not None and r5 <= -12.0)
            or ('跌停' in str(s.get('status') or ''))
            or ('跌停' in flags_txt)
            or (ps.get('ready') and ps.get('close') is not None and ps.get('ma10') is not None and ps['close'] < ps['ma10'])
        )
        if is_broken:
            broken_recovery.append({
                'code': code,
                'name': s.get('name') or code,
                'sector': sector_name,
                'r1': r1,
                'r5': r5,
                'amount_yi': amt,
                'stage': '断板负反馈' if (r1 is not None and r1 <= -7.0) else '跌后企稳待验',
                'tactics': '留池追踪是否止跌企稳（连续2日不创新低且缩量）；观察其负反馈会否压制新周期试错高度。',
                'invalidation': '继续放量一字跌停或核按钮带动同类集体A杀，禁止盲目接飞刀。',
            })

    space_dragons.sort(key=lambda x: (-x['limit_streak'], -(x['r5'] or -999), -(x['r1'] or -999)))
    trend_cores.sort(key=lambda x: (-(x['excess20'] or -999), -(x['amount_yi'] or 0)))
    broken_recovery.sort(key=lambda x: ((x['r5'] if x['r5'] is not None else 999), (x['r1'] if x['r1'] is not None else 999)))

    return {
        'space_dragon_rows': space_dragons[:10],
        'trend_core_rows': trend_cores[:8],
        'broken_recovery_rows': broken_recovery[:8],
    }


def _pick_num(a: dict, b: dict, *keys: str) -> float | None:
    for src in (a, b):
        for k in keys:
            val = _num(src.get(k))
            if val is not None:
                return val
    return None


def build_cb_tracks(bond_plans: list[dict], raw_bonds: list[dict] | None = None) -> dict:
    """构建转债双扩展专池：高溢价纯筹码T+0活跃专池 + 股债双飞共振梯队。"""
    raw_by_code = {str(b.get('code') or ''): b for b in (raw_bonds or []) if b.get('code')}
    speculative_rows: list[dict] = []
    resonance_rows: list[dict] = []

    for bp in bond_plans:
        code = str(bp.get('code') or '')
        raw = raw_by_code.get(code, {})
        prem = _pick_num(bp, raw, 'premium', 'premium_pct')
        amt = _pick_num(bp, raw, 'amount_yi')
        br1 = _pick_num(bp, raw, 'r1', 'bond_r1')
        sr1 = _pick_num(bp, raw, 'stock_r1')
        rem = _pick_num(bp, raw, 'remaining_issue_yi')
        countdown = bp.get('redemption_countdown') or raw.get('redemption_countdown') or raw.get('redemption_status') or bp.get('redemption_status') or '待核对公司公告'
        blocked_lifecycle = bool(raw.get('redeem_dt') or raw.get('delist_dt') or '已公告强赎' in str(countdown) or '临近到期' in str(countdown))
        res_lvl = bp.get('resonance_level') or raw.get('resonance_level') or ('股债双飞共振' if (sr1 or 0) >= 7.0 and (br1 or 0) >= 5.0 else '强联动' if (sr1 or 0) >= 4.0 and (br1 or 0) >= 3.0 else '一般')

        # 专池1：高溢价纯筹码日内T+0活跃债（严格区分强赎/退市致命雷区）
        if prem is not None and prem >= 100.0 and not blocked_lifecycle and ((amt or 0) >= 3.0 or (br1 or 0) >= 5.0):
            speculative_rows.append({
                'code': code,
                'name': bp.get('name') or raw.get('name') or code,
                'stock_name': bp.get('stock_name') or raw.get('stock_name') or '—',
                'bond_r1': br1,
                'stock_r1': sr1,
                'premium_pct': prem,
                'amount_yi': amt,
                'remaining_issue_yi': rem,
                'redemption_countdown': countdown,
                't0_plan': '高溢价纯筹码T+0日内博弈：仅在早盘换手放量且回踩分时VWAP承接时小仓试错，冲高遇阻即兑现。',
                'risk_line': '溢价≥100%无平价支撑；严禁过夜赌正股，跌破分时均线或正股急跌时立即日内止损。',
            })

        # 专池2：股债双飞共振池（正股大幅走强/连板 + 转债放量同频联动）
        stock_streak = int(_num(raw.get('stock_streak')) or 0)
        if not blocked_lifecycle and (
            (sr1 is not None and sr1 >= 4.0 and br1 is not None and br1 >= 3.0)
            or (stock_streak >= 1 and (br1 or 0) >= 2.0)
        ):
            resonance_rows.append({
                'code': code,
                'name': bp.get('name') or raw.get('name') or code,
                'stock_code': normalize_stock_code(raw.get('stock_code') or ''),
                'stock_name': bp.get('stock_name') or raw.get('stock_name') or '—',
                'stock_streak': stock_streak,
                'stock_r1': sr1,
                'bond_r1': br1,
                'premium_pct': prem,
                'amount_yi': amt,
                'remaining_issue_yi': rem,
                'resonance_level': res_lvl,
                'redemption_countdown': countdown,
                'plan': '股债双飞主线套利：盯紧正股封单/溢价率；正股一字/秒板时，转债日内跟风承接VWAP与封单熄火兑现。',
                'risk_line': '正股炸板跳水回落或高溢价透支后，转债会优先大幅杀溢价。',
            })

    speculative_rows.sort(key=lambda r: (-(r['amount_yi'] or 0), -(r['bond_r1'] or -999)))
    resonance_rows.sort(key=lambda r: (-r['stock_streak'], -(r['stock_r1'] or -999), -(r['bond_r1'] or -999)))
    return {
        'speculative_bond_rows': speculative_rows[:8],
        'cb_stock_resonance_rows': resonance_rows[:8],
    }
