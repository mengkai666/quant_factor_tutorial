"""
AI 战法复盘与对账模块 (ai_tactics_recap.py)

利用 Google Gemini API (主力模型: gemini-4-hydrogen；支持双/多 Key 并发竞速，先出结果优先)
每日自动生成:
  1. 昨日对账 (yesterday_comparison): 结合昨日预案与今日真实行情对账评分
  2. 中军点评 (zhongjun_analysis): 容量核心中军量价承接与多头中枢研判
  3. 竞价风向标 (auction_beacons): 次日早盘 9:25 集合竞价关键阈值与盘口含义

设计铁律:
  - 客观行情与价格事实来自系统规则引擎/缓存，AI 不得捏造价格，只做逻辑推演与战法对账
  - 严格输出结构化 JSON，自动校验字段与 report_date
  - API 不可用/超时/未配置 Key 时优雅降级，报告永不报错中断
"""

from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import json
import os
import re
import sys
import threading
import time
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from paths import DATA_DIR, OUTPUT_DIR  # noqa: E402

TACTICS_RECAP_PATH = Path(DATA_DIR) / "tactics_recap.json"
TACTICS_HISTORY_PATH = Path(DATA_DIR) / "tactics_recap_history.jsonl"


def _load_dotenv() -> None:
    """加载根目录 .env 文件 (已在 .gitignore 中，绝不入库)."""
    env_path = ROOT / ".env"
    if not env_path.exists():
        return
    try:
        with open(env_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, _, val = line.partition("=")
                key = key.strip()
                val = val.strip().strip('"').strip("'")
                if key:
                    os.environ[key] = val
    except Exception as e:
        print(f"  [提示] .env 加载跳过: {e}")


_load_dotenv()

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "").strip()
GEMINI_API_KEY_2 = os.environ.get("GEMINI_API_KEY_2", "").strip()
GEMINI_API_KEYS = os.environ.get("GEMINI_API_KEYS", "").strip()
GEMINI_MODEL = os.environ.get("GEMINI_MODEL", "gemini-4-hydrogen").strip()
GEMINI_FALLBACK_MODEL = os.environ.get("GEMINI_FALLBACK_MODEL", "gemini-3-flash-preview").strip()
GEMINI_BASE_URL = os.environ.get("GEMINI_BASE_URL", "https://generativelanguage.googleapis.com").rstrip("/")
GEMINI_ENABLE = os.environ.get("GEMINI_ENABLE", "1") == "1"

# 本地 CPA (CLIProxyAPI) 网关配置：与直连 AI Studio Key 并发竞速，先出结果即采用
CPA_API_KEY = os.environ.get("CPA_API_KEY", "").strip()
CPA_BASE_URL = os.environ.get("CPA_BASE_URL", "http://127.0.0.1:8317").strip().rstrip("/")
CPA_MODEL = os.environ.get("CPA_MODEL", "gemini-4-hydrogen-xhigh").strip()
CPA_ENABLE = os.environ.get("CPA_ENABLE", "1") == "1"


def get_gemini_api_keys() -> List[str]:
    """收集去重后的有效 Google AI Studio Key 列表（兼容单 Key 与多 Key 并发竞速）."""
    raw_items: List[str] = [GEMINI_API_KEY, GEMINI_API_KEY_2]
    if GEMINI_API_KEYS:
        raw_items.extend(re.split(r"[,;\s]+", GEMINI_API_KEYS))
    keys: List[str] = []
    for item in raw_items:
        val = str(item or "").strip()
        if val and val not in keys:
            keys.append(val)
    return keys


def is_cpa_available() -> bool:
    """检查本地 CPA 通道是否已配置可用."""
    return bool(CPA_ENABLE and CPA_BASE_URL and CPA_API_KEY and CPA_MODEL)


def _resolve_cpa_model(requested_model: str | None) -> str:
    """将通用 hydrogen 模型名规范映射为 CPA 侧实际注册的可用模型 ID（默认 gemini-4-hydrogen-xhigh）."""
    req = str(requested_model or "").strip()
    if not req or req == GEMINI_MODEL or req == "gemini-4-hydrogen":
        return CPA_MODEL
    return req


_LAST_CALL_LOCK = threading.Lock()
_LAST_CALL_META: Dict[str, Any] = {}


def _set_last_call_meta(channel: str, model: str, elapsed_seconds: float) -> None:
    with _LAST_CALL_LOCK:
        _LAST_CALL_META.clear()
        _LAST_CALL_META.update({
            "channel": channel,
            "model": model,
            "elapsed_seconds": round(float(elapsed_seconds), 3),
        })


