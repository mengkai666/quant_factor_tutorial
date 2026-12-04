# -*- coding: utf-8 -*-
"""每日复盘决策看板生成器 (v1, 数据驱动 6 场景版)

从盘面数据 + timing_signal 分类结果, 一键渲染出人眼可读的策略看板。
本模块只做视图, 不做业务计算; 所有数值来自调用方注入的 ctx dict。

调用位置: src/主线强度追踪.py::main() 内, publish 前后。
产出:     output/复盘决策看板_YYYY-MM-DD.html (单文件、无外部依赖)

ctx 字段约定 (缺失字段自动降级为 '—'):
  date_str        : 'YYYY-MM-DD'  报告口径日期
  scene           : 'E_主升加速'   timing_signal 场景码
  action          : '锁仓主升 / 去弱留强'
  level           : '强进攻 (高潮期)'
  color           : '#ff4444'      场景主色
  position        : '7-9成仓位'
  win_rate        : 0.71           历史 T+3 破新高胜率
  desc            : 场景一句话说明
  # 三因子
  curr_h          : 6              空间板
  prev_h          : 5              昨日空间板
  pressure_5d     : 5              5日压力位
  zt              : 128            涨停家数
  dt              : 8              跌停家数
  ad_ratio        : 0.778          A/D 比
  ladder          : 10             梯队分
  h3/h4/h5/h6p    : int            各高度家数
  # 决策 4 情形 (T+1 情形树)
  scenarios       : list[dict]     可选, 默认套用模板
  # 历史同型样本 (用于底部对照表)
  history_cases   : list[dict]     可选, 默认为空
"""
from __future__ import annotations

from report_theme import themed_report

import csv
import os
import re
from datetime import datetime
from typing import Any

from decision_readiness import build_decision_readiness, render_decision_readiness
from execution_contract import build_execution_contract
from candidate_funnel import build_candidate_funnel, matches_mainline
from scenario_posterior import scenario_selection
from strategy_qualification import scoped_qualification, rule_fingerprint, refresh_strategy_qualification
from recap_panels import (render_decision_changes, render_daily_journal, render_trade_history,
                          render_scenario_checkpoint, render_limit_event_coverage, render_strategy_qualification)
from report_logic import (
    assess_data_quality,
    build_market_state,
    build_scenario_probabilities,
    build_data_credibility_summary,
    build_lianban_review,
    build_mainline_review,
    compute_ladder_metrics,
    compute_market_ratios,
    compute_mainline_concentration,
    normalize_catalyst,
    normalize_stock_code,
    resolve_publication_mode,
    sanitize_html_for_policy,
)


def build_dashboard_ctx(timing=None, advance_decline=None, sentiment_df=None,
                        echelon=None, previous_echelon=None, report_date=None, focus_df=None,
                        focus_catalysts=None, report_context=None, regime=None,
                        data_quality=None, ladder_review=None, price_df=None,
                        holdings=None, next_trade_date=None) -> dict:
    """从 timing + 盘面 + focus_pool + 催化归因结果组装看板 ctx.

    focus_catalysts: {股票名: {catalyst: {tag, text, url} | None, raw: {...}}}
      来自 catalyst_attribution.attribute_focus_pool(). None 时看板隐藏催化列.
    """
    """从 timing + 盘面数据组装看板 ctx (供 generate_dashboard_* 使用).

    把因子提取逻辑集中在这里, 避免 main 与 generate_html 两处重复构造.
    任何字段缺失都安全降级, 不抛异常.
    """
    timing = timing or {}
    advance_decline = advance_decline or {}
    unified_context = report_context if isinstance(report_context, dict) else {}
    legacy_regime = dict(regime) if isinstance(regime, dict) else {}
    legacy_quality = dict(data_quality) if isinstance(data_quality, dict) else {}
    legacy_ladder_review = dict(ladder_review) if isinstance(ladder_review, dict) else {}
    try:
        from timing_signal import (
            _compute_ad_ratio, _compute_ladder, _get_5day_pressure, _to_int,
        )
    except Exception:
        # 极端情况: timing_signal 不可用, 用本地兜底
        def _to_int(x, default=0):
            try:
                return int(x)
            except Exception:
                return default

        def _compute_ad_ratio(ad):
            up = _to_int(ad.get('up', 0)); dn = _to_int(ad.get('down', 0))
            tot = up + dn
            return (up / tot if tot >= 1000 else None), up, dn

        def _compute_ladder(ech):
            return None, 0, 0, 0, 0

        def _get_5day_pressure(sdf, prev_h):
            return prev_h

    curr_h = _to_int(advance_decline.get('zt_max_height', 0))
    prev_h = _to_int(advance_decline.get('zt_max_height_prev', 0))
    zt = _to_int(advance_decline.get('zt', 0))
    dt = _to_int(advance_decline.get('dt', 0))
    zt_prev = _to_int(advance_decline.get('zt_prev', 0))
    ad_val, _up, _dn = _compute_ad_ratio(advance_decline)
    ratios = compute_market_ratios(
        advance_decline.get('up', _up),
        advance_decline.get('down', _dn),
        advance_decline.get('market_total'),
        preserve_missing=True,
    )
    ladder, h3, h4, h5, h6p = _compute_ladder(echelon)
    ladder_metrics = compute_ladder_metrics(
        echelon, previous_echelon=previous_echelon,
    )
    concentration_rows = []
    for group in echelon or ():
        if not isinstance(group, dict):
            continue
        height = group.get('height')
        for stock in group.get('stock_details') or ():
            if not isinstance(stock, dict):
                continue
            concentration_rows.append({
                'mainline': stock.get('ml') or stock.get('sub'),
                'height': height,
            })
    mainline_concentration = compute_mainline_concentration(concentration_rows)
    if ladder_metrics.get('height_count'):
        ladder = ladder_metrics.get('ladder', ladder)
        h3 = ladder_metrics.get('h3', h3)
        h4 = ladder_metrics.get('h4', h4)
        h5 = ladder_metrics.get('h5', h5)
        h6p = ladder_metrics.get('h6p', h6p)
    pressure = _get_5day_pressure(sentiment_df, prev_h if prev_h > 0 else curr_h)

    context_report_date = unified_context.get('report_date') if unified_context else None
    date_key = str(report_date or context_report_date) if (report_date or context_report_date) else datetime.now().strftime('%Y-%m-%d')
    if len(date_key) == 8 and date_key.isdigit():
        date_key = f'{date_key[:4]}-{date_key[4:6]}-{date_key[6:]}'

    quality_args = dict(
        report_date=date_key,
        trade_day=advance_decline.get('trade_day', True),
        market_total=advance_decline.get('market_total', ratios.get('market_total', 0)),
        market_covered=advance_decline.get('market_covered', ratios.get('observed', 0)),
        primary_source=advance_decline.get('primary_source', advance_decline.get('source')),
        fallback_source=advance_decline.get('fallback_source'),
        used_fallback=advance_decline.get('used_fallback', False),
        used_stale=advance_decline.get('used_stale', False),
        ad_incomplete=advance_decline.get('ad_incomplete', False),
        ad_up=advance_decline.get('up'),
        ad_down=advance_decline.get('down'),
        ad_flat=advance_decline.get('flat'),
        ad_reconciliation_enabled=advance_decline.get(
            'ad_reconciliation_enabled', False
        ),
        market_scope=advance_decline.get('market_scope', '沪深北全A'),
        missing_fields=advance_decline.get('missing_fields', []),
        errors=advance_decline.get('errors', []),
        data_timestamp=advance_decline.get('data_timestamp'),
        source_timestamp=advance_decline.get('source_timestamp'),
        report_generated_at=advance_decline.get('report_generated_at'),
        max_delay_minutes=advance_decline.get('max_delay_minutes', 30),
        stale_after_minutes=advance_decline.get('stale_after_minutes', 180),
    )
    # 旧调用方没有该字段时保持兼容；生产入口会显式提供真实前缀集合.
    if 'market_prefixes' in advance_decline:
        quality_args['market_prefixes'] = advance_decline.get('market_prefixes') or ()
    historical_samples = advance_decline.get('historical_samples', 0)
    descriptive_sample_size = timing.get('win_rate_sample_size', 0)
    historical_stats = advance_decline.get('historical_stats', timing.get('historical_stats'))
    if unified_context:
        quality = dict(unified_context.get('quality') or {})
        market_state = dict((unified_context.get('facts') or {}).get('market_state') or {})
        effective_mode = resolve_publication_mode(
            unified_context.get('publication_mode'),
            quality=quality,
            market_state=market_state,
        )
        quality['publication_mode'] = effective_mode
        market_state['publication_mode'] = effective_mode
        decision_layer = market_state.get('decision_layer')
        if isinstance(decision_layer, dict):
            decision_layer['publication_mode'] = effective_mode
        scenario_probabilities = list(unified_context.get('scenarios') or [])
    else:
        if legacy_quality:
            quality = dict(legacy_quality)
            if not quality.get('status'):
                quality['status'] = 'ok' if quality.get('ok') is True else 'degraded'
            quality.setdefault('market_scope', '沪深北全A')
            quality.setdefault(
                'publication_mode',
                'decision' if quality['status'] == 'ok' else 'observation',
            )
        else:
            quality = assess_data_quality(**quality_args)
        scene_hint = legacy_regime.get('code') or timing.get('scene')
        market_state = build_market_state(
            quality, scene=scene_hint, historical_samples=historical_samples,
        )
        effective_mode = resolve_publication_mode(
            quality.get('publication_mode'), quality=quality, market_state=market_state,
        )
        quality['publication_mode'] = effective_mode
        market_state['publication_mode'] = effective_mode
        if legacy_regime:
            market_state.update(legacy_regime)
            regime_title = legacy_regime.get('title') or legacy_regime.get('label')
            if regime_title:
                market_state['title'] = regime_title
                market_state['label'] = regime_title
                market_state['scene'] = regime_title
        scenario_probabilities = build_scenario_probabilities(
            scene=scene_hint, ad_ratio=ratios.get('breadth_ratio'),
            zt=zt, dt=dt, curr_h=curr_h, pressure_5d=pressure,
            ladder=ladder, h5=h5, data_quality=quality,
            historical_samples=historical_samples,
            historical_stats=historical_stats,
        )
    if not unified_context and legacy_ladder_review:
        merged_ladder = dict(ladder_metrics)
        merged_ladder.update(legacy_ladder_review)
        distribution = legacy_ladder_review.get('distribution')
        if isinstance(distribution, dict):
            normalized_distribution = {}
            for key, value in distribution.items():
                try:
                    normalized_distribution[int(key)] = int(value)
                except (TypeError, ValueError):
                    continue
            if normalized_distribution:
                merged_ladder['distribution'] = normalized_distribution
                merged_ladder['counts'] = normalized_distribution
                merged_ladder['board_counts'] = normalized_distribution
                merged_ladder['height_count'] = sum(normalized_distribution.values())
                merged_ladder['first_board_count'] = normalized_distribution.get(1, 0)
                merged_ladder['second_board_count'] = normalized_distribution.get(2, 0)
                merged_ladder['h3'] = normalized_distribution.get(3, 0)
                merged_ladder['h4'] = normalized_distribution.get(4, 0)
                merged_ladder['h5'] = normalized_distribution.get(5, 0)
                merged_ladder['h6p'] = sum(
                    count for height, count in normalized_distribution.items() if height >= 6
                )
        promotions = legacy_ladder_review.get('promotions')
        if isinstance(promotions, dict):
            first_promotion = promotions.get(1) or promotions.get('1')
            if isinstance(first_promotion, dict):
                eligible = first_promotion.get('eligible')
                advanced = first_promotion.get('advanced')
                rate = first_promotion.get('rate')
                try:
                    rate_text = f'{float(rate) * 100:.1f}%'
                except (TypeError, ValueError):
                    rate_text = '样本不足'
                if advanced is not None and eligible is not None:
                    rate_text += f'（{advanced}/{eligible}）'
                rate_row = {
                    **first_promotion,
                    'successes': advanced,
                    'trials': eligible,
                    'text': rate_text,
                }
                merged_ladder['first_board_to_second'] = rate_row
                advancement_rates = dict(merged_ladder.get('advancement_rates') or {})
                advancement_rates['1_to_2'] = rate_row
                merged_ladder['advancement_rates'] = advancement_rates
        ladder_metrics = merged_ladder
        ladder = ladder_metrics.get('ladder', ladder)
        h3 = ladder_metrics.get('h3', h3)
        h4 = ladder_metrics.get('h4', h4)
        h5 = ladder_metrics.get('h5', h5)
        h6p = ladder_metrics.get('h6p', h6p)
    facts = unified_context.get('facts') if isinstance(unified_context.get('facts'), dict) else {}
    # 主报告已经计算过一套带前后交易日匹配的梯队指标；看板必须复用这套
    # canonical facts，不能再次用可能被裁剪/变形的 echelon 重新计算，
    # 否则会出现同一份报告里“样本不足 0/0”和“真实 10/29”并存。
    canonical_ladder_metrics = facts.get('ladder_metrics')
    if isinstance(canonical_ladder_metrics, dict) and canonical_ladder_metrics:
        ladder_metrics = canonical_ladder_metrics
        ladder = ladder_metrics.get('ladder', ladder)
        h3 = ladder_metrics.get('h3', h3)
        h4 = ladder_metrics.get('h4', h4)
        h5 = ladder_metrics.get('h5', h5)
        h6p = ladder_metrics.get('h6p', h6p)
    data_credibility = facts.get('data_credibility') if isinstance(facts.get('data_credibility'), dict) else None
    if data_credibility is None:
        data_credibility = build_data_credibility_summary(
            quality, report_date=date_key,
            report_generated_at=unified_context.get('generated_at') if unified_context else None,
        )
    if not unified_context and legacy_quality:
        data_credibility = dict(data_credibility)
        for key in ('name_conflicts', 'limit_pool_status', 'limit_pool_source', 'notes'):
            if key in legacy_quality:
                data_credibility[key] = legacy_quality.get(key)
        reasons = [str(item) for item in (data_credibility.get('reasons') or []) if str(item).strip()]
        conflict_count = legacy_quality.get('name_conflicts')
        if isinstance(conflict_count, (int, float)) and conflict_count > 0:
            reasons.append(f'名称冲突 {int(conflict_count)}')
        reasons.extend(str(item) for item in (legacy_quality.get('notes') or []) if str(item).strip())
        data_credibility['reasons'] = list(dict.fromkeys(reasons))
    lianban_review = facts.get('lianban_review') if isinstance(facts.get('lianban_review'), dict) else None
    if lianban_review is None:
        lianban_review = build_lianban_review(ladder_metrics)
    mainline_review = facts.get('mainline_review') if isinstance(facts.get('mainline_review'), dict) else None
    if mainline_review is None:
        mainline_review = build_mainline_review(
            mainline_concentration, limit_up_count=advance_decline.get('zt'),
            attribution_source=(advance_decline.get('sector_source') or 'CLS+Eastmoney concepts'),
        )

    scenario_plans = unified_context.get('scenario_plans') if isinstance(unified_context.get('scenario_plans'), list) else []
    if scenario_plans:
        scenarios = _scenario_plan_rows(scenario_plans)
    else:
        scenarios = _default_scenarios(curr_h, prev_h, focus_df=focus_df)
        by_code = {row['code']: row for row in scenario_probabilities}
        for scenario, code in zip(scenarios, ('A', 'B', 'C', 'D')):
            if code in by_code:
                scenario.update(by_code[code])
    _mark_base_scenario(scenarios)

    return {
        'date_str': date_key,
        'scene': market_state.get('title') or market_state.get('scene') or market_state.get('label') or timing.get('scene'),
        'action': market_state.get('action') or timing.get('action'),
        'level': timing.get('level'),
        'color': market_state.get('color') or timing.get('color'),
        'position': timing.get('position'),
        'win_rate': timing.get('win_rate'),
        'desc': market_state.get('reason') or timing.get('desc'),
        'curr_h': curr_h, 'prev_h': prev_h, 'pressure_5d': pressure,
        'zt': zt, 'dt': dt, 'zt_prev': zt_prev,
        # 兼容旧调用方, 但新展示必须区分两个指标。
        'ad_ratio': ratios.get('breadth_ratio', ad_val),
        'breadth_ratio': ratios.get('breadth_ratio'),
        'advance_decline_ratio': ratios.get('advance_decline_ratio'),
        'up': ratios.get('up', _up), 'down': ratios.get('down', _dn),
        'ladder': ladder, 'h3': h3, 'h4': h4, 'h5': h5, 'h6p': h6p,
        'ladder_metrics': ladder_metrics,
        'mainline_concentration': mainline_concentration,
        'data_credibility': data_credibility,
        'lianban_review': lianban_review,
        'mainline_review': mainline_review,
        'data_quality': quality,
        'market_state': market_state,
        'historical_samples': historical_samples,
        'historical_stats': historical_stats,
        'win_rate_sample_size': descriptive_sample_size,
        'win_rate_confidence_interval': timing.get('win_rate_confidence_interval'),
        'scenario_probabilities': scenario_probabilities,
        'scenarios': scenarios,
        'scenario_plans': scenario_plans,
        'echelon': list(echelon or []),
        'focus_df': focus_df,
        'focus_catalysts': focus_catalysts or {},
        'publication_mode': market_state.get('publication_mode'),
        'report_context': unified_context,
        'daily_delta': unified_context.get('daily_delta', {}),
        'prediction_review': unified_context.get('prediction_review', {}),
        'trade_plan_review': unified_context.get('trade_plan_review', {}),
        'daily_decision': unified_context.get('daily_decision', {}),
        'daily_decision_review': unified_context.get('daily_decision_review', {}),
        'decision_changes': unified_context.get('decision_changes', {}),
        'limit_event_snapshot': facts.get('limit_event_snapshot', {}),
        'market_thesis': unified_context.get('market_thesis', {}),
        'scenario_posterior': unified_context.get('scenario_posterior', {}),
        'scenario_calibration': unified_context.get('scenario_calibration', {}),
        'phase_snapshots': unified_context.get('phase_snapshots', []),
        'lineage': unified_context.get('lineage', {}),
        'candidate_funnel': facts.get('candidate_funnel'),
        'event_metrics': facts.get('strategy_event_metrics', facts.get('ladder_metrics', {})),
        'progression_chain': (unified_context.get('facts') or {}).get('progression_chain', {}),
        'price_df': price_df,
        'holdings': holdings,
        'next_trade_date': next_trade_date or unified_context.get('target_trade_date'),
    }


def _fmt(v: Any, default: str = '—') -> str:
    if v is None:
        return default
    if isinstance(v, float):
        return f'{v:.2f}'
    return str(v)


def _height_number(value: Any) -> int:
    match = re.search(r'\d+', str(value or ''))
    return int(match.group()) if match else 0


def _candidate_funnel(ctx: dict) -> dict:
    canonical = ctx.get('candidate_funnel')
    if isinstance(canonical, dict) and canonical.get('schema_version') == 'candidate-funnel/v1':
        return canonical
    concentration = ctx.get('mainline_concentration')
    concentration = concentration if isinstance(concentration, dict) else {}
    mainline = (ctx.get('mainline_review') or {}).get('top1') or concentration.get('top_mainline')
    return build_candidate_funnel(echelon=ctx.get('echelon'), progression_chain=ctx.get('progression_chain'),
                                  mainline=mainline, report_date=ctx.get('date_str'), security_master=ctx.get('security_master'))


def _echelon_action_rows(ctx: dict) -> list[dict[str, Any]]:
    return list(_candidate_funnel(ctx)['observations'])


def _refresh_scoped_context(ctx: dict) -> dict:
    quality = ctx.get('data_quality') if isinstance(ctx.get('data_quality'), dict) else {}
    if scoped_qualification(quality) is None:
        return ctx
    refreshed = refresh_strategy_qualification(quality, ctx.get('scenario_plans') or [],
        report_date=str(ctx.get('date_str') or ''), target_trade_date=ctx.get('next_trade_date'),
        event_metrics=ctx.get('event_metrics'))
    quality = {**quality, 'strategy_qualification': refreshed}
    return {**ctx, 'data_quality': quality}


def _build_action_plan(ctx: dict, judgement: dict | None = None) -> dict[str, Any]:
    """从当日事实生成有限仓位与条件操作，不依赖历史概率。"""
    ctx = _refresh_scoped_context(ctx)
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else {}
    mode = resolve_publication_mode(ctx.get('publication_mode') or state.get('publication_mode'),
                                    quality=ctx.get('data_quality'), market_state=state)
    if mode == 'facts_only':
        return {
            'position': '空仓',
            'posture': '事实阻断',
            'core_action': '不开新仓',
            'execution_allowed': False,
            'publication_mode': mode,
            'groups': [],
        }

    rows = _echelon_action_rows(ctx)
    if not rows:
        scope = scoped_qualification(ctx.get('data_quality'))
        ids = (scope or {}).get('eligible_strategy_ids') or list(((scope or {}).get('strategies') or {}).keys())
        diagnostic_id = ids[0] if ids else None
        return {
            'strategy_id': diagnostic_id,
            'strategy_qualification': ((scope or {}).get('strategies') or {}).get(diagnostic_id),
            'strategy_scope_enabled': scope is not None,
            'position': '0 成',
            'posture': '无合格标的',
            'position_source': 'no_candidates',
            'core_action': '今日无合格标的，不开新仓',
            'execution_allowed': False,
            'publication_mode': mode,
            'groups': [],
        }

    structured_position = None
    structured_posture = None
    structured_action = None
    scenario_plans = ctx.get('scenario_plans') if isinstance(ctx.get('scenario_plans'), list) else []
    posterior = ctx.get('scenario_posterior') if isinstance(ctx.get('scenario_posterior'), dict) else {}
    timeline = posterior.get('timeline') if isinstance(posterior.get('timeline'), list) else []
    latest_phase = timeline[-1] if timeline and isinstance(timeline[-1], dict) else {}
    selection = scenario_selection(latest_phase)
    active_scenario_id = selection['scenario_id']
    scoped = scoped_qualification(ctx.get('data_quality'))
    strategy_id = active_scenario_id
    if scoped is not None and not strategy_id and latest_phase.get('phase') in {None, '', 'close'}:
        strategy_id = str(latest_phase.get('plan_scenario_id') or '')
        if not strategy_id:
            eligible = set(scoped.get('eligible_strategy_ids') or [])
            strategy_id = next((str(p.get('scenario_id')) for p in scenario_plans
                                if isinstance(p, dict) and p.get('scenario_id') in eligible), '')
    if scoped is not None and not strategy_id:
        # A diagnostic strategy ID is not an active signal. Preserve the
        # already-validated strategy's reason even after all signals invalidate.
        preferred = scoped.get('eligible_strategy_ids') or []
        strategy_id = str(preferred[0]) if preferred else next((str(p.get('scenario_id')) for p in scenario_plans if isinstance(p, dict)), '')
    qualification = (scoped.get('strategies') or {}).get(strategy_id, {}) if scoped is not None else None
    scenario_state = str(selection['row'].get('state') or 'neutral').lower()
    active_plan = next((
        plan for plan in scenario_plans
        if isinstance(plan, dict) and str(plan.get('scenario_id') or '') == (strategy_id or active_scenario_id)
    ), None)
    scenario_candidate_codes = None
    if active_plan is not None and 'trade_candidates' in active_plan:
        scenario_candidate_codes = {normalize_stock_code(row.get('code', row.get('代码'))) for row in active_plan.get('trade_candidates') or [] if isinstance(row, dict)}
    if active_plan:
        condition = 'any_invalidation' if scenario_state == 'invalidated' else (
            'all_required_triggers' if scenario_state == 'supported' else 'partial_confirmation'
        )
        position_rule = next((
            rule for rule in (active_plan.get('position_adjustment_rules') or ())
            if isinstance(rule, dict) and str(rule.get('condition') or '') == condition
        ), None)
        try:
            target = float(position_rule.get('target')) if position_rule else None
        except (TypeError, ValueError):
            target = None
        if target is not None and 0 <= target <= 1:
            value = target * 10
            structured_position = f'{int(value)} 成' if value.is_integer() else f'{value:.1f} 成'
            structured_posture = '场景确认' if condition == 'all_required_triggers' else (
                '场景失效' if condition == 'any_invalidation' else '部分确认'
            )
            structured_action = {
                'all_required_triggers': '按场景上限执行',
                'partial_confirmation': '按场景中枢执行',
                'any_invalidation': '降至场景下限',
            }[condition]

    # 仓位只允许由结构化盘面事实决定，不能从 scene/desc/AI 文案关键词反推。
    # thesis 缺失时使用兼容性的数值事实降级，不使用中文文案。
    thesis = ctx.get('market_thesis') if isinstance(ctx.get('market_thesis'), dict) else {}
    breadth_relay = thesis.get('breadth_relay_state') if isinstance(thesis.get('breadth_relay_state'), dict) else {}
    dimensions = thesis.get('dimensions') if isinstance(thesis.get('dimensions'), dict) else {}
    breadth_state = str(
        breadth_relay.get('breadth')
        or (dimensions.get('index_breadth') or {}).get('state')
        or ''
    ).lower()
    relay_state = str(
        breadth_relay.get('relay')
        or (dimensions.get('relay_quality') or {}).get('state')
        or ''
    ).lower()
    feedback_state = str((dimensions.get('high_level_feedback') or {}).get('state') or '').lower()
    breadth = ctx.get('breadth_ratio', ctx.get('ad_ratio'))
    ladder = ctx.get('ladder')
    dt = int(ctx.get('dt') or 0)
    if thesis:
        weak = breadth_state == 'weak' or feedback_state in {'negative', 'deteriorating'}
        strong = (
            breadth_state == 'strong'
            and relay_state == 'strong'
            and feedback_state in {'positive', 'supportive', 'confirmed', ''}
        )
    else:
        weak = (isinstance(breadth, (int, float)) and breadth < 0.45) or dt >= 15
        strong = (
            isinstance(breadth, (int, float)) and breadth >= 0.65
            and isinstance(ladder, (int, float)) and ladder >= 12
            and dt <= 5
        )
    if weak:
        position, posture = '0-2 成', '防守'
        core_action = '高位减仓，只保留最强观察仓'
    elif strong:
        position, posture = '6-8 成', '进攻'
        core_action = '持有主线核心，分歧回封时加仓'
    else:
        position, posture = '2-4 成', '试错'
        core_action = '只做低位晋级，高位孤峰不追'
    position_source = 'market_thesis'
    if structured_position is not None:
        position, posture, core_action = structured_position, structured_posture, structured_action
        position_source = 'scenario_plan'

    if selection['blocked']:
        position, posture, core_action = '0 成', '场景失效', '情景失效，不开新仓；重新生成并验证计划'
        position_source = 'scenario_invalidation'

    group_specs = {
        'attack': {
            'label': '进攻组', 'position': '单票不超过 1 成',
            'action': '分歧回封买入',
            'trigger': '首次回封且同题材至少 2 只保持红盘',
            'invalid': '跌破昨日收盘且题材无跟随',
            'limit': 5,
        },
        'confirm': {
            'label': '确认组', 'position': '单票不超过 1.5 成',
            'action': '晋级确认后加仓',
            'trigger': '放量晋级且同梯队至少 1 只跟随',
            'invalid': '炸板后不能回封或同梯队集体转弱',
            'limit': 5,
        },
        'risk': {
            'label': '风险组', 'position': '不新增仓位',
            'action': '仅作风险锚；走弱时取消新增计划',
            'trigger': '仅作情绪锚，不把孤峰回封当作追高依据',
            'invalid': '放量断板或跌停反馈扩大',
            'limit': 4,
        },
    }
    zero_position = bool(
        str(position or '').strip() in {'空仓', '0成', '0 成'}
        or re.fullmatch(r'0(?:\.0+)?\s*成', str(position or '').strip())
    )
    strategy_permitted = (qualification is None or bool(qualification.get('plan_permitted') and active_plan
                          and qualification.get('rule_fingerprint') == rule_fingerprint(active_plan)))
    execution_allowed = mode == 'decision' and strategy_permitted and not zero_position and posture != '场景失效'

    groups_out = []
    for role in ('attack', 'confirm', 'risk'):
        spec = group_specs[role]
        role_rows = []
        for row in [item for item in rows if item['role'] == role]:
            action = spec['action']
            trigger = spec['trigger']
            if scoped is not None and strategy_id == 'selective_mainline_hold' and role != 'risk':
                action = '核心强度与换手确认后进入条件计划'
                trigger = '核心强于市场、换手确认且未跌破竞价低点；逐项验证，不依赖全市场回封率'
            if role in {'attack', 'confirm'} and not execution_allowed:
                action = '仅观察，不下单'
                # 解耦风控与条件：保留真实技术触发条件，绝不覆盖为未开放执行
            role_rows.append({
                **row,
                'action': action,
                'trigger': trigger,
                'invalid': spec['invalid'],
                'candidate_eligible': bool(row.get('candidate_eligible')),
                'scenario_candidate_eligible': scenario_candidate_codes is None or row.get('code') in scenario_candidate_codes,
                'execution_allowed': bool(execution_allowed and role != 'risk' and row.get('candidate_eligible')
                                          and (scenario_candidate_codes is None or row.get('code') in scenario_candidate_codes)),
            })
        if role_rows:
            groups_out.append({
                'code': role,
                'label': spec['label'] if execution_allowed or role == 'risk' else '观察组',
                'position': spec['position'] if execution_allowed or role == 'risk' else '不新增仓位',
                'rows': role_rows,
            })
    return {
        'position': position,
        'posture': posture,
        'core_action': core_action,
        'position_source': position_source,
        'active_scenario_id': active_scenario_id or None,
        'strategy_id': strategy_id or None,
        'strategy_qualification': qualification,
        'strategy_scope_enabled': scoped is not None,
        'decision_scenario_id': latest_phase.get('decision_scenario_id'),
        'scenario_status': latest_phase.get('scenario_status'),
        'execution_allowed': execution_allowed,
        'publication_mode': mode,
        'groups': groups_out,
    }


def _flatten_action_plan_rows(plan: dict) -> list[dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    for group in list(plan.get('groups') or []):
        if not isinstance(group, dict):
            continue
        for row in list(group.get('rows') or []):
            if isinstance(row, dict):
                rows.append({**row, 'group_code': str(group.get('code') or '')})
    return rows


def build_today_decision(
    ctx: dict, action_plan: dict | None = None, judgement: dict | None = None,
) -> dict[str, Any]:
    '''将完整看板压缩为盘前可执行的三项检查清单。'''
    ctx = _refresh_scoped_context(ctx)
    # In scoped mode only the canonical current strategy/funnel can create a
    # plan; a supplied legacy plan cannot borrow another strategy's permission.
    plan = _build_action_plan(ctx, judgement) if scoped_qualification(ctx.get('data_quality')) is not None else action_plan or _build_action_plan(ctx, judgement)
    rows = _flatten_action_plan_rows(plan)
    actionable = [row for row in rows if row.get('role') in {'attack', 'confirm'}]
    risk_rows = [row for row in rows if row.get('role') == 'risk']

    mainline = ctx.get('mainline_review') if isinstance(ctx.get('mainline_review'), dict) else {}
    concentration = (
        ctx.get('mainline_concentration')
        if isinstance(ctx.get('mainline_concentration'), dict) else {}
    )
    top1 = str(mainline.get('top1') or concentration.get('top_mainline') or '方向待确认').strip()
    top_share = mainline.get('concentration', concentration.get('top_share'))
    mainline_label = top1
    if isinstance(top_share, (int, float)):
        mainline_label += f' · {float(top_share):.0%}'

    same_line = [
        row for row in actionable
        if matches_mainline(row.get('sector'), top1)
        and row.get('candidate_eligible') is not False and row.get('scenario_candidate_eligible') is not False
    ]
    # 唯一主线卡只允许展示同主线候选；没有匹配时明确为空，
    # 不能用其他题材填满页面。观察模式可以显示同主线观察对象，
    # 但只有执行资格成立时才产生首选/备选。
    mainline_names = '、'.join(
        str(row.get('name') or '') for row in same_line[:3] if row.get('name')
    ) or '暂无合格主线候选'
    risk_names = '、'.join(
        str(row.get('name') or '') for row in risk_rows[:3] if row.get('name')
    ) or '高标与跌停反馈'

    readiness = build_decision_readiness(
        quality=ctx.get('data_quality'), market_state=ctx.get('market_state'),
        action_plan=plan, scenario_posterior=ctx.get('scenario_posterior'),
        phase_snapshots=ctx.get('phase_snapshots'), report_date=ctx.get('date_str'),
        target_trade_date=ctx.get('next_trade_date'),
    )
    execution_allowed = readiness['execution_ready']
    selected = same_line[:3] if readiness['plan_permitted'] else []
    priority_rows = []
    for index, row in enumerate(selected):
        priority_rows.append({
            **row,
            'priority': 'primary' if index == 0 else 'alternate',
        })
    selected_codes = {str(row.get('code') or '') for row in priority_rows}
    annotated_groups = []
    for group in plan.get('groups') or []:
        if not isinstance(group, dict):
            continue
        annotated_rows = []
        for row in group.get('rows') or []:
            if not isinstance(row, dict):
                continue
            code = str(row.get('code') or '')
            marker = next((item.get('priority') for item in priority_rows
                           if str(item.get('code') or '') == code), None)
            annotated_rows.append({**row, 'priority': marker or '',
                'conditional_action': row.get('conditional_action') or row.get('action'),
                'action': (row.get('action') if row.get('role') == 'risk' or (execution_allowed and code in selected_codes)
                           else '等待确认，未触发不执行' if code in selected_codes else '仅观察，不下单'),
                'execution_allowed': bool(row.get('execution_allowed') and code in selected_codes)})
        annotated_groups.append({**group, 'rows': annotated_rows})
    priority = {
        'mainline': top1,
        'primary': priority_rows[0] if priority_rows else None,
        'alternates': priority_rows[1:3],
        'candidate_count': len(same_line),
        'selection_scope': 'mainline_only',
        'reason': (
            '执行资格成立后按主线匹配顺序选出首选与备选。'
            if priority_rows else '暂无可执行的同主线候选；不使用其他题材填充。'
        ),
    }
    execution_contract = build_execution_contract(
        plan, price_df=ctx.get('price_df'), holdings=ctx.get('holdings'),
        report_date=ctx.get('date_str'), next_trade_date=ctx.get('next_trade_date'),
    )
    execution_by_code = execution_contract.get('details') or {}
    enriched_groups = []
    for group in annotated_groups:
        enriched_rows = []
        for row in group.get('rows') or []:
            code = str(row.get('code') or '')
            enriched_rows.append({**row, 'execution': execution_by_code.get(code, {})})
        enriched_groups.append({**group, 'rows': enriched_rows})
    enriched_by_code = {row.get('code'): row for group in enriched_groups for row in group.get('rows') or []}
    if priority['primary']:
        priority['primary'] = enriched_by_code[priority['primary']['code']]
        priority['alternates'] = [enriched_by_code[row['code']] for row in priority['alternates']]
    plan = {
        **plan, 'groups': enriched_groups, 'priority': priority,
        'report_date': str(ctx.get('date_str') or ''),
        'trading_date': ctx.get('next_trade_date') or (ctx.get('scenario_posterior') or {}).get('target_trade_date'),
        'plan_permitted': readiness['plan_permitted'], 'execution_ready': readiness['execution_ready'],
        'execution_contract': execution_contract,
        'candidate_funnel_fingerprint': _candidate_funnel(ctx).get('fingerprint'),
        'funnel_rejections': _candidate_funnel(ctx).get('rejected', []),
    }
    default_action = {
        'no_new_positions': '不开新仓，只观察条件是否成立',
        'wait_confirmation': '等待确认，未触发不执行',
        'enter_plan': str(plan.get('core_action') or '按已确认条件计划执行'),
    }[readiness['action']['status']]

    watch_items = [
        {
            'code': 'market_gate',
            'title': '市场开关',
            'headline': (f'条件计划仓位 {plan.get("position")}' if readiness['plan_permitted'] else '当前不开新仓'),
            'detail': f'默认动作：{default_action}',
            'check': '9:35 前观察上涨家数、跌停反馈和中位梯队承接；恶化则取消全部新仓。',
        },
        {
            'code': 'mainline',
            'title': '唯一主线',
            'headline': mainline_label,
            'detail': f'条件候选：{mainline_names}',
            'check': '至少出现同题材联动和梯队晋级；单一高开或孤立涨停不算确认。',
        },
        {
            'code': 'risk_gate',
            'title': '风险开关',
            'headline': risk_names,
            'detail': '高标只作情绪锚，不作为追高理由。',
            'check': '放量断板、批量负反馈或跌停扩张时，立即维持或恢复空仓。',
        },
    ]
    return {
        'report_date': str(ctx.get('date_str') or ''),
        'execution_allowed': execution_allowed,
        'default_action': default_action,
        'position': str(plan.get('position') or '0 成'),
        'mainline': top1,
        'watch_items': watch_items,
        'candidates': _flatten_action_plan_rows(plan),
        'candidate_funnel': _candidate_funnel(ctx),
        'action_plan': plan,
        'priority': priority,
        'readiness': readiness,
        # Replay must persist this sanitized, refreshed assessment, not ctx's
        # pre-render authorization (which may have just been revoked).
        'strategy_qualification': scoped_qualification(ctx.get('data_quality')),
    }


def _today_three_html(ctx: dict, action_plan: dict, prefix: str = '',
                      decision: dict | None = None) -> str:
    # 调用方几乎总是刚算完 today_decision; 透传进来就不必用同一份 ctx/plan 再算一遍。
    # 与 build_today_focus_rows 的 `decision=` 参数同一套约定。
    decision = decision or build_today_decision(ctx, action_plan=action_plan)
    cards = []
    accents = {'market_gate': '#f0b429', 'mainline': '#58a6ff', 'risk_gate': '#f85149'}
    for item in decision['watch_items']:
        color = accents.get(str(item.get('code') or ''), '#8b949e')
        cards.append(
            f'<article class="{prefix}today-watch" style="min-width:0;padding:14px 15px;'
            'border:1px solid rgba(48,54,61,0.85);background:rgba(22,27,34,.66);border-radius:8px">'
            f'<div style="color:{color};font-size:12px;font-weight:800;margin-bottom:6px">{_esc(item.get("title"))}</div>'
            f'<div style="color:#f0f6fc;font-size:15px;font-weight:800;line-height:1.4">{_esc(item.get("headline"))}</div>'
            f'<div style="color:#c9d1d9;font-size:12px;line-height:1.55;margin-top:6px">{_esc(item.get("detail"))}</div>'
            f'<div style="color:#8b949e;font-size:11px;line-height:1.55;margin-top:6px">{_esc(item.get("check"))}</div>'
            '</article>'
        )
    status = {
        'no_new_positions': '当前默认不开新仓',
        'wait_confirmation': '条件计划获准，等待信号确认',
        'enter_plan': '仅报告时点确认，目标交易日仍需复核',
    }[decision['readiness']['action']['status']]
    return f'''
    <section class="{prefix}today-three" style="margin:14px 0 18px">
      <div style="display:flex;align-items:end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:9px">
        <div style="color:#ffcc00;font-size:16px;font-weight:850;border-left:3px solid #ffcc00;padding-left:9px">今日只看三件事</div>
        <div style="color:#8b949e;font-size:11px">{_esc(status)} · 数据日期 {_esc(decision.get('report_date') or '—')}</div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:9px">{''.join(cards)}</div>
    </section>'''


def build_today_focus_rows(ctx: dict, action_plan: dict | None = None, *, decision: dict | None = None) -> list[dict[str, Any]]:
    '''返回与今日执行计划同源、兼容旧表头的候选行。'''
    decision = decision or build_today_decision(ctx, action_plan=action_plan)
    plan = decision['action_plan']
    role_labels = {'attack': '进攻观察', 'confirm': '确认观察', 'risk': '风险锚'}
    rows: list[dict[str, Any]] = []
    for row in decision['candidates']:
        code = normalize_stock_code(row.get('code'))
        if not code:
            continue
        role = str(row.get('role') or row.get('group_code') or '')
        trigger = str(row.get('trigger') or '')
        invalid = str(row.get('invalid') or '')
        executable = bool(row.get('execution_allowed') and decision['execution_allowed'])
        readiness = decision['readiness']
        permitted = bool(row.get('execution_allowed') and readiness['plan_permitted'])
        name_str = str(row.get('name') or '')
        h_val = int(row.get('height') or 0)
        if role == 'risk':
            tactic_label = '战法 E: 接力退潮空间防守'
        elif any(k in name_str for k in ['旭创', '易盛', '富联', '曙光', '科技', '讯飞', '中芯', '华创', '恒瑞', '药明']):
            tactic_label = '铁律 4: 人气容量龙反包律'
        elif h_val >= 5:
            tactic_label = '战法 A: 空间突破与总龙晋级律'
        elif h_val in [2, 3, 4] and ('卡位' in role or '身位' in role):
            tactic_label = '铁律 3: 双子星卡位生死律'
        elif h_val in [2, 3, 4]:
            tactic_label = '铁律 2: 梯队接力与卡位律'
        elif h_val == 1 or '首板' in role:
            tactic_label = '战法 C: 核心主线梯队扩散律'
        else:
            tactic_label = '铁律 2: 龙头梯队接力律'

        rows.append({
            '报告日期': decision['report_date'],
            '股票': str(row.get('name') or ''),
            '代码': code,
            '板块': str(row.get('sector') or '题材待确认'),
            '角色': role_labels.get(role, role or '观察'),
            '策略池': f'【{role_labels.get(role, role or "观察")}】',
            '匹配战法': tactic_label,
            '可执行': '是' if executable else '否',
            '优先级': {'primary': '首选', 'alternate': '备选'}.get(str(row.get('priority') or ''), '观察'),
            '条件计划许可': '是' if permitted else '否',
            '数据资格': readiness['data']['label'],
            '策略资格': readiness['strategy']['label'],
            '信号状态': readiness['signal']['label'],
            '操作结论': readiness['action']['label'],
            '结论原因': readiness['action']['reason'],
            '重新评估条件': '；'.join(readiness['recheck_conditions']),
            '验证时点': readiness['signal']['phase'],
            '价格参数状态': str((row.get('execution') or {}).get('price_status') or 'unavailable'),
            '报告日收盘参考': (str((row.get('execution') or {}).get('reference_close'))
                              if (row.get('execution') or {}).get('reference_close') is not None else ''),
            '入场价': '',
            '失效价': '',
            '持仓状态': str((row.get('execution') or {}).get('holding_status') or 'not_provided'),
            'T+1约束': str((row.get('execution') or {}).get('t_plus_one') or ''),
            '计划有效期': str((row.get('execution') or {}).get('valid_until') or ''),
            '执行备注': str((row.get('execution') or {}).get('price_note') or ''),
            '操作': (str(row.get('action') or '') if executable or role == 'risk'
                     else ('等待确认，未触发不执行' if permitted else '仅观察，不下单')),
            '触发条件': trigger,
            '失效条件': invalid,
            '入场条件': trigger,
            '防守位': invalid,
            '建议仓位': str(plan.get('position') or '0 成') if permitted else '不新增仓位',
            '模型参考仓位': str(plan.get('position') or ''),
            '默认动作': decision['default_action'],
            '数据状态': str(plan.get('publication_mode') or ctx.get('publication_mode') or 'observation'),
            '数据来源': '今日执行计划',
            'code': code,
            'name': str(row.get('name') or ''),
            'market': code[:2],
            'tradeable': True,
        })
    return rows


def write_today_focus_pool(ctx: dict, output_path: Any, action_plan: dict | None = None, *, decision: dict | None = None) -> int:
    '''原子写出与“明日执行计划”同源的股票池，空结果也覆盖旧文件。'''
    fieldnames = [
        '报告日期', '股票', '代码', '板块', '角色', '策略池', '匹配战法', '可执行', '操作',
        '触发条件', '失效条件', '入场条件', '防守位', '建议仓位', '默认动作',
        '数据状态', '数据来源', 'code', 'name', 'market', 'tradeable',
        '优先级', '条件计划许可', '数据资格', '策略资格', '信号状态', '操作结论',
        '结论原因', '重新评估条件', '验证时点', '价格参数状态', '报告日收盘参考',
        '入场价', '失效价', '持仓状态', 'T+1约束', '计划有效期', '执行备注', '模型参考仓位',
    ]
    rows = build_today_focus_rows(ctx, action_plan=action_plan, decision=decision)
    output = os.fspath(output_path)
    parent = os.path.dirname(os.path.abspath(output))
    os.makedirs(parent, exist_ok=True)
    temp_path = output + '.tmp'
    try:
        with open(temp_path, 'w', encoding='utf-8-sig', newline='') as handle:
            writer = csv.DictWriter(handle, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
        os.replace(temp_path, output)
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)
    return len(rows)


def _compact_market_facts_html(ctx: dict, prefix: str = '') -> str:
    ladder = ctx.get('ladder_metrics') if isinstance(ctx.get('ladder_metrics'), dict) else {}
    daily_delta = ctx.get('daily_delta') if isinstance(ctx.get('daily_delta'), dict) else {}
    promotion_label = '二进三'
    promotion_text = '样本待补'
    if daily_delta.get('available'):
        rates = ladder.get('advancement_rates') if isinstance(ladder.get('advancement_rates'), dict) else {}
        row = rates.get('2_to_3') if isinstance(rates.get('2_to_3'), dict) else {}
        trials = row.get('trials', row.get('eligible'))
        successes = row.get('successes', row.get('advanced'))
        if isinstance(trials, (int, float)) and trials > 0 and isinstance(successes, (int, float)):
            promotion_text = f'{int(successes)}/{int(trials)}（{successes / trials:.0%}）'
    if promotion_text == '样本待补':
        echelon_counts: dict[int, int] = {}
        for group in list(ctx.get('echelon') or []):
            if not isinstance(group, dict):
                continue
            height = _height_number(group.get('height'))
            if height not in (2, 3):
                continue
            count = group.get('count')
            if not isinstance(count, (int, float)):
                count = len(list(group.get('stock_details') or []))
            echelon_counts[height] = int(count)
        if 2 in echelon_counts and 3 in echelon_counts:
            promotion_label = '低位梯队'
            promotion_text = f'2板 {echelon_counts[2]} / 3板 {echelon_counts[3]}'

    missing = ladder.get('missing_heights') if isinstance(ladder.get('missing_heights'), list) else []
    missing_text = '、'.join(f'{int(value)}板' for value in missing if isinstance(value, (int, float)))
    height_text = f'最高 {_fmt(ctx.get("curr_h"), "0")}板'
    if missing_text:
        height_text += f' · 缺 {missing_text}'

    mainline = ctx.get('mainline_review') if isinstance(ctx.get('mainline_review'), dict) else {}
    concentration_source = (
        ctx.get('mainline_concentration')
        if isinstance(ctx.get('mainline_concentration'), dict)
        else {}
    )
    top1 = str(mainline.get('top1') or concentration_source.get('top_mainline') or '方向待确认')
    concentration = ctx.get('mainline_concentration')
    if not isinstance(concentration, (int, float)):
        concentration = mainline.get('concentration', concentration_source.get('top_share'))
    mainline_text = top1
    if isinstance(concentration, (int, float)):
        mainline_text += f' · {concentration:.0%}'

    up_val, dn_val = ctx.get('up'), ctx.get('down')
    breadth_val = ctx.get('breadth_ratio', ctx.get('ad_ratio'))
    if isinstance(up_val, (int, float)) and isinstance(dn_val, (int, float)) and (up_val > 0 or dn_val > 0):
        ad_summary = f'涨 {int(up_val)} / 跌 {int(dn_val)}'
        if isinstance(breadth_val, (int, float)):
            ad_summary += f'（{breadth_val:.0%}）'
    else:
        ad_summary = '涨跌待补'

    facts = (
        ('市场广度', ad_summary),
        ('涨跌停', f'涨停 {_fmt(ctx.get("zt"), "0")} / 跌停 {_fmt(ctx.get("dt"), "0")}'),
        (promotion_label, promotion_text),
        ('空间结构', height_text),
        ('领先主线', mainline_text),
    )
    items = ''.join(
        '<div style="min-width:0;padding:9px 12px;border-left:2px solid rgba(139,148,158,.45)">'
        f'<div style="color:#8b949e;font-size:10px;line-height:1.3">{_esc(label)}</div>'
        f'<div style="color:#e6edf3;font-size:13px;font-weight:750;line-height:1.45;overflow-wrap:anywhere">{_esc(value)}</div>'
        '</div>'
        for label, value in facts
    )
    return (
        f'<div class="{prefix}market-facts" style="display:grid;grid-template-columns:'
        f'repeat(auto-fit,minmax(150px,1fr));gap:6px;margin:8px 0 18px">{items}</div>'
    )


def _format_headline_conclusion(
    today_decision: dict, scene: Any, judgement: dict,
) -> tuple[str, str, str]:
    """统一生成主/内嵌看板首屏的‘唯一操作结论’文案。"""
    readiness = today_decision.get('readiness') or {}
    action = readiness.get('action') or {}
    if readiness.get('plan_permitted'):
        pos = str(today_decision.get('position') or '').strip()
        mainline = str(today_decision.get('mainline') or '').strip()
        pri = ((today_decision.get('priority') or {}).get('primary') or {}).get('name') or ''
        prefix = '可执行 · ' if readiness.get('execution_ready') else '条件计划 · '
        if mainline and mainline != '方向待确认':
            val = f'{prefix}主攻 {mainline}' + (f'（{pos}）' if pos else '')
        else:
            val = f'{prefix}计划仓位 {pos}' if pos else str(action.get('label') or '等待确认')
        sub_parts = []
        if pri:
            sub_parts.append(f'首选聚焦 {pri}（盘中触发即买，不追非主线跟风）')
        sub_parts.append(f'盘面：{scene} · {judgement.get("condition")}')
        return '唯一操作结论', _esc(val), (
            (_esc(sub_parts[0]) + '<br>' if len(sub_parts) > 1 else '')
            + f'<span style="font-size:11px;color:#8b949e">{_esc(sub_parts[-1])}</span>'
        )
    _reason_text = _esc(action.get('reason') or '')
    if '这不是缺行情' in _reason_text:
        _reason_text = _reason_text.split('；这不是缺行情')[0] + '。'
    return (
        '唯一操作结论',
        _esc(action.get('label') or '不开新仓'),
        _reason_text
        + '<br><span style="font-size:11px;color:#8b949e">盘面判断：'
        + _esc(scene) + ' · ' + _esc(judgement.get('condition')) + '</span>',
    )


def _select_visible_action_codes(plan: dict) -> tuple[set, set, list[dict]]:
    all_rows = _flatten_action_plan_rows(plan)
    priority = plan.get('priority') or {}
    picks = [priority.get('primary'), *(priority.get('alternates') or [])]
    pick_codes = {row.get('code') for row in picks if isinstance(row, dict)}
    if not pick_codes:
        pick_codes = {row.get('code') for row in all_rows if row.get('role') in {'attack', 'confirm'}
                      and row.get('candidate_eligible') is not False and row.get('scenario_candidate_eligible') is not False}
        pick_codes = set([row.get('code') for row in all_rows if row.get('code') in pick_codes][:3])
    if not pick_codes:
        fallback_rows = sorted(
            [row for row in all_rows if row.get('role') in {'attack', 'confirm'}],
            key=lambda row: (
                not bool(row.get('mainline_match')),
                not bool(row.get('candidate_eligible')),
                -_height_number(row.get('height')),
                str(row.get('code') or ''),
            ),
        )
        pick_codes = {row.get('code') for row in fallback_rows[:3]}
    risk_codes = {row.get('code') for row in sorted(
        [row for row in all_rows if row.get('role') == 'risk'],
        key=lambda row: (-_height_number(row.get('height')), str(row.get('code'))))[:2]}
    return pick_codes, risk_codes, all_rows


def _render_execution_constraints_html(plan: dict) -> str:
    """Render per-stock price, holding, and T+1 constraints for the standalone audit page."""
    pick_codes, risk_codes, all_rows = _select_visible_action_codes(plan)
    visible_codes = pick_codes | risk_codes
    rows_html = []
    for row in all_rows:
        if not isinstance(row, dict) or row.get('code') not in visible_codes:
            continue
        execution = row.get('execution') or {}
        ref_close = execution.get('reference_close')
        ref_text = f'{ref_close:.2f}' if isinstance(ref_close, (int, float)) else '—'
        rows_html.append(
            f'<tr><td><b>{_esc(row.get("name"))}</b></td>'
            f'<td style="font-family:monospace">{_esc(row.get("code"))}</td>'
            f'<td>{_esc(ref_text)}</td>'
            f'<td>{_esc(execution.get("price_note") or "价格参数不可用")}</td>'
            f'<td>{_esc(execution.get("holding_note") or "未提供持仓")}</td>'
            f'<td>{_esc(execution.get("t_plus_one") or "T+1约束待确认")}</td></tr>'
        )
    if not rows_html:
        return ''
    return (
        '<section class="execution-constraints" style="margin:14px 0;padding:14px 16px;'
        'background:#161b22;border:1px solid #30363d;border-radius:8px;font-size:12px">'
        '<b style="color:#f0f6fc;font-size:13px">锚定标的价格参数、持仓与 T+1 约束明细</b>'
        '<div style="overflow:auto;margin-top:8px"><table style="width:100%;text-align:left">'
        '<thead><tr><th>标的</th><th>代码</th><th>参考收盘</th><th>价格参数说明</th><th>持仓状态</th><th>交易约束</th></tr></thead>'
        f'<tbody>{"".join(rows_html)}</tbody></table></div></section>'
    )


def _render_candidate_audit_html(plan: dict) -> str:
    """Render rejected / non-selected candidate audit table for the standalone audit page."""
    pick_codes, risk_codes, all_rows = _select_visible_action_codes(plan)
    visible_codes = pick_codes | risk_codes
    reasons = {'off_mainline': '非当前主线', 'risk_anchor': '仅作风险锚', 'mainline_unknown': '主线尚未确认',
               'strategy_role': '不符合当前策略角色', 'not_tradeable': '证券资格未通过', 'attribution_missing': '缺少个股题材归因'}
    other_rows = {str(row.get('code')): row for row in all_rows if row.get('code') not in visible_codes}
    for row in plan.get('funnel_rejections') or []:
        if row.get('code') not in visible_codes:
            other_rows.setdefault(str(row.get('code')), row)
    if not other_rows:
        return ''
    table = ''.join(
        f'<tr><td>{_esc(row.get("name"))}</td><td style="font-family:monospace">{_esc(row.get("code"))}</td>'
        f'<td>{_esc(row.get("sector"))}</td>'
        f'<td>{_esc(reasons.get(row.get("rejection_reason"), "未进入首选/备选；仅观察"))}</td></tr>'
        for row in other_rows.values()
    )
    return (
        f'<details class="candidate-audit" style="margin:14px 0;padding:14px 16px;'
        'background:#161b22;border:1px solid #30363d;border-radius:8px;font-size:12px">'
        f'<summary style="cursor:pointer;font-weight:700;color:#c9d1d9">其余观察与未采用对象（{len(other_rows)}只）</summary>'
        '<div style="overflow:auto;max-height:360px;margin-top:10px"><table style="width:100%;text-align:left">'
        '<thead><tr><th>标的</th><th>代码</th><th>题材</th><th>未采用原因</th></tr></thead>'
        f'<tbody>{table}</tbody></table></div></details>'
    )


def _action_plan_html(plan: dict, prefix: str = '') -> str:
    groups = [group for group in plan.get('groups') or [] if isinstance(group, dict)]
    if not groups:
        return ''
    pick_codes, risk_codes, _all_rows = _select_visible_action_codes(plan)
    visible_codes = pick_codes | risk_codes
    tone = {'attack': '#f85149', 'confirm': '#d29922', 'risk': '#58a6ff'}
    group_html = []
    report_date_val = str(plan.get('report_date') or '')
    kpl_map = {}
    if report_date_val:
        try:
            from stock_evidence import build_stock_reason_text, load_kpl_stock_map
            kpl_map = load_kpl_stock_map(report_date_val)
        except Exception:
            kpl_map = {}
    else:
        from stock_evidence import build_stock_reason_text

    has_price_disclosure = False
    for group in groups:
        code = str(group.get('code') or 'confirm')
        color = tone.get(code, '#8b949e')
        rows = []
        for row in group.get('rows') or []:
            if not isinstance(row, dict) or row.get('code') not in visible_codes:
                continue
            marker = {'primary': '首选', 'alternate': '备选'}.get(
                row.get('priority'),
                '风险锚' if row.get('role') == 'risk' else ('核心先锋' if row.get('role') == 'attack' else '梯队确认')
            )
            execution = row.get('execution') or {}
            ref_close = execution.get('reference_close')
            if execution.get('price_note') or ref_close is not None or execution.get('holding_note'):
                has_price_disclosure = True
            ref_badge = f'<span style="color:#58a6ff;font-family:monospace;font-size:11px;background:rgba(88,166,255,0.1);padding:1px 6px;border-radius:4px;border:1px solid rgba(88,166,255,0.25);">参考收盘 {ref_close:.2f}</span>' if isinstance(ref_close, (int, float)) else ''

            code_6 = str(row.get('code') or '')[-6:]
            kpl_extra = kpl_map.get(code_6) or {}
            enriched_row = {
                **row,
                'concept': row.get('concept') or kpl_extra.get('concept') or row.get('sub') or '',
                'kpl_plate': row.get('kpl_plate') or kpl_extra.get('plate') or '',
                'leading_reason': row.get('leading_reason') or kpl_extra.get('leading_reason') or '',
                'order_amount_yi': row.get('order_amount_yi') if row.get('order_amount_yi') is not None else kpl_extra.get('order_amount_yi'),
            }
            reason_summary = build_stock_reason_text(enriched_row)
            reason_block = (
                f'<div style="color:#e6edf3;margin-top:4px;padding-top:4px;border-top:1px dashed #21262d;">'
                f'<b style="color:#79c0ff;">💡 概念与领涨原因：</b>{_esc(reason_summary)}</div>'
                if reason_summary else ''
            )
            display_action = str(row.get('action') or '')
            if plan.get('plan_permitted') and display_action == '等待确认，未触发不执行':
                cond_act = str(row.get('conditional_action') or '').strip()
                display_action = f'达标即买：{cond_act}' if cond_act else '达标触发介入'

            rows.append(
                '<article class="candidate-card" style="min-width:0;padding:12px 14px;margin-top:10px;background:#0d1117;border:1px solid #21262d;border-radius:8px;">'
                f'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">'
                f'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><b style="color:#f0f6fc;font-size:14px">{_esc(row.get("name"))}</b>'
                f'<span style="color:#8b949e;font-size:11px;font-family:monospace;">{_esc(row.get("code"))}</span>{ref_badge}</div>'
                f'<span style="color:{color};background:{color}1a;border:1px solid {color}4d;padding:2px 8px;border-radius:12px;font-size:11px;font-weight:700;white-space:nowrap;">{marker}</span></div>'
                f'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-size:11px;">'
                f'<span style="color:#8b949e;">高度：<b style="color:#c9d1d9;">{_esc(row.get("height"))}板</b> · 板块：<b style="color:#c9d1d9;">{_esc(row.get("sector"))}</b></span>'
                f'<span style="color:{color};font-weight:700;">{_esc(display_action)}</span></div>'
                '<div style="font-size:12px;line-height:1.6;overflow-wrap:anywhere;background:rgba(22,27,34,0.7);padding:8px 10px;border-radius:6px;border:1px solid rgba(48,54,61,0.75);">'
                f'<div style="color:#c9d1d9;"><b style="color:#3fb950;">触发条件：</b>{_esc(row.get("trigger"))}</div>'
                f'<div style="color:#c9d1d9;margin-top:3px;"><b style="color:#f85149;">失效底线：</b>{_esc(row.get("invalid"))}</div>'
                f'{reason_block}'
                '</div></article>'
            )
        if rows:
            group_html.append(
                f'<section class="{prefix}action-group" style="min-width:0;border:1px solid #30363d;border-radius:10px;padding:14px 16px;background:rgba(22,27,34,0.85);box-shadow:0 4px 12px rgba(0,0,0,0.2);">'
                f'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-bottom:6px;border-bottom:1px solid #21262d;">'
                f'<b style="color:{color};font-size:13px">{_esc(group.get("label"))}</b> '
                f'<span style="font-size:11px;color:#8b949e;background:#0d1117;padding:2px 8px;border-radius:4px;border:1px solid #21262d;">{_esc(group.get("position"))}</span></div>'
                + ''.join(rows) + '</section>'
            )
    if plan.get('plan_permitted'):
        position_label = '条件确认后计划仓位' if plan.get('execution_ready') else '待触发条件仓位'
        position_note = f"{position_label} {_esc(plan.get('position'))}"
    else:
        position_note = f"防守观察（当前未授权新增开仓） · 模型参考区间 {_esc(plan.get('position'))}"
    disclosure_note = (
        '<div style="font-size:11px;color:#8b949e;margin-top:10px;line-height:1.5">'
        '注：参考收盘为报告日未复权收盘参考，当前未提供持仓且受A股T+1约束。</div>'
        if has_price_disclosure else ''
    )
    return (f'<section class="{prefix}action-plan" style="margin:18px 0;padding:16px 18px;background:rgba(22,27,34,0.6);border:1px solid #30363d;border-radius:12px;">'
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">'
            '<div style="color:#f0f6fc;font-size:15px;font-weight:800;display:flex;align-items:center;gap:8px;"><span style="display:inline-block;width:4px;height:15px;background:#f85149;border-radius:2px;"></span>🎯 明日执行计划与锚定标的</div>'
            f'<div style="color:#e3b341;font-size:12px;font-weight:600;background:rgba(227,179,65,0.1);border:1px solid rgba(227,179,65,0.3);padding:3px 10px;border-radius:6px;">{position_note}</div></div>'
            f'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">{"".join(group_html)}</div>{disclosure_note}</section>')


def _win_rate_color(wr: float | None) -> str:
    if wr is None:
        return '#8b949e'
    if wr >= 0.65:
        return '#3fb950'
    if wr >= 0.45:
        return '#d29922'
    return '#ff4444'


def _pick_base_scenario(scenarios: list[dict]) -> tuple[dict | None, int]:
    """从情形列表里挑"概率最高"的作为基准情形 (供重点提炼带高亮).
    prob 字段为动态概率文本；无法解析按 0 处理，平票取先出现者。
    """
    best, best_p = None, -1
    for s in scenarios or []:
        m = re.search(r'(\d+)\s*%', str(s.get('prob', '')))
        p = int(m.group(1)) if m else 0
        if p > best_p:
            best, best_p = s, p
    return best, max(best_p, 0)
def _historical_outcomes_only(ctx: dict) -> bool:
    """识别只有历史结果率、没有前瞻概率的研究统计。"""
    stats = ctx.get('scenario_stats')
    if not isinstance(stats, dict):
        return False
    rows = [row for row in stats.values() if isinstance(row, dict)]
    has_outcome_rate = any('win_rate' in row or 'horizon' in row for row in rows)
    has_forward_probability = any(row.get('predicted_probability') is not None or row.get('probability') is not None for row in rows)
    return has_outcome_rate and not has_forward_probability


def _sentiment_temp(ad, zt, dt, curr_h, pressure_5d) -> tuple[int, str, str]:
    """把盘面折算成 0-100 情绪温度 + 档位标签 + 颜色 (A股口径: 热=红, 冷=绿).
    A/D 为主轴; 跌停家数触发亏钱效应减分; 空间板破 5 日压力加分.
    A/D 缺失时用涨跌停家数比兜底.
    """
    base = None
    if isinstance(ad, (int, float)):
        base = ad * 100
    if base is None:
        tot = (zt or 0) + (dt or 0)
        base = (zt / tot * 100) if tot else 50.0
    if dt and dt > 15:
        base -= min((dt - 15) * 0.8, 15)
    if curr_h and pressure_5d and curr_h > pressure_5d:
        base += 5
    pct = int(max(2, min(98, round(base))))
    if pct < 35:
        return pct, '冰点', '#3fb950'
    if pct < 50:
        return pct, '偏弱', '#58a6ff'
    if pct < 65:
        return pct, '中性', '#d29922'
    if pct < 80:
        return pct, '偏强', '#ff8800'
    return pct, '过热', '#ff4444'


def _split_focus_pool(focus_df) -> dict:
    """把 focus_pool DataFrame 按'策略池'字段拆桶, 便于挂到不同情形.
    返回: {'space': [...], 'midcore': [...], 'low_level': [...]}
      space: 高连板追打 (空间博弈池 + 主升接力池, 用于 A/B/C)
      midcore: 中军低吸 (核心中军低吸池, 用于 D 或 C 换车)
      low_level: 首板/二板补涨观察
    每个元素形如 {'name': '爱丽家居', 'plate': '并购重组50%', 'cond': '...', 'stop': '...'}
    """
    buckets = {'space': [], 'midcore': [], 'low_level': []}
    if focus_df is None:
        return buckets
    try:
        if hasattr(focus_df, 'empty') and focus_df.empty:
            return buckets
    except Exception:
        return buckets
    try:
        for _, row in focus_df.iterrows():
            pool = str(row.get('策略池', ''))
            entry = {
                'name': str(row.get('股票', '')).strip(),
                'plate': str(row.get('板块', '')).strip(),
                'cond':  str(row.get('入场条件', '')).strip(),
                'stop':  str(row.get('防守位', '')).strip(),
            }
            if not entry['name']:
                continue
            if '补涨' in pool:
                buckets['low_level'].append(entry)
            elif '空间博弈' in pool or '主升接力' in pool:
                buckets['space'].append(entry)
            elif '中军' in pool or '低吸' in pool:
                buckets['midcore'].append(entry)
    except Exception:
        pass
    return buckets


def _clean_plate(plate: str) -> str:
    """把 focus_pool 的'板块'字段清洗成可读题材名, 无意义时返回空串.
    - '并购重组50%' / 'IDC电力设备50%' -> 去掉尾部的"数字+%"投票占比 -> '并购重组' / 'IDC电力设备'
    - '/' / '' -> 空串 (占位符, 不显示)
    - '10日' / '5日' -> 空串 (中军池这里存的是 N日窗口, 不是真题材)
    """
    p = (plate or '').strip()
    if not p or p == '/':
        return ''
    # 中军低吸池的"板块"字段实为 N日窗口 (如 '10日'), 非真题材
    if re.fullmatch(r'\d+日', p):
        return ''
    # 只取第一个题材 (可能逗号分隔), 去掉尾部的"数字+%"投票占比
    p = p.split(',')[0].strip()
    p = re.sub(r'\d+%$', '', p).strip()
    return p


def _fmt_stock(entry: dict) -> str:
    """一只票的紧凑话术: '爱丽家居 (并购重组)'; 板块无意义时只显示股名."""
    name = entry.get('name', '')
    plate_short = _clean_plate(entry.get('plate', ''))
    if plate_short:
        return f'{name} ({plate_short})'
    return name


def _render_catalyst_cell(name: str, catalysts: dict | None) -> str:
    """催化列 <td> 内容: 一行 tag + 简短 text; 无数据显示 —"""
    if not catalysts:
        return '<td class="fp-cat">—</td>'
    item = catalysts.get(name) or {}
    cat = item.get('catalyst') if isinstance(item, dict) else None
    if not cat:
        return '<td class="fp-cat" style="color:#6e7681;">无近期催化</td>'
    cat = normalize_catalyst(cat)
    tag = cat['tag']
    text = cat['text']
    url = cat['url']
    body = _esc(text) or _esc(tag)
    if url:
        body = f'<a href="{_esc(url)}" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline dotted;">{body}</a>'
    return (f'<td class="fp-cat"><span class="fp-cat-tag">{_esc(tag)}</span>'
            f'<div class="fp-cat-text">{body}</div></td>')


def _render_focus_table(buckets: dict, catalysts: dict | None = None, mode: str = 'decision') -> str:
    """把 focus_pool 拆好的 space/midcore 两桶渲染成两张表 (独立看板用).

    catalysts: {股票名: {catalyst: {tag, text, url}, raw: ...}}, 来自
        catalyst_attribution.attribute_focus_pool(). 无则催化列显示 '—'.
    空表则整个 section 省略, 避免占版面显示空表。
    """
    space = buckets.get('space', [])
    midcore = buckets.get('midcore', [])
    if mode == 'facts_only':
        return '<div class="fp-empty" style="color:#d29922;padding:12px 4px;">股票池未发布（数据阻断）</div>'
    observation_only = mode == 'observation'
    if not space and not midcore:
        return ('<div class="fp-empty" style="color:#6e7681;padding:12px 4px;">'
                '暂无核心股票池 · 无近期催化</div>' if catalysts else '')

    def _row(entry: dict) -> str:
        name = entry.get('name', '')
        return (
            f'<tr>'
            f'<td class="fp-name"><b>{_esc(name)}</b></td>'
            f'<td class="fp-plate">{_esc(_clean_plate(entry.get("plate", "")) or "—")}</td>'
            f'{_render_catalyst_cell(name, catalysts)}'
            f'<td class="fp-entry">{_esc(entry.get("cond", ""))}</td>'
            f'<td class="fp-stop">{_esc(entry.get("stop", ""))}</td>'
            f'</tr>'
        )

    parts = []
    if space:
        space_rows = ''.join(_row(x) for x in space)
        parts.append(f'''
        <div class="fp-block fp-space">
          <div class="fp-block-title">🚀 {"观察名单（非推荐）" if observation_only else "空间博弈 / 主升接力池"} · {len(space)} 只
            <span class="fp-block-sub">{"仅供观察 · 条件触发" if observation_only else "高连板追打 · 对应 A / B / C 场景"}</span></div>
          <table class="fp-table"><thead><tr>
            <th>标的</th><th>主线</th><th>近期催化</th><th>入场条件</th><th>防守位</th>
          </tr></thead><tbody>{space_rows}</tbody></table>
        </div>''')
    if midcore:
        mid_rows = ''.join(_row(x) for x in midcore)
        parts.append(f'''
        <div class="fp-block fp-midcore">
          <div class="fp-block-title">🛡️ {"观察名单（非推荐）" if observation_only else "核心中军低吸池"} · {len(midcore)} 只
            <span class="fp-block-sub">{"仅供观察 · 条件触发" if observation_only else "深蹲抄底 · 对应 D 场景或 C 场景换车备胎"}</span></div>
          <table class="fp-table"><thead><tr>
            <th>标的</th><th>周期</th><th>近期催化</th><th>入场条件</th><th>防守位</th>
          </tr></thead><tbody>{mid_rows}</tbody></table>
        </div>''')

    return f'''<div class="fp-wrap">{''.join(parts)}</div>'''


def _scenario_plan_rows(plans: Any) -> list[dict]:
    """把结构化 ScenarioPlan 映射为渲染层字段，不补齐固定 A/B/C/D。"""
    rows: list[dict] = []
    kind_map = {"主线延续": "attack", "低位扩散": "moderate", "分歧修复": "moderate",
                "宽度修复": "moderate", "核心抱团": "moderate", "高位退潮": "defense",
                "风险观察": "defense", "等待确认": "defense"}
    for plan in plans or ():
        if not isinstance(plan, dict):
            continue
        title = str(plan.get("title") or plan.get("scenario_id") or "条件场景").strip()
        items: list[str] = []
        buckets = (
            ("竞价", plan.get("auction_triggers")),
            ("9:35", plan.get("early_session_triggers")),
            ("10:00", plan.get("confirmation_triggers")),
            ("午后", plan.get("afternoon_triggers")),
            ("失效", plan.get("invalidation_conditions")),
        )
        for label, values in buckets:
            for value in values or ():
                text = str(value or "").strip()
                if text:
                    entry = text if text.startswith((f"{label}：", f"{label}:", label)) else f"{label}：{text}"
                    if entry not in items:
                        items.append(entry)
        candidates = [str(x.get("name", x.get("股票", x))) if isinstance(x, dict) else str(x)
                      for x in (plan.get("trade_candidates") or ())]
        candidates = [x for x in candidates if x]
        if candidates:
            preview = "、".join(candidates[:3])
            suffix = f" 等{len(candidates)}只" if len(candidates) > 3 else ""
            items.append(f"核心候选：{preview}{suffix}")
        conditional_probability = plan.get("probability")
        prior_probability = plan.get("prior_probability")
        try:
            probability = float(prior_probability)
            prob = f"校准先验 {probability * 100:.0f}%"
        except (TypeError, ValueError):
            probability = None
            prob = "条件触发"
        try:
            hit_probability = float(conditional_probability)
            items.append(f"历史条件命中率：{hit_probability * 100:.0f}%")
        except (TypeError, ValueError):
            pass
        try:
            floor = float(plan.get("position_floor", 0) or 0) * 10
            ceiling = float(plan.get("position_ceiling", 0) or 0) * 10
            if floor.is_integer() and ceiling.is_integer():
                pos = f"仓位 · {int(floor)}-{int(ceiling)} 成"
            else:
                pos = f"仓位 · {floor:.1f}-{ceiling:.1f} 成"
        except (TypeError, ValueError):
            pos = "仓位 · 以条件确认"
        rows.append({
            "code": plan.get("scenario_id"),
            "name": title,
            "kind": kind_map.get(str(plan.get("scenario_type") or ""), "moderate"),
            "probability": probability,
            "prob": prob,
            "items": items,
            "pos": pos,
            "sample_size": plan.get("sample_size", 0),
            "confidence": plan.get("confidence", "条件触发"),
        })
    return rows


def _default_scenarios(curr_h: int, prev_h: int, focus_df=None) -> list[dict]:
    """T+1 4 情形树的默认模板. 从 focus_df 挂具体标的:
    - A (双龙一字): 空间池最强 2 只锁仓
    - B (空间一字+接力分歧): 换车 space 池第 2-3 只
    - C (高开分歧+二三进阶): space 池首选 + midcore 池 1 只
    - D (龙头炸板): midcore 池深蹲 + 前排清仓
    focus_df 为空时话术自动降级为主线级别 (不 hardcode 具体股名).
    """
    buckets = _split_focus_pool(focus_df)
    space = buckets['space']
    midcore = buckets['midcore']

    # A: 前 2 只空间强势股锁仓
    if space[:2]:
        a_head = space[0]
        a_items = [
            f'前排持仓不动 · 锁仓核心: {_fmt_stock(a_head)}',
            f'盯 {curr_h - 1}板梯队是否秒板 → 主线延续' if curr_h > 1 else '盯高度是否新高',
            '盘中不追后排 (主升诱多)',
            '目标: 分歧日再兑现',
        ]
    else:
        a_items = ['前排持仓不动 / 场内锁仓', '盘中不追后排 (主升诱多)',
                   f'盯 {curr_h - 1}板梯队是否秒板 → 主线延续',
                   '目标: 分歧日再兑现']

    # B: 换车到空间池第 2-3 只 (次强梯队, 低吸接力)
    if len(space) >= 2:
        switch_targets = ', '.join(_fmt_stock(x) for x in space[1:3])
        b_items = [
            '前排减仓 30-50% · 兑现主升',
            f'低吸换车: {switch_targets}',
            '不追高位孤峰 (胜率 <40%)',
            '警惕孤峰塌陷',
        ]
    else:
        b_items = ['前排减仓 30-50%', '换车次高梯队低吸',
                   '不接高位孤峰回封', '警惕孤峰塌陷']

    # C: 空间池首选 + midcore 池 1 只 (三因子共振买点)
    c_items = ['★ 三因子共振时才启动 (A/D>0.65 + 梯队≥12 + 破压)']
    if space[:1]:
        c_items.append(f'加仓接力核心: {_fmt_stock(space[0])}')
    if midcore[:1]:
        c_items.append(f'低吸预备: {_fmt_stock(midcore[0])}')
    else:
        c_items.append('主线中军低吸做备胎')
    c_items.append('目标周期 3-5 天')

    # D: 前排清仓 + midcore 深蹲 (只留防守低吸)
    d_items = ['F 顶部崩塌预警 (断板 ≥ 3 + 跌停 >15)', '立即清仓前排 · 不抄任何高位股']
    if midcore[:2]:
        deep_targets = ', '.join(_fmt_stock(x) for x in midcore[:2])
        d_items.append(f'仅留深蹲低吸: {deep_targets}')
    else:
        d_items.append('全线离场观望')

    return [
        {'kind': 'attack', 'name': 'A · 双龙一字', 'prob': '概率待质量校验',
         'items': a_items, 'pos': '仓位 · 7-8 成'},
        {'kind': 'moderate', 'name': 'B · 空间一字 + 接力分歧', 'prob': '概率待质量校验',
         'items': b_items, 'pos': '仓位 · 4-5 成'},
        {'kind': 'attack', 'name': 'C · 高开分歧 + 二三进阶', 'prob': '概率待质量校验',
         'items': c_items, 'pos': '仓位 · 8-9 成 ⭐'},
        {'kind': 'defense', 'name': 'D · 龙头炸板', 'prob': '概率待质量校验',
         'items': d_items, 'pos': '仓位 · 1-2 成'},
    ]


def _esc(s: Any) -> str:
    return (str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;'))


def _factor_row(name: str, value: str, ok: str, hint: str) -> str:
    icon_class = {'✅': 'check-ok', '❌': 'check-fail', '❓': 'check-warn', '⚠️': 'check-warn'}.get(
        ok[:1] if ok else '', 'check-warn')
    return (f'<tr><td>{_esc(name)}</td><td><b>{_esc(value)}</b></td>'
            f'<td><span class="{icon_class}">{_esc(ok)}</span></td>'
            f'<td>{_esc(hint)}</td></tr>')


def _scen_card(s: dict) -> str:
    items = ''.join(f'<li>{_esc(x)}</li>' for x in s.get('items', []))
    base_cls = ' scen-base' if s.get('is_base') else ''
    base_badge = '<span class="scen-base-badge">先验参考</span>' if s.get('is_base') else ''
    compact_public = bool(s.get('compact_public'))
    hide_stat = bool(s.get('hide_stat')) or compact_public
    stat_text = '' if hide_stat else _scenario_stat_text(s)
    stat_html = f'<div class="scen-stat">{_esc(stat_text)}</div>' if stat_text else ''
    items_html = '' if not items else f'<ul>{items}</ul>'

    return (f'<div class="scen-card {s.get("kind", "moderate")}{base_cls}">'
            f'<div class="head"><span class="name">{_esc(s.get("name", ""))}{base_badge}</span>'
            f'<span class="prob">{_esc(s.get("prob", ""))}</span></div>'
            f'{stat_html}'
            f'{items_html}'
            f'<div class="pos">{_esc(s.get("pos", ""))}</div>'
            f'</div>')


def _scenario_stat_text(s: dict) -> str:
    """把场景的历史样本与区间压成一行可读摘要；无样本时不显示占位废话。"""
    sample_size = s.get('sample_size')
    try:
        sample_size = int(sample_size or 0)
    except (TypeError, ValueError):
        sample_size = 0
    ci_text = str(s.get('confidence_interval_text') or '').strip()
    if sample_size <= 0:
        return ''
    if not ci_text or ci_text == '样本不足':
        return f'样本 {sample_size}'
    estimated = ' · 由历史比例反推' if s.get('confidence_interval_estimated') else ''
    return f'样本 {sample_size} · {ci_text}{estimated}'


def _win_rate_stat_text(ctx: dict, win_rate: Any) -> str:
    """返回独立/内嵌 KPI 共用的历史命中率证据摘要。"""
    sample_size = ctx.get('win_rate_sample_size', 0)
    try:
        sample_size = int(sample_size or 0)
    except (TypeError, ValueError):
        sample_size = 0
    ci = ctx.get('win_rate_confidence_interval')
    ci_text = ci.get('text') if isinstance(ci, dict) else None
    if not isinstance(win_rate, (int, float)):
        return '—'
    if not ci_text:
        return f'样本 {sample_size}' if sample_size else ''
    return f'样本 {sample_size} · {ci_text}'


def _history_row(c: dict) -> str:
    result = c.get('result', '')
    cls = 'win' if '⭐' in result or '✓' in result else ('lose' if '❌' in result else 'neutral')
    return (f'<tr class="{cls}"><td>{_esc(c.get("date"))}</td>'
            f'<td>{_esc(c.get("curr_h"))}板</td>'
            f'<td>{_esc(c.get("zt"))}</td>'
            f'<td>{_esc(c.get("ladder"))}</td>'
            f'<td>{_esc(c.get("t1"))}</td>'
            f'<td>{_esc(c.get("t2"))}</td>'
            f'<td>{_esc(c.get("t3"))}</td>'
            f'<td>{_esc(result)}</td></tr>')


def _sentiment_score(ad, curr_h, pressure_5d, zt, dt, zt_prev) -> tuple[int, str, str]:
    """把多因子压成 0-100 情绪温度分, 供顶部温度计一眼读。
    返回 (score, mood_label, mood_color).
      A/D 主导 (0-55), 空间突破加成 (0-20), 涨停环比 (0-15), 跌停惩罚 (0 到 -20)。
    """
    score = 50.0
    if isinstance(ad, (int, float)):
        # A/D 0.30→冰点, 0.50→中性, 0.70+→亢奋; 线性映射到 20-85
        score = 20 + max(0.0, min(1.0, (ad - 0.30) / 0.45)) * 65
    # 空间突破前压力: 情绪外扩
    if pressure_5d and curr_h > pressure_5d:
        score += 8
    elif pressure_5d and curr_h < pressure_5d:
        score -= 6
    # 涨停环比放大/萎缩
    if zt_prev > 0:
        boom = zt / zt_prev
        if boom >= 1.2:
            score += 8
        elif boom <= 0.6:
            score -= 8
    # 跌停亏钱效应惩罚
    if dt > 15:
        score -= min(18, (dt - 15) * 1.2)
    score = max(2, min(98, round(score)))
    if score >= 70:
        return score, '亢奋 · 主升', '#3fb950'
    if score >= 55:
        return score, '偏暖 · 结构活跃', '#58c463'
    if score >= 45:
        return score, '中性 · 结构博弈', '#d29922'
    if score >= 30:
        return score, '偏冷 · 防守', '#ff8800'
    return score, '冰点 · 空仓观望', '#ff4444'


def _mark_base_scenario(scenarios: list[dict]) -> dict | None:
    """从场景列表挑概率最高的作为'基准情形', 打 is_base 标记并返回它本身。
    概率解析失败时退回第一个。"""
    if not scenarios:
        return None
    def _p(s):
        m = re.search(r'(\d+)', str(s.get('prob', '')))
        return int(m.group(1)) if m else -1
    scored = [(s, _p(s)) for s in scenarios]
    if not any(score >= 0 for _, score in scored):
        for s in scenarios:
            s.pop('is_base', None)
        return None
    base = max(scored, key=lambda item: item[1])[0]
    for s in scenarios:
        s['is_base'] = (s is base)
    return base


def _prepare_scenarios(ctx: dict, curr_h: int, prev_h: int, focus_df, *,
                       breadth_ratio, zt, dt, pressure_5d, ladder, h5) -> list[dict]:
    """统一生成渲染层情形树，避免独立看板/内嵌看板回退到固定概率模板。"""
    plan_rows = ctx.get('scenario_plans') if isinstance(ctx.get('scenario_plans'), list) else []
    if plan_rows:
        scenarios = _scenario_plan_rows(plan_rows)
    else:
        scenarios = ctx.get('scenarios') or _default_scenarios(curr_h, prev_h, focus_df=focus_df)
        scenarios = [dict(row) for row in scenarios]
        if len(scenarios) < 4:
            defaults = _default_scenarios(curr_h, prev_h, focus_df=focus_df)
            scenarios.extend(defaults[len(scenarios):])
    if plan_rows:
        _mark_base_scenario(scenarios)
        return scenarios
    dynamic = build_scenario_probabilities(
        scene=ctx.get('scene'), ad_ratio=breadth_ratio,
        zt=zt, dt=dt, curr_h=curr_h, pressure_5d=pressure_5d,
        ladder=ladder, h5=h5,
        data_quality=ctx.get('data_quality'),
        historical_samples=ctx.get('historical_samples', 0),
        historical_stats=ctx.get('historical_stats'),
    )
    by_code = {row['code']: row for row in dynamic}
    for scenario, code in zip(scenarios[:4], ('A', 'B', 'C', 'D')):
        # 保留股票池话术，仅覆盖概率/名称/类型等由统一逻辑负责的字段。
        scenario.update({key: by_code[code].get(key) for key in (
            'code', 'name', 'kind', 'probability', 'probability_pct', 'prob',
            'confidence', 'sample_size', 'probability_kind', 'historical_rate',
            'confidence_interval', 'confidence_interval_text',
            'confidence_interval_estimated')})
    scenarios = scenarios[:4]
    _mark_base_scenario(scenarios)
    return scenarios


def _ladder_view(ctx: dict, curr_h: int, h3: Any, h4: Any, h5: Any, h6p: Any) -> dict[str, Any]:
    """把真实梯队指标整理成渲染层统一字段，并兼容旧 ctx。"""
    raw = ctx.get('ladder_metrics')
    if isinstance(raw, dict) and raw:
        metrics = dict(raw)
    else:
        metrics = compute_ladder_metrics([
            {'height': 3, 'count': h3}, {'height': 4, 'count': h4},
            {'height': 5, 'count': h5}, {'height': 6, 'count': h6p},
        ])
        # 旧 ctx 只有各高度数量时，上面的通用解析无法识别 count，手动修正。
        counts = {3: int(h3 or 0), 4: int(h4 or 0), 5: int(h5 or 0), 6: int(h6p or 0)}
        heights = [height for height, count in counts.items() for _ in range(max(0, count))]
        metrics = compute_ladder_metrics([{'height': height} for height in heights])
    counts = metrics.get('counts') or {
        3: int(metrics.get('h3', h3) or 0),
        4: int(metrics.get('h4', h4) or 0),
        5: int(metrics.get('h5', h5) or 0),
        6: int(metrics.get('h6p', h6p) or 0),
    }
    gap_heights = metrics.get('gap_heights') or []
    metrics.setdefault('height', curr_h)
    metrics.setdefault('ladder', ctx.get('ladder'))
    metrics['counts'] = counts
    metrics.setdefault('gap_text', '、'.join(f'缺{x}板' for x in gap_heights) if gap_heights else '无明显断层')
    metrics.setdefault('gap_risk', bool(gap_heights))
    metrics.setdefault('gap_risk_label', '高' if metrics['gap_risk'] else '低')
    metrics.setdefault('progression_label', '突破昨日最高高度占比')
    metrics.setdefault(
        'progression_definition',
        '今日梯队中高度超过昨日最高板的个股数 / 今日有效梯队个股数',
    )
    metrics.setdefault('progression_denominator', '今日有效梯队个股数')
    metrics.setdefault('progressed_count', 0)
    metrics.setdefault('previous_count', 0)
    metrics.setdefault('broken_count', 0)
    metrics.setdefault('isolated_leader', False)
    if not metrics.get('progression_text'):
        metrics['progression_text'] = (
            f"{metrics.get('progressed_count', 0)}/{metrics.get('height_count', 0)}"
            if metrics.get('previous_count') else '样本不足'
        )
    return metrics


def _quality_view(ctx: dict) -> dict[str, Any]:
    quality = ctx.get('data_quality')
    return quality if isinstance(quality, dict) else assess_data_quality()


def _publication_policy(ctx: dict) -> dict[str, bool | str]:
    """把数据质量状态映射成报表可发布范围。"""
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else build_market_state(ctx.get('data_quality'))
    quality = _quality_view(ctx)
    mode = resolve_publication_mode(
        ctx.get('publication_mode') or state.get('publication_mode'),
        quality=quality,
        market_state=state,
    )
    return {
        'mode': mode,
        'facts_only': mode == 'facts_only',
        'observation_only': mode == 'observation',
        'decision_ready': mode == 'decision',
        'allow_focus_pool': mode == 'decision',
    }


def _sanitize_scenarios_for_publication(scenarios: list[dict], mode: str) -> list[dict]:
    """根据发布模式过滤场景，避免质量不足时输出伪决策。"""
    if mode == 'decision':
        return scenarios
    if mode == 'facts_only':
        return [{
            'code': 'FACTS',
            'name': '事实层',
            'probability': None,
            'probability_pct': None,
            'prob': None,
            'items': [
                '仅展示已校验事实',
                '数据通过校验后再评估情形',
            ],
            'pos': '仅事实层',
            'is_base': False,
        }]
    # 观察页保留业务判断与触发条件，但把仓位、买卖和具体执行动作改写为
    # 可验证的观察项。数据门禁原因仍统一放在顶部折叠卡中。
    return [dict(
        row,
        prob='条件触发',
        items=_observation_scenario_items(row.get('items', [])),
        pos='等待验证信号',
        is_base=False,
        compact_public=False,
        hide_stat=True,
    ) for row in scenarios]


def _observation_scenario_items(items: list[Any]) -> list[str]:
    """把策略动作净化成对外可发布的条件与风险观察。"""
    observations: list[str] = []
    for raw in items or []:
        text = str(raw or '').strip()
        if not text:
            continue
        if ('梯队' in text and ('盯' in text or '秒板' in text)) or '高度是否新高' in text:
            candidate = '观察次高梯队是否快速晋级，以确认主线延续'
        elif '三因子共振' in text:
            candidate = '三因子共振后再确认方向（市场宽度、梯队结构与关键位同步改善）'
        elif '顶部崩塌预警' in text:
            candidate = '顶部崩塌预警：断板与跌停同步增加时，优先识别高位退潮风险'
        elif '孤峰塌陷' in text:
            candidate = '警惕孤峰塌陷，观察高位梯队是否出现断层'
        elif '高位孤峰' in text:
            candidate = '观察高位孤峰回封风险，不把单点强势外推为梯队延续'
        elif '后排' in text or '诱多' in text:
            candidate = '观察后排跟随强度，防范主线强度失真'
        else:
            # 未知模板若仍包含执行动作，宁可不展示，也不把内部策略越权发布。
            forbidden = ('持仓', '锁仓', '仓位', '加仓', '减仓', '低吸', '接力',
                         '清仓', '抄底', '换车', '买入', '卖出', '离场', '兑现')
            if any(token in text for token in forbidden):
                continue
            candidate = text.replace('目标:', '观察目标：').replace('目标：', '观察目标：')
        if candidate not in observations:
            observations.append(candidate)
    return observations[:4]


_MODULE_DISPLAY_ORDER = (
    'universe', 'price_raw', 'breadth', 'limit_pool', 'sector',
    'echelon', 'history', 'price_qfq', 'ai',
)
_MODULE_LABELS = {
    'universe': '证券主数据',
    'price_raw': '报告日价格',
    'breadth': '市场宽度',
    'limit_pool': '涨停事实池',
    'sector': '题材归因',
    'echelon': '连板梯队',
    'history': '历史情绪',
    'price_qfq': '前复权价格',
    'ai': 'AI 研判',
    'daily_delta': '昨日逐股对比',
    'bomb_metrics': '炸板复盘',
}
_QUALITY_FIELD_LABELS = {
    'ai_judgement': 'AI 研判结果',
    'previous_limit_pool_snapshot': '上一交易日涨停池快照',
    'bomb_rate': '炸板率',
    'reclose_rate': '炸板后回封率',
    'board_structure': '板型结构',
    'close_qfq': '前复权收盘价',
    'limit_pool': '涨停事实池',
}
_MODULE_STATUS_LABELS = {
    'ok': '正常',
    'degraded': '降级',
    'blocked': '阻断',
    'unavailable': '不可用',
    'unknown': '未评估',
}

_PUBLICATION_MODE_LABELS = {
    'facts_only': '仅事实层',
    'observation': '观察与条件触发',
    'decision': '完整决策',
}


def _publication_mode_label(value: Any, default: str = '待核验') -> str:
    """将内部发布模式转换成报表中的业务文案。"""
    mode = str(value or '').strip().lower()
    return _PUBLICATION_MODE_LABELS.get(mode, default)


def _quality_field_label(value: Any) -> str:
    """将质量检查中的内部字段名转换为面向业务的文案。"""
    text = str(value or '').strip()
    if not text:
        return ''
    for field, label in _QUALITY_FIELD_LABELS.items():
        text = text.replace(field, label)
    return text


def _quality_issue_label(value: Any) -> str:
    """把质量告警格式化为可读的模块/原因，隐藏内部键名。"""
    raw = str(value or '').strip()
    if not raw:
        return ''
    if ':' in raw:
        module, detail = (part.strip() for part in raw.split(':', 1))
        module_label = _MODULE_LABELS.get(module, module)
        detail_label = _quality_field_label(detail)
        if detail in _QUALITY_FIELD_LABELS:
            return f'{module_label}：缺少{detail_label}'
        return f'{module_label}：{detail_label}'
    return _quality_field_label(raw)


def _quality_issue_modules(values: list[Any] | tuple[Any, ...]) -> list[str]:
    """从质量告警中提取受影响的业务模块，供首屏摘要使用。"""
    field_modules = {
        'ai_judgement': 'ai',
        'previous_limit_pool_snapshot': 'daily_delta',
        'bomb_rate': 'bomb_metrics',
        'reclose_rate': 'bomb_metrics',
        'board_structure': 'bomb_metrics',
        'close_qfq': 'price_qfq',
    }
    names = []
    for value in values or ():
        raw = str(value or '').strip()
        if not raw:
            continue
        module = raw.split(':', 1)[0].strip() if ':' in raw else ''
        if module not in _MODULE_LABELS:
            module = next((key for key in field_modules if key in raw), '')
            module = field_modules.get(module, '')
        label = _MODULE_LABELS.get(module)
        if label and label not in names:
            names.append(label)
    return names

_SCOPE_LABELS = {
    'market_facts': '市场事实',
    'lianban_review': '连板复盘',
    'mainline_review': '主线归因',
    'return_analysis': '复权收益',
    'ai_review': 'AI 复盘',
}
_SCOPE_MODE_LABELS = {
    'full': '完整可用',
    'limited': '条件性',
    'unavailable': '不可用',
}

def _module_sort_key(key: str, modules: dict) -> tuple[int, int, str]:
    module = modules.get(key) if isinstance(modules.get(key), dict) else {}
    status = str(module.get('status') or 'unknown').lower()
    priority = _MODULE_DISPLAY_ORDER.index(key) if key in _MODULE_DISPLAY_ORDER else len(_MODULE_DISPLAY_ORDER)
    return (0 if status != 'ok' else 1, priority, key)


def _module_coverage_text(module: dict) -> str:
    total = module.get('total')
    covered = module.get('covered')
    coverage = module.get('coverage_pct')
    if total is not None:
        detail = f'{_fmt(covered, "0")}/{_fmt(total, "0")}'
        if coverage is not None:
            detail += f'（{_fmt(coverage)}%）'
        return detail
    if coverage is not None:
        return f'{_fmt(coverage)}%'
    return ''


def _find_limit_pool_reconciliation(modules: dict, lineage: dict) -> dict:
    candidates = (
        ((modules.get('limit_pool') or {}).get('lineage') if isinstance(modules.get('limit_pool'), dict) else {}),
        ((lineage.get('limit_pool') or {}).get('lineage') if isinstance(lineage.get('limit_pool'), dict) else {}),
        ((modules.get('sector') or {}).get('lineage') if isinstance(modules.get('sector'), dict) else {}),
        ((lineage.get('sector') or {}).get('lineage') if isinstance(lineage.get('sector'), dict) else {}),
        modules.get('limit_pool'),
        lineage.get('limit_pool'),
    )
    for candidate in candidates:
        if not isinstance(candidate, dict):
            continue
        reconciliation = candidate.get('reconciliation')
        if isinstance(reconciliation, dict) and reconciliation:
            return reconciliation
    return {}


def _quality_scope_summary(quality: dict, publication_label: str, prefix: str) -> str:
    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}
    passed = []
    limited = []
    for key in _MODULE_DISPLAY_ORDER:
        module = modules.get(key) if isinstance(modules.get(key), dict) else None
        if not module:
            continue
        label = _MODULE_LABELS.get(key, key)
        status = str(module.get('status') or 'unknown').lower()
        if status == 'ok':
            passed.append(label)
            continue
        coverage = module.get('coverage_pct')
        coverage_text = f' {_fmt(coverage)}%' if coverage is not None else f' {_MODULE_STATUS_LABELS.get(status, "未评估")}'
        limited.append(f'{label}{coverage_text}')
    passed_text = '、'.join(passed) if passed else '暂无模块通过完整校验'
    limited_text = '、'.join(limited) if limited else '无'
    scopes = quality.get('publication_scopes') if isinstance(quality.get('publication_scopes'), dict) else {}
    limited_scope_labels = []
    for key, label in _SCOPE_LABELS.items():
        scope = scopes.get(key) if isinstance(scopes.get(key), dict) else {}
        if str(scope.get('mode') or 'unavailable').lower() != 'full':
            limited_scope_labels.append(label)
    scope_text = '、'.join(limited_scope_labels) if limited_scope_labels else '无'
    return (
        f'<div class="{prefix}quality-scope"><b>质量范围</b>'
        f'<span>可用：{_esc(passed_text)}</span>'
        f'<span>限制：{_esc(limited_text)}</span>'
        f'<span>受限模块：{_esc(scope_text)}</span></div>'
    )


def _quality_module_source_summary(quality: dict, *, field: str = 'source') -> str:
    """返回报表实际参与的模块来源，优先使用 lineage.source_chain。"""
    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}
    rows = []
    for key in ('price_raw', 'breadth'):
        module = modules.get(key) if isinstance(modules.get(key), dict) else {}
        lineage = module.get('lineage') if isinstance(module.get('lineage'), dict) else {}
        chain = lineage.get('source_chain')
        if isinstance(chain, (list, tuple)):
            chain = [str(item).strip() for item in chain if str(item).strip()]
        else:
            chain = []
        if field == 'fallback':
            value = lineage.get('fallback_source') or module.get('fallback_source')
            if not value and len(chain) > 1:
                value = ' → '.join(chain[1:])
        elif chain:
            value = ' → '.join(chain)
        else:
            value = module.get('source')
        if not value:
            if field == 'fallback':
                used = bool(lineage.get('used_fallback', module.get('used_fallback')))
                value = '未配置' if used else '未使用（主源完整）'
            else:
                value = '未声明'
        rows.append(f'{_MODULE_LABELS.get(key, key)}：{value}')
    return '；'.join(rows)