def _clear_last_call_meta() -> None:
    with _LAST_CALL_LOCK:
        _LAST_CALL_META.clear()


def get_last_gemini_call_meta() -> Dict[str, Any]:
    """返回最近一次成功命中的通道与实际模型信息."""
    with _LAST_CALL_LOCK:
        return dict(_LAST_CALL_META)


def is_gemini_available() -> bool:
    """检查 Gemini 通道是否可用 (直连 AI Studio Key 或本地 CPA 网关任一有效且启用)."""
    return bool((GEMINI_ENABLE and get_gemini_api_keys()) or is_cpa_available())


def _extract_v1beta_json(data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """从 Gemini v1beta generateContent 响应中提取非思考正文并解析为 JSON."""
    candidates = data.get("candidates") or []
    if not candidates:
        return None
    parts = (candidates[0].get("content") or {}).get("parts") or []
    texts = [
        str(p.get("text", "")).strip()
        for p in parts
        if isinstance(p, dict) and not p.get("thought") and str(p.get("text", "")).strip()
    ]
    if not texts:
        texts = [
            str(p.get("text", "")).strip()
            for p in parts
            if isinstance(p, dict) and str(p.get("text", "")).strip()
        ]
    for raw_text in reversed(texts):
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw_text, flags=re.I | re.S).strip()
        if not cleaned:
            continue
        try:
            parsed = json.loads(cleaned)
            if isinstance(parsed, dict):
                return parsed
        except ValueError:
            continue
    return None


def _invoke_v1beta_target(
    label: str,
    model_name: str,
    url: str,
    api_key: str,
    payload: Dict[str, Any],
    effective_timeout: float,
    max_retries: int,
    *,
    use_header_auth: bool = False,
) -> Optional[Dict[str, Any]]:
    """调用单个 v1beta generateContent 端点并返回解析后的 JSON 字典."""
    post_kwargs: Dict[str, Any] = {"json": payload, "timeout": effective_timeout}
    if use_header_auth:
        post_kwargs["headers"] = {"x-goog-api-key": api_key, "Content-Type": "application/json"}
        if "127.0.0.1" in url or "localhost" in url:
            post_kwargs["proxies"] = {"http": None, "https": None}

    for attempt in range(1, max_retries + 1):
        try:
            t0 = time.time()
            resp = requests.post(url, **post_kwargs)
            if resp.status_code == 200:
                parsed = _extract_v1beta_json(resp.json())
                if parsed is not None:
                    elapsed = time.time() - t0
                    _set_last_call_meta(label, model_name, elapsed)
                    print(f"  ⚡ [Gemini 引擎] 成功调用 {model_name} ({label}, 耗时 {elapsed:.2f}s)")
                    return parsed
                print(f"  [Gemini 调度] 模型 {model_name} ({label}) 响应未包含可解析 JSON，切换通道...")
                break
            elif resp.status_code in (429, 500, 503):
                if attempt < max_retries:
                    time.sleep(0.8 * attempt)
                    continue
                print(f"  [Gemini 调度] 模型 {model_name} ({label}) 状态码 {resp.status_code}，切换通道...")
                break
            else:
                safe_msg = resp.text.replace(api_key, "***")[:120]
                print(f"  [Gemini 调度] 模型 {model_name} ({label}) 状态码 {resp.status_code}: {safe_msg}")
                break
        except Exception as e:
            safe_err = str(e).replace(api_key, "***")
            is_transient = isinstance(e, (requests.exceptions.Timeout, requests.exceptions.ConnectionError))
            if is_transient and attempt < max_retries:
                time.sleep(0.8 * attempt)
                continue
            print(f"  [Gemini 调度] 模型 {model_name} ({label}) 尝试失败: {safe_err}")
            break
    return None