def _quality_module_fallback_summary(quality: dict) -> str:
    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}
    rows = []
    for key in ('price_raw', 'breadth'):
        module = modules.get(key) if isinstance(modules.get(key), dict) else {}
        lineage = module.get('lineage') if isinstance(module.get('lineage'), dict) else {}
        used = bool(lineage.get('used_fallback', module.get('used_fallback')))
        rows.append(f'{_MODULE_LABELS.get(key, key)}={"是" if used else "否"}')
    return '；'.join(rows)


def _quality_lineage_source_summary(ctx: dict) -> str:
    """返回上下文中各模块的完整来源链，仅用于折叠追溯区。"""
    lineage = ctx.get('lineage') if isinstance(ctx.get('lineage'), dict) else {}
    if not lineage:
        report_context = ctx.get('report_context')
        if isinstance(report_context, dict):
            lineage = report_context.get('lineage') if isinstance(report_context.get('lineage'), dict) else {}
    rows = []
    for key in _MODULE_DISPLAY_ORDER:
        meta = lineage.get(key) if isinstance(lineage.get(key), dict) else {}
        source = meta.get('source') or meta.get('primary_source')
        chain = meta.get('source_chain')
        if not source and isinstance(chain, (list, tuple)):
            source = ' → '.join(str(item).strip() for item in chain if str(item).strip())
        if source:
            rows.append(f'{_MODULE_LABELS.get(key, key)}：{source}')
    for key, meta in lineage.items():
        if key in _MODULE_DISPLAY_ORDER or not isinstance(meta, dict):
            continue
        source = meta.get('source') or meta.get('primary_source')
        if source:
            rows.append(f'{_MODULE_LABELS.get(key, key)}：{source}')
    return '；'.join(rows) or '未声明'


def _quality_run_id(ctx: dict, quality: dict) -> str:
    candidates = [quality.get('run_id')]
    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}
    for module in modules.values():
        if not isinstance(module, dict):
            continue
        lineage = module.get('lineage') if isinstance(module.get('lineage'), dict) else {}
        candidates.extend((module.get('run_id'), lineage.get('run_id')))
    report_context = ctx.get('report_context') if isinstance(ctx.get('report_context'), dict) else {}
    candidates.append(report_context.get('run_id'))
    for candidate in candidates:
        if str(candidate or '').strip():
            return str(candidate).strip()
    return ''


def _quality_public_hint(quality: dict, state: dict, mode: str) -> str:
    """生成一行面向产品用户的质量提示。

    质量门禁仍在底层生效，但对外页面不应暴露数据源、错误码、重试次数
    或 run_id。只有确实存在受限模块时才提示；正常决策页不显示该行。
    """
    if mode in {'facts_only', 'blocked'}:
        return ''

    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}
    scopes = quality.get('publication_scopes') if isinstance(quality.get('publication_scopes'), dict) else {}
    readiness = quality.get('review_readiness') if isinstance(quality.get('review_readiness'), dict) else {}
    state = state if isinstance(state, dict) else {}

    # 优先给出用户能理解、且与对应内容直接相关的提醒；最多显示一行。
    issue_text = ' '.join(
        str(value)
        for value in (
            quality.get('missing_fields') or (),
            quality.get('errors') or (),
            quality.get('decision_degraded') or (),
            readiness.get('missing') or (),
            state.get('reasons') or (),
        )
        if value
    ).lower()
    limited_keys = {
        key for key, item in modules.items()
        if isinstance(item, dict) and str(item.get('status') or '').lower() not in {'', 'ok'}
    }


    limited_keys.update(
        key for key, item in scopes.items()
        if isinstance(item, dict) and str(item.get('mode') or '').lower() not in {'', 'full'}
    )

    if {'daily_delta', 'previous_limit_pool_snapshot'} & limited_keys or any(
        token in issue_text for token in ('daily_delta', 'previous_limit_pool_snapshot', '昨日逐股')
    ):
        return '昨日逐股反馈待补齐，以今日事实为准。'
    if {'bomb_metrics'} & limited_keys or any(
        token in issue_text for token in ('bomb_metrics', 'bomb_rate', 'reclose_rate', 'board_structure', '炸板')
    ):
        return '炸板数据待补齐，以涨停事实为准。'
    if {'ai'} & limited_keys or any(
        token in issue_text for token in ('ai_judgement', 'ai_review', 'ai 研判', '深度研判')
    ):
        return '深度研判待补齐，以规则和事实为准。'
    if {'sector'} & limited_keys or any(
        token in issue_text for token in ('sector', '题材归因', '主线归因')
    ):
        return '部分题材归因待补齐，主线仅作方向性观察。'
    if {'price_qfq'} & limited_keys or any(
        token in issue_text for token in ('price_qfq', 'close_qfq', '复权')
    ):
        return '部分复权数据待补齐，收益指标暂不作为主要依据。'

    status = str(quality.get('status') or '').lower()
    if status == 'ok' and not limited_keys and not issue_text:
        return ''
    if mode == 'observation' or status in {'degraded', 'partial', 'unavailable', 'unknown'}:
        return '部分深度指标待补齐，以基础盘面和事实数据为准。'
    return ''


_INTERNAL_SCENE_VALUES = {
    '数据正常', '数据降级', '数据阻断', '数据待核验', '数据未就位',
    '观察模式', '条件模式', '观察与条件触发', '仅观察与条件触发',
}


def _public_scene(ctx: dict, state: dict, default: str = '市场状态待确认') -> str:
    """只从上下文中取业务化场景，避免把质量门禁状态当成主标题。"""
    candidates = (
        ctx.get('scene'),
        state.get('scene'),
        state.get('title'),
        state.get('label'),
    )
    for candidate in candidates:
        text = str(candidate or '').strip()
        if text and text not in _INTERNAL_SCENE_VALUES and not text.startswith('数据'):
            return text
    return default


_AI_INTERNAL_DIAGNOSTIC_TOKENS = (
    '规则可能误判', '口径', '数据', 'daily_delta', 'limit_pool',
    '快照', '补齐', '第二个误判点', 'broken_positive',
    '系统性低估', '系统性高估',
)


def _clean_ai_business_text(raw: Any) -> str:
    """保留 AI 句子中的业务判断，裁掉同句尾部的内部诊断/免责声明。"""
    text = str(raw or '').strip()
    for marker in ('注意这是',):
        if marker in text:
            text = text.split(marker, 1)[0].rstrip(' ，,。；;')
    if not text or any(token in text for token in _AI_INTERNAL_DIAGNOSTIC_TOKENS):
        return ''
    return text


def _rule_fallback_judgement(ctx: dict) -> tuple[str, str]:
    """用已确认盘面事实生成对外摘要，避免把质量门禁原因放进首屏。"""
    try:
        zt = int(ctx.get('zt') or 0)
    except (TypeError, ValueError):
        zt = 0
    try:
        dt = int(ctx.get('dt') or 0)
    except (TypeError, ValueError):
        dt = 0
    try:
        curr_h = int(ctx.get('curr_h') or 0)
    except (TypeError, ValueError):
        curr_h = 0

    breadth = ctx.get('breadth_ratio', ctx.get('ad_ratio'))
    if not isinstance(breadth, (int, float)):
        up, down = ctx.get('up'), ctx.get('down')
        if isinstance(up, (int, float)) and isinstance(down, (int, float)) and up + down > 0:
            breadth = up / (up + down)

    facts = []
    if zt or dt:
        facts.append(f'涨停{zt}家、跌停{dt}家')
    if isinstance(breadth, (int, float)):
        facts.append(f'上涨占比{breadth:.0%}')
    fact_text = '，'.join(facts) if facts else '基础盘面保持可观察'

    if isinstance(breadth, (int, float)) and breadth >= 0.60 and dt <= 5:
        breadth_text = '赚钱效应较活跃'
    elif isinstance(breadth, (int, float)) and breadth >= 0.50:
        breadth_text = '盘面涨多跌少'
    else:
        breadth_text = '盘面分化仍在'

    if curr_h >= 6:
        summary = (
            f'{fact_text}；{breadth_text}，最高板{curr_h}板，高位博弈风险仍高，'
            '优先观察低位梯队晋级。'
        )
        condition = f'明日验证：2至3板晋级是否扩散，{curr_h}板高位负反馈是否收敛。'
    else:
        summary = f'{fact_text}；{breadth_text}，优先观察主线梯队能否继续扩散。'
        condition = '明日验证：市场宽度与主线梯队是否同步增强。'
    return summary, condition