def _race_targets(
    targets: List[Dict[str, Any]],
    payload: Dict[str, Any],
    timeout: int,
    max_retries: int,
) -> Optional[Dict[str, Any]]:
    """并发竞速同一优先级下的一组调用目标，率先返回有效 JSON 即采用并释放慢通道."""
    if not targets:
        return None
    if len(targets) == 1:
        t = targets[0]
        return _invoke_v1beta_target(
            t["label"], t["model"], t["url"], t["api_key"], payload, timeout, max_retries,
            use_header_auth=bool(t.get("use_header_auth")),
        )

    pool = ThreadPoolExecutor(max_workers=len(targets))
    futures = [
        pool.submit(
            _invoke_v1beta_target,
            t["label"], t["model"], t["url"], t["api_key"], payload,
            timeout,
            max_retries,
            use_header_auth=bool(t.get("use_header_auth")),
        )
        for t in targets
    ]
    try:
        for future in as_completed(futures):
            try:
                parsed = future.result()
            except Exception:
                parsed = None
            if parsed is not None:
                for pending in futures:
                    if pending is not future:
                        pending.cancel()
                return parsed
    finally:
        pool.shutdown(wait=False, cancel_futures=True)
    return None


def call_gemini_json(
    prompt: str,
    system_instruction: str = "",
    model: str | None = None,
    timeout: int = 60,
    max_retries: int = 2,
) -> Optional[Dict[str, Any]]:
    """调用 Gemini 生成结构化 JSON（优先并发竞速 AI Studio gemini-4-hydrogen 与 CPA gemini-4-hydrogen-xhigh）."""
    keys = get_gemini_api_keys() if GEMINI_ENABLE else []
    cpa_ok = is_cpa_available()
    if not (keys or cpa_ok):
        return None

    _clear_last_call_meta()
    target_primary = (model or GEMINI_MODEL or "gemini-4-hydrogen").strip()

    contents = []
    if system_instruction:
        contents.append({"role": "user", "parts": [{"text": f"系统规则指令:\n{system_instruction}"}]})
        contents.append({"role": "model", "parts": [{"text": "已严格遵循系统规则与游资战法体系。请提供今日盘面数据与昨日预案。"}]})
    contents.append({"role": "user", "parts": [{"text": prompt}]})

    payload = {
        "contents": contents,
        "generationConfig": {
            "response_mime_type": "application/json",
            "temperature": 0.2,
        },
    }

    # 第 1 轮（主力高优竞速）：AI Studio 直连 Key(s) × gemini-4-hydrogen 与 CPA × gemini-4-hydrogen-xhigh 并发竞速
    primary_targets: List[Dict[str, Any]] = [
        {
            "label": f"Key#{idx}",
            "model": target_primary,
            "url": f"{GEMINI_BASE_URL}/v1beta/models/{target_primary}:generateContent?key={key}",
            "api_key": key,
            "use_header_auth": False,
        }
        for idx, key in enumerate(keys, 1)
    ]
    if cpa_ok:
        cpa_model_name = _resolve_cpa_model(model)
        primary_targets.append({
            "label": "CPA",
            "model": cpa_model_name,
            "url": f"{CPA_BASE_URL}/v1beta/models/{cpa_model_name}:generateContent",
            "api_key": CPA_API_KEY,
            "use_header_auth": True,
        })

    winner = _race_targets(primary_targets, payload, timeout, max_retries)
    if winner is not None:
        return winner

    # 第 2 轮（仅当第 1 轮 hydrogen 双通道均失败后才触发备选模型兜底）
    fallback_models: List[str] = []
    for candidate in [GEMINI_FALLBACK_MODEL, "gemini-3-flash-preview", "gemini-2.5-flash"]:
        if candidate and candidate != target_primary and candidate not in fallback_models:
            fallback_models.append(candidate)
    for m in fallback_models:
        fb_targets: List[Dict[str, Any]] = [
            {
                "label": f"Key#{idx}",
                "model": m,
                "url": f"{GEMINI_BASE_URL}/v1beta/models/{m}:generateContent?key={key}",
                "api_key": key,
                "use_header_auth": False,
            }
            for idx, key in enumerate(keys, 1)
        ]
        if cpa_ok:
            cpa_fb = "gemini-3-flash" if m == "gemini-3-flash-preview" else m
            fb_targets.append({
                "label": "CPA",
                "model": cpa_fb,
                "url": f"{CPA_BASE_URL}/v1beta/models/{cpa_fb}:generateContent",
                "api_key": CPA_API_KEY,
                "use_header_auth": True,
            })
        winner = _race_targets(fb_targets, payload, timeout, 1)
        if winner is not None:
            return winner

    return None