def _overall_judgement(ctx: dict, state: dict) -> dict[str, str]:
    """提炼对外盘面判断；AI 不可用时回退到业务场景而非发布占位语。"""
    fallback_title = _public_scene(ctx, state)
    fallback_summary = _clean_ai_business_text(ctx.get('desc') or state.get('reason'))
    rule_summary, rule_condition = _rule_fallback_judgement(ctx)
    if not fallback_summary:
        fallback_summary = rule_summary
    fallback = {
        'title': fallback_title,
        'summary': fallback_summary,
        'condition': rule_condition,
        'source': 'rules',
    }

    report_context = ctx.get('report_context')
    if not isinstance(report_context, dict):
        return fallback
    observations = report_context.get('observations')
    if not isinstance(observations, dict):
        return fallback
    ai = observations.get('ai')
    if not isinstance(ai, dict) or str(ai.get('status') or '').lower() not in {'ok', 'sanitized'}:
        return fallback
    output = ai.get('output')
    if not isinstance(output, dict):
        return fallback

    rows = output.get('observations')
    if not isinstance(rows, list):
        rows = [rows] if rows else []
    candidates = []
    clean_rows = []
    priorities = ('情绪拐点', '去高度', '高位', '结构')
    for index, raw in enumerate(rows):
        text = _clean_ai_business_text(raw)
        if not text:
            continue
        text = re.sub(r'^(?:情绪拐点信号|盘面判断|市场判断)\s*[：:]\s*', '', text).strip()
        clean_rows.append(text)
        score = max(
            (len(priorities) - rank for rank, token in enumerate(priorities) if token in text),
            default=0,
        )
        candidates.append((score, -index, text))
    if not candidates:
        return fallback

    selected = max(candidates)[2]
    condition = ''
    match = re.search(r'关键看\s*(.+?)(?:[。！？]|$)', selected)
    if match:
        detail = match.group(1).strip(' ：:，,。；;')
        condition = f'明日验证：{detail}。' if detail else ''
        selected = (selected[:match.start()] + selected[match.end():]).strip()
    selected = selected.strip(' ，,。；;')

    if not condition:
        conditions = output.get('conditions')
        if not isinstance(conditions, list):
            conditions = [conditions] if conditions else []
        for raw in conditions:
            text = _clean_ai_business_text(raw)
            if not text:
                continue
            text = re.sub(
                r'^(?:(?:明日)?核心验证|明日验证|验证条件)\s*[：:]\s*',
                '',
                text,
            ).strip()
            if text:
                condition = f'明日验证：{text.rstrip("。")}。'
                break
    if not condition:
        condition = fallback['condition']

    risks = output.get('risks')
    if not isinstance(risks, list):
        risks = [risks] if risks else []
    clean_risks = []
    for raw in risks:
        text = _clean_ai_business_text(raw)
        if not text:
            continue
        clean_risks.append(text)

    all_signals = ' '.join([*clean_rows, *clean_risks])
    high_lost = (
        '高位板不是分歧，是失守' in all_signals
        or ('高位' in all_signals and '失守' in all_signals)
        or ('高度断层' in all_signals and '负反馈' in all_signals)
    )
    low_rebuild = (
        '弃高就低' in all_signals
        and any(token in all_signals for token in ('重建梯队', '低位新生梯队', '低位重建'))
    )
    retreat_structure = (
        any(token in all_signals for token in ('退潮期', '确认退潮', '情绪重定价'))
        and any(token in all_signals for token in ('高度断层', '高位', '孤悬'))
    )
    point_activity = any(token in all_signals for token in ('点状而非面状', '赚钱效应是点状', '赚钱效应偏点状'))
    explicit_mid_retreat = any(token in all_signals for token in ('退潮中段', '退潮中期'))
    active_match = re.search(
        r'唯一(?:还|仍)?有主动特征的是\s*([^:：。；,，]+)',
        all_signals,
    )
    active_direction = ''
    active_direction_full = ''
    if active_match:
        raw_direction = re.sub(r'(?:一线|方向)\Z', '', active_match.group(1).strip())
        active_direction_full = re.sub(r'[/／]+', '、', raw_direction)
        active_direction = re.split(r'[/／、]+', raw_direction, maxsplit=1)[0].strip()
    concentrated_mainline = (
        ('集中度' in all_signals and '偏高' in all_signals)
        or ('单一主线' in all_signals and '绝大部分溢价' in all_signals)
    )
    mainline_crowding = (
        ('主线还在' in all_signals and '宽度在收缩' in all_signals)
        or ('资金' in all_signals and '抱团' in all_signals)
    )
    high_level_split = (
        '高位撕裂' in all_signals
        and any(token in all_signals for token in ('非全面退潮', '不是集体撤离', '同高度换手'))
    )
    single_mainline_dependency = (
        '单主线依赖' in all_signals
        or ('无第二主线承接' in all_signals)
    )
    top_structure_emerging = '顶部结构初现' in all_signals
    height_gap = (
        (
            re.search(r'6\s*[-—–～~至到]\s*9板', all_signals) is not None
            and any(token in all_signals for token in ('空档', '全空', '无票', '缺档', '真空'))
        )
        or (
            '孤峰' in all_signals
            and any(token in all_signals for token in ('缺乏中间高度', '缺少中间梯队', '中间高度接盘'))
        )
    )

    if active_direction and concentrated_mainline and height_gap:
        title = f'{active_direction}占优 · 高位悬空'
        summary = (
            f'{active_direction_full}是当前唯一仍有主动特征的方向，市场溢价高度集中；'
            '6至9板真空、10板龙头缺少中继承接，主线可观察但高位结构脆弱。'
        )
    elif high_level_split and single_mainline_dependency:
        title = '高位撕裂 · 单线抱团'
        summary = (
            '高位梯队出现撕裂：4至5板层集体走弱，3板层内部分化；'
            '涨停数量仍在强区，但顶部结构初现，且单主线依赖较高。'
        ) if top_structure_emerging else selected
    elif explicit_mid_retreat and height_gap:
        title = '退潮中段 · 高位断层'
        daily_delta = ctx.get('daily_delta') if isinstance(ctx.get('daily_delta'), dict) else {}
        if daily_delta.get('available'):
            summary = (
                '全高度晋级率为0，高位与中位连板同时承压，10板孤峰且6至9板真空；'
                'AI算力高集中度在退潮阶段放大单线依赖，当前按退潮中段处理。'
            )
        else:
            summary = (
                '10板孤峰且6至9板真空，高位与中位之间缺少承接；'
                'AI算力高集中度在退潮阶段放大单线依赖，当前按退潮中段处理。'
            )
    elif mainline_crowding and height_gap:
        title = '主线抱团 · 高位断层'
        summary = (
            '涨停数量较多但赚钱效应高度集中，AI算力、半导体材料和电力设备形成抱团结构；'
            '6至9板高度断层，10板孤峰缺少中间梯队承接，当前属于主线抱团、高位结构脆弱的盘面。'
        )
    elif high_lost and low_rebuild:
        title = '高位失守 · 低位重建'
        rotation_match = re.search(
            r'从[“"]?([^”"。；：:]+?)[”"]?\s*切向[“"]?([^”"。；：:]+?)[”"]?'
            r'(?:的低位(?:新生)?梯队|[，,。；;：:])',
            all_signals,
        )
        if rotation_match:
            source = re.sub(r'[/／]+', '、', rotation_match.group(1).strip(' “”，,'))
            target_parts = [
                part.strip()
                for part in re.split(r'[/／—–-]+', rotation_match.group(2).strip(' “”，,'))
                if part.strip()
            ]
            if len(target_parts) > 1:
                target = '、'.join(target_parts[:-1]) + '与' + target_parts[-1]
            else:
                target = target_parts[0] if target_parts else '低位新生方向'
            summary = (
                f'高位梯队出现明显负反馈，资金正从{source}切向{target}，'
                '盘面处于弃高就低、重建梯队的结构换挡阶段。'
            )
        else:
            summary = '高位梯队出现明显负反馈，资金转向低位新生方向，盘面处于弃高就低、重建梯队的结构换挡阶段。'
    elif retreat_structure and point_activity:
        title = '高位退潮 · 低位试错'
        summary = (
            '高位梯队断层并出现明显负反馈，涨停数量虽多但赚钱效应偏点状，'
            '当前属于高位退潮、低位试错的结构。'
        )
    else:
        combined = ' '.join([selected, condition])
        if '去高度、留厚度' in combined or ('去高度' in combined and '留厚度' in combined):
            title = '去高度、留厚度 · 高位承压'
        elif high_lost or (
            '高位' in combined
            and any(token in combined for token in ('承压', '全灭', '断板', '负反馈'))
        ):
            title = '高位承压 · 结构换挡'
        else:
            title = fallback_title
        summary = selected or fallback_summary

    return {
        'title': title,
        'summary': summary,
        'condition': condition,
        'source': 'ai',
    }


def _quality_status_summary(ctx: dict) -> tuple[str, str, str, str]:
    """Return (summary_status, note, hint, css_suffix) for data status views."""
    quality = _quality_view(ctx)
    status = str(quality.get('status') or 'unknown').lower()
    total = quality.get('market_total')
    covered = quality.get('market_covered')
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else build_market_state(quality)
    mode = str(state.get('publication_mode') or ctx.get('publication_mode') or '').lower()
    if status in {'blocked', 'non_trading_day'} or mode == 'facts_only':
        return '仅展示已确认内容', '当前仅展示已确认的基础事实。', '', ' quality-card-blocked'
    hint = _quality_public_hint(quality, state, mode)
    summary_status = '部分内容待补齐' if hint else '数据已更新'
    scope = _esc(quality.get('market_scope') or '沪深北全A')
    if covered is not None and total is not None:
        note = f'{scope} · 覆盖 {_esc(str(covered))} / {_esc(str(total))} 只'
    else:
        note = f'{scope} · 已完成收盘数据更新'
    return summary_status, note, hint, ''


def _quality_html(ctx: dict, prefix: str = '', *, open_details: bool = False) -> str:
    """渲染数据状态卡；默认折叠，在独立审计页可默认展开。"""
    summary_status, note, hint, blocked_suffix = _quality_status_summary(ctx)
    css_class = f'{prefix}quality-card' + (f' {prefix}quality-card-blocked' if blocked_suffix else '')
    open_attr = ' open' if open_details else ''
    hint_html = f'<div class="{prefix}quality-hint">{_esc(hint)}</div>' if hint else ''
    return f'''
    <details class="{css_class}"{open_attr}>
      <summary class="{prefix}quality-summary">
        <span class="{prefix}quality-title">数据状态</span>
        <span class="{prefix}quality-summary-status">{summary_status}</span>
      </summary>
      <div class="{prefix}quality-note">{note}</div>
      {hint_html}
    </details>'''


def _diagnostics_entry_html(ctx: dict, *, href: str, prefix: str = '') -> str:
    """Render a compact 1-line link in the dashboard pointing to the separate data/audit page."""
    summary_status, _note, hint, blocked_suffix = _quality_status_summary(ctx)
    is_warn = bool(blocked_suffix or hint)
    tone = '#d29922' if is_warn else '#3fb950'
    badge_text = '基础事实有限' if blocked_suffix else summary_status
    return (
        f'<div class="{prefix}diagnostics-entry" style="display:none !important;" aria-hidden="true">'
        f'<span>数据状态：<b style="color:{tone};">{_esc(badge_text)}</b> · '
        '数据质量、门禁审计、决策留痕与未采用清单已移至独立页</span>'
        f'<a href="{_esc(href)}" style="color:#58a6ff;text-decoration:none;'
        'font-weight:600;white-space:nowrap;">查看数据问题与决策审计 →</a></div>'
    )

def _ratio_text(value: Any, *, inf_text: str = '∞') -> str:
    if isinstance(value, (int, float)):
        if value == float('inf'):
            return inf_text
        return f'{value:.3f}'
    return '未取到'


def _build_playbook(curr_h, zt, breadth, h5, date_str) -> list[dict]:
    """基于当日盘面, 从三条实证规律挑出命中的"今日操作口令"。

    阈值来自可维护的盘面规则配置；历史命中率由预测回顾模块动态注入，
    不在看板文案中硬编码固定胜率。

    返回 [{tone, icon, text}], tone ∈ hot|cold|warn|ok|neutral 决定配色。
    只输出命中的口令; 数据是论据, 口令是动作。
    """
    cmds: list[dict] = []
    breadth_is = isinstance(breadth, (int, float))
    ZT_HOT, ZT_COLD = 126, 46

    # ① 情绪极值逆向 (最高优先级)
    if zt >= ZT_HOT:
        cmds.append({'tone': 'hot', 'icon': '🔥',
            'text': f'【铁律 1 · 情绪周期极值律】涨停 {zt} 家破高潮线 — 明天别追高。百股高潮后次日必大分化，收益已到头，该止盈的分批走。'})
    elif zt <= ZT_COLD or (breadth_is and breadth < 0.2):
        _r = f'上涨占比 {breadth:.0%} ' if breadth_is else ''
        cmds.append({'tone': 'cold', 'icon': '🥶',
            'text': f'【铁律 1 · 情绪周期极值律】涨停 {zt} 家 {_r}冰点 — 情绪极度衰竭孕育新转折，明天优先观察情绪修复，仅在承接确认后逢低加。'})

    # ② 孤峰预警 (最高板 ≥6 且 5 板断档)
    if curr_h >= 6 and h5 == 0:
        cmds.append({'tone': 'warn', 'icon': '⚠️',
            'text': f'【战法 E / 铁律 2 · 退潮空间塌陷律】空间板 {curr_h}板孤峰、5板断档 — 龙一独一档没接力，高位断板全市场高度暴跌3档，未确认前不追高。'})
    elif curr_h >= 6:
        cmds.append({'tone': 'ok', 'icon': '🪜',
            'text': f'【战法 A · 龙头高度突破战法】空间板 {curr_h}板且阶梯连续 — 中低位突破事前P5动能健康，可放胆做题材，中位段(3-6板)拿得住。'})

    # ③ 连板 2 板与同身位陷阱 (常驻提醒)
    cmds.append({'tone': 'neutral', 'icon': '📉',
        'text': '【铁律 3 / 战法 C · 双子星卡位与补涨律】首板/2板同身位竞价去弱留强只上胜者；3-6板突破P5做主升；龙头7板+后跟风在第7天迎爆发主峰。'})

    # ④ 趋势大中军承接 (常驻提醒)
    cmds.append({'tone': 'ok', 'icon': '🛡️',
        'text': '【铁律 4 · 人气容量龙反包律】万亿主线核心大中军重在5日/10日均线企稳低吸，不追分时冲刺；主线分歧时中军企稳是全盘回血先导指标。'})

    # ⑤ 日历脾气 (T+1 前瞻)
    try:
        wd = datetime.strptime(date_str, '%Y-%m-%d').weekday()
    except Exception:
        wd = -1
    if wd == 3:  # 今天周四 → 明天周五
        cmds.append({'tone': 'warn', 'icon': '📅',
            'text': '今天周四 — 临近周末先检查高位股承接与兑现压力，高位股明天冲高先做减仓预案。'})
    elif wd == 2:  # 今天周三 → 明天周四(全周最危险)
        cmds.append({'tone': 'warn', 'icon': '📅',
            'text': '明天周四 — 今天尾盘不追满仓，给明天的波动和减仓留空间。'})
    elif wd == 4 and (zt <= ZT_COLD or (breadth_is and breadth < 0.35)):  # 今天周五冰点 → 周一
        cmds.append({'tone': 'cold', 'icon': '📅',
            'text': '周五冰点收盘 — 周一优先观察修复信号，不在恐慌盘中机械割肉，也不预设必然反弹。'})

    return cmds


def _render_playbook(cmds: list[dict], p: str = '') -> str:
    """把口令列表渲染成 HTML。p 是 class 前缀 (''=独立看板, 'dbd-'=内嵌 section)。"""
    if not cmds:
        return ''
    rows = ''.join(
        f'<div class="{p}pb-cmd {p}pb-{c["tone"]}">'
        f'<span class="{p}pb-icon">{c["icon"]}</span>'
        f'<span class="{p}pb-txt">{_esc(c["text"])}</span></div>'
        for c in cmds
    )
    return (f'<div class="{p}playbook">'
            f'<div class="{p}pb-title">今日操作口令'
            f'<span class="{p}pb-sub">命中实证规律 · 看到什么做什么</span></div>'
            f'{rows}</div>')


def _metric_rate_text(value: Any, *, default: str = '样本不足') -> str:
    """将比例字段安全渲染；缺少分母或比例时不伪造 0%。"""
    if isinstance(value, dict):
        value = value.get('rate')
    if value is None:
        return default
    try:
        return f'{float(value):.0%}'
    except (TypeError, ValueError):
        return default


def _ladder_quality_html(ctx: dict, prefix: str = '') -> str:
    metrics = ctx.get('ladder_metrics')
    cls = f'{prefix}quality-metrics'
    card = f'{prefix}metric-card'
    grid = f'{prefix}metric-grid'
    title = f'{prefix}metric-title'
    note = f'{prefix}metric-note'
    if not isinstance(metrics, dict) or not metrics:
        return (f'<div class="{cls}"><div class="{card}"><b>连板质量</b>'
                f'<span>数据未就位</span></div></div>')

    def _rate_detail(key):
        row = metrics.get(key)
        if isinstance(row, dict):
            canonical_text = row.get('text')
            if isinstance(canonical_text, str) and canonical_text.strip():
                return canonical_text.strip()
        text = _metric_rate_text(row)
        if isinstance(row, dict):
            successes = row.get('successes', row.get('numerator'))
            trials = row.get('trials', row.get('denominator'))
            if successes is not None and trials is not None:
                return f'{text}（{successes}/{trials}）'
        return text

    rates = metrics.get('advancement_rates') or metrics.get('progression_rates') or {}
    def _rate(key):
        row = rates.get(key)
        if row is None:
            try:
                row = rates.get(int(key.split('_')[0]))
            except (TypeError, ValueError):
                row = None
        return _metric_rate_text(row)

    first_board = _rate_detail('first_board_to_second')
    streak_promotion = _rate_detail('streak_pool_promotion')
    all_limit_up = _rate_detail('all_limit_up_reclose')
    broken = _metric_rate_text(metrics.get('broken_rate'))
    bomb_value = metrics.get('bomb_rate') or metrics.get('explosion_rate')
    reclose_value = metrics.get('reclose_rate') or metrics.get('re封_rate')
    bomb = _metric_rate_text(bomb_value)
    reclose = _metric_rate_text(reclose_value)
    score = metrics.get('quality_score')
    score_text = f'{float(score):.1f}/100' if isinstance(score, (int, float)) else str(metrics.get('quality_text') or '数据未就位')
    sample = metrics.get('quality_sample_size') or metrics.get('height_count') or metrics.get('sample_size')
    review = ctx.get('lianban_review') if isinstance(ctx.get('lianban_review'), dict) else {}
    review_counts = review.get('board_counts') if isinstance(review.get('board_counts'), dict) else {}
    board_count_parts = []
    for level, label in ((1, '首板'), (2, '二板'), (3, '三板'), (4, '四板')):
        value = review_counts.get(level, review_counts.get(str(level)))
        if value is None and level == 1:
            value = review.get('first_board_count')
        if value is None and level == 2:
            value = review.get('second_board_count')
        if value is not None:
            board_count_parts.append(f'{label} {_esc(str(value))}')
    rows = [
        *( [f'<span>梯队数量：{" · ".join(board_count_parts)}</span>'] if board_count_parts else [] ),
        f'<span>首板→二板：{_esc(first_board)}</span>',
        f'<span>昨日连板池晋级：{_esc(streak_promotion)}</span>',
        f'<span>昨日连板池断板：{_esc(broken)}</span>',
        f'<span>昨日涨停池次日再板：{_esc(all_limit_up)}</span>',
        f'<span>连板质量分：{_esc(score_text)}</span>',
    ]
    secondary = [f'2→3 {_rate("2_to_3")}', f'3→4 {_rate("3_to_4")}']
    if any(value != '样本不足' for value in secondary):
        rows.append(f'<span>梯队晋级：{_esc(" · ".join(secondary))}</span>')
    if bomb_value is not None or reclose_value is not None:
        rows.append(f'<span>炸板率：{_esc(bomb)} · 回封率：{_esc(reclose)}</span>')
    else:
        rows.append('<span>炸板统计：暂无有效样本</span>')
    if sample is not None:
        rows.append(f'<span>样本数：{_esc(sample)}</span>')
    return f'''
    <div class="{cls}">
      <div class="{title}">连板复盘 · 连板质量</div>
      <div class="{grid}">{rows_html}</div>
      <div class="{note}">晋级率按真实前后交易日和代码匹配计算；无有效样本时不推断。</div>
    </div>'''

def _mainline_concentration_html(ctx: dict, prefix: str = '') -> str:
    metrics = ctx.get('mainline_concentration')
    cls = f'{prefix}quality-metrics'
    card = f'{prefix}metric-card'
    grid = f'{prefix}metric-grid'
    title = f'{prefix}metric-title'
    note = f'{prefix}metric-note'
    if not isinstance(metrics, dict) or not metrics:
        return (f'<div class="{cls}"><div class="{card}"><b>主线集中度</b>'
                f'<span>数据未就位</span></div></div>')
    top = _esc(metrics.get('top_mainline') or '数据未就位')
    share = _metric_rate_text(metrics.get('top_share'), default='数据未就位')
    attributed_share = _metric_rate_text(metrics.get('top_share_attributed_sample'), default='数据未就位')
    conservative_share = _metric_rate_text(metrics.get('top_share_authoritative_pool'), default='数据未就位')
    coverage_pct = metrics.get('attribution_coverage_pct')
    coverage = _metric_rate_text(
        float(coverage_pct) / 100 if isinstance(coverage_pct, (int, float)) else None,
        default='数据未就位',
    )
    conclusion_label = {
        'strong': '强结论',
        'conditional': '条件性结论',
        'insufficient': '覆盖不足',
    }.get(str(metrics.get('conclusion_level') or 'insufficient'), '覆盖不足')
    hhi = metrics.get('hhi')
    hhi_text = f'{float(hhi):.3f}' if isinstance(hhi, (int, float)) else '数据未就位'
    sample = metrics.get('sample_size')
    sample_text = str(sample) if isinstance(sample, int) and sample > 0 else '数据未就位'
    distribution = metrics.get('distribution') or {}
    if isinstance(distribution, list):
        parts = []
        for item in distribution[:5]:
            if isinstance(item, dict):
                parts.append(f"{_esc(item.get('name') or item.get('mainline') or '')} {_metric_rate_text(item.get('share'))}")
        dist_text = '、'.join(parts) or '数据未就位'
    elif isinstance(distribution, dict):
        dist_text = '、'.join(f'{_esc(name)} {value}' for name, value in list(distribution.items())[:5]) or '数据未就位'
    else:
        dist_text = '数据未就位'
    return f'''
    <div class="{cls}">
      <div class="{title}">主线集中度</div>
      <div class="{grid}">
        <span>领先方向：{top}</span>
        <span>已归因样本内占比：{attributed_share if attributed_share != '数据未就位' else share}</span>
        <span>归因覆盖率：{coverage}</span>
        <span>全事实池保守占比：{conservative_share}</span>
        <span>结论等级：{_esc(conclusion_label)}</span>
        <span>HHI：{_esc(hhi_text)}</span>
        <span>有效样本数：{_esc(sample_text)}</span>
        <span>主线分布：{dist_text}</span>
      </div>
      <div class="{note}">统计口径：按有效连板样本归属主线统计；覆盖不足时只表述为已归因样本中的领先方向，不外推为全事实池结论。</div>
    </div>'''


def _data_credibility_html(ctx: dict, prefix: str = '') -> str:
    """诊断用数据可信度卡，默认不进入对外日报。"""
    if not ctx.get('show_quality_diagnostics'):
        return ''
    summary = ctx.get('data_credibility') if isinstance(ctx.get('data_credibility'), dict) else {}
    cls = f'{prefix}quality-metrics'
    card = f'{prefix}metric-card'
    grid = f'{prefix}metric-grid'
    title = f'{prefix}metric-title'
    note = f'{prefix}metric-note'
    if not summary:
        return f'<div class="{cls}"><div class="{card}"><b>数据可信度</b><span>数据未就位</span></div></div>'
    status = str(summary.get('status') or 'unknown').lower()
    status_label = {
        'ok': '正常', 'degraded': '降级', 'blocked': '阻断',
        'unavailable': '不可用', 'non_trading_day': '非交易日',
    }.get(status, '未评估')
    total = summary.get('market_total')
    covered = summary.get('market_covered')
    coverage = (f'{float(covered) / float(total) * 100:.2f}%'
                if isinstance(total, (int, float)) and total > 0 and isinstance(covered, (int, float))
                else '数据未就位')
    publication_label = _publication_mode_label(summary.get('publication_mode'), default='数据待核验')
    coverage_summary = (
        f'{covered} / {total}'
        if covered is not None and total is not None
        else '未声明'
    )
    labels = _MODULE_LABELS
    modules = summary.get('modules') if isinstance(summary.get('modules'), dict) else {}
    module_items = []
    for name, item in modules.items():
        if not isinstance(item, dict):
            continue
        state = str(item.get('status') or 'unknown').lower()
        state_label = _MODULE_STATUS_LABELS.get(state, '未评估')
        effective = item.get('effective_coverage_pct', item.get('coverage_pct'))
        coverage_text = f'{float(effective):.2f}%' if isinstance(effective, (int, float)) else '—'
        module_items.append(f'{_esc(labels.get(name, name))}：{_esc(state_label)} {coverage_text}')
    reasons = [
        _esc(_quality_issue_label(x))
        for x in (summary.get('reasons') or [])[:3]
        if str(x).strip()
    ]
    reason_text = '；'.join(reasons) if reasons else '未发现额外质量告警'
    legacy_items = []
    if summary.get('name_conflicts') is not None:
        legacy_items.append(f'名称冲突 {summary.get("name_conflicts")}')
    if summary.get('limit_pool_status'):
        legacy_items.append(f'涨停池状态：{summary.get("limit_pool_status")}')
    if summary.get('limit_pool_source'):
        legacy_items.append(f'涨停池来源：{summary.get("limit_pool_source")}')
    legacy_html = ''.join(f'<span>{_esc(item)}</span>' for item in legacy_items)
    return f'''
    <div class="{cls}">
      <div class="{title}">数据可信度：<b>{_esc(status_label)}</b></div>
      <div class="{note}">覆盖 {_esc(coverage_summary)} · 可发布：{_esc(publication_label)}</div>
      <details class="{prefix}credibility-details">
        <summary>查看数据可信度详情</summary>
        <div class="{grid}">
          <span>状态：{_esc(status_label)}</span>
          <span>市场范围：{_esc(summary.get('market_scope') or '沪深北全A')}</span>
          <span>市场覆盖：{_esc(str(covered) if covered is not None else '—')} / {_esc(str(total) if total is not None else '—')}（{_esc(coverage)}）</span>
          <span>可发布范围：{_esc(publication_label)}</span>
          <span>源失败模块：{_esc(str(summary.get('source_failure', 0)))}</span>
          <span>陈旧模块：{_esc(str(summary.get('stale', 0)))}</span>
          <span>缺失字段：{_esc(str(summary.get('missing', 0)))}</span>
          {legacy_html}
        </div>
        <div class="{note}">{'；'.join(module_items) if module_items else '模块状态未提供'}<br/>原因：{reason_text}</div>
      </details>
    </div>'''


def _lianban_review_html(ctx: dict, prefix: str = '') -> str:
    # 有 ladder_metrics 时，连板复盘已并入“连板复盘 · 连板质量”卡，
    # 避免首屏同时出现两张内容高度重叠的梯队卡。
    if isinstance(ctx.get('ladder_metrics'), dict) and ctx.get('ladder_metrics'):
        return ''
    review = ctx.get('lianban_review') if isinstance(ctx.get('lianban_review'), dict) else {}
    cls = f'{prefix}quality-metrics'
    card = f'{prefix}metric-card'
    grid = f'{prefix}metric-grid'
    title = f'{prefix}metric-title'
    note = f'{prefix}metric-note'
    if not review:
        return f'<div class="{cls}"><div class="{card}"><b>连板复盘</b><span>数据未就位</span></div></div>'
    counts = review.get('board_counts') if isinstance(review.get('board_counts'), dict) else {}
    first = review.get('first_board_to_second') if isinstance(review.get('first_board_to_second'), dict) else {}
    streak = review.get('streak_pool_promotion') if isinstance(review.get('streak_pool_promotion'), dict) else {}
    negative = review.get('negative_feedback') if isinstance(review.get('negative_feedback'), dict) else {}
    missing_metrics = review.get('missing_metrics') or []
    rows = [
        f'<span>首板 {_esc(str(review.get("first_board_count", counts.get(1, 0))))}</span>',
        f'<span>二板 {_esc(str(review.get("second_board_count", counts.get(2, 0))))}</span>',
        f'<span>三板 {_esc(str(counts.get(3, 0)))}</span>',
        f'<span>四板 {_esc(str(counts.get(4, 0)))}</span>',
        f'<span>首板→二板 {_esc(first.get("text") or "样本不足")}</span>',
        f'<span>昨日连板池晋级 {_esc(streak.get("text") or "样本不足")}</span>',
        f'<span>负反馈 {_esc(negative.get("text") or "样本不足")}</span>',
    ]
    if missing_metrics:
        missing_text = '、'.join(
            _quality_field_label(item) for item in missing_metrics if str(item).strip()
        )
        if missing_text:
            rows.append(f'<span>暂缺：{_esc(missing_text)}</span>')
    return f'''
    <div class="{cls}">
      <div class="{title}">连板复盘</div>
      <div class="{grid}">{''.join(rows)}</div>
      <div class="{note}">晋级率使用真实前后交易日匹配。{" 炸板指标暂无有效样本。" if any("bomb" in str(item) or "reclose" in str(item) or "board_structure" in str(item) for item in missing_metrics) else ""}</div>
    </div>'''

def _mainline_review_from_ctx(ctx: dict) -> dict:
    """Return the unified mainline review, with a legacy concentration fallback."""
    review = ctx.get('mainline_review') if isinstance(ctx.get('mainline_review'), dict) else None
    if review:
        return review
    metrics = ctx.get('mainline_concentration') if isinstance(ctx.get('mainline_concentration'), dict) else None
    if metrics:
        return build_mainline_review(
            metrics,
            limit_up_count=ctx.get('zt'),
            attribution_source=ctx.get('sector_source') or '未声明',
        )
    return {}


def _mainline_review_html(ctx: dict, prefix: str = '') -> str:
    review = _mainline_review_from_ctx(ctx)
    cls = f'{prefix}quality-metrics'
    card = f'{prefix}metric-card'
    grid = f'{prefix}metric-grid'
    title = f'{prefix}metric-title'
    note = f'{prefix}metric-note'
    if not review:
        return f'<div class="{cls}"><div class="{card}"><b>主线复盘</b><span>数据未就位</span></div></div>'
    top3 = []
    for row in review.get('top3') or []:
        if isinstance(row, dict) and row.get('name'):
            share = _metric_rate_text(row.get('share'), default='—')
            top3.append(f'{_esc(row.get("name"))} {share}')
    coverage = review.get('attribution_coverage_pct')
    coverage_text = f'{float(coverage):.2f}%' if isinstance(coverage, (int, float)) else '—'
    level = {'strong': '强结论', 'conditional': '条件性结论', 'insufficient': '覆盖不足'}.get(
        str(review.get('conclusion_level') or 'insufficient'), '覆盖不足')
    authoritative = review.get('authoritative_count')
    attributed = review.get('attributed_count')
    coverage_note = '归因覆盖不足，主线只作条件性观察。' if level == '覆盖不足' else ''
    top3_text = '、'.join(top3) if top3 else '数据未就位'
    top1_text = _esc(review.get('top1') or '数据未就位')
    attributed_text = _esc(str(attributed if attributed is not None else '—'))
    authoritative_text = _esc(str(authoritative if authoritative is not None else '—'))
    rows = [
        f'<span>领先方向：{top1_text}</span>',
        f'<span>Top 3：{top3_text}</span>',
        f'<span>涨停池归因：{attributed_text} / {authoritative_text}</span>',
        f'<span>覆盖率：{_esc(coverage_text)} · {_esc(level)}</span>',
    ]
    rows_html = ''.join(rows)
    return f'''
    <div class="{cls}">
      <div class="{title}">主线复盘 · 主线集中度</div>
      <div class="{grid}">{''.join(rows)}</div>
      <div class="{note}">{_esc(coverage_note or review.get('conclusion') or '主线结论按当前归因样本解释。')}</div>
    </div>'''

def _outcome_reconciliation_html(
    prediction: dict,
    *,
    panel_style: str,
    title_style: str,
    item_style: str,
    warning_style: str,
    muted_style: str,
) -> str:
    """渲染后验回填状态；unknown 表示事实不足，不等同于预测失败。"""
    reconciliation = prediction.get('outcome_reconciliation')
    if not isinstance(reconciliation, dict) or not reconciliation:
        return ''

    def _count(key: str) -> int:
        try:
            return max(0, int(reconciliation.get(key) or 0))
        except (TypeError, ValueError):
            return 0

    status = str(reconciliation.get('status') or '').strip().lower()
    appended = _count('appended')
    unknown = _count('unknown')
    skipped = _count('skipped')
    rows: list[str] = []

    if status == 'failed':
        rows.append(f'<div style="{warning_style}">后验回填失败，日报仍基于已有事件。</div>')
    else:
        if appended > 0:
            rows.append(f'<div style="{item_style}">已回填 {_esc(str(appended))} 条</div>')
        elif status == 'ok':
            rows.append(f'<div style="{muted_style}">本次无新增回填记录。</div>')
        if unknown > 0:
            rows.append(f'<div style="{warning_style}">{_esc(str(unknown))} 条字段不足，待补事实。</div>')
        if skipped > 0:
            rows.append(f'<div style="{muted_style}">{_esc(str(skipped))} 条因日期或快照不足暂未处理。</div>')

    definition_id = str(
        reconciliation.get('definition_id')
        or prediction.get('outcome_definition_id')
        or ''
    ).strip()
    if definition_id:
        rows.append(f'<div style="{muted_style}">口径：{_esc(definition_id)}</div>')
    if not rows:
        rows.append(f'<div style="{muted_style}">后验回填状态待确认。</div>')

    return (
        f'<div style="{panel_style}"><div style="{title_style}">后验回填</div>'
        f'{"".join(rows)}</div>'
    )


def _trade_plan_review_html(ctx: dict, prefix: str = '') -> str:
    return render_daily_journal(ctx) + render_trade_history(ctx)


def _review_closure_html(ctx: dict, prefix: str = '') -> str:
    """渲染简洁的日报闭环；详细来源仍由数据质量卡的折叠区承载。"""
    daily_delta = ctx.get('daily_delta') if isinstance(ctx.get('daily_delta'), dict) else {}
    progression = ctx.get('progression_chain') if isinstance(ctx.get('progression_chain'), dict) else {}
    prediction = ctx.get('prediction_review') if isinstance(ctx.get('prediction_review'), dict) else {}
    try:
        scored_count = int(prediction.get('scored_count') or 0)
    except (TypeError, ValueError):
        scored_count = 0
    outcome_reconciliation = prediction.get('outcome_reconciliation')
    has_outcome_reconciliation = isinstance(outcome_reconciliation, dict) and bool(outcome_reconciliation)
    if scored_count <= 0 and not has_outcome_reconciliation:
        return ''
    lineage = ctx.get('lineage') if isinstance(ctx.get('lineage'), dict) else {}
    quality = ctx.get('data_quality') if isinstance(ctx.get('data_quality'), dict) else {}
    modules = quality.get('modules') if isinstance(quality.get('modules'), dict) else {}

    panel_style = ('background:rgba(22,27,34,.72);border:1px solid rgba(48,54,61,.85);'
                   'border-radius:12px;padding:14px 16px;min-width:0')
    title_style = 'font-size:14px;font-weight:800;color:#f0f6fc;margin-bottom:10px'
    muted_style = 'color:#8b949e;font-size:12px;line-height:1.6'
    item_style = 'color:#c9d1d9;font-size:12.5px;line-height:1.65'
    warning_style = 'color:#d29922;font-size:12px;line-height:1.65;margin-top:7px'

    daily_delta_available = bool(daily_delta.get('available'))
    delta_rows = []
    if daily_delta_available:
        for row in list(daily_delta.get('highlights') or [])[:5]:
            if not isinstance(row, dict):
                continue
            label = _esc(row.get('label') or '指标')
            previous = _esc(_fmt(row.get('previous')))
            current = _esc(_fmt(row.get('current')))
            delta = row.get('delta')
            delta_text = f'（{delta:+g}）' if isinstance(delta, (int, float)) else ''
            delta_rows.append(f'<div style="{item_style}"><b>{label}</b>：{previous} → {current}{_esc(delta_text)}</div>')
        if not delta_rows:
            delta_rows.append(f'<div style="{muted_style}">暂无可用变化指标。</div>')

        limit_pool = daily_delta.get('limit_pool') if isinstance(daily_delta.get('limit_pool'), dict) else {}
        if limit_pool.get('available'):
            counts = limit_pool.get('counts') if isinstance(limit_pool.get('counts'), dict) else {}
            delta_rows.append(
                f'<div style="{item_style}"><b>涨停池</b>：新增 {_esc(_fmt(counts.get("new"), "0"))} · '
                f'晋级 {_esc(_fmt(counts.get("promoted"), "0"))} · 断板 {_esc(_fmt(counts.get("broken"), "0"))} · '
                f'消失 {_esc(_fmt(counts.get("missing"), "0"))}</div>'
            )
        else:
            delta_rows.append(f'<div style="{warning_style}">涨停池逐股变化不可用。</div>')

    status_labels = {
        'promoted': '晋级',
        'broken_positive': '断板收红',
        'broken_negative': '断板收跌',
        'limit_down': '跌停反馈',
        'suspended': '停牌',
        'missing': '状态缺失',
    }
    limit_pool_delta = daily_delta.get('limit_pool') if isinstance(daily_delta.get('limit_pool'), dict) else {}
    # 昨日连板反馈必须和昨日逐股涨停池来自同一份已验证快照。
    # 独立历史接口即使返回了行，也不能在快照缺失时被当作昨日对比依据。
    progression_available = (
        bool(progression.get('available'))
        and daily_delta_available
        and bool(limit_pool_delta.get('available'))
    )
    progression_rows = []
    for row in list(progression.get('rows') or [])[:8]:
        if not isinstance(row, dict):
            continue
        name = _esc(row.get('name') or row.get('code') or '未知标的')
        previous_height = row.get('previous_height')
        current_height = row.get('current_height')
        status = status_labels.get(str(row.get('status') or ''), '待核验')
        height_text = f'{_fmt(previous_height)}板 → {_fmt(current_height)}板' if current_height else f'{_fmt(previous_height)}板'
        progression_rows.append(f'<div style="{item_style}"><b>{name}</b> · {_esc(status)} · {_esc(height_text)}</div>')
    if not progression_rows:
        progression_rows.append(f'<div style="{muted_style}">暂无昨日梯队反馈。</div>')

    limited_lineage = []
    lineage_keys = sorted(set(lineage) | set(modules), key=lambda key: _module_sort_key(key, modules))
    for key in lineage_keys:
        meta = lineage.get(key) if isinstance(lineage.get(key), dict) else {}
        module = modules.get(key) if isinstance(modules.get(key), dict) else {}
        status = str(module.get('status') or meta.get('status') or 'unknown').lower()
        if status == 'ok':
            continue
        # run_id 只用于追溯，不是业务数据源；prices 未评估且没有具体错误时
        # 也不应占据首屏，完整信息仍保留在数据质量折叠区。
        if key == 'run_id':
            continue
        if key == 'prices' and status in {'unknown', 'unavailable'}:
            error_text = str(module.get('error') or meta.get('error') or '').strip()
            if not error_text:
                continue
        display = dict(meta)
        display.update(module)
        label = _MODULE_LABELS.get(key, key)
        status_text = _MODULE_STATUS_LABELS.get(status, '未评估')
        coverage_text = _module_coverage_text(display)
        suffix = f' · {coverage_text}' if coverage_text else ''
        if key == 'ai' and status != 'ok':
            suffix += ' · 未参与结论'
        limited_lineage.append(f'<div style="{item_style}"><b>{_esc(label)}</b>：{_esc(status_text)}{_esc(suffix)}</div>')
    lineage_html = ''.join(limited_lineage) if limited_lineage else f'<div style="{muted_style}">核心数据模块正常。</div>'

    prediction_count = prediction.get('prediction_count', prediction.get('total', 0))
    pending_count = prediction.get('pending_count', prediction.get('pending', 0))
    # 同一交易日重跑会各写一行 (指纹不同, 幂等拦不住), 样本数一度被放大 4 倍。
    # 统计已按"交易日 x 时点 x 版本"折叠, 这里把折叠掉的次数摆出来, 免得读者
    # 拿日志行数对不上看板数字。
    superseded_count = int(prediction.get('superseded_count') or 0)
    fold_text = f' (日志 {prediction.get("revision_count")} 行, 同日重跑折叠 {superseded_count} 次)' if superseded_count else ''
    scored_count = prediction.get('scored_count')
    if scored_count is not None and int(scored_count or 0) == 0:
        prediction_html = (
            f'<div style="{item_style}">历史记录 {_esc(_fmt(prediction_count, "0"))} 条'
            f'{_esc(fold_text)} · 暂无可评分样本 · 待验证 {_esc(_fmt(pending_count, "0"))} 条</div>'
        )
    else:
        matured_count = prediction.get('matured_count', prediction.get('matured', 0))
        hit_rate = prediction.get('hit_rate')
        rate_text = f' · T+3 {_fmt(float(hit_rate) * 100, "—")}% ' if hit_rate is not None else ''
        prediction_html = (
            f'<div style="{item_style}">历史记录 {_esc(_fmt(prediction_count, "0"))} 条'
            f'{_esc(fold_text)} · '
            f'已到期 {_esc(_fmt(matured_count, "0"))} 条 · 可评分 {_esc(_fmt(scored_count, "0"))} 条'
            f'{_esc(rate_text)}</div>'
        )

    extra_panels = []
    reconciliation = _find_limit_pool_reconciliation(modules, lineage)
    authoritative = reconciliation.get('authoritative_count')
    matched = reconciliation.get('matched_count')
    # 主线复盘已经展示完整归因覆盖率时，闭环区不再重复一张题材归因卡。
    # 若主线复盘只有空结果或与事实池不一致，仍保留对账信息，避免丢失数据质量证据。
    mainline_review = _mainline_review_from_ctx(ctx)
    review_matches_reconciliation = (
        isinstance(mainline_review, dict)
        and authoritative is not None
        and matched is not None
        and mainline_review.get('authoritative_count') == authoritative
        and mainline_review.get('attributed_count') == matched
    )
    if authoritative is not None and matched is not None and not review_matches_reconciliation:
        coverage = reconciliation.get('classification_coverage_pct')
        if coverage is None and authoritative:
            coverage = round(float(matched) * 100 / float(authoritative), 2)
        reconciliation_text = (
            f'<div style="{item_style}">涨停池 {_esc(_fmt(authoritative, "0"))} 只 · '
            f'题材归因 {_esc(_fmt(matched, "0"))}/{_esc(_fmt(authoritative, "0"))}（{_esc(_fmt(coverage, "0"))}%）</div>'
        )
        if authoritative and float(matched or 0) < float(authoritative):
            reconciliation_text += f'<div style="{warning_style}">归因覆盖不足，主线只作条件性观察。</div>'
        extra_panels.append(f'<div style="{panel_style}"><div style="{title_style}">题材归因</div>{reconciliation_text}</div>')

    # AI 状态已经在 lineage_html 中统一展示，避免来源卡片重复渲染告警。
    source_html = lineage_html

    block = f'{prefix}review-closure'
    panels = []
    if daily_delta_available:
        panels.append(
            f'<div style="{panel_style}"><div style="{title_style}">今日相对昨日</div>{"".join(delta_rows)}</div>'
        )
    if progression_available and progression_rows:
        panels.append(
            f'<div style="{panel_style}"><div style="{title_style}">昨日连板反馈</div>{"".join(progression_rows)}</div>'
        )
    # 对外闭环只保留可理解的业务结果；来源、失败模块和覆盖率留在内部上下文。
    panels.append(
        f'<div style="{panel_style}"><div style="{title_style}">历史预测复盘</div>{prediction_html}</div>'
    )
    outcome_reconciliation_html = _outcome_reconciliation_html(
        prediction,
        panel_style=panel_style,
        title_style=title_style,
        item_style=item_style,
        warning_style=warning_style,
        muted_style=muted_style,
    )
    if outcome_reconciliation_html:
        panels.append(outcome_reconciliation_html)
    return f'''
    <div class="{block}" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin:16px 0 20px">{''.join(panels)}</div>'''


def _stance_detail_html(ctx: dict, prefix: str = '') -> str:
    """把盘面判断的业务依据接入现代看板，不暴露交易动作或内部诊断。"""
    stance = ctx.get('stance') if isinstance(ctx.get('stance'), dict) else {}
    if not stance:
        return ''

    head = str(stance.get('head') or '').strip()
    ad_values = [value for value in list(stance.get('ad_series') or []) if value is not None]
    stats = []
    if ad_values:
        stats.append(f'<span><b>近3日 A/D</b>：{_esc(" → ".join(_fmt(value) for value in ad_values))}</span>')
    if stance.get('zt') is not None or stance.get('dt') is not None:
        stats.append(
            f'<span><b>涨跌停</b>：涨停 {_esc(_fmt(stance.get("zt")))} / '
            f'跌停 {_esc(_fmt(stance.get("dt")))}</span>'
        )
    if stance.get('max_h') is not None:
        stats.append(f'<span><b>空间高度</b>：最高 {_esc(_fmt(stance.get("max_h")))}板</span>')

    triggers = [row for row in list(stance.get('triggers') or []) if isinstance(row, dict)]
    hit_count = sum(1 for row in triggers if bool(row.get('hit')))
    trigger_rows = ''.join(
        '<div style="display:grid;grid-template-columns:minmax(88px,.45fr) minmax(180px,1.4fr) auto;'
        'gap:10px;align-items:center;padding:7px 0;border-top:1px solid rgba(48,54,61,.55);font-size:12px">'
        f'<b style="color:#e6edf3">{_esc(row.get("name") or "观察条件")}</b>'
        f'<span style="color:#8b949e">{_esc(row.get("cond") or "条件待补充")}</span>'
        f'<span style="color:{"#3fb950" if row.get("hit") else "#8b949e"};font-weight:700">'
        f'{"已满足" if row.get("hit") else "未满足"}</span></div>'
        for row in triggers
    )
    trigger_html = ''
    if triggers:
        trigger_html = (
            '<details style="margin-top:10px">'
            f'<summary style="cursor:pointer;color:#c9d1d9;font-size:12px;font-weight:700">转向条件 · 已满足 {hit_count}/{len(triggers)}</summary>'
            f'<div style="margin-top:8px">{trigger_rows}</div></details>'
        )

    block = f'{prefix}stance-detail'
    stat_html = ''.join(stats)
    return f'''
    <div class="{block}" style="background:rgba(22,27,34,.72);border:1px solid rgba(48,54,61,.85);border-radius:12px;padding:14px 16px;margin:12px 0 16px">
      <div style="font-size:13px;font-weight:800;color:#f0f6fc;margin-bottom:7px">判断依据</div>
      <div style="color:#c9d1d9;font-size:13px;line-height:1.65">{_esc(head or '盘面依据待补充。')}</div>
      {f'<div style="display:flex;flex-wrap:wrap;gap:8px 18px;color:#8b949e;font-size:12px;line-height:1.6;margin-top:8px">{stat_html}</div>' if stat_html else ''}
      {trigger_html}
    </div>'''