def get_default_market_facts_0924() -> Dict[str, Any]:
    """2026-09-24 权威盘面事实 (已通过 Eastmoney/Tencent 接口实测对账)."""
    return {
        "trade_date": "2026-09-24",
        "index_summary": {
            "shanghai": {"name": "上证指数", "close": 3888.37, "change_pct": -1.22, "amount_wan": 78361300},
            "shenzhen": {"name": "深证成指", "close": 13316.97, "change_pct": -2.34, "amount_wan": 86974436},
            "chinext": {"name": "创业板指", "close": 3288.95, "change_pct": -2.68, "amount_wan": 41194064},
            "star50": {"name": "科创50", "close": 1621.87, "change_pct": -2.35, "up_stocks": 2, "down_stocks": 48},
        },
        "breadth": {
            "up_count": 1084,
            "down_count": 4001,
            "flat_count": 125,
            "zt_count": 52,
            "dt_count": 13,
            "zt_highest": {"name": "新华文轩", "code": "601811", "height": 5},
            "zt_ladder_summary": "5板: 新华文轩(1家); 4板: 泰慕士、新华传媒、奥佳华(3家); 3板: 天威视讯(1家); 2板: 华茂股份、集泰股份、康强电子等(8家); 首板: 福建两岸融合概念批量涨停(平潭发展、海峡创新等)",
            "dt_leaders": ["超声电子 (000823, PCB跌停)", "华媒控股", "一鸣食品", "百合花", "莱宝高科"],
        },
        "focus_targets_performance": [
            {
                "code": "605058", "name": "澳弘电子", "role": "P0 PCB总龙",
                "open": 58.00, "high": 60.45, "low": 56.70, "close": 60.20, "change_pct": 2.73,
                "fact": "PCB板块大跌-4.74%背景下逆势收红+2.73%，最高冲至60.45元创历史新高，展现独立龙头韧性"
            },
            {
                "code": "111024", "name": "澳弘转债", "role": "P0 转债套利",
                "open": 211.00, "high": 215.49, "low": 168.89, "close": 201.30, "change_pct": -4.47,
                "fact": "早盘冲高215元后受正股未封板影响单边跳水破分时均线杀至168元(振幅22.6%)，尾盘回升至201元收跌-4.47%，成交22.9亿"
            },
            {
                "code": "002989", "name": "中天精装", "role": "P1 空间卡位备选",
                "open": 27.31, "high": 27.53, "low": 25.80, "close": 25.83, "change_pct": -7.62,
                "fact": "早盘竞价平淡无量，开盘短暂冲高后单边下挫大跌-7.62%，未满足爆量弱转强卡位条件"
            },
            {
                "code": "300308", "name": "中际旭创", "role": "P1 算力CPO中军",
                "open": 918.51, "high": 936.58, "low": 895.86, "close": 895.86, "change_pct": -2.89,
                "fact": "全天成交168.7亿元，随创业板指调整回踩5日线，大单承接良好但受大盘拖累破位收阴"
            },
            {
                "code": "300502", "name": "新易盛", "role": "P1 算力CPO中军",
                "open": 451.26, "high": 452.89, "low": 435.00, "close": 435.00, "change_pct": -3.59,
                "fact": "全天成交110.7亿元，跟随板块回调整理"
            },
            {
                "code": "000993", "name": "闽东电力", "role": "P-Black 监管雷区",
                "open": 18.00, "high": 19.80, "low": 17.59, "close": 19.32, "change_pct": 2.66,
                "fact": "低开-4.4%后全天宽幅巨震，成交19.4亿元，老周期资金筹码严重松动"
            },
            {
                "code": "601579", "name": "会稽山", "role": "P-Black 假冲天炮出逃",
                "open": 37.64, "high": 39.50, "low": 37.30, "close": 38.04, "change_pct": 3.51,
                "fact": "全天成交21.3亿元天量，冲高回落滞涨"
            }
        ]
    }