@themed_report
def generate_dashboard_html(ctx: dict) -> str:
    """把 ctx 渲染成一份完整的看板 HTML (single-file, 无外部依赖)."""
    ctx = _refresh_scoped_context(ctx)
    # 数据取值 + 兜底
    date_str = ctx.get('date_str') or datetime.now().strftime('%Y-%m-%d')
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else build_market_state(ctx.get('data_quality'))
    policy = _publication_policy(ctx)
    mode = str(policy['mode'])
    blocked = bool(policy['facts_only'])
    observation_only = bool(policy['observation_only'])
    scene = ctx.get('scene', '中性震荡')
    action = ctx.get('action', '结构博弈 / 主线为纲')
    level = ctx.get('level', '中性')
    color = ctx.get('color', '#d29922')
    position = ctx.get('position', '5成仓位')
    win_rate = ctx.get('win_rate')
    desc = ctx.get('desc', '')
    judgement = _overall_judgement(ctx, state)
    if blocked:
        scene = '基础事实有限'
        action = '基础事实有限'
        level = '基础事实有限'
        color = '#8b949e'
        position = ''
        win_rate = None
        desc = '仅展示已确认内容。'
    elif observation_only:
        scene = judgement['title']
        action = ''
        level = 'AI综合研判' if judgement.get('source') == 'ai' else '盘面综合研判'
        color = ctx.get('color') or state.get('color') or '#d29922'
        position = ''
        win_rate = None
        desc = judgement['summary']
    else:
        desc = judgement['summary']

    curr_h = int(ctx.get('curr_h', 0) or 0)
    prev_h = int(ctx.get('prev_h', 0) or 0)
    pressure_5d = int(ctx.get('pressure_5d', 0) or 0)
    zt = int(ctx.get('zt', 0) or 0)
    dt = int(ctx.get('dt', 0) or 0)
    breadth = ctx.get('breadth_ratio', ctx.get('ad_ratio'))
    ad_ratio = ctx.get('advance_decline_ratio')
    breadth_str = _ratio_text(breadth)
    ad_str = _ratio_text(ad_ratio)
    ladder = ctx.get('ladder')
    h3 = ctx.get('h3', 0)
    h4 = ctx.get('h4', 0)
    h5 = ctx.get('h5', 0)
    h6p = ctx.get('h6p', 0)
    ladder_metrics = _ladder_view(ctx, curr_h, h3, h4, h5, h6p)
    h3 = ladder_metrics.get('h3', h3)
    h4 = ladder_metrics.get('h4', h4)
    h5 = ladder_metrics.get('h5', h5)
    h6p = ladder_metrics.get('h6p', h6p)
    ladder = ladder_metrics.get('ladder', ladder)

    zt_prev = int(ctx.get('zt_prev', 0) or 0)
    zt_boom = (zt / zt_prev) if zt_prev > 0 else None
    focus_df = ctx.get('focus_df') if policy['allow_focus_pool'] else None

    scenarios = _prepare_scenarios(
        ctx, curr_h, prev_h, focus_df,
        breadth_ratio=breadth, zt=zt, dt=dt, pressure_5d=pressure_5d,
        ladder=ladder, h5=h5,
    )
    scenarios = _sanitize_scenarios_for_publication(scenarios, mode)
    history_cases = ctx.get('history_cases') or []

    # 三因子交叉表
    ap_ad_ok = '✅ 达标' if isinstance(breadth, (int, float)) and breadth > 0.65 else (
        '⚠️ 中档' if isinstance(breadth, (int, float)) and breadth >= 0.5 else '❌ 未达')
    ap_ladder_ok = '✅ 达标' if isinstance(ladder, (int, float)) and ladder >= 12 else '❌ 未达'
    breakout_ok = '✅ 达标' if curr_h > pressure_5d else '❌ 未达'
    factor_rows = ''.join([
        _factor_row('① 空间板突破 5 日压力',
                    f'{curr_h}板 vs 前压力 {pressure_5d}板', breakout_ok,
                    f'昨断 {curr_h - prev_h:+d} 板'),
        _factor_row('② 上涨占比 > 0.65 (A+ 门槛)',
                    breadth_str, ap_ad_ok,
                    f'涨停 {zt}, 跌停 {dt} · 涨跌比 {ad_str}'),
        _factor_row('③ 梯队分 ≥ 12 (A+ 门槛)',
                    f'{ladder}分' if ladder is not None else '—', ap_ladder_ok,
                    f'3板 {h3} / 4板 {h4} / 5板 {h5} / 6+板 {h6p}'),
    ])

    base_scen = _mark_base_scenario(scenarios)
    scen_cards = ''.join(_scen_card(s) for s in scenarios)
    hist_rows = ''.join(_history_row(c) for c in history_cases) or (
        '<tr><td colspan="8" style="color:#6e7681;padding:20px;">暂无历史同型样本 (需累计更多回测)</td></tr>')

    # 明日核心股票池表 (从 focus_df 拆桶后逐只列出, 附真实催化)
    focus_buckets = _split_focus_pool(focus_df) if policy['allow_focus_pool'] else {'space': [], 'midcore': []}
    # observation/facts_only 不接收主流程新拉取的催化；
    # 若调用方传入已有催化，仍显示其可追溯状态。
    focus_catalysts = ctx.get('focus_catalysts') or {}
    focus_rows_html = _render_focus_table(focus_buckets, catalysts=focus_catalysts, mode=mode)
    action_plan = _build_action_plan(ctx, judgement)
    today_decision = build_today_decision(ctx, action_plan)
    action_plan = today_decision['action_plan']
    today_three_html = '' if blocked else _today_three_html(ctx, action_plan, decision=today_decision)
    action_plan_html = '' if blocked else _action_plan_html(action_plan)
    compact_market_facts_html = _compact_market_facts_html(ctx)
    diagnostics_href = str(ctx.get('diagnostics_href') or f'../diagnostics/{date_str}.html')
    diagnostics_entry_html = _diagnostics_entry_html(ctx, href=diagnostics_href)
    historical_outcomes_only = _historical_outcomes_only(ctx)
    if historical_outcomes_only:
        scenario_heading = '当前策略 · 历史结果对照'
        scenario_sub = '历史结果率仅作研究参考'
    elif policy['observation_only']:
        scenario_heading = '明日验证路径'
        scenario_sub = '按条件确认强弱变化'
    else:
        scenario_heading, scenario_sub = '明日 T+1 · 条件场景树', '按竞价、9:35、10:00 与午后触发逐步验证'
    scenario_block = (
        f'<div class="section-title">{_esc(scenario_heading)}'
        f'<span class="st-sub">{_esc(scenario_sub)}</span></div>'
        f'<div class="scenario-tree">{scen_cards}</div>'
    )
    if observation_only and not (
        isinstance(ctx.get('scenario_plans'), list) and ctx.get('scenario_plans')
    ):
        scenario_block = ''
    footer_note = (
        '数据质量未通过校验，仅展示事实与来源状态。'
        if policy['facts_only']
        else '数据基于 173 天历史回测, 胜率为经验统计, 仅供研究参考, 不构成投资建议'
    )

    # 情绪温度计 (0-100) — 顶部一眼读盘面冷热
    senti_score, senti_label, senti_color = _sentiment_score(
        breadth, curr_h, pressure_5d, zt, dt, zt_prev)

    # 重点提炼带 — 把"明天最可能发生 + 该干什么 + 首选标的"压成一句,
    # 左箱=基准决策, 右箱=情绪温度计, 一眼看结论。
    top_pick = ''
    _sp = focus_buckets.get('space', [])
    if _sp:
        top_pick = _fmt_stock(_sp[0])
    base_name = _esc(base_scen.get('name', '')) if base_scen else '—'
    base_prob = _esc(base_scen.get('prob', '')) if base_scen else ''
    base_pos = _esc(base_scen.get('pos', '')) if base_scen else _esc(position)
    base_first = _esc(base_scen['items'][0]) if (base_scen and base_scen.get('items')) else _esc(action)
    pick_html = f' — <span class="pk">首选 {_esc(top_pick)}</span>' if top_pick and policy['decision_ready'] else ''
    if policy['facts_only']:
        headline_label, headline_value, headline_sub = '盘面事实', '基础事实有限', '仅展示已确认内容'
    elif historical_outcomes_only:
        headline_label, headline_value, headline_sub = '重点 · 当前策略', base_name, '历史结果率仅作研究参考'
    elif policy['observation_only']:
        headline_label, headline_value, headline_sub = '盘面判断', _esc(scene), _esc(judgement['condition'])
    else:
        headline_label, headline_value, headline_sub = f'重点 · 明日基准情形 {base_prob}', base_name, f'{base_first} · 建议仓位 {base_pos}'
    if not policy['facts_only']:
        headline_label, headline_value, headline_sub = _format_headline_conclusion(
            today_decision, scene, judgement,
        )
    pick_html = ''  # Candidate priorities are displayed only in the canonical plan cards.
    _leader = ctx.get('leader') or {}
    leader_tag = ''
    if _leader.get('signal') and not policy['facts_only']:
        _lh = _leader.get('headline') or ''
        leader_tag = (f'<div class="sub2">🏔️ 高标 · {_esc(_leader.get("signal"))}'
                      f'{(" — " + _esc(_lh)) if _lh else ""}</div>')
    # 长期趋势层: 趋势定仓位上限, 情绪定进攻节奏 (优先级写死, 不让两条结论并列打脸)
    _trend = ctx.get('trend') or {}
    trend_tag = ''
    if _trend.get('label') and not policy['facts_only']:
        _tn = f' · 贴近{_trend["near"]}档阈值' if _trend.get('near') else ''
        _tc = _trend.get('cap') or ''
        trend_tag = (f'<div class="sub2">🧭 长期趋势 · {_esc(_trend.get("label"))}档'
                     f'{_esc(_tn)} · 仓位上限 {_esc(_tc)}</div>')
    headline_html = f'''
    <div class="headline">
      <div class="box primary">
        <div class="lbl">{headline_label}</div>
        <div class="big">{headline_value}{pick_html}</div>
        <div class="sub2">{headline_sub}</div>
        {trend_tag}
        {leader_tag}
      </div>
      <div class="box gauge-wrap">
        <div class="lbl">盘面情绪温度</div>
        <div class="gauge-score" style="color:{senti_color};">{senti_score}</div>
        <div class="gauge-track"><div class="gauge-pin" style="left:{senti_score}%;"></div></div>
        <div class="gauge-legend"><span>冰点</span><span>中性</span><span>亢奋</span></div>
        <div class="gauge-mood" style="color:{senti_color};">{senti_label}</div>
      </div>
    </div>'''

    # 数据门禁提示统一收敛到顶部折叠卡；非决策模式不在正文重复输出。
    playbook_html = ''  # No independent instruction channel outside readiness.

    wr_color = _win_rate_color(win_rate)
    wr_str = f'{win_rate * 100:.0f}%' if isinstance(win_rate, (int, float)) else '—'
    wr_evidence = _win_rate_stat_text(ctx, win_rate)

    # KPI 板块
    boom_str = f'×{zt_boom:.2f}' if zt_boom else '—'
    kpi_html = f'''
    <div class="grid">
      <div class="card">
        <h3>空间板</h3>
        <div class="kpi red">{curr_h}板</div>
        <div class="hint">前 5 日压力位 {pressure_5d}板 · 昨 {prev_h}板 ({curr_h - prev_h:+d})</div>
      </div>
      <div class="card">
        <h3>涨停家数</h3>
        <div class="kpi red">{zt}</div>
        <div class="hint">昨日 {zt_prev} · 环比 {boom_str}</div>
      </div>
      <div class="card">
        <h3>跌停家数</h3>
        <div class="kpi green">{dt}</div>
        <div class="hint">亏钱效应阈值: > 15 转防守</div>
      </div>
      <div class="card">
        <h3>上涨占比</h3>
        <div class="kpi yellow">{breadth_str}</div>
        <div class="hint">上涨 {ctx.get('up', '—')} / 下跌 {ctx.get('down', '—')} · A+ 门槛 &gt; 0.65</div>
      </div>
      <div class="card">
        <h3>涨跌比</h3>
        <div class="kpi yellow">{ad_str}</div>
        <div class="hint">上涨家数 ÷ 下跌家数</div>
      </div>
      <div class="card">
        <h3>梯队分</h3>
        <div class="kpi blue">{_fmt(ladder)}</div>
        <div class="hint">h3×1 + h4×2 + h5×3 + h6+×4</div>
      </div>
      <div class="card">
        <h3>{_esc(ladder_metrics.get('progression_label', '突破昨日最高高度占比'))}</h3>
        <div class="kpi blue">{_esc(ladder_metrics.get('progression_text', '样本不足'))}</div>
        <div class="hint">分子：突破昨日最高板的个股数 · 分母：今日有效梯队个股数</div>
      </div>
      <div class="card">
        <h3>高度断层</h3>
        <div class="kpi" style="color:{'#ff4444' if ladder_metrics.get('gap_risk') else '#3fb950'};">{_esc(ladder_metrics.get('gap_text', '无明显断层'))}</div>
        <div class="hint">风险等级：{_esc(ladder_metrics.get('gap_risk_label', '低'))} · 最高 {ladder_metrics.get('height', curr_h)}板</div>
      </div>
      <div class="card">
        <h3>同型历史命中率 (T+3)</h3>
        <div class="kpi" style="color:{wr_color};">{wr_str if wr_str != '—' else '样本不足'}</div>
        <div class="hint">{_esc(wr_evidence)} · {_esc(level)}</div>
      </div>
    </div>'''

    css = '''
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0d1117; color: #e6edf3;
      font-family: 'Microsoft YaHei', 'PingFang SC', -apple-system, sans-serif;
      padding: 24px; line-height: 1.6; min-height: 100vh;
    }
    .wrap { max-width: 1200px; margin: 0 auto; }
    .back {
      display: inline-block; padding: 6px 14px; margin-bottom: 12px;
      background: #161b22; color: #58a6ff; text-decoration: none;
      border: 1px solid #30363d; border-radius: 6px; font-size: 13px;
    }
    .back:hover { border-color: #58a6ff; }
    .hero {
      background: linear-gradient(135deg, color-mix(in srgb, var(--sc) 20%, transparent),
                                       color-mix(in srgb, var(--sc) 8%, transparent));
      border: 2px solid var(--sc); border-radius: 16px;
      padding: 24px 28px; margin-bottom: 20px;
      display: flex; align-items: center; justify-content: space-between;
      gap: 20px; flex-wrap: wrap;
      box-shadow: 0 0 30px color-mix(in srgb, var(--sc) 22%, transparent);
    }
    .hero .left h1 { font-size: 28px; font-weight: 800; color: var(--sc); margin-bottom: 6px; }
    .hero .left .sub { color: #c9d1d9; font-size: 14px; }
    .hero .left .date { color: #8b949e; font-size: 13px; margin-top: 4px; }
    .hero .right {
      text-align: right;
      background: color-mix(in srgb, var(--sc) 22%, transparent);
      padding: 14px 22px; border-radius: 10px;
      border: 1px solid var(--sc);
    }
    .hero .right .pos-label { color: color-mix(in srgb, var(--sc) 70%, #ffffff);
                              font-size: 13px; margin-bottom: 4px; }
    .hero .right .pos-value { font-size: 24px; font-weight: 800; color: #fff; }
    .hero .right .win { color: #ffcc00; font-size: 13px; margin-top: 4px; }
    .hero-desc {
      grid-column: 1 / -1; color: #c9d1d9; font-size: 14px;
      padding-top: 12px; margin-top: 12px;
      border-top: 1px solid color-mix(in srgb, var(--sc) 35%, transparent);
      width: 100%;
    }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 14px; margin-bottom: 24px;
    }
    .card {
      background: rgba(22, 27, 34, 0.7);
      border: 1px solid rgba(48, 54, 61, 0.8);
      border-radius: 12px; padding: 16px 18px;
    }
    .card h3 {
      font-size: 13px; color: #d29922; margin-bottom: 8px;
      border-left: 3px solid #d29922; padding-left: 8px;
    }
    .kpi { font-size: 24px; font-weight: 800; color: #fff; }
    .kpi.green { color: #3fb950; }
    .kpi.red { color: #ff4444; }
    .kpi.yellow { color: #ffcc00; }
    .kpi.blue { color: #58a6ff; }
    .hint { color: #8b949e; font-size: 12px; margin-top: 4px; }
    .quality-card { margin: 10px 0 24px; padding: 0 16px; border: 1px solid rgba(48,54,61,0.8);
      border-radius: 10px; background: rgba(22,27,34,0.65); }
    .quality-summary { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 0; cursor: pointer; list-style: none; color: #c9d1d9; font-size: 13px; }
    .quality-summary::-webkit-details-marker { display: none; }
    .quality-summary::after { content: '展开'; color: #8b949e; font-size: 11px; }
    .quality-card[open] .quality-summary::after { content: '收起'; }
    .quality-title { color: #c9d1d9; font-size: 13px; font-weight: 700; }
    .quality-summary-status { color: #8b949e; font-size: 11px; }
    .quality-title b { color: #3fb950; }
    .quality-note { padding: 0 0 8px; color: #8b949e; font-size: 11px; }
    .quality-hint { color: #8b949e; font-size: 11px; margin-top: 4px; line-height: 1.4; }
    .quality-items { display: flex; flex-wrap: wrap; gap: 8px 18px; color: #8b949e; font-size: 12px; }
    .quality-layers { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 7px; color: #c9d1d9; font-size: 12px; }
    .quality-issues { margin-top: 7px; color: #d29922; font-size: 12px; line-height: 1.5; }

    /* 重点提炼带: 一眼看结论 */
    .headline {
      display: grid; grid-template-columns: 1.4fr 1fr; gap: 16px;
      margin-bottom: 22px;
    }
    .headline .box {
      background: rgba(22, 27, 34, 0.7);
      border: 1px solid rgba(48, 54, 61, 0.8);
      border-radius: 14px; padding: 18px 20px;
    }
    .headline .box.primary { border-color: var(--sc);
      background: linear-gradient(135deg, color-mix(in srgb, var(--sc) 14%, transparent), transparent); }
    .headline .lbl { font-size: 12px; color: #8b949e; text-transform: uppercase;
      letter-spacing: 0.5px; margin-bottom: 8px; }
    .headline .big { font-size: 20px; font-weight: 800; color: #fff; line-height: 1.35; }
    .headline .big .pk { color: var(--sc); }
    .headline .sub2 { color: #c9d1d9; font-size: 13px; margin-top: 8px; line-height: 1.5; }
    /* 情绪温度计 */
    .gauge-wrap { text-align: center; }
    .gauge-track { position: relative; height: 12px; border-radius: 6px; margin: 14px 0 6px;
      background: linear-gradient(90deg, #ff4444 0%, #d29922 45%, #3fb950 100%); }
    .gauge-pin { position: absolute; top: -5px; width: 4px; height: 22px;
      background: #fff; border-radius: 2px; box-shadow: 0 0 6px rgba(255,255,255,0.7);
      transform: translateX(-2px); }
    .gauge-score { font-size: 30px; font-weight: 800; }
    .gauge-legend { display: flex; justify-content: space-between; color: #6e7681;
      font-size: 11px; margin-top: 2px; }
    .gauge-mood { font-size: 13px; margin-top: 6px; font-weight: 700; }

    .section-title {
      font-size: 18px; font-weight: 700; color: #ffcc00;
      margin: 28px 0 14px; padding-left: 10px;
      border-left: 4px solid #ffcc00;
    }
    .section-title .st-sub { font-size: 12px; font-weight: 400; color: #8b949e; margin-left: 8px; }
    /* 证据折叠区 */
    details.evidence { margin: 24px 0 8px; border: 1px solid rgba(48,54,61,0.6);
      border-radius: 12px; background: rgba(22,27,34,0.4); overflow: hidden; }
    details.evidence > summary { cursor: pointer; padding: 14px 18px; list-style: none;
      font-size: 14px; font-weight: 700; color: #8b949e; user-select: none; }
    details.evidence > summary::-webkit-details-marker { display: none; }
    details.evidence > summary::before { content: '▸ '; color: #58a6ff; }
    details.evidence[open] > summary::before { content: '▾ '; }
    details.evidence > summary:hover { color: #c9d1d9; }
    details.evidence .evidence-body { padding: 0 18px 16px; }
    /* 基准场景高亮 */
    .scen-card.scen-base { box-shadow: 0 0 0 1px currentColor, 0 0 24px color-mix(in srgb, var(--sc) 28%, transparent); }
    .scen-base-badge { display: inline-block; font-size: 10px; font-weight: 700;
      background: var(--sc); color: #0d1117; padding: 1px 7px; border-radius: 4px;
      margin-left: 8px; vertical-align: middle; }
    table.factor, table.history {
      width: 100%; background: rgba(22, 27, 34, 0.7);
      border-radius: 12px; border-collapse: separate;
      border-spacing: 0; overflow: hidden; margin-bottom: 8px;
    }
    table.factor th, table.factor td,
    table.history th, table.history td {
      padding: 11px 14px; border-bottom: 1px solid rgba(48, 54, 61, 0.6);
      text-align: left; font-size: 13.5px;
    }
    table.factor th, table.history th {
      background: rgba(30, 35, 42, 0.9); color: #8b949e;
      font-size: 12px; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    table.history td { text-align: center; }
    table.history tr.win td { color: #3fb950; }
    table.history tr.lose td { color: #ff6666; }
    table.history tr.neutral td { color: #d29922; }
    .check-ok { color: #3fb950; font-weight: 700; }
    .check-fail { color: #ff4444; font-weight: 700; }
    .check-warn { color: #ffcc00; font-weight: 700; }

    .scenario-tree {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 14px;
    }
    .scen-card {
      background: rgba(22, 27, 34, 0.75);
      border: 2px solid; border-radius: 12px;
      padding: 16px 18px;
    }
    .scen-card .head {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 10px;
    }
    .scen-card .name { font-size: 15px; font-weight: 700; }
    .scen-card .prob { font-size: 12px; color: #8b949e; }
    .scen-card .scen-stat { margin: -4px 0 7px; color: #8b949e; font-size: 11px; line-height: 1.45; }
    .scen-card ul { margin-left: 18px; font-size: 13px; color: #e6edf3; line-height: 1.7; }
    .scen-card .pos {
      margin-top: 10px; padding: 6px 10px; border-radius: 6px;
      font-size: 13px; font-weight: 700; display: inline-block;
    }
    .attack { border-color: #ff4444; }
    .attack .name, .attack .pos { color: #ff4444; }
    .attack .pos { background: rgba(255, 68, 68, 0.15); }
    .moderate { border-color: #d29922; }
    .moderate .name, .moderate .pos { color: #d29922; }
    .moderate .pos { background: rgba(210, 153, 34, 0.15); }
    .defense { border-color: #58a6ff; }
    .defense .name, .defense .pos { color: #58a6ff; }
    .defense .pos { background: rgba(88, 166, 255, 0.15); }
    .critical { border-color: #ff8800; }
    .critical .name, .critical .pos { color: #ff8800; }
    .critical .pos { background: rgba(255, 136, 0, 0.15); }

    /* focus pool styles (fp-*) */
    .fp-block { margin-bottom: 20px; }
    .fp-block-title {
      font-size: 15px; font-weight: 700; color: #e6edf3;
      padding: 10px 14px; border-radius: 8px 8px 0 0;
      background: rgba(30, 35, 42, 0.9);
      border-left: 4px solid;
    }
    .fp-space .fp-block-title { border-left-color: #ff4444; color: #ff8888; }
    .fp-midcore .fp-block-title { border-left-color: #58a6ff; color: #79b8ff; }
    .fp-block-sub { color: #8b949e; font-size: 12px; font-weight: 400; margin-left: 10px; }
    table.fp-table {
      width: 100%; background: rgba(22, 27, 34, 0.7);
      border-radius: 0 0 8px 8px; border-collapse: separate;
      border-spacing: 0; overflow: hidden;
    }
    table.fp-table th, table.fp-table td {
      padding: 10px 14px; border-bottom: 1px solid rgba(48, 54, 61, 0.6);
      text-align: left; font-size: 13px; vertical-align: top;
    }
    table.fp-table th {
      background: rgba(30, 35, 42, 0.5); color: #8b949e;
      font-size: 11px; font-weight: 600; text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    table.fp-table tbody tr:hover { background: rgba(88, 166, 255, 0.05); }
    table.fp-table tbody tr:last-child td { border-bottom: none; }
    .fp-name { width: 100px; color: #ffcc00; }
    .fp-plate { width: 130px; color: #79b8ff; font-size: 12px; }
    .fp-entry { color: #c9d1d9; line-height: 1.55; }
    .fp-stop { width: 200px; color: #ff8888; font-size: 12px; }
    .fp-cat { width: 210px; }
    .fp-cat-tag { display: inline-block; font-size: 10.5px; font-weight: 700;
                  color: #0d1117; background: #d29922; padding: 1px 7px;
                  border-radius: 4px; margin-bottom: 3px; }
    .fp-cat-text { color: #c9d1d9; font-size: 11.5px; line-height: 1.45; }

    footer {
      margin-top: 40px; padding-top: 20px; text-align: center;
      color: #6e7681; font-size: 12px;
      border-top: 1px solid rgba(48, 54, 61, 0.6);
    }
    @media (max-width: 640px) {
      .hero { display: none; }
      .fp-plate, .fp-stop { width: auto; }
    }
    '''

    html = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>{_esc(date_str)} 复盘决策看板 · 6 场景模型</title>
<style>{css}</style>
</head>
<body>
<div class="wrap" style="--sc:{_esc(color)};">
  <!-- 统一全功能快捷导航条 -->
  <div class="top-nav" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:20px;padding:10px 16px;background:rgba(22,27,34,0.85);border:1px solid #30363d;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25)">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <a href="../index.html" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">🏠 导航门户</a>
      <span style="color:#30363d">|</span>
      <a href="../reports/{_esc(date_str)}.html" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">📊 主线追踪大报告</a>
      <span style="color:#30363d">|</span>
      <span style="color:#58a6ff;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:4px;background:rgba(88,166,255,0.18);padding:3px 10px;border-radius:12px;border:1px solid rgba(88,166,255,0.35)">📈 决策看板 (当前)</span>
      <span style="color:#30363d">|</span>
      <a href="{_esc(diagnostics_href)}" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">🛡️ 数据与审计</a>
      <span style="color:#30363d">|</span>
      <a href="../plan/latest.html" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">⚔️ 今日复盘与明日预案</a>
    </div>
    <div style="font-size:12px;color:#8b949e">数据基准日：{_esc(date_str)}</div>
  </div>
  <div class="hero">
    <div class="left">
      <h1>{_esc(scene)}</h1>
      <div class="sub">{_esc(level)}</div>
      <div class="date">报告日期 {_esc(date_str)}</div>
    </div>
    <div class="hero-desc">{_esc(desc)}</div>
  </div>

  {headline_html}

  {today_three_html}

  {compact_market_facts_html}

  {action_plan_html}

  <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">{scenario_block}</div>

  <details class="evidence" open>
    <summary>数据佐证 · 盘面因子明细 与 历史同型样本</summary>
    <div class="evidence-body">
      {kpi_html}
      <div class="section-title">场景判定 · 三因子交叉</div>
      <table class="factor">
        <thead><tr><th>因子</th><th>当前读数</th><th>是否达标</th><th>辅助说明</th></tr></thead>
        <tbody>{factor_rows}</tbody>
      </table>
      <div class="section-title">历史同型样本 (T+1/T+2/T+3 走势对照)</div>
      <table class="history">
        <thead><tr>
          <th>日期</th><th>空间板</th><th>涨停</th><th>梯队分</th>
          <th>T+1</th><th>T+2</th><th>T+3</th><th>结局</th>
        </tr></thead>
        <tbody>{hist_rows}</tbody>
      </table>
    </div>
  </details>

  {diagnostics_entry_html}

  <footer>
    连板情绪分析 · 6 场景数据驱动模型 · 每日自动跑批生成
    <br>{footer_note}
  </footer>