def generate_recap_analysis(
    report_date: str,
    target_date: str,
    yesterday_recap: Dict[str, Any],
    market_facts: Dict[str, Any],
) -> Optional[Dict[str, Any]]:
    """使用 Gemini 对账、点评中军并生成明日竞价风向标."""
    yesterday_plan = yesterday_recap.get("tomorrow_plan", {})
    tactics_system = yesterday_recap.get("tactics_system", [])

    system_instruction = (
        "你是一名顶级A股超短量化分析专家，熟练掌握游资战法与可转债T+0日内纪律。\n"
        "分析纪律：\n"
        "1. 严格基于输入的价格与事实事实进行对账，严禁捏造价格。\n"
        "2. 对账打分必须实事求是：条件成立但未开仓标的标记为【⚪ 未触发】或【🛡️ 成功避险】；"
        "止损/止盈标的如实评价；\n"
        "3. 输出必须为指定 JSON 格式，包含：market_qualitative, zhongjun_analysis, yesterday_comparison, auction_beacons。"
    )

    prompt = f"""
请针对【{report_date}】的真实盘面，对【{yesterday_recap.get('report_date', '上一交易日')}】制定的预案进行对账，并输出中军点评与【{target_date}】竞价风向标。

=== 战法库参考 ===
{json.dumps([t.get('name') for t in tactics_system], ensure_ascii=False)}

=== 昨日预案主要内容 ===
{json.dumps(yesterday_plan, ensure_ascii=False, indent=2)}

=== 今日真实行情事实 ({report_date}) ===
{json.dumps(market_facts, ensure_ascii=False, indent=2)}

请严格输出如下 JSON 格式（必须基于本次输入的真实标的与数据，严禁沿用任何非本日数据）:
{{
  "market_qualitative": "200字以内的今日盘面简要定性（指数表现、涨跌停、主线强弱/轮动、资金防御与进攻方向）",
  "zhongjun_analysis": "150字以内的中军点评（结合今日盘面核心主线容量中军/高标的量价承接力与多头中枢）",
  "yesterday_comparison": [
    {{
      "point": "【核心锚定标的】 重点推演与对账（填写昨日预案或今日真实核心标的）",
      "yesterday_plan": "昨晚预案的关键操作指引与纪律",
      "today_reality": "今日真实盘面表现、涨跌停结构与承接强弱",
      "result_badge": "徽章文字 (如: ⚠️ 冲高止盈 / 破线止损 / ✅ 条件成立 / 🛡️ 成功避险)",
      "badge_color": "徽章颜色十六进制 (如 #3fb950 绿, #d29922 黄, #f85149 红, #58a6ff 蓝, #8b949e 灰)",
      "eval": "实战纪律执行评价"
    }}
  ],
  "auction_beacons": [
    {{
      "beacon": "雷达 1：空间高标竞价承接测试",
      "target": "<填写本次输入今日真实最高连板或核心高标名称(代码) · 连板数>",
      "metric": "早盘9:25集合竞价观察指标与金额阈值",
      "judgment": "盘口含义与应对策略"
    }}
  ]
}}
"""

    return call_gemini_json(prompt, system_instruction=system_instruction)


def _iso_date(value: Any) -> str:
    text = str(value or "").strip()
    if len(text) == 8 and text.isdigit():
        return f"{text[:4]}-{text[4:6]}-{text[6:]}"
    return text[:10]