</div>
</body>
</html>'''
    return sanitize_html_for_policy(html, mode)


def save_dashboard(ctx: dict, output_path: str) -> str:
    """把 ctx 渲染成 HTML 并写盘, 返回文件路径."""
    html = generate_dashboard_html(ctx)
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(html)
    return output_path


def generate_dashboard_section(ctx: dict) -> str:
    """把看板渲染为可内嵌进主报告顶部的 HTML section (含独立作用域 CSS).

    所有 class 加 `dbd-` 前缀 (dashboard-embedded 缩写), 避免与主报告的
    .card / .hero / .grid 等类名冲突. 返回一段可以直接插入主报告 body 的
    片段 (含 <style>...</style> + <section class="dbd-wrap">...</section>).
    """
    ctx = _refresh_scoped_context(ctx)
    date_str = ctx.get('date_str') or datetime.now().strftime('%Y-%m-%d')
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else build_market_state(ctx.get('data_quality'))
    policy = _publication_policy(ctx)
    mode = str(policy['mode'])
    blocked = bool(policy['facts_only'])
    observation_only = bool(policy['observation_only'])
    scene = ctx.get('scene', '中性震荡')
    action = ctx.get('action', '结构博弈 / 主线为纲')
    level = ctx.get('level', '中性')
    color = ctx.get('color', '#d29922')
    position = ctx.get('position', '5成仓位')
    win_rate = ctx.get('win_rate')
    desc = ctx.get('desc', '')
    judgement = _overall_judgement(ctx, state)
    if blocked:
        scene = '基础事实有限'
        action = '基础事实有限'
        level = '基础事实有限'
        color = '#8b949e'
        position = ''
        win_rate = None
        desc = '仅展示已确认内容。'
    elif observation_only:
        scene = judgement['title']
        action = ''
        level = 'AI综合研判' if judgement.get('source') == 'ai' else '盘面综合研判'
        color = ctx.get('color') or state.get('color') or '#d29922'
        position = ''
        win_rate = None
        desc = judgement['summary']
    else:
        desc = judgement['summary']

    curr_h = int(ctx.get('curr_h', 0) or 0)
    prev_h = int(ctx.get('prev_h', 0) or 0)
    pressure_5d = int(ctx.get('pressure_5d', 0) or 0)
    zt = int(ctx.get('zt', 0) or 0)
    dt = int(ctx.get('dt', 0) or 0)
    breadth = ctx.get('breadth_ratio', ctx.get('ad_ratio'))
    ad_ratio = ctx.get('advance_decline_ratio')
    breadth_str = _ratio_text(breadth)
    ad_str = _ratio_text(ad_ratio)
    ladder = ctx.get('ladder')
    h3 = ctx.get('h3', 0)
    h4 = ctx.get('h4', 0)
    h5 = ctx.get('h5', 0)
    h6p = ctx.get('h6p', 0)
    zt_prev = int(ctx.get('zt_prev', 0) or 0)
    zt_boom = (zt / zt_prev) if zt_prev > 0 else None
    focus_df = ctx.get('focus_df') if policy['allow_focus_pool'] else None
    # observation/facts_only 不接收主流程新拉取的催化；
    # 若调用方传入已有催化，仍显示其可追溯状态。
    focus_catalysts = ctx.get('focus_catalysts') or {}

    ladder_metrics = _ladder_view(ctx, curr_h, h3, h4, h5, h6p)
    h3 = ladder_metrics.get('h3', h3)
    h4 = ladder_metrics.get('h4', h4)
    h5 = ladder_metrics.get('h5', h5)
    h6p = ladder_metrics.get('h6p', h6p)
    ladder = ladder_metrics.get('ladder', ladder)
    scenarios = _prepare_scenarios(
        ctx, curr_h, prev_h, focus_df,
        breadth_ratio=breadth, zt=zt, dt=dt, pressure_5d=pressure_5d,
        ladder=ladder, h5=h5,
    )
    scenarios = _sanitize_scenarios_for_publication(scenarios, mode)

    # 因子交叉表
    ap_ad_ok = '✅ 达标' if isinstance(breadth, (int, float)) and breadth > 0.65 else (
        '⚠️ 中档' if isinstance(breadth, (int, float)) and breadth >= 0.5 else '❌ 未达')
    ap_ladder_ok = '✅ 达标' if isinstance(ladder, (int, float)) and ladder >= 12 else '❌ 未达'
    breakout_ok = '✅ 达标' if curr_h > pressure_5d else '❌ 未达'

    def _fr(name, value, ok, hint):
        icon_class = {'✅': 'dbd-check-ok', '❌': 'dbd-check-fail',
                      '❓': 'dbd-check-warn', '⚠️': 'dbd-check-warn'}.get(
            ok[:1] if ok else '', 'dbd-check-warn')
        return (f'<tr><td>{_esc(name)}</td><td><b>{_esc(value)}</b></td>'
                f'<td><span class="{icon_class}">{_esc(ok)}</span></td>'
                f'<td>{_esc(hint)}</td></tr>')

    factor_rows = ''.join([
        _fr('① 空间板突破 5 日压力',
            f'{curr_h}板 vs 前压力 {pressure_5d}板', breakout_ok,
            f'昨断 {curr_h - prev_h:+d} 板'),
        _fr('② 上涨占比 > 0.65 (A+ 门槛)',
            breadth_str, ap_ad_ok,
            f'涨停 {zt}, 跌停 {dt} · 涨跌比 {ad_str}'),
        _fr('③ 梯队分 ≥ 12 (A+ 门槛)',
            f'{ladder}分' if ladder is not None else '—', ap_ladder_ok,
            f'3板 {h3} / 4板 {h4} / 5板 {h5} / 6+板 {h6p}'),
    ])

    base_scen = _mark_base_scenario(scenarios)

    def _sc(s):
        items = ''.join(f'<li>{_esc(x)}</li>' for x in s.get('items', []))
        kind = s.get('kind', 'moderate')
        base_cls = ' dbd-scen-base' if s.get('is_base') else ''
        base_badge = '<span class="dbd-scen-base-badge">先验参考</span>' if s.get('is_base') else ''
        compact_public = bool(s.get('compact_public'))
        hide_stat = bool(s.get('hide_stat')) or compact_public
        stat_text = '' if hide_stat else _scenario_stat_text(s)
        stat_html = f'<div class="dbd-scen-stat">{_esc(stat_text)}</div>' if stat_text else ''
        items_html = '' if not items else f'<ul>{items}</ul>'
        return (f'<div class="dbd-scen dbd-{kind}{base_cls}">'
                f'<div class="dbd-scen-head"><span class="dbd-scen-name">{_esc(s.get("name", ""))}{base_badge}</span>'
                f'<span class="dbd-scen-prob">{_esc(s.get("prob", ""))}</span></div>'
                f'{stat_html}'
                f'{items_html}'
                f'<div class="dbd-scen-pos">{_esc(s.get("pos", ""))}</div>'
                f'</div>')

    scen_cards = ''.join(_sc(s) for s in scenarios)

    # 内嵌简版 focus 表 (与独立看板同源, class 加 dbd- 前缀避免冲突)
    def _cat_cell_inline(name):
        """催化列 <td> (dbd- 前缀版): tag + 简短 text; 无数据显示 —"""
        if not focus_catalysts:
            return '<td class="dbd-fp-cat">—</td>'
        item = focus_catalysts.get(name) or {}
        cat = item.get('catalyst') if isinstance(item, dict) else None
        if not cat:
            return '<td class="dbd-fp-cat" style="color:#6e7681;">无近期催化</td>'
        cat = normalize_catalyst(cat)
        body = _esc(cat['text']) or _esc(cat['tag'])
        url = cat['url']
        if url:
            body = (f'<a href="{_esc(url)}" target="_blank" rel="noopener" '
                    f'style="color:inherit;text-decoration:underline dotted;">{body}</a>')
        return (f'<td class="dbd-fp-cat"><span class="dbd-fp-cat-tag">{_esc(cat["tag"])}</span>'
                f'<div class="dbd-fp-cat-text">{body}</div></td>')

    focus_rows_inline = ''
    if policy['facts_only']:
        focus_rows_inline = '<div class="dbd-fp-empty" style="color:#d29922;padding:10px 2px;">股票池未发布（数据阻断）</div>'
    try:
        if policy['allow_focus_pool'] and focus_df is not None and hasattr(focus_df, 'empty') and not focus_df.empty:
            _rows = []
            for _, r in focus_df.iterrows():
                _name = str(r.get("股票", ""))
                _rows.append(
                    f'<tr>'
                    f'<td class="dbd-fp-name">{_esc(_name)}</td>'
                    f'<td class="dbd-fp-plate">{_esc(_clean_plate(str(r.get("板块", ""))) or "—")}</td>'
                    f'<td class="dbd-fp-pool">{_esc(r.get("策略池", ""))}</td>'
                    f'{_cat_cell_inline(_name)}'
                    f'<td class="dbd-fp-entry">{_esc(r.get("入场条件", ""))}</td>'
                    f'<td class="dbd-fp-stop">{_esc(r.get("防守位", ""))}</td>'
                    f'</tr>'
                )
            focus_rows_inline = (
                '<div class="dbd-fp-list-label">' + ('观察名单（非推荐） · 条件触发' if observation_only else '股票池') + '</div>'
                '<table class="dbd-fp-table"><thead><tr>'
                '<th>标的</th><th>板块</th><th>策略池</th><th>近期催化</th><th>入场条件</th><th>防守位</th>'
                '</tr></thead><tbody>' + ''.join(_rows) + '</tbody></table>'
            )
    except Exception:
        pass
    if not focus_rows_inline and focus_catalysts:
        focus_rows_inline = '<div class="dbd-fp-empty" style="color:#6e7681;padding:10px 2px;">暂无核心股票池 · 无近期催化</div>'

    action_plan = _build_action_plan(ctx, judgement)
    today_decision = build_today_decision(ctx, action_plan)
    action_plan = today_decision['action_plan']
    today_three_html = '' if blocked else _today_three_html(ctx, action_plan, prefix='dbd-', decision=today_decision)
    action_plan_html = '' if blocked else _action_plan_html(action_plan, prefix='dbd-')
    compact_market_facts_html = _compact_market_facts_html(ctx, prefix='dbd-')
    diagnostics_href = str(ctx.get('diagnostics_href') or '数据问题与决策审计_最新.html')
    diagnostics_entry_html = _diagnostics_entry_html(ctx, href=diagnostics_href, prefix='dbd-')
    historical_outcomes_only = _historical_outcomes_only(ctx)
    if historical_outcomes_only:
        scenario_heading = '当前策略 · 历史结果对照'
        scenario_sub = '历史结果率仅作研究参考'
    elif policy['observation_only']:
        scenario_heading = '明日验证路径'
        scenario_sub = '按条件确认强弱变化'
    else:
        scenario_heading, scenario_sub = '明日 T+1 · 条件场景树', '按竞价、9:35、10:00 与午后触发逐步验证'
    scenario_block = (
        f'<div class="dbd-section-title">{_esc(scenario_heading)}'
        f'<span class="dbd-st-sub">{_esc(scenario_sub)}</span></div>'
        f'<div class="dbd-tree">{scen_cards}</div>'
    )
    if observation_only and not (
        isinstance(ctx.get('scenario_plans'), list) and ctx.get('scenario_plans')
    ):
        scenario_block = ''
    wr_color = _win_rate_color(win_rate)
    wr_str = f'{win_rate * 100:.0f}%' if isinstance(win_rate, (int, float)) else '—'
    wr_evidence = _win_rate_stat_text(ctx, win_rate)
    boom_str = f'×{zt_boom:.2f}' if zt_boom else '—'

    # 重点提炼带 + 情绪温度计 (与独立看板同源, dbd- 前缀)
    senti_score, senti_label, senti_color = _sentiment_score(
        breadth, curr_h, pressure_5d, zt, dt, zt_prev)
    if blocked:
        senti_score, senti_label, senti_color = 50, '数据未就位 · 不下结论', '#8b949e'
    _sp = _split_focus_pool(focus_df).get('space', [])
    top_pick = _fmt_stock(_sp[0]) if _sp else ''
    base_name = _esc(base_scen.get('name', '')) if base_scen else '—'
    base_prob = _esc(base_scen.get('prob', '')) if base_scen else ''
    base_pos = _esc(base_scen.get('pos', '')) if base_scen else _esc(position)
    base_first = _esc(base_scen['items'][0]) if (base_scen and base_scen.get('items')) else _esc(action)
    pick_html = f' — <span class="dbd-pk">首选 {_esc(top_pick)}</span>' if top_pick and policy['decision_ready'] else ''
    if policy['facts_only']:
        headline_label, headline_value, headline_sub = '盘面事实', '基础事实有限', '仅展示已确认内容'
    elif historical_outcomes_only:
        headline_label, headline_value, headline_sub = '重点 · 当前策略', base_name, '历史结果率仅作研究参考'
    elif policy['observation_only']:
        headline_label, headline_value, headline_sub = '盘面判断', _esc(scene), _esc(judgement['condition'])
    else:
        headline_label, headline_value, headline_sub = f'重点 · 明日基准情形 {base_prob}', base_name, f'{base_first} · 建议仓位 {base_pos}'
    if not policy['facts_only']:
        headline_label, headline_value, headline_sub = _format_headline_conclusion(
            today_decision, scene, judgement,
        )
    pick_html = ''  # Candidate priorities are displayed only in the canonical plan cards.
    _leader = ctx.get('leader') or {}
    leader_tag = ''
    if _leader.get('signal') and not policy['facts_only']:
        _lh = _leader.get('headline') or ''
        leader_tag = (f'<div class="dbd-hsub">🏔️ 高标 · {_esc(_leader.get("signal"))}'
                      f'{(" — " + _esc(_lh)) if _lh else ""}</div>')
    # 长期趋势层: 趋势定仓位上限, 情绪定进攻节奏 (优先级写死, 不让两条结论并列打脸)
    _trend = ctx.get('trend') or {}
    trend_tag = ''
    if _trend.get('label') and not policy['facts_only']:
        _tn = f' · 贴近{_trend["near"]}档阈值' if _trend.get('near') else ''
        _tc = _trend.get('cap') or ''
        trend_tag = (f'<div class="dbd-hsub">🧭 长期趋势 · {_esc(_trend.get("label"))}档'
                     f'{_esc(_tn)} · 仓位上限 {_esc(_tc)}</div>')
    headline_html = f'''
    <div class="dbd-headline">
      <div class="dbd-hbox dbd-hbox-primary">
        <div class="dbd-hlbl">{headline_label}</div>
        <div class="dbd-hbig">{headline_value}{pick_html}</div>
        <div class="dbd-hsub">{headline_sub}</div>
        {trend_tag}
        {leader_tag}
      </div>
      <div class="dbd-hbox dbd-gauge-wrap">
        <div class="dbd-hlbl">盘面情绪温度</div>
        <div class="dbd-gauge-score" style="color:{senti_color};">{senti_score}</div>
        <div class="dbd-gauge-track"><div class="dbd-gauge-pin" style="left:{senti_score}%;"></div></div>
        <div class="dbd-gauge-legend"><span>冰点</span><span>中性</span><span>亢奋</span></div>
        <div class="dbd-gauge-mood" style="color:{senti_color};">{senti_label}</div>
      </div>
    </div>'''

    # 数据门禁提示统一收敛到顶部折叠卡；非决策模式不在正文重复输出。
    playbook_html = ''  # No independent instruction channel outside readiness.

    kpi_html = f'''
    <div class="dbd-grid">
      <div class="dbd-card"><h4>空间板</h4><div class="dbd-kpi dbd-red">{curr_h}板</div>
        <div class="dbd-hint">5日压力 {pressure_5d}板 · 昨 {prev_h}板 ({curr_h - prev_h:+d})</div></div>
      <div class="dbd-card"><h4>涨停家数</h4><div class="dbd-kpi dbd-red">{zt}</div>
        <div class="dbd-hint">昨日 {zt_prev} · {boom_str}</div></div>
      <div class="dbd-card"><h4>跌停家数</h4><div class="dbd-kpi dbd-green">{dt}</div>
        <div class="dbd-hint">阈值 &gt; 15 转防守</div></div>
      <div class="dbd-card"><h4>上涨占比</h4><div class="dbd-kpi dbd-yellow">{breadth_str}</div>
        <div class="dbd-hint">上涨 {ctx.get('up', '—')} / 下跌 {ctx.get('down', '—')} · A+ 门槛 &gt; 0.65</div></div>
      <div class="dbd-card"><h4>涨跌比</h4><div class="dbd-kpi dbd-yellow">{ad_str}</div>
        <div class="dbd-hint">上涨家数 ÷ 下跌家数</div></div>
      <div class="dbd-card"><h4>梯队分</h4><div class="dbd-kpi dbd-blue">{_fmt(ladder)}</div>
        <div class="dbd-hint">h3×1 + h4×2 + h5×3 + h6+×4</div></div>
      <div class="dbd-card"><h4>{_esc(ladder_metrics.get('progression_label', '突破昨日最高高度占比'))}</h4>
        <div class="dbd-kpi dbd-blue">{_esc(ladder_metrics.get('progression_text', '样本不足'))}</div>
        <div class="dbd-hint">分子：突破昨日最高板的个股数 · 分母：今日有效梯队个股数</div></div>
      <div class="dbd-card"><h4>高度断层</h4><div class="dbd-kpi" style="color:{'#ff4444' if ladder_metrics.get('gap_risk') else '#3fb950'};">{_esc(ladder_metrics.get('gap_text', '无明显断层'))}</div>
        <div class="dbd-hint">风险等级：{_esc(ladder_metrics.get('gap_risk_label', '低'))} · 最高 {ladder_metrics.get('height', curr_h)}板</div></div>
      <div class="dbd-card"><h4>同型历史命中率 (T+3)</h4><div class="dbd-kpi" style="color:{wr_color};">{wr_str if wr_str != '—' else '样本不足'}</div>
        <div class="dbd-hint">{_esc(wr_evidence)} · {_esc(level)}</div></div>
    </div>'''

    css = f'''
    <style>
    .dbd-wrap {{ --dbd-sc: {color}; font-family: inherit; margin: 24px 0 32px; }}
    .dbd-headline {{ display: grid; grid-template-columns: 1.4fr 1fr; gap: 14px; margin-bottom: 18px; }}
    .dbd-hbox {{ background: rgba(22,27,34,0.7); border: 1px solid rgba(48,54,61,0.8);
      border-radius: 12px; padding: 16px 18px; }}
    .dbd-hbox-primary {{ border-color: var(--dbd-sc);
      background: linear-gradient(135deg, color-mix(in srgb, var(--dbd-sc) 14%, transparent), transparent); }}
    .dbd-hlbl {{ font-size: 11px; color: #8b949e; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }}
    .dbd-hbig {{ font-size: 18px; font-weight: 800; color: #fff; line-height: 1.35; }}
    .dbd-hbig .dbd-pk {{ color: var(--dbd-sc); }}
    .dbd-hsub {{ color: #c9d1d9; font-size: 12.5px; margin-top: 7px; line-height: 1.5; }}
    .dbd-gauge-wrap {{ text-align: center; }}
    .dbd-gauge-score {{ font-size: 26px; font-weight: 800; }}
    .dbd-gauge-track {{ position: relative; height: 11px; border-radius: 6px; margin: 12px 0 5px;
      background: linear-gradient(90deg, #ff4444 0%, #d29922 45%, #3fb950 100%); }}
    .dbd-gauge-pin {{ position: absolute; top: -5px; width: 4px; height: 21px; background: #fff;
      border-radius: 2px; box-shadow: 0 0 6px rgba(255,255,255,0.7); transform: translateX(-2px); }}
    .dbd-gauge-legend {{ display: flex; justify-content: space-between; color: #6e7681; font-size: 10px; margin-top: 2px; }}
    .dbd-gauge-mood {{ font-size: 12px; margin-top: 5px; font-weight: 700; }}
    .dbd-scen.dbd-base {{ box-shadow: 0 0 0 1px currentColor, 0 0 22px color-mix(in srgb, var(--dbd-sc) 26%, transparent); }}
    .dbd-base-badge {{ display: inline-block; font-size: 9.5px; font-weight: 700; background: var(--dbd-sc);
      color: #0d1117; padding: 1px 6px; border-radius: 4px; margin-left: 6px; vertical-align: middle; }}
    details.dbd-evidence {{ margin: 18px 0 8px; border: 1px solid rgba(48,54,61,0.6);
      border-radius: 12px; background: rgba(22,27,34,0.4); overflow: hidden; }}
    details.dbd-evidence > summary {{ cursor: pointer; padding: 12px 16px; list-style: none;
      font-size: 13px; font-weight: 700; color: #8b949e; user-select: none; }}
    details.dbd-evidence > summary::-webkit-details-marker {{ display: none; }}
    details.dbd-evidence > summary::before {{ content: '▸ '; color: #58a6ff; }}
    details.dbd-evidence[open] > summary::before {{ content: '▾ '; }}
    details.dbd-evidence .dbd-evidence-body {{ padding: 0 16px 14px; }}
    .dbd-playbook {{ margin-bottom: 18px; border: 1px solid rgba(48,54,61,0.8);
      border-radius: 12px; background: rgba(22,27,34,0.55); padding: 14px 16px; }}
    .dbd-pb-title {{ font-size: 13px; font-weight: 700; color: #ffcc00; margin-bottom: 10px;
      border-left: 3px solid #ffcc00; padding-left: 8px; }}
    .dbd-pb-sub {{ font-size: 11px; font-weight: 400; color: #8b949e; margin-left: 8px; }}
    .dbd-pb-cmd {{ display: flex; align-items: flex-start; gap: 9px; padding: 8px 11px;
      margin-bottom: 6px; border-radius: 8px; border-left: 3px solid #6e7681;
      background: rgba(13,17,23,0.5); font-size: 12.5px; line-height: 1.5; color: #c9d1d9; }}
    .dbd-pb-cmd:last-child {{ margin-bottom: 0; }}
    .dbd-pb-icon {{ flex-shrink: 0; font-size: 14px; }}
    .dbd-pb-hot {{ border-left-color: #ff4444; background: rgba(255,68,68,0.09); }}
    .dbd-pb-cold {{ border-left-color: #58a6ff; background: rgba(88,166,255,0.09); }}
    .dbd-pb-warn {{ border-left-color: #ff8800; background: rgba(255,136,0,0.09); }}
    .dbd-pb-ok {{ border-left-color: #3fb950; background: rgba(63,185,80,0.09); }}
    .dbd-pb-neutral {{ border-left-color: #6e7681; }}
    @media (max-width: 640px) {{ .dbd-headline {{ grid-template-columns: 1fr; }} }}
    .dbd-hero {{
      background: linear-gradient(135deg, color-mix(in srgb, var(--dbd-sc) 20%, transparent),
                                       color-mix(in srgb, var(--dbd-sc) 8%, transparent));
      border: 2px solid var(--dbd-sc); border-radius: 14px;
      padding: 20px 24px; margin-bottom: 16px;
      display: flex; align-items: center; justify-content: space-between;
      gap: 20px; flex-wrap: wrap;
      box-shadow: 0 0 30px color-mix(in srgb, var(--dbd-sc) 22%, transparent);
    }}
    .dbd-hero .dbd-left h2 {{ font-size: 22px; font-weight: 800; color: var(--dbd-sc); margin-bottom: 4px; }}
    .dbd-hero .dbd-left .dbd-sub {{ color: #c9d1d9; font-size: 13px; }}
    .dbd-hero .dbd-right {{
      text-align: right;
      background: color-mix(in srgb, var(--dbd-sc) 22%, transparent);
      padding: 12px 20px; border-radius: 10px; border: 1px solid var(--dbd-sc);
    }}
    .dbd-hero .dbd-pos-label {{ color: color-mix(in srgb, var(--dbd-sc) 70%, #ffffff);
                                 font-size: 12px; margin-bottom: 4px; }}
    .dbd-hero .dbd-pos-value {{ font-size: 22px; font-weight: 800; color: #fff; }}
    .dbd-hero .dbd-win {{ color: #ffcc00; font-size: 12px; margin-top: 4px; }}
    .dbd-desc {{
      grid-column: 1 / -1; color: #c9d1d9; font-size: 13px;
      padding-top: 10px; margin-top: 10px;
      border-top: 1px solid color-mix(in srgb, var(--dbd-sc) 35%, transparent);
      width: 100%;
    }}
    .dbd-grid {{
      display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: 12px; margin-bottom: 18px;
    }}
    .dbd-card {{
      background: rgba(22, 27, 34, 0.7);
      border: 1px solid rgba(48, 54, 61, 0.8);
      border-radius: 10px; padding: 14px 16px;
    }}
    .dbd-card h4 {{
      font-size: 12px; color: #d29922; margin-bottom: 6px; font-weight: 600;
      border-left: 3px solid #d29922; padding-left: 8px;
    }}
    .dbd-kpi {{ font-size: 22px; font-weight: 800; color: #fff; }}
    .dbd-kpi.dbd-green {{ color: #3fb950; }}
    .dbd-kpi.dbd-red {{ color: #ff4444; }}
    .dbd-kpi.dbd-yellow {{ color: #ffcc00; }}
    .dbd-kpi.dbd-blue {{ color: #58a6ff; }}
    .dbd-hint {{ color: #8b949e; font-size: 11px; margin-top: 3px; }}
    .dbd-section-title {{
      font-size: 15px; font-weight: 700; color: #ffcc00;
      margin: 20px 0 10px; padding-left: 9px;
      border-left: 3px solid #ffcc00;
    }}
    .dbd-st-sub {{ font-size: 11px; font-weight: 400; color: #8b949e; margin-left: 8px; }}
    .dbd-factor {{
      width: 100%; background: rgba(22, 27, 34, 0.7);
      border-radius: 10px; border-collapse: separate; border-spacing: 0;
      overflow: hidden; margin-bottom: 8px;
    }}
    .dbd-factor th, .dbd-factor td {{
      padding: 10px 12px; border-bottom: 1px solid rgba(48, 54, 61, 0.6);
      text-align: left; font-size: 13px;
    }}
    .dbd-factor th {{
      background: rgba(30, 35, 42, 0.9); color: #8b949e;
      font-size: 11px; font-weight: 600; text-transform: uppercase;
    }}
    .dbd-check-ok {{ color: #3fb950; font-weight: 700; }}
    .dbd-check-fail {{ color: #ff4444; font-weight: 700; }}
    .dbd-check-warn {{ color: #ffcc00; font-weight: 700; }}
    .dbd-tree {{
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 12px;
    }}
    .dbd-scen {{
      background: rgba(22, 27, 34, 0.75);
      border: 2px solid; border-radius: 10px; padding: 14px 16px;
    }}
    .dbd-scen-head {{
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 8px;
    }}
    .dbd-scen-name {{ font-size: 14px; font-weight: 700; }}
    .dbd-scen-prob {{ font-size: 11px; color: #8b949e; }}
    .dbd-scen-stat {{ margin: -3px 0 6px; color: #8b949e; font-size: 10px; line-height: 1.4; }}
    .dbd-scen ul {{ margin-left: 16px; font-size: 12px; color: #e6edf3; line-height: 1.6; }}
    .dbd-scen-pos {{
      margin-top: 8px; padding: 5px 9px; border-radius: 5px;
      font-size: 12px; font-weight: 700; display: inline-block;
    }}
    .dbd-attack {{ border-color: #ff4444; }}
    .dbd-attack .dbd-scen-name, .dbd-attack .dbd-scen-pos {{ color: #ff4444; }}
    .dbd-attack .dbd-scen-pos {{ background: rgba(255, 68, 68, 0.15); }}
    .dbd-moderate {{ border-color: #d29922; }}
    .dbd-moderate .dbd-scen-name, .dbd-moderate .dbd-scen-pos {{ color: #d29922; }}
    .dbd-moderate .dbd-scen-pos {{ background: rgba(210, 153, 34, 0.15); }}
    .dbd-defense {{ border-color: #58a6ff; }}
    .dbd-defense .dbd-scen-name, .dbd-defense .dbd-scen-pos {{ color: #58a6ff; }}
    .dbd-defense .dbd-scen-pos {{ background: rgba(88, 166, 255, 0.15); }}
    .dbd-critical {{ border-color: #ff8800; }}
    .dbd-critical .dbd-scen-name, .dbd-critical .dbd-scen-pos {{ color: #ff8800; }}
    .dbd-critical .dbd-scen-pos {{ background: rgba(255, 136, 0, 0.15); }}
    .dbd-full-link {{
      display: inline-block; margin-top: 10px; padding: 6px 14px;
      background: #161b22; color: #58a6ff; text-decoration: none;
      border: 1px solid #30363d; border-radius: 6px; font-size: 12px;
    }}
    .dbd-full-link:hover {{ border-color: #58a6ff; }}
    .dbd-fp-table {{
      width: 100%; background: rgba(22, 27, 34, 0.7);
      border-radius: 10px; border-collapse: separate; border-spacing: 0;
      overflow: hidden; margin-bottom: 8px;
    }}
    .dbd-fp-table th, .dbd-fp-table td {{
      padding: 10px 12px; border-bottom: 1px solid rgba(48, 54, 61, 0.6);
      text-align: left; font-size: 12.5px; vertical-align: top;
    }}
    .dbd-fp-table th {{
      background: rgba(30, 35, 42, 0.9); color: #8b949e;
      font-size: 11px; font-weight: 600; text-transform: uppercase;
    }}
    .dbd-fp-table tbody tr:last-child td {{ border-bottom: none; }}
    .dbd-fp-name {{ width: 100px; color: #ffcc00; font-weight: 700; }}
    .dbd-fp-plate {{ width: 130px; color: #79b8ff; font-size: 11.5px; }}
    .dbd-fp-pool {{ width: 130px; color: #d29922; font-size: 11.5px; }}
    .dbd-fp-entry {{ color: #c9d1d9; line-height: 1.55; }}
    .dbd-fp-stop {{ width: 180px; color: #ff8888; font-size: 11.5px; }}
    .dbd-fp-cat {{ width: 200px; font-size: 11.5px; }}
    .dbd-fp-cat-tag {{ display: inline-block; color: #3fb950; font-weight: 700;
      background: rgba(63,185,80,0.12); padding: 1px 6px; border-radius: 4px; }}
    .dbd-fp-cat-text {{ color: #c9d1d9; margin-top: 3px; line-height: 1.5; }}
    @media (max-width: 640px) {{
      .dbd-hero {{ display: none; }}
      .dashboard-header .subtitle {{ display: none !important; }}
      .dashboard-header h1 {{ font-size: 26px !important; }}
      .dashboard-header h1 small {{ display: none !important; }}
    }}
    </style>'''

    html = f'''{css}
<section class="dbd-wrap">
  <div class="dbd-hero">
    <div class="dbd-left">
      <h2>今日决策看板 · {_esc(scene)}</h2>
      <div class="dbd-sub">{_esc(level)} · 报告日期 {_esc(date_str)}</div>
    </div>
    <div class="dbd-desc">{_esc(desc)}</div>
  </div>

  {headline_html}

  {today_three_html}

  {compact_market_facts_html}

  {action_plan_html}

  <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">{scenario_block}</div>

  {diagnostics_entry_html}
</section>'''
    return sanitize_html_for_policy(html, mode)


@themed_report
def generate_dashboard_audit_html(ctx: dict, *, is_site_mode: bool = True) -> str:
    """Render all non-conclusion data issues, gate audits, journals, and rejected candidates on a standalone page."""
    ctx = _refresh_scoped_context(ctx)
    date_str = ctx.get('date_str') or datetime.now().strftime('%Y-%m-%d')
    state = ctx.get('market_state') if isinstance(ctx.get('market_state'), dict) else build_market_state(ctx.get('data_quality'))
    policy = _publication_policy(ctx)
    mode = str(policy['mode'])
    blocked = bool(policy['facts_only'])
    judgement = _overall_judgement(ctx, state)

    action_plan = _build_action_plan(ctx, judgement)
    today_decision = build_today_decision(ctx, action_plan)
    action_plan = today_decision['action_plan']

    quality_html = _quality_html(ctx, open_details=True)
    credibility_ctx = {**ctx, 'show_quality_diagnostics': True} if (ctx.get('data_credibility') or ctx.get('data_quality')) else ctx
    credibility_html = _data_credibility_html(credibility_ctx)
    readiness_html = render_decision_readiness(today_decision['readiness'])
    strategy_qualification_html = render_strategy_qualification(
        {**(ctx.get('data_quality') or {}), 'strategy_qualification': today_decision.get('strategy_qualification')},
        phase_confirmation=today_decision['readiness'].get('phase_confirmation'),
    )
    scenario_checkpoint_html = '' if blocked else render_scenario_checkpoint(ctx, today_decision['readiness'])
    decision_changes_html = render_decision_changes(ctx.get('decision_changes'))
    limit_event_html = render_limit_event_coverage(ctx.get('limit_event_snapshot'))
    review_closure_html = _review_closure_html(ctx)
    trade_plan_review_html = _trade_plan_review_html(ctx)
    constraints_html = '' if blocked else _render_execution_constraints_html(action_plan)
    candidate_audit_html = '' if blocked else _render_candidate_audit_html(action_plan)

    if is_site_mode:
        nav_home = '../index.html'
        nav_main = f'../reports/{_esc(date_str)}.html'
        nav_dash = f'../dashboards/{_esc(date_str)}.html'
        nav_plan = '../plan/latest.html'
    else:
        nav_home = '本地导航入口.html'
        nav_main = '主线强度追踪.html'
        nav_dash = 'site/dashboards/latest.html'
        nav_plan = '今日复盘与明日预案_最新.html'

    css = '''
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      background: #0d1117; color: #e6edf3;
      font-family: 'Microsoft YaHei', 'PingFang SC', -apple-system, sans-serif;
      padding: 24px; line-height: 1.6; min-height: 100vh;
    }
    .wrap { max-width: 1180px; margin: 0 auto; }
    .audit-header { margin: 12px 0 24px; padding-bottom: 18px; border-bottom: 1px solid #30363d; }
    .audit-header h1 { font-size: 26px; font-weight: 800; color: #f0f6fc; margin-bottom: 6px; }
    .audit-header p { color: #8b949e; font-size: 13px; }
    .audit-section { margin-top: 26px; }
    .audit-section-title {
      font-size: 16px; font-weight: 700; color: #f0f6fc;
      margin-bottom: 12px; padding-left: 10px; border-left: 3px solid #58a6ff;
    }
    .quality-card {
      margin: 10px 0 14px; padding: 12px 16px; border: 1px solid #30363d;
      border-radius: 8px; background: #161b22;
    }
    .quality-summary { display: flex; align-items: center; justify-content: space-between; cursor: pointer; font-weight: 700; font-size: 13px; }
    .quality-summary-status { color: #d29922; font-size: 12px; }
    .quality-note, .quality-hint { color: #8b949e; font-size: 12px; margin-top: 6px; }
    .quality-metrics {
      margin: 12px 0; padding: 14px 16px; border: 1px solid #30363d;
      border-radius: 8px; background: #161b22; font-size: 12px;
    }
    .metric-title { font-size: 13px; font-weight: 700; color: #f0f6fc; margin-bottom: 8px; }
    .metric-grid { display: flex; flex-wrap: wrap; gap: 8px 18px; color: #c9d1d9; }
    .metric-note { color: #8b949e; margin-top: 8px; line-height: 1.5; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; font-variant-numeric: tabular-nums; }
    th, td { padding: 9px 10px; border-bottom: 1px solid #21262d; text-align: left; }
    th { color: #8b949e; background: #1c232d; font-weight: 600; }
    footer {
      margin-top: 40px; padding-top: 18px; text-align: center;
      color: #6e7681; font-size: 12px; border-top: 1px solid #30363d;
    }
    '''

    section_1 = '\n'.join(x for x in (quality_html, credibility_html) if x)
    section_2 = '\n'.join(x for x in (readiness_html, strategy_qualification_html, limit_event_html) if x)
    section_3 = '\n'.join(x for x in (scenario_checkpoint_html, decision_changes_html, review_closure_html, trade_plan_review_html) if x)
    section_4 = '\n'.join(x for x in (constraints_html, candidate_audit_html) if x)

    html = f'''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="report-date" content="{_esc(date_str)}">
<title>{_esc(date_str)} 数据问题与决策审计</title>
<style>{css}</style>
</head>
<body>
<div class="wrap">
  <div class="top-nav" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:20px;padding:10px 16px;background:rgba(22,27,34,0.85);border:1px solid #30363d;border-radius:8px;box-shadow:0 4px 14px rgba(0,0,0,0.25)">
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <a href="{nav_home}" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">🏠 导航门户</a>
      <span style="color:#30363d">|</span>
      <a href="{nav_main}" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">📊 主线追踪大报告</a>
      <span style="color:#30363d">|</span>
      <a href="{nav_dash}" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">📈 决策看板</a>
      <span style="color:#30363d">|</span>
      <span style="color:#58a6ff;font-size:13px;font-weight:700;display:inline-flex;align-items:center;gap:4px;background:rgba(88,166,255,0.18);padding:3px 10px;border-radius:12px;border:1px solid rgba(88,166,255,0.35)">🛡️ 数据问题与决策审计 (当前)</span>
      <span style="color:#30363d">|</span>
      <a href="{nav_plan}" style="color:#58a6ff;text-decoration:none;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px">⚔️ 今日复盘与明日预案</a>
    </div>
    <div style="font-size:12px;color:#8b949e">数据基准日：{_esc(date_str)}</div>
  </div>

  <header class="audit-header">
    <h1>数据问题与决策审计</h1>
    <p>集中展示数据质量诊断、系统门禁、策略资格、阶段校验、决策留痕与未采用候选观察池，使主看板聚焦核心结论与论据。</p>
  </header>

  {f'<section class="audit-section"><h2 class="audit-section-title">数据状态与可信度</h2>{section_1}</section>' if section_1 else ''}
  {f'<section class="audit-section"><h2 class="audit-section-title">系统数据门禁与策略资格</h2>{section_2}</section>' if section_2 else ''}
  {f'<section class="audit-section"><h2 class="audit-section-title">阶段验证、计划变更与复盘留痕</h2>{section_3}</section>' if section_3 else ''}
  {f'<section class="audit-section"><h2 class="audit-section-title">执行风控参数与未采用观察池</h2>{section_4}</section>' if section_4 else ''}

  <footer>
    量化投研决策审计页 · 报告日期 {_esc(date_str)}
  </footer>
</div>
</body>
</html>'''
    return sanitize_html_for_policy(html, mode)