def update_tactics_recap_file(
    report_date: str,
    target_date: str = "",
    market_facts: Dict[str, Any] | None = None,
    dry_run: bool = False,
) -> Dict[str, Any]:
    """主执行函数：读取旧配置 -> 调 Gemini 生成新对账 -> 原子写回 tactics_recap.json.

    market_facts 必须是 report_date 当天的真实行情（next_day_plan.collect_market_facts）。
    曾经在缺省时回落到写死的 9/24 盘面，于是每天都拿 9/24 的数据冒充当天生成对账；
    现在缺失或日期对不上就原样返回、不调 AI。
    """
    if not TACTICS_RECAP_PATH.exists():
        raise FileNotFoundError(f"未找到 tactics_recap.json: {TACTICS_RECAP_PATH}")

    with open(TACTICS_RECAP_PATH, "r", encoding="utf-8") as f:
        existing_data = json.load(f)

    report_date, target_date = _iso_date(report_date), _iso_date(target_date)
    facts = market_facts or {}
    if _iso_date(facts.get("trade_date")) != report_date:
        print(f"  [Gemini] 缺少 {report_date} 当日行情事实（收到 {facts.get('trade_date') or '无'}），跳过 AI 对账。")
        return existing_data

    if existing_data.get("report_date") == report_date:
        yc = existing_data.get("yesterday_comparison")
        if yc and isinstance(yc, list) and len(yc) > 0:
            print(f"  [Gemini] {report_date} 当日已有战法对账记录，直接复用。")
            return existing_data
    
    print(f"🤖 [Gemini] 正在调用 {GEMINI_MODEL} 分析 {report_date} 盘面对账与 {target_date} 竞价风向标...")
    ai_result = generate_recap_analysis(report_date, target_date, existing_data, facts)

    if not ai_result:
        print("  [Gemini] 接口未返回有效结果或已离线，保持现有状态。")
        return existing_data

    # 构建并更新整份 recap 数据
    updated_data = dict(existing_data)
    updated_data["report_date"] = report_date
    updated_data["target_date"] = target_date

    # 更新 status_summary：只用当日事实，不写死任何个股
    breadth = facts.get("breadth") or {}
    dt_count = breadth.get("dt_count") or 0
    ratio = breadth.get("breadth_ratio")
    cold = dt_count >= 10 or (isinstance(ratio, (int, float)) and ratio < 0.3)
    stance = "极端冰点防守 / 严控开仓" if cold else "分化防守反击"
    top = breadth.get("zt_highest") or {}
    ratio_text = f"上涨占比 {ratio:.0%} · " if isinstance(ratio, (int, float)) else ""
    updated_data["status_summary"] = {
        "tactical_stance": stance,
        "stance_color": "#f85149" if cold else "#d29922",
        "cycle_stage": f"{ratio_text}涨停 {breadth.get('zt_count', '—')} 家 · 跌停 {dt_count} 家",
        "position_ceiling": "0-2成 (防守观望，保全本金第一)" if cold else "2-3成",
        "core_beacons": (f"{'、'.join(top.get('names') or [top.get('name') or ''])}({top.get('height')}板最高标)"
                         if top else "无 2 板以上高标"),
    }
    updated_data["facts_source"] = "report_context"

    # 更新 today_recap
    updated_today = dict(updated_data.get("today_recap", {}))
    if "market_qualitative" in ai_result:
        updated_today["market_qualitative"] = ai_result["market_qualitative"]
    if "zhongjun_analysis" in ai_result:
        updated_today["zhongjun_analysis"] = ai_result["zhongjun_analysis"]
    updated_data["today_recap"] = updated_today

    # 更新 yesterday_comparison
    if "yesterday_comparison" in ai_result and isinstance(ai_result["yesterday_comparison"], list):
        updated_data["yesterday_comparison"] = ai_result["yesterday_comparison"]

    # 更新 tomorrow_plan 中的 auction_beacons
    updated_plan = dict(updated_data.get("tomorrow_plan", {}))
    if "auction_beacons" in ai_result and isinstance(ai_result["auction_beacons"], list):
        updated_plan["auction_beacons"] = ai_result["auction_beacons"]
    updated_data["tomorrow_plan"] = updated_plan

    if dry_run:
        print("  [Dry Run] 对账更新完毕 (未写入磁盘):")
        print(json.dumps(updated_data["yesterday_comparison"], ensure_ascii=False, indent=2))
        return updated_data

    # 原子写入 tactics_recap.json
    temp_path = TACTICS_RECAP_PATH.with_suffix(".tmp")
    with open(temp_path, "w", encoding="utf-8") as f:
        json.dump(updated_data, f, ensure_ascii=False, indent=2)
    temp_path.replace(TACTICS_RECAP_PATH)
    print(f"✅ [Gemini] 成功将 {report_date} 对账结果写入 {TACTICS_RECAP_PATH}")

    # 追加写入历史留痕 tactics_recap_history.jsonl
    try:
        call_meta = get_last_gemini_call_meta()
        history_record = {
            "report_date": report_date,
            "target_date": target_date,
            "generated_at": datetime.now().isoformat(),
            "model": call_meta.get("model") or GEMINI_MODEL,
            "channel": call_meta.get("channel") or "",
            "facts_source": "report_context",
            "yesterday_comparison": updated_data["yesterday_comparison"],
            "zhongjun_analysis": updated_today.get("zhongjun_analysis"),
            "auction_beacons": updated_plan.get("auction_beacons"),
        }
        with open(TACTICS_HISTORY_PATH, "a", encoding="utf-8") as f:
            f.write(json.dumps(history_record, ensure_ascii=False) + "\n")
        print(f"✅ [History] 成功追加对账留痕至 {TACTICS_HISTORY_PATH}")
    except Exception as e:
        print(f"  [History] 写入历史日志跳过: {e}")

    return updated_data


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="使用 Gemini API 自动生成战法对账与风向标")
    parser.add_argument("--date", default="2026-09-24", help="报告日期 (YYYY-MM-DD)")
    parser.add_argument("--target", default="2026-09-25", help="预案目标交易日 (YYYY-MM-DD)")
    parser.add_argument("--dry-run", action="store_true", help="演练模式，不写回文件")
    args = parser.parse_args()

    # 手工重跑只有 9/24 这一份核对过的离线事实；其他日期请走主报告流程（当日上下文现算）
    update_tactics_recap_file(args.date, args.target, market_facts=get_default_market_facts_0924(), dry_run=args.dry_run)
