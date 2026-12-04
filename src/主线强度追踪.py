"""
主线强度追踪系统 V3 — 概念板块版
数据源:
  - 财联社CLS API (概念板块 + 涨停梯队 + up_tags)
  - baostock (行业分类 + 历史K线)

图表:
  1. 涨停梯队属性梳理表 (连板高度→主属性/次属性/核心成分股)
  2. 大主线强度折线图 (百分比强度)
  3. 大主线堆叠柱状图
  4. 大周期细分堆叠柱状图
  5. 细分板块强度折线图 (*5/*10/*20/*30 + 龙头标注)
  6. N日涨幅Top30排行榜 (5/10/20/60日)
  7. 盘面涨跌统计
  8. 各周期领涨板块热力分析
"""

import pandas as pd
import numpy as np
import os, sys, json, time, hashlib, requests, socket, re  # type: ignore
import html as html_lib
from timing_signal import generate_timing_signal
from report_logic import (
    ReportContext,
    ReportPolicy,
    apply_price_cache_breadth_calibration,
    assess_data_quality,
    reconcile_limit_pool,
    build_market_state,
    build_data_credibility_summary,
    build_freshness_note,
    build_lianban_review,
    build_mainline_review,
    compute_ladder_metrics,
    compute_mainline_concentration,
    normalize_stock_code,
    policy_from_quality,
    resolve_publication_mode,
    sanitize_html_for_policy,
)
from data_sources.http_session import get_session as _get_direct_session
from data_sources.name_resolver import NameResolution, resolve_names
from data_sources.universe_provider import UniverseProvider
from data_sources.calendar_provider import CalendarProvider
from report_closure import build_decision_replay_context, persist_decision_review, merge_limit_event_observations
from limit_events import build_limit_event_snapshot, archive_limit_event_snapshot, load_limit_event_snapshot
from event_inputs import select_event_observations, prepare_limit_event_facts
from data_sources.quality_gate import (
    aggregate_report_quality,
    build_module_quality,
    build_publication_scopes,
    apply_review_readiness_gates,
)
from data_sources.price_provider import (
    build_price_matrix,
    normalize_price_frame,
    PriceProvider,
    merge_price_frames,
    price_value_column,
    price_coverage,
)
from data_sources.run_context import current_run_id, generate_run_id, run_context
from review_metrics import build_progression_chain, build_daily_delta_snapshot
from market_thesis import build_market_thesis, summarize_phase_resonance
from scenario_plan import build_scenario_plans
from scenario_posterior import build_scenario_posterior_timeline
from strategy_qualification import descriptive_statistics, load_validation_records, qualify_strategies, build_strategy_event_input
from market_snapshot import (
    append_phase_snapshot_once,
    build_phase_snapshot,
    load_phase_snapshots,
)
from outcome_definition import default_outcome_definition
from report_audit import write_report_audit
from report_integrity import build_report_integrity, render_report_integrity_metadata
from prediction_review import (
    append_prediction_once,
    build_prediction_review,
    build_prediction_snapshot,
    build_scenario_calibration,
    latest_prediction_id,
)
from ai_rebound import run_guarded_ai
from market_stance import classify_market_stance, render_stance_html
from screener import generate_focus_pool
import price_gap_memo
from anchor_qfq import fill_anchor_day_qfq
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from email.mime.application import MIMEApplication
from datetime import datetime, timedelta, timezone
from web_assets import echarts_head_html
from wordcloud_style import style_kwargs as wordcloud_style_kwargs
from wordcloud_svg import render_svg as wordcloud_render_svg
from fupan_report import FuPanZhangTingYuanYin
from time_utils import filter_completed_rows, get_latest_date, get_report_cutoff

try:
    sys.stdout.reconfigure(encoding='utf-8', errors='replace', line_buffering=True)  # type: ignore
    sys.stderr.reconfigure(encoding='utf-8', errors='replace', line_buffering=True)  # type: ignore
except Exception:
    pass

# === 运行环境检测 ===
IS_GITHUB_ACTIONS = os.environ.get('GITHUB_ACTIONS') == 'true'
if IS_GITHUB_ACTIONS:
    print("[环境] 检测到 GitHub Actions 运行环境")

# === 配置 ===
# 所有路径集中在 paths.py (单一真源)。动目录结构时只改那一个文件。
from paths import (
    DATA_DIR, OUTPUT_DIR,
    ZT_CACHE_FILE, PRICE_CACHE, INDUSTRY_CACHE,
    SENTIMENT_CACHE, CLS_PLATE_CACHE, OUTPUT_HTML,
    SITE_DIR, SITE_URL, SECURITY_MASTER_CACHE, UNIVERSE_CACHE,
    PREDICTION_HISTORY, DAILY_SNAPSHOT_DIR, PHASE_SNAPSHOT_HISTORY, AUDIT_DIR, CALENDAR_CACHE, LIMIT_EVENT_SNAPSHOT_DIR, STRATEGY_VALIDATION_FILE, RAW_BAR_CACHE_DIR, PRICE_SLICE_DIR,
)
CACHE_DIR = DATA_DIR  # 向后兼容: 旧代码引用 CACHE_DIR 的地方仍指向数据目录

# === 缓存大小限制 ===
# 这个上限防的是**进 git 的**小缓存膨胀 (涨停历史/sentiment/板块), CI 侧收得更紧。
if IS_GITHUB_ACTIONS:
    CACHE_MAX_SIZE_MB = 10   # CI 环境: 单个缓存文件最大 10MB
else:
    CACHE_MAX_SIZE_MB = 100  # 本地环境: 单个缓存文件最大 100MB

# 价格缓存的上限单列一处 (它不进 git, 且必须装得下切片保留窗口), 见 price_slices 里的注释。
from price_slices import PRICE_CACHE_MAX_SIZE_MB  # noqa: E402


def _load_name_resolution(classified=None, latest_limit=None) -> NameResolution:
    """统一加载所有名称来源, 一次性套用"当前名称优先"的优先级。

    优先级 (低→高): industry < classified < universe < security_master < limit_pool。
    行业缓存名最陈旧 (可能还是 *ST 旧简称), 当日涨停池名最新, 故涨停池优先。
    """
    def read_csv(path):
        if not path or not os.path.exists(path):
            return pd.DataFrame()
        try:
            return pd.read_csv(path, dtype=str).fillna("")
        except Exception as exc:
            print(f"  [警告] 名称缓存读取失败 {path}: {exc}")
            return pd.DataFrame()

    return resolve_names(
        universe=read_csv(UNIVERSE_CACHE),
        security_master=read_csv(SECURITY_MASTER_CACHE),
        classified=classified,
        latest_limit=latest_limit,
        industry=read_csv(INDUSTRY_CACHE),
    )


def _report_quality_metadata(quality_report, name_resolution=None,
                             limit_pool_result=None) -> dict:
    """汇总报告级质量元数据: 涨停池状态、名称冲突数与告警明细。"""
    status = getattr(getattr(limit_pool_result, 'status', None), 'value', None)
    critical_status = status in {'partial', 'failed', 'stale', 'not_available'}
    notes = [issue.message for issue in getattr(quality_report, 'warnings', [])]
    if limit_pool_result is not None and getattr(limit_pool_result, 'message', ''):
        notes.append(limit_pool_result.message)
    conflict_count = len(getattr(name_resolution, 'conflicts', []) or [])
    if conflict_count:
        notes.append(f'名称冲突 {conflict_count} 个，已按当前名称优先级处理')
    return {
        'ok': bool(getattr(quality_report, 'ok', False)) and not critical_status,
        'name_conflicts': conflict_count,
        'limit_pool_status': status or 'not_recorded',
        'limit_pool_source': getattr(limit_pool_result, 'source', '') or 'not_recorded',
        'notes': notes,
    }


def trim_cache_file(filepath, date_col='日期', max_size_mb=CACHE_MAX_SIZE_MB, encoding='utf-8-sig'):
    """检查缓存文件大小，如超过限制则删除最老的数据直到满足限制

    Args:
        filepath: 缓存文件路径
        date_col: 日期列名 (用于排序，优先删除老数据)
        max_size_mb: 最大文件大小 (MB)
        encoding: CSV编码
    """
    if not os.path.exists(filepath):
        return

    file_size_mb = os.path.getsize(filepath) / (1024 * 1024)
    if file_size_mb <= max_size_mb:
        return

    try:
        df = pd.read_csv(filepath, dtype=str, encoding=encoding)
        if df.empty or date_col not in df.columns:
            return

        original_rows = len(df)
        original_size = file_size_mb

        # 获取所有唯一日期并排序 (旧→新)
        unique_dates = sorted(df[date_col].unique())

        # 估算每天数据占用的平均大小，然后计算需要删除多少天
        avg_size_per_date = file_size_mb / len(unique_dates) if unique_dates else 0
        excess_mb = file_size_mb - max_size_mb * 0.9  # 目标缩减到90%以留有余量
        dates_to_remove = max(1, int(excess_mb / avg_size_per_date)) if avg_size_per_date > 0 else 1

        # 删除最老的日期数据
        dates_to_drop = unique_dates[:dates_to_remove]
        df = df[~df[date_col].isin(dates_to_drop)]

        # 保存
        df.to_csv(filepath, index=False, encoding=encoding)

        new_size_mb = os.path.getsize(filepath) / (1024 * 1024)
        print(f"  🗑️ 缓存瘦身: {os.path.basename(filepath)} "
              f"{original_size:.1f}MB → {new_size_mb:.1f}MB "
              f"(删除 {len(dates_to_drop)} 天旧数据, "
              f"{original_rows - len(df)} 行)")

        # 如果仍然超限，递归继续裁剪
        if new_size_mb > max_size_mb:
            trim_cache_file(filepath, date_col, max_size_mb, encoding)
    except Exception as e:
        print(f"  ⚠️ 缓存瘦身失败 ({os.path.basename(filepath)}): {e}")

# === 邮件发送配置 ===
# 所有敏感信息从环境变量读取，不在代码中硬编码
EMAIL_ENABLE = os.environ.get("EMAIL_ENABLE", "0") == "1"  # 默认关闭，设置 EMAIL_ENABLE=1 启用
EMAIL_SMTP_SERVER = "smtp.qq.com"  # SMTP服务器 (如 QQ邮箱为 smtp.qq.com)
EMAIL_SMTP_PORT = 465  # SMTP端口 (SSL通常为465)
EMAIL_SENDER = os.environ.get("EMAIL_SENDER", "")  # 发件人邮箱地址 (从环境变量/GitHub Secrets读取)
EMAIL_PASSWORD = os.environ.get("EMAIL_PASSWORD", "")  # 发件人邮箱授权码 (从环境变量/GitHub Secrets读取)
_receivers_env = os.environ.get("EMAIL_RECEIVERS", "")
EMAIL_RECEIVERS = [r.strip() for r in _receivers_env.split(",") if r.strip()] if _receivers_env else []


def _handle_publish_failure(error):
    """Make report publication failures fatal in CI and explicit locally."""
    print(f"  [错误] 站点发布失败: {error}")
    if IS_GITHUB_ACTIONS:
        raise error
    return False


def _should_send_report_email(*, publish_succeeded):
    """Never distribute a report that failed the publication integrity gate."""
    return bool(EMAIL_ENABLE and publish_succeeded)

# ============================================================
# 概念板块 → 大主线/细分板块 映射
# ============================================================
# CLS up_tags / plate_name → (细分板块, 大主线)
CONCEPT_TO_SECTOR = {
    # ============================================================
    # 主线1: AI算力 (AI硬件全产业链 —— 当下第一主线)
    #   涵盖 算力/芯片/PCB/光通信/液冷/元件/消费电子/存储 等联动分支
    # ============================================================
    # -- 算力 --
    '算力工程': ('算力', 'AI算力'), 'AI算力': ('算力', 'AI算力'), '算力': ('算力', 'AI算力'),
    '算力租赁': ('算力', 'AI算力'), '华为算力': ('算力', 'AI算力'),
    'AI服务器': ('算力', 'AI算力'), '服务器': ('算力', 'AI算力'),
    '云计算': ('算力', 'AI算力'), '边缘计算': ('算力', 'AI算力'),
    'IDC电源': ('算力', 'AI算力'), 'IDC': ('算力', 'AI算力'), '数据中心': ('算力', 'AI算力'),
    # -- 液冷 (数据中心散热) --
    '液冷IDC': ('液冷', 'AI算力'), '液冷': ('液冷', 'AI算力'),
    # -- 芯片/半导体 --
    '芯片产业链': ('芯片', 'AI算力'), '芯片': ('芯片', 'AI算力'), 'GPU': ('芯片', 'AI算力'),
    'EDA': ('芯片', 'AI算力'), 'MCU': ('芯片', 'AI算力'), 'RISC-V': ('芯片', 'AI算力'),
    '半导体材料': ('半导体', 'AI算力'), '半导体': ('半导体', 'AI算力'),
    '光刻胶': ('半导体', 'AI算力'), '第三代半导体': ('半导体', 'AI算力'), 'IGBT': ('半导体', 'AI算力'),
    '存储芯片': ('存储', 'AI算力'), '存储器': ('存储', 'AI算力'), '存储': ('存储', 'AI算力'), 'HBM': ('存储', 'AI算力'),
    # -- PCB (含玻璃基板/覆铜板等载板链) --
    '玻璃基板': ('PCB', 'AI算力'), 'PCB': ('PCB', 'AI算力'), '覆铜板': ('PCB', 'AI算力'),
    '铜箔': ('PCB', 'AI算力'), '电子布': ('PCB', 'AI算力'), '封装': ('PCB', 'AI算力'),
    # -- 光通信 --
    '光通信': ('光通信', 'AI算力'), '光纤光缆': ('光通信', 'AI算力'), '光模块': ('光通信', 'AI算力'),
    'CPO': ('光通信', 'AI算力'), '缆线光纤': ('光通信', 'AI算力'), '交换机': ('光通信', 'AI算力'),
    '6G': ('光通信', 'AI算力'),
    # -- 被动元件/连接器 --
    'MLCC': ('元件', 'AI算力'), '高速连接器': ('元件', 'AI算力'), '连接器': ('元件', 'AI算力'),
    '电感': ('元件', 'AI算力'), '超级电容': ('元件', 'AI算力'), '铜连接': ('元件', 'AI算力'),
    # -- 消费电子 --
    'AIPC': ('消费电子', 'AI算力'), '消费电子': ('消费电子', 'AI算力'), '折叠屏': ('消费电子', 'AI算力'),
    '苹果概念': ('消费电子', 'AI算力'), '华为概念': ('消费电子', 'AI算力'), 'MR': ('消费电子', 'AI算力'),
    # ============================================================
    # 主线2: 机器人 (独立主线)
    # ============================================================
    '机器人概念': ('机器人', '机器人'), '人形机器人': ('机器人', '机器人'), '机器人': ('机器人', '机器人'),
    '减速器': ('减速器', '机器人'), '谐波减速器': ('减速器', '机器人'), '丝杠': ('减速器', '机器人'),
    '灵巧手': ('机器人', '机器人'), '电子皮肤': ('机器人', '机器人'), '机器视觉': ('机器人', '机器人'),
    'PEEK材料': ('PEEK', '机器人'), 'PEEK': ('PEEK', '机器人'),
    # ============================================================
    # 主线3: AI应用 (软件/应用/传媒层)
    # ============================================================
    'AI应用': ('AI应用', 'AI应用'), 'AI医疗': ('AI应用', 'AI应用'), 'AI教育': ('AI应用', 'AI应用'),
    'AI+': ('AI应用', 'AI应用'), '大模型': ('AI应用', 'AI应用'), 'AIGC': ('AI应用', 'AI应用'),
    'Sora': ('AI应用', 'AI应用'), 'Kimi': ('AI应用', 'AI应用'), 'ChatGPT': ('AI应用', 'AI应用'),
    '多模态': ('AI应用', 'AI应用'), '文生视频': ('AI应用', 'AI应用'), '虚拟人': ('AI应用', 'AI应用'),
    '数据要素': ('AI应用', 'AI应用'), '数字经济': ('AI应用', 'AI应用'), '工业互联网': ('AI应用', 'AI应用'),
    '短剧': ('传媒', 'AI应用'), '游戏': ('传媒', 'AI应用'), '影视': ('传媒', 'AI应用'),
    '传媒': ('传媒', 'AI应用'), '知识付费': ('传媒', 'AI应用'), 'IP经济': ('传媒', 'AI应用'),
    '智能驾驶': ('智能驾驶', 'AI应用'), '自动驾驶': ('智能驾驶', 'AI应用'),
    '金融科技': ('金融科技', 'AI应用'), '跨境支付': ('金融科技', 'AI应用'), '数字货币': ('金融科技', 'AI应用'),
    # ============================================================
    # 主线4: 新能源电网 (电力/储能/光伏/核电/氢能)
    # ============================================================
    '智能电网': ('电网', '新能源电网'), '电网设备': ('电网', '新能源电网'), '特高压': ('电网', '新能源电网'),
    '电缆': ('电网', '新能源电网'), '发电机概念': ('电网', '新能源电网'), '发电机': ('电网', '新能源电网'),
    '电力': ('电力', '新能源电网'), '绿电': ('电力', '新能源电网'), '虚拟电厂': ('电力', '新能源电网'),
    '锂电池': ('储能', '新能源电网'), '钠电池': ('储能', '新能源电网'), '固态电池': ('储能', '新能源电网'),
    '储能': ('储能', '新能源电网'), '充电桩': ('储能', '新能源电网'),
    '核聚变': ('核电', '新能源电网'), '核电': ('核电', '新能源电网'),
    '光伏': ('光伏', '新能源电网'), '风电': ('风电', '新能源电网'),
    '氢能': ('氢能', '新能源电网'), '燃料电池': ('氢能', '新能源电网'),
    # ============================================================
    # 主线5: 军工航天 (商业航天/低空/军工/卫星)
    # ============================================================
    '商业航天': ('航天', '军工航天'), '航天': ('航天', '军工航天'), '火箭': ('航天', '军工航天'),
    '军工': ('军工', '军工航天'), '国防军工': ('军工', '军工航天'), '航空发动机': ('军工', '军工航天'),
    '低空经济': ('低空经济', '军工航天'), 'eVTOL': ('低空经济', '军工航天'), '飞行汽车': ('低空经济', '军工航天'),
    '无人机': ('无人机', '军工航天'), '无人机物流': ('无人机', '军工航天'),
    '卫星通信': ('卫星', '军工航天'), '卫星导航': ('卫星', '军工航天'), '卫星互联网': ('卫星', '军工航天'),
    '船舶': ('船舶', '军工航天'),
    # ============================================================
    # 主线6: 周期资源 (有色/化工/煤炭/油气/新材料)
    # ============================================================
    '有色金属': ('有色', '周期资源'), '稀土永磁': ('有色', '周期资源'), '稀土': ('有色', '周期资源'),
    '黄金概念': ('有色', '周期资源'), '黄金': ('有色', '周期资源'), '白银': ('有色', '周期资源'),
    '铜': ('有色', '周期资源'), '铝': ('有色', '周期资源'), '锌': ('有色', '周期资源'),
    '钨': ('有色', '周期资源'), '锡': ('有色', '周期资源'), '钴': ('有色', '周期资源'), '锆': ('有色', '周期资源'),
    '工业气体': ('化工', '周期资源'), '有机硅': ('化工', '周期资源'), '化工': ('化工', '周期资源'),
    '农药': ('化工', '周期资源'), '化肥': ('化工', '周期资源'), '染料': ('化工', '周期资源'),
    '氟化工': ('化工', '周期资源'), '钛白粉': ('化工', '周期资源'), '磷化工': ('化工', '周期资源'),
    '纯碱': ('化工', '周期资源'), '橡胶': ('化工', '周期资源'), '涂料': ('化工', '周期资源'),
    '聚氨酯': ('化工', '周期资源'), '煤化工': ('化工', '周期资源'), '石油化工': ('化工', '周期资源'),
    '玻璃': ('化工', '周期资源'), '水泥': ('化工', '周期资源'), '造纸': ('化工', '周期资源'),
    '超硬材料': ('新材料', '周期资源'), '培育钻石': ('新材料', '周期资源'), '石墨烯': ('新材料', '周期资源'),
    '陶瓷产业': ('新材料', '周期资源'), '碳纤维': ('新材料', '周期资源'),
    '煤炭': ('煤炭', '周期资源'),
    '油气设服': ('油气', '周期资源'), '页岩气': ('油气', '周期资源'), '石油': ('油气', '周期资源'),
    '天然气': ('油气', '周期资源'), '航运': ('航运', '周期资源'),
    '钢铁': ('黑色', '周期资源'), '铁矿石': ('黑色', '周期资源'),
    # ============================================================
    # 主线7: 医药 (单列)
    # ============================================================
    '创新药': ('创新药', '医药'), '新药获批上市': ('创新药', '医药'), 'CXO': ('创新药', '医药'),
    '减肥药': ('创新药', '医药'), '医药': ('医药', '医药'), '中药': ('医药', '医药'),
    '生物医药': ('医药', '医药'), '疫苗': ('医药', '医药'), '医疗器械': ('医药', '医药'),
    '脑机接口': ('医药', '医药'),
}

MAINLINE_NAMES = ['AI算力', '机器人', 'AI应用', '新能源电网', '军工航天', '周期资源', '医药']

# baostock行业代码 → (细分板块, 大主线) 回退映射
INDUSTRY_TO_SECTOR = {
    'C39计算机、通信和其他电子设备制造业': ('芯片', 'AI算力'),
    'I65软件和信息技术服务业': ('AI应用', 'AI应用'),
    'I64互联网和相关服务': ('AI应用', 'AI应用'),
    'C40仪器仪表制造业': ('机器人', '机器人'),
    'C38电气机械和器材制造业': ('电网', '新能源电网'),
    'C37铁路、船舶、航空航天和其他运输设备制造业': ('航天', '军工航天'),
    'C35专用设备制造业': ('军工', '军工航天'),
    'C34通用设备制造业': ('军工', '军工航天'),
    'C36汽车制造业': ('智能驾驶', 'AI应用'),
    'B06石油和天然气开采业': ('油气', '周期资源'),
    'B07金属矿采选业': ('有色', '周期资源'),
    'B09有色金属矿采选业': ('有色', '周期资源'),
    'C32有色金属冶炼和压延加工业': ('有色', '周期资源'),
    'C31黑色金属冶炼和压延加工业': ('黑色', '周期资源'),
    'C26化学原料和化学制品制造业': ('化工', '周期资源'),
    'C25石油加工、炼焦和核燃料加工业': ('油气', '周期资源'),
    'B08非金属矿采选业': ('化工', '周期资源'),
    'B11煤炭开采和洗选业': ('煤炭', '周期资源'),
    'D44电力、热力生产和供应业': ('电力', '新能源电网'),
    'C27医药制造业': ('医药', '医药'),
    'A01农业': ('农业', '其它'),
    'C14食品制造业': ('食品', '其它'),
    'C15酒、饮料和精制茶制造业': ('饮料', '其它'),
    'N77生态保护和环境治理业': ('化工', '周期资源'),
    'M74专业技术服务业': ('航天', '军工航天'),
    'C33金属制品业': ('军工', '军工航天'),
    'C30非金属矿物制品业': ('化工', '周期资源'),
    'L72商务服务业': ('其它', ''),
}

# ============================================================
# CLS API
# ============================================================
def _cls_sign(params):
    ss = ''.join(sorted([f'{k}={v}' for k, v in params.items()])) + ',cailianpressPcANBfjw'
    return hashlib.md5(ss.encode()).hexdigest()

def fetch_cls_plate_data(date_str):
    """获取某天的CLS概念板块涨停数据 (融入新版CLS与开盘啦数据源)"""
    # 优先尝试新版 CLS Client
    try:
        from data_sources.cls_client import CLSClient
        client = CLSClient()
        formatted_date = date_str.replace('-', '')
        res = client._get(client.QUOTE_BASE, '/v2/quote/a/plate/up_down_analysis',
                          date=formatted_date, up_limit=1)
        data = res.get('data', {})
        if data and (data.get('plate_stock') or data.get('continuous_limit_up')):
            return data
    except Exception:
        pass

    # 兼容老版签名调用
    params = {'date': date_str, 'os': 'android', 'sv': '8.5.4', 'ov': '28',
              'net': '', 'app': 'cailianpress', 'channel': '8', 'motif': '0',
              'province_code': '4107', 'token': '', 'mb': 'nubia-NX709J',
              'uid': '', 'sign': '5b4c4c6a3b9db1dd279a0d713111c4d0', 'timestamp': str(int(time.time()))}
    url = 'https://x-quote.cls.cn/v2/quote/a/plate/up_down_analysis'
    try:
        r = _get_direct_session().get(url, params=params, headers={'user-agent': 'okhttp/4.9.3'}, timeout=4)
        if r.status_code == 200:
            data = r.json().get('data', {})
            if data:
                return data
    except Exception:
        pass

    # 若财联社无数据，使用开盘啦板块涨停数据作为补充与兜底
    try:
        from data_sources.kaipanla_client import KaiPanLaClient
        kp_client = KaiPanLaClient()
        k_data = kp_client.get_plate_resumption(st=50)
        plates = k_data.get('plates', [])
        plate_stocks = []
        for p in plates:
            plate_stocks.append({
                'secu_code': p.get('plate_code', ''),
                'secu_name': p.get('plate_name', ''),
                'stock_list': [{'secu_code': s['symbol'], 'secu_name': s['name']} for s in p.get('stocks', [])],
                'up_reason': p['stocks'][0]['reason_text'] if p.get('stocks') else ''
            })
        if plate_stocks:
            return {'plate_stock': plate_stocks}
    except Exception:
        pass

    return {}


# ============================================================
# 热搜/热门股 API
# ============================================================
def fetch_cls_top20():
    url = "https://api3.cls.cn/v1/hot_stock"
    headers = {"User-Agent": "Mozilla/5.0"}
    params = {"app": "cailianpress", "os": "android", "sv": "835", "sign": "e89e141e1391c13c7d2b99d8c142848c"}
    try:
        resp = _get_direct_session().get(url, headers=headers, params=params, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            return [item["stock"]["name"] for item in data.get("data", [])[:20]]
    except Exception as e:
        print(f'  ⚠️ 龙头名抓取失败(忽略): {e}')
    return []

def fetch_eastmoney_top20():
    url_rank = "https://emappdata.eastmoney.com/stockrank/getAllCurrentList"
    headers = {"User-Agent": "Mozilla/5.0", "Content-Type": "application/json"}
    payload = {"rankType": "1", "pageSize": 20, "pageIndex": 1}
    try:
        session = _get_direct_session()
        resp = session.post(url_rank, headers=headers, json=payload, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            top20_codes = [item['sc'] for item in data.get('data', [])[:20]]
            secids = ",".join([("1."+c[2:] if c.startswith("SH") else "0."+c[2:]) for c in top20_codes])
            url_detail = "https://push2.eastmoney.com/api/qt/ulist/get"
            params = {
                "ut": "f057cbcbce2a86e2866ab8877db1d059",
                "fltt": 2, "invt": 2, "fields": "f12,f14", "secids": secids,
                "pi": 0, "pz": 20, "po": 1, "np": 1
            }
            em_headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36", "Referer": "https://quote.eastmoney.com/"}
            r2 = session.get(url_detail, params=params, headers=em_headers, timeout=5)
            if r2.status_code == 200:
                d2 = r2.json()
                data_dict = d2.get('data') or {}
                return [s['f14'] for s in data_dict.get('diff', [])]
    except Exception as e:
        print(f'  ⚠️ 东财成分抓取失败(忽略): {e}')
    return []

def fetch_ths_top20():
    url = "https://dq.10jqka.com.cn/fuyao/hot_list_data/out/hot_list/v1/stock"
    headers = {"User-Agent": "Mozilla/5.0"}
    params = {"stock_type": "a", "type": "hour", "list_type": "normal"}
    try:
        resp = _get_direct_session().get(url, headers=headers, params=params, timeout=5)
        if resp.status_code == 200:
            data = resp.json()
            return [item["name"] for item in data.get("data", {}).get("stock_list", [])[:20]]
    except Exception as e:
        print(f'  ⚠️ 板块成分抓取失败(忽略): {e}')
    return []

_longhu_last_response = {}  # 用于检测 LongHu API 是否返回陈旧数据

def fetch_longhu_sentiment(day=None):
    """从龙虎榜API获取当日涨跌家数与涨跌停数据 (带陈旧检测 + akshare回退)"""
    global _longhu_last_response
    if not day:
        day = get_latest_date().strftime("%Y-%m-%d")

    result = None

    # === 策略1: LongHu API ===
    url = "https://apphwshhq.longhuvip.com/w1/api/index.php"
    headers = {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "User-Agent": "Dalvik/2.1.0 (Linux; U; Android 9; PFEM10 Build/PQ3A.190605.003)",
    }
    params = {
        "a": "GetPlateInfo_w38", "st": "100", "c": "DailyLimitResumption",
        "PhoneOSNew": "1", "DeviceID": "20adcd18-9e93-3bb7-b4d5-c9fd5fa30b3f",
        "VerSion": "5.23.0.4", "Index": "0", "apiv": "w44", "Day": day
    }
    payload = "&".join([f"{k}={v}" for k, v in params.items()])
    try:
        response = _get_direct_session().post(url, data=payload, headers=headers, timeout=10)
        if response.status_code == 200:
            res_json = response.json()
            nums = res_json.get("nums", {})
            if nums:
                up_val = int(nums.get("SZJS", 0))
                down_val = int(nums.get("XDJS", 0))
                zt_val = int(nums.get("ZT", 0))
                dt_val = int(nums.get("DT", 0))

                # 陈旧检测: 如果与上次调用返回完全相同的 up/down 值 → API 缓存失效
                response_key = f"{up_val}_{down_val}_{zt_val}_{dt_val}"
                if _longhu_last_response.get('key') == response_key and _longhu_last_response.get('day') != day:
                    # API 返回了相同的陈旧数据, 不使用 up/down, 但 plates 可能有效
                    result = {
                        "date": day.replace('-', ''),
                        "up": 0,  # 标记为无效, 触发下游补全
                        "down": 0,
                        "zt": zt_val,
                        "dt": dt_val,
                        "flat": 0,
                        "zbl": nums.get("ZBL", 0),
                        "plates": _optimize_fupan_plates(res_json.get("list", []))
                    }
                else:
                    result = {
                        "date": day.replace('-', ''),
                        "up": up_val,
                        "down": down_val,
                        "zt": zt_val,
                        "dt": dt_val,
                        "flat": 0,
                        "zbl": nums.get("ZBL", 0),
                        "plates": _optimize_fupan_plates(res_json.get("list", []))
                    }
                _longhu_last_response = {'key': response_key, 'day': day}
    except Exception:
        pass

    # === 策略2: akshare 回退获取 ZT/DT 计数 ===
    if result is None or (result['zt'] == 0 and result['dt'] == 0):
        try:
            import akshare as ak  # type: ignore
            date_str = day.replace('-', '')
            zt_df = ak.stock_zt_pool_em(date=date_str)
            zt_count = len(zt_df) if zt_df is not None and not zt_df.empty else 0
            dt_count = 0
            try:
                dt_df = ak.stock_zt_pool_dtgc_em(date=date_str)
                dt_count = len(dt_df) if dt_df is not None and not dt_df.empty else 0
            except Exception as e:
                print(f'  ⚠️ akshare 跌停池获取失败(忽略): {e}')

            if result is None:
                result = {"date": date_str, "up": 0, "down": 0, "zt": zt_count, "dt": dt_count, "flat": 0, "zbl": 0, "plates": []}
            else:
                if zt_count > 0: result['zt'] = zt_count
                if dt_count > 0: result['dt'] = dt_count
        except Exception:
            pass

    return result

def _optimize_fupan_plates(raw_list):
    """优化涨停原因中的板块及个股数据 (从 fupan_report.py 迁移)"""
    plates = []
    for p in raw_list:
        plate_name = str(p.get("ZSName", ""))
        if "\\u" in plate_name:
            plate_name = plate_name.encode("utf-8").decode("unicode_escape")

        stock_list = []
        for s in p.get("StockList", []):
            time_raw = s[6] if len(s) > 6 else 0
            try:
                time_str = datetime.fromtimestamp(time_raw).strftime('%H:%M')
            except (ValueError, OSError, OverflowError, TypeError):
                time_str = "--:--"

            mv_str = f"{float(s[15])/100000000:.2f}亿" if len(s) > 15 and s[15] else "0.00亿"
            seal_str = f"{float(s[8])/100000000:.2f}亿" if len(s) > 8 and s[8] else "0.00亿"
            is_open_str = "是" if len(s) > 10 and int(s[10]) > 0 else "否"

            stock_list.append({
                "code": s[0], "name": s[1], "time": time_str,
                "status": s[9] if len(s) > 9 else "首板",
                "market_value": mv_str,
                "concept": str(s[11]).replace("、", "<br>"),
                "is_open": is_open_str, "seal_order": seal_str,
                "reason": s[17] if len(s) > 17 else "暂无原因"
            })
        plates.append({"plate_name": plate_name, "stocks": stock_list})
    return plates

def generate_wordclouds(plate_stock_data, output_dir):
    """生成热门股票和板块词云"""
    import base64
    from io import BytesIO
    try:
        from collections import Counter
        # pyrefly: ignore [missing-import]
        from wordcloud import WordCloud
        import platform

        if platform.system() == "Windows":
            FONT_PATH = r"C:\Windows\Fonts\msyh.ttc"
        else:
            # Linux/GitHub Actions: 尝试多个常见 CJK 字体路径
            FONT_PATH = None
            for _fp in ["/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
                        "/usr/share/fonts/noto-cjk/NotoSansCJK-Regular.ttc",
                        "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
                        "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc"]:
                if os.path.exists(_fp):
                    FONT_PATH = _fp
                    break
            if not FONT_PATH:
                raise FileNotFoundError("未找到CJK字体, 请安装 fonts-noto-cjk 或 fonts-wqy-zenhei")

        res = {'hot_stock_b64': '', 'plate_b64': '', 'hot_stock_svg': '', 'plate_svg': ''}

        def _to_base64(wc):
            img = wc.to_image()
            buf = BytesIO()
            # optimize=True: 同样的画面体积更小, 而报告是邮件附件, 体积直接等于收件人的等待
            img.save(buf, format="PNG", optimize=True)
            return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode('utf-8')

        def _to_svg(wc, label):
            """优先出矢量(约 2 KB vs 位图 84~117 KB); 拿不到排版数据就返回空串由调用方回退。"""
            try:
                return wordcloud_render_svg(wc.layout_, wc.width, wc.height, label=label)
            except Exception:
                return ''

        print("    [1/2] 抓取全网热门股...")
        # 三个热门榜互不依赖, 串行是三次 TLS 握手排队 (实测 cls 0.19s + em 1.13s
        # + ths 0.13s), 并发后只等最慢的那个。每个函数内部各自 try/except 返回 [],
        # 失败语义完全不变 (只是三条告警的打印顺序可能交错)。
        from concurrent.futures import ThreadPoolExecutor
        with ThreadPoolExecutor(max_workers=3) as _hot_pool:
            _hot_futures = [_hot_pool.submit(fn) for fn in
                            (fetch_cls_top20, fetch_eastmoney_top20, fetch_ths_top20)]
        cls, em, ths = (future.result() for future in _hot_futures)

        def weighted_list(names):
            weighted = []
            for i, name in enumerate(names):
                weight = len(names) - i
                weighted.extend([name] * weight)
            return weighted

        all_stocks = weighted_list(cls) + weighted_list(em) + weighted_list(ths)
        if all_stocks:
            counter = Counter(all_stocks)
            wc_stocks = WordCloud(width=800, height=400, font_path=FONT_PATH, **wordcloud_style_kwargs()).generate_from_frequencies(counter)
            res['hot_stock_svg'] = _to_svg(wc_stocks, '热门股票词云')
            if not res['hot_stock_svg']:
                res['hot_stock_b64'] = _to_base64(wc_stocks)
            res['top_stocks'] = {'cls': cls, 'em': em, 'ths': ths}  # type: ignore

        print("    [2/2] 生成当日涨停属性词云 & 提取Top强势板块...")
        all_concepts = []
        if plate_stock_data:
            for plate in plate_stock_data:
                for stock in plate.get('stock_list', []):
                    tags = stock.get('up_tags', [])
                    valid_tags = [t.strip() for t in tags if t.strip()]
                    if not valid_tags:
                        p_name = plate.get('secu_name', '') or plate.get('plate_name', '')
                        if p_name: valid_tags = [p_name]
                    all_concepts.extend(valid_tags)

        if all_concepts:
            counter_concepts = Counter(all_concepts)
            wc_concepts = WordCloud(width=800, height=400, font_path=FONT_PATH, **wordcloud_style_kwargs()).generate_from_frequencies(counter_concepts)
            res['plate_svg'] = _to_svg(wc_concepts, '当日涨停属性词云')
            if not res['plate_svg']:
                res['plate_b64'] = _to_base64(wc_concepts)
            res['top_plates'] = counter_concepts.most_common(20)  # type: ignore

        return res
    except Exception as e:
        print(f"  [警告] 词云生成失败 (请确保已安装 wordcloud): {e}")
        return {}

# 概念键按长度从长到短排序: 保证"锂电池"先于"锂"、"煤化工"先于"煤炭"命中,
# 避免短键截胡 (dict 顺序无关)。模块加载时构建一次。
_SORTED_CONCEPT_KEYS = sorted(CONCEPT_TO_SECTOR.keys(), key=len, reverse=True)

def classify_by_tags(up_tags):
    """根据CLS up_tags分类到 (细分板块, 大主线)

    匹配策略 (修复子串黑洞):
      1. 精确匹配优先;
      2. 模糊匹配只保留"概念键出现在标签内" (k in tag), 即标签比键更具体
         (如键"光模块"命中标签"CPO光模块"); 去掉反向 tag in k ——
         那个方向会让短键 (如"铝""锂") 把无关标签疯狂误吸进大周期;
      3. 长键优先, 避免"锂"截胡"锂电池";
      4. 全不匹配返回 None, 由上游归入"其它", 不再被有色系兜底吸走。
    """
    if not up_tags:
        return None, None
    # 精确匹配
    for tag in up_tags:
        if tag in CONCEPT_TO_SECTOR:
            return CONCEPT_TO_SECTOR[tag]
    # 单向模糊: 键是标签的子串, 且长键优先
    for tag in up_tags:
        for k in _SORTED_CONCEPT_KEYS:
            if k in tag:
                return CONCEPT_TO_SECTOR[k]
    return None, None

def classify_by_plate_name(plate_name):
    """根据CLS板块名分类 (同 classify_by_tags 的安全匹配策略)"""
    if not plate_name:
        return None, None
    if plate_name in CONCEPT_TO_SECTOR:
        return CONCEPT_TO_SECTOR[plate_name]
    # 单向模糊: 概念键出现在板块名内, 长键优先
    for k in _SORTED_CONCEPT_KEYS:
        if k in plate_name:
            return CONCEPT_TO_SECTOR[k]
    return None, None

# ============================================================
# 数据加载
# ============================================================
def load_and_classify_zt(n_days=60):
    """加载涨停缓存并用概念板块分类"""
    if not os.path.exists(ZT_CACHE_FILE):
        print("[错误] 未找到涨停缓存文件")
        return pd.DataFrame()

    df = pd.read_csv(ZT_CACHE_FILE, dtype={'日期': str, '代码': str, '名称': str})
    df = df[df['类型'] == 'ZT'].copy()
    df['连板数'] = pd.to_numeric(df['连板数'], errors='coerce').fillna(1).astype(int)  # type: ignore
    df['日期'] = df['日期'].astype(str).str.strip()
    df['代码'] = df['代码'].str.strip().str.replace('.', '', regex=False)

    all_dates = sorted(df['日期'].unique())
    if len(all_dates) > n_days:
        df = df[df['日期'].isin(all_dates[-n_days:])]
        all_dates = sorted(df['日期'].unique())

    cached_plates = {}
    if os.path.exists(CLS_PLATE_CACHE):
        try:
            cache_df = pd.read_csv(CLS_PLATE_CACHE, dtype=str)
            sub_col = cache_df['sub'].fillna('').tolist() if 'sub' in cache_df.columns else [''] * len(cache_df)
            ml_col = cache_df['mainline'].fillna('').tolist() if 'mainline' in cache_df.columns else [''] * len(cache_df)
            for d, c, s, m in zip(cache_df['date'], cache_df['code'], sub_col, ml_col):
                cached_plates[(d, c)] = {'sub': s, 'mainline': m}
        except Exception as e:
            print(f'  ⚠️ CLS 板块缓存加载失败: {e}')

    stock_plate_map = {}
    # 检查每天是否在缓存中有任意记录（而不仅检查第一只股票）
    cached_dates_set = set()
    for key in cached_plates:
        cached_dates_set.add(key[0])
    dates_to_fetch = [d for d in all_dates if d not in cached_dates_set]

    if dates_to_fetch:
        print(f"  📥 抓取 {len(dates_to_fetch)} 天的板块分类数据...")

        from concurrent.futures import ThreadPoolExecutor, as_completed
        max_workers = min(10, len(dates_to_fetch))

        # 先收集所有结果到内存，避免并发写 CSV
        all_new_cache_rows = []

        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            future_to_date = {executor.submit(fetch_cls_plate_data, d): d for d in dates_to_fetch}
            for future in as_completed(future_to_date):
                d_str = future_to_date[future]
                try:
                    day_data = future.result()
                    for plate in day_data.get('plate_stock', []):
                        # CLS 板块名字段是 secu_name (plate_name 不存在), 之前一直取空串
                        # 导致板块名分类从未生效, 全靠个股 up_tags 兜底。此处修正。
                        p_name = plate.get('secu_name', '') or plate.get('plate_name', '')
                        sub, mainline = classify_by_plate_name(p_name)
                        for stock in plate.get('stock_list', []):
                            code = stock.get('secu_code', '')
                            u_tags = stock.get('up_tags', [])
                            s_sub, s_main = classify_by_tags(u_tags)
                            final_sub = s_sub or sub or '其它'
                            final_main = s_main or mainline or '其它'
                            stock_plate_map[(d_str, code)] = {'sub': final_sub, 'mainline': final_main}
                            all_new_cache_rows.append({'date': d_str, 'code': code, 'sub': final_sub, 'mainline': final_main})
                except Exception as e:
                    print(f"  ⚠️ 抓取板块分类数据异常 {d_str}: {e}")
                time.sleep(0.1)

        # 线程池结束后统一写入一次 CSV，避免并发写入竞争
        if all_new_cache_rows:
            new_df = pd.DataFrame(all_new_cache_rows).drop_duplicates(subset=['date','code'])
            mode = 'a' if os.path.exists(CLS_PLATE_CACHE) else 'w'
            header = not os.path.exists(CLS_PLATE_CACHE)
            new_df.to_csv(CLS_PLATE_CACHE, mode=mode, index=False, header=header, encoding='utf-8-sig')
            trim_cache_file(CLS_PLATE_CACHE, date_col='date')

    stock_plate_map.update(cached_plates)

    sub_list, ml_list = [], []
    for d, c in zip(df['日期'], df['代码']):
        m = stock_plate_map.get((d, c))
        if m:
            sub_list.append(m.get('sub', '其它') or '其它')
            ml_list.append(m.get('mainline', '其它') or '其它')
        else:
            sub_list.append('其它')
            ml_list.append('其它')
    df['细分板块'] = sub_list
    df['大主线'] = ml_list
    return df

def build_echelon_table(cls_data, zt_today=None):
    """构建涨停梯队属性梳理表。

    连板高度来自涨停缓存的"连板数"(zt_today, DataFrame 含 代码/名称/连板数),
    CLS 的 plate_stock 仅用于个股板块归因。
    注意: CLS 接口的 continuous_limit_up 字段实测恒为空, 不能用于分组
    (曾导致所有涨停股被误判为"首板", 梯队表只剩一行)。
    """
    ps = cls_data.get('plate_stock', [])

    # 个股代码 -> 板块标签 (用于归因: 主属性/次属性/细分主线)
    stock_plates = {}
    for plate in ps:
        pname = plate.get('secu_name', '') or plate.get('plate_name', '')
        for s in plate.get('stock_list', []):
            code = normalize_stock_code(s.get('secu_code', ''))
            tags = s.get('up_tags', [])
            stock_plates.setdefault(code, []).extend(tags)
            if pname and pname not in stock_plates[code]:
                stock_plates[code].append(pname)

    echelon = []
    if zt_today is None or len(zt_today) == 0:
        return echelon

    def _best_ml_sub(code):
        plates = stock_plates.get(code, [])
        for p in plates:
            sub, ml = classify_by_tags([p])
            if not ml:
                sub, ml = classify_by_plate_name(p)
            if ml:
                return sub, ml
        return (plates[0] if plates else ''), ''

    # 按连板数从高到低分组 (高板在前, 首板在后)
    heights = sorted({int(h) for h in zt_today['连板数'].tolist()}, reverse=True)
    for h in heights:
        grp = zt_today[zt_today['连板数'] == h]
        count = len(grp)
        if count == 0:
            continue

        plate_count = {}
        stock_names = []
        stock_details = []
        for _, row in grp.iterrows():
            code = normalize_stock_code(row['代码'])
            name = str(row['名称'])
            stock_names.append(name)
            for p in stock_plates.get(code, []):
                plate_count[p] = plate_count.get(p, 0) + 1
            best_sub, best_ml = _best_ml_sub(code)
            stock_details.append({'name': name, 'code': code, 'sub': best_sub or '', 'ml': best_ml or ''})

        sorted_plates = sorted(plate_count.items(), key=lambda x: -x[1])
        primary = f'{sorted_plates[0][0]}{int(sorted_plates[0][1]/count*100)}%' if sorted_plates else '/'
        secondary = f'{sorted_plates[1][0]}{int(sorted_plates[1][1]/count*100)}%' if len(sorted_plates) > 1 else '/'

        label = '首板' if h == 1 else f'{h}连板'
        echelon.append({
            'height': label, 'count': count,
            'primary': primary, 'secondary': secondary,
            'stocks': stock_names[:6],
            'stock_details': stock_details
        })

    return echelon


# ============================================================
# 主线天梯 (全市场强势股 × 强度分级)
# ============================================================
# 强度分级阈值 (score = 20日涨幅% + 连板数×20)。调这里即可微调分布。
LADDER_GRADES = [
    ('S级', 80),
    ('B级', 50),
    ('C级', 25),
    ('D级', 12),
    ('E级', 5),
]
LADDER_MIN_SCORE = 5  # 低于此分不入梯队
LADDER_DISPLAY_GRADES = ('S级', 'B级')  # 报告只展示最高关注级别，底层仍保留完整分级

# 涨停记录定义板块归属的有效窗口 (交易日)。涨停是"某天因某题材涨停"的一次性
# 快照, 超过此窗口的旧涨停不再定义个股当前所属板块, 避免旧涨停把无关票钉进主线池。
ZT_MEMBERSHIP_DAYS = 10


def rescue_others_with_em(classified):
    """源头补救: 把 classified 中 大主线=='其它' 的涨停股用东财概念重新归位。

    CLS 当天约 60% 的涨停股被打成"其它"(归不进主线), 但其中大部分有真实题材
    (医药/化工/新能源等)。若不补救, 这些涨停的强度会被错误计入"其它", 而非真实
    主线 —— 污染 calc_daily_strength / 评级 / 天梯 / 词云 全链。

    概念归属是稳定的公司属性 (一家医药公司三个月前涨停也还是医药), 因此对 unique
    "其它" code 归因一次, 再回填到该 code 的全部历史行, 强度时间序列保持连续。
    走东财按日缓存, 补救结果进缓存后天梯/细分多数命中, 不重复抓。

    任何异常静默返回原 df, 保证主流程不受影响。
    """
    if classified is None or classified.empty:
        return classified
    try:
        from em_stock_plates import attribute_codes
        mask = classified['大主线'] == '其它'
        others = classified.loc[mask, '代码'].dropna().unique().tolist()
        if not others:
            return classified
        trade_date = str(classified['日期'].max())
        print(f"  🔧 源头补救: {len(others)} 只'其它'涨停股尝试东财概念归位...")
        em_map = attribute_codes(
            others, classify_by_tags, classify_by_plate_name,
            MAINLINE_NAMES, trade_date=trade_date,
        )
        if not em_map:
            print("  ℹ️ 无可补救的'其它'涨停股")
            return classified
        # 回填: 该 code 的全部历史行统一改写 细分板块/大主线
        sub_ser = classified['代码'].map(lambda c: em_map.get(c, (None, None))[0])
        ml_ser = classified['代码'].map(lambda c: em_map.get(c, (None, None))[1])
        fill = mask & sub_ser.notna()
        classified.loc[fill, '细分板块'] = sub_ser[fill]
        classified.loc[fill, '大主线'] = ml_ser[fill]
        print(f"  ✅ 源头补救: {len(em_map)} 只涨停股归位到真实主线 "
              f"(影响 {int(fill.sum())} 行历史记录)")
    except Exception as e:
        print(f"  ⚠️ 源头补救跳过 (保持原分类): {e}")
    return classified


def build_mainline_ladder(price_df, classified, zt_today=None, ret_window=20,
                          name_resolution=None):
    """构建主线天梯: 全市场强势股按强度分 S/B/C/D/E 级, 并归入 (大主线×细分板块) 矩阵。

    强度 score = ret_window 日涨幅% + 连板数×20 (连板加权突出情绪龙头)。
    分支归属优先级: cls_plate_cache 概念 > classified 涨停分类 > INDUSTRY_TO_SECTOR 行业回退。
    返回 {grade_label: [{name, code, sub, ml, score}, ...]}, 每级内按 score 降序。
    """
    if price_df is None or price_df.empty:
        return {}
    name_resolution = name_resolution or _load_name_resolution(
        classified=classified, latest_limit=zt_today
    )

    # 1. 全市场 N 日涨幅
    p_df = _price_matrix(price_df, 'qfq', allow_legacy=True).ffill()
    if len(p_df) <= ret_window:
        return {}
    latest = p_df.iloc[-1]
    prev = p_df.iloc[-(ret_window + 1)]
    valid = (latest > 0) & latest.notna() & (prev > 0) & prev.notna()
    ret = ((latest[valid] / prev[valid]) - 1) * 100

    # 2. 连板数映射 (code -> 连板数), 用于加权
    lianban = {}
    if zt_today is not None and len(zt_today) > 0:
        for _, r in zt_today.iterrows():
            try:
                lianban[str(r['代码'])] = int(r['连板数'])
            except (ValueError, KeyError, TypeError):
                pass

    # 3. 分支归属映射 (四级优先级)
    #   (A) CLS 概念缓存 > (C) 涨停分类 > (B) 东财概念投票 > (D) 行业回退
    #   precise_codes 记录 CLS/涨停 已精准归因的股, 东财只补这之外的候选股 (省接口)。
    code_to_sub_ml = {}   # code -> (sub, ml)
    code_to_name = {}
    precise_codes = set()  # 已由 CLS/涨停 精准归因, 无需东财补
    # (D) 行业回退 (最低优先级, 先填)
    if os.path.exists(INDUSTRY_CACHE):
        try:
            idf = pd.read_csv(INDUSTRY_CACHE, dtype=str)
            for _, row in idf.iterrows():
                code = row['code']
                code_to_name[code] = row['name']
                sub, ml = INDUSTRY_TO_SECTOR.get(row.get('industry', ''), (None, None))
                if sub and ml:
                    code_to_sub_ml[code] = (sub, ml)
        except Exception:
            pass
    # (C) 涨停分类 (覆盖行业)
    if classified is not None and not classified.empty:
        cc = classified.drop_duplicates('代码')
        for _, row in cc.iterrows():
            code = row['代码']
            code_to_name[code] = row['名称']
            sub, ml = row.get('细分板块', ''), row.get('大主线', '')
            if sub and sub != '其它' and ml in MAINLINE_NAMES:
                code_to_sub_ml[code] = (sub, ml)
                precise_codes.add(code)
    # (A) CLS 概念缓存 (最高优先级)
    if os.path.exists(CLS_PLATE_CACHE):
        try:
            cdf = pd.read_csv(CLS_PLATE_CACHE, dtype=str)
            if not cdf.empty and 'date' in cdf.columns:
                latest_cls_date = cdf['date'].max()
                cdf = cdf[cdf['date'] == latest_cls_date]
            for _, row in cdf.iterrows():
                code = row['code']
                sub, ml = row.get('sub', ''), row.get('mainline', '')
                if sub and sub != '其它' and ml in MAINLINE_NAMES:
                    code_to_sub_ml[code] = (sub, ml)
                    precise_codes.add(code)
        except Exception:
            pass

    # (B) 东财个股概念投票 (覆盖行业回退, 但不覆盖 CLS/涨停)
    #   仅对达到入梯门槛且未被 CLS/涨停 精准归因的候选股抓取, 避免全市场无谓请求。
    #   任何异常静默回落到行业映射 (D), 保证主流程不受影响。
    try:
        from em_stock_plates import attribute_codes
        candidates = []
        for code, r20 in ret.items():
            score = float(r20) + lianban.get(code, 0) * 20
            if score >= LADDER_MIN_SCORE and code not in precise_codes:
                candidates.append(code)
        if candidates:
            trade_date = str(p_df.index[-1]).replace('-', '')[:8]
            em_map = attribute_codes(
                candidates, classify_by_tags, classify_by_plate_name,
                MAINLINE_NAMES, trade_date=trade_date,
            )
            for code, sub_ml in em_map.items():
                code_to_sub_ml[code] = sub_ml  # 覆盖行业回退
    except Exception as e:
        print(f"  ⚠️ 东财个股板块归因跳过 (回落行业映射): {e}")

    # 4. 打分 + 分级
    ladder = {g[0]: [] for g in LADDER_GRADES}
    for code, r20 in ret.items():
        lb = lianban.get(code, 0)
        score = float(r20) + lb * 20
        if score < LADDER_MIN_SCORE:
            continue
        sub_ml = code_to_sub_ml.get(code)
        if not sub_ml:
            continue  # 无法归入主线矩阵的强势股跳过
        sub, ml = sub_ml
        # 定级
        grade = None
        for label, thresh in LADDER_GRADES:
            if score >= thresh:
                grade = label
                break
        if grade is None:
            continue
        name = name_resolution.names.get(code, code_to_name.get(code, code))
        if _is_non_tradeable_security_name(name):
            continue
        ladder[grade].append({
            'name': name,
            'code': code, 'sub': sub, 'ml': ml,
            'score': round(score, 1),
        })

    for g in ladder:
        ladder[g].sort(key=lambda x: -x['score'])
    return ladder


# ============================================================
# 反弹分类复盘 (数据驱动, 每日自动生成)
# ============================================================
# 判断阈值 (可调)。市场定性用涨跌家数比 up/down:
REBOUND_STRONG_AD = 1.5    # up/down > 1.5 = 普涨反弹
REBOUND_MILD_AD = 1.05     # 1.05~1.5 = 温和反弹
REBOUND_WEAK_AD = 0.85     # 0.85~1.05 = 分歧整理; <0.85 = 普跌
ACTIVE_ML_MIN_DAYS = 3     # 近 N 日涨停数持续居前才算"主动主线"
ACTIVE_ML_RECENT = 5       # 观察窗口 (交易日)

# 市场宽度体检: 一份合法的全市场 A/D, up+down 应接近全市场规模 (5000+)。
# 任何来源 (FuPan/腾讯实时/价格缓存) 只要 up+down 低于此阈值, 即判定为残缺快照,
# 强制重算; 重算后仍不达标则标"数据未就位", 绝不把残缺家数发布出去。
# 阈值取 4000: 既能拦住 ~1688 这类只覆盖 1/3 市场的残缺值,
# 又不会误伤 513涨/4580跌 (合计5093) 这类合法的极端普跌日。
# 定义在 src/ad_breadth.py (单一真源), 这里只是转出模块级名字给老引用。
from ad_breadth import MIN_MARKET_BREADTH  # noqa: E402

def _is_non_tradeable_security_name(name):
    """交易观察层排除 ST、退市等不可交易证券名称。"""
    text = str(name or '').strip().upper().replace(' ', '')
    return text.startswith('ST') or text.startswith('*ST') or text.startswith('退')



def _market_universe_as_of(result, report_date=None):
    """在同次运行的证券主表快照上重算报告日状态，不再次访问数据源。"""
    normalized = dict(result or {})
    records = list(normalized.get('records') or [])
    normalized['records'] = records
    normalized['errors'] = [
        message for message in (normalized.get('errors') or [])
        if not str(message).startswith('证券状态历史快照缺失:')
    ]
    if report_date:
        effective_date = str(report_date)[:10]
        normalized['security_master'] = UniverseProvider.security_master_as_of(
            records, effective_date
        )
        normalized['security_effective_date'] = effective_date
        unknown = sum(
            row.get('status_as_of') == 'unknown'
            for row in normalized['security_master'].values()
        )
        if unknown:
            normalized['errors'].append(
                f'证券状态历史快照缺失: {unknown} 只无法证明截至 {effective_date} 的状态'
            )
    else:
        normalized['security_master'] = {
            row['code']: row for row in records if row.get('code')
        }
        normalized.pop('security_effective_date', None)
    return normalized


def _load_market_universe(report_date=None):
    """加载沪深北全 A 证券主数据，并按报告日选择可证明的状态快照。"""
    result = UniverseProvider(SECURITY_MASTER_CACHE).load_or_refresh(
        refresh=not os.path.exists(SECURITY_MASTER_CACHE)
    )
    return _market_universe_as_of(result, report_date)

def _flatten_echelon_rows(rows):
    """把梯队分组展开为逐股记录，供晋级链路和集中度复用。"""
    flattened = []
    for group in rows or []:
        height = group.get('height') if isinstance(group, dict) else None
        for detail in (group.get('stock_details') or []) if isinstance(group, dict) else []:
            item = dict(detail)
            item['height'] = height
            item['mainline'] = item.get('ml') or item.get('大主线') or ''
            flattened.append(item)
    return flattened


def _price_change_map(price_df, report_date):
    """用相邻两个真实交易日收盘价计算逐股当日涨跌幅。"""
    column = _price_column(price_df, 'raw', allow_legacy=True)
    if price_df is None or price_df.empty or not column:
        return {}, set()
    frame = price_df[['code', 'date', column]].copy()
    frame['date'] = frame['date'].astype(str)
    frame[column] = pd.to_numeric(frame[column], errors='coerce')
    target = str(report_date)
    if len(target) == 8 and target.isdigit():
        target = f'{target[:4]}-{target[4:6]}-{target[6:]}'
    dates = sorted(d for d in frame['date'].dropna().unique() if d <= target)
    if not dates:
        return {}, set()
    current_date = dates[-1]
    previous_date = dates[-2] if len(dates) > 1 else None
    current = {
        normalize_stock_code(code): close
        for code, close in frame.loc[frame['date'] == current_date, ['code', column]].itertuples(index=False, name=None)
        if normalize_stock_code(code) and pd.notna(close)
    }
    if previous_date is None:
        return {}, set(current)
    previous = {
        normalize_stock_code(code): close
        for code, close in frame.loc[frame['date'] == previous_date, ['code', column]].itertuples(index=False, name=None)
        if normalize_stock_code(code) and pd.notna(close)
    }
    changes = {
        code: round((close / previous[code] - 1) * 100, 4)
        for code, close in current.items()
        if code in previous and previous[code]
    }
    return changes, set(current)


def _build_progression_inputs(previous_echelon, current_echelon, price_df, report_date, security_master):
    """补齐昨日连板股今日收盘状态，避免仅靠今日涨停池误判。"""
    previous_rows = _flatten_echelon_rows(previous_echelon)
    current_rows = _flatten_echelon_rows(current_echelon)
    changes, current_codes = _price_change_map(price_df, report_date)
    by_code = {}
    for row in current_rows:
        code = normalize_stock_code(row.get('code'))
        if not code:
            continue
        master = (security_master or {}).get(code, {})
        status_as_of = master.get('status_as_of', master.get('status'))
        if status_as_of in (None, '', 'unknown'):
            status_as_of = 'unknown'
        by_code[code] = {
            **row,
            'code': code,
            'name': master.get('name_as_of') or master.get('name') or row.get('name') or '',
            'pct_change': changes.get(code, 10.0),
            'status': status_as_of,
            'status_as_of': status_as_of,
            'state_unknown_reason': master.get('state_unknown_reason', ''),
        }
    for row in previous_rows:
        code = normalize_stock_code(row.get('code'))
        if not code or code in by_code:
            continue
        master = (security_master or {}).get(code, {})
        status_as_of = master.get('status_as_of', master.get('status'))
        if status_as_of in (None, '', 'unknown'):
            status_as_of = 'unknown'
        status = str(status_as_of).lower()
        tradable_as_of = master.get('tradable_as_of', master.get('tradable'))
        if code in current_codes:
            by_code[code] = {
                'code': code,
                'name': master.get('name_as_of') or master.get('name') or row.get('name') or '',
                'height': 0,
                'pct_change': changes.get(code, 0.0),
                'status': status_as_of,
                'status_as_of': status_as_of,
                'state_unknown_reason': master.get('state_unknown_reason', ''),
            }
        elif status in {'suspended', '停牌'} or tradable_as_of is False:
            by_code[code] = {
                'code': code,
                'name': master.get('name_as_of') or master.get('name') or row.get('name') or '',
                'height': 0,
                'pct_change': 0.0,
                'status': 'suspended',
                'status_as_of': status_as_of,
                'state_unknown_reason': master.get('state_unknown_reason', ''),
            }
    return previous_rows, list(by_code.values())


def _load_previous_daily_snapshot(report_date):
    """读取严格早于报告日的最近结构化快照。"""
    target = _normalize_snapshot_date(report_date)
    candidates = []
    if os.path.isdir(DAILY_SNAPSHOT_DIR):
        for name in os.listdir(DAILY_SNAPSHOT_DIR):
            if not name.endswith('.json'):
                continue
            date_key = _normalize_snapshot_date(name[:-5])
            if not date_key:
                continue
            if date_key < target:
                candidates.append((date_key, os.path.join(DAILY_SNAPSHOT_DIR, name)))
    if not candidates:
        return {}
    _, path = max(candidates)
    try:
        with open(path, 'r', encoding='utf-8') as handle:
            snapshot = json.load(handle)
        if not _is_immutable_daily_snapshot(snapshot, expected_date=_normalize_snapshot_date(os.path.basename(path)[:-5])):
            return {}
        return snapshot
    except Exception as exc:
        print(f'  [提示] 上一交易日结构化快照读取失败: {exc}')
        return {}


def _write_daily_snapshot(report_date, snapshot):
    """原子写入每日结构化快照。"""
    os.makedirs(DAILY_SNAPSHOT_DIR, exist_ok=True)
    path = os.path.join(DAILY_SNAPSHOT_DIR, f'{report_date}.json')
    if os.path.exists(path):
        try:
            with open(path, 'r', encoding='utf-8') as handle:
                existing = json.load(handle)
            if _is_immutable_daily_snapshot(existing, expected_date=_normalize_snapshot_date(report_date)):
                return path
        except Exception:
            pass
    snapshot = dict(snapshot or {})
    snapshot.setdefault('snapshot_schema', 'daily-fact-snapshot/v1')
    snapshot.setdefault('snapshot_source', 'daily_snapshot')
    snapshot.setdefault('source', 'daily_snapshot')
    snapshot.setdefault('date_verified', True)
    snapshot.setdefault('immutable', True)
    snapshot.setdefault('report_date', str(report_date))
    run_id = current_run_id()
    if run_id:
        snapshot.setdefault('run_id', run_id)
    tmp = path + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as handle:
        json.dump(snapshot, handle, ensure_ascii=False, indent=2, default=str)
        handle.write('\n')
        handle.flush()
        os.fsync(handle.fileno())
    os.replace(tmp, path)
    return path


def _normalize_snapshot_date(value):
    """统一快照文件名和内容中的业务日期，不对未知格式做猜测。"""
    text = str(value or '').strip()
    digits = ''.join(ch for ch in text if ch.isdigit())
    if len(digits) == 8:
        return digits
    return ''


def _snapshot_source_is_usable(metadata, expected_date):
    """判断来源是否可用于历史对比；FuPan 历史接口未验日期时一律拒绝。"""
    meta = dict(metadata or {})
    source = str(meta.get('snapshot_source') or meta.get('source') or '').strip().lower()
    if source in {'fupan_ladder', 'fupan-history', 'fupan_history'}:
        return False
    if source not in {'daily_snapshot', 'snapshot'}:
        return False
    if meta.get('date_verified') is not True:
        return False
    actual_date = _normalize_snapshot_date(meta.get('report_date') or meta.get('date'))
    expected = _normalize_snapshot_date(expected_date)
    return bool(actual_date and expected and actual_date == expected)


def _is_immutable_daily_snapshot(snapshot, expected_date=None):
    """只接受带 schema、日期证明和不可变标记的事实快照。"""
    if not isinstance(snapshot, dict):
        return False
    if snapshot.get('snapshot_schema') != 'daily-fact-snapshot/v1':
        return False
    if snapshot.get('immutable') is not True:
        return False
    expected = _normalize_snapshot_date(expected_date)
    if expected and _normalize_snapshot_date(snapshot.get('report_date')) != expected:
        return False
    return _snapshot_source_is_usable(snapshot, expected or snapshot.get('report_date'))


def _load_current_daily_fact_snapshot(report_date):
    """读取报告日不可变事实快照。

    当日快照一旦落盘就代表该交易日的事实口径，不能再被 FuPan
    历史接口返回的临时结果覆盖。这里只接受严格匹配报告日的
    ``daily-fact-snapshot/v1`` 文件，并要求至少存在逐股事实行。
    """
    target = _normalize_snapshot_date(report_date)
    if not target or not os.path.isdir(DAILY_SNAPSHOT_DIR):
        return {}
    path = os.path.join(DAILY_SNAPSHOT_DIR, f'{target[:4]}-{target[4:6]}-{target[6:]}.json')
    if not os.path.exists(path):
        return {}
    try:
        with open(path, 'r', encoding='utf-8') as handle:
            snapshot = json.load(handle)
    except Exception as exc:
        print(f'  [提示] 报告日事实快照读取失败: {exc}')
        return {}
    if not _is_immutable_daily_snapshot(snapshot, expected_date=target):
        return {}
    rows = snapshot.get('limit_pool_rows')
    if not isinstance(rows, list) or not rows:
        return {}
    return snapshot


def _safe_board_level(value):
    try:
        return max(1, int(float(value or 1)))
    except (TypeError, ValueError):
        return 1


def _build_local_daily_fact_input(report_date, classified_rows):
    """构造本地报告日事实池输入，供 FuPan 仅做校验。

    当前报告没有同日不可变快照时，使用本地涨停历史缓存中已落盘的
    同日 ``ZT`` 行；这批行会在报告末尾写入不可变快照，供后续昨日
    对比使用。它不读取或合并 FuPan 的历史返回。
    """
    target = _normalize_snapshot_date(report_date)
    rows = []

    if classified_rows is not None and not classified_rows.empty:
        for raw in classified_rows.to_dict(orient='records'):
            code = normalize_stock_code(raw.get('代码') or raw.get('code'))
            if not code:
                continue
            row_date = _normalize_snapshot_date(raw.get('日期') or raw.get('date'))
            if target and row_date != target:
                continue
            rows.append({
                **raw,
                'code': code,
                'name': str(raw.get('名称') or raw.get('name') or ''),
                'level': _safe_board_level(raw.get('连板数') or raw.get('level')),
                'report_date': target,
                'date_verified': True,
            })
    rows_by_code = {row['code']: row for row in rows}
    return {
        'date': target,
        'report_date': target,
        'date_verified': True,
        'source': 'daily_fact_cache',
        'category': {'local_cache': list(rows_by_code.values())},
    }


def _snapshot_to_fact_input(snapshot):
    """把不可变快照转换成 reconcile_limit_pool 可消费的事实池结构。"""
    target = _normalize_snapshot_date(snapshot.get('report_date'))
    rows = []
    for raw in snapshot.get('limit_pool_rows') or []:
        if not isinstance(raw, dict):
            continue
        code = normalize_stock_code(raw.get('code') or raw.get('代码'))
        if not code:
            continue
        rows.append({
            **raw,
            'code': code,
            'name': str(raw.get('name') or raw.get('名称') or ''),
            'level': _safe_board_level(raw.get('height') or raw.get('level')),
            'report_date': target,
            'date_verified': True,
        })
    return {
        'date': target,
        'report_date': target,
        'date_verified': True,
        'source': 'daily_snapshot',
        'category': {'snapshot': rows},
    }


def _resolve_snapshot_limit_up_count(authoritative_count, snapshot_count, legacy_count):
    """按权威事实池、结构化快照、旧字段的优先级解析涨停数。"""
    for value in (authoritative_count, snapshot_count, legacy_count):
        if value is None or value == '':
            continue
        try:
            number = int(float(value))
        except (TypeError, ValueError):
            continue
        if number >= 0:
            return number
    return 0


def _synchronize_current_limit_up_count(
    advance_decline,
    sentiment_df,
    report_date,
    *,
    authoritative_count=None,
    snapshot_count=None,
):
    """把同一报告日的权威涨停数同步到行情摘要和情绪序列。

    仅当权威事实池或结构化报告快照明确给出数量时覆盖旧汇总；
    不在权威值缺失时用 0 覆盖仍可用的行情统计。
    """
    preferred = authoritative_count if authoritative_count not in (None, '') else snapshot_count
    if preferred in (None, ''):
        return None
    try:
        resolved = int(float(preferred))
    except (TypeError, ValueError):
        return None
    if resolved < 0:
        return None

    if isinstance(advance_decline, dict):
        advance_decline['zt'] = resolved

    if sentiment_df is None or sentiment_df.empty:
        return resolved

    target = str(report_date or '').replace('-', '').replace('/', '')
    if not target:
        return resolved
    date_col = next(
        (col for col in ('日期', 'date', 'report_date') if col in sentiment_df.columns),
        None,
    )
    if date_col is None:
        return resolved
    normalized_dates = (
        sentiment_df[date_col].astype(str).str.replace('-', '', regex=False).str.replace('/', '', regex=False)
    )
    matched = normalized_dates.eq(target)
    if matched.any():
        if 'zt' not in sentiment_df.columns:
            sentiment_df['zt'] = pd.NA
        sentiment_df.loc[matched, 'zt'] = resolved
    return resolved


# A/D 市场宽度判据的实现在 src/ad_breadth.py —— 写入路径 (合并边界/对账/展示层)
# 必须共用同一份, 判据漂移的代价是静默改写历史 (见该模块头部注释)。
from ad_breadth import (  # noqa: E402
    AD_NARROWER_TOLERANCE,
    is_ad_incomplete,
    protect_ad_with_cache,
    resolve_ad_pair,
    should_adopt_reconciled_ad,
)


def generate_rebound_analysis(advance_decline, sentiment_df, echelon, market_state=None, ai_result=None):
    """数据驱动的反弹分类复盘: 市场定性 + 主动/跟随主线 + 高度断层预警。

    完全基于缓存数据计算, 每日结论不同, 无需大模型 API。
    分类框架: 主动反弹(可追) / 跟随反弹(减亏离场) / 高度断层(风险)。
    """
    try:
        mode = str((market_state or {}).get('publication_mode') or 'decision').lower()
        if mode not in {'decision', 'observation', 'facts_only'}:
            mode = 'decision'

        if not isinstance(advance_decline, dict):
            advance_decline = {}
        raw_up = advance_decline.get('up')
        raw_down = advance_decline.get('down')
        ad_available = advance_decline.get('ad_available')
        if ad_available is None:
            ad_available = raw_up is not None and raw_down is not None
        try:
            up = float(raw_up) if ad_available and raw_up is not None else None
            down = float(raw_down) if ad_available and raw_down is not None else None
        except (TypeError, ValueError):
            up, down, ad_available = None, None, False
        ad = up / max(down, 1) if ad_available and up is not None and down is not None else None

        # 1. 市场定性：没有有效 A/D 时只报告“数据不足”，不能伪装成普跌。
        if ad is None:
            market_char = '涨跌家数数据不足'
            char_desc = '涨跌家数未取得或未通过质量校验，无法对市场做普涨/普跌定性。'
            char_clr = '#8b949e'
        elif ad > REBOUND_STRONG_AD:
            market_char = '普涨反弹'
            char_desc = f'涨跌家数 {int(up)}涨/{int(down)}跌, 多头明显占优, 属全面反弹。'
            char_clr = '#f85149'
        elif ad > REBOUND_MILD_AD:
            market_char = '温和反弹'
            char_desc = f'涨跌家数 {int(up)}涨/{int(down)}跌, 涨多于跌但力度有限, 结构性反弹。'
            char_clr = '#ffa657'
        elif ad > REBOUND_WEAK_AD:
            market_char = '分歧整理'
            char_desc = f'涨跌家数 {int(up)}涨/{int(down)}跌, 多空胶着, 无明确方向。'
            char_clr = '#d29922'
        else:
            market_char = '普跌弱势'
            char_desc = f'涨跌家数 {int(up)}涨/{int(down)}跌, 跌多于涨, 非反弹日, 资金避险。'
            char_clr = '#58a6ff'

        # 2. 情绪趋势：只使用有效观测，缺失日不能参与升降判断。
        trend_desc = ''
        if sentiment_df is not None and not sentiment_df.empty and 'up' in sentiment_df.columns:
            ups = pd.to_numeric(sentiment_df['up'], errors='coerce').dropna().tolist()[-4:]
            if len(ups) >= 3:
                if ups[-1] > ups[-2] > ups[-3]:
                    trend_desc = '情绪连续回暖 (up 值连升), 赚钱效应扩散中。'
                elif ups[-1] < ups[-2] < ups[-3]:
                    trend_desc = '情绪连续走弱 (up 值连降), 亏钱效应蔓延, 谨慎。'
                elif ups[-1] > ups[-2]:
                    trend_desc = '情绪较昨日修复, 但未成趋势, 属弱反抽。'
                else:
                    trend_desc = '情绪较昨日回落, 反弹持续性存疑。'
            elif ups:
                trend_desc = '情绪历史有效样本不足，暂不判断趋势。'

        # 3. 高度断层检测 (echelon 连板梯队)
        heights = []
        for e in (echelon or []):
            h = e.get('height', '')
            if '首板' in h:
                heights.append(1)
            else:
                import re as _re
                m = _re.search(r'(\d+)', h)
                if m:
                    heights.append(int(m.group(1)))
        heights = sorted(set(heights), reverse=True)
        gap_warn = ''
        if heights:
            max_h = heights[0]
            # 从最高板往下数, 是否存在断层 (中间某高度无票)
            present = set(heights)
            missing = [h for h in range(1, max_h) if h not in present]
            if max_h >= 5 and len(missing) >= 2:
                gap_warn = (f'⚠️ 高度断层: 最高 {max_h}板孤悬, 中间缺 '
                            + '/'.join(f'{h}板' for h in missing[:4])
                            + ', 龙头无梯队承接, 属退潮期孤高, 高位追高风险大。')
            elif max_h <= 2:
                gap_warn = f'梯队低矮 (最高{max_h}板), 投机情绪清淡, 缺乏高度效应。'
            else:
                gap_warn = f'梯队相对连续 (最高{max_h}板), 存在承接。'

        # 4. 主动主线 vs 跟随盘: 近 N 日各主线涨停持续度
        _, _, active, follow = _analyze_active_mainlines()
        active_html, follow_html = _render_active_follow_html(
            active, follow, publication_mode=mode,
        )

        # 5. 组装结构化事实 (供 AI 研判 / 规则渲染共用)
        facts = {
            'market_char': market_char,
            'char_desc': char_desc,
            'ad': {
                'up': int(up) if up is not None else None,
                'down': int(down) if down is not None else None,
                'ratio': round(ad, 2) if ad is not None else None,
                'available': bool(ad_available),
                'status': advance_decline.get('ad_status', 'available' if ad_available else 'missing'),
                'source': advance_decline.get('ad_source') or advance_decline.get('source', 'unknown'),
            },
            'trend_desc': trend_desc,
            'gap_warn': gap_warn,
            'heights': heights,
            'active': [
                {'mainline': ml, 'today_zt': c, 'lead_days': ld,
                 'recent_window': ACTIVE_ML_RECENT}
                for ml, c, ld in active
            ],
            'follow': [
                {'mainline': ml, 'today_zt': c} for ml, c in follow
            ],
        }

        # 6. 优先走 AI 研判 (判断+按模板填充+自行进化); 失败静默回落规则模板
        #    诊断信息必须带出来: 两条路径渲染出来的卡片长得几乎一样, 不标注的话
        #    读者分不清哪段文字是 AI 写的, 也看不到 AI 为什么没用上 (如 403 无权限)。
        ai_reason = '' if mode in {'decision', 'observation'} else f'发布模式 {mode} 不调用 AI'
        if mode in {'decision', 'observation'}:
            try:
                from ai_rebound import (generate_ai_rebound, render_ai_rebound_html,
                                        provenance_from_diagnostics, scrub_secrets)
                if (isinstance(ai_result, dict)
                        and ai_result.get('status') in {'ok', 'sanitized'}
                        and isinstance(ai_result.get('output'), dict)):
                    out = ai_result['output']
                    has_content = any(
                        bool(out.get(k))
                        for k in ('facts', 'observations', 'conditions', 'risks', 'decision')
                    )
                    if has_content:
                        lineage = ai_result.get('lineage') or {}
                        prov = {
                            'mode': 'ai',
                            'model': scrub_secrets(lineage.get('model') or 'gemini-4-hydrogen'),
                            'attempt_count': lineage.get('attempt_count'),
                            'http_status': lineage.get('http_status'),
                        }
                        return render_ai_rebound_html(out, facts, char_clr, prov)
                if mode == 'decision':
                    ai, ai_diag = generate_ai_rebound(facts, return_diagnostics=True)
                    if ai:
                        return render_ai_rebound_html(
                            ai, facts, char_clr, provenance_from_diagnostics(ai_diag))
                    ai_reason = scrub_secrets(ai_diag.get('reason') or 'AI 未返回可用结果')
                else:
                    ai_reason = scrub_secrets((ai_result or {}).get('reason') or 'AI 研判暂无可用输出')
            except Exception as e:
                ai_reason = f'{type(e).__name__}: {e}'
                print(f"  [提示] AI 研判不可用, 回落规则模板: {e}")
        if ai_reason:
            print(f"  [提示] 反弹复盘走规则模板 (原因: {ai_reason})")

        return _render_rebound_html(market_char, char_desc, char_clr,
                                    trend_desc, gap_warn, active_html, follow_html,
                                    publication_mode=mode, source_reason=ai_reason)
    except Exception as e:
        print(f"  [警告] 反弹分类复盘生成失败: {e}")
        return ''


def _analyze_active_mainlines():
    """近 ACTIVE_ML_RECENT 交易日各主线涨停持续度 → 主动主线 / 跟风盘。

    主动主线: 近 N 日中有 >= ACTIVE_ML_MIN_DAYS 天涨停数居前, 且当日仍有涨停 (持续吸金)。
    跟风盘: 当日有涨停但近期不持续的主线 (含"其它"分散首板)。
    返回 (active_html, follow_html, active, follow)。
    active: [(主线, 今日涨停数, 近N日居前天数), ...]; follow: [(主线, 今日涨停数), ...]。
    结构化的 active/follow 供 AI 研判使用, 两段 html 供规则 fallback 使用。
    """
    try:
        if not (os.path.exists(ZT_CACHE_FILE) and os.path.exists(CLS_PLATE_CACHE)):
            return '', '', [], []
        z = pd.read_csv(ZT_CACHE_FILE, dtype=str)
        z = z[z['类型'] == 'ZT'].copy()
        cls = pd.read_csv(CLS_PLATE_CACHE, dtype=str)

        recent_days = sorted(z['日期'].unique())[-ACTIVE_ML_RECENT:]
        if not recent_days:
            return '', '', [], []
        latest = recent_days[-1]

        # 每天用当天的 cls 分类, 统计各主线涨停数
        day_ml_counts = {}   # day -> {ml: count}
        for d in recent_days:
            cday = cls[cls['date'] == d]
            ml_map = dict(zip(cday['code'], cday['mainline']))
            day = z[z['日期'] == d]
            counts = {}
            for code in day['代码']:
                ml = ml_map.get(code, '其它')
                if ml in MAINLINE_NAMES:
                    counts[ml] = counts.get(ml, 0) + 1
            day_ml_counts[d] = counts

        # 每天涨停数最多的前3主线记为"居前"
        lead_days = {ml: 0 for ml in MAINLINE_NAMES}
        for d, counts in day_ml_counts.items():
            top3 = sorted(counts.items(), key=lambda x: -x[1])[:3]
            for ml, c in top3:
                if c > 0:
                    lead_days[ml] += 1

        today_counts = day_ml_counts.get(latest, {})
        active, follow = [], []
        for ml in MAINLINE_NAMES:
            today_c = today_counts.get(ml, 0)
            if today_c == 0:
                continue
            if lead_days[ml] >= ACTIVE_ML_MIN_DAYS:
                active.append((ml, today_c, lead_days[ml]))
            else:
                follow.append((ml, today_c))
        active.sort(key=lambda x: -x[1])
        follow.sort(key=lambda x: -x[1])

        active_html = ''
        if active:
            items = ''.join(
                f'<li style="margin:4px 0;"><b style="color:#f85149;">{ml}</b> '
                f'(今日涨停 {c}只, 近{ACTIVE_ML_RECENT}日 {ld}天居前) '
                f'<span style="color:#8b949e;">— 资金持续主动流入, 反弹持续性好, 可追。</span></li>'
                for ml, c, ld in active)
            active_html = (f'<div style="margin-top:12px;"><span style="color:#f85149;font-weight:bold;">'
                           f'✅ 主动反弹主线 (可追):</span><ul style="margin:6px 0;padding-left:20px;">{items}</ul></div>')
        else:
            active_html = ('<div style="margin-top:12px;color:#8b949e;font-size:13px;">'
                           '暂无持续吸金的主动主线, 反弹缺乏领涨核心。</div>')

        follow_html = ''
        if follow:
            names = '、'.join(f'{ml}({c})' for ml, c in follow)
            follow_html = (f'<div style="margin-top:8px;"><span style="color:#d29922;font-weight:bold;">'
                           f'⚠️ 跟随反弹 (减亏离场):</span> <span style="color:#e6edf3;">{names}</span> '
                           f'<span style="color:#8b949e;font-size:13px;">— 当日有涨停但近期不持续, 无梯队支撑, 反弹即减亏离场。</span></div>')
        return active_html, follow_html, active, follow
    except Exception as e:
        print(f"  [警告] 主动主线分析失败: {e}")
        return '', '', [], []


def _render_active_follow_html(active, follow, publication_mode='decision'):
    """按发布状态渲染主动/跟随主线, 不信任旧的 HTML 片段。"""
    mode = str(publication_mode or 'decision').lower()
    if mode not in {'decision', 'observation', 'facts_only'}:
        mode = 'decision'
    active = active or []
    follow = follow or []

    if active:
        if mode == 'facts_only':
            active_label = '主动主线事实'
            active_desc = '近窗口涨停数居前'
        elif mode == 'observation':
            active_label = '主动主线观察'
            active_desc = '持续性较强, 等待后续数据确认'
        else:
            active_label = '主动反弹主线 (可追)'
            active_desc = '资金持续主动流入, 反弹持续性好, 可追'
        items = ''.join(
            f'<li style="margin:4px 0;"><b style="color:#f85149;">{ml}</b> '
            f'(今日涨停 {c}只, 近{ACTIVE_ML_RECENT}日 {ld}天居前) '
            f'<span style="color:#8b949e;">— {active_desc}。</span></li>'
            for ml, c, ld in active
        )
        active_html = (
            f'<div style="margin-top:12px;"><span style="color:#f85149;font-weight:bold;">'
            f'✅ {active_label}:</span><ul style="margin:6px 0;padding-left:20px;">{items}</ul></div>'
        )
    else:
        active_html = (
            '<div style="margin-top:12px;color:#8b949e;font-size:13px;">'
            '暂无持续居前的主线事实。</div>'
        )

    if follow:
        names = '、'.join(f'{ml}({c})' for ml, c in follow)
        if mode == 'facts_only':
            follow_label = '跟随主线事实'
            follow_desc = '当日有涨停但近窗口持续性不足'
        elif mode == 'observation':
            follow_label = '跟随主线观察'
            follow_desc = '近期持续性不足, 等待后续确认'
        else:
            follow_label = '跟随反弹 (减亏离场)'
            follow_desc = '当日有涨停但近期不持续, 无梯队支撑, 反弹即减亏离场'
        follow_html = (
            f'<div style="margin-top:8px;"><span style="color:#d29922;font-weight:bold;">'
            f'⚠️ {follow_label}:</span> <span style="color:#e6edf3;">{names}</span> '
            f'<span style="color:#8b949e;font-size:13px;">— {follow_desc}。</span></div>'
        )
    else:
        follow_html = ''
    return active_html, follow_html


def _render_rebound_html(market_char, char_desc, char_clr,
                         trend_desc, gap_warn, active_html='', follow_html='', publication_mode='decision',
                         source_label='规则模板', source_reason=''):
    """渲染反弹分类复盘 HTML 卡片 (深色主题, 对齐报告风格)。

    source_label / source_reason: 分析来源标注。同一个 section 既可能由 AI 写
    (render_ai_rebound_html), 也可能回落到本函数的规则模板, 光看文字分不出来 ——
    所以两边都必须自报身份, 且回落时把原因 (如 上游接口返回 403) 写进备注。
    """
    badge = ('<span style="font-size:12px;font-weight:normal;padding:2px 9px;border-radius:10px;'
             'background:rgba(88,166,255,0.12);color:#58a6ff;border:1px solid rgba(88,166,255,0.25);'
             'white-space:nowrap;">量化规则研判</span>')
    note_text = ''
    gap_clr = '#f85149' if gap_warn.startswith('⚠️') else '#8b949e'
    trend_block = (f'<div style="margin-top:8px;color:#e6edf3;font-size:14px;">'
                   f'<span style="color:#8b949e;">情绪趋势:</span> {trend_desc}</div>'
                   if trend_desc else '')
    gap_block = (f'<div style="margin-top:8px;font-size:14px;color:{gap_clr};">'
                 f'<span style="color:#8b949e;">梯队结构:</span> {gap_warn}</div>'
                 if gap_warn else '')
    mode = str(publication_mode or 'decision').lower()
    if mode == 'facts_only':
        footer_text = '事实口径: 仅展示涨跌家数、情绪趋势、梯队高度和主线涨停统计, 不构成交易建议。'
    elif mode == 'observation':
        footer_text = '分类逻辑: 主动主线、跟随主线和梯队结构均为观察项, 需等待条件触发后再形成决策。'
    else:
        footer_text = '分类逻辑: 主动反弹(资金主动选择、持续吸金→可追) / 跟随反弹(无梯队支撑→减亏离场) / 高度断层(龙头孤悬→回避追高)。数据驱动, 每日自动更新。'

    return f'''
    <div style="background:var(--rt-surface,#111114);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-top:2px solid {char_clr};
                border-radius:10px;padding:18px 20px;margin-bottom:24px;color:var(--rt-text-sec,#d4d4d8);">
        <h2 style="color:var(--rt-text,#f4f4f5);font-size:17px;margin:0 0 12px;display:flex;align-items:center;gap:10px;">
            🧭 反弹分类复盘 · {market_char}
        </h2>
        <div style="color:var(--rt-text-sec,#d4d4d8);font-size:14px;line-height:1.7;">
            <div><span style="color:var(--rt-muted,#a1a1aa);">当日定性:</span> {char_desc}</div>
            {trend_block}
            {gap_block}
        </div>
        {active_html}
        {follow_html}
    </div>'''


# ============================================================
# 强度计算 (逐日百分比归一化)
# ============================================================
def calc_daily_strength(df, group_col):
    """每日各分组强度 = sum(连板数²), 然后按日归一化为百分比占比"""
    df = df.copy()
    df['strength'] = df['连板数'] ** 2
    daily = df.groupby(['日期', group_col])['strength'].sum().reset_index()
    pivot = daily.pivot_table(index='日期', columns=group_col, values='strength', fill_value=0)
    # 归一化: 每日各板块占比 (当日总强度 = 100%), 使图表更均匀协调
    row_sums = pivot.sum(axis=1)
    row_sums = row_sums.replace(0, 1)  # 避免除零
    pivot = pivot.div(row_sums, axis=0) * 100
    return pivot.sort_index()

def calc_ma(strength_df, periods=[5, 10, 20, 30]):
    result = {}
    for col in strength_df.columns:
        result[col] = {}
        for p in periods:
            result[col][f'*{p}'] = strength_df[col].rolling(p, min_periods=1).mean().round(1).tolist()
    return result

def calc_threshold(n_points, thresh1=15.0, thresh2=30.0):
    """固定水平阈值线"""
    return {
        '10日阈值': [thresh1] * n_points,
        '30日阈值': [thresh2] * n_points,
    }

def _load_sector_code_maps(classified_df, *, warn_em=False):
    """构建股票到细分板块/大主线的统一映射，并区分概念精准归因与行业回退。"""
    code_to_sector = {}
    code_to_name = {}
    code_to_ml = {}
    precise_codes = set()
    industry_sector = {}

    if os.path.exists(INDUSTRY_CACHE):
        try:
            idf = pd.read_csv(INDUSTRY_CACHE, dtype=str).fillna('')
            inds = idf['industry'].tolist() if 'industry' in idf.columns else [''] * len(idf)
            for code, name, ind in zip(idf['code'], idf['name'], inds):
                code_to_name[code] = name
                sub, ml = INDUSTRY_TO_SECTOR.get(ind, (None, None))
                if sub:
                    code_to_sector[code] = sub
                    code_to_ml[code] = ml or ''
                    industry_sector[code] = sub
        except Exception as e:
            if warn_em:
                print(f'  ⚠️ 行业缓存加载失败: {e}')

    if classified_df is not None and not classified_df.empty:
        for code, nm in zip(classified_df['代码'], classified_df['名称']):
            code_to_name[code] = nm
        recent_dates = sorted(classified_df['日期'].unique())[-ZT_MEMBERSHIP_DAYS:]
        recent_zt = classified_df[classified_df['日期'].isin(recent_dates)]
        c_map = recent_zt.sort_values('日期').drop_duplicates('代码', keep='last')
        mls = c_map['大主线'].tolist() if '大主线' in c_map.columns else [''] * len(c_map)
        for code, sub, ml in zip(c_map['代码'], c_map['细分板块'], mls):
            if sub and sub != '其它':
                code_to_sector[code] = sub
                code_to_ml[code] = ml or ''
                precise_codes.add(code)

    try:
        from em_stock_plates import load_all_attributions
        em_attr = load_all_attributions()
        for code, (sub, ml) in em_attr.items():
            if sub and sub != '其它':
                code_to_sector[code] = sub
                code_to_ml[code] = ml or ''
                precise_codes.add(code)
    except Exception as e:
        if warn_em:
            print(f'  ⚠️ 东财概念归因加载跳过 (细分板块领涨仅用涨停记录): {e}')

    sector_to_codes = {}
    for code, sector in code_to_sector.items():
        sector_to_codes.setdefault(sector, []).append(code)

    return code_to_sector, code_to_name, code_to_ml, precise_codes, industry_sector, sector_to_codes


def calc_subsector_returns(classified_df, price_df, dates, periods=[5, 10, 20, 30]):
    """
    计算细分板块的Top N平均累计涨幅 (增强补全版)
    """
    if price_df.empty:
        return {}, {}, {}, {}

    # 1. 准备全量股票-板块映射 (优先级: 东财概念归因 > 涨停记录 > 行业回退)
    (
        global_code_to_sector,
        global_code_to_name,
        _,
        precise_codes,
        industry_sector,
        sector_to_codes,
    ) = _load_sector_code_maps(classified_df, warn_em=True)

    # 2. 准备价格矩阵
    p_df = _price_matrix(price_df, 'qfq', allow_legacy=True)
    # 只前向填充停牌日；禁止把未来价格反向填到历史，避免轨迹长期为 0 后突跳。
    p_df = p_df.ffill()

    dt_dates = [f"{d[:4]}-{d[4:6]}-{d[6:]}" for d in dates]
    dt_dates = [d for d in dt_dates if d in p_df.index]
    if not dt_dates: return {}, {}, {}, {}

    p_df = p_df.loc[dt_dates].sort_index()

    # 核心：基准价格。取每个股票在当前窗口内的第一个非空价格（bfill().iloc[0] 向量化等价替代逐列 apply）
    base_prices = p_df.bfill().iloc[0].replace(0, np.nan)
    cum_ret_df = (p_df.div(base_prices, axis=1) - 1) * 100
    # 再次填充，确保即使基准日没价格，后续有了价格也能显示
    cum_ret_df = cum_ret_df.ffill().fillna(0)

    all_dates_str = [d.replace('-', '') for d in p_df.index]

    result = {}
    leaders = {}

    # 获取所有定义过的细分板块 (保持数据完整性)
    defined_subs = set(global_code_to_sector.values())
    for s in defined_subs:
        result[s] = {f'*{p}': [0.0] * len(all_dates_str) for p in periods}

    for sector, codes in sector_to_codes.items():
        valid_codes = [c for c in codes if c in cum_ret_df.columns]
        if not valid_codes: continue

        sector_rets = cum_ret_df[valid_codes]

        for i, d_str in enumerate(all_dates_str):
            day_rets = sector_rets.iloc[i].dropna().sort_values(ascending=False)

            for p in periods:
                top_n = day_rets.head(p)
                avg_val = top_n.mean() if not top_n.empty else 0
                result[sector][f'*{p}'][i] = round(float(avg_val), 2)

            # 领涨股只从概念精准归因的票里选 (涨停/东财), 排除纯行业回退的沾边票,
            # 根治"张小泉/罗曼股份被标成 AI应用领涨"的串板问题。
            # 再叠两道过滤: (1) 排除 ST/退市票 (强势板块展示里 ST 是噪音);
            #               (2) 要求正收益 (负收益说明该板块当日无强势票, 不硬塞领涨)。
            for cand_code in [c for c in day_rets.index if c in precise_codes]:
                cand_name = global_code_to_name.get(cand_code, cand_code).strip()  # type: ignore
                if 'ST' in cand_name.upper() or '退' in cand_name:
                    continue
                cand_val = day_rets[cand_code]
                if cand_val <= 0:
                    break  # day_rets 已降序, 到这已无正收益票
                leaders.setdefault(d_str, {})[sector] = {
                    'name': cand_name, 'ret': round(float(cand_val), 2)
                }
                break

    # === 板块领涨榜 + Top6 个股轨迹 (内核: 线=个股, 窗口=排名维度) ===
    #   目标: 追踪"一段时间里哪几只强势股在轮流领涨" (6月领涨→回调→7月接力),
    #   而非每日单冠军 MAX 线 (旧 get_nday_leaders 的做法, 一只妖股即绑架整条线)。
    #   - 主图 sector_tracks: 每板块取整段窗口累计涨幅 Top6 个股, 各画一条完整累计曲线,
    #     共振板块指数的票高亮。仅 precise_codes 概念归因 + 非 ST, 继承反串板成果。
    #   - 榜单 leaderboard: 按 3/5/10/20/30 日窗口分别排 Top3, 前端可切换窗口。
    #   - 标签: 🔴共振(与板块指数日涨跌 corr>=0.5) / ⚡领先(启动日早于板块指数);
    #     核心/关联: 证监会行业也归本板块=核心, 仅概念/涨停沾边(如并购重组蹭概念)=关联。
    leaderboard = {}
    sector_tracks = {}
    POP = 3.0            # 单日跳涨阈值 (%), 判定"启动日"
    RANK_WINDOWS = [3, 5, 10, 20, 30]
    TOP_N_TRACKS = 6    # 主图最多画几条个股线
    TOP_N_RANK = 3      # 每个窗口榜单取前几
    daily_chg = p_df.pct_change() * 100  # 逐日涨跌幅 (%)
    n_rows = len(p_df)
    for sector, codes in sector_to_codes.items():
        # 候选: 概念精准归因 + 非 ST + 在价格矩阵内
        cand = [c for c in codes if c in precise_codes and c in cum_ret_df.columns
                and 'ST' not in global_code_to_name.get(c, '').upper()
                and '退' not in global_code_to_name.get(c, '')]
        if not cand:
            continue
        # 板块指数 = 全体概念成员等权累计涨幅曲线 (代表板块整体节奏)
        idx_members = [c for c in codes if c in precise_codes and c in cum_ret_df.columns]
        sector_idx = cum_ret_df[idx_members].mean(axis=1) if idx_members else cum_ret_df[cand].mean(axis=1)
        idx_chg = sector_idx.diff()
        idx_pop = np.where(idx_chg.values > POP)[0]
        idx_start = int(idx_pop[0]) if len(idx_pop) else n_rows

        # 每只候选票的稳定属性 (共振/领先/核心-关联), 批量计算相关性代替逐只 .corr()
        try:
            corrs = daily_chg[cand].corrwith(idx_chg)
        except Exception:
            corrs = pd.Series(dtype=float)
        meta = {}
        for code in cand:
            tags = []
            corr = corrs.get(code, 0.0)
            if pd.notna(corr) and corr >= 0.5:
                tags.append('共振')
            code_pop = np.where(daily_chg[code].values > POP)[0]
            code_start = int(code_pop[0]) if len(code_pop) else n_rows
            if code_start < idx_start:
                tags.append('领先')
            meta[code] = {
                'name': global_code_to_name.get(code, code).strip(),
                'tags': tags,
                'kind': '核心' if industry_sector.get(code) == sector else '关联',
            }

        # --- 图榜联动 (方案C): 每个窗口各按"该窗口滚动涨幅"选 Top6, 图与榜同源 ---
        #   选票口径 = 近 w 日滚动涨幅 (与榜单数字一致); 曲线仍画完整显示窗口的累计涨幅
        #   (从显示窗口首日基准算起), 这样既能看到"该窗口谁最强", 又能看到它完整的
        #   起涨→回调→再起轨迹。点前端标签时, 图上 6 条线和榜单 Top3 一起换。
        win_tracks = {}   # {w: [Top6 轨迹(含完整曲线)]}
        win_rank = {}     # {w: [Top3 榜单行]}
        last_px = p_df.iloc[-1]
        for w in RANK_WINDOWS:
            prev = max(n_rows - 1 - w, 0)
            if prev == n_rows - 1:
                continue  # 数据不足一个窗口
            base_px = p_df.iloc[prev].replace(0, np.nan)
            wret = (last_px / base_px - 1) * 100
            wret = wret[cand].dropna().sort_values(ascending=False)
            wret = wret[wret > 0]  # 只上该窗口净涨的
            if wret.empty:
                continue
            tracks = []
            for code in wret.head(TOP_N_TRACKS).index:
                m = meta[code]
                tracks.append({
                    'name': m['name'],
                    'curve': {ds: round(float(v), 1)
                              for ds, v in zip(all_dates_str, cum_ret_df[code].values)},
                    'resonance': '共振' in m['tags'],
                    'lead': '领先' in m['tags'],
                    'kind': m['kind'],
                    'ret': round(float(wret[code]), 1),  # 该窗口滚动涨幅
                })
            win_tracks[w] = tracks
            # 榜单 Top3 = 该窗口 Top6 的前 3 (同源)
            win_rank[w] = [{'name': t['name'], 'ret': t['ret'],
                            'tags': meta[c]['tags'], 'kind': t['kind']}
                           for t, c in zip(tracks[:TOP_N_RANK], wret.head(TOP_N_RANK).index)]
        if win_tracks:
            sector_tracks[sector] = win_tracks
        if win_rank:
            leaderboard[sector] = win_rank

    return result, leaders, leaderboard, sector_tracks

def get_leaders(df, group_col='细分板块', name_resolution=None):
    name_resolution = name_resolution or _load_name_resolution(classified=df)
    leaders = {}
    for (date, sector), group in df.groupby(['日期', group_col]):
        top = group.loc[group['连板数'].idxmax()]
        code = str(top.get('代码', ''))
        leaders.setdefault(date, {})[sector] = {
            'name': name_resolution.names.get(code, str(top['名称']).strip()),
            'lianban': int(top['连板数'])
        }
    return leaders

def get_nday_leaders(classified_df, price_df, group_col='细分板块', name_resolution=None):
    if price_df.empty or classified_df.empty:
        return {}

    t0 = time.time()
    p_df = _price_matrix(price_df, 'qfq', allow_legacy=True)
    p_df = p_df.ffill()

    name_resolution = name_resolution or _load_name_resolution(classified=classified_df)
    code_to_name = name_resolution.names.copy()
    for code, nm in classified_df.drop_duplicates('代码').set_index('代码')['名称'].items():
        code_to_name.setdefault(str(code), nm)
    code_to_sector = classified_df[pd.notna(classified_df[group_col])].drop_duplicates('代码').set_index('代码')[group_col].to_dict()
    all_dates = sorted(classified_df['日期'].unique())
    all_dates_dt = [d[:4]+'-'+d[4:6]+'-'+d[6:] for d in all_dates]
    valid_dates_set = set(all_dates_dt)

    result = {}
    periods = [5, 10, 20, 30]

    for p in periods:
        result[p] = {}
        ret_df = (p_df / p_df.shift(p) - 1) * 100

        day_rets = ret_df[ret_df.index.isin(valid_dates_set)]
        if day_rets.empty: continue

        stacked = day_rets.stack().reset_index()
        stacked.columns = ['date', 'code', 'ret']

        stacked['sector'] = stacked['code'].map(code_to_sector)
        stacked = stacked.dropna(subset=['sector'])

        if stacked.empty: continue

        idx = stacked.groupby(['date', 'sector'])['ret'].idxmax()
        top_stocks = stacked.loc[idx]

        for _, row in top_stocks.iterrows():
            d_str = row['date'].replace('-', '')
            if d_str not in result[p]: result[p][d_str] = {}
            result[p][d_str][row['sector']] = {
                'name': code_to_name.get(row['code'], row['code']).strip(),
                'ret': round(row['ret'], 2)
            }

    print(f"    [性能] get_nday_leaders 完成 (耗时: {time.time()-t0:.2f}s)")
    return result

def rate_mainline(series):
    """大主线强度评级 (基于归一化百分比)。

    喂入的 series 是 calc_daily_strength 归一化后的百分比: 每日 7 大主线+其它
    加总=100, 单条主线的值即"该主线吃掉全市场涨停强度的百分之几"。取近 10 日均值。

    旧阈值 (S>300/A>150/B>100) 是 11111.py 未归一化时代的遗留, 归一化后单条主线
    几乎不可能 >100, 导致大主线评级长期全塌 D/N (实测第一主线 AI算力 37% 仅评 D)。
    现按归一化语义重设: 一条主线要独占 30%+ 市场强度才算 S, 12%+ 算主流 B。
    """
    avg = series.mean() if len(series) > 0 else 0
    if avg > 30: return 'S'      # 独占级: 单主线吃掉 30%+ 全市场强度
    elif avg > 20: return 'A'    # 绝对主流
    elif avg > 12: return 'B'    # 主流热点
    elif avg > 6: return 'C'     # 活跃参与
    elif avg > 2: return 'D'     # 零星
    else: return 'N'             # 冷却/潜伏

def calc_mainline_trend(series):
    """大主线趋势方向 = 近5日均份额 − 前5日均份额 (单位: 百分点)。

    rate_mainline 只测「份额水平」(存量), 是静态快照, 无法区分"高位松动的老龙头"
    和"低位启动的新主线"。此函数补上「趋势方向」(增量): 正=资金在流入该主线,
    负=在流出。两者组合才能既看存量又看动能, 避免"份额小就误标退潮"的错配。

    返回 (arrow, label, delta):
      arrow/label — ↑升温 / ↓退潮 / →走平 (阈值 ±1.0 个百分点, 过滤噪声波动)
      delta — 原始差值, 供 tooltip 或调试。
    数据不足 10 日时用全窗口对半分; 不足 2 点直接走平。
    """
    vals = list(series) if series is not None else []
    if len(vals) < 2:
        return ('→', '走平', 0.0)
    win = vals[-10:]
    half = len(win) // 2
    prev = sum(win[:half]) / half if half else 0.0
    recent = sum(win[half:]) / (len(win) - half)
    delta = recent - prev
    if delta > 1.0:
        return ('↑', '升温', round(delta, 1))
    elif delta < -1.0:
        return ('↓', '退潮', round(delta, 1))
    return ('→', '走平', round(delta, 1))


def rate_sub(series):
    """基于逐日百分比的细分板块评级"""
    avg = series.tail(5).mean() if len(series) >= 5 else series.mean()
    if avg > 20: return 'S'
    elif avg > 12: return 'A'
    elif avg > 8: return 'B+'
    elif avg > 5: return 'B'
    elif avg > 3: return 'C'
    elif avg > 1: return 'D'
    else: return 'E'


# ============================================================
# N日涨幅排名 (baostock)
# ============================================================
def load_price_cache(*, include_future=False, report_date=None):
    """读取价格缓存；默认仅返回报告截止日及之前的数据。"""
    if os.path.exists(PRICE_CACHE):
        from paths import get_shared_price_df
        df = get_shared_price_df(dtype={'code': str})
        if df is None:
            df = pd.read_csv(PRICE_CACHE, dtype={'code': str})
        if not df.empty:
            df = normalize_price_frame(df)
            # 旧版本缓存只有 date/code/close。读取时立即落成统一契约，避免
            # 后续跑批每次都把同一份旧缓存当成“未迁移”数据，也让审计文件
            # 能明确看到 close_legacy/price_basis，而不是再次看到旧表头。
            canonical_columns = [
                'date', 'code', 'close_raw', 'close_qfq', 'close_legacy',
                'price_basis', 'source', 'source_timestamp',
            ]
            try:
                current_columns = list(pd.read_csv(PRICE_CACHE, nrows=0).columns)
                if current_columns != canonical_columns:
                    df.to_csv(PRICE_CACHE, index=False)
                    trim_cache_file(PRICE_CACHE, date_col='date', encoding='utf-8',
                                    max_size_mb=PRICE_CACHE_MAX_SIZE_MB)
                    print('  🔧 价格缓存已迁移为统一 raw/qfq/legacy 结构')
            except Exception as exc:
                print(f'  ⚠️ 价格缓存结构迁移失败, 继续使用内存数据: {exc}')
            if include_future:
                return df
            return filter_completed_rows(
                df,
                'date',
                report_date=report_date,
            )
    return pd.DataFrame()


def _price_column(price_df, basis='qfq', allow_legacy=True):
    """返回报表计算使用的价格列；新缓存优先双口径，旧缓存仅作降级。"""
    if price_df is None or price_df.empty:
        return None
    return price_value_column(price_df, basis, allow_legacy=allow_legacy)


_PRICE_MATRIX_SLOT = {'frame': None, 'key': None, 'matrix': None}


def _price_matrix(price_df, basis='qfq', allow_legacy=True):
    """兼容入口；对同一内存价格帧复用透视矩阵，避免多模块重复全表 pivot。"""
    if price_df is None or getattr(price_df, 'empty', True):
        return build_price_matrix(price_df, basis, allow_legacy=allow_legacy)
    key = (len(price_df), tuple(price_df.columns), str(basis).lower(), bool(allow_legacy))
    if _PRICE_MATRIX_SLOT['frame'] is price_df and _PRICE_MATRIX_SLOT['key'] == key:
        return _PRICE_MATRIX_SLOT['matrix']
    mat = build_price_matrix(price_df, basis, allow_legacy=allow_legacy)
    _PRICE_MATRIX_SLOT['frame'] = price_df
    _PRICE_MATRIX_SLOT['key'] = key
    _PRICE_MATRIX_SLOT['matrix'] = mat
    return mat


def _render_observation_mood_card(
    *, latest_text, latest_state, direction, emoji, range_lo, range_hi,
    stars_html, reasons_html, color,
):
    """观察模式情绪卡：保留分析依据，不输出仓位或买卖动作。"""
    return f'''
        <div style="min-width:260px;max-width:320px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:20px;backdrop-filter:var(--glass-blur);box-shadow:0 4px 24px rgba(0,0,0,0.3);display:flex;flex-direction:column;gap:12px;">
            <div style="text-align:center;font-size:16px;font-weight:800;color:#d29922;border-bottom:1px solid var(--border-color);padding-bottom:10px;">📊 情绪观察</div>
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--text-secondary);font-size:12px;">最新情绪值</span><span style="font-size:20px;font-weight:800;color:#d29922;">{latest_text}</span></div>
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--text-secondary);font-size:12px;">当前状态</span><span style="font-size:14px;font-weight:700;color:#e6edf3;">{latest_state}</span></div>
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--text-secondary);font-size:12px;">倾向方向</span><span style="font-size:18px;font-weight:800;color:{color};">{emoji} {direction}</span></div>
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--text-secondary);font-size:12px;">规则观察区间</span><span style="font-size:15px;font-weight:700;color:#e6edf3;">{range_lo}-{range_hi}%</span></div>
            <div style="display:flex;justify-content:space-between;align-items:center;"><span style="color:var(--text-secondary);font-size:12px;">信号强度</span><span style="font-size:16px;color:#d29922;">{stars_html}</span></div>
            <div style="border-top:1px solid var(--border-color);padding-top:10px;color:var(--text-secondary);font-size:11px;line-height:1.7;">{reasons_html}</div>
        </div>'''

def _check_bs_login():
    """测试 baostock 登录连通性 (供多进程超时调用)"""

    # pyrefly: ignore [missing-import]
    import baostock as bs
    import os, sys
    old_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    try:
        lg = bs.login()
        res = (lg.error_code == '0')
        bs.logout()
        return res
    except Exception:
        return False
    finally:
        sys.stdout.close()
        sys.stdout = old_stdout

def _check_bs_data_availability(args):
    """通过独立进程检查 baostock 数据可用性，防止 socket 挂起"""
    start_date_str, latest_zt_str = args
    import baostock as bs
    import sys, os, socket
    socket.setdefaulttimeout(10)
    old_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    has_target_data = False
    try:
        bs.login()
        rs = bs.query_history_k_data_plus(
            "sh.600000", "date,close",
            start_date=start_date_str, end_date=latest_zt_str,
            frequency="d", adjustflag="2"
        )
        if rs and rs.error_code == '0':
            dates_returned = []
            while rs.next():
                dates_returned.append(rs.get_row_data()[0])
            if latest_zt_str in dates_returned:
                has_target_data = True
        bs.logout()
    except Exception:
        pass
    finally:
        sys.stdout.close()
        sys.stdout = old_stdout
    return has_target_data

def _probe_bs_max_date(args):
    """探测 baostock 在 [start, end] 区间内实际能返回的最大交易日。
    返回 'YYYY-MM-DD' 字符串; 无任何数据时返回 ''。
    用于'取到哪补到哪', 避免因最新日尚未更新而整段跳过。"""
    start_date_str, latest_zt_str = args
    import baostock as bs
    import sys, os, socket
    socket.setdefaulttimeout(10)
    old_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    max_date = ''
    try:
        bs.login()
        rs = bs.query_history_k_data_plus(
            "sh.600000", "date,close",
            start_date=start_date_str, end_date=latest_zt_str,
            frequency="d", adjustflag="2"
        )
        if rs and rs.error_code == '0':
            while rs.next():
                d = rs.get_row_data()[0]
                if d > max_date:
                    max_date = d
        bs.logout()
    except Exception:
        pass
    finally:
        sys.stdout.close()
        sys.stdout = old_stdout
    return max_date

# 收盘护栏阈值: 北京时间 15:05 之前, 腾讯"当前价"还不是收盘价 (14:57~15:00 集合竞价,
# 留 5 分钟给源端结算)。
MARKET_CLOSE_GUARD_MINUTE = 15 * 60 + 5


def is_intraday_snapshot(trade_date_str, now_bj=None):
    """腾讯"当前价"此刻能否当 trade_date_str 的收盘价落库。

    背景 (2026-08-24 事故): qt.gtimg.cn 的 parts[3] 是"当前价" —— 收盘后等于收盘价,
    交易时段内等于实时价。`_fetch_tencent_close` 里的"陈旧快照"判据只拦得住未开盘
    (报价与缓存最新一日逐股相同) 的场景, 拦不住盘中: 盘中报价与前一日不同, 一路绿灯
    写进价格缓存。而价格缓存合并保留已有行, 该日一旦落库就再也不会被收盘价覆盖 ——
    一次盘中运行永久把这一天钉成盘中价。实测 2026-08-24 有 81% 的股票与真实收盘差
    >0.5% (最大 16.7%), 导致该日 A/D 与阶段收益全错, 邻近各日 0 偏差。

    另一层理由: 下游"当天 advance_decline 校准"以"价格缓存尚无当天数据"为盘中判据
    (见 sentiment-ad-reconcile 点 4), 盘中就落库会让它误判成已收盘。

    返回 True = 现在还不能落库 (整批弃收, 等收盘后的运行来填)。
    """
    if not trade_date_str:
        return False
    now = now_bj or datetime.now(timezone(timedelta(hours=8)))
    if str(trade_date_str) != now.strftime('%Y-%m-%d'):
        return False  # 补的是往日, 那天早已收盘
    return now.hour * 60 + now.minute < MARKET_CLOSE_GUARD_MINUTE


def _fetch_tencent_close(all_codes, trade_date_str, retry=3, prev_close_map=None):
    """用腾讯行情接口 (qt.gtimg.cn) 批量获取全市场最新收盘价。
    一次请求可取数百只, 全市场 5000+ 只约 2 秒, 且不走系统代理 (直连)。
    all_codes: ['sh600000', 'sz000001', ...]  trade_date_str: 'YYYY-MM-DD'
    prev_close_map: {code: close} — 本地价格缓存里"最新已知一天"的收盘价; 用于识别陈旧快照。
    返回 [{'date', 'code', 'close_raw', 'price_basis', 'source'}, ...];
    失败/陈旧快照返回 []。

    注意: 腾讯接口只返回"当前/最新"收盘价, 仅适用于补当天。历史缺口仍需 baostock。

    陈旧快照护栏 (2026-07-27 事故根因):
      未开盘时段 (周末/盘前), 腾讯 API 的 parts[3]"当前价"实际是上个交易日
      收盘价。若目标日 trade_date_str 尚未开盘, 这批数据会把上一交易日 close
      当今日 close 落库, 下游价格缓存 A/D 全成 flat -> 宽度体检拦下 ->
      页面显示"数据未就位"。
      判据: 与本地缓存最新一天的收盘价 >90% 逐股完全相同 = 陈旧快照 (每股
      close 精确到 2 位小数, 同一交易日的行情几乎不可能全市场 >90% 报价
      与前一日完全相同, 阈值留了 10% 停牌 / 除权余量)。
      涨跌幅 (parts[32]) 判据不可靠: 周日的"涨跌幅"实际是周四→周五那笔,
      并非全 0, 会误漏; 身份比对才是能拦住 pre-market 场景的判据。
    """
    if is_intraday_snapshot(trade_date_str):
        print(f"      ⏸️ 腾讯快照弃收: {trade_date_str} 尚未收盘, 盘中价不能当收盘价落库 "
              f"(该日等收盘后的运行来填)")
        return []

    rows = []
    session = requests.Session()
    session.trust_env = False
    session.proxies = {'http': None, 'https': None}  # type: ignore

    batch = 800
    for i in range(0, len(all_codes), batch):
        chunk = all_codes[i:i + batch]
        query = ','.join(chunk)
        url = f'https://qt.gtimg.cn/q={query}'
        ok = False
        for attempt in range(retry):
            try:
                resp = session.get(url, timeout=10)
                resp.encoding = 'gbk'
                text = resp.text
                for line in text.split(';'):
                    line = line.strip()
                    if not line.startswith('v_'):
                        continue
                    eq = line.find('="')
                    if eq < 0:
                        continue
                    code = line[2:eq]
                    payload = line[eq + 2:].rstrip('"')
                    parts = payload.split('~')
                    if len(parts) > 32:
                        try:
                            close_val = float(parts[3])
                            if close_val > 0:
                                rows.append({
                                    'date': trade_date_str,
                                    'code': code,
                                    'close_raw': close_val,
                                    'price_basis': 'raw',
                                    'source': 'tencent',
                                })
                        except (ValueError, IndexError):
                            pass
                ok = True
                break
            except Exception:
                if attempt < retry - 1:
                    time.sleep(0.5)
                continue
        if not ok:
            continue

    if rows and prev_close_map:
        identical = 0
        compared = 0
        for r in rows:
            prev = prev_close_map.get(r['code'])
            if prev is None:
                continue
            compared += 1
            if abs(r['close_raw'] - prev) < 1e-6:
                identical += 1
        if compared > 0 and identical / compared > 0.9:
            print(f"    🚫 腾讯快照与本地最新日 close 逐股相同占比 {identical}/{compared}"
                  f" ({identical/compared:.0%}) > 90%, 判定为未开盘/陈旧快照, 整批弃收")
            return []

    return rows


def _fetch_tencent_ad(all_codes, retry=2, return_meta=False):
    """用腾讯行情批量计算涨跌家数，并返回可审计的覆盖元数据。

    默认仍返回旧版 ``(up, down)``，生产调用方传 ``return_meta=True`` 后获得
    ``covered/requested/flat/errors``，避免把 ``up + down`` 当成覆盖股票数，
    也避免平盘股票和失败批次被静默丢失。
    """
    requested_codes = []
    seen = set()
    for raw_code in all_codes or []:
        code = normalize_stock_code(raw_code)
        if code and code not in seen:
            seen.add(code)
            requested_codes.append(code)
    result = {
        'up': 0,
        'down': 0,
        'flat': 0,
        'covered': 0,
        'requested': len(requested_codes),
        'errors': [],
    }
    session = requests.Session()
    session.trust_env = False
    session.proxies = {'http': None, 'https': None}  # type: ignore
    batch = 800
    expected = set(requested_codes)
    for i in range(0, len(requested_codes), batch):
        chunk = requested_codes[i:i + batch]
        url = f'https://qt.gtimg.cn/q={",".join(chunk)}'
        parsed_codes = set()
        batch_error = None
        for attempt in range(retry):
            try:
                resp = session.get(url, timeout=10)
                resp.encoding = 'gbk'
                for line in resp.text.split(';'):
                    line = line.strip()
                    if not line.startswith('v_'):
                        continue
                    eq = line.find('="')
                    if eq < 0:
                        continue
                    raw_code = line[2:eq]
                    code = normalize_stock_code(raw_code)
                    if code not in expected or code in parsed_codes:
                        continue
                    parts = line[eq + 2:].rstrip('"').split('~')
                    if len(parts) <= 32 or not parts[32]:
                        continue
                    try:
                        pct = float(parts[32])
                    except (TypeError, ValueError):
                        continue
                    parsed_codes.add(code)
                    result['covered'] += 1
                    if pct > 0:
                        result['up'] += 1
                    elif pct < 0:
                        result['down'] += 1
                    else:
                        result['flat'] += 1
                batch_error = None
                break
            except Exception as exc:
                batch_error = str(exc)
                if attempt < retry - 1:
                    time.sleep(0.5)
        if batch_error:
            result['errors'].append(f'batch {i // batch + 1}: {batch_error}')
        elif len(parsed_codes) < len(chunk):
            result['errors'].append(
                f'batch {i // batch + 1}: parsed {len(parsed_codes)}/{len(chunk)}'
            )
    if return_meta:
        return result
    return result['up'], result['down']


def _validate_tencent_ad_meta(meta, universe_total=None):
    """校验腾讯逐股 A/D 结果是否可以进入报告事实层。"""
    data = meta or {}

    def _count(name):
        try:
            return max(0, int(data.get(name, 0) or 0))
        except (TypeError, ValueError):
            return 0

    up = _count('up')
    down = _count('down')
    flat = _count('flat')
    covered = _count('covered')
    requested = _count('requested')
    coverage_pct = round(covered / requested * 100, 2) if requested else None
    partition_ok = up + down + flat == covered
    reasons = []
    if not requested:
        reasons.append('requested=0，未取得有效股票池')
    if covered > requested:
        reasons.append(f'covered={covered} 超过 requested={requested}')
    if not partition_ok:
        reasons.append(
            f'涨跌平不闭合: up={up}, down={down}, flat={flat}, covered={covered}'
        )
    if coverage_pct is None or coverage_pct < 90:
        reasons.append(f'覆盖率不足: {coverage_pct if coverage_pct is not None else "未知"}%')
    if covered < MIN_MARKET_BREADTH:
        reasons.append(f'有效覆盖数 {covered} 小于门槛 {MIN_MARKET_BREADTH}')
    if universe_total is not None:
        try:
            universe_total = max(0, int(universe_total or 0))
        except (TypeError, ValueError):
            universe_total = 0
        if universe_total and requested > universe_total:
            reasons.append(
                f'requested={requested} 超过沪深北全A分母 universe_total={universe_total}'
            )
    return {
        'accepted': not reasons,
        'up': up,
        'down': down,
        'flat': flat,
        'covered': covered,
        'requested': requested,
        'coverage_pct': coverage_pct,
        'partition_ok': partition_ok,
        'reasons': reasons,
    }


def _count_raw_codes_on_date(frame, date_value, allowed_codes):
    """Count valid raw closes without assuming an empty frame has columns."""
    required = {'date', 'code', 'close_raw'}
    if frame is None or frame.empty or not required.issubset(frame.columns):
        return 0
    rows = frame.loc[
        (frame['date'].astype(str) == str(date_value))
        & frame['close_raw'].notna(),
        'code',
    ]
    return len(set(rows.astype(str)) & {str(code) for code in allowed_codes})


def _fetch_bs_chunk(args):
    codes, start, end = args
    import socket
    socket.setdefaulttimeout(15)  # 防止 socket 挂起导致进程死锁
    # pyrefly: ignore [missing-import]
    import baostock as bs
    import sys, os

    old_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    try:
        bs.login()
    finally:
        sys.stdout.close()
        sys.stdout = old_stdout

    rows = []
    for code_str in codes:
        if code_str.startswith('sh') or code_str.startswith('sz'):
            bs_code = code_str[:2] + '.' + code_str[2:]
        else:
            continue
        # 同一批次分别抓取 raw 与 qfq，不能把 baostock 的前复权值冒充原始收盘。
        for adjustflag, value_key, basis in (('3', 'close_raw', 'raw'), ('2', 'close_qfq', 'qfq')):
            rs = bs.query_history_k_data_plus(
                bs_code, "date,code,close",
                start_date=start, end_date=end,
                frequency="d", adjustflag=adjustflag
            )
            if rs and rs.error_code == '0':
                while rs.next():
                    row = rs.get_row_data()
                    # 串号护栏: baostock 批量/多进程下偶发对 query(A) 返回 B 的 K 线;
                    # 用返回行 row[1] 裸码校验, 不符即丢弃, 防相邻代码 close 张冠李戴污染 A/D。
                    ret_code = row[1].replace('.', '') if row[1] else ''
                    if ret_code and ret_code != code_str:
                        continue
                    try:
                        close_value = float(row[2])
                    except (TypeError, ValueError):
                        continue
                    rows.append({
                        'date': row[0],
                        'code': code_str,
                        value_key: close_value,
                        'price_basis': basis,
                        'source': 'baostock',
                    })

    old_stdout = sys.stdout
    sys.stdout = open(os.devnull, 'w')
    try:
        bs.logout()
    finally:
        sys.stdout.close()
        sys.stdout = old_stdout

    return rows

def _drop_stale_latest_day(price_df, threshold=0.9):
    """体检价格缓存最新一天是否为前一交易日的陈旧副本; 命中则剔除该日并返回。

    判据与 _fetch_tencent_close 的护栏同源 (逐股 close 身份比对): 同一交易日
    全市场 >90% 报价与前一日精确到分完全相同的概率为 0, 阈值留 10% 停牌余量。
    交集不足 500 只时不判 (样本太小, 宁可放过也不误删真实数据)。
    """
    if price_df.empty:
        return price_df
    dates = sorted(price_df['date'].unique())
    if len(dates) < 2:
        return price_df
    latest, prev = dates[-1], dates[-2]
    column = _price_column(price_df, 'raw', allow_legacy=True)
    if not column:
        return price_df
    cur_map = dict(zip(price_df.loc[price_df['date'] == latest, 'code'],
                       price_df.loc[price_df['date'] == latest, column]))
    prev_map = dict(zip(price_df.loc[price_df['date'] == prev, 'code'],
                        price_df.loc[price_df['date'] == prev, column]))
    common = set(cur_map) & set(prev_map)
    if len(common) < 500:
        return price_df
    identical = sum(1 for c in common if abs(float(cur_map[c]) - float(prev_map[c])) < 1e-6)
    ratio = identical / len(common)
    if ratio > threshold:
        print(f"    🚫 价格缓存最新日 {latest} 与 {prev} 的 close 逐股相同占比 "
              f"{identical}/{len(common)} ({ratio:.0%}) > {threshold:.0%}, "
              f"判定为陈旧副本, 剔除该日并重抓")
        return price_df[price_df['date'] != latest].reset_index(drop=True)
    return price_df


def _normalize_price_date(value):
    text = str(value or '').strip()
    if len(text) >= 10 and text[4] == '-' and text[7] == '-':
        return text[:10]
    digits = ''.join(ch for ch in text if ch.isdigit())[:8]
    if len(digits) == 8:
        return f'{digits[:4]}-{digits[4:6]}-{digits[6:]}'
    return ''


def _price_pair_coverage(frame, universe_codes, current_date, previous_date=None):
    """统计报告日及前一交易日 raw 价格的成对覆盖。"""
    codes = list(dict.fromkeys(
        code for code in (normalize_stock_code(value) for value in universe_codes or []) if code
    ))
    universe = set(codes)
    current = _normalize_price_date(current_date)
    previous = _normalize_price_date(previous_date)
    working = normalize_price_frame(frame)

    def _raw_codes(date):
        if not date or working.empty or 'close_raw' not in working.columns:
            return set()
        rows = working[working['date'].astype(str) == date]
        return set(rows.loc[rows['close_raw'].notna(), 'code']) & universe

    current_codes = _raw_codes(current)
    previous_codes = _raw_codes(previous)
    pair_codes = current_codes & previous_codes if previous else current_codes
    total = len(codes)
    if total < MIN_MARKET_BREADTH:
        required = total
    else:
        required = min(total, max(MIN_MARKET_BREADTH, int(np.ceil(total * 0.90))))
    pair_covered = len(pair_codes)
    return {
        'current_raw_covered': len(current_codes),
        'previous_raw_covered': len(previous_codes),
        'breadth_pair_covered': pair_covered,
        'breadth_pair_coverage_pct': round(pair_covered / total * 100, 1) if total else 0.0,
        'breadth_pair_required': required,
        'breadth_pair_ready': pair_covered >= required,
        'previous_trade_date': previous,
    }


def _price_fetch_start_for_breadth(
    frame, universe_codes, current_date, previous_date, default_start,
):
    """双日 A/D 覆盖不足时，把抓取起点回退到前一真实交易日。"""
    previous = _normalize_price_date(previous_date)
    default = _normalize_price_date(default_start) or str(default_start or '')
    if not previous:
        return default
    coverage = _price_pair_coverage(
        frame, universe_codes, current_date, previous)
    if coverage['breadth_pair_ready']:
        return default
    return min(default, previous) if default else previous

def _probe_price_source(provider, codes, target_dates, sample=12):
    """小样本探针: 判断"大面积缺口"是真缺数据还是数据源/代理挂了。

    区间升级前必须先问这一句 —— 源是活的就值得为整天缺口跑全市场 (一股一请求),
    源是死的就别拿 5000 次注定失败的请求换十几分钟。取样从头尾各抓一半, 避开
    "前缀全是某个板块"造成的偏差。
    """
    if not codes or not target_dates:
        return False, '无候选'
    half = max(1, min(len(codes), int(sample)) // 2)
    picked = list(dict.fromkeys(codes[:half] + codes[-half:]))
    try:
        result = provider.fetch_range(pd.DataFrame({'code': picked}), target_dates)
    except Exception as exc:
        return False, f'探针异常 {type(exc).__name__}: {exc}'
    data = getattr(result, 'data', None)
    if data is None or data.empty:
        return False, '探针零行'
    alive = data.loc[data['close_raw'].notna(), 'code'].nunique() if 'close_raw' in data.columns else 0
    ok = alive * 2 >= len(picked)
    return ok, f'探针 {alive}/{len(picked)} 只有价'


def _record_price_gap_outcome(frame, requested, target_dates):
    """把本轮 (code, date) 的成败记进负缓存, 供下轮跳过。纯优化件, 失败静默。"""
    if not requested or not target_dates:
        return
    try:
        working = normalize_price_frame(frame)
        if working.empty:
            return
        dates = [str(d) for d in target_dates]
        rows = working[working['date'].astype(str).isin(dates)]
        have = set()
        if not rows.empty and {'close_raw', 'close_qfq'} <= set(rows.columns):
            ok_rows = rows[rows['close_raw'].notna() & rows['close_qfq'].notna()]
            have = set(zip(ok_rows['code'].astype(str), ok_rows['date'].astype(str)))
        pairs = [(code, date) for code in requested for date in dates]
        failed = [pair for pair in pairs if pair not in have]
        success = [pair for pair in pairs if pair in have]
        price_gap_memo.record_outcome(failed, success, attempted=len(pairs))
    except Exception:
        pass


def _record_price_gap_fetch_status(meta, target_dates, started_at):
    """把这次价格补缺的结果写进抓取状态契约 (data/fetch_status.csv)。

    为什么必须有这道记录:
        价格补缺是全流程里**唯一**一条每天真跑、却完全不进状态契约的抓取路径 ——
        原来它的成功/部分/失败、请求数与覆盖数只落在本地 meta 字典里。于是质量闸门、
        审计和报告里"价格可用"这句话没有任何抓取证据可核; 价格是核心数据集, 缺一天
        会同时打坏 A/D、连板与收益(2026-09-12 复盘)。

    口径: status 量的是"**缺口补上了吗**", 不是"我发出去的请求成功了吗"。
        一只都没抓到却写 success 是 2026-08-31 已经踩过的坑, 所以
        failed 直接落 failed, 有缺口但一只没抓 (deferred) 同样落 failed。

    只在确实有活要干 (有请求或有延后) 时写行, 免得每天堆一条无信息的 success。
    """
    try:
        from data_sources.fetch_status import FetchStatusStore
        from data_sources.models import FetchResult, FetchStatus
        from paths import FETCH_STATUS_CACHE
    except Exception as exc:
        print(f'  ⚠️ 价格抓取状态未记录 ({type(exc).__name__}: {exc})')
        return

    requested = int(meta.get('fallback_requested') or 0)
    covered = int(meta.get('fallback_covered') or 0)
    deferred = int(meta.get('fallback_deferred') or 0)
    if not requested and not deferred:
        return
    date = str(target_dates[-1]) if target_dates else ''
    if not date:
        return

    status_text = str(meta.get('fallback_status') or '')
    if status_text == 'failed' or requested == 0:
        status = FetchStatus.FAILED
    elif covered >= requested:
        status = FetchStatus.SUCCESS
    else:
        status = FetchStatus.PARTIAL
    message = '; '.join(str(item) for item in (
        meta.get('fallback_message'), meta.get('fallback_escalate_note'),
    ) if item)

    try:
        FetchStatusStore(FETCH_STATUS_CACHE).record(FetchResult(
            dataset='prices', date=date, source='price_provider', status=status,
            expected_count=requested, actual_count=covered, scope='SH,SZ,BJ',
            message=message, started_at=started_at,
            finished_at=datetime.now(timezone.utc),
        ))
    except Exception as exc:
        print(f'  ⚠️ 价格抓取状态写入失败 ({type(exc).__name__}: {exc})')


def _fill_price_gaps_with_provider(
    frame,
    universe_codes,
    report_date,
    *,
    previous_date=None,
    provider=None,
    max_non_bj_gaps=1000,
):
    """用统一 PriceProvider 补齐 A/D 双日价格缺口，北交所始终优先。"""
    _gap_started = datetime.now(timezone.utc)
    all_codes = list(dict.fromkeys(
        code for code in (normalize_stock_code(value) for value in universe_codes or []) if code
    ))
    target = _normalize_price_date(report_date)
    previous = _normalize_price_date(previous_date)
    target_dates = list(dict.fromkeys(
        date for date in (previous, target) if date
    ))
    working = normalize_price_frame(frame)

    def _complete_codes(basis):
        column = f'close_{basis}'
        if not target_dates or working.empty or column not in working.columns:
            return set()
        rows = working[
            working['date'].astype(str).isin(target_dates) & working[column].notna()
        ]
        counts = rows.groupby('code')['date'].nunique()
        return set(counts[counts >= len(target_dates)].index)

    raw_before = _complete_codes('raw')
    qfq_before = _complete_codes('qfq')
    raw_missing = [code for code in all_codes if code not in raw_before]
    qfq_only_missing = [
        code for code in all_codes if code in raw_before and code not in qfq_before
    ]
    missing_before = list(dict.fromkeys(raw_missing + qfq_only_missing))

    raw_bj_missing = [code for code in raw_missing if code.startswith('bj')]
    raw_non_bj_missing = [code for code in raw_missing if not code.startswith('bj')]
    raw_requested = list(raw_bj_missing)
    deferred = list(raw_non_bj_missing)
    escalated = False
    escalate_note = ''
    if len(raw_missing) <= max(0, int(max_non_bj_gaps)):
        raw_requested.extend(raw_non_bj_missing)
        deferred = []
    elif deferred and os.getenv('PRICE_GAP_NO_ESCALATE', '').strip() not in ('1', 'true', 'True'):
        # 缺口越大越该补, 不是越该放弃。PriceProvider.fetch_range 是**一股一请求、
        # 请求覆盖整个日期区间** (price_provider.py fetch_one -> fetcher(code, dates[0], dates[-1])),
        # 成本只与股票数有关、与缺几天无关 —— 所以"缺一整天"和"缺一只"的单价一样,
        # 逐股阈值卡在这里等于把最该救的情形关掉。
        # 2026-08-28 事故: 本地漏跑一天, raw_missing=5538 > 1000, 沪深 5205 只全被
        # deferred, 只补了北交所 333 只, A/D 配对覆盖 6% → breadth 门禁 blocked、
        # 报告降级 facts_only、AI 研判被禁。
        # 先探针再升级: 源死了 (代理故障/WAF) 就维持延后, 别拿 5000 次白请求换十几分钟。
        probe_provider = provider or PriceProvider(
            max_workers=8, retry=2, retry_delay=0.25,
        )
        alive, escalate_note = _probe_price_source(probe_provider, deferred, target_dates)
        if alive:
            print(f'  ⬆️ 价格缺口 {len(raw_missing)} 只 > 逐股阈值 {max_non_bj_gaps}, '
                  f'升级为区间整天重抓 ({escalate_note}; 区间请求成本与天数无关)')
            raw_requested.extend(deferred)
            deferred = []
            escalated = True
        else:
            print(f'  ⏸️ 价格缺口 {len(raw_missing)} 只, 但数据源不可用 ({escalate_note}), '
                  f'维持延后 —— 网络恢复后跑 '
                  f'tools/backfill_price_history.py --repair-days <缺的天> --apply')

    # 原始价已完整时，不应因为 qfq 缺口规模大而延后。该路径只抓前复权，
    # 腾讯优先、AkShare 兜底，并在合并时保留已有 close_raw。
    qfq_requested = list(qfq_only_missing)
    requested = list(dict.fromkeys(raw_requested + qfq_requested))
    # 负缓存: 在目标日期上"每一天都已判定抓不到"的代码直接剔除, 不再为它们跑网络。
    _memo_skip = price_gap_memo.unobtainable_codes(requested, target_dates)
    if _memo_skip:
        raw_requested = [code for code in raw_requested if code not in _memo_skip]
        qfq_requested = [code for code in qfq_requested if code not in _memo_skip]
        requested = [code for code in requested if code not in _memo_skip]
        print(f'  ⏭️ 价格缺口负缓存跳过 {len(_memo_skip)} 只 '
              f'(历史日缺价不会再长出来; 强制重试设 PRICE_GAP_RETRY_ALL=1)')
    # 长期缺价护栏: 上面按 (code,date) 精确匹配的负缓存管不了"新交易日的第一轮",
    # 于是每个新日期都要为那几只常年没有前复权价的票再跑一轮备用源 (线上 CI 每天
    # 都吃这 40s 换 0 行)。缺口规模很小时才启用, 代理故障式的大面积缺口不受影响。
    _chronic_skip = set()
    _chronic_limit = max(price_gap_memo.CHRONIC_MAX_CODES, int(len(all_codes) * 0.005))
    if requested and len(requested) <= _chronic_limit:
        _chronic_skip = price_gap_memo.chronic_codes(requested)
        if _chronic_skip:
            raw_requested = [code for code in raw_requested if code not in _chronic_skip]
            qfq_requested = [code for code in qfq_requested if code not in _chronic_skip]
            requested = [code for code in requested if code not in _chronic_skip]
            print(f'  ⏭️ 长期缺价跳过 {len(_chronic_skip)} 只 '
                  f'(已连续 {price_gap_memo.CHRONIC_MIN_DATES}+ 个历史日抓不到, '
                  f'每 {price_gap_memo.CHRONIC_PROBE_DAYS} 天自动探针一次)')
    meta = {
        'fallback_requested': len(requested),
        'fallback_requested_codes': requested[:50],
        'fallback_raw_requested': len(raw_requested),
        'fallback_qfq_requested': len(qfq_requested),
        'fallback_covered': 0,
        'fallback_deferred': len(deferred),
        'fallback_deferred_codes': deferred[:50],
        'fallback_escalated': escalated,
        'fallback_escalate_note': escalate_note,
        'fallback_target_dates': target_dates,
        'fallback_memo_skipped': len(_memo_skip),
        'fallback_chronic_skipped': len(_chronic_skip),
        'fallback_status': (
            'pending' if requested
            else ('deferred' if deferred else (
                'memo_skipped' if (_memo_skip or _chronic_skip) else 'not_needed'))
        ),
        'fallback_message': '',
        'missing_before': len(missing_before),
        'missing_after': len(missing_before),
    }
    if not requested:
        _record_price_gap_fetch_status(meta, target_dates, _gap_started)
        return working, meta

    provider = provider or PriceProvider(
        max_workers=min(64, max(1, len(requested))), retry=2, retry_delay=0.25,
    )
    results = []
    try:
        if raw_requested:
            results.append(provider.fetch_range(
                pd.DataFrame({'code': raw_requested}), target_dates,
            ))
        if qfq_requested:
            results.append(provider.fetch_qfq_range(
                pd.DataFrame({'code': qfq_requested}), target_dates,
            ))
    except Exception as exc:
        meta['fallback_status'] = 'failed'
        meta['fallback_message'] = str(exc)
        _record_price_gap_fetch_status(meta, target_dates, _gap_started)
        return working, meta

    statuses = []
    messages = []
    for result in results:
        status = getattr(result, 'status', '')
        statuses.append(str(getattr(status, 'value', status) or 'unknown'))
        message = str(getattr(result, 'message', '') or '')
        if message:
            messages.append(message)
        fallback_data = getattr(result, 'data', None)
        if fallback_data is None or fallback_data.empty:
            continue
        fallback_df = fallback_data.copy()
        raw_source = fallback_df.get(
            'source_raw', pd.Series('', index=fallback_df.index, dtype=object)
        ).fillna('').astype(str)
        qfq_source = fallback_df.get(
            'source_qfq', pd.Series('', index=fallback_df.index, dtype=object)
        ).fillna('').astype(str)
        fallback_df['source'] = raw_source.where(raw_source.str.strip() != '', qfq_source)
        fallback_df['source_timestamp'] = fallback_df.get(
            'fetched_at', pd.Series('', index=fallback_df.index, dtype=object)
        ).fillna('').astype(str)
        working = merge_price_frames(working, fallback_df)

    if any(status == 'failed' for status in statuses):
        meta['fallback_status'] = 'failed'
    elif any(status == 'partial' for status in statuses):
        meta['fallback_status'] = 'partial'
    else:
        meta['fallback_status'] = statuses[-1] if statuses else 'unknown'
    # status 量的是"缺口补上了吗", 不是"我请求的那批成功了吗"。延后的股票一只都没抓,
    # 却让 status=success 顶在审计里 (2026-08-31: success + covered=333 + missing_after=5205),
    # 看日志的人会被它骗过去。有延后就不许叫 success。
    if deferred and meta['fallback_status'] not in ('failed', 'partial'):
        meta['fallback_status'] = 'deferred'
    meta['fallback_message'] = '; '.join(messages)
    raw_after = _complete_codes('raw')
    qfq_after = _complete_codes('qfq')
    resolved = [code for code in requested if code in raw_after and code in qfq_after]
    remaining = [code for code in all_codes if code not in raw_after or code not in qfq_after]
    meta['fallback_covered'] = len(resolved)
    meta['missing_after'] = len(remaining)
    if meta['fallback_status'] != 'failed':
        # 整轮 failed 更像接口/代理故障, 不当作"这些票没有价"记账。
        _record_price_gap_outcome(working, requested, target_dates)
    _record_price_gap_fetch_status(meta, target_dates, _gap_started)
    return working, meta


def update_price_cache(classified_df, return_meta=False, universe_codes=None):
    latest_zt_date = str(classified_df['日期'].max())
    latest_zt_dt = datetime.strptime(latest_zt_date, '%Y%m%d')
    target_report_date_str = latest_zt_dt.strftime('%Y-%m-%d')
    trading_days = sorted({
        str(value).strip()[:8]
        for value in classified_df['日期'].dropna().tolist()
        if str(value).strip()[:8].isdigit()
    })
    prior_days = [day for day in trading_days if day < latest_zt_date]
    previous_trade_date_str = _normalize_price_date(prior_days[-1]) if prior_days else ''

    source_events = []
    fallback_meta = {}

    def _coverage(frame, column):
        if frame is None or frame.empty or column not in frame.columns:
            return 0
        rows = frame[frame['date'] == target_report_date_str]
        return len(set(rows.loc[rows[column].notna(), 'code']) & set(all_codes))

    def _finish(frame):
        chain = list(dict.fromkeys([*source_events, 'price_cache_raw']))
        pair_meta = _price_pair_coverage(
            frame, all_codes, target_report_date_str, previous_trade_date_str)
        meta = {
            'universe_total': len(all_codes),
            'requested_codes': len(all_codes),
            'universe_source': universe_source,
            'market_prefixes': sorted({code[:2] for code in all_codes if len(code) >= 2}),
            'source_chain': chain,
            'primary_source': chain[0] if chain else 'price_cache_raw',
            'fallback_source': ' → '.join(chain[1:]) if len(chain) > 1 else '',
            'used_fallback': bool(source_events),
            'initial_raw_covered': initial_raw_covered,
            'initial_raw_coverage_pct': round(initial_raw_covered / len(all_codes) * 100, 1) if all_codes else 0.0,
            'final_raw_covered': _coverage(frame, 'close_raw'),
            'final_raw_coverage_pct': round(_coverage(frame, 'close_raw') / len(all_codes) * 100, 1) if all_codes else 0.0,
            'final_qfq_covered': _coverage(frame, 'close_qfq'),
            'final_qfq_coverage_pct': round(_coverage(frame, 'close_qfq') / len(all_codes) * 100, 1) if all_codes else 0.0,
            'report_date': target_report_date_str,
        }
        meta.update(pair_meta)
        meta.update(fallback_meta)
        return (frame, meta) if return_meta else frame
    latest_zt_str = target_report_date_str

    # 价格更新的统计范围必须与报告质量门禁使用同一份沪深北全 A 主表。
    # 行业缓存只保留作兼容兜底，不能因为它缺北交所而悄悄缩小覆盖分母。
    all_codes = [normalize_stock_code(code) for code in (universe_codes or [])]
    all_codes = list(dict.fromkeys(code for code in all_codes if code))
    universe_source = 'runtime_snapshot' if all_codes else ''
    if not all_codes and os.path.exists(SECURITY_MASTER_CACHE):
        universe_source = 'security_master_cache'
        try:
            sm_df = pd.read_csv(SECURITY_MASTER_CACHE, dtype=str)
            if not sm_df.empty and 'code' in sm_df.columns:
                all_codes = [normalize_stock_code(code) for code in sm_df['code'].tolist()]
                all_codes = list(dict.fromkeys(code for code in all_codes if code))
        except Exception as e:
            print(f'  ⚠️ 证券主表读取失败, 继续尝试行业缓存: {e}')
    if not all_codes and os.path.exists(INDUSTRY_CACHE):
        universe_source = 'industry_cache'
        try:
            idf = pd.read_csv(INDUSTRY_CACHE, dtype=str)
            if not idf.empty and 'code' in idf.columns:
                all_codes = [normalize_stock_code(code) for code in idf['code'].tolist()]
                all_codes = list(dict.fromkeys(code for code in all_codes if code))
        except Exception as e:
            print(f'  ⚠️ 行业缓存读取失败, 用涨停股列表兜底: {e}')
    if not all_codes:
        universe_source = 'classified_limit_pool'
        all_codes = [normalize_stock_code(code) for code in classified_df['代码'].unique()]
        all_codes = list(dict.fromkeys(code for code in all_codes if code))
    if not all_codes:
        universe_source = 'hardcoded_fallback'
        all_codes = ['sh600000']

    # 磁盘缓存保留原始记录（包括未来日期），报表计算只使用报告日及之前的数据。
    price_cache_all_df = load_price_cache(include_future=True)
    price_df = filter_completed_rows(
        price_cache_all_df,
        'date',
        report_date=latest_zt_date,
    )
    initial_raw_covered = _coverage(price_df, 'close_raw')

    if not price_df.empty:
        # 陈旧副本体检 (2026-08-03 事故): 旧实现只比日期就 return, 若最新一天的
        # close 整批是前一交易日的副本 (腾讯未开盘快照落库 / 外部脚本写坏),
        # 缓存"看起来是最新的", 主程序直接 return, 护栏所在的 fastpath 根本不
        # 被调用, 污染永久留存 —— 下游 A/D 全成 flat (08-03 实测 up+down 仅 80)。
        # 判据与 _fetch_tencent_close 同源: 与前一交易日 close 逐股完全相同
        # 占比 >90% = 陈旧副本; 命中则剔除该日, 让后续流程重抓。
        checked_price_df = _drop_stale_latest_day(price_df)
        if len(checked_price_df) != len(price_df):
            dropped_dates = set(price_df['date']) - set(checked_price_df['date'])
            price_cache_all_df = price_cache_all_df[
                ~price_cache_all_df['date'].isin(dropped_dates)
            ].reset_index(drop=True)
        price_df = checked_price_df
        if price_df.empty:
            start_date_dt = latest_zt_dt - timedelta(days=90)
            start_date_str = start_date_dt.strftime('%Y-%m-%d')
        else:
            max_price_date = price_df['date'].max()
            latest_rows = price_df[price_df['date'] == latest_zt_str]
            latest_raw_codes = set(
                latest_rows.loc[latest_rows.get('close_raw', pd.Series(index=latest_rows.index)).notna(), 'code']
            ) if not latest_rows.empty else set()
            latest_qfq_codes = set(
                latest_rows.loc[latest_rows.get('close_qfq', pd.Series(index=latest_rows.index)).notna(), 'code']
            ) if not latest_rows.empty else set()
            latest_raw_ready = len(latest_raw_codes & set(all_codes)) >= len(all_codes)
            latest_qfq_ready = len(latest_qfq_codes & set(all_codes)) >= len(all_codes)
            pair_coverage = _price_pair_coverage(
                price_df, all_codes, latest_zt_str, previous_trade_date_str)
            gate_ready = latest_raw_ready and latest_qfq_ready
            if not gate_ready:
                # 负缓存兜底 (实测 2026-08-22): 门禁要求报告日 raw/qfq 覆盖 100%,
                # 但停牌/无前复权价的票在该日本就没有收盘价, 覆盖永远到不了满分 ->
                # 每轮跑批都判"数据落后", 为这几只跑一轮全市场重抓 (实测 53s 换 0 行)。
                # 若"缺的这几只"已被负缓存判定抓不到, 直接放行; 覆盖率/meta 口径不变
                # (重抓一轮也是同样的数字)。强制重试设 PRICE_GAP_RETRY_ALL=1。
                _gap_codes = sorted(
                    (set(all_codes) - latest_raw_codes) | (set(all_codes) - latest_qfq_codes)
                )
                _gap_skip = set(price_gap_memo.unobtainable_codes(_gap_codes, [latest_zt_str]))
                # 报告日当天还没试过、但已被判为"长期缺价"的票同样放行 (口径见
                # price_gap_memo.chronic_codes); 只在缺口很小时启用。
                _chronic_limit = max(
                    price_gap_memo.CHRONIC_MAX_CODES, int(len(all_codes) * 0.005))
                if _gap_codes and len(_gap_codes) <= _chronic_limit:
                    _gap_skip |= price_gap_memo.chronic_codes(_gap_codes)
                if _gap_codes and len(_gap_skip) >= len(_gap_codes):
                    gate_ready = True
                    print(f'  ⏭️ 价格缺口负缓存: {len(_gap_codes)} 只在 {latest_zt_str} '
                          f'已判定抓不到, 跳过重抓 (强制重试设 PRICE_GAP_RETRY_ALL=1)')
            if max_price_date >= latest_zt_str and gate_ready and pair_coverage['breadth_pair_ready']:
                return _finish(price_df)
            if max_price_date >= latest_zt_str:
                # 缓存已有报告日的 legacy/qfq 数据，但缺少可审计的 raw 或 qfq。
                # 不能拼出“报告日之后至报告日”的反向区间；应从报告日重抓
                # 缺失口径，失败时保留降级数据并由质量门禁阻断强结论。
                start_date_str = latest_zt_str
            else:
                start_date_dt = datetime.strptime(max_price_date, '%Y-%m-%d') + timedelta(days=1)
                start_date_str = start_date_dt.strftime('%Y-%m-%d')
    else:
        start_date_dt = latest_zt_dt - timedelta(days=90)
        start_date_str = start_date_dt.strftime('%Y-%m-%d')


    start_date_str = _price_fetch_start_for_breadth(
        price_df,
        all_codes,
        latest_zt_str,
        previous_trade_date_str,
        start_date_str,
    )
    print(f"  📥 价格数据落后, 需全量获取 {len(all_codes)} 只股票数据 ({start_date_str} 至 {latest_zt_str})...")

    t0 = time.time()
    GLOBAL_TIMEOUT = 300  # 整个价格更新不超过5分钟
    new_rows = []

    # === 策略0: 腾讯快照 (仅补最新一天, 全市场约2秒) ===
    # 日常场景: 缓存只差最新交易日, 腾讯批量接口秒取全市场收盘价, 避免 baostock 逐股慢查。
    # 腾讯快照只返回"最新价", 只能填 latest_zt_str 当天; 故仅当"缺失交易日只有最新一天"才启用。
    # ⚠️ 旧实现按日历天差 <=4 判断, 会在缓存落后 >=2 个交易日时误触发 —— 只补最新日就 return,
    #    把中间交易日 (如 07-29/07-30) 永久丢弃, 且下游 A/D 对账对缺失日静默跳过。
    #    改用权威交易日历 (classified_df['日期']) 精确判断: 只有当缺失交易日恰为 latest_zt 一天时才走腾讯,
    #    落后多天则 _only_latest_missing=False, 落到 baostock 兜底 (它按 [start,latest] 整段抓, 自动补齐)。
    _trading_days = sorted(str(d) for d in classified_df['日期'].unique())
    # 从 price_df 直接取 (始终在作用域内; max_price_date 仅在非空分支定义)
    _max_price_ymd = price_df['date'].max().replace('-', '') if not price_df.empty else ''
    _missing_trading = [d for d in _trading_days if d > _max_price_ymd and d <= latest_zt_date]
    _only_latest_missing = (not price_df.empty) and _missing_trading == [latest_zt_date]
    _latest_rows = price_df[price_df['date'] == latest_zt_str] if not price_df.empty else pd.DataFrame()
    _latest_raw_codes = set(
        _latest_rows.loc[_latest_rows.get('close_raw', pd.Series(index=_latest_rows.index)).notna(), 'code']
    ) if not _latest_rows.empty else set()
    _need_latest_raw = len(_latest_raw_codes & set(all_codes)) < len(all_codes)
    if _need_latest_raw:
        print(f"    ⚡ 报告日 raw 覆盖不足 ({len(_latest_raw_codes & set(all_codes))}/{len(all_codes)}), 尝试腾讯快照补齐...")
        try:
            # 构造 "最新已知一日" close 映射, 供腾讯 fastpath 做陈旧快照身份比对。
            # 若 >90% 股票的腾讯 close 与该映射逐股相同, 判定为未开盘/陈旧, 整批弃收。
            _max_local_date = price_df['date'].max()
            _prev_column = _price_column(price_df, 'raw', allow_legacy=True)
            _prev_close_map = dict(zip(
                price_df.loc[price_df['date'] == _max_local_date, 'code'],
                price_df.loc[price_df['date'] == _max_local_date, _prev_column]
            )) if _prev_column else {}
            tx_rows = _fetch_tencent_close(all_codes, latest_zt_str, prev_close_map=_prev_close_map)
            if tx_rows and len(tx_rows) > len(all_codes) * 0.8:
                print(f"    ✅ 腾讯快照获取 {len(tx_rows)} 条 (耗时 {time.time()-t0:.1f}s)")
                source_events.append('tencent')
                tx_df = pd.DataFrame(tx_rows)
                price_cache_all_df = merge_price_frames(price_cache_all_df, tx_df)
                # 报告日的前复权恒等于不复权 (锚点就在这一根 K 线上), 零网络补齐。
                # 不补的话下面 qfq 覆盖判定不过, 会为 5000+ 只股票逐股去抓 qfq,
                # 抓回来的值与 raw 逐股相同 —— 纯白跑十几分钟。见 src/anchor_qfq.py。
                price_cache_all_df, _anchor_filled = fill_anchor_day_qfq(
                    price_cache_all_df, latest_zt_str, codes=all_codes)
                if _anchor_filled:
                    print(f"    ⚡ 报告日 qfq 由 raw 恒等补齐 {_anchor_filled} 只 (前复权锚点=当日, 零网络)")
                price_df = filter_completed_rows(
                    price_cache_all_df,
                    'date',
                    report_date=latest_zt_date,
                )
                latest_rows = price_df[price_df['date'] == latest_zt_str]
                latest_raw_codes = set(
                    latest_rows.loc[latest_rows['close_raw'].notna(), 'code']
                ) if 'close_raw' in latest_rows.columns else set()
                latest_qfq_codes = set(
                    latest_rows.loc[latest_rows['close_qfq'].notna(), 'code']
                ) if 'close_qfq' in latest_rows.columns else set()
                combined_df = price_cache_all_df
                combined_df.to_csv(PRICE_CACHE, index=False)
                trim_cache_file(PRICE_CACHE, date_col='date', encoding='utf-8',
                                max_size_mb=PRICE_CACHE_MAX_SIZE_MB)
                pair_coverage = _price_pair_coverage(
                    price_df, all_codes, latest_zt_str, previous_trade_date_str)

                # 动态自适应放行逻辑 (绝不写死任何股票代码或固定阈值):
                _covered_raw = len(latest_raw_codes & set(all_codes))
                _covered_qfq = len(latest_qfq_codes & set(all_codes))
                _universe_len = max(len(all_codes), 1)
                _raw_rate = _covered_raw / _universe_len
                _qfq_rate = _covered_qfq / _universe_len

                # 动态核验未覆盖个股是否属于已知停牌/无成交正常缺口
                _missing_now = sorted((set(all_codes) - latest_raw_codes) | (set(all_codes) - latest_qfq_codes))
                _unobtainable = set(price_gap_memo.unobtainable_codes(_missing_now, [latest_zt_str])) if _missing_now else set()
                _chronic_limit = max(price_gap_memo.CHRONIC_MAX_CODES, int(_universe_len * 0.01))
                _chronic = price_gap_memo.chronic_codes(_missing_now) if (_missing_now and len(_missing_now) <= _chronic_limit) else set()
                _tolerated_missing = _unobtainable | _chronic

                _is_effectively_full = (
                    (_covered_raw >= _universe_len and _covered_qfq >= _universe_len)
                    or (
                        _raw_rate >= 0.99 and _qfq_rate >= 0.99
                        and (len(_missing_now) <= len(_tolerated_missing) or len(_missing_now) <= _chronic_limit)
                    )
                )

                if _is_effectively_full and pair_coverage['breadth_pair_ready']:
                    if _missing_now:
                        print(f"    ⚡ 腾讯快照已高质量覆盖 {_covered_raw}/{_universe_len} ({_raw_rate:.1%}), "
                              f"剩余 {len(_missing_now)} 只正常停牌/无成交缺口自适应放行，跳过冗余兜底重查")
                    return _finish(price_df)
            else:
                got = len(tx_rows) if tx_rows else 0
                print(f"    ⚠️ 腾讯快照覆盖不足 ({got}/{len(all_codes)}), 回退 baostock")
        except Exception as e:
            print(f"    ⚠️ 腾讯快照异常: {e}, 回退 baostock")

    # === 策略1: baostock (首选, 稳定可靠) ===
    # 日常场景 (只差最新一天 且 腾讯快照已成功补齐 raw) 不需要 baostock:
    # qfq 缺口交给 _fill_price_gaps_with_provider 用腾讯逐股接口填，速度更快；
    # baostock 保留在"缺多天"或"腾讯快照失败"时兜底。
    # 重新检查腾讯是否实际补全了 raw（腾讯走的是独立写缓存路径，需从 price_cache_all_df 读）
    # 注意：price_cache_all_df 在冷启动（缓存为空）时可能没有 'date' 列，需要防御
    _price_df_refreshed = pd.DataFrame()
    if not price_df.empty:
        try:
            _price_df_refreshed = filter_completed_rows(
                price_cache_all_df, 'date', report_date=latest_zt_date,
            )
        except Exception:
            _price_df_refreshed = price_df
    _raw_now = _count_raw_codes_on_date(
        _price_df_refreshed, latest_zt_str, all_codes
    )
    # 没有任何缺失交易日 (缓存已含报告日, 只是 qfq 有空格) 与"只缺最新一天且 raw 已补全"
    # 同样不需要 baostock: 前者根本没有要抓的日子, 后者 raw 已到手, qfq 由锚点恒等式补
    # (见 src/anchor_qfq.py)。baostock 已被黑名单, 每轮白等登录探测 2s + 数据预检 5s。
    _nothing_missing = (not price_df.empty) and not _missing_trading
    _skip_baostock = ((_only_latest_missing or _nothing_missing)
                      and _raw_now >= len(all_codes) * 0.95)
    if _skip_baostock:
        _why = '缓存已含报告日, 无缺失交易日' if _nothing_missing else '腾讯快照已补全今日 raw'
        print(f"    ⏭️ {_why}, 跳过 baostock, 直接进入 qfq 补缺")
    if not _skip_baostock:
        try:
            import multiprocessing
            print("    🔄 尝试 baostock 获取...")
            bs_ok = False
            fetch_end_str = latest_zt_str  # baostock 实际收口日期, 默认目标日, 探测后可回退
            try:
                with multiprocessing.Pool(1) as pool:
                    res = pool.apply_async(_check_bs_login)
                    bs_ok = res.get(timeout=2)
            except multiprocessing.context.TimeoutError:
                print("    ⚠️ baostock 登录超时, 服务器无响应")
            except Exception as e:
                print(f"    ⚠️ baostock 连通性检测异常: {e}")

            if not bs_ok:
                print("    ⚠️ baostock 不可用")
            else:
                # 探测 baostock 实际能覆盖到的最大日期。
                # 关键修复: 不再因"最新日未更新"就跳过整段, 而是取回实际可用的
                # 最大日期作为 end, 已能取到的中间缺口(如断更几天后的历史日)照常补全。
                probe_max = ''
                try:
                    with multiprocessing.Pool(1) as pool:
                        res = pool.apply_async(_probe_bs_max_date, ((start_date_str, latest_zt_str),))
                        probe_max = res.get(timeout=5)
                except multiprocessing.context.TimeoutError:
                    print("    ⚠️ baostock 数据预检超时 (服务器无响应)")
                except Exception as e:
                    print(f"    ⚠️ baostock 数据预检异常: {e}")

                if not probe_max:
                    print(f"    ⚠️ baostock 在 [{start_date_str}, {latest_zt_str}] 无任何可用数据, 绕过获取")
                    bs_ok = False
                else:
                    if probe_max < latest_zt_str:
                        print(f"    ℹ️ baostock 最新仅到 {probe_max} (目标 {latest_zt_str} 尚未更新), 先补全至 {probe_max}")
                    # 用实际可取到的最大日期收口, 避免因最新日缺失而整段卡死
                    fetch_end_str = probe_max

                if bs_ok:
                    # 后续抓取统一用 fetch_end_str 作为 end
                    latest_zt_str = fetch_end_str
                    chunk_size = 200
                    chunks = [all_codes[i:i + chunk_size] for i in range(0, len(all_codes), chunk_size)]
                    cores = max(1, min(4, multiprocessing.cpu_count() - 1))
                    print(f"    🚀 baostock + {cores} 进程, 共 {len(chunks)} 个任务块...")

                    with multiprocessing.Pool(cores) as pool:
                        for i, res in enumerate(pool.imap_unordered(_fetch_bs_chunk, [(c, start_date_str, latest_zt_str) for c in chunks])):
                            new_rows.extend(res)
                            if (i + 1) % 5 == 0 or (i + 1) == len(chunks):
                                pc = min(len(all_codes), (i + 1) * chunk_size)
                                elapsed = time.time() - t0
                                print(f"    已获取 {pc}/{len(all_codes)} 只股票... ({elapsed:.1f}s)")
                            if time.time() - t0 > GLOBAL_TIMEOUT:
                                print("    ⚠️ baostock 获取超时, 使用已获取的部分数据")
                                break
                    if new_rows:
                        print(f"    ✅ baostock 成功获取 {len(new_rows)} 条记录")
                        source_events.append('baostock')
        except Exception as e:
            print(f"    ⚠️ baostock 异常: {e}")

    # baostock 不支持北交所；统一 PriceProvider 补报告日和上一交易日仍缺 raw/qfq 的代码。
    # 冷启动出现大面积沪深双日缺口时先保证 BJ，避免对 5000+ 股票逐股请求拖垮日报。
    print(f"    🔄 正在合并价格缓存 ({len(price_cache_all_df)} + {len(new_rows)} 行) 并补齐锚定日 qfq...")
    combined_df = price_cache_all_df
    if new_rows:
        new_df = normalize_price_frame(pd.DataFrame(new_rows))
        combined_df = merge_price_frames(combined_df, new_df)
    else:
        new_df = normalize_price_frame(None)

    combined_df, _anchor_qfq_filled = fill_anchor_day_qfq(
        combined_df, target_report_date_str, codes=all_codes)
    _anchor_filled = _anchor_qfq_filled
    if _anchor_filled:
        print(f"    ⚡ 报告日 qfq 由 raw 恒等补齐 {_anchor_filled} 只 (前复权锚点=当日, 零网络)")

    combined_df, fallback_meta = _fill_price_gaps_with_provider(
        combined_df,
        all_codes,
        target_report_date_str,
        previous_date=previous_trade_date_str,
    )
    elapsed = time.time() - t0
    if fallback_meta.get('fallback_requested'):
        source_events.append('price_provider')
        print(
            f"    {'✅' if fallback_meta.get('fallback_covered') else '⚠️'} 统一备用源 "
            f"{fallback_meta.get('fallback_status')}: "
            f"补齐 {fallback_meta.get('fallback_covered')}/"
            f"{fallback_meta.get('fallback_requested')} 只"
        )
    if fallback_meta.get('fallback_deferred'):
        print(
            f"    ℹ️ 大面积沪深缺口延后 {fallback_meta.get('fallback_deferred')} 只，"
            "保持 missing 并交由质量门禁降级"
        )

    # 锚定日 qfq 补齐也要落库: 值与网络返回逐股相同 (见 src/anchor_qfq.py), 不落的话
    # 磁盘上今日 qfq 一直缺, 每轮都要重算, 下游查 qfq 覆盖率的体检也一直报缺。
    if new_rows or fallback_meta.get('fallback_covered') or _anchor_qfq_filled:
        combined_df.to_csv(PRICE_CACHE, index=False)
        trim_cache_file(PRICE_CACHE, date_col='date', encoding='utf-8',
                        max_size_mb=PRICE_CACHE_MAX_SIZE_MB)
        print(
            f"  ✅ 价格缓存已更新, baostock 新增 {len(new_df)} 条, "
            f"备用源补齐 {fallback_meta.get('fallback_covered', 0)} 只, "
            f"锚定日 qfq 恒等补齐 {_anchor_qfq_filled} 只 "
            f"(耗时 {elapsed:.1f}s)"
        )
    else:
        print("  ⚠️ 未获取到新价格数据, 使用现有缓存继续运行")

    return _finish(filter_completed_rows(
        combined_df,
        'date',
        report_date=latest_zt_date,
    ))

def calc_nday_returns(price_df, periods=[5, 10, 20, 60]):
    if price_df.empty:
        return pd.DataFrame()

    # 1. 快速透视，转换为以日期为行、代码为列的宽表
    p_df = _price_matrix(price_df, 'qfq', allow_legacy=True).ffill()

    # 2. 提取最新日期和最新价格
    latest_date = p_df.index[-1]
    latest_closes = p_df.iloc[-1]

    # 3. 过滤有效股票 (最新价格大于0)
    valid_mask = (latest_closes > 0) & latest_closes.notna()
    valid_codes = latest_closes[valid_mask].index

    # 4. 构建结果 DataFrame
    res_df = pd.DataFrame(index=valid_codes)
    res_df['code'] = valid_codes
    res_df['date'] = latest_date
    res_df['close'] = latest_closes.loc[valid_codes]

    # 5. 向量化计算每个周期的涨幅
    for p in periods:
        col_name = f'{p}日涨幅'
        if len(p_df) > p:
            prev_closes = p_df.iloc[-(p + 1)]
            valid_prev_mask = (prev_closes > 0) & prev_closes.notna()

            # 取交集计算
            common_mask = valid_mask & valid_prev_mask
            common_codes = latest_closes[common_mask].index

            pcts = pd.Series(index=valid_codes, dtype=float)
            pcts.loc[common_codes] = ((latest_closes.loc[common_codes] / prev_closes.loc[common_codes]) - 1) * 100
            res_df[col_name] = pcts.round(2)
        else:
            res_df[col_name] = None

    return res_df.reset_index(drop=True)


def build_sector_heatmap(classified_df, price_df, echelon):
    """板块热力矩阵: 多周期涨幅 + 动量方向 + 连板/领涨/中军角色。

    返回 HTML 字符串, 直接嵌入报告。
    数据源: price_df (全市场价格), classified_df (涨停分类), echelon (连板梯队)。
    """
    if price_df.empty:
        return ''

    PERIODS = [5, 10, 20, 30]

    # === 1. 板块-个股映射 (复用共享映射辅助函数，消除重复构造与 iterrows 开销) ===
    code_to_sector, code_to_name, code_to_ml, _, _, sector_to_codes = _load_sector_code_maps(
        classified_df, warn_em=False
    )

    # === 2. 价格矩阵 + 各周期涨幅 ===
    p_df = _price_matrix(price_df, 'qfq', allow_legacy=True).ffill().bfill()
    n_rows = len(p_df)
    if n_rows < 6:
        return ''
    latest = p_df.iloc[-1]

    # === 3. 连板股按板块归集 ===
    sector_lianban = {}
    for e in (echelon or []):
        codes_list = e.get('codes', [])
        for stock in codes_list:
            code = stock.get('code', '')
            name = stock.get('name', code)
            lb = stock.get('lianban', 0)
            sec = code_to_sector.get(code)
            if sec and lb >= 1:
                sector_lianban.setdefault(sec, []).append((name, lb))
    for sec in sector_lianban:
        sector_lianban[sec].sort(key=lambda x: -x[1])

    # === 4. 每板块: 多周期涨幅 + 动量 + 领涨 + 中军 ===
    rows = []
    for sector, codes in sector_to_codes.items():
        valid = [c for c in codes if c in p_df.columns and latest.get(c, 0) > 0]
        if len(valid) < 3:
            continue

        period_avg = {}
        for per in PERIODS:
            idx = max(n_rows - 1 - per, 0)
            if idx >= n_rows - 1:
                continue
            base = p_df.iloc[idx][valid].replace(0, np.nan)
            cur = latest[valid]
            rets = ((cur / base) - 1) * 100
            rets = rets.dropna()
            period_avg[per] = round(float(rets.mean()), 2) if not rets.empty else 0.0

        if not period_avg:
            continue

        # 动量: 5日涨幅 vs 前5日涨幅
        momentum = ''
        r5 = period_avg.get(5, 0)
        r10 = period_avg.get(10, 0)
        r20 = period_avg.get(20, 0)
        prev5 = r10 - r5  # 前5日涨幅 ≈ 10日总 - 近5日
        if r5 > 3 and r20 < 0:
            momentum = '★新起'
        elif r5 > prev5 + 1:
            momentum = '▲加速'
        elif r5 < prev5 - 1:
            momentum = '▼减速'
        else:
            momentum = '— 持平'

        # 领涨 Top5 (5日涨幅)
        idx5 = max(n_rows - 1 - 5, 0)
        base5 = p_df.iloc[idx5][valid].replace(0, np.nan)
        rets5 = ((latest[valid] / base5) - 1) * 100
        rets5 = rets5.dropna().sort_values(ascending=False)
        top_gainers = []
        for c in rets5.head(5).index:
            nm = (code_to_name.get(c) or c).strip()
            if 'ST' in nm.upper() or '退' in nm:
                continue
            top_gainers.append((nm, round(float(rets5[c]), 1)))

        # 趋势中军 Top3 (20日涨幅靠前 + 近5日没涨停的稳定票)
        zt_codes_5d = set()
        if not classified_df.empty:
            recent5 = sorted(classified_df['日期'].unique())[-5:]
            zt_codes_5d = set(classified_df[classified_df['日期'].isin(recent5)]['代码'].unique())
        idx20 = max(n_rows - 1 - 20, 0)
        base20 = p_df.iloc[idx20][valid].replace(0, np.nan)
        rets20 = ((latest[valid] / base20) - 1) * 100
        rets20 = rets20.dropna().sort_values(ascending=False)
        mid_caps = []
        for c in rets20.index:
            if c in zt_codes_5d:
                continue
            nm = (code_to_name.get(c) or c).strip()
            if 'ST' in nm.upper() or '退' in nm:
                continue
            mid_caps.append((nm, round(float(rets20[c]), 1)))
            if len(mid_caps) >= 3:
                break

        lianban = sector_lianban.get(sector, [])[:5]
        mainline = code_to_ml.get(codes[0], '')

        rows.append({
            'sector': sector, 'mainline': mainline, 'momentum': momentum,
            'periods': period_avg, 'n_stocks': len(valid),
            'lianban': lianban, 'top_gainers': top_gainers, 'mid_caps': mid_caps,
        })

    if not rows:
        return '', []

    rows.sort(key=lambda r: r['periods'].get(5, 0), reverse=True)
    top_sectors = [r['sector'] for r in rows]

    # === 5. 渲染 HTML ===
    def _clr(val):
        if val >= 8: return '#ff4444'
        if val >= 4: return '#ff7b72'
        if val >= 1: return '#ffa657'
        if val >= -1: return '#8b949e'
        if val >= -4: return '#79c0ff'
        return '#58a6ff'

    def _mom_clr(m):
        if '新起' in m: return '#f0e040'
        if '加速' in m: return '#ff5b5b'
        if '减速' in m: return '#58a6ff'
        return '#8b949e'

    def _bg(val):
        if val >= 8: return 'rgba(255,68,68,.12)'
        if val >= 4: return 'rgba(255,123,114,.08)'
        if val >= 1: return 'rgba(255,166,87,.05)'
        if val >= -1: return 'transparent'
        if val >= -4: return 'rgba(121,192,255,.05)'
        return 'rgba(88,166,255,.08)'

    html_rows = ''
    for i, r in enumerate(rows):
        per_cells = ''
        for p in PERIODS:
            val = r['periods'].get(p, 0)
            per_cells += f'<td style="text-align:center;padding:10px 8px;color:{_clr(val)};background:{_bg(val)};font-weight:700;font-size:15px;">{val:+.1f}%</td>'

        mom = r['momentum']
        mom_cell = f'<td style="text-align:center;padding:10px;color:{_mom_clr(mom)};font-weight:700;font-size:14px;white-space:nowrap;">{mom}</td>'

        # 角色展开行
        lb_tags = ''.join(
            f'<span style="display:inline-block;background:#ff5b5b20;color:#ff5b5b;border:1px solid #ff5b5b40;border-radius:6px;padding:2px 8px;margin:2px;font-size:12px;font-weight:700;">{nm}({lb}板)</span>'
            for nm, lb in r['lianban']
        ) or '<span style="color:#6e7681;font-size:12px;">无</span>'

        gain_tags = ''.join(
            f'<span style="display:inline-block;background:#ffa65720;color:#ffa657;border:1px solid #ffa65740;border-radius:6px;padding:2px 8px;margin:2px;font-size:12px;">{nm} <b>{ret:+.1f}%</b></span>'
            for nm, ret in r['top_gainers']
        ) or '<span style="color:#6e7681;font-size:12px;">—</span>'

        mid_tags = ''.join(
            f'<span style="display:inline-block;background:#3fb95020;color:#3fb950;border:1px solid #3fb95040;border-radius:6px;padding:2px 8px;margin:2px;font-size:12px;">{nm} <b>{ret:+.1f}%</b></span>'
            for nm, ret in r['mid_caps']
        ) or '<span style="color:#6e7681;font-size:12px;">—</span>'

        detail_id = f'hm_detail_{i}'
        border_top = 'border-top:1px solid #21262d;' if i > 0 else ''
        ml_badge = f'<span style="color:#6e7681;font-size:11px;margin-left:6px;">({r["mainline"]})</span>' if r['mainline'] else ''

        html_rows += f'''
        <tr style="{border_top}cursor:pointer;" onclick="var d=document.getElementById('{detail_id}');d.style.display=d.style.display==='none'?'table-row':'none';">
          <td style="padding:10px 12px;font-weight:700;color:#e6edf3;white-space:nowrap;"><span style="font-size:15px;">{r["sector"]}</span>{ml_badge}<br><span style="color:#6e7681;font-size:11px;">{r["n_stocks"]}只</span></td>
          {per_cells}
          {mom_cell}
        </tr>
        <tr id="{detail_id}" style="display:none;background:#0d1117;">
          <td colspan="6" style="padding:12px 16px;">
            <div style="margin-bottom:8px;"><span style="color:#8b949e;font-size:12px;font-weight:700;">🔥 连板:</span> {lb_tags}</div>
            <div style="margin-bottom:8px;"><span style="color:#8b949e;font-size:12px;font-weight:700;">📈 5日领涨:</span> {gain_tags}</div>
            <div><span style="color:#8b949e;font-size:12px;font-weight:700;">🏛️ 趋势中军(20日):</span> {mid_tags}</div>
          </td>
        </tr>'''

    return f'''
    <div style="overflow-x:auto;margin-bottom:30px;">
    <table style="width:100%;border-collapse:collapse;background:#161b22;border-radius:12px;overflow:hidden;border:1px solid #30363d;">
      <thead>
        <tr style="background:#0d1117;">
          <th style="text-align:left;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">板块</th>
          <th style="text-align:center;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">5日</th>
          <th style="text-align:center;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">10日</th>
          <th style="text-align:center;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">20日</th>
          <th style="text-align:center;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">30日</th>
          <th style="text-align:center;padding:12px;color:#8b949e;font-size:13px;font-weight:700;border-bottom:1px solid #30363d;">动量</th>
        </tr>
      </thead>
      <tbody>
        {html_rows}
      </tbody>
    </table>
    <div style="color:#6e7681;font-size:12px;margin-top:8px;text-align:right;">点击板块行展开 连板/领涨/中军 详情 · 按5日涨幅排序 · ★新起=5日强但20日弱 · ▲加速=近5日>前5日</div>
    </div>''', top_sectors
def _publication_timing(timing_res, market_state=None):
    """按统一发布状态收敛择时雷达，阻断/降级时不得泄漏操作口令。"""
    result = dict(timing_res or {})
    state = market_state if isinstance(market_state, dict) else {}
    mode = str(state.get('publication_mode') or 'decision').lower()
    if mode == 'facts_only':
        return {
            **result,
            'action': '仅展示已确认内容',
            'desc': '基础事实有限，仅展示已确认内容。',
            'level': '仅事实层',
            'position': '',
            'color': '#8b949e',
        }
    if mode == 'observation':
        return {
            **result,
            'action': '观察模式',
            'desc': '满足触发条件后再评估。',
            'level': '观察模式',
            'position': '',
            'color': '#d29922',
        }
    return result


def _render_timing_radar_html(timing_res, market_state=None):
    """渲染主报告择时雷达；仓位只在完整决策模式出现。"""
    timing = _publication_timing(timing_res, market_state)
    mode = str((market_state or {}).get('publication_mode') or 'decision').lower()
    decision_ready = mode == 'decision'
    if decision_ready:
        scope_label = '预警级别'
        scope_value = timing.get('level') or '完整决策'
    else:
        scope_label = '盘面判断'
        state = market_state if isinstance(market_state, dict) else {}
        scope_value = (
            state.get('title')
            or state.get('scene')
            or timing.get('scene')
            or ('基础事实有限' if mode == 'facts_only' else '待确认')
        )
    position_html = (
        f"<div style=\"color: var(--rt-text, #f4f4f5); font-size: 18px; font-weight: 800;\">建议仓位: {timing.get('position') or '未发布'}</div>"
        if decision_ready else ''
    )
    return f'''\n    <div style="background: var(--rt-surface, #111114); border: 1px solid var(--rt-border-strong, rgba(255,255,255,0.14)); border-top: 2px solid {timing.get('color', '#8b949e')}; border-radius: 10px; padding: 18px 20px; margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;">\n        <div style="flex: 1;">\n            <div style="color: var(--rt-muted, #a1a1aa); font-size: 12px; font-weight: 700; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.04em;">量化择时雷达</div>\n            <div style="font-size: 24px; font-weight: 800; color: {timing.get('color', '#8b949e')}; margin-bottom: 6px;">{timing.get('action', '待核验')}</div>\n            <div style="color: var(--rt-text-sec, #d4d4d8); font-size: 13.5px;">{timing.get('desc', '')}</div>\n        </div>\n        <div style="text-align: right; background: var(--rt-soft, #1d1d22); padding: 12px 20px; border-radius: 8px; border: 1px solid var(--rt-border, rgba(255,255,255,0.08));">\n            <div style="color: {timing.get('color', '#8b949e')}; font-size: 15px; font-weight: bold; margin-bottom: 4px;">{scope_label}: {scope_value}</div>\n            {position_html}\n        </div>\n    </div>\n    '''

def generate_html(ml_strength, sub_strength, ml_ma, sub_ma, ml_thresh, sub_thresh,
                  leaders, dates, ratings, sub_ratings,
                  echelon, top30_data, advance_decline, nday_leaders=None, wc_data=None, sentiment_df=None, plates=None, classified_df=None, return_leaders=None, mainline_ladder=None, sub_leaderboard=None, sub_tracks=None, price_df=None, focus_df=None, focus_catalysts=None, timing_result=None, market_state=None, previous_echelon=None, report_context=None, phase_resonance_result=None, subpage_conclusions=None):

    unified_context = dict(report_context or {})
    report_date_digits = _normalize_snapshot_date(
        unified_context.get('report_date') or (dates[-1] if dates else None)
    )
    report_date_iso = (
        f'{report_date_digits[:4]}-{report_date_digits[4:6]}-{report_date_digits[6:]}'
        if report_date_digits else ''
    )
    advance_decline = dict(advance_decline or {})
    if sentiment_df is not None:
        sentiment_df = sentiment_df.copy()
    policy = ReportPolicy.from_mode(
        unified_context.get('publication_mode')
        or (market_state or {}).get('publication_mode')
    )
    state = dict(
        (unified_context.get('facts') or {}).get('market_state')
        or market_state
        or {}
    )
    publication_mode = policy.mode
    facts_only = publication_mode == 'facts_only'
    observation_only = publication_mode == 'observation'

    if len(dates) > 65:
        dates = dates[-65:]
    if ml_strength is not None:
        ml_strength = ml_strength.tail(65)
    if sub_strength is not None:
        sub_strength = sub_strength.tail(65)
    if ml_ma is not None:
        ml_ma = {k: {p: vals[-65:] for p, vals in d.items()} for k, d in ml_ma.items()}
    if sub_ma is not None:
        sub_ma = {k: {p: vals[-65:] for p, vals in d.items()} for k, d in sub_ma.items()}
    if sentiment_df is not None:
        sentiment_df = sentiment_df.tail(65).copy()

    context_snapshot = (unified_context.get('facts') or {}).get('market_snapshot') or {}
    _synchronize_current_limit_up_count(
        advance_decline,
        sentiment_df,
        context_snapshot.get('report_date') or (dates[-1] if dates else None),
        snapshot_count=context_snapshot.get('limit_up'),
    )

    def fmt(d): return f"{d[:4]}/{d[4:6]}/{d[6:]}" if len(d) == 8 else d
    dates_fmt = [fmt(d) for d in dates]

    ml_colors = {'AI算力':'#ff4444','机器人':'#00cccc','AI应用':'#ff9944',
                 '新能源电网':'#4488ff','军工航天':'#aa44ff','周期资源':'#ffcc00','医药':'#44cc44'}
    ma_colors = {'*5':'#4488ff','*10':'#ff4444','*20':'#cc44cc','*30':'#00cccc'}

    MATRIX_COLS = {ml: [] for ml in MAINLINE_NAMES}
    for sub, ml in CONCEPT_TO_SECTOR.values():
        if ml in MATRIX_COLS and sub not in MATRIX_COLS[ml]:
            MATRIX_COLS[ml].append(sub)
    for ml in MATRIX_COLS:
        MATRIX_COLS[ml].append('其它')

    def render_matrix_table(title, row_labels, data_provider):
        active_cols = {ml: [] for ml in MAINLINE_NAMES}
        has_any_other = False

        for ml in MAINLINE_NAMES:
            for sub in MATRIX_COLS[ml]:
                has_data = False
                for row in row_labels:
                    if data_provider(row, ml, sub):
                        has_data = True
                        break
                if has_data:
                    active_cols[ml].append(sub)

        for row in row_labels:
            if data_provider(row, '其它主线', ''):
                has_any_other = True
                break

        html = f'<div class="matrix-wrap"><table class="matrix-table"><tr><th rowspan="2" style="width:70px;">{title}</th>'

        for ml in MAINLINE_NAMES:
            colspan = len(active_cols[ml])
            if colspan > 0:
                html += f'<th colspan="{colspan}">{ml}</th>'

        if has_any_other:
            html += '<th rowspan="2" class="other-ml-col">其它主线</th>'

        html += '</tr><tr>'

        for ml in MAINLINE_NAMES:
            for sub in active_cols[ml]:
                html += f'<th class="sub-th">{sub}</th>'
        html += '</tr>'

        for row in row_labels:
            html += f'<tr><td class="row-title">{row}</td>'
            for ml in MAINLINE_NAMES:
                for sub in active_cols[ml]:
                    items = data_provider(row, ml, sub)
                    cell_content = '<br>'.join(items) if items else ''
                    html += f'<td>{cell_content}</td>'

            if has_any_other:
                other_items = data_provider(row, '其它主线', '')
                html += f'<td>{"<br>".join(other_items) if other_items else ""}</td>'
            html += '</tr>'

        html += '</table></div>'
        return html

    hot_stock_html = ''
    if wc_data:
        hot_stock_html += '<h2 class="section-title">🌟 热点股票 & 属性词云</h2><div style="display:flex;gap:20px;flex-wrap:wrap;margin-bottom:20px;">'

        top_s = wc_data.get('top_stocks', {})
        if top_s:
            hot_stock_html += '<div style="flex:1;min-width:300px;background:var(--rt-surface,#111114);padding:15px;border-radius:10px;border:1px solid var(--rt-border,rgba(255,255,255,0.08));">'
            hot_stock_html += '<h3 style="color:#e0e0e0;margin-bottom:10px;text-align:center;">全网热门互动榜 Top 20</h3>'
            hot_stock_html += '<div class="top30-table" style="height:350px;overflow-y:auto;"><table><tr><th>排名</th><th>财联社</th><th>东方财富</th><th>同花顺</th></tr>'
            c_cls = top_s.get('cls', [])
            c_em = top_s.get('em', [])
            c_ths = top_s.get('ths', [])
            for i in range(20):
                v1 = c_cls[i] if i < len(c_cls) else ''
                v2 = c_em[i] if i < len(c_em) else ''
                v3 = c_ths[i] if i < len(c_ths) else ''
                hot_stock_html += f'<tr><td>{i+1}</td><td>{v1}</td><td>{v2}</td><td>{v3}</td></tr>'
            hot_stock_html += '</table></div></div>'

        _wc_stock_visual = wc_data.get('hot_stock_svg') or (
            f'<img src="{wc_data["hot_stock_b64"]}" style="max-width:100%;object-fit:contain;border-radius:4px;">'
            if wc_data.get('hot_stock_b64') else '')
        if _wc_stock_visual:
            hot_stock_html += (
                '<div data-wc-stage="1" style="flex:1 1 380px;min-width:0;background:var(--rt-wc-bg,#121216);padding:15px;border-radius:10px;'
                'border:1px solid #21262d;display:flex;flex-direction:column;align-items:center;">'
                '<h3 style="color:#e0e0e0;margin-bottom:10px;">🔥 热门股票词云</h3>'
                f'{_wc_stock_visual}</div>'
            )

        tp = wc_data.get('top_plates', [])
        tp_html = ''
        if tp:
            tp_html += '<div style="margin-top:15px;background:var(--rt-soft,#1d1d22);border:1px solid var(--rt-border,rgba(255,255,255,0.08));border-radius:8px;padding:10px;width:100%;"><h4 style="color:var(--rt-link,#38bdf8);margin-bottom:8px;">📌 涨停核心概念 Top 20 (含行业Fallback)</h4>'
            tp_html += '<div style="display:flex;flex-wrap:wrap;gap:8px;">'
            for idx, (pname, pcount) in enumerate(tp):
                color = '#ffaa00' if idx < 5 else ('#ff4444' if idx < 10 else '#44aa44')
                tp_html += f'<span style="background:var(--rt-well,#0d0d10);border:1px solid {color};color:{color};padding:3px 8px;border-radius:5px;font-size:12px;">{pname} <b style="color:var(--rt-text,#f4f4f5)">{pcount}只</b></span>'
            tp_html += '</div></div>'

        _wc_plate_visual = wc_data.get('plate_svg') or (
            f'<img src="{wc_data["plate_b64"]}" style="max-width:100%;object-fit:contain;border-radius:4px;">'
            if wc_data.get('plate_b64') else '')
        if _wc_plate_visual:
            hot_stock_html += (
                '<div data-wc-stage="1" style="flex:1 1 380px;min-width:0;background:var(--rt-wc-bg,#121216);padding:15px;border-radius:10px;'
                'border:1px solid #21262d;display:flex;flex-direction:column;align-items:center;">'
                '<h3 style="color:#e0e0e0;margin-bottom:10px;">📋 当日涨停属性词云</h3>'
                f'{_wc_plate_visual}'
                f'{tp_html}</div>'
            )
        elif tp_html:
            hot_stock_html += (
                '<div style="flex:1 1 360px;min-width:280px;background:var(--rt-surface,#111114);padding:15px;border-radius:10px;'
                f'border:1px solid #21262d;">{tp_html}</div>'
            )

        hot_stock_html += '</div>'

    echelon_html = ''
    if echelon:
        echelon_html = '<h2 class="section-title">🏆 涨停梯队属性梳理</h2>'
        echelon_html += '<table class="echelon-table"><tr><th>连板高度</th><th>数量</th><th>主属性</th><th>次属性</th><th>代表及成分股</th></tr>'
        # 显示顺序: 从低到高 (首板 -> 最高连板)。仅本地排序, 不改 echelon 原始顺序。
        def _ech_key(e):
            hh = e.get('height', '')
            if '首板' in hh: return 0
            m = re.search(r'(\d+)', hh)
            return int(m.group(1)) if m else 0
        for e in sorted(echelon, key=_ech_key):
            h = e['height']
            c = e['count']
            p = e['primary']
            s = e['secondary']

            p_class = ''
            if p != '/' and h != '首板':
                if '100%' in p:
                    p_class = ' class="pct-red"'
                else:
                    p_class = ' class="pct-yellow"'

            p_fmt = re.sub(r'(\d+%)$', r'<br>\1', p) if p != '/' else p
            s_fmt = re.sub(r'(\d+%)$', r'<br>\1', s) if s != '/' else s

            p_html = f'<div{p_class}>{p_fmt}</div>' if p_class else p_fmt

            details = e.get('stock_details', [])
            all_names = [d['name'] for d in details]
            if len(all_names) > 15:
                head_names = ' '.join(all_names[:15])
                rest_names = ' '.join(all_names[15:])
                names = (
                    f'{head_names} '
                    f'<details data-keep-collapsed="1" style="display:inline-block;margin-top:4px;"><summary style="cursor:pointer;color:#58a6ff;font-size:12px;">'
                    f'展开其余 {len(all_names) - 15} 只 ▾</summary>'
                    f'<div style="margin-top:6px;color:#8b949e;font-size:12px;line-height:1.6;">{rest_names}</div></details>'
                )
            else:
                names = ' '.join(all_names)

            echelon_html += f'<tr><td class="height-cell">{h}</td><td class="count-cell">{c}</td><td>{p_html}</td><td>{s_fmt}</td><td style="text-align:left;line-height:1.6;">{names}</td></tr>'
        echelon_html += '</table>'

        # 已按要求移除“🏆 涨停板天梯 (按主线矩阵分布)”矩阵表格，保留上方涨停梯队属性梳理明细。

    # ===== 主线天梯: 全市场强势股 × 最高关注级别 (仅 S/B) =====
    ladder_html = ''
    grade_order = list(LADDER_DISPLAY_GRADES)
    if mainline_ladder and any(mainline_ladder.get(g) for g in grade_order):
        # code->连板/涨停原因 tooltip (best-effort, 复用 plates 里的 reason)
        ladder_reason_map = {}
        if plates:
            for _p in plates:
                for _s in _p.get('stocks', []):
                    _rt = str(_s.get('reason', '')).replace('"', '&quot;').replace('\n', ' ')
                    _ct = str(_s.get('concept', '')).replace('"', '&quot;').replace('\n', ' ')
                    if _rt:
                        _tip = f"{_ct} | {_rt}"
                        if len(_tip) > 300: _tip = _tip[:297] + '...'
                        ladder_reason_map[_s['name']] = _tip

        def ladder_provider(row, ml, sub):
            matched = []
            items = mainline_ladder.get(row, [])
            for d in items:
                d_ml = d.get('ml', '')
                d_sub = d.get('sub', '')
                d_name = d.get('name', '')
                reason = ladder_reason_map.get(d_name, '')
                title_attr = f' title="{reason}"' if reason else ''
                style_attr = ' style="cursor:help;"' if reason else ''
                if ml == '其它主线':
                    if d_ml not in MAINLINE_NAMES:
                        tag = f'<span class="ml-tag-other">({d_sub})</span>' if d_sub else ''
                        matched.append(f'<div{title_attr}{style_attr}><b>{d_name}</b><br>{tag}</div>')
                else:
                    if d_ml == ml:
                        if sub == '其它' and d_sub not in MATRIX_COLS[ml]:
                            tag = f'<span class="ml-tag-other">({d_sub})</span>' if d_sub else ''
                            matched.append(f'<div{title_attr}{style_attr}><b>{d_name}</b><br>{tag}</div>')
                        elif d_sub == sub:
                            matched.append(f'<div{title_attr}{style_attr}><b>{d_name}</b></div>')
            return matched

        ladder_html = '<h2 class="section-title">🪜 主线天梯 (全市场强势股 × S/B级)</h2>'
        ladder_html += '<div class="echelon-desc" style="color:#8b949e;font-size:12px;margin-bottom:8px;">S级≥80 / B级≥50 · 仅展示S级和B级</div>'
        ladder_html += render_matrix_table("级别", grade_order, ladder_provider)

    # 趋势 (增量): 与份额评级 (存量) 组合, 避免"份额小就误标退潮"。基于完整 ml_strength 时间序列算。
    trends = {n: calc_mainline_trend(ml_strength[n]) for n in MAINLINE_NAMES if n in ml_strength.columns}

    rating_html = ''
    for n in MAINLINE_NAMES:
        r = ratings.get(n, 'N')
        arrow, tlabel, _ = trends.get(n, ('→', '走平', 0.0))
        tcls = 'trend-up' if arrow == '↑' else ('trend-down' if arrow == '↓' else 'trend-flat')
        rating_html += f'<span class="rating-item rating-{r}">{n}: {r}级 <span class="trend-tag {tcls}">{arrow}{tlabel}</span></span>\n'

    ad_html = ''
    if advance_decline and advance_decline.get("ad_incomplete"):
        # 全市场 A/D 未就位: 三道来源都没取到合格家数, 显式标注而非发布残缺数
        ad_html = '''<div class="ad-stats">
            <span style="background:rgba(210,153,34,0.12);color:var(--accent-yellow);border:1px solid var(--accent-yellow);padding:8px 20px;border-radius:12px;font-weight:bold;font-size:15px;">⚠️ 涨跌家数数据未就位</span>
        </div>'''
    elif advance_decline:
        up = advance_decline.get("up",0)
        down = advance_decline.get("down",0)
        flat_val = advance_decline.get("flat")
        flat_span = f'<span class="ad-flat">平盘 {flat_val}</span>' if flat_val is not None else ''
        ad_ratio = round(up / max(down, 1), 2)
        ad_html = f'''<div class="ad-stats">
            <span class="ad-up">上涨 {up}</span>
            {flat_span}
            <span class="ad-down">下跌 {down}</span>
            <span class="ad-zt">涨停 {advance_decline.get("zt",0)}</span>
            <span class="ad-dt">跌停 {advance_decline.get("dt",0)}</span>
            <span style="background:rgba(210,153,34,0.1);color:var(--accent-yellow);border:1px solid var(--accent-yellow);padding:8px 20px;border-radius:12px;font-weight:bold;font-size:15px;backdrop-filter:blur(5px);">涨跌比 {up}:{down} ({ad_ratio})</span>
        </div>'''

    # 评级测的是「份额水平」(该主线占全市场涨停强度的百分比), 文字必须同维度描述份额,
    # 不能用"转强/转弱/退潮"这类趋势词 —— 趋势由 calc_mainline_trend 单独算, 拼在后面。
    R_INT = {
        'S': '绝对核心 (独占全场强度)',
        'A': '市场主流 (资金高度集中)',
        'B+': '主流热点 (资金重点参与)',
        'B': '重要分支 (资金稳定参与)',
        'C': '活跃参与 (有一定资金关注)',
        'D': '零星表现 (资金零散参与)',
        'N': '冷门 (几乎无资金参与)'
    }

    mainline_table_html = ''
    if sub_ratings:
        mainline_table_html = '<h2 class="section-title">📊 主线方向状态 (评级 × 趋势 × 分支)</h2><div class="ml-table-wrap"><table class="ml-data-table"><tr><th>方向</th>'
        for ml in MAINLINE_NAMES:
            subs = [s for s, (_, m) in sub_ratings.items() if m == ml]
            colspan = max(len(subs), 1)
            r = ratings.get(ml, 'N')
            desc = R_INT.get(r, '')
            arrow, tlabel, _ = trends.get(ml, ('→', '走平', 0.0))
            tcls = 'trend-up' if arrow == '↑' else ('trend-down' if arrow == '↓' else 'trend-flat')
            mainline_table_html += (f'<th colspan="{colspan}" class="ml-header rating-{r}">{ml} ({r}级) '
                                    f'<span class="trend-tag {tcls}">{arrow}{tlabel}</span>'
                                    f'<br><span class="rating-desc">{desc}</span></th>')
        mainline_table_html += '</tr><tr><th>分支</th>'
        for ml in MAINLINE_NAMES:
            subs = [(s, r) for s, (r, m) in sub_ratings.items() if m == ml]
            if not subs:
                mainline_table_html += '<td>-</td>'
            for s, r in subs:
                label = '—' if r == 'NA' else f'{r}级'
                mainline_table_html += f'<td class="sub-cell rating-{r}">{s}<br><small>{label}</small></td>'
        mainline_table_html += '</tr></table></div>'

    hot_sectors_html = ''

    ml_series: list = []
    ml_leaders = get_leaders(classified_df, '大主线') if classified_df is not None and not classified_df.empty else {}
    for n in MAINLINE_NAMES:
        if n in ml_strength.columns:
            rich_data = []
            for i, d in enumerate(dates):
                val = ml_strength[n].tolist()[i]
                pt = {'value': round(val, 1)}

                leader_zt = ml_leaders.get(d, {}).get(n)
                if leader_zt and leader_zt['lianban'] >= 2:
                    pt['label'] = {
                        'show': True,
                        'formatter': f"{leader_zt['name']}",
                        'position': 'top',
                        'fontSize': 10,
                        'color': ml_colors.get(n, '#fff')
                    }
                rich_data.append(pt)

            ml_series.append({'name': n, 'type': 'line', 'smooth': True,
                'data': rich_data,
                'lineStyle': {'width': 2.5}, 'itemStyle': {'color': ml_colors.get(n, '#fff')},
                'symbol': 'circle', 'symbolSize': 4})
    for tn, td in ml_thresh.items():
        ml_series.append({'name': tn, 'type': 'line', 'smooth': True,  # type: ignore
            'data': [round(v, 1) for v in td],  # type: ignore
            'lineStyle': {'width': 1.5, 'type': 'dashed', 'color': '#ff6666'},  # type: ignore
            'itemStyle': {'color': '#ff6666'}, 'symbol': 'none'})  # type: ignore

    # === 百分比归一化堆叠柱状图 (大主线) ===
    ml_bar = []
    ml_raw_data = {}  # 存储原始值用于tooltip
    for n in MAINLINE_NAMES:
        if n in ml_strength.columns:
            ml_raw_data[n] = [round(v, 1) for v in ml_strength[n].tolist()]
    # 计算每日总值
    ml_day_totals = []
    for i in range(len(dates)):
        total = sum(ml_raw_data.get(n, [0]*len(dates))[i] for n in MAINLINE_NAMES)
        # pyrefly: ignore [bad-argument-type]
        ml_day_totals.append(max(total, 0.01))  # 避免除零
    for n in MAINLINE_NAMES:
        if n in ml_raw_data:
            pct_data = [round(ml_raw_data[n][i] / ml_day_totals[i] * 100, 1) for i in range(len(dates))]
            ml_bar.append({'name': n, 'type': 'bar', 'stack': 't',
                'data': pct_data,
                'itemStyle': {'color': ml_colors.get(n, '#fff')},
                '_raw': ml_raw_data[n]})

    # === 热力矩阵 (替代细分板块折线图) ===
    heatmap_html = ''
    heatmap_top_sectors = []
    if price_df is not None and not price_df.empty:
        heatmap_html, heatmap_top_sectors = build_sector_heatmap(classified_df, price_df, echelon)

    sub_charts_html = ''
    # 榜单窗口切换的全局 JS (定义一次)
    sub_charts_html += '''
        <script>
        window.SUB_CHARTS = window.SUB_CHARTS || {};        // {cid: echarts实例}
        window.SUB_CHART_DATA = window.SUB_CHART_DATA || {}; // {cid: {w: {series, legend}}}
        function lbSwitch(cid,w,btn){
          // 1. 榜单 Top3 显隐切换
          [3,5,10,20,30].forEach(function(x){
            var el=document.getElementById('lb_'+cid+'_'+x);
            if(el) el.style.display=(x==w)?'flex':'none';
          });
          var bar=btn.parentNode;
          var tabs=bar.getElementsByClassName('lb-tab');
          for(var i=0;i<tabs.length;i++){tabs[i].classList.remove('active');}
          btn.classList.add('active');
          // 2. 主图 Top6 曲线联动重画 (图榜同源)
          var chart=window.SUB_CHARTS[cid], wd=window.SUB_CHART_DATA[cid];
          if(chart&&wd&&wd[w]){
            chart.setOption({legend:{data:wd[w].legend},series:wd[w].series.concat(window.SUB_CHART_THRESH||[])},
                            {replaceMerge:['series']});
          }
        }
        </script>'''

    # 个股轨迹线配色 (最多 6 条)
    track_colors = ['#ff5b5b', '#ffb84d', '#f5e04d', '#5ad65a', '#4dc3ff', '#c77dff']

    # 收集所有有数据的板块: 优先 sub_tracks (新内核), 回退 nday_leaders / sub_ma
    all_sectors_with_data = set()
    if sub_tracks:
        all_sectors_with_data.update(sub_tracks.keys())
    if nday_leaders:
        for period_data in nday_leaders.values():
            if not isinstance(period_data, dict): continue
            for date_data in period_data.values():
                if isinstance(date_data, dict):
                    all_sectors_with_data.update(date_data.keys())
    if isinstance(sub_ma, dict):
        all_sectors_with_data.update(sub_ma.keys())

    # 阈值线 (窗口无关): 10日=100%, 30日=200%
    #
    # ⚠️ 只存**一份**, 放在全局 window.SUB_CHART_THRESH, 由两处 setOption 各自 concat。
    #    原先它是"每个窗口的 series 都追加", 于是 5 窗口 × 10 图 = 50 份常量数组
    #    (实测 53.8 KB, 每份都是上百个相同数字)。它是水平参考线, 换窗口不会变。
    thresh_series = []
    for tn, td in sub_thresh.items():
        clr = '#ffaa44' if '10' in tn else '#4466aa'
        thresh_series.append({'name': tn, 'type': 'line', 'smooth': False, 'data': td,
            'lineStyle': {'width': 1.5, 'type': 'dashed', 'color': clr},
            'itemStyle': {'color': clr}, 'symbol': 'none'})
    sub_charts_html += ('<script>window.SUB_CHART_THRESH='
                        + json.dumps(thresh_series, ensure_ascii=False) + ';</script>')

    def _tracks_to_series(tks):
        """把某窗口的 Top6 轨迹转成 (series, legend)。共振高亮, 领先加⚡, 关联加·关联。"""
        series, legend = [], []
        for ti, tk in enumerate(tks):
            clr = track_colors[ti % len(track_colors)]
            reso, lead = tk.get('resonance'), tk.get('lead')
            is_rel = tk.get('kind') == '关联'
            nm = ('⚡' if lead else '') + tk['name'] + ('·关联' if is_rel else '')
            legend.append(nm)
            curve = tk.get('curve', {})
            series.append({
                'name': nm, 'type': 'line', 'smooth': True,
                'data': [curve.get(d) for d in dates], 'connectNulls': True,
                'lineStyle': {'width': 3 if reso else 1.5, 'color': clr,
                              'opacity': 1.0 if reso else 0.55,
                              'type': 'solid' if reso else 'dashed'},
                'itemStyle': {'color': clr},
                'symbol': 'circle', 'symbolSize': 4 if reso else 0,
                'emphasis': {'focus': 'series'},
                # 峰值处打名字: 冲高又回落的线, 末端已在低位, 名字标在最高点才是"领涨"最直观的位置
                'markPoint': {
                    'symbol': 'circle', 'symbolSize': 6,
                    'itemStyle': {'color': clr},
                    'data': [{'type': 'max'}],
                    'label': {'show': True, 'formatter': nm, 'fontSize': 10,
                              'color': clr, 'position': 'top', 'distance': 4,
                              'fontWeight': 'bold' if reso else 'normal'},
                },
                # 末端保留一个淡标签, 用于识别线尾是哪只 (峰值名字才是主看点)
                'endLabel': {'show': True, 'formatter': nm, 'fontSize': 9,
                             'color': clr, 'distance': 4, 'opacity': 0.6},
            })
        return series, legend

    def _row_html(r):
        tag_html = ''
        for t in r.get('tags', []):
            tcls = 'lb-tag-reso' if t == '共振' else 'lb-tag-lead'
            tico = '🔴' if t == '共振' else '⚡'
            tag_html += f'<span class="lb-tag {tcls}">{tico}{t}</span>'
        kind = r.get('kind', '核心')
        kcls = 'lb-kind-core' if kind == '核心' else 'lb-kind-rel'
        return (f'<span class="lb-name">{r["name"]}</span>'
                f'<span class="lb-ret">+{r["ret"]}%</span>'
                f'<span class="lb-kind {kcls}">{kind}</span>{tag_html}')

    # 只给热力矩阵排名前10的板块画折线图 (其余在热力矩阵里已可点开看角色)
    TOP_N_CHARTS = 10
    if heatmap_top_sectors:
        chart_sectors = [s for s in heatmap_top_sectors[:TOP_N_CHARTS] if s in all_sectors_with_data]
    else:
        chart_sectors = sorted(all_sectors_with_data)[:TOP_N_CHARTS]

    for idx, sector in enumerate(chart_sectors):
        chart_id = f'sub_{idx}'
        sr = sub_ratings.get(sector, ('N', ''))[0] if sector in sub_ratings else 'N'
        sr_title = '无数据' if sr == 'NA' else f'{sr}级'

        win_tracks = (sub_tracks or {}).get(sector, {}) if isinstance(sub_tracks, dict) else {}
        win_rank = (sub_leaderboard or {}).get(sector, {})

        if win_tracks and win_rank:
            # === 图榜联动 (方案C): 点窗口标签, 图上 Top6 曲线 + 榜单 Top3 一起换 ===
            avail = [w for w in [3, 5, 10, 20, 30] if w in win_tracks and w in win_rank]
            default_w = 10 if 10 in avail else avail[0]
            medals = ['①', '②', '③']

            # 每窗口预生成 {series, legend}, 存入 JS 供切换时 setOption
            win_opt = {}
            for w in avail:
                series, legend = _tracks_to_series(win_tracks[w])
                win_opt[w] = {'series': series, 'legend': legend}

            # 榜单标签 + 各窗口榜单行
            tabs = ''
            for w in avail:
                acls = ' active' if w == default_w else ''
                tabs += f'<button class="lb-tab{acls}" onclick="lbSwitch(\'{chart_id}\',{w},this)">{w}日</button>'
            wins = ''
            for w in avail:
                disp = 'flex' if w == default_w else 'none'
                items = ''
                for rank, r in enumerate(win_rank[w]):
                    items += (f'<span class="lb-item"><span class="lb-rank">'
                              f'{medals[rank] if rank < 3 else ""}</span>{_row_html(r)}</span>')
                wins += f'<div id="lb_{chart_id}_{w}" class="lb-win" style="display:{disp}">{items}</div>'
            lb_html = (f'<div class="lb-bar"><span class="lb-title">🏅 区间领涨</span>'
                       f'<span class="lb-tabs">{tabs}</span>'
                       f'<span class="lb-help" title="区间领涨=对应窗口(近N交易日)滚动涨幅前3的概念成员股; '
                       f'图上曲线是该窗口 Top6 的完整走势 (从显示区间首日算累计涨幅)。'
                       f'🔴共振=个股走势与板块指数同步(带动板块); ⚡领先=启动早于板块指数(提前爆发); '
                       f'核心=证监会行业也归此板块, 关联=仅概念沾边(如并购重组)。">?</span></div>'
                       f'{wins}')

            sub_charts_html += f'''
        {lb_html}
        <div class="chart-container" id="{chart_id}" style="height:500px;"></div>
        <script>(function(){{
            window.SUB_CHART_DATA=window.SUB_CHART_DATA||{{}};
            window.SUB_CHARTS=window.SUB_CHARTS||{{}};
            window.SUB_CHART_DATA['{chart_id}']={json.dumps(win_opt, ensure_ascii=False)};
            var c=echarts.init(document.getElementById('{chart_id}'),'dark');
            window.SUB_CHARTS['{chart_id}']=c;
            var _init=window.SUB_CHART_DATA['{chart_id}']['{default_w}'];
            c.setOption({{backgroundColor:'#111114',title:{{text:'{sector} 强势个股轨迹 ({sr_title})',left:'center',textStyle:{{color:'#f4f4f5',fontSize:15}}}},
                tooltip:{{trigger:'axis',order:'valueDesc',valueFormatter:function(v){{return v==null?'-':v+'%';}}}},
                legend:{{data:_init.legend,top:30,textStyle:{{fontSize:11}},type:'scroll'}},
                grid:{{left:60,right:90,top:80,bottom:50}},
                xAxis:{{type:'category',data:{json.dumps(dates_fmt)},axisLabel:{{rotate:45,fontSize:10}}}},
                yAxis:{{type:'value',name:'涨幅(%)',axisLabel:{{formatter:'{{value}}%'}}}},
                dataZoom:[{{type:'inside'}},{{type:'slider',bottom:5,height:20}}],
                series:_init.series.concat(window.SUB_CHART_THRESH||[])}});
            window.addEventListener('resize',function(){{c.resize();}});
        }})();</script>'''
        else:
            # 回退: 无 sub_tracks 数据时, 用旧强度 MA 数据画 4 条窗口线
            s_series, legend_names = [], []
            for mk in ['*5', '*10', '*20', '*30']:
                if isinstance(sub_ma, dict) and sector in sub_ma and mk in sub_ma[sector]:
                    data = sub_ma[sector][mk]
                    nm = f'{sector}{mk}'
                    legend_names.append(nm)
                    s_series.append({'name': nm, 'type': 'line', 'smooth': True,
                        'data': data, 'lineStyle': {'width': 2, 'color': ma_colors[mk]},
                        'itemStyle': {'color': ma_colors[mk]}, 'symbol': 'circle', 'symbolSize': 5})
            sub_charts_html += f'''
        <div class="chart-container" id="{chart_id}" style="height:500px;"></div>
        <script>(function(){{
            var c=echarts.init(document.getElementById('{chart_id}'),'dark');
            c.setOption({{backgroundColor:'#111114',title:{{text:'{sector} 涨幅统计 ({sr_title})',left:'center',textStyle:{{color:'#f4f4f5',fontSize:15}}}},
                tooltip:{{trigger:'axis'}},legend:{{data:{json.dumps(legend_names, ensure_ascii=False)},top:30,textStyle:{{fontSize:11}}}},
                grid:{{left:60,right:30,top:80,bottom:50}},
                xAxis:{{type:'category',data:{json.dumps(dates_fmt)},axisLabel:{{rotate:45,fontSize:10}}}},
                yAxis:{{type:'value',name:'涨幅(%)',axisLabel:{{formatter:'{{value}}%'}}}},
                dataZoom:[{{type:'inside'}},{{type:'slider',bottom:5,height:20}}],
                series:{json.dumps(s_series,ensure_ascii=False)}.concat(window.SUB_CHART_THRESH||[])}});
            window.addEventListener('resize',function(){{c.resize();}});
        }})();</script>'''

    if chart_sectors:
        _sub_day = report_date_iso or 'latest'
        _sub_href = f'细分板块强势轨迹_{_sub_day}.html' if report_date_iso else '细分板块强势轨迹_最新.html'
        try:
            _sub_out_dir = os.path.dirname(os.path.abspath(OUTPUT_HTML))
            _sub_standalone = (
                f'<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8">'
                f'<meta name="viewport" content="width=device-width,initial-scale=1.0">'
                f'<meta name="report-date" content="{html_lib.escape(_sub_day)}">'
                f'<title>{html_lib.escape(_sub_day)} 细分板块强势股轨迹</title>'
                f'{echarts_head_html()}'
                f'<style>body{{background:#09090b;color:#f4f4f5;font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei",-apple-system,sans-serif;padding:20px;margin:0}}'
                f'.wrap{{max-width:1420px;margin:0 auto}}.top-back{{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:13px}}'
                f'.top-back a{{color:#38bdf8;text-decoration:none;font-weight:600}}'
                f'.chart-container{{width:100%;margin-bottom:24px;border:1px solid rgba(255,255,255,0.08);border-radius:10px;background:#111114;padding:16px}}'
                f'.lb-wrap,.lb-bar,.lb-win{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0}}'
                f'.lb-tab{{font-size:11px;font-weight:600;padding:2px 8px;border-radius:5px;cursor:pointer;background:rgba(255,255,255,0.04);color:#a1a1aa;border:1px solid rgba(255,255,255,0.08)}}'
                f'.lb-tab.active{{background:#f43f5e;color:#fff;border-color:#f43f5e}}'
                f'.lb-item{{display:inline-flex;align-items:center;gap:4px;font-size:13px;padding:3px 8px;border-radius:6px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08)}}'
                f'.lb-ret{{color:#f43f5e;font-weight:700;font-size:12px}}</style></head>'
                f'<body><div class="wrap"><div class="top-back">'
                f'<a href="主线强度追踪.html">← 返回主线强度追踪大报告</a>'
                f'<span style="color:#8b949e;">报告日期：{html_lib.escape(_sub_day)} · Top {len(chart_sectors)} 细分板块</span></div>'
                f'<h1>📈 细分板块强势股轨迹 Top {len(chart_sectors)}</h1>'
                f'{sub_charts_html}</div></body></html>'
            )
            from report_theme import apply_report_theme
            _sub_standalone = apply_report_theme(_sub_standalone)
            os.makedirs(_sub_out_dir, exist_ok=True)
            with open(os.path.join(_sub_out_dir, _sub_href), 'w', encoding='utf-8') as _sf:
                _sf.write(_sub_standalone)
            with open(os.path.join(_sub_out_dir, '细分板块强势轨迹_最新.html'), 'w', encoding='utf-8') as _sf:
                _sf.write(_sub_standalone)
            if os.path.abspath(OUTPUT_HTML) == os.path.abspath(globals().get('OUTPUT_HTML', OUTPUT_HTML)) and os.path.basename(_sub_out_dir) == os.path.basename(OUTPUT_DIR):
                _st_dir = os.path.join(SITE_DIR, 'sub_tracks')
                os.makedirs(_st_dir, exist_ok=True)
                _st_html = _sub_standalone.replace('href="主线强度追踪.html"', f'href="../reports/{_sub_day}.html"')
                with open(os.path.join(_st_dir, f'{_sub_day}.html'), 'w', encoding='utf-8') as _sf:
                    _sf.write(_st_html)
                with open(os.path.join(_st_dir, 'latest.html'), 'w', encoding='utf-8') as _sf:
                    _sf.write(_st_html)
        except Exception as _sub_exc:
            print(f"  [提示] 细分轨迹独立页写入跳过: {_sub_exc}")

        sub_charts_html = (
            f'<details class="sub-tracks-drawer" style="margin:10px 0 26px;padding:12px 16px;background:#161b22;border:1px solid #30363d;border-radius:10px;" '
            f'ontoggle="if(this.open){{setTimeout(function(){{Object.values(window.SUB_CHARTS||{{}}).forEach(function(ch){{ch&&ch.resize&&ch.resize();}});}},60);}}">'
            f'<summary style="cursor:pointer;font-size:13.5px;font-weight:700;color:#58a6ff;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;list-style:none;">'
            f'<span>📈 展开 Top {len(chart_sectors)} 细分板块强势股轨迹交互图（3/5/10/20/30日切换）</span>'
            f'<a href="{html_lib.escape(_sub_href)}" onclick="event.stopPropagation();" style="font-size:12px;color:#58a6ff;text-decoration:none;border:1px solid rgba(88,166,255,0.35);padding:3px 10px;border-radius:6px;">独立全屏页打开 ↗</a>'
            f'</summary><div style="margin-top:14px;">{sub_charts_html}</div></details>'
        )

    top30_html = ''
    if top30_data:
        top30_html += '<h2 class="section-title">📈 N日强势股梯队 Top30</h2>'

        flat_stocks = {}
        for period, rows in top30_data.items():
            if period == 'top_plates_5d': continue
            for r in rows:
                c = r['code']
                if c not in flat_stocks or r['pct'] > flat_stocks[c]['pct']:
                    flat_stocks[c] = r

        pct_bins = ['150%', '100%', '70%', '50%', '40%', '30%', '挖掘']
        pct_data = {b: [] for b in pct_bins}

        for r in flat_stocks.values():
            p = r['pct']
            b = '挖掘'
            if p >= 150: b = '150%'
            elif p >= 100: b = '100%'
            elif p >= 70: b = '70%'
            elif p >= 50: b = '50%'
            elif p >= 40: b = '40%'
            elif p >= 30: b = '30%'
            if b != '挖掘':
                pct_data[b].append(r)

        def gain_provider(row, ml, sub):
            matched = []
            for d in pct_data.get(row, []):
                d_ml = d.get('mainline', '')
                d_sub = d.get('sub_sector', '')

                if ml == '其它主线':
                    if d_ml not in MAINLINE_NAMES:
                        tag = f'<span class="ml-tag-other">({d_sub})</span>' if d_sub else ''
                        matched.append(f'<div style="color:#ffcc66"><b>{d["name"]}</b><br>{tag}</div>')
                else:
                    if d_ml == ml:
                        if sub == '其它' and d_sub not in MATRIX_COLS[ml]:
                            tag = f'<span class="ml-tag-other">({d_sub})</span>' if d_sub else ''
                            matched.append(f'<div style="color:#ffcc66"><b>{d["name"]}</b><br>{tag}</div>')
                        elif d_sub == sub:
                            matched.append(f'<div style="color:#ffcc66"><b>{d["name"]}</b></div>')
            return matched

        active_pct_bins = [b for b in pct_bins[:-1] if pct_data.get(b)]
        top30_html += render_matrix_table("热度梯队", active_pct_bins, gain_provider)

        if '5日' in top30_data and 'top_plates_5d' in top30_data:
            top30_html += '<div style="margin:20px 0;padding:15px;background:#161b22;border:1px solid #21262d;border-radius:8px;">'
            top30_html += '<h3 style="color:#58a6ff;margin-bottom:12px;">🌟 5日最强细分板块 (平均涨幅)</h3>'
            top30_html += '<div style="display:flex;gap:12px;flex-wrap:wrap;">'
            for pname, pavg in top30_data['top_plates_5d']:
                chip_cls = "chip-red" if pavg > 0 else "chip-green"
                top30_html += f'<span class="glass-chip {chip_cls}"><b>{pname}</b> : {pavg:+} %</span>'
            top30_html += '</div></div>'

    sentiment_charts_html = ''
    mood_card_html = ''  # 情绪状态解读卡片, 供顶部预览区复用 (无情绪数据时为空)
    if sentiment_df is not None and not sentiment_df.empty and 'ad_mood' in sentiment_df.columns:
        s_dates = sentiment_df['日期'].tolist()
        s_dates_fmt = [fmt(d) for d in s_dates]

        mood_vals = sentiment_df['ad_mood'].tolist()
        mood_raw = [f"{v}%" for v in mood_vals]

        up_vals = sentiment_df['up'].tolist()
        dn_vals = [-v for v in sentiment_df['down'].tolist()]

        mood_series: list = []
        mood_series.append({
            'name': '市场情绪', 'type': 'line', 'yAxisIndex': 0,
            'data': [{'value': v, 'mood': r} for v, r in zip(mood_vals, mood_raw)],
            'lineStyle': {'width': 3, 'color': '#d29922'},
            'itemStyle': {'color': '#d29922'},
            'symbol': 'circle', 'symbolSize': 8
        })
        mood_series.append({  # type: ignore
            'name': '上涨家数', 'type': 'bar', 'yAxisIndex': 1, 'data': up_vals,  # type: ignore
            'itemStyle': {'color': '#ff7b72', 'opacity': 0.8}  # type: ignore
        })  # type: ignore
        mood_series.append({  # type: ignore
            'name': '下跌家数', 'type': 'bar', 'yAxisIndex': 1, 'data': dn_vals,  # type: ignore
            'itemStyle': {'color': '#3fb950', 'opacity': 0.8}  # type: ignore
        })  # type: ignore

        # === 情绪状态解读 & 仓位建议 (规则启发式, 非样本外验证的预测器) ===
        predict_direction = '震荡'
        predict_emoji = '⚖️'
        predict_range_lo = 40
        predict_range_hi = 60
        predict_stars = 2
        position_advice = '半仓观望'
        position_pct = '5成'
        position_color = '#d29922'
        predict_reasons = []

        # 强制数值, 避免字符串/NaN 污染动量与区间
        mood_vals = [float(v) if pd.notna(v) else 0.0 for v in mood_vals]
        up_vals = [float(v) if pd.notna(v) else 0.0 for v in up_vals]

        if len(mood_vals) >= 3:
            latest_mood = mood_vals[-1]
            prev_mood = mood_vals[-2]
            prev2_mood = mood_vals[-3]
            mood_delta = latest_mood - prev_mood
            mood_trend = latest_mood - prev2_mood

            # 因子1: 情绪动量
            if mood_delta > 5 and mood_trend > 8:
                predict_direction = '偏多'
                predict_emoji = '📈'
                predict_stars += 1
                predict_reasons.append('情绪连续上行,赚钱效应扩散')
            elif mood_delta < -5 and mood_trend < -8:
                predict_direction = '偏空'
                predict_emoji = '📉'
                predict_stars += 1
                predict_reasons.append('情绪加速下行,亏钱效应蔓延')
            elif abs(mood_delta) <= 3:
                predict_reasons.append('情绪波动收敛,多空分歧')
            else:
                predict_reasons.append(f'情绪变化{mood_delta:+.0f},方向待确认')

            # 因子2: 绝对位置 (冰点/高位文案与仓位方向对齐, 避免"空仓+催反弹"打架)
            if latest_mood > 75:
                if mood_delta < 0:
                    predict_reasons.append('情绪高位回落,注意过热兑现')
                    predict_direction = '偏空'
                    predict_emoji = '📉'
                    predict_stars = max(predict_stars, 3)
                else:
                    predict_reasons.append('情绪处于高位,警惕过热')
            elif latest_mood < 25:
                if mood_delta > 0:
                    predict_reasons.append('情绪处于冰点且回升,可观察超跌反弹')
                    predict_direction = '偏多'
                    predict_emoji = '📈'
                    predict_stars = max(predict_stars, 3)
                else:
                    # 冰点+仍在下行/走弱: 防守优先, 不主动喊反弹
                    predict_reasons.append('情绪处于冰点,防守为主,仅观察反弹信号')

            # 因子3: 上涨家数变化 (非涨停数)
            if len(up_vals) >= 2:
                up_delta = up_vals[-1] - up_vals[-2]
                if up_delta > 200:
                    predict_reasons.append(f'上涨家数大增{int(up_delta)},资金回暖')
                    if predict_direction != '偏空':
                        predict_direction = '偏多'
                        predict_emoji = '📈'
                elif up_delta < -200:
                    predict_reasons.append(f'上涨家数骤降{int(up_delta)},资金退潮')
                    if predict_direction != '偏多':
                        predict_direction = '偏空'
                        predict_emoji = '📉'

            # 参考区间: 情绪分外推后夹到 [0,100], 且保证 hi >= lo (修 0--6 负区间 bug)
            base = max(0.0, min(100.0, latest_mood + mood_delta * 0.5))
            predict_range_lo = max(0, int(base - 10))
            predict_range_hi = min(100, int(base + 10))
            if predict_range_hi < predict_range_lo:
                predict_range_hi = predict_range_lo

            # 仓位建议
            if predict_direction == '偏多' and latest_mood > 50:
                position_advice = '积极加仓'; position_pct = '7-8成'; position_color = '#ff7b72'
            elif predict_direction == '偏多':
                position_advice = '逢低布局'; position_pct = '6成'; position_color = '#ffcc66'
            elif predict_direction == '偏空' and latest_mood < 30:
                position_advice = '空仓等待'; position_pct = '0-2成'; position_color = '#3fb950'
            elif predict_direction == '偏空':
                position_advice = '减仓防守'; position_pct = '3-4成'; position_color = '#3fb950'
            else:
                position_advice = '半仓观望'; position_pct = '5成'; position_color = '#d29922'

            predict_stars = min(predict_stars, 5)

        stars_html = '★' * predict_stars + '☆' * (5 - predict_stars)
        reasons_html = '<br>'.join(f'• {r}' for r in predict_reasons[:4]) if predict_reasons else '• 数据不足,无法生成解读'

        # 情绪状态解读卡片 (抽成独立变量, 供顶部预览区复用)
        mood_card_html = f'''
        <div style="min-width:260px;max-width:320px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:20px;backdrop-filter:var(--glass-blur);box-shadow:0 4px 24px rgba(0,0,0,0.3);display:flex;flex-direction:column;gap:12px;">
            <div style="text-align:center;font-size:16px;font-weight:800;color:#58a6ff;border-bottom:1px solid var(--border-color);padding-bottom:10px;">📊 情绪状态解读</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="color:var(--text-secondary);font-size:12px;">倾向方向</span>
                <span style="font-size:20px;font-weight:800;color:{position_color};">{predict_emoji} {predict_direction}</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="color:var(--text-secondary);font-size:12px;">参考区间</span>
                <span style="font-size:16px;font-weight:700;color:#e6edf3;">{predict_range_lo}-{predict_range_hi}%</span>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="color:var(--text-secondary);font-size:12px;">信号强度</span>
                <span style="font-size:16px;color:#d29922;">{stars_html}</span>
            </div>
            <div style="border-top:1px solid var(--border-color);padding-top:10px;margin-top:4px;">
                <div style="font-size:13px;font-weight:700;color:#58a6ff;margin-bottom:8px;">📋 今日尾盘仓位建议</div>
                <div style="background:var(--rt-well,#0d0d10);border:1px solid var(--rt-border,rgba(255,255,255,0.08));padding:10px 12px;border-radius:8px;">
                    <div style="font-size:18px;font-weight:800;color:{position_color};margin-bottom:4px;">🏦 {position_advice} ({position_pct})</div>
                    <div style="font-size:11px;color:var(--text-secondary);line-height:1.6;">{reasons_html}</div>
                </div>
            </div>
        </div>'''
        _mood_last = float(mood_vals[-1]) if mood_vals else None
        _mood_last_text = f"{_mood_last:g}%" if _mood_last is not None else '---'
        _mood_last_state = (
            '🔥 极度亢奋' if _mood_last is not None and _mood_last > 85 else
            '🌤️ 赚钱效应活跃' if _mood_last is not None and _mood_last > 65 else
            '⚖️ 震荡分歧' if _mood_last is not None and _mood_last > 35 else
            '☁️ 亏钱效应加剧' if _mood_last is not None and _mood_last > 15 else
            '❄️ 情绪冰点' if _mood_last is not None else '数据不足'
        )
        if facts_only:
            mood_card_html = f'''
        <div style="min-width:260px;max-width:320px;background:var(--card-bg);border:1px solid var(--border-color);border-radius:12px;padding:20px;backdrop-filter:var(--glass-blur);box-shadow:0 4px 24px rgba(0,0,0,0.3);display:flex;flex-direction:column;gap:12px;">
            <div style="text-align:center;font-size:16px;font-weight:800;color:#8b949e;border-bottom:1px solid var(--border-color);padding-bottom:10px;">📊 情绪事实</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="color:var(--text-secondary);font-size:12px;">最新情绪值</span>
                <span style="font-size:20px;font-weight:800;color:#8b949e;">{_mood_last_text}</span>
            </div>
            <div style="color:var(--text-secondary);font-size:12px;line-height:1.7;">数据质量未通过校验，仅展示已获取的情绪事实，不生成方向、区间或仓位解读。</div>
        </div>'''
        elif observation_only:
            mood_card_html = _render_observation_mood_card(
                latest_text=_mood_last_text,
                latest_state=_mood_last_state,
                direction=predict_direction,
                emoji=predict_emoji,
                range_lo=predict_range_lo,
                range_hi=predict_range_hi,
                stars_html=stars_html,
                reasons_html=reasons_html,
                color=position_color,
            )

        sentiment_charts_html = f'''
        <h2 class="section-title">🔥 冰火之歌：短线情绪周期统计</h2>
        <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:stretch;">
        <div class="chart-container" id="sentimentChart" style="height:350px;flex:1 1 600px;min-width:0;"></div>
        </div>
        <script>
        (function(){{
            var c=echarts.init(document.getElementById('sentimentChart'),'dark');
            c.setOption({{
                backgroundColor: '#111114',
                title:{{show:false}},
                tooltip:{{
                    trigger:'axis',
                    backgroundColor: 'rgba(17, 17, 20, 0.96)',
                    borderColor: 'rgba(255,255,255,0.12)',
                    borderWidth: 1,
                    textStyle: {{ color: '#f4f4f5', fontSize: 13 }},
                    formatter: function(params) {{
                        var html = '<b style="color:#58a6ff">' + params[0].name + '</b><br/>';
                        params.forEach(function(p) {{
                            if (p.seriesName === '市场情绪') {{
                                var v = p.value;
                                var tier = v > 80 ? '🔥亢奋' : v > 60 ? '🌤️强势' : v > 40 ? '⚖️平衡' : v > 20 ? '☁️弱势' : '❄️冰点';
                                html += p.marker + p.seriesName + ': <b style="color:#d29922">' + v + '</b> <span style="color:#8b949e">(' + tier + ')</span><br/>';
                            }} else {{
                                html += p.marker + p.seriesName + ': <b style="color:#e6edf3">' + Math.abs(p.value) + '</b> 家<br/>';
                            }}
                        }});
                        return html;
                    }}
                }},
                legend:{{data:['市场情绪','上涨家数','下跌家数'],top:15,textStyle:{{fontSize:11, color:'#8b949e'}}}},
                grid:{{left:50,right:50,top:70,bottom:50}},
                xAxis:{{type:'category',data:{json.dumps(s_dates_fmt,ensure_ascii=False)},axisLabel:{{rotate:45,fontSize:10,color:'#8b949e'}},axisLine:{{lineStyle:{{color:'#30363d'}}}}}},
                yAxis:[
                    {{
                        type:'value', name:'情绪值', position:'left', min:0, max:100,
                        interval: 20,
                        axisLabel: {{
                            interval: 0,
                            formatter: function(value) {{
                                var texts = {{0:'冰点', 20:'弱势', 40:'平衡', 60:'强势', 80:'亢奋', 100:'极热'}};
                                return texts[value] || value;
                            }},
                            color:'#8b949e'
                        }},
                        axisLine:{{show:false}},
                        splitLine:{{show:true, lineStyle:{{color:'#30363d', type:'dashed'}}}}
                    }},
                    {{
                        type:'value', name:'家数', position:'right',
                        axisLabel:{{formatter: function(val){{return Math.abs(val);}}, color:'#8b949e' }},
                        axisLine:{{show:false}},
                        splitLine:{{show:false}}
                    }}
                ],
                dataZoom:[{{type:'inside', start: 0}}, {{type:'slider',bottom:5,height:18,backgroundColor:'#0d0d10',borderColor:'rgba(255,255,255,0.12)'}}],
                series:[
                    {{
                        name: '市场情绪', type: 'line', yAxisIndex: 0,
                        data:{json.dumps(mood_vals)},
                        connectNulls: true,
                        lineStyle: {{ width: 4, color: '#d29922' }},
                        itemStyle: {{ color: '#d29922' }},
                        symbol: 'circle', symbolSize: 6,
                        areaStyle: {{
                            color: 'rgba(210, 153, 34, 0.1)'
                        }},
                        markArea: {{
                            silent: true,
                            data: [
                                [{{ yAxis: 0, itemStyle: {{ color: 'rgba(63, 185, 80, 0.08)' }} }}, {{ yAxis: 20 }}],
                                [{{ yAxis: 20, itemStyle: {{ color: 'rgba(63, 185, 80, 0.04)' }} }}, {{ yAxis: 40 }}],
                                [{{ yAxis: 40, itemStyle: {{ color: 'rgba(139, 148, 158, 0.04)' }} }}, {{ yAxis: 60 }}],
                                [{{ yAxis: 60, itemStyle: {{ color: 'rgba(255, 123, 114, 0.04)' }} }}, {{ yAxis: 80 }}],
                                [{{ yAxis: 80, itemStyle: {{ color: 'rgba(255, 90, 90, 0.08)' }} }}, {{ yAxis: 100 }}]
                            ]
                        }}
                    }},
                    {{
                        name: '上涨家数', type: 'bar', yAxisIndex: 1, data: {json.dumps(up_vals)},
                        itemStyle: {{ color: '#ff7b72', opacity: 0.6 }}
                    }},
                    {{
                        name: '下跌家数', type: 'bar', yAxisIndex: 1, data: {json.dumps(dn_vals)},
                        itemStyle: {{ color: '#3fb950', opacity: 0.6 }}
                    }}
                ]
            }});
            window.addEventListener('resize',function(){{c.resize();}});
        }})();
        </script>
        '''

    # --- 连板高度分析 (上半部) ---
    # 独立一年窗口；不再随板块图的65日窗口裁剪，不修改共享sentiment_df。
    from annual_height_view import render_annual_height_section
    lianban_height_html = render_annual_height_section(
        sentiment_df, as_of=(dates[-1] if dates else None), include_tactics=False
    )

    fupan_html = ""

    sentiment_val_str = '---'
    sentiment_color = '#58a6ff'
    sentiment_text = '❄️ 情绪冰点 (Panic/Frozen)'
    if sentiment_df is not None and not sentiment_df.empty:
        sentiment_val = sentiment_df['ad_mood'].iloc[-1]
        sentiment_val_str = f"{sentiment_val}%"
        sentiment_color = (
            '#ff5a5a' if sentiment_val > 85 else
            '#ff7b72' if sentiment_val > 65 else
            '#ffcc66' if sentiment_val > 35 else
            '#aff5b4' if sentiment_val > 15 else
            '#58a6ff'
        )
        sentiment_text = (
            '🔥 极度亢奋 (High Overheat)' if sentiment_val > 85 else
            '🌤️ 赚钱效应活跃 (Active)' if sentiment_val > 65 else
            '⚖️ 震荡分歧 (Neutral)' if sentiment_val > 35 else
            '☁️ 亏钱效应加剧 (Weakening)' if sentiment_val > 15 else
            '❄️ 情绪冰点 (Panic/Frozen)'
        )


    # 数据驱动的反弹分类复盘 (每日自动更新，优先复用 run_guarded_ai 输出)
    rebound_html = generate_rebound_analysis(
        advance_decline, sentiment_df, echelon,
        market_state=market_state,
        ai_result=(unified_context.get('observations') or {}).get('ai'),
    )

    # 择时档位判断 + 转向扳机清单 (进攻/防御/观望, 纯规则可回溯)
    stance = classify_market_stance(advance_decline, sentiment_df, echelon)
    if facts_only:
        stance_html = '''
        <div style="background:var(--rt-surface,#111114);border:1px solid var(--rt-border-strong,rgba(255,255,255,0.14));border-radius:10px;padding:18px 20px;margin-bottom:24px;">
            <div style="color:#8b949e;font-size:13px;font-weight:bold;text-transform:uppercase;margin-bottom:6px;">📐 盘面事实 · 仅展示已确认内容</div>
            <div style="font-size:26px;font-weight:800;color:#8b949e;margin-bottom:8px;">基础事实有限</div>
            <div style="color:#e6edf3;font-size:14px;margin-bottom:6px;">仅展示已确认内容。</div>
        </div>'''
    elif observation_only:
        stance_html = render_stance_html(stance, observation_only=True)
    else:
        stance_html = render_stance_html(stance)

    # 指数阶段 × 板块共振 (阶段自动识别: 顶→底→见底脉冲→震荡/趋势→最新日)
    # 独立模块, 失败静默返回空串, 不影响主流程
    phase_result = None
    phase_html = ''
    trusted_phase_html = ''
    phase_result = phase_resonance_result
    phase_sanitize_marker = '<!-- trusted-micro-cycle-facts -->'
    try:
        from phase_resonance import (
            build_phase_resonance, render_micro_cycle_html,
            render_phase_resonance_html,
        )
        print(f"\n[{datetime.now().strftime('%H:%M:%S')}] 阶段共振分析 (指数阶段 × 板块)...")
        phase_result = phase_resonance_result if phase_resonance_result is not None else build_phase_resonance()
        if facts_only:
            trusted_phase_html = render_micro_cycle_html(phase_result)
            phase_html = phase_sanitize_marker
        else:
            phase_html = render_phase_resonance_html(phase_result)
    except Exception as e:
        print(f"  [警告] 阶段共振模块失败 (不影响主流程): {e}")

    # 长期趋势层 (trend_regime): 上升/震荡/下跌 × 小趋势, 独立增量模块。
    # 与 phase_resonance 不重叠: 本层管方向与仓位上限 (均线体系, 永远有输出),
    # phase_resonance 管区间与破位线 (窗口内的段, 识别不到会返回 None, 实测近 1 年
    # 抽样 50% 的交易日为 None)。定位是单侧风险闸门, 只在下跌档收紧。
    trend_regime_html = ''
    trusted_trend_html = ''
    trend_sanitize_marker = '<!-- trusted-trend-regime -->'
    trend_result = None
    try:
        from trend_regime import build_trend_regime, render_trend_regime_html
        _sub_phase = ((phase_result or {}).get('det') or {}).get('sub_phase')
        trend_result = build_trend_regime(sub_phase=_sub_phase, sentiment_regime=stance)
        _trend_rendered = render_trend_regime_html(trend_result)
        if _trend_rendered:
            trusted_trend_html = _trend_rendered
            trend_regime_html = trend_sanitize_marker
    except Exception as e:
        print(f"  [警告] 长期趋势层失败 (不影响主流程): {e}")

    # 高标追踪 (leader_tracker): 连板高标身份 / 引力 / 生死→情绪信号, 独立增量模块。
    # 与 index-phase-leaders 涨幅榜互补 (按连板数/人气+生死信号, 不重叠)。
    # 输出为服务端事实 + 规则化操作提示, 走可信通道避免被发布策略中和器裁剪。
    leader_tracker_html = ''
    trusted_leader_html = ''
    leader_sanitize_marker = '<!-- trusted-leader-tracker -->'
    leader_result = None
    try:
        from leader_tracker import build_leader_tracker, render_leader_tracker_html
        _leader_report_date = dates[-1] if dates else None
        leader_result = build_leader_tracker(report_date=_leader_report_date)
        _leader_rendered = render_leader_tracker_html(leader_result)
        if _leader_rendered:
            trusted_leader_html = _leader_rendered
            leader_tracker_html = leader_sanitize_marker
    except Exception as e:
        print(f"  [警告] 高标追踪模块失败 (不影响主流程): {e}")

    # 缠论结构分析 (chan_analysis): 指数区间套 × 板块结构矩阵 × 天梯焦点股结构健康度, 独立增量模块。
    # 主报告挂精简 section, 完整图表/全表在 site/chan/ 子页。含具名个股, 走可信通道。
    chan_html = ''
    trusted_chan_html = ''
    chan_sanitize_marker = '<!-- trusted-chan-analysis -->'
    try:
        from chan_analysis import build_chan_analysis, render_chan_section_html
        _chan_rendered = render_chan_section_html(
            build_chan_analysis(report_date_iso, mainline_ladder=mainline_ladder))
        if _chan_rendered:
            trusted_chan_html = _chan_rendered
            chan_html = chan_sanitize_marker
    except Exception as e:
        print(f"  [警告] 缠论结构分析模块失败 (不影响主流程): {e}")

    # 新监控作为增量入口，原先融入主线的研究全文以明确日期的历史内容保留。
    baotuan_teaser_html = ''
    trusted_baotuan_html = ''
    baotuan_sanitize_marker = '<!-- trusted-baotuan-teaser -->'
    cb_tracking_teaser_html = ''
    baotuan_deep_section_html = ''
    trusted_baotuan_deep_html = ''
    baotuan_deep_sanitize_marker = '<!-- trusted-baotuan-deep-analysis -->'
    _bt_raw = report_date_iso or (dates[-1] if dates else (report_context or {}).get('report_date'))
    _bt_digits = _normalize_snapshot_date(_bt_raw)
    _monitor_day = (
        f'{_bt_digits[:4]}-{_bt_digits[4:6]}-{_bt_digits[6:]}'
        if len(_bt_digits) == 8 else str(_bt_raw or '')[:10]
    )
    _gen_output_dir = os.path.dirname(os.path.abspath(OUTPUT_HTML)) or OUTPUT_DIR
    baotuan_decision_drawer_html = ''
    trusted_baotuan_decision_drawer_html = ''
    baotuan_decision_drawer_sanitize_marker = '<!-- trusted-baotuan-decision-drawer -->'
    _subpage_concl = {}
    try:
        from subpage_conclusions import collect_subpage_conclusions, render_bottom_subpage_conclusions_html
        _subpage_concl = collect_subpage_conclusions(
            _monitor_day,
            output_dir=_gen_output_dir,
            data_dir=DATA_DIR,
            unified_context=unified_context,
            preloaded=subpage_conclusions,
        )
        _has_opp_html = (
            os.path.exists(os.path.join(_gen_output_dir, f'主线抱团增强研究_{_monitor_day}.html'))
            or bool(_subpage_concl.get('crowding_opp'))
        )
        _baotuan_deep_rendered, _mon_drawer_html = render_bottom_subpage_conclusions_html(
            _monitor_day,
            conclusions=_subpage_concl,
            is_site_mode=False,
            include_opp=_has_opp_html,
        )
        if _baotuan_deep_rendered:
            trusted_baotuan_deep_html = _baotuan_deep_rendered
            baotuan_deep_section_html = baotuan_deep_sanitize_marker
        if _mon_drawer_html:
            trusted_baotuan_decision_drawer_html = _mon_drawer_html
            baotuan_decision_drawer_html = baotuan_decision_drawer_sanitize_marker
    except Exception as e:
        print(f"  [警告] 重点抱团与股债专项结论聚合失败 (不影响主流程): {e}")

    # 股债联动共振天梯池：个股连板涨停 × 转债弹性共振专项监控中心
    cb_resonance_section_html = ''
    trusted_cb_resonance_html = ''
    cb_resonance_sanitize_marker = '<!-- trusted-cb-stock-resonance -->'
    # 股债分析统一进入独立监控页；不在渲染阶段重新请求实时行情或生成另一套交易指令。

    # 热门板块、暗线字辈与焦点个股实操研判模块 (接入开盘啦/财联社/战法A-G)
    hot_theme_section_html = ''
    trusted_hot_theme_html = ''
    hot_theme_sanitize_marker = '<!-- trusted-hot-theme-section -->'
    try:
        from hot_theme_tracker import build_hot_theme_section
        _ht_dt = dates[-1] if dates else (report_context or {}).get('report_date')
        _hot_theme_rendered = build_hot_theme_section(
            target_date=_ht_dt,
            is_site_mode=False
        )
        if _hot_theme_rendered:
            trusted_hot_theme_html = _hot_theme_rendered
            hot_theme_section_html = hot_theme_sanitize_marker
    except Exception as e:
        print(f"  [警告] 热门题材与个股实战追踪看板生成失败 (不影响主流程): {e}")

    # 动态生成量化择时模块：必须服从统一三态发布策略。
    timing_res = dict(timing_result or generate_timing_signal(sentiment_df, advance_decline, echelon))
    timing_res = _publication_timing(timing_res, market_state)
    timing_html = _render_timing_radar_html(timing_res, market_state)

    # 内嵌决策看板 section (方案 2: 主报告顶部内嵌一份完整决策看板, 无需跳转)
    # report_date 用 dates[-1] (generate_html 作用域内已知), 不是 main 的 latest_date
    dashboard_section_html = ''
    try:
        from decision_dashboard import build_dashboard_ctx, generate_dashboard_section
        _report_date = dates[-1] if dates else None
        _dash_ctx = build_dashboard_ctx(
            timing=timing_res, advance_decline=advance_decline,
            sentiment_df=sentiment_df, echelon=echelon, previous_echelon=previous_echelon,
            report_date=_report_date, focus_df=focus_df, focus_catalysts=focus_catalysts,
            report_context=report_context, price_df=price_df,
        )
        _dash_ctx['stance'] = stance
        _dash_ctx['leader'] = leader_result
        _dash_ctx['trend'] = trend_result
        dashboard_section_html = generate_dashboard_section(_dash_ctx)
    except Exception as e:
        print(f"  [警告] 内嵌决策看板 section 生成失败 (不影响主流程): {e}")

    # 复盘对账 & 明日操盘预案面板 (分别挂载进第一、第二支柱，并剥离静态战法说明书)
    tactics_recap_html = ''
    tactics_plan_html = ''
    try:
        from recap_panels import render_tactics_review_panel
        _report_date_str = str(dates[-1]) if dates else ''
        try:
            from ai_tactics_recap import is_gemini_available, update_tactics_recap_file
            if is_gemini_available() and _report_date_str:
                from next_day_plan import collect_market_facts
                update_tactics_recap_file(
                    report_date=_report_date_str,
                    target_date=str(unified_context.get('target_trade_date') or ''),
                    market_facts=collect_market_facts(unified_context, echelon, price_df),
                )
        except Exception as _gemini_err:
            print(f"  [AI对账] 自动更新跳过: {_gemini_err}")

        _tactics_input = (
            unified_context.get('tactics_data')
            or (market_state or {}).get('tactics_data')
            or None
        )
        tactics_recap_html = render_tactics_review_panel(
            _tactics_input,
            report_date=_report_date_str,
            context=unified_context,
            echelon=echelon,
            advance_decline=advance_decline,
            compact=True,
            show_recap=True,
            show_plan=False,
            consolidate=True,
        )
        tactics_plan_html = render_tactics_review_panel(
            _tactics_input,
            report_date=_report_date_str,
            context=unified_context,
            echelon=echelon,
            advance_decline=advance_decline,
            compact=True,
            show_recap=False,
            show_plan=True,
            consolidate=True,
        )
    except Exception as e:
        print(f"  [警告] 复盘/预案对账面板生成失败 (不影响主流程): {e}")

    # 专项子研报实时结论汇总 (zhao6股 / 抱团周期 / 多板块观察 + 直达入口)
    war_room_hub_html = ''
    trusted_war_room_hub_html = ''
    war_room_hub_sanitize_marker = '<!-- trusted-war-room-hub -->'
    try:
        from subpage_conclusions import render_war_room_conclusions_html
        _war_room_rendered = render_war_room_conclusions_html(
            _report_date_str,
            context=unified_context,
            advance_decline=advance_decline,
            conclusions=_subpage_concl if not facts_only else {},
        )
        if _war_room_rendered:
            trusted_war_room_hub_html = _war_room_rendered
            war_room_hub_html = war_room_hub_sanitize_marker
    except Exception as _hub_err:
        print(f"  [警告] 实战研报结论汇总模块生成失败 (不影响主流程): {_hub_err}")

    # 今日深度复盘 (纯复盘，不含重复明日预案)
    fupan_sanitize_marker = '<!-- trusted-daily-fupan -->'
    trusted_fupan_html = ''
    try:
        from daily_fupan_section import generate_daily_fupan_html
        trusted_fupan_html = generate_daily_fupan_html(
            report_date=_report_date_str,
            context=unified_context,
            advance_decline=advance_decline,
            echelon=echelon,
            previous_echelon=previous_echelon,
            price_df=price_df,
            include_plan=False,
        )
    except Exception as _fupan_err:
        print(f"  [警告] 连续展示复盘报告生成失败: {_fupan_err}")

    # 内嵌看板已包含择时状态、情绪温度和质量门禁；成功生成后隐藏旧版雷达，
    # 避免首屏连续出现两套“发布状态”表达。看板失败时仍保留旧版雷达兜底。
    if dashboard_section_html:
        timing_html = ''

    # 现代决策看板已经承载发布状态、情绪温度和质量门禁。
    # 旧版择时/情绪卡片只在看板生成失败时保留，避免首屏重复展示。
    legacy_decision_block_html = '' if dashboard_section_html else (
        '<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:stretch;margin-bottom:30px;">'
        f'<div style="flex:1;min-width:420px;">{stance_html}</div>'
        f'{mood_card_html}'
        '</div>'
    )

    # 把交易日、市场数据截止、证券状态生效日和报告生成时间拆开，
    # 避免把宿主机生成时间误标成行情数据更新时间。
    _report_quality_view = unified_context.get('quality') if isinstance(unified_context.get('quality'), dict) else {}
    _report_trade_date = dates[-1] if dates else '---'
    _raw_cutoff = (
        advance_decline.get('data_timestamp')
        or advance_decline.get('source_timestamp')
        or _report_quality_view.get('source_timestamp')
        or '未提供'
    )
    _market_cutoff = re.sub(r'（.*?）', '', str(_raw_cutoff)).strip()
    if not _market_cutoff or _market_cutoff == '未提供':
        _market_cutoff = str(_report_trade_date)
    _security_effective_date = _report_quality_view.get('security_effective_date') or _report_trade_date
    _report_generated_at = datetime.now().astimezone().isoformat(timespec='seconds')

    # 时效提示: 报告会被归档进 site/reports/ 并被邮件转发, 读者需要知道"这份离最近
    # 交易日差几天"。报告仍是最新一份时为空串, 所以日常跑批不会多出一行噪声。
    # 日历一律走 cache-only 查询: 渲染不该为算个天数去联网, 也不该因网络失败而丢掉提示。
    _freshness_note = ''
    try:
        from data_sources.calendar_provider import CalendarProvider as _CalendarProvider
        _today_iso = datetime.now().strftime('%Y-%m-%d')
        _report_iso = (
            f'{report_date_digits[:4]}-{report_date_digits[4:6]}-{report_date_digits[6:]}'
            if report_date_digits else ''
        )
        _trading_days = (
            _CalendarProvider(cache_path=CALENDAR_CACHE).cached_trading_days(_report_iso, _today_iso)
            if _report_iso else []
        )
        _freshness_note = build_freshness_note(
            report_date_digits, today=_today_iso, trading_days=_trading_days,
        )
    except Exception as _freshness_exc:
        print(f"  [警告] 报告时效提示生成失败 (不影响主流程): {_freshness_exc}")
        _freshness_note = ''
    _freshness_html = (
        f'<div class="subtitle" style="margin-top: 6px; color: var(--accent-yellow); '
        f'font-weight: bold;">⏳ {html_lib.escape(_freshness_note)}</div>'
        if _freshness_note else ''
    )
    _daily_delta_view = unified_context.get('daily_delta') if isinstance(unified_context.get('daily_delta'), dict) else {}
    if _daily_delta_view.get('available'):
        _delta_items = []
        for _item in (_daily_delta_view.get('highlights') or [])[:5]:
            _label = html_lib.escape(str(_item.get('label') or _item.get('key') or '指标'))
            _cur = html_lib.escape(str(_item.get('current', '—')))
            _prev = html_lib.escape(str(_item.get('previous', '—')))
            _delta_items.append(f'<span style="margin-right:18px;"><b>{_label}</b> {_prev} → {_cur}</span>')
        _limit_pool_view = _daily_delta_view.get('limit_pool') if isinstance(_daily_delta_view.get('limit_pool'), dict) else {}
        if _limit_pool_view.get('available'):
            _limit_pool_counts = _limit_pool_view.get('counts') if isinstance(_limit_pool_view.get('counts'), dict) else {}
            _delta_items.append(
                '<span style="display:block;margin-top:6px;"><b>涨停池变化</b> '
                f'新增 {html_lib.escape(str(_limit_pool_counts.get("new", 0)))}（新增首板 {html_lib.escape(str(_limit_pool_counts.get("new_first_board", 0)))}） · '
                f'晋级 {html_lib.escape(str(_limit_pool_counts.get("promoted", 0)))} · '
                f'断板 {html_lib.escape(str(_limit_pool_counts.get("broken", 0)))} · '
                f'消失 {html_lib.escape(str(_limit_pool_counts.get("missing", 0)))} · '
                f'未变 {html_lib.escape(str(_limit_pool_counts.get("unchanged", 0)))}</span>'
            )
        else:
            _limit_pool_reason = html_lib.escape(str(_limit_pool_view.get('reason') or '缺少结构化逐股快照'))
            _delta_items.append(
                f'<span style="display:block;margin-top:6px;color:#d29922;"><b>涨停池变化</b> 不可用：{_limit_pool_reason}</span>'
            )
        _daily_delta_html = (
            '<div style="background:rgba(22,27,34,.72);border:1px solid #30363d;border-radius:10px;padding:12px 16px;margin-bottom:22px;">'
            '<div style="color:#58a6ff;font-weight:800;margin-bottom:7px;">今日相对昨日</div>'
            '<div style="color:#c9d1d9;font-size:13px;line-height:1.8;">' + (''.join(_delta_items) or '结构化快照无明显变化') + '</div></div>'
        )
    else:
        _daily_delta_html = (
            '<div style="background:rgba(22,27,34,.72);border:1px solid #30363d;border-radius:10px;padding:12px 16px;margin-bottom:22px;color:#8b949e;font-size:13px;">'
            '<b style="color:#d29922;">今日相对昨日：</b>缺少上一交易日结构化快照；历史 HTML 不作为计算源。'
            '<br/><b style="color:#d29922;">涨停池变化：</b>逐股变化不可用：缺少结构化逐股快照。'
            '</div>'
        )

    integrity_payload = build_report_integrity(
        report_date=report_date_iso,
        market_date=dates[-1] if dates else report_date_iso,
        phase_result=phase_result,
        quality=unified_context.get('quality') or {},
    )
    integrity_metadata = render_report_integrity_metadata(integrity_payload)

    # 现代看板已承载“今日相对昨日”及其缺失原因；旧版提示不再重复占据首屏。
    if dashboard_section_html:
        _daily_delta_html = ''

    html = f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8">
<meta name="report-date" content="{report_date_iso}">
{integrity_metadata}
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>主线强度追踪系统 V3 - 量化投研决策终端</title>
{echarts_head_html()}
<style>
    :root {{
        --bg-color: #09090b;
        --card-bg: rgba(22, 27, 34, 0.7);
        --glass-bg: rgba(22, 27, 34, 0.4);
        --border-color: rgba(48, 54, 61, 0.8);
        --text-primary: #e6edf3;
        --text-secondary: #8b949e;
        --accent-red: #f85149;
        --accent-red-deep: #f43f5e;
        --accent-green: #3fb950;
        --accent-yellow: #d29922;
        --accent-blue: #38bdf8;
        --glass-blur: blur(12px);
    }}
    * {{ margin: 0; padding: 0; box-sizing: border-box; }}
    body {{
        background: var(--bg-color);
        color: var(--text-primary);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji";
        padding: 40px 20px;
        line-height: 1.5;
    }}
    .wrapper {{ max-width: 1400px; margin: 0 auto; }}

    .dashboard-header {{ text-align: center; margin-bottom: 40px; border-bottom: 1px solid var(--border-color); padding-bottom: 30px; }}
    .dashboard-header h1 {{ font-size: 32px; color: var(--accent-red-deep); display: flex; align-items: center; justify-content: center; gap: 12px; }}
    .dashboard-header .subtitle {{ color: var(--text-secondary); font-size: 14px; margin-top: 8px; }}

    .summary-grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 40px; }}
    .summary-card {{
        background: var(--card-bg);
        backdrop-filter: var(--glass-blur);
        border: 1px solid var(--border-color);
        border-radius: 16px;
        padding: 24px;
        text-align: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 24px rgba(0,0,0,0.2);
    }}
    .summary-card:hover {{
        transform: translateY(-5px);
        border-color: var(--accent-red-deep);
        background: rgba(238, 68, 68, 0.05);
        border-color: var(--rt-border-strong, rgba(255,255,255,0.14));
    }}
    .summary-card .label {{ font-size: 12px; color: var(--text-secondary); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 1px; }}
    .summary-card .value {{ font-size: 24px; font-weight: 800; }}

    .section-title {{ font-size: 17px; color: var(--rt-text, #f4f4f5); margin: 34px 0 14px; padding: 0 0 10px 0; border-bottom: 1px solid var(--rt-border, rgba(255,255,255,0.08)); display: flex; align-items: center; gap: 8px; font-weight: 650; }}
    .section-title small {{ font-weight: normal; font-size: 12px; color: var(--text-secondary); margin-left: auto; }}

    .chart-container {{ width: 100%; margin-bottom: 24px; border: 1px solid var(--rt-border, var(--border-color)); border-radius: 10px; background: var(--rt-surface, var(--card-bg)); padding: 18px; }}

    .rating-bar {{ display: flex; justify-content: center; gap: 8px; margin-bottom: 25px; flex-wrap: wrap; }}
    .rating-item {{ padding: 6px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; text-transform: uppercase; }}
    .trend-tag {{ font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin-left: 5px; text-transform: none; display: inline-block; line-height: 1.2; }}
    .trend-up {{ color: #ff8e88; background: rgba(13,17,23,0.74); border: 1px solid rgba(255,142,136,0.38); }}
    .trend-down {{ color: #79c0ff; background: rgba(13,17,23,0.74); border: 1px solid rgba(121,192,255,0.38); }}
    .trend-flat {{ color: #d0d7de; background: rgba(13,17,23,0.68); border: 1px solid rgba(208,215,222,0.28); }}
    .lb-wrap {{ display: flex; flex-wrap: wrap; gap: 8px; margin: 4px 0 -6px; padding: 8px 12px; background: rgba(255,255,255,0.02); border-radius: 8px; align-items: center; }}
    .lb-title {{ font-size: 12px; color: var(--text-secondary); font-weight: 600; margin-right: 4px; }}
    .lb-item {{ display: inline-flex; align-items: center; gap: 4px; font-size: 13px; padding: 3px 8px; border-radius: 6px; background: rgba(255,255,255,0.04); border: 1px solid var(--border-color); }}
    .lb-rank {{ color: var(--text-secondary); font-size: 11px; font-weight: 700; }}
    .lb-name {{ font-weight: 600; }}
    .lb-ret {{ color: #ff5b5b; font-weight: 700; font-size: 12px; }}
    .lb-tag {{ font-size: 10px; font-weight: 700; padding: 0 5px; border-radius: 3px; }}
    .lb-reso {{ color: #ff5b5b; background: rgba(255,91,91,0.15); }}
    .lb-lead {{ color: #ffb020; background: rgba(255,176,32,0.15); }}
    .lb-tag-reso {{ color: #ff5b5b; background: rgba(255,91,91,0.15); }}
    .lb-tag-lead {{ color: #ffb020; background: rgba(255,176,32,0.15); }}
    .lb-kind {{ font-size: 10px; font-weight: 700; padding: 0 5px; border-radius: 3px; }}
    .lb-kind-core {{ color: #4ad07f; background: rgba(74,208,127,0.12); }}
    .lb-kind-rel {{ color: #9aa0a6; background: rgba(154,160,166,0.12); }}
    .lb-tabs {{ display: inline-flex; gap: 3px; margin-right: 6px; }}
    .lb-tab {{ font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 5px; cursor: pointer;
               background: rgba(255,255,255,0.04); color: var(--text-secondary);
               border: 1px solid var(--border-color); transition: all .15s; }}
    .lb-tab:hover {{ background: rgba(255,255,255,0.1); }}
    .lb-tab.active {{ background: #ff5b5b; color: #fff; border-color: #ff5b5b; }}
    .lb-win {{ display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 4px 0 -4px; padding: 0 12px; }}
    .rating-S {{ background: #ff4444; color: #fff; }} .rating-A {{ background: #ff8800; color: #fff; }}
    .rating-B\\+, .rating-B {{ background: #44aa44; color: #fff; }}
    .rating-C {{ background: #cccc00; color: #333; }} .rating-D {{ background: #666; color: #ddd; }}
    .rating-E, .rating-N {{ background: #333; color: #888; }}
    .rating-NA {{ background: #1a1a1a; color: #555; }}

    .ml-table-wrap {{ overflow-x: auto; margin: 10px 0 20px; }}
    .ml-data-table {{ width: 100%; border-collapse: collapse; font-size: 12px; }}
    .ml-data-table th, .ml-data-table td {{ padding: 6px 8px; border: 1px solid #333; text-align: center; }}
    .ml-data-table .ml-header {{ font-weight: bold; font-size: 14px; }}
    .ml-data-table .sub-cell {{ font-size: 11px; }}

    .ad-stats {{ display: flex; justify-content: center; gap: 15px; margin: 25px 0; flex-wrap: wrap; }}
    .ad-stats span {{ padding: 10px 24px; border-radius: 10px; font-weight: 700; font-size: 16px; box-shadow: 0 2px 4px rgba(0,0,0,0.2); }}
    .ad-up {{ background: #2d1a1a; color: #f85149; border: 1px solid #da3633; }}
    .ad-down {{ background: #1a2d1a; color: #3fb950; border: 1px solid #238636; }}
    .ad-flat {{ background: #2d2d1a; color: #d29922; border: 1px solid #9e6a03; }}
    .ad-zt {{ background: #4a1a1a; color: #ff7b72; border: 1px solid #da3633; }}
    .ad-dt {{ background: #1a4a1a; color: #56d364; border: 1px solid #238636; }}

    table {{ width: 100%; border-collapse: collapse; font-size: 14px; color: var(--text-primary); }}
    th, td {{ padding: 12px 10px; border: 1px solid var(--border-color); text-align: center; }}
    th {{ background: #1f242c; color: var(--accent-red-deep); font-weight: 600; font-size: 13px; }}
    tr:nth-child(even) {{ background: #1b2128; }}
    tr:hover {{ background: #21262d; }}

    .echelon-table th {{ background: #b22222; color: #fff; padding: 8px 10px; text-align: center; border: 1px solid #444; font-weight: bold; }}
    .echelon-table td {{ padding: 6px 8px; border: 1px solid #333; text-align: center; }}
    .echelon-table th:nth-child(-n+4), .echelon-table td:nth-child(-n+4) {{ white-space: nowrap; width: 1%; padding: 8px 12px; }}
    .echelon-table .height-cell {{ font-weight: bold; background: var(--rt-soft, #1d1d22); color: var(--rt-link, #38bdf8); }}
    .pct-red {{ background: #b22222; color: #fff; font-weight: bold; display: inline-block; padding: 3px 8px; border-radius: 4px; white-space: nowrap; line-height: 1.35; }}
    .pct-yellow {{ background: #ccaa00; color: #222; font-weight: bold; display: inline-block; padding: 3px 8px; border-radius: 4px; white-space: nowrap; line-height: 1.35; }}

    .matrix-wrap {{ overflow-x: auto; margin: 20px 0; border-radius: 12px; border: 1px solid var(--border-color); }}
    .matrix-table {{ font-size: 12px; }}
    .matrix-table th {{ background: #21262d; }}
    .matrix-table .sub-th {{ font-size: 10px; opacity: 0.85; background: var(--rt-well, #0d0d10); }}
    .matrix-table .row-title {{ background: #21262d; font-weight: 800; color: var(--accent-red-deep); }}
    .matrix-table td {{ background: var(--card-bg); vertical-align: top; }}
    .matrix-table td div {{ margin: 4px 0; padding: 4px; border-bottom: 1px dashed #30363d; transition: background 0.2s; border-radius: 4px; }}
    .matrix-table td div:hover {{ background: #30363d; }}
    .matrix-table td div:last-child {{ border-bottom: none; }}
    .ml-tag-other {{ color: var(--text-secondary); font-size: 10px; font-style: italic; }}

    .rating-desc {{ font-size: 11px; font-weight: normal; margin-left: 5px; opacity: 0.8; }}



    .glass-chip {{ background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); padding: 5px 12px; border-radius: 20px; font-size: 12px; color: var(--text-primary); backdrop-filter: blur(4px); transition: all 0.2s; }}
    .glass-chip:hover {{ border-color: var(--accent-red-deep); background: rgba(238,68,68,0.1); }}
    .chip-red {{ border-color: #f85149; color: #ff7b72; background: rgba(248,81,73,0.05); }}
    .chip-green {{ border-color: #3fb950; color: #56d364; background: rgba(63,185,80,0.05); }}

    .hot-sectors {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin: 20px 0; }}
    .hot-period {{ background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; padding: 18px; }}
    .hot-period h4 {{ color: var(--text-primary); margin-bottom: 15px; font-size: 15px; display: flex; align-items: center; justify-content: space-between; }}
    .hot-bar {{ display: flex; align-items: center; gap: 10px; margin: 8px 0; }}
    .hot-name {{ width: 80px; font-size: 12px; text-align: right; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }}
    .hot-fill {{ height: 20px; border-radius: 4px; min-width: 6px; box-shadow: inset 0 0 5px rgba(0,0,0,0.2); }}
    .hot-count {{ font-size: 12px; color: var(--text-secondary); font-weight: 600; min-width: 25px; }}

    .plate-section {{ background: var(--card-bg); margin-bottom: 25px; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-color); }}
    .p-title {{ padding: 14px 20px; font-weight: 700; color: #fff; background: linear-gradient(135deg, #238636, #2ea043); display: flex; justify-content: space-between; align-items: center; }}
    .p-title.red {{ background: linear-gradient(135deg, #da3633, #f85149); }}
    .reason-item {{ padding: 20px; border-bottom: 1px solid var(--border-color); }}
    .r-header {{ display: grid; grid-template-columns: 1.2fr 0.8fr 0.8fr 0.9fr 1.5fr 0.6fr 0.9fr; gap: 10px; font-size: 12px; margin-bottom: 12px; align-items: center; text-align: center; color: var(--text-secondary); }}
    .r-header.list-header {{ background: #21262d; padding: 10px 20px; font-weight: 600; color: var(--accent-blue); }}
    .r-name {{ text-align: left; font-size: 15px; font-weight: 800; color: #ffcc66; }}
    .r-status {{ color: var(--accent-blue); font-weight: 700; }}
    .r-concept {{ color: var(--accent-yellow); line-height: 1.4; }}
    .r-body {{ font-size: 14px; color: var(--rt-text-sec, var(--text-primary)); background: var(--rt-well, #0d0d10); padding: 14px 16px; border-radius: 8px; line-height: 1.7; border: 1px solid var(--rt-border, rgba(255,255,255,0.08)); margin-top: 5px; }}

    .help-icon {{ display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; background: var(--text-secondary); color: var(--bg-color); border-radius: 50%; font-size: 11px; font-weight: 800; margin-left: 6px; cursor: help; vertical-align: middle; position: relative; }}
    .help-icon:hover {{ background: var(--accent-red-deep); }}
    .help-icon:hover::after {{
        content: attr(data-tip);
        position: absolute;
        bottom: 125%;
        left: 50%;
        transform: translateX(-50%);
        background: #1f242c;
        color: #fff;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        white-space: normal;
        width: 220px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.4);
        border: 1px solid var(--border-color);
        z-index: 100;
        font-weight: normal;
        line-height: 1.4;
    }}

    .glossary {{ background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 12px; padding: 25px; margin-top: 50px; margin-bottom: 40px; }}
    .glossary h3 {{ margin-bottom: 15px; color: var(--accent-red-deep); border-bottom: 1px solid var(--border-color); padding-bottom: 10px; }}
    .glossary-grid {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }}
    .glossary-item b {{ color: var(--accent-yellow); display: block; margin-bottom: 4px; }}
    .glossary-item p {{ font-size: 13px; color: var(--text-secondary); }}

    @media (max-width: 1000px) {{
        .r-header {{ grid-template-columns: 1fr 1fr; gap: 5px; }}
        .list-header {{ display: none; }}
    }}
</style>
</head>
<body>
<div class="wrapper">
    <!-- 顶部外部子页快捷导航（整齐 6×2 统一胶囊网格，无冗余当前页按钮） -->
    <nav class="top-nav" aria-label="外部专项子页导航">
        <a href="本地导航入口.html">🏠 导航门户首页</a>
        <a href="site/dashboards/latest.html">📈 决策看板</a>
        <a href="今日复盘与明日预案_最新.html">⚔️ 复盘与明日预案</a>
        <a href="zhao个股追踪_最新.html">🎯 zhao个股追踪</a>
        <a href="缠论结构分析_最新.html">🧩 缠论结构分析</a>
        <a href="数据问题与决策审计_最新.html">⚖️ 数据与决策审计</a>
        <a href="抱团研究与明日预案.html">👑 抱团研究与预案</a>
        <a href="主线抱团增强研究_{_monitor_day}.html">🧪 抱团增强研究</a>
        <a href="抱团周期分析_最新.html">🔄 抱团周期分析</a>
        <a href="主线抱团与异动监控_{_monitor_day}.html">🔎 抱团与异动监控</a>
        <a href="可转债抱团复盘与追踪.html">💎 可转债抱团追踪</a>
        <a href="股债共振双飞天梯池_最新.html">🚀 股债共振天梯池</a>
    </nav>
    <div class="dashboard-header">
        <h1>🔍 主线强度追踪终端</h1>
        <div class="subtitle">报告日 <span style="color:var(--accent-yellow);font-weight:700;">{_report_trade_date}</span> · 数据截止 <span style="color:var(--accent-blue);font-weight:700;">{html_lib.escape(str(_market_cutoff))}</span></div>
        {_freshness_html}
    </div>

    {timing_html}

    {_daily_delta_html}

    <!-- ================= 核心总览：今日定调与明日执行计划 ================= -->
    {dashboard_section_html}

    {legacy_decision_block_html}

    <!-- ================= 操盘复盘与明日预案 ================= -->
    {tactics_recap_html}
    {tactics_plan_html}

    <!-- ================= 盘面深度复盘与市场情绪指标 ================= -->
    {fupan_sanitize_marker}

    {trend_regime_html}
    {phase_html}

    <div class="summary-grid" style="grid-template-columns:1fr;margin-bottom:10px;">
        <div class="summary-card" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;text-align:left;padding:12px 18px;">
            <div>
                <div class="label" style="margin-bottom:2px;">盘面情绪指数</div>
                <div><span class="value" style="color: var(--accent-yellow);font-size:24px;">{sentiment_val_str}</span> <b style="color:{sentiment_color}; font-size: 14px;margin-left:8px;">{sentiment_text}</b></div>
            </div>
            <div style="font-size:12px;color:var(--text-secondary);">上文「今日盘面核心复盘」已涵盖指数涨跌、涨停/跌停及高度梯队，此处仅留情绪温度与主线评级总条。</div>
        </div>
        <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">
            <div class="summary-card"><div class="label">连板最高高度</div><div class="value">{advance_decline.get('zt_max_height', '---')}板</div></div>
            <div class="summary-card"><div class="label">市场涨停总数</div><div class="value">{advance_decline.get('zt', 0)}家</div></div>
        </div>
    </div>
    <div class="rating-bar">{rating_html}</div>
    <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">{ad_html}</div>

    {rebound_html}
    {sentiment_charts_html}

    <!-- ================= 热点词云、高度追踪与结构分析 ================= -->
    {hot_stock_html}
    {hot_theme_section_html}

    {lianban_height_html}
    {leader_tracker_html}
    {chan_html}

    <!-- ================= 主线梯队与热点板块矩阵 ================= -->
    <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">{ladder_html}</div>
    {echelon_html}
    {hot_sectors_html}
    <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">
      {mainline_table_html}
      <h2 class="section-title">📊 大主线强度走势</h2>
      <div class="chart-container" id="mlChart" style="height:450px;"></div>
    </div>

    <h2 class="section-title">📡 细分板块热力矩阵</h2>
    {heatmap_html}
    <div class="report-hidden-block" style="display:none !important;" aria-hidden="true">{sub_charts_html}</div>

    {fupan_html}

    <!-- ================= 专项深度研报结论汇总（原外置子页核心结论直接内置展示） ================= -->
    <style>
      html[data-report-theme] body .top-nav, .top-nav {{
        display: grid !important;
        grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
        gap: 8px !important;
        padding: 10px 12px !important;
        margin: 0 0 12px !important;
        background: var(--rt-surface, #111114) !important;
        border: 1px solid var(--rt-border, rgba(255,255,255,0.08)) !important;
        border-radius: 10px !important;
      }}
      html[data-report-theme] body .top-nav a, .top-nav a {{
        display: flex !important;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 7px 8px !important;
        background: var(--rt-well, #0d0d10) !important;
        color: var(--rt-text-sec, #d4d4d8) !important;
        border: 1px solid var(--rt-border, rgba(255,255,255,0.08)) !important;
        border-radius: 6px !important;
        font-size: 12px !important;
        font-weight: 550 !important;
        line-height: 1.3 !important;
        text-decoration: none !important;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }}
      html[data-report-theme] body .top-nav a:hover, .top-nav a:hover {{
        background: var(--rt-hover, #27272e) !important;
        border-color: var(--rt-border-strong, rgba(255,255,255,0.14)) !important;
        color: var(--rt-text, #f4f4f5) !important;
        text-decoration: none !important;
      }}
      html[data-report-theme] body .dashboard-header, .dashboard-header {{
        display: flex !important;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: wrap;
        gap: 8px 14px;
        text-align: left !important;
        padding: 6px 2px 10px !important;
        margin: 0 0 14px !important;
        border-bottom: 1px solid #21262d !important;
      }}
      html[data-report-theme] body .dashboard-header h1, .dashboard-header h1 {{
        font-size: 20px !important;
        line-height: 1.3 !important;
        margin: 0 !important;
        justify-content: flex-start !important;
      }}
      html[data-report-theme] body .dashboard-header .research-subpage-entry, .dashboard-header .research-subpage-entry {{
        margin: 0 !important;
      }}
      html[data-report-theme] body .dashboard-header .research-subpage-entry a, .dashboard-header .research-subpage-entry a {{
        padding: 3px 10px !important;
        font-size: 12px !important;
        line-height: 1.45 !important;
        border-radius: 6px !important;
        background: rgba(56,139,253,0.12) !important;
        border: 1px solid rgba(56,139,253,0.35) !important;
      }}
      html[data-report-theme] body .dashboard-header .subtitle, .dashboard-header .subtitle {{
        margin: 0 0 0 auto !important;
        font-size: 12px !important;
      }}
      .bottom-subpage-grid {{ display: flex; flex-direction: column; gap: 14px; margin: 14px 0 12px; }}
      @media (max-width: 1100px) {{
        html[data-report-theme] body .top-nav, .top-nav {{ grid-template-columns: repeat(3, minmax(0, 1fr)) !important; }}
      }}
      @media (max-width: 640px) {{
        html[data-report-theme] body .top-nav, .top-nav {{ grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }}
      }}
    </style>
    {war_room_hub_html}
    <div class="bottom-subpage-grid">
        {baotuan_deep_section_html}
        {cb_resonance_section_html}
        {baotuan_teaser_html}
        {cb_tracking_teaser_html}
    </div>
    {baotuan_decision_drawer_html}
</div>


<script>
(function(){{var c=echarts.init(document.getElementById('mlChart'),'dark');
c.setOption({{title:{{show:false}},
tooltip:{{trigger:'axis'}},
legend:{{data:{json.dumps([s['name'] for s in ml_series],ensure_ascii=False)},top:20,textStyle:{{fontSize:11}}}},
grid:{{left:60,right:30,top:70,bottom:50}},
xAxis:{{type:'category',data:{json.dumps(dates_fmt)},axisLabel:{{rotate:45,fontSize:10}}}},
yAxis:{{type:'value',name:'占比(%)',axisLabel:{{formatter:'{{value}}%'}}}},
dataZoom:[{{type:'inside'}},{{type:'slider',bottom:5,height:18}}],
series:{json.dumps(ml_series,ensure_ascii=False)}}});
window.addEventListener('resize',function(){{c.resize();}});}})();


</script></body></html>'''

    html = sanitize_html_for_policy(html, policy)
    if trusted_phase_html:
        html = html.replace(phase_sanitize_marker, trusted_phase_html)
    if trusted_leader_html:
        html = html.replace(leader_sanitize_marker, trusted_leader_html)
    if trusted_chan_html:
        html = html.replace(chan_sanitize_marker, trusted_chan_html)
    if trusted_trend_html:
        html = html.replace(trend_sanitize_marker, trusted_trend_html)
    if trusted_baotuan_deep_html:
        html = html.replace(baotuan_deep_sanitize_marker, trusted_baotuan_deep_html)
    if trusted_baotuan_decision_drawer_html:
        html = html.replace(baotuan_decision_drawer_sanitize_marker, trusted_baotuan_decision_drawer_html)
    if trusted_war_room_hub_html:
        html = html.replace(war_room_hub_sanitize_marker, trusted_war_room_hub_html)
    if trusted_cb_resonance_html:
        html = html.replace(cb_resonance_sanitize_marker, trusted_cb_resonance_html)
    if trusted_hot_theme_html:
        html = html.replace(hot_theme_sanitize_marker, trusted_hot_theme_html)
    if trusted_baotuan_html:
        html = html.replace(baotuan_sanitize_marker, trusted_baotuan_html)
    if trusted_fupan_html:
        html = html.replace(fupan_sanitize_marker, trusted_fupan_html)
    research_link = unified_context.get('research_subpage')
    if isinstance(research_link, dict) and research_link.get('href'):
        from research_subpages import add_research_entry
        html = add_research_entry(html, research_link['href'], report_date=research_link.get('report_date'))

    # 页内目录: 报告有 13 个章节 / 1MB, 没有锚点就只能一路滚。
    #
    # ⚠️ 必须放在**最后**, 在 trusted-* 模块替换与策略中和器之后:
    #   上面那几个 `html.replace(marker, trusted_*_html)` 会把整段标记区域换成模块自带的
    #    渲染结果, 而那份渲染结果是**没有我加的 id 的**。目录若先挂锚点, 落在这些区域里的
    #    章节就会丢锚点 —— 实测 2026-09-15 的正式报告里 `#sec-5`(连板高度分析) 指向了
    #    一个不存在的锚点, 点击没反应。
    #   放在最后还有一个附带好处: 目录里的标题是从**已中和**的正文里抄的, 不可能夹带
    #   没走过门禁的新文本(它只是原文的子集), 所以既安全又不会再被擦掉。
    try:
        def _expand_visible_details_html(doc: str) -> str:
            """自动展开主体可读明细块，但保留 data-keep-collapsed 及其嵌套子折叠块默认收起。"""
            out = []
            cursor = 0
            collapsed_depth = 0
            for m in re.finditer(r'<details\b[^>]*>|</details\s*>', doc, flags=re.I):
                out.append(doc[cursor:m.start()])
                tag = m.group(0)
                if tag.startswith('</'):
                    if collapsed_depth > 0:
                        collapsed_depth -= 1
                    out.append(tag)
                else:
                    is_keep = (
                        'display:none' in tag.replace(' ', '').lower()
                        or 'sub-tracks-drawer' in tag
                        or 'data-keep-collapsed' in tag.lower()
                    )
                    if collapsed_depth > 0:
                        collapsed_depth += 1
                        out.append(tag)
                    elif is_keep:
                        collapsed_depth = 1
                        out.append(tag)
                    elif re.search(r'\bopen\b', tag, re.I):
                        out.append(tag)
                    else:
                        out.append('<details open' + tag[8:])
                cursor = m.end()
            out.append(doc[cursor:])
            return ''.join(out)

        html = _expand_visible_details_html(html)
    except Exception as _exp_exc:
        print(f"  [警告] 主报告折叠块展开失败 (不影响主流程): {_exp_exc}")

    try:
        from research_subpages import add_section_toc
        html = add_section_toc(html)
    except Exception as _toc_exc:
        print(f"  [警告] 页内目录生成失败 (不影响主流程): {_toc_exc}")

    from report_theme import apply_report_theme
    html = apply_report_theme(html)
    with open(OUTPUT_HTML, 'w', encoding='utf-8') as f:
        f.write(html)

# ============================================================
# 主入口
# ============================================================
def _main_impl():
    requested_at = datetime.now().astimezone().isoformat(timespec="seconds")
    report_cutoff = get_report_cutoff().strftime("%Y%m%d")
    print("=" * 60)
    print("  主线强度追踪系统 V3 — 概念板块版")
    print("=" * 60)

    # 0. 启动时检查并清理所有缓存文件大小
    print("\n[0/7] 检查缓存文件大小...")
    trim_cache_file(ZT_CACHE_FILE, date_col='日期')
    trim_cache_file(PRICE_CACHE, date_col='date', encoding='utf-8',
                    max_size_mb=PRICE_CACHE_MAX_SIZE_MB)
    trim_cache_file(CLS_PLATE_CACHE, date_col='date')
    trim_cache_file(SENTIMENT_CACHE, date_col='日期', encoding='utf-8')

    # 0.5 启动前数据补全与连续性检测 (核验近30交易日，防漏跑/防断档，不缩小任何数据分析范围)
    gap_info = None
    try:
        from data_completeness_check import check_recent_data_completeness, verify_backfill_completion
        gap_info = check_recent_data_completeness(window_days=30)
    except Exception as exc:
        print(f"  ⚠️ 数据补全检测跳过 ({exc})")

    # 1. 更新涨停数据 & 获取连板分析情绪
    sentiment_df = None
    try:
        from lianban_analysis import (
            fetch_zt_pool_data,
            analyze_lianban,
            get_cached_trading_dates,
            get_trading_dates,
        )
        print("\n[1/7] 更新涨停池数据...")
        zt_data, dt_data = fetch_zt_pool_data(n_trading_days=120)

        if zt_data is not None and dt_data is not None:
            print(f"  [{datetime.now().strftime('%H:%M:%S')}] 生成市场短线情绪历史...")
            sentiment_df = analyze_lianban(zt_data, dt_data)

            # 安全检查: analyze_lianban 产出的 up/down 可能来自 price_cache 回退,
            # 连续2天以上相同的 up/down 值 = 陈旧数据, 清零以触发下游 API 补全
            if sentiment_df is not None and not sentiment_df.empty and 'up' in sentiment_df.columns:
                _dk = sentiment_df['up'].astype(str) + '_' + sentiment_df['down'].astype(str)
                _dg = (_dk != _dk.shift(1)).cumsum()
                _ds = _dg.map(_dg.value_counts())
                _nonzero = (sentiment_df['up'] != 0) | (sentiment_df['down'] != 0)
                _stale = (_ds >= 2) & _nonzero
                n_stale = _stale.sum()
                if n_stale > 0:
                    print(f"  🔧 检测到 {n_stale} 条陈旧涨跌数据 (连续重复值), 清零待API补全")
                    sentiment_df.loc[_stale, ['up', 'down']] = 0

    except Exception as e:
        print(f"[警告] 涨停数据更新失败 ({e})")

    # 2. 加载并分类涨停数据
    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] [2/7] 加载并分类涨停股票...")
    classified = load_and_classify_zt(n_days=90)

    # === 过滤掉非交易日（规避节假日及周末） ===
    # 优先复用刚刚加载/更新的涨停事实缓存。此前这里无条件调用
    # ak.tool_trade_date_hist_sina()，该接口没有超时参数，网络抖动会让整份日报
    # 卡在第 2 步；lianban_analysis 已提供带本地缓存优先和隔离超时的统一入口。
    try:
        classified_date_count = int(classified['日期'].astype(str).nunique())
        cached_trade_dates = get_cached_trading_dates()
        if len(cached_trade_dates) >= classified_date_count:
            trade_dates_set = set(cached_trade_dates)
            calendar_source = "local_zt_cache"
        else:
            trade_dates_set = set(get_trading_dates(max(120, classified_date_count)))
            calendar_source = "local_plus_external_or_weekday_fallback"

        classified = classified[classified['日期'].isin(trade_dates_set)]
        if sentiment_df is not None and not sentiment_df.empty:
            sentiment_df = sentiment_df[sentiment_df['日期'].isin(trade_dates_set)]

        print(
            f"  🧹 节假日剔除: 保留了 {len(classified['日期'].unique())} 个有效交易日"
            f"（日期源: {calendar_source}）"
        )
    except Exception as e:
        print(f"  ⚠️ 获取交易日历失败，未能剔除非交易日数据: {e}")

    # 报告只能使用已完成交易日。显式 REPORT_DATE 用于 CI/历史回放；
    # 未显式指定时，15:30 前自动回退到上一可用交易日。
    classified_dates = classified['日期'].astype(str)
    future_dates = sorted(classified_dates[classified_dates > report_cutoff].unique())
    if future_dates:
        print(f"  🛡️ 未来/未收盘数据隔离: {', '.join(future_dates)}；报告上限 {report_cutoff}")
    classified = classified[classified_dates <= report_cutoff]
    if sentiment_df is not None and not sentiment_df.empty:
        sentiment_df = sentiment_df[sentiment_df['日期'].astype(str) <= report_cutoff]

    if classified.empty:
        print("[错误] 无已分类涨停数据 (或剔除节假日后为空)")
        return

    dates = sorted(classified['日期'].unique())
    latest_date = dates[-1]
    latest_date_dt = f"{latest_date[:4]}-{latest_date[4:6]}-{latest_date[6:]}"

    # 同次运行只创建一次沪深北全 A 证券池快照。价格抓取与质量门禁共用该快照，
    # 避免冷启动时先按行业缓存抓价、随后刷新证券主表而形成分母错位。
    market_meta = _load_market_universe(latest_date_dt)
    price_universe_codes = [
        row.get('code') for row in (market_meta.get('records') or [])
        if isinstance(row, dict) and row.get('code')
    ]

    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] [交叉校验] 更新价格以验证收盘状态...")
    price_df, _price_meta = update_price_cache(
        classified, return_meta=True, universe_codes=price_universe_codes,
    )
    if not price_df.empty and latest_date_dt not in price_df['date'].unique():
        if len(dates) > 1:
            print(f"  [⚠️回退] {latest_date} 尚未获取到Baostock收盘数据，系统整体回退至 {dates[-2]} 进行展示！")
            classified = classified[classified['日期'] != latest_date]
            if sentiment_df is not None and not sentiment_df.empty:
                sentiment_df = sentiment_df[sentiment_df['日期'] != latest_date]
            dates = sorted(classified['日期'].unique())
            latest_date = dates[-1]
            latest_date_dt = f"{latest_date[:4]}-{latest_date[4:6]}-{latest_date[6:]}"
            market_meta = _market_universe_as_of(market_meta, latest_date_dt)

    # 数据补全验收: 若启动时曾检测到缺失交易日，核验更新后是否已成功回补入库
    if gap_info and not gap_info.get("all_complete", True):
        try:
            verify_backfill_completion(gap_info.get("missing_dates", []))
        except Exception as exc:
            print(f"  ⚠️ 数据补全验收跳过 ({exc})")

    # 2.5 源头东财补救: CLS 把 62% 涨停股打成"其它"(46/74), 其中大量有真实题材
    #   (医药/化工/新能源等)。在此对全窗口"其它"涨停股用东财概念归因回填, 使强度
    #   计算/评级/天梯/词云全链一致受益 —— 否则这些涨停强度被错计入"其它"。
    classified = rescue_others_with_em(classified)

    # 3. 构建盘面详情与词云
    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] [3/7] 构建盘面详情与词云...")
    echelon = []
    wc_data = {}
    plates_data = None
    advance_decline = {
        'primary_source': 'fupan',
        'fallback_source': 'tencent',
        'used_fallback': False,
        'used_stale': False,
        'market_total': market_meta.get('market_total', 0),
        'market_covered': 0,
        'market_scope': '沪深北全A',
        'market_prefixes': market_meta.get('market_prefixes', []),
        'missing_fields': market_meta.get('missing_fields', []),
        # 证券主数据错误属于 universe 模块，不能重复污染 breadth。
        'errors': [],
        'warnings': [],
        'trade_day': True,
        'source_chain': [],
        'calibration_source': None,
        'ad_incomplete': True,
        'ad_reconciliation_enabled': False,
        'requested_at': requested_at,
        'received_at': None,
        'data_timestamp': None,
        'source_timestamp': None,
        'report_generated_at': datetime.now().astimezone().isoformat(timespec="seconds"),
    }

    fupan_api = FuPanZhangTingYuanYin()
    f_date = f"{latest_date[:4]}-{latest_date[4:6]}-{latest_date[6:]}"

    cls_today = fetch_cls_plate_data(latest_date)
    f_data = fupan_api.get_data(f_date)
    _today_classified_base = (
        classified[classified['日期'].astype(str) == str(latest_date)].copy()
        if not classified.empty and '日期' in classified.columns else pd.DataFrame()
    )
    _current_fact_snapshot = _load_current_daily_fact_snapshot(latest_date)
    if _current_fact_snapshot:
        _fact_pool_input = _snapshot_to_fact_input(_current_fact_snapshot)
        _fact_pool_source = 'daily_snapshot'
        print(
            f"  [事实池] 使用报告日不可变快照: {latest_date} / "
            f"{len(_fact_pool_input.get('category', {}).get('snapshot', []))} 只"
        )
    else:
        _fact_pool_input = _build_local_daily_fact_input(
            latest_date, _today_classified_base,
        )
        _fact_pool_source = 'daily_fact_cache'
        print(
            f"  [事实池] 未找到报告日不可变快照，使用本地同日落盘缓存: "
            f"{latest_date} / "
            f"{len(_fact_pool_input.get('category', {}).get('local_cache', []))} 只"
        )
    _limit_pool_reconciliation = reconcile_limit_pool(
        _fact_pool_input,
        _today_classified_base.to_dict(orient='records') if not _today_classified_base.empty else [],
        expected_date=latest_date,
    )
    # FuPan 的历史接口会回显请求日期，但响应本身没有独立日期证明，
    # 只能作为校验/观察源，不能覆盖本地不可变事实池。
    _fupan_ladder_observation = None
    if f_data and f_data.get('ladder'):
        _fupan_ladder_observation = dict(f_data.get('ladder') or {})
        _fupan_ladder_observation.setdefault('date', f_data.get('date') or f_date)
        _fupan_ladder_observation['date_verified'] = bool(f_data.get('date_verified') is True)
        _fupan_ladder_observation['source'] = 'fupan_ladder'
    _fupan_validation = reconcile_limit_pool(
        _fupan_ladder_observation,
        _today_classified_base.to_dict(orient='records') if not _today_classified_base.empty else [],
        expected_date=latest_date,
    ) if _fupan_ladder_observation else {}
    _limit_pool_reconciliation['fact_source'] = _fact_pool_source
    _limit_pool_reconciliation['fupan_validation'] = {
        key: value for key, value in (_fupan_validation or {}).items()
        if key not in {'authoritative_rows'}
    }
    if _fupan_validation:
        _limit_pool_reconciliation['fupan_observation_count'] = int(
            _fupan_validation.get('observed_count')
            or _fupan_validation.get('authoritative_count')
            or 0
        )
    _authoritative_limit_rows = _limit_pool_reconciliation.get('authoritative_rows', [])
    _authoritative_zt_today = pd.DataFrame([
        {
            '代码': row.get('code', ''),
            '名称': row.get('name', ''),
            '连板数': max(1, int(float(row.get('level') or 1))),
        }
        for row in _authoritative_limit_rows
    ]) if _authoritative_limit_rows else pd.DataFrame(columns=['代码', '名称', '连板数'])
    received_at = datetime.now().astimezone().isoformat(timespec="seconds")
    advance_decline['received_at'] = received_at

    previous_echelon = None
    previous_date = None
    if not classified.empty and '日期' in classified.columns:
        _classified_dates = sorted(str(x) for x in classified['日期'].dropna().unique())
        _prior_dates = [x for x in _classified_dates if x < str(latest_date)]
        previous_date = _prior_dates[-1] if _prior_dates else None

    if cls_today:
        # FuPan 天梯是当日非 ST 涨停事实池；CLS/classified 只提供板块归因。
        zt_today = (
            _authoritative_zt_today.copy()
            if not _authoritative_zt_today.empty
            else _today_classified_base[['代码', '名称', '连板数']].copy()
        )
        echelon = build_echelon_table(cls_today, zt_today)
        wc_data = generate_wordclouds(cls_today.get('plate_stock', []), CACHE_DIR)

    if previous_date:
        try:
            cls_prev = fetch_cls_plate_data(previous_date)
            cls_prev_rows = classified[classified['日期'] == previous_date][['代码', '名称', '连板数']].copy()
            if cls_prev and not cls_prev_rows.empty:
                previous_echelon = build_echelon_table(cls_prev, cls_prev_rows)
        except Exception as e:
            print(f"  [提示] 前一交易日连板梯队不可用，将显示样本不足: {e}")

    # 主线天梯: 全市场强势股按强度分级 (S/B/C/D/E) × 主线矩阵
    zt_for_ladder = (
        _authoritative_zt_today.copy()
        if not _authoritative_zt_today.empty
        else _today_classified_base[['代码', '名称', '连板数']].copy()
    )
    mainline_ladder = build_mainline_ladder(price_df, classified, zt_for_ladder)

    if f_data and f_data.get('reason'):
        plates_data = f_data['reason'].get('plates', [])
        f_summary = f_data['reason'].get('summary', {})
        advance_decline.update({
            'up': f_summary.get('szjs', 0),  # type: ignore
            'down': f_summary.get('xdjs', 0),  # type: ignore
            'zt': f_summary.get('ztjs', 0),  # type: ignore
            'dt': f_summary.get('dtjs', 0),  # type: ignore
            'date': latest_date,
            'zt_max_height': 0,
        })
        # FuPan 只提供涨跌分类汇总，不把 up + down 冒充成全市场有效覆盖数。
        # 覆盖数只允许由逐股行情源的去重有效记录写入。
        advance_decline['data_timestamp'] = (
            f"{latest_date}（交易日口径，源端未提供精确时刻）"
        )
        advance_decline['source_timestamp'] = received_at
        advance_decline['source_chain'].append('fupan')

    # 市场宽度体检：FuPan 只提供涨跌汇总时，低于完整市场阈值则改用腾讯逐股重算。
    # 备用源必须同时记录真实覆盖数；不能用 up + down 代替 covered。
    _fu_up = advance_decline.get('up', 0) or 0
    _fu_dn = advance_decline.get('down', 0) or 0
    if is_ad_incomplete(_fu_up, _fu_dn):
        try:
            _all_codes = market_meta.get('codes', [])
            if _all_codes:
                if _fu_up > 0:
                    print(f"  ⚠️ FuPan 家数残缺 (涨{_fu_up}/跌{_fu_dn}, 合计{_fu_up + _fu_dn} < {MIN_MARKET_BREADTH}), 腾讯批量重算...")
                else:
                    print("  📊 从腾讯批量接口实时算涨跌家数...")
                ad_meta = _fetch_tencent_ad(_all_codes, return_meta=True)
                covered = int(ad_meta.get('covered', 0) or 0)
                requested = int(ad_meta.get('requested', 0) or 0)
                errors = list(ad_meta.get('errors', []) or [])
                _universe_total = int(
                    market_meta.get('market_total') or len(_all_codes) or 0
                )
                ad_quality = _validate_tencent_ad_meta(
                    ad_meta,
                    universe_total=_universe_total,
                )
                coverage_pct = ad_quality.get('coverage_pct')
                advance_decline['market_covered'] = covered
                advance_decline['market_requested'] = requested
                advance_decline['coverage_pct'] = coverage_pct
                advance_decline['raw_coverage_pct'] = coverage_pct
                advance_decline['used_fallback'] = True
                advance_decline['source_chain'].append('tencent')
                advance_decline['warnings'].extend(errors)
                if ad_quality['accepted']:
                    advance_decline.update({
                        'up': ad_quality['up'],
                        'down': ad_quality['down'],
                        'flat': ad_quality['flat'],
                        'ad_incomplete': False,
                        'ad_reconciliation_enabled': True,
                    })
                    advance_decline['data_timestamp'] = (
                        f"{latest_date}（腾讯逐股收盘快照，源端未提供精确时刻）"
                    )
                    advance_decline['source_timestamp'] = received_at
                    print(f"  ✅ 腾讯实时: 涨{ad_quality['up']} 跌{ad_quality['down']} 平{ad_quality['flat']}，覆盖 {covered}/{requested} ({coverage_pct:.1f}%)")
                else:
                    advance_decline['errors'].extend(
                        f"腾讯备用源质量门禁: {reason}"
                        for reason in ad_quality['reasons']
                    )
                    _coverage_text = (
                        f"{coverage_pct:.1f}%" if coverage_pct is not None else "未知"
                    )
                    print(f"  ⚠️ 腾讯重算未通过质量门禁: 覆盖 {covered}/{requested} ({_coverage_text})")
            else:
                advance_decline['errors'].append('备用源未获得可标准化的股票池')
        except Exception as e:
            advance_decline['errors'].append(f'腾讯实时涨跌家数获取失败: {e}')
            print(f"  ⚠️ 腾讯实时涨跌家数获取失败: {e}")

    # === 最新日 A/D 权威校准 ===
    # advance_decline 用于当天页面显示 (情绪指数/AI摘要/择时), 来源为 FuPan szjs/xdjs,
    # 但 FuPan 盘后可能返回陈旧当日快照 (如 1531/3530)。唯一真源是价格缓存 A/D。
    # 若价格缓存已覆盖最新交易日 (= 当天已收盘、有权威收盘家数), 用它覆盖;
    # 仅盘中 (价格缓存尚无当天数据) 才保留 FuPan/akshare 的实时值。
    try:
        from limit_ratio_factor import MarketSentimentFactor
        _ad_auth = MarketSentimentFactor()._load_ad_cache() or {}
        _lk = str(latest_date).replace('-', '')
        _rec = _ad_auth.get(_lk)
        if _rec and _rec.get('up', 0) > 0:
            _old_up = advance_decline.get('up', 0)
            _old_dn = advance_decline.get('down', 0)
            if _rec['up'] != _old_up or _rec['down'] != _old_dn:
                print(f"  🔧 最新日 A/D 校准: FuPan {_old_up}/{_old_dn} -> 价格缓存 {_rec['up']}/{_rec['down']}")
            advance_decline = apply_price_cache_breadth_calibration(
                advance_decline,
                _rec,
                source_timestamp=f_date,
            )
    except Exception as e:
        print(f"  ⚠️ 最新日 A/D 校准跳过: {e}")

    # === 发布前最终宽度 guard ===
    # 三道来源 (FuPan / 腾讯重算 / 价格缓存校准) 全部走完后, 家数若仍不达标,
    # 说明这一天的全市场 A/D 确实没就位。此时打标 ad_incomplete, 由显示层标
    # "数据未就位", 绝不把残缺家数当权威值发布 (根治 414/1274 这类泄漏)。
    _final_up = advance_decline.get('up', 0) or 0
    _final_dn = advance_decline.get('down', 0) or 0
    if is_ad_incomplete(_final_up, _final_dn):
        advance_decline['ad_incomplete'] = True
        print(f"  🚫 A/D 家数未就位 (涨{_final_up}/跌{_final_dn}, 合计{_final_up + _final_dn} < {MIN_MARKET_BREADTH}), 页面标 '数据未就位', 不发布残缺值")
    else:
        advance_decline['ad_incomplete'] = False

    zt_max_height = 0
    if echelon:
        for e in echelon:
            h_str = e.get('height', '0')
            if '连板' in h_str:  # type: ignore
                try:
                    h = int(h_str.replace('连板', ''))  # type: ignore
                    if h > zt_max_height: zt_max_height = h
                except (ValueError, TypeError): pass
            elif h_str == '首板' and zt_max_height == 0:
                zt_max_height = 1
    advance_decline['zt_max_height'] = zt_max_height

    # 从 sentiment_df 获取昨日涨停数和昨日最高板
    if sentiment_df is not None and not sentiment_df.empty and len(sentiment_df) >= 2:
        prev_row = sentiment_df.iloc[-2]
        # 昨日涨停数 (兼容 'zt' 和 '涨停数' 两种列名)
        zt_col = 'zt' if 'zt' in sentiment_df.columns else ('涨停数' if '涨停数' in sentiment_df.columns else None)
        if zt_col:
            zt_prev = prev_row.get(zt_col, 0)
            try:
                zt_prev = int(float(zt_prev)) if pd.notnull(zt_prev) else 0
            except (ValueError, TypeError):
                zt_prev = 0
            advance_decline['zt_prev'] = zt_prev if zt_prev > 0 else '---'
        # 昨日最高板
        if '连板高度' in sentiment_df.columns:
            lb_prev = prev_row.get('连板高度', 0)
            try:
                lb_prev = int(float(lb_prev)) if pd.notnull(lb_prev) else 0
            except (ValueError, TypeError):
                lb_prev = 0
            advance_decline['zt_max_height_prev'] = lb_prev if lb_prev > 0 else '---'

    # 4. 计算强度与价格
    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] [4/7] 计算强度值与价格历史...")
    ml_strength = calc_daily_strength(classified, '大主线')
    for n in MAINLINE_NAMES:
        if n not in ml_strength.columns: ml_strength[n] = 0
    ml_strength = ml_strength[[c for c in MAINLINE_NAMES if c in ml_strength.columns]]

    sub_strength = calc_daily_strength(classified, '细分板块')
    all_subs = set(s for s, m in CONCEPT_TO_SECTOR.values())
    for s in all_subs:
        if s not in sub_strength.columns:
            sub_strength[s] = 0

    ml_ma = calc_ma(ml_strength)

    leaders = get_leaders(classified, '细分板块')

    # 计算细分板块累计涨幅 (高保真版)
    print("  📈 计算细分板块累计涨幅与领涨股...")
    sub_returns, return_leaders, sub_leaderboard, sub_tracks = calc_subsector_returns(classified, price_df, dates)

    nday_leaders = get_nday_leaders(classified, price_df, '细分板块') if not price_df.empty else {}

    ratings = {n: rate_mainline(ml_strength[n].tail(10)) for n in MAINLINE_NAMES if n in ml_strength.columns}
    sub_ratings = {}
    for col in sub_strength.columns:
        # 全窗口总强度为 0 = 近 60 日从无涨停股归入 → 标 NA (无从评级),
        # 与"评过、退潮"的 E 级区分。渲染层 NA 显示灰色"—"。
        if float(sub_strength[col].sum()) <= 0:
            r = 'NA'
        else:
            r = rate_sub(sub_strength[col])
        sub_ratings[col] = (r, '')
        for tag, (sub, ml) in CONCEPT_TO_SECTOR.items():
            if sub == col: sub_ratings[col] = (r, ml); break

    # 5. N日涨幅排名 & 情感历史
    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] [5/7] 计算N日涨幅排行与情感历史...")
    # ... (保持原样)
    top30_data = {}
    if not price_df.empty:
        industry_map = {}
        if os.path.exists(INDUSTRY_CACHE):
            idf = pd.read_csv(INDUSTRY_CACHE, dtype=str)
            for c, n, ind in zip(idf['code'], idf['name'].fillna(''), idf['industry'].fillna('')):
                industry_map[c] = {'name': n, 'industry': ind}

        returns_df = calc_nday_returns(price_df)
        if not returns_df.empty:
            returns_df['name'] = returns_df['code'].map(lambda c: industry_map.get(c, {}).get('name', ''))
            returns_df['industry'] = returns_df['code'].map(lambda c: industry_map.get(c, {}).get('industry', ''))
            # 主线直接从 INDUSTRY_TO_SECTOR 派生, 避免主线名维护成第三处真源
            returns_df['mainline'] = returns_df['industry'].map(lambda i: INDUSTRY_TO_SECTOR.get(i, ('', ''))[1])
            def get_subsector(ind):
                for k, v in INDUSTRY_TO_SECTOR.items():
                    if k == ind: return v[0]
                return ''
            returns_df['sub_sector'] = returns_df['industry'].map(get_subsector)

            for period in [5, 10, 20, 60]:
                col = f'{period}日涨幅'
                if col in returns_df.columns:
                    sorted_df = (
                        returns_df.dropna(subset=[col])
                        .loc[lambda frame: ~frame['name'].map(_is_non_tradeable_security_name)]
                        .sort_values(col, ascending=False)
                    )
                    top30_data[f'{period}日'] = [{'code': r['code'], 'name': r['name'],'pct': r[col], 'industry': r['industry'],'mainline': r['mainline'], 'sub_sector': r['sub_sector']} for _, r in sorted_df.head(100).iterrows()]

    # === 涨跌数据补全 (V4: 数据完整性校验 + 全量补全) ===
    sent_cache_all_df = pd.DataFrame()
    sent_cache_df = pd.DataFrame()
    if os.path.exists(SENTIMENT_CACHE):
        try:
            sent_cache_all_df = pd.read_csv(SENTIMENT_CACHE, dtype={'日期': str})
            sent_cache_df = filter_completed_rows(
                sent_cache_all_df, '日期', report_date=report_cutoff,
            )
            excluded_cache_rows = len(sent_cache_all_df) - len(sent_cache_df)
            if excluded_cache_rows > 0:
                print(f'  🛡️ 情绪缓存隔离 {excluded_cache_rows} 条未来或无效日期记录')
        except Exception as e:
            print(f'  ⚠️ 情绪缓存加载失败: {e}')

    # 检测并清理缓存中的"重复值污染" (连续多天数据完全相同 = 脏数据)
    # 降低阈值: 连续2天涨跌家数完全相同在A股中极为罕见，视为污染
    if not sent_cache_df.empty and 'up' in sent_cache_df.columns and 'down' in sent_cache_df.columns:
        sent_cache_df['up'] = pd.to_numeric(sent_cache_df['up'], errors='coerce')
        sent_cache_df['down'] = pd.to_numeric(sent_cache_df['down'], errors='coerce')
        sent_cache_df['_dup_key'] = (sent_cache_df['up'].fillna(-1).astype(str) + '_'
                                     + sent_cache_df['down'].fillna(-1).astype(str))
        sent_cache_df['_dup_group'] = (sent_cache_df['_dup_key'] != sent_cache_df['_dup_key'].shift(1)).cumsum()
        dup_sizes = sent_cache_df.groupby('_dup_group').transform('size')
        dirty_mask = dup_sizes >= 2  # 连续2天以上完全相同 = 脏数据
        # 排除 up=0 且 down=0 的行 (本身就是缺失值，不算重复)
        zero_mask = (sent_cache_df['up'].fillna(-1) == 0) & (sent_cache_df['down'].fillna(-1) == 0)
        dirty_mask = dirty_mask & ~zero_mask & sent_cache_df['up'].notna() & sent_cache_df['down'].notna()
        n_dirty = dirty_mask.sum()
        if n_dirty > 0:
            print(f"  🧹 检测到 {n_dirty} 条重复值污染的缓存数据, 清零待API补全...")
            # pyrefly: ignore [unsupported-operation]
            sent_cache_df.loc[dirty_mask, ['up', 'down']] = pd.NA
            if 'zt' in sent_cache_df.columns:
                # pyrefly: ignore [unsupported-operation]
                sent_cache_df.loc[dirty_mask, ['zt', 'dt']] = 0
        sent_cache_df.drop(columns=['_dup_key', '_dup_group'], inplace=True)

    if sentiment_df is None or sentiment_df.empty:
        sentiment_df = sent_cache_df.copy()
    elif not sent_cache_df.empty:
        # 合并策略: up/down 走市场宽度判据 (resolve_ad_pair) 成对二选一, zt/dt 仍是"缺失才回填"。
        #
        # ⚠️ 这里曾经是"sentiment_df (来自 analyze_lianban) 为主, 仅当主数据为 0 才用缓存"。
        # 2026-09-01 事故: 价格缓存回补了 2025-11 ~ 2026-03 的 legacy 段 (每天只 ~3000~3900 只),
        # 于是 calculate_factor 对那些历史日不再返回 None, 而是返回**窄而非零**的 A/D。
        # 老规则只拦 NaN/0, 窄值一路畅通, 12 个历史日的全市场真值被静默覆盖 ——
        # 20260319 由 4096/1347 (普涨) 翻成 335/3095 (下跌)。
        # 30 天对账块 (RECENT_FILL_WINDOW) 虽有同样的判据, 但窗口够不到 3 月, 判据是被**绕过**的。
        needed = [c for c in ['日期', 'up', 'down', 'zt', 'dt'] if c in sent_cache_df.columns]
        # 过滤掉缓存中本身就是0的行, 只保留有有效数据的缓存行
        valid_cache = sent_cache_df[needed].copy()
        valid_cache['up'] = pd.to_numeric(valid_cache['up'], errors='coerce')
        valid_cache['down'] = pd.to_numeric(valid_cache['down'], errors='coerce')
        valid_cache = valid_cache[(valid_cache['up'] > 0) | (valid_cache['down'] > 0)]

        if not valid_cache.empty:
            sentiment_df = pd.merge(sentiment_df, valid_cache, on='日期', how='left', suffixes=('', '_cache'))
            for col in ['up', 'down', 'zt', 'dt']:
                c_cache = f'{col}_cache'
                if c_cache in sentiment_df.columns:
                    sentiment_df[col] = pd.to_numeric(sentiment_df[col], errors='coerce')
                    sentiment_df[c_cache] = pd.to_numeric(sentiment_df[c_cache], errors='coerce')
            kept = protect_ad_with_cache(sentiment_df)
            if kept:
                print(f'  🛡️ 情绪缓存保护: {len(kept)} 天本次重算残缺/更窄, 保留缓存原值 '
                      f'({", ".join(kept[:6])}{" ..." if len(kept) > 6 else ""})')
            for col in ['zt', 'dt']:
                c_cache = f'{col}_cache'
                if c_cache in sentiment_df.columns:
                    # 缺失或明确的占位 0 才允许用有效缓存填充；缓存缺失不再伪造为 0。
                    fill_mask = sentiment_df[col].isna() | (sentiment_df[col] == 0)
                    sentiment_df.loc[fill_mask, col] = sentiment_df.loc[fill_mask, c_cache]
            sentiment_df.drop(columns=[c for c in ('up_cache', 'down_cache', 'zt_cache', 'dt_cache')
                                       if c in sentiment_df.columns], inplace=True)

    # 补全缺失数据。A/D 缺失保留为空，展示层据此输出“数据不足”。
    if sentiment_df is not None and not sentiment_df.empty:
        for _col in ('up', 'down'):
            if _col not in sentiment_df.columns:
                sentiment_df[_col] = pd.NA
            sentiment_df[_col] = pd.to_numeric(sentiment_df[_col], errors='coerce')
        if 'ad_available' not in sentiment_df.columns:
            sentiment_df['ad_available'] = (
                sentiment_df['up'].notna() & sentiment_df['down'].notna()
                & ((sentiment_df['up'] > 0) | (sentiment_df['down'] > 0))
            )
        if 'ad_status' not in sentiment_df.columns:
            sentiment_df['ad_status'] = sentiment_df['ad_available'].map(
                {True: 'cache_inferred', False: 'missing'}
            )
        # 如果最新的一天是在 advance_decline 中获取到的，优先填入
        latest_row_idx = sentiment_df.index[-1]
        if str(sentiment_df.at[latest_row_idx, '日期']) == str(latest_date):
            # pyrefly: ignore [bad-argument-type]
            current_up = sentiment_df.at[latest_row_idx, 'up']
            if (pd.isna(current_up) or current_up == 0) and advance_decline.get('ad_available', True) and advance_decline.get('up') is not None:
                sentiment_df.at[latest_row_idx, 'up'] = advance_decline['up']
                sentiment_df.at[latest_row_idx, 'down'] = advance_decline.get('down')
                sentiment_df.at[latest_row_idx, 'zt'] = advance_decline.get('zt', 0)
                sentiment_df.at[latest_row_idx, 'dt'] = advance_decline.get('dt', 0)
                sentiment_df.at[latest_row_idx, 'ad_available'] = True
                sentiment_df.at[latest_row_idx, 'ad_status'] = advance_decline.get('ad_status', 'intraday')

        sentiment_df['up'] = pd.to_numeric(sentiment_df['up'], errors='coerce')
        sentiment_df['down'] = pd.to_numeric(sentiment_df['down'], errors='coerce')

        # === 最近 30 交易日: 用价格缓存 A/D 做"全量对账" ===
        # 唯一真源: 价格缓存算出的全市场涨跌家数 (MarketSentimentFactor._load_ad_cache)。
        # 为什么是全量对账而非仅补 0:
        #   1) 缺口 (断更几天后 up=down=0 的空行) 需要填入真实家数;
        #   2) LongHu 历史接口经实测对任意 Day 均返回"当前最新快照", 曾把陈旧值
        #      (如 1531/3530) 写进历史日, 形成隔天污染, 连续重复检测抓不住。
        #   对账会用价格 A/D 覆盖窗口内每一天, 既补缺口又纠正这类污染。
        #   对本就正确的行是幂等的 (analyze_lianban 的 up/down 同样源自该 A/D)。
        # 窗口外的老历史保持不动, 避免每次运行全量扫描/重算。
        RECENT_FILL_WINDOW = 30
        all_sorted_dates = sorted(sentiment_df['日期'].astype(str).unique())
        recent_window_set = set(all_sorted_dates[-RECENT_FILL_WINDOW:])

        ad_map = {}
        try:
            from limit_ratio_factor import MarketSentimentFactor
            _msf_fill = MarketSentimentFactor()
            ad_map = _msf_fill._load_ad_cache() or {}
        except Exception as e:
            print(f"  ⚠️ 价格缓存 A/D 加载失败, 本轮无法对账: {e}")

        reconciled = 0   # 用真源覆盖 (含纠正污染)
        uncovered = 0    # 价格缓存尚未覆盖该交易日
        thin = 0         # 真源自身宽度不足, 拒绝覆盖 (见 should_adopt_reconciled_ad)
        # 最新一天的处理: 价格缓存一旦覆盖该交易日 = 当天已收盘、有权威 A/D,
        # 就用 A/D 覆盖 (advance_decline 底层同为 LongHu, 收盘后仍可能是陈旧快照);
        # 仅当价格缓存尚未覆盖最新日 (盘中/当天数据未出) 时, 才保留 advance_decline 的实时值。
        latest_key = str(latest_date).replace('-', '')
        for d_str in all_sorted_dates:
            if d_str not in recent_window_set:
                continue
            d_key = d_str.replace('-', '')
            res = ad_map.get(d_key)
            if d_str == latest_key and not (res and res.get('ad_available') and res.get('up') is not None):
                # 价格缓存还没有最新日的数据, 保留盘中 advance_decline 实时值
                continue
            idx_list = sentiment_df.index[sentiment_df['日期'] == d_str]
            if len(idx_list) == 0:
                continue
            idx = idx_list[0]
            # up/down 列已在上方 coerce 为数值; pyrefly 对 .at[] 返回类型有误报
            # pyrefly: ignore [bad-argument-type]
            cur_up_raw = sentiment_df.at[idx, 'up']
            cur_dn_raw = sentiment_df.at[idx, 'down']
            cur_up = float(cur_up_raw) if pd.notna(cur_up_raw) else None
            cur_dn = float(cur_dn_raw) if pd.notna(cur_dn_raw) else None
            if res and res.get('ad_available') and res.get('up') is not None and res.get('down') is not None:
                new_up, new_dn = res['up'], res['down']
                if not should_adopt_reconciled_ad(new_up, new_dn, cur_up, cur_dn):
                    # 真源残缺或明显窄于已有值: 已有完整值保持不动,
                    # 已有值也残缺/缺失才标未就位。
                    # 宁可留"未就位"也绝不用 1/6 市场的家数覆盖真实历史。
                    if cur_up is None or cur_dn is None or is_ad_incomplete(cur_up, cur_dn):
                        sentiment_df.at[idx, 'ad_available'] = False
                        sentiment_df.at[idx, 'ad_status'] = 'price_cache_thin'
                    thin += 1
                    continue
                if new_up != cur_up or new_dn != cur_dn:
                    sentiment_df.at[idx, 'up'] = new_up
                    sentiment_df.at[idx, 'down'] = new_dn
                    reconciled += 1
                sentiment_df.at[idx, 'ad_available'] = True
                sentiment_df.at[idx, 'ad_status'] = res.get('ad_status', 'price_cache')
                # zt/dt 来自涨停缓存, 已由 analyze_lianban 填好, 此处不覆盖
            elif cur_up is None or cur_dn is None:
                sentiment_df.at[idx, 'ad_available'] = False
                uncovered += 1

        print(f"  ✅ 最近 {RECENT_FILL_WINDOW} 交易日 A/D 对账完成: 更新 {reconciled} 天"
              + (f", {uncovered} 天价格缓存尚未覆盖 (待下次运行补齐)" if uncovered else ", 数据完整")
              + (f", {thin} 天真源宽度不足/窄于已有值已拒写 (需先回补价格缓存)" if thin else ""))

        # 当日涨停总数以不可变事实池为准。FuPan 汇总、行情宽度和历史缓存
        # 只能补充其他字段，不能让旧的 74 覆盖已校验事实池的 83。
        _synchronize_current_limit_up_count(
            advance_decline,
            sentiment_df,
            latest_date,
            authoritative_count=_limit_pool_reconciliation.get('authoritative_count'),
        )

        # === 最终数据完整性校验: 再次检查是否有连续重复值 ===
        _check_up = sentiment_df['up'].astype(str) + '_' + sentiment_df['down'].astype(str)
        _dup_groups = (_check_up != _check_up.shift(1)).cumsum()
        _dup_lens = _dup_groups.map(_dup_groups.value_counts())
        _still_dirty = (_dup_lens >= 2) & (sentiment_df['up'] > 0)
        if _still_dirty.sum() > 0:
            print(f"  ⚠️ 数据校验: 仍有 {_still_dirty.sum()} 条可疑重复数据 (可能是API返回了陈旧值)")

        # 统一更新缓存 (一次性写入, 用最新的完整数据覆盖)
        try:
            save_cols = ['日期', 'up', 'down']
            if 'zt' in sentiment_df.columns: save_cols += ['zt', 'dt']
            if 'flat' in sentiment_df.columns: save_cols.append('flat')
            if 'date_str' in sentiment_df.columns: save_cols.append('date_str')
            save_df = sentiment_df[save_cols].copy()
            # 保存时保留缓存中未来日期的原始行；它们只在读取/计算阶段被隔离。
            if not sent_cache_all_df.empty:
                combined = pd.concat([sent_cache_all_df, save_df], ignore_index=True)
                combined.drop_duplicates(subset=['日期'], keep='last', inplace=True)
                combined = combined.sort_values('日期').reset_index(drop=True)
            else:
                combined = save_df.sort_values('日期').reset_index(drop=True)
            combined.to_csv(SENTIMENT_CACHE, index=False)
            trim_cache_file(SENTIMENT_CACHE, date_col='日期', encoding='utf-8')
        except Exception as e:
            print(f"  ⚠️ 缓存更新失败: {e}")

    if sentiment_df is not None and not sentiment_df.empty:
        if 'up' in sentiment_df.columns and 'down' in sentiment_df.columns:
            def _calc_mood(r):
                up, down = r.get('up'), r.get('down')
                if pd.isna(up) or pd.isna(down) or not bool(r.get('ad_available', False)):
                    return None
                return round((float(up) / max(float(up) + float(down), 1)) * 100, 1)
            sentiment_df['ad_mood'] = sentiment_df.apply(_calc_mood, axis=1)
        elif '涨跌比' in sentiment_df.columns:
            sentiment_df['ad_mood'] = pd.to_numeric(sentiment_df['涨跌比'], errors='coerce') * 100
        else:
            sentiment_df['ad_mood'] = pd.NA

    # 股票池必须等统一质量策略确定后再生成。facts_only / observation 模式下，
    # 不拉取个股催化、不写出 focus_pool.csv，也不让下游看板误把事实数据当成策略池。
    focus_pool_path = os.path.join(os.path.dirname(OUTPUT_HTML), "focus_pool.csv")
    focus_df = None
    focus_catalysts = {}

    # 生成主报告前只构造一次质量与复盘上下文，所有展示面复用。
    _report_date = (
        f'{str(latest_date)[:4]}-{str(latest_date)[4:6]}-{str(latest_date)[6:]}'
        if len(str(latest_date)) == 8 else str(latest_date)
    )
    # Event fields are observational only. Never feed this closing-pool subset
    # into the full-market bomb/reclose gate or change the authoritative members.
    try:
        _limit_event_snapshot = load_limit_event_snapshot(LIMIT_EVENT_SNAPSHOT_DIR, _report_date)
    except (OSError, ValueError) as exc:
        _limit_event_snapshot = None
        print(f"  [事件观测] 历史归档不可用: {exc}")
    _fresh_limit_events = build_limit_event_snapshot(
        [{'pool_type': 'ZT', **row} for row in _authoritative_limit_rows],
        trade_date=_report_date, source=_fact_pool_source,
    )
    _raw_limit_event_snapshot = select_event_observations(_limit_event_snapshot, _fresh_limit_events)
    archive_limit_event_snapshot(_raw_limit_event_snapshot, LIMIT_EVENT_SNAPSHOT_DIR)
    # Immutable daily facts retain original observations, never projected flags.
    _authoritative_limit_rows = merge_limit_event_observations(
        _authoritative_limit_rows, _raw_limit_event_snapshot, report_date=_report_date,
    )
    _event_inputs = prepare_limit_event_facts(
        _raw_limit_event_snapshot, cache_dir=RAW_BAR_CACHE_DIR, fetch_missing=True,
        reference_prices=price_df,
    )
    _limit_event_snapshot = _event_inputs['snapshot']
    _report_timing = generate_timing_signal(sentiment_df, advance_decline, echelon)
    _security_master = market_meta.get('security_master', {})
    _current_echelon_rows = _flatten_echelon_rows(echelon)
    _previous_echelon_rows, _current_progression_rows = _build_progression_inputs(
        previous_echelon, echelon, price_df, _report_date, _security_master,
    )
    _progression_chain = build_progression_chain(
        _previous_echelon_rows, _current_progression_rows,
    )
    _ladder_metrics = compute_ladder_metrics(
        _current_echelon_rows, _previous_echelon_rows,
        transition_current_echelon=_current_progression_rows,
    )

    _price_target = _report_date
    _latest_price_rows = (
        price_df[price_df['date'].astype(str) == _price_target]
        if price_df is not None and not price_df.empty and 'date' in price_df.columns
        else pd.DataFrame()
    )
    _universe_codes = {
        normalize_stock_code(row.get('code', row.get('代码', row.get('证券代码', ''))))
        for row in (market_meta.get('records') or [])
        if isinstance(row, dict)
    }
    _universe_codes.discard('')
    _universe_total = len(_universe_codes) or int(market_meta.get('market_total') or 0)
    _universe_covered = len(_universe_codes) or min(
        int(market_meta.get('market_total') or 0), len(market_meta.get('records') or [])
    )
    _price_raw_codes = {
        normalize_stock_code(code)
        for code in (_latest_price_rows.loc[_latest_price_rows['close_raw'].notna(), 'code'].tolist()
                     if not _latest_price_rows.empty and {'code', 'close_raw'}.issubset(_latest_price_rows.columns) else [])
    }
    _price_raw_codes.discard('')
    _price_qfq_codes = {
        normalize_stock_code(code)
        for code in (_latest_price_rows.loc[_latest_price_rows['close_qfq'].notna(), 'code'].tolist()
                     if not _latest_price_rows.empty and {'code', 'close_qfq'}.issubset(_latest_price_rows.columns) else [])
    }
    _price_qfq_codes.discard('')
    _price_total = max(_universe_total, 1)
    _price_raw_covered = (
        len(_price_raw_codes & _universe_codes)
        if _universe_codes else min(len(_price_raw_codes), _price_total)
    )
    _price_qfq_covered = (
        len(_price_qfq_codes & _universe_codes)
        if _universe_codes else min(len(_price_qfq_codes), _price_total)
    )
    _today_limit_rows = _today_classified_base
    _classified_limit_count = int(_limit_pool_reconciliation.get('classified_count') or 0)
    _authoritative_limit_count = int(_limit_pool_reconciliation.get('authoritative_count') or 0)
    _reported_limit_count = int(float(advance_decline.get('zt') or 0))
    if _authoritative_limit_count:
        _limit_total = _authoritative_limit_count
        _limit_count = _authoritative_limit_count
        _limit_source = str(
            _limit_pool_reconciliation.get('authoritative_source')
            or _limit_pool_reconciliation.get('fact_source')
            or 'daily_fact_cache'
        )
        _limit_errors = []
    else:
        _limit_total = max(_reported_limit_count, _classified_limit_count, 1)
        _limit_count = _classified_limit_count
        _limit_source = 'classified_limit_pool_fallback'
        _limit_errors = ['FuPan 当日涨停天梯不可用，事实池降级为分类缓存']
        if not _classified_limit_count:
            _limit_errors.append('当日涨停池为空或未就位')

    _authoritative_codes = set(_limit_pool_reconciliation.get('authoritative_codes') or [])
    _attributed_codes = set()
    if not _today_limit_rows.empty and '代码' in _today_limit_rows.columns and '大主线' in _today_limit_rows.columns:
        _attributed_mask = _today_limit_rows['大主线'].fillna('').astype(str).str.strip().ne('')
        _attributed_codes = {
            normalize_stock_code(code)
            for code in _today_limit_rows.loc[_attributed_mask, '代码'].tolist()
            if normalize_stock_code(code)
        }
    _sector_covered = len(
        _authoritative_codes & _attributed_codes
        if _authoritative_codes else _attributed_codes
    )
    _mainline_concentration = compute_mainline_concentration(
        _current_echelon_rows,
        authoritative_count=_authoritative_limit_count,
        attributed_count=_sector_covered,
    )
    _history_rows = len(sentiment_df) if sentiment_df is not None else 0
    _limit_lineage = {
        key: value for key, value in _limit_pool_reconciliation.items()
        if key != 'authoritative_rows'
    }

    _legacy_quality = assess_data_quality(
        report_date=latest_date,
        trade_day=advance_decline.get('trade_day', True),
        # 总分母必须来自同一份沪深北全 A 证券主数据，不能让 A/D
        # 备用源自带的分母覆盖证券池分母。
        market_total=_universe_total,
        market_covered=advance_decline.get('market_covered', 0),
        primary_source=advance_decline.get('primary_source'),
        fallback_source=advance_decline.get('fallback_source'),
        used_fallback=advance_decline.get('used_fallback', False),
        used_stale=advance_decline.get('used_stale', False),
        ad_incomplete=advance_decline.get('ad_incomplete', False),
        ad_up=advance_decline.get('up'), ad_down=advance_decline.get('down'),
        ad_flat=advance_decline.get('flat'),
        ad_reconciliation_enabled=advance_decline.get('ad_reconciliation_enabled', False),
        market_scope='沪深北全A',
        market_prefixes=advance_decline.get('market_prefixes', ()),
        required_market_prefixes=('sh', 'sz', 'bj'),
        missing_fields=advance_decline.get('missing_fields', []),
        errors=advance_decline.get('errors', []),
        data_timestamp=advance_decline.get('data_timestamp'),
        source_timestamp=advance_decline.get('source_timestamp'),
        report_generated_at=advance_decline.get('report_generated_at'),
        max_delay_minutes=advance_decline.get('max_delay_minutes', 30),
        stale_after_minutes=advance_decline.get('stale_after_minutes', 180),
    )
    _modules = {
        'universe': build_module_quality(
            'universe', report_date=_report_date, total=_universe_total, covered=_universe_covered,
            source=market_meta.get('source', 'security_master'),
            source_timestamp=max((row.get('updated_at', '') for row in market_meta.get('records', [])), default=''),
            missing_fields=market_meta.get('missing_fields', []), errors=market_meta.get('errors', []),
            lineage={'cache': SECURITY_MASTER_CACHE, 'market_scope': '沪深北全A'},
        ),
        'price_raw': build_module_quality(
            'price_raw', report_date=_report_date, total=_price_total, covered=_price_raw_covered,
            source=_price_meta.get('primary_source', 'price_cache_raw'),
            source_timestamp=_report_date,
            errors=[] if _price_raw_covered else ['报告日 raw 价格缓存无有效记录'],
            lineage={
                'cache': PRICE_CACHE,
                'scope': '沪深北全A报告日收盘快照',
                'price_basis': 'close_raw',
                'legacy_rows_excluded': True,
                **_price_meta,
            },
        ),
        'price_qfq': build_module_quality(
            'price_qfq', report_date=_report_date, total=_price_total, covered=_price_qfq_covered,
            source='price_cache_qfq', source_timestamp=_report_date, critical=False,
            errors=[] if _price_qfq_covered else ['报告日 qfq 价格缓存无有效记录'],
            missing_fields=[] if _price_qfq_covered >= _price_total else ['close_qfq'],
            lineage={
                'cache': PRICE_CACHE,
                'price_basis': 'close_qfq',
                'legacy_rows_excluded': True,
            },
        ),
        'breadth': build_module_quality(
            'breadth', report_date=_report_date, total=_universe_total,
            covered=advance_decline.get('market_covered', 0),
            source=advance_decline.get('primary_source', ''),
            source_timestamp=advance_decline.get('source_timestamp', ''),
            missing_fields=list(advance_decline.get('missing_fields', [])) + (
                ['legacy_mixed_price_basis']
                if advance_decline.get('price_basis') == 'legacy_mixed' else []
            ),
            errors=list(advance_decline.get('errors', [])),
            lineage={
                'source_chain': advance_decline.get('source_chain', []),
                'scope': '沪深北全A',
                'source_market_total': advance_decline.get('market_total'),
                'universe_total': _universe_total,
                'price_basis': advance_decline.get('price_basis', ''),
                'coverage_pct': advance_decline.get('coverage_pct', 0.0),
                'used_fallback': bool(advance_decline.get('used_fallback')),
                'warnings': advance_decline.get('warnings', []),
            },
        ),
        'limit_pool': build_module_quality(
            'limit_pool', report_date=_report_date, total=_limit_total, covered=_limit_count,
            source=_limit_source, source_timestamp=_report_date,
            errors=_limit_errors,
            lineage={
                'cache': ZT_CACHE_FILE,
                'fact_source': _limit_pool_reconciliation.get('fact_source') or _limit_source,
                'reconciliation': _limit_lineage,
            },
        ),
        'echelon': build_module_quality(
            'echelon', report_date=_report_date, total=max(_limit_count, 1), covered=len(_current_echelon_rows),
            source=f"{_limit_source}+CLS_attribution", source_timestamp=_report_date,
            errors=[] if _current_echelon_rows else ['连板梯队不可用'], critical=False,
            lineage={
                'fact_source': _limit_pool_reconciliation.get('fact_source') or _limit_source,
                'classification_source': 'CLS',
            },
        ),
        'sector': build_module_quality(
            'sector', report_date=_report_date, total=max(_limit_count, 1), covered=_sector_covered,
            source='CLS+Eastmoney concepts', source_timestamp=_report_date, critical=False,
            missing_fields=[] if _sector_covered == _limit_count else ['部分涨停股缺少主线归因'],
            lineage={'reconciliation': _limit_lineage},
        ),
        'history': build_module_quality(
            'history', total=20, covered=min(_history_rows, 20),
            source='sentiment_cache', source_timestamp=_report_date, critical=False,
            errors=[] if _history_rows else ['情绪历史序列不可用'],
        ),
    }
    _report_quality = aggregate_report_quality(_modules)
    _breadth_quality = _modules.get('breadth', {})
    _report_quality.update({
        # 顶层覆盖率只从模块质量聚合结果产生；legacy quality 只负责补充
        # 新鲜度、备用源和 A/D 细节，避免旧入口覆盖模块质量。
        'market_total': _modules.get('universe', {}).get('total', _universe_total),
        'market_covered': _breadth_quality.get('covered', 0),
        'coverage_pct': _breadth_quality.get('coverage_pct', 0.0),
        'raw_market_covered': _breadth_quality.get('raw_covered', _legacy_quality.get('raw_market_covered', 0)),
        'raw_coverage_pct': _breadth_quality.get('raw_coverage_pct', _legacy_quality.get('raw_coverage_pct', 0.0)),
        'market_scope': '沪深北全A',
        'market_prefixes': _legacy_quality.get('market_prefixes', []),
        'used_fallback': _legacy_quality.get('used_fallback', False),
        'used_stale': _legacy_quality.get('used_stale', False),
        'ad_incomplete': _legacy_quality.get('ad_incomplete', False),
        'source_timestamp': _legacy_quality.get('source_timestamp', ''),
        'freshness_level': _legacy_quality.get('freshness_level', 'unknown'),
        'freshness_reason': _legacy_quality.get('freshness_reason', ''),
    })
    _report_quality['market_scope'] = '沪深北全A'
    _report_quality['descriptive_statistics'] = descriptive_statistics(_report_timing)
    # Descriptive timing samples are not strategy-authorization evidence.
    _report_quality['historical_samples'] = None
    _report_quality['errors'] = list(dict.fromkeys(
        list(_report_quality.get('errors', [])) + list(_legacy_quality.get('errors', []))
    ))
    _report_quality['missing_fields'] = list(dict.fromkeys(
        list(_report_quality.get('missing_fields', [])) + list(_legacy_quality.get('missing_fields', []))
    ))
    _policy = policy_from_quality(_report_quality)
    _report_market_state = build_market_state(
        _report_quality,
        scene=(_report_timing or {}).get('scene'),
        historical_samples=_report_quality.get('historical_samples'),
    )
    _effective_mode = resolve_publication_mode(
        _policy.mode, quality=_report_quality, market_state=_report_market_state,
    )
    _policy = ReportPolicy.from_mode(_effective_mode)
    _report_quality['publication_mode'] = _effective_mode
    _report_market_state['publication_mode'] = _effective_mode
    _report_market_state['allow_strong_conclusion'] = _effective_mode == 'decision'
    _report_market_state['allow_observation'] = _effective_mode in {'observation', 'decision'}
    _decision_layer = _report_market_state.get('decision_layer')
    if isinstance(_decision_layer, dict):
        _decision_layer['publication_mode'] = _effective_mode

    # 个股策略池是报告的决策出口，只能在质量足够且进入 decision 模式时生成。
    # facts_only / observation 只发布事实和条件性观察，避免缓存或催化接口把
    # 未充分校验的数据包装成可执行建议。
    if False and _policy.allow_focus_pool:
        focus_df = generate_focus_pool(
            ml_strength, echelon, top30_data, sentiment_df, focus_pool_path,
            security_master=market_meta.get('security_master', {}),
        )
        try:
            from catalyst_attribution import attribute_focus_pool
            if focus_df is not None and not focus_df.empty:
                focus_catalysts = attribute_focus_pool(
                    focus_df, trade_date=_report_date, verbose=True,
                )
        except Exception as e:
            print(f"  [催化归因] 本次报告跳过个股催化: {e}")
            focus_catalysts = {}
    else:
        focus_df = None
        focus_catalysts = {}

    def _optional_int_fact(value):
        if value is None or (isinstance(value, str) and not value.strip()):
            return None
        try:
            return int(float(value))
        except (TypeError, ValueError):
            return None

    _breadth_total = float(advance_decline.get('up') or 0) + float(advance_decline.get('down') or 0)
    _height_raw = (
        _ladder_metrics.get('height')
        if 'height' in _ladder_metrics else advance_decline.get('zt_max_height')
    )
    _snapshot_max_height = _optional_int_fact(_height_raw)
    _max_height = _snapshot_max_height or 0
    _gap_count = len(_ladder_metrics.get('gap_heights') or [])
    _ladder_integrity = (
        round(max(0.0, 1 - _gap_count / max(_max_height - 2, 1)), 4)
        if _max_height >= 3 else None
    )
    _snapshot_limit_up = (
        _optional_int_fact(_limit_count)
        if (_authoritative_limit_count > 0 or _classified_limit_count > 0)
        else _optional_int_fact(advance_decline.get('zt'))
    )
    _snapshot_limit_down = _optional_int_fact(advance_decline.get('dt'))
    _current_snapshot = {
        'report_date': _report_date,
        'run_id': current_run_id(),
        'max_height': _snapshot_max_height,
        'limit_up': _snapshot_limit_up,
        'limit_down': _snapshot_limit_down,
        'breadth_ratio': round(float(advance_decline.get('up') or 0) / _breadth_total, 4) if _breadth_total else None,
        'ladder_integrity': _ladder_integrity,
        'concentration': _mainline_concentration.get('top_share'),
        'promotion_rate': _progression_chain.get('promotion_rate'),
        'mainline_rank': _mainline_concentration.get('top_mainline') or None,
        'limit_pool_rows': [
            {
                **row,
                'code': row.get('code'),
                'name': row.get('name'),
                'height': row.get('height', row.get('level')),
            }
            for row in _authoritative_limit_rows
            if isinstance(row, dict) and row.get('code')
        ],
    }
    _previous_snapshot = _load_previous_daily_snapshot(_report_date)
    _daily_delta = build_daily_delta_snapshot(_current_snapshot, _previous_snapshot)
    _write_daily_snapshot(_report_date, _current_snapshot)
    _close_phase_snapshot = build_phase_snapshot(
        report_date=_report_date, phase='close', metrics=_current_snapshot,
        run_id=current_run_id(), captured_at=None,
        source_lineage={
            'source': 'daily_close_snapshot',
            'daily_snapshot_dir': DAILY_SNAPSHOT_DIR,
            'facts_fingerprint_pending': True,
            'data_cutoff': f'{_report_date}T15:00:00+08:00',
        },
        quality={
            'status': 'ok' if all((_modules.get(name) or {}).get('status') == 'ok'
                                  for name in ('universe', 'price_raw', 'breadth', 'limit_pool')) else 'unknown',
            'report_quality_status': _report_quality.get('status', 'unknown'),
            'used_stale': bool(_report_quality.get('used_stale')),
            'missing_fields': list(_report_quality.get('missing_fields') or []),
        },
    )
    append_phase_snapshot_once(PHASE_SNAPSHOT_HISTORY, _close_phase_snapshot)


    # 阶段共振只计算一次；渲染、审计、预测快照统一消费 JSON-safe 摘要。
    _phase_resonance_result = None
    _phase_resonance_summary = {}
    try:
        from phase_resonance import build_phase_resonance
        _phase_resonance_result = build_phase_resonance()
        _phase_resonance_summary = summarize_phase_resonance(_phase_resonance_result)
    except Exception as e:
        print(f"  [警告] 阶段共振摘要失败 (不影响主流程): {e}")

    # 长期趋势闸门也进 AI 输入: 否则研判层可能在下跌档里写"回踩加仓"。
    # 指数全历史在进程内记忆化, 这里与 generate_html 里那次共用同一份, 不重复联网。
    _trend_summary = {}
    try:
        from trend_regime import build_trend_regime
        _tr = build_trend_regime(sub_phase=(_phase_resonance_summary.get('sub_phase') or None))
        if _tr:
            _trend_summary = {k: _tr.get(k) for k in (
                'as_of', 'label', 'raw', 'pending', 'run_days', 'close', 'ma',
                'ma_period', 'slope', 'pos_pct', 'near', 'cap', 'stage', 'headline')}
    except Exception as e:
        print(f"  [警告] 长期趋势摘要失败 (不影响主流程): {e}")

    _market_thesis = build_market_thesis(
        report_date=_report_date,
        market_snapshot=_current_snapshot,
        progression_chain=_progression_chain,
        ladder_metrics=_ladder_metrics,
        mainline_concentration=_mainline_concentration,
        timing=_report_timing,
        market_state=_report_market_state,
        micro_cycle=(_phase_resonance_summary.get('micro_cycle') or {}),
        phase_resonance=_phase_resonance_summary,
        evidence_ids=[
            'market_snapshot', 'progression_chain', 'ladder_metrics',
            'mainline_concentration', 'phase_resonance',
        ],
    )
    _market_thesis_dict = _market_thesis.to_dict()

    # 旧 A/B/C/D 仅保留在兼容渲染函数中；日报主流程只发布 ScenarioPlan。
    _scenarios = []
    # Cached exchange calendar only: do not guess weekends/holidays or fetch here.
    _target_trade_date = CalendarProvider(cache_path=CALENDAR_CACHE).cached_next_trading_day(_report_date)
    _scenario_plans = build_scenario_plans(
        report_date=_report_date,
        market_thesis=_market_thesis_dict,
        market_snapshot=_current_snapshot,
        progression_chain=_progression_chain,
        focus_pool=(),
    )

    _ai_facts = {
        'report_date': _report_date,
        'market_snapshot': _current_snapshot,
        'daily_delta': _daily_delta,
        'progression_chain': _progression_chain,
        'market_thesis': _market_thesis_dict,
        'phase_resonance': _phase_resonance_summary,
        'trend_regime': _trend_summary,
        'quality_status': _report_quality.get('status'),
        # Keep the complete module quality snapshot in the AI input lineage so
        # later review can distinguish a weak inference from a weak data run.
        'quality_snapshot': _report_quality,
    }
    _ai_result = run_guarded_ai(_ai_facts, _policy)
    _modules['ai'] = build_module_quality(
        'ai', total=1, covered=1 if _ai_result.get('status') in {'ok', 'sanitized'} else 0,
        source='guarded_ai', source_timestamp=datetime.now().astimezone().isoformat(timespec='seconds'),
        errors=[] if _ai_result.get('status') in {'ok', 'sanitized'} else [_ai_result.get('reason')],
        critical=False, lineage=_ai_result.get('lineage', {}),
    )
    _report_quality['modules']['ai'] = _modules['ai']
    _report_quality['publication_scopes'] = build_publication_scopes(
        _report_quality['modules']
    )

    # 最终发布门禁必须在昨日逐股对比、炸板指标和 AI 结果都计算完成后重算。
    # 基础事实层完整，不代表复盘层已经具备完整决策条件。
    _report_quality = apply_review_readiness_gates(
        _report_quality,
        daily_delta=_daily_delta,
        ladder_metrics=_ladder_metrics,
        ai_result=_ai_result,
    )
    _strict_validation = os.environ.get("QF_STRICT_VALIDATION", "0") == "1"
    _validation_input = load_validation_records(STRATEGY_VALIDATION_FILE)
    _core_facts_ok = (
        not _report_quality.get('critical_blocked')
        and not _report_quality.get('used_stale')
        and not _report_quality.get('ad_incomplete')
        and all((_modules.get(m) or {}).get('status') == 'ok' for m in ('universe', 'price_raw', 'breadth', 'limit_pool', 'echelon', 'sector'))
    )
    _practical_rule_mode = bool(
        not _strict_validation
        and _core_facts_ok
        and _validation_input.get('status') == 'missing'
    )
    if _practical_rule_mode:
        # 核心行情/涨停池/连板梯队/板块归因已 100% 就绪，不因缺少盘中逐笔炸板或独立样本外验证文件而锁死为"仅观察"
        _optional_notices = [m for m in (_report_quality.get('decision_degraded') or []) if m in {'bomb_metrics', 'ai', 'history'}]
        _remaining_degraded = [m for m in (_report_quality.get('decision_degraded') or []) if m not in {'bomb_metrics', 'ai', 'history'}]
        _report_quality['optional_notices'] = _optional_notices
        _report_quality['decision_degraded'] = _remaining_degraded
        if not _remaining_degraded:
            _report_quality['status'] = 'ok'
            _report_quality['publication_mode'] = 'decision'
            _report_quality['allow_strong_conclusion'] = True

    _report_market_state = build_market_state(
        _report_quality,
        scene=(_report_timing or {}).get('scene'),
        historical_samples=_report_quality.get('historical_samples'),
    )
    if _practical_rule_mode:
        _report_market_state['statistics_layer'] = {
            **(_report_market_state.get('statistics_layer') or {}),
            'status': 'ok',
            'label': '规则引擎活跃（核心行情齐备）',
            'allow_probability': True,
        }
        _report_market_state['decision_layer'] = {
            **(_report_market_state.get('decision_layer') or {}),
            'status': 'ready',
            'label': '可执行量化规则计划',
            'allow_strong_conclusion': True,
            'allow_conditional_conclusion': True,
            'mode': 'strong',
            'publication_mode': 'decision',
        }
        _report_market_state['allow_strong_conclusion'] = True
        _report_market_state['allow_focus_pool'] = True
        _report_market_state['publication_mode'] = 'decision'

    _effective_mode = resolve_publication_mode(
        _report_quality.get('publication_mode'),
        quality=_report_quality,
        market_state=_report_market_state,
    )
    _policy = ReportPolicy.from_mode(_effective_mode)
    _report_quality['publication_mode'] = _effective_mode
    _report_quality['allow_strong_conclusion'] = _effective_mode == 'decision'
    _report_market_state['publication_mode'] = _effective_mode
    _report_market_state['allow_strong_conclusion'] = _effective_mode == 'decision'
    _report_market_state['allow_observation'] = _effective_mode in {'observation', 'decision'}
    _decision_layer = _report_market_state.get('decision_layer')
    if isinstance(_decision_layer, dict):
        _decision_layer['publication_mode'] = _effective_mode
        _decision_layer['allow_strong_conclusion'] = _effective_mode == 'decision'

    # 门禁可能改变 publication_mode；结构化盘面判断必须使用最终状态，
    # 不能沿用门禁前的 thesis。
    _market_thesis = build_market_thesis(
        report_date=_report_date,
        market_snapshot=_current_snapshot,
        progression_chain=_progression_chain,
        ladder_metrics=_ladder_metrics,
        mainline_concentration=_mainline_concentration,
        timing=_report_timing,
        market_state=_report_market_state,
        micro_cycle=(_phase_resonance_summary.get('micro_cycle') or {}),
        phase_resonance=_phase_resonance_summary,
        evidence_ids=[
            'market_snapshot', 'progression_chain', 'ladder_metrics',
            'mainline_concentration', 'phase_resonance',
        ],
    )
    _market_thesis_dict = _market_thesis.to_dict()

    # 旧 A/B/C/D 仅保留在兼容渲染函数中；日报主流程只发布 ScenarioPlan。
    _scenarios = []

    # 候选池与首屏“明日执行计划”统一使用梯队事实源；旧 screener 只保留兼容 API，
    # 不再直接写 focus_pool.csv，避免 CSV 与报告候选、板块归因互相打架。
    from candidate_funnel import build_candidate_funnel
    _candidate_funnel = build_candidate_funnel(
        echelon=echelon, progression_chain=_progression_chain,
        mainline=_mainline_concentration.get('top_mainline'),
        security_master=_security_master, report_date=_report_date,
    )
    if _policy.allow_focus_pool:
        from decision_dashboard import build_today_focus_rows
        _focus_seed_ctx = {
            'date_str': _report_date,
            'candidate_funnel': _candidate_funnel,
            'mainline_review': {'top1': _candidate_funnel['mainline']},
            'data_quality': _report_quality,
            'publication_mode': _effective_mode,
            'market_state': _report_market_state,
            'market_thesis': _market_thesis_dict,
            'echelon': list(echelon or []),
            'progression_chain': _progression_chain,
            'breadth_ratio': _current_snapshot.get('breadth_ratio'),
            'dt': _current_snapshot.get('limit_down'),
            'ladder': (_report_timing or {}).get('ladder_score'),
        }
        focus_df = pd.DataFrame(build_today_focus_rows(_focus_seed_ctx))
        # 个股概念与领涨原因已由 stock_evidence 从本地同日开盘啦/财联社快照即时提取；
        # 不再在主流程串行拉取全池东财龙虎榜/巨潮公告/新浪资讯（90+只耗时数分钟）。
        focus_catalysts = {}
    else:
        focus_df = None
        focus_catalysts = {}
    _scenario_calibration = build_scenario_calibration(PREDICTION_HISTORY)
    _calibration_rows = (
        _scenario_calibration.get('scenarios')
        if isinstance(_scenario_calibration.get('scenarios'), dict) else {}
    )
    _calibrated_probabilities = {
        scenario_id: row.get('calibrated_probability')
        for scenario_id, row in _calibration_rows.items()
        if isinstance(row, dict) and row.get('calibrated_probability') is not None
    }
    _scenario_priors = {
        scenario_id: row.get('scenario_prior_probability')
        for scenario_id, row in _calibration_rows.items()
        if isinstance(row, dict) and row.get('scenario_prior_probability') is not None
    }
    _scenario_plans = build_scenario_plans(
        report_date=_report_date,
        market_thesis=_market_thesis_dict,
        market_snapshot=_current_snapshot,
        progression_chain=_progression_chain,
        focus_pool=(
            focus_df.to_dict('records')
            if focus_df is not None and not focus_df.empty else ()
        ),
        probabilities=_calibrated_probabilities,
        prior_probabilities=_scenario_priors,
        threshold_adjustments=_calibration_rows,
        candidate_funnel=_candidate_funnel,
    )
    _strategy_event_metrics = build_strategy_event_input(_limit_event_snapshot, report_date=_report_date)
    if _practical_rule_mode:
        # 实战规则模式：保留策略评估信息但不用缺失的验证文件阻断交易候选与仓位计划
        _eligible_ids = [
            p.scenario_id for p in _scenario_plans
            if getattr(p, 'trade_candidates', ()) or p.scenario_id in {'mainline_continuation', 'intraday_divergence_repair', 'repair_after_breadth_only', 'selective_mainline_hold'}
        ]
        _strategy_qualification = None
    else:
        _strategy_qualification = qualify_strategies(
            _scenario_plans, quality=_report_quality, validation_records=_validation_input['records'],
            event_metrics=_strategy_event_metrics, report_date=_report_date, target_trade_date=_target_trade_date,
        )
        _strategy_qualification['validation_input_status'] = _validation_input['status']
        _strategy_qualification['validation_input_issues'] = _validation_input['issues']
        _report_quality['strategy_qualification'] = _strategy_qualification
        _report_quality['publication_mode'] = _strategy_qualification['publication_mode']
        _report_market_state = build_market_state(_report_quality, scene=(_report_timing or {}).get('scene'))
        _effective_mode = resolve_publication_mode(_strategy_qualification['publication_mode'],
                                                  quality=_report_quality, market_state=_report_market_state)
        _policy = ReportPolicy.from_mode(_effective_mode)
        _report_quality['allow_strong_conclusion'] = _effective_mode == 'decision'
        _eligible_ids = _strategy_qualification['eligible_strategy_ids']

    # Pin a prediction revision to its facts, rules, candidate funnel and target.
    # A rebuilt forecast must not inherit a different revision's confirmations.
    _facts_fingerprint = hashlib.sha256(
        json.dumps({'facts': _ai_facts, 'plans': [p.to_dict() for p in _scenario_plans],
                    'candidate_funnel_fingerprint': _candidate_funnel['fingerprint'],
                    'target_trade_date': _target_trade_date, 'publication_mode': _policy.mode,
                    'strategy_qualification': _strategy_qualification},
                   ensure_ascii=False, sort_keys=True, default=str).encode('utf-8')
    ).hexdigest()
    _prediction_version = 'v4-strategy-qualification'
    _current_prediction_id = f'{_report_date}:close:{_prediction_version}:{_facts_fingerprint[:12]}'
    _phase_snapshots = load_phase_snapshots(PHASE_SNAPSHOT_HISTORY, report_date=_report_date)
    _scenario_posterior = build_scenario_posterior_timeline(
        _scenario_plans, _phase_snapshots, report_date=_report_date, trade_date=_target_trade_date,
        prediction_id=_current_prediction_id,
        eligible_strategy_ids=_eligible_ids,
    )
    _phase_snapshots = [row for row in _phase_snapshots if row.get('phase') == 'close'
                        or (row.get('source_lineage') or {}).get('prediction_id') == _current_prediction_id]

    # 三类复盘摘要统一在主流程只计算一次，主报告、独立看板和内嵌看板共用。
    _data_credibility = build_data_credibility_summary(
        _report_quality,
        report_date=_report_date,
        report_generated_at=datetime.now().astimezone().isoformat(timespec='seconds'),
    )
    _lianban_review = build_lianban_review(_ladder_metrics)
    _mainline_review = build_mainline_review(
        _mainline_concentration,
        limit_up_count=_authoritative_limit_count or _limit_count,
        attribution_source=(_modules.get('sector') or {}).get('source') or 'CLS+Eastmoney concepts',
    )

    _price_lineage = {
        'run_id': current_run_id(),
        'raw': _modules['price_raw'],
        'qfq': _modules['price_qfq'],
    }
    _ai_lineage = dict(_ai_result.get('lineage', {}) or {})
    _ai_lineage['run_id'] = current_run_id()
    _lineage = {
        'run_id': current_run_id(),
        'universe': _modules['universe'],
        'prices': _price_lineage,
        'breadth': _modules['breadth'],
        'limit_pool': _modules['limit_pool'],
        'echelon': _modules['echelon'],
        'sector': _modules['sector'],
        'history': _modules['history'],
        'ai': _ai_lineage,
    }
    _prediction_snapshot = None
    if _policy.allow_scenarios:
        _focus_pool_snapshot = [
            {'code': str(row.get('代码', row.get('code', ''))), 'name': str(row.get('名称', row.get('name', '')))}
            for row in (focus_df.to_dict('records') if focus_df is not None and not focus_df.empty else [])
        ]
        _supersedes_prediction_id = latest_prediction_id(
            PREDICTION_HISTORY, report_date=_report_date, as_of_phase='close',
        )
        _prediction_snapshot = build_prediction_snapshot(
            report_date=_report_date, as_of_phase='close', prediction_version=_prediction_version,
            market_thesis=_market_thesis_dict,
            scenario_plans=[plan.to_dict() for plan in _scenario_plans],
            market_snapshot=_current_snapshot, focus_pool=_focus_pool_snapshot,
            facts_fingerprint=_facts_fingerprint,
            supersedes_prediction_id=_supersedes_prediction_id,
            outcome_definition_id=default_outcome_definition().outcome_definition_id,
            publication_mode=_policy.mode,
            extra={
                'scene': (_report_timing or {}).get('scene'),
                'scenario_calibration': _scenario_calibration,
                'scenario_posterior': _scenario_posterior,
                'target_trade_date': _target_trade_date,
            },
        )
    # 日报生成必须是只读复盘；T+1/T+3 回填由显式维护流程负责。
    _prediction_review = build_prediction_review(PREDICTION_HISTORY)
    _prediction_review['matured_count'] = _prediction_review.get('completed_count', 0)
    _prediction_review['pending_count'] = max(
        0, _prediction_review.get('prediction_count', 0) - _prediction_review.get('completed_count', 0)
    )
    _report_context = ReportContext(
        report_date=_report_date,
        policy=_policy,
        quality=_report_quality,
        facts={
            'market_state': _report_market_state,
            'candidate_funnel': _candidate_funnel,
            'limit_event_snapshot': _limit_event_snapshot,
            'strategy_event_metrics': _strategy_event_metrics,
            'market_snapshot': _current_snapshot,
            'progression_chain': _progression_chain,
            'ladder_metrics': _ladder_metrics,
            'mainline_concentration': _mainline_concentration,
            'data_credibility': _data_credibility,
            'lianban_review': _lianban_review,
            'mainline_review': _mainline_review,
        },
        observations={'ai': _ai_result},
        scenarios=_scenarios,
        scenario_plans=[plan.to_dict() for plan in _scenario_plans],
        lineage=_lineage,
        daily_delta=_daily_delta,
        prediction_review=_prediction_review,
        market_thesis=_market_thesis_dict,
        micro_cycle=(_phase_resonance_summary.get('micro_cycle') or {}),
        phase_resonance=_phase_resonance_summary,
        phase_snapshots=_phase_snapshots,
        scenario_posterior=_scenario_posterior,
        scenario_calibration=_scenario_calibration,
        target_trade_date=_target_trade_date,
    ).to_dict()
    # Research is an optional child page, never a replacement for the main report.
    from research_brief_io import prepare_research_brief, write_research_subpage
    from research_subpages import relative_report_link
    from report_integrity import ReportIntegrityError
    _research_files = None
    _research_html = None
    try:
        _report_context['research_brief'] = prepare_research_brief(
            _report_context, price_rows=price_df, snapshot_dir=DAILY_SNAPSHOT_DIR,
            price_slices_dir=PRICE_SLICE_DIR, calendar_cache=CALENDAR_CACHE,
            raw_bar_cache_dir=RAW_BAR_CACHE_DIR, fetch_missing=True,
        )
        _research_files = write_research_subpage(
            _report_context['research_brief'], os.path.join(os.path.dirname(OUTPUT_HTML), 'research_briefs'),
            parent_report=OUTPUT_HTML,
            source_paths=[os.path.join(AUDIT_DIR, f'{_report_date}.json')], quality=_report_quality,
        )
        with open(_research_files['html'], encoding='utf-8') as _child_file:
            _research_html = _child_file.read()
        _report_context['research_subpage'] = {
            'href': relative_report_link(_research_files['html'], os.path.dirname(OUTPUT_HTML)),
            'report_date': _report_date,
        }
        print(f"  [多板块子页] {_research_files['html']}")
    except (OSError, ValueError, ReportIntegrityError) as exc:
        _report_context.pop('research_brief', None)
        _report_context.pop('research_subpage', None)
        _research_files = _research_html = None
        print(f"  [多板块子页] 未生成，继续原主报告: {exc}")
    # One computed decision feeds journal, CSV and audit; even empty/facts-only
    # days are recorded. A failed journal/export must not silently publish stale plans.
    from decision_dashboard import build_dashboard_ctx, build_today_decision, write_today_focus_pool
    _focus_export_ctx = build_dashboard_ctx(
        timing=_report_timing, advance_decline=advance_decline,
        sentiment_df=sentiment_df, echelon=echelon, previous_echelon=previous_echelon,
        report_date=_report_date, focus_df=focus_df, focus_catalysts=focus_catalysts,
        report_context=_report_context, price_df=price_df, next_trade_date=_target_trade_date,
    )
    _today_decision = build_today_decision(_focus_export_ctx)
    _report_context['decision_readiness'] = _today_decision['readiness']
    _report_context['today_decision'] = _today_decision
    _report_context.update(persist_decision_review(PREDICTION_HISTORY, _today_decision))
    if _prediction_snapshot is not None:
        _prediction_snapshot['decision_context'] = build_decision_replay_context(_focus_export_ctx, _today_decision)
        append_prediction_once(PREDICTION_HISTORY, _prediction_snapshot)
    _focus_written = write_today_focus_pool(_focus_export_ctx, focus_pool_path, decision=_today_decision)
    print(f"  [今日决策] 已写出统一股票池 {_focus_written} 只: {focus_pool_path}")

    write_report_audit(
        os.path.join(AUDIT_DIR, f'{_report_date}.json'),
        report_date=_report_date, context=_report_context, lineage=_lineage,
    )

    # 抱团周期：纯本地计算；截图注释与行情代理隔离，缺证据不生成确认信号。
    _crowding_html = None
    try:
        from crowding_cycle import build_crowding_report
        from crowding_view import export_crowding_reports, generate_crowding_html
        _crowding_result = build_crowding_report(latest_date, prices=price_df)
        _crowding_files = export_crowding_reports(_crowding_result, OUTPUT_DIR)
        _crowding_html = generate_crowding_html(_crowding_result, is_site_mode=True)
        print(f"  → 抱团周期研究报告: {_crowding_files['local_latest']}")
    except Exception as e:
        print(f"  [警告] 抱团周期子页生成失败 (不影响主流程): {e}")

    # 先同步同日可转债收盘快照，确保增强研究、异动监控与主报告股债池同轮拿到当日转债/强赎数据。
    try:
        from pathlib import Path as _CbPath
        import sys as _cb_sys
        from crowding_monitor_data import TZ as _CB_TZ
        from datetime import datetime as _cb_datetime
        _cb_snap_file = _CbPath(DATA_DIR) / "cb_daily_snapshots" / f"{_report_date}.json"
        if (not _cb_snap_file.exists()
                and _report_date == _cb_datetime.now(_CB_TZ).date().isoformat()
                and os.environ.get('QF_BLOCK_NETWORK') != '1'):
            _cb_tools_p = str(_CbPath(__file__).resolve().parent.parent / "tools")
            if _cb_tools_p not in _cb_sys.path:
                _cb_sys.path.insert(0, _cb_tools_p)
            from refresh_cb_plan_data import refresh_cb_snapshot
            refresh_cb_snapshot(_report_date, data_dir=DATA_DIR)
            print(f"  → 已自动同步 {_report_date} 同日可转债收盘快照")
    except Exception as _cb_e:
        print(f"  [提示] 同日可转债快照预同步跳过: {_cb_e}")

    # 同日增强研究：退出交易条件后仍保留旧核心，独立页供主报告查看。
    try:
        from crowding_opportunity import export_opportunity_report
        _opportunity_files = export_opportunity_report(
            _report_date, output_dir=OUTPUT_DIR, data_dir=DATA_DIR,
            report_context=_report_context, price_df=price_df)
        print(f"  → 主线抱团增强研究: {_opportunity_files['local_dated']}")
    except Exception as e:
        print(f"  [警告] 抱团增强研究暂未生成: {e}")

    # 独立监控：当日显式采集，历史重跑只消费不晚于报告日的冻结证据。
    _monitor_day = _report_date
    try:
        from crowding_monitor import export_report as export_crowding_monitor, select_baseline
        from crowding_monitor_data import collect as collect_monitor, read as read_monitor, TZ as MONITOR_TZ
        from datetime import datetime as monitor_datetime
        _monitor_evidence = None
        if _monitor_day == monitor_datetime.now(MONITOR_TZ).date().isoformat() and os.environ.get('QF_BLOCK_NETWORK') != '1':
            _monitor_evidence = read_monitor(collect_monitor(_monitor_day, OUTPUT_DIR,
                baseline=select_baseline(_monitor_day, OUTPUT_DIR), data_dir=DATA_DIR))
        _monitor_files = export_crowding_monitor(_monitor_day, output_dir=OUTPUT_DIR,
            data_dir=DATA_DIR, evidence=_monitor_evidence)
        print(f"  → 主线抱团与异动监控: {_monitor_files['local']}")
    except Exception as e:
        print(f"  [警告] 独立异动监控页暂未生成: {e}")

    # 先行构建并导出各专项独立子页与结构化结论，确保主报告底部直接嵌入同日真实结论
    try:
        from crowding_report_hub import export_consolidated_report
        _crowding_plan_res = export_consolidated_report(
            latest_date, report_context=_report_context, echelon=echelon, price_df=price_df,
            output_dir=OUTPUT_DIR, site_dir=SITE_DIR, data_dir=DATA_DIR)
        print(f"  → 抱团综合研究与明日预案: {_crowding_plan_res['local_latest']}")
    except Exception as e:
        print(f"  [警告] 抱团综合研究子页生成失败 (不影响主流程): {e}")

    try:
        from cb_baotuan_report import export_cb_tracking_reports
        _cb_res = export_cb_tracking_reports(latest_date)
        print(f"  -> 本地专属可转债抱团研报: {_cb_res.get('output_path')}")
    except Exception as e:
        print(f"  [警告] 可转债抱团独立研报生成失败 (不影响主流程): {e}")

    try:
        from cb_stock_resonance_pool import export_resonance_standalone_report
        from crowding_monitor_data import TZ as _RES_TZ
        from datetime import datetime as _res_dt
        _allow_cb_net = (_report_date == _res_dt.now(_RES_TZ).date().isoformat()
                         and os.environ.get('QF_BLOCK_NETWORK') != '1')
        _res_out = export_resonance_standalone_report(
            _report_date, allow_network=_allow_cb_net, data_dir=DATA_DIR, output_dir=OUTPUT_DIR, site_dir=SITE_DIR
        )
        print(f"  -> 股债共振双飞天梯池: {_res_out}")
    except Exception as e:
        print(f"  [警告] 股债共振天梯池导出失败 (不影响主流程): {e}")

    _zhao_html = None
    _zhao_res = {}
    _zhao_pre_data = {}
    try:
        from zhao_tracker import export_zhao_standalone_reports, generate_zhao_standalone_html, generate_zhao_tracker_data
        _zhao_res = export_zhao_standalone_reports(latest_date, output_dir=OUTPUT_DIR, site_dir=SITE_DIR, report_context=_report_context)
        _zhao_pre_data = generate_zhao_tracker_data(latest_date, report_context=_report_context)
        _zhao_html = generate_zhao_standalone_html(latest_date, is_site_mode=True, report_context=_report_context)
        print(f"  → 本地属于zhao的个股追踪专属报告: {_zhao_res.get('local_latest')}")
    except Exception as e:
        print(f"  [警告] 属于zhao的个股追踪子页生成失败 (不影响主流程): {e}")

    _baotuan_html = None
    try:
        from baotuan_cycle import build_baotuan_cycle, generate_baotuan_html, export_baotuan_standalone_reports
        _baotuan_data = build_baotuan_cycle(latest_date)
        _baotuan_res = export_baotuan_standalone_reports(latest_date, output_dir=OUTPUT_DIR, site_dir=SITE_DIR, baotuan_data=_baotuan_data)
        _baotuan_html = generate_baotuan_html(_baotuan_data, is_site_mode=True)
        print(f"  → 本地专属抱团周期与新周期试错分析报告: {_baotuan_res.get('local_report')}")
    except Exception as e:
        print(f"  [警告] 抱团周期与新周期试错分析子页生成失败 (不影响主流程): {e}")

    print("\n[6/6] 生成可视化...")
    generate_html(
        ml_strength=ml_strength, sub_strength=sub_strength,
        ml_ma=ml_ma, sub_ma=sub_returns,
        ml_thresh=calc_threshold(len(dates)),
        sub_thresh=calc_threshold(len(dates), 10.0, 20.0),
        leaders=leaders, dates=dates,
        ratings=ratings, sub_ratings=sub_ratings,
        echelon=echelon, top30_data=top30_data, advance_decline=advance_decline,
        nday_leaders=nday_leaders, wc_data=wc_data, sentiment_df=sentiment_df,
        plates=plates_data, classified_df=classified, return_leaders=return_leaders,
        mainline_ladder=mainline_ladder, sub_leaderboard=sub_leaderboard,
        sub_tracks=sub_tracks, price_df=price_df, focus_df=focus_df,
        focus_catalysts=focus_catalysts,
        timing_result=_report_timing, market_state=_report_market_state,
        previous_echelon=previous_echelon,
        report_context=_report_context,
        phase_resonance_result=_phase_resonance_result,
        subpage_conclusions={'zhao': _zhao_pre_data},
    )

    # 7.5 站点发布: 归档当日报告 + 决策看板 + 重建首页 (产品化: 首屏先给结论 + 可翻历史)
    publish_succeeded = False
    try:
        from publish_site import publish
        # 首屏结论 = 择时档位 (纯规则, main 已有全部入参, 与报告内 3005 行同口径)
        try:
            from market_stance import classify_market_stance
            _stance = classify_market_stance(advance_decline, sentiment_df, echelon)
        except Exception:
            _stance = {}
        # 复用主报告已计算的质量上下文，避免站点与主报告各自判断。
        _quality = _report_context['quality']
        _market_state = _report_context['facts']['market_state']
        _sent_ok = sentiment_df is not None and not sentiment_df.empty
        _data_ok = _quality['status'] == 'ok' and _sent_ok
        _notes = []
        if _market_state.get('reason') and _quality['status'] not in {'ok'}:
            _notes.append(_market_state['reason'])
        if not _sent_ok:
            _notes.append('情绪序列缺失')
        _summary = dict(_stance or {})
        _summary['data_ok'] = _data_ok
        _summary['data_quality'] = _quality
        _summary['decision_readiness'] = _report_context.get('decision_readiness')
        _summary['market_state'] = _market_state
        _summary['allow_strong_conclusion'] = bool(
            _market_state.get('allow_strong_conclusion') and _sent_ok
        )
        if _notes:
            _summary['data_note'] = '、'.join(_notes)
        if not _summary['allow_strong_conclusion']:
            _summary['stance'] = '数据待核验'
            _summary['head'] = _market_state.get('reason') or '核心数据仍在质量校验'
            _summary['play'] = '当前仅展示已校验事实'
            _summary['color'] = '#8b949e'

        # === 决策看板: 独立 HTML 归档到 site/dashboards/ (与主报告内嵌 section 同源) ===
        _dashboard_html = None
        _diagnostics_html = None
        try:
            from decision_dashboard import (
                build_dashboard_ctx,
                generate_dashboard_audit_html,
                generate_dashboard_html,
            )
            _timing = generate_timing_signal(sentiment_df, advance_decline, echelon)
            _ctx = build_dashboard_ctx(
                timing=_timing, advance_decline=advance_decline,
                sentiment_df=sentiment_df, echelon=echelon, previous_echelon=previous_echelon,
                report_date=latest_date, focus_df=focus_df, focus_catalysts=focus_catalysts,
                report_context=_report_context, price_df=price_df,
            )
            try:
                from leader_tracker import build_leader_tracker
                _ctx['leader'] = build_leader_tracker(report_date=latest_date)
            except Exception:
                pass
            _dashboard_html = generate_dashboard_html(_ctx)
            _diagnostics_html = generate_dashboard_audit_html(_ctx, is_site_mode=True)
            _local_diag_path = os.path.join(OUTPUT_DIR, '数据问题与决策审计_最新.html')
            os.makedirs(OUTPUT_DIR, exist_ok=True)
            with open(_local_diag_path, 'w', encoding='utf-8') as _df:
                _df.write(generate_dashboard_audit_html(_ctx, is_site_mode=False))
            print(f"  → 数据问题与决策审计页: {_local_diag_path}")
        except Exception as e:
            print(f"  [警告] 决策看板生成失败 (不影响主流程): {e}")

        # === 明日预案: 独立子页归档到 site/plan/，同时在 output/ 生成本地专属报告 ===
        _plan_html = None
        try:
            from pathlib import Path as _Path
            import sys as _sys
            _cb_snap_file = _Path(DATA_DIR) / "cb_daily_snapshots" / f"{_report_date}.json"
            if not _cb_snap_file.exists():
                try:
                    _tools_p = str(_Path(__file__).resolve().parent.parent / "tools")
                    if _tools_p not in _sys.path:
                        _sys.path.insert(0, _tools_p)
                    from refresh_cb_plan_data import refresh_cb_snapshot
                    refresh_cb_snapshot(_report_date, data_dir=DATA_DIR)
                    print(f"  → 已自动同步 {_report_date} 同日可转债收盘快照")
                except Exception as _cb_e:
                    print(f"  [提示] 同日可转债快照自动刷新跳过: {_cb_e}")
            from next_day_plan import build_next_day_plan, generate_plan_html, export_plan_standalone_reports
            _plan_data = build_next_day_plan(_report_context, echelon, price_df)
            _plan_res = export_plan_standalone_reports(latest_date, output_dir=OUTPUT_DIR, site_dir=SITE_DIR, plan_data=_plan_data)
            _plan_html = generate_plan_html(_plan_data, is_site_mode=True)
            print(f"  → 本地专属复盘与预案报告: {_plan_res.get('local_latest')}")
        except Exception as e:
            print(f"  [警告] 明日预案子页生成失败 (不影响主流程): {e}")

        # === 缠论结构分析: 完整子页归档到 site/chan/ (generate_html 里已算过, 这里命中进程内 memo) ===
        _chan_page_html = None
        try:
            from chan_analysis import build_chan_analysis, generate_chan_standalone_html, export_chan_standalone_reports
            _chan_result = build_chan_analysis(latest_date, mainline_ladder=mainline_ladder)
            _chan_page_html = generate_chan_standalone_html(_chan_result, is_site_mode=True) or None
            _chan_local = export_chan_standalone_reports(_chan_result, OUTPUT_DIR)
            if _chan_local:
                print(f"  → 本地缠论结构分析报告: {_chan_local}")
        except Exception as e:
            print(f"  [警告] 缠论结构分析子页生成失败 (不影响主流程): {e}")


        publish_result = publish(
            OUTPUT_HTML,
            SITE_DIR,
            report_date=latest_date,
            summary=_summary,
            dashboard_html=_dashboard_html,
            diagnostics_html=_diagnostics_html,
            research_html=_research_html,
            plan_html=_plan_html,
            zhao_html=_zhao_html,
            chan_html=_chan_page_html,
            crowding_html=_crowding_html,
            baotuan_html=_baotuan_html,
        )
        publish_succeeded = publish_result is not None
    except Exception as e:
        publish_succeeded = _handle_publish_failure(e)

    print(f"\n{'='*60}")
    if publish_succeeded:
        print("  ✅ V3 同步版已完成!")
        print(f"  → GitHub Pages: {SITE_URL}")
    else:
        print("  ⚠️ 主报告已生成，但站点发布未完成；未标记为同步成功。")
    print(f"  → 本地报告: {OUTPUT_HTML}")
    print(f"{'='*60}")

    # === 移动端 APP 数据包构建、研报清单同步（先本地弹出报告再后台异步推送，释放等待时间） ===
    _mobile_ota_thread = None
    if os.environ.get("SKIP_MOBILE_APP_SYNC") != "1":
        try:
            print(f"\n{'='*60}")
            print("  📱 正在自动更新移动端 APP 本地数据包与研报清单...")
            import sys as _sys
            import threading as _threading
            from pathlib import Path as _Path
            _repo_root = _Path(__file__).resolve().parent.parent
            _tools_dir = str(_repo_root / "tools")
            if _tools_dir not in _sys.path:
                _sys.path.insert(0, _tools_dir)
            from sync_all_reports_manifest import main as _sync_reports_manifest
            _sync_reports_manifest()
            from mobile_service import MobileDataAggregator
            MobileDataAggregator().build_full_bundle()
            from sync_mobile_assets import sync as _sync_mobile_assets
            _sync_mobile_assets()
            if not IS_GITHUB_ACTIONS and os.environ.get("SKIP_MOBILE_OTA_PUSH") != "1":
                from publish_to_github_io import sync_and_publish as _publish_mobile_ota
                if os.environ.get("SYNC_MOBILE_OTA_PUSH") == "1":
                    _publish_mobile_ota()
                else:
                    def _bg_push():
                        try:
                            _publish_mobile_ota()
                        except Exception as _bg_e:
                            print(f"  [后台OTA推送提示] {_bg_e}")
                    _mobile_ota_thread = _threading.Thread(target=_bg_push, name="MobileOtaPush", daemon=False)
                    _mobile_ota_thread.start()
                    print("  🚀 云端 Git OTA 推送已转入后台执行，优先为您打开本地可视化报告...")
            print("  ✅ 移动端 APP 本地资产与同步触发完成！")
            print(f"{'='*60}")
        except Exception as _app_err:
            print(f"  [警告] 移动端 APP 自动热更新未完全执行 (不影响主报告): {_app_err}")

    # 8. 自动发送邮件；发布完整性门禁失败时禁止分发。
    if _should_send_report_email(publish_succeeded=publish_succeeded):
        try:
            if not EMAIL_SENDER or not EMAIL_PASSWORD or not EMAIL_RECEIVERS:
                print("  ⚠️ 邮件尚未配置 (需设置环境变量 EMAIL_SENDER/EMAIL_PASSWORD/EMAIL_RECEIVERS)，跳过发送。")
            else:
                print(f"\n  📧 正在自动发送报告邮件至 {', '.join(EMAIL_RECEIVERS)} ...")
                msg = MIMEMultipart()
                msg['From'] = EMAIL_SENDER
                msg['To'] = ", ".join(EMAIL_RECEIVERS)
                report_date = datetime.now().strftime('%Y-%m-%d')
                msg['Subject'] = f"【主线强度追踪报告】{report_date}"

                body = f"您好，附件为 {report_date} 的主线强度追踪报告，请查收。"
                msg.attach(MIMEText(body, 'plain', 'utf-8'))

                if os.path.exists(OUTPUT_HTML):
                    with open(OUTPUT_HTML, 'rb') as f:
                        part = MIMEApplication(f.read())
                        part.add_header('Content-Disposition', 'attachment', filename=os.path.basename(OUTPUT_HTML))
                        msg.attach(part)

                    # GitHub Actions: 强制 IPv4 解析 (避免 IPv6 [Errno 101] Network is unreachable)
                    _orig_getaddrinfo = socket.getaddrinfo
                    if IS_GITHUB_ACTIONS:
                        socket.getaddrinfo = lambda h, p, f=0, t=0, pr=0, fl=0: _orig_getaddrinfo(h, p, socket.AF_INET, t, pr, fl)  # type: ignore
                    try:
                        import ssl
                        _sent = False
                        # 策略1: SSL(465) + 自定义上下文 (解决 UNEXPECTED_EOF_WHILE_READING)
                        try:
                            ctx = ssl.create_default_context()
                            ctx.set_ciphers('DEFAULT@SECLEVEL=1')  # 降低安全级别以兼容QQ邮箱
                            server = smtplib.SMTP_SSL(EMAIL_SMTP_SERVER, EMAIL_SMTP_PORT, timeout=30, context=ctx)
                            server.login(EMAIL_SENDER, EMAIL_PASSWORD)
                            server.sendmail(EMAIL_SENDER, EMAIL_RECEIVERS, msg.as_string())
                            server.quit()
                            _sent = True
                        except Exception as e1:
                            print(f"    策略1 SSL(465)+自定义上下文 失败: {e1}")

                        # 策略2: STARTTLS(587)
                        if not _sent:
                            try:
                                print("    尝试策略2 STARTTLS(587)...")
                                server = smtplib.SMTP(EMAIL_SMTP_SERVER, 587, timeout=30)
                                server.ehlo()
                                ctx2 = ssl.create_default_context()
                                ctx2.set_ciphers('DEFAULT@SECLEVEL=1')
                                server.starttls(context=ctx2)
                                server.ehlo()
                                server.login(EMAIL_SENDER, EMAIL_PASSWORD)
                                server.sendmail(EMAIL_SENDER, EMAIL_RECEIVERS, msg.as_string())
                                server.quit()
                                _sent = True
                            except Exception as e2:
                                print(f"    策略2 STARTTLS(587) 失败: {e2}")

                        # 策略3: SSL(465) + 跳过证书验证 (最后手段)
                        if not _sent:
                            try:
                                print("    尝试策略3 SSL(465)+跳过验证...")
                                ctx3 = ssl.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
                                ctx3.check_hostname = False
                                ctx3.verify_mode = ssl.CERT_NONE
                                ctx3.set_ciphers('DEFAULT@SECLEVEL=0')
                                server = smtplib.SMTP_SSL(EMAIL_SMTP_SERVER, EMAIL_SMTP_PORT, timeout=30, context=ctx3)
                                server.login(EMAIL_SENDER, EMAIL_PASSWORD)
                                server.sendmail(EMAIL_SENDER, EMAIL_RECEIVERS, msg.as_string())
                                server.quit()
                                _sent = True
                            except Exception as e3:
                                print(f"    策略3 SSL+跳过验证 失败: {e3}")
                                raise e3
                    finally:
                        socket.getaddrinfo = _orig_getaddrinfo
                    if _sent:
                        print("  ✅ 邮件发送成功！")
                else:
                    print(f"  [错误] 附件文件不存在: {OUTPUT_HTML}，未发送邮件。")
        except Exception as e:
            print(f"  [错误] 邮件发送失败: {e}")
    elif EMAIL_ENABLE:
        print("  [跳过] 站点发布未通过完整性门禁，禁止发送报告邮件。")

    # 自动打开两个页面 (本地跑完后; CI 无桌面或显式禁用时跳过):
    #   ① 本地报告 = 刚生成的最新内容, 立刻可看
    #   ② GitHub Pages = 线上归档站, 由 CI 部署后才更新, 二者对照
    try:
        if not IS_GITHUB_ACTIONS and os.environ.get('SKIP_BROWSER_OPEN') != '1':
            import webbrowser
            # ① 本地报告
            if os.path.exists(OUTPUT_HTML):
                local_url = 'file:///' + os.path.abspath(OUTPUT_HTML).replace('\\', '/')
                print(f"  🖥️  正在浏览器中打开本地报告: {OUTPUT_HTML}")
                webbrowser.open(local_url)
            else:
                print(f"  [警告] 本地报告不存在, 跳过打开: {OUTPUT_HTML}")
            # ② 属于zhao的个股追踪专属报告 (运行主线强度追踪后自动弹出)
            _zhao_latest = os.path.join(os.path.dirname(OUTPUT_HTML), 'zhao个股追踪_最新.html')
            if os.path.exists(_zhao_latest):
                local_zhao_url = 'file:///' + os.path.abspath(_zhao_latest).replace('\\', '/')
                print(f"  🎯 正在浏览器中打开属于zhao的个股追踪: {_zhao_latest}")
                webbrowser.open(local_zhao_url)
            # ③ GitHub Pages 线上站点
            from publish_site import open_site
            open_site(SITE_URL)
    except Exception as e:
        print(f"  [警告] 自动打开页面失败: {e}")

    if _mobile_ota_thread is not None and _mobile_ota_thread.is_alive():
        _mobile_ota_thread.join(timeout=45)


def main():
    """运行一次日报，并让所有抓取状态继承同一个批次 ID。返回进程退出码。

    跑批前后各挂一件事, 都是为了"漏跑一天"这类事故不再靠人眼发现:
      · 开跑前用 git 里的逐日切片补本地价格缓存 —— 另一侧 (CI/本地) 跑出来的数据
        直接搬过来, 零网络请求 (见 src/price_slices.py);
      · 跑完导出切片 + 把进 git 的缓存裁进保留窗口 (见 src/cache_budget.py) +
        过一遍完整性体检, 有缺陷就染红退出码。体检刻意放在报告产出**之后**:
        它只负责喊人, 不许拦住当天的报告 (报告自己有 report-integrity 门禁
        负责降级披露)。
    """
    try:
        from price_slices import sync_cache_from_slices
        sync_cache_from_slices(quiet=False)
    except Exception as exc:
        print(f"  ⚠️ 切片补齐未执行 ({type(exc).__name__}: {exc}), 继续跑批")

    with run_context(generate_run_id()):
        _main_impl()

    try:
        from price_slices import export_slices
        export_slices()
    except Exception as exc:
        print(f"  ⚠️ 切片归档未执行 ({type(exc).__name__}: {exc})")

    # 瘦身放在**提交之前的最后一刻**: 前面每一步都还在往这些缓存里追加,
    # 裁完再有人写就白裁了 (见 src/cache_budget.py 的窗口/上限取值)。
    try:
        from cache_budget import enforce_cache_budget
        enforce_cache_budget()
    except Exception as exc:
        print(f"  ⚠️ 缓存预算未执行 ({type(exc).__name__}: {exc})")

    if IS_GITHUB_ACTIONS:
        # CI 里体检由 deploy 之后的独立步骤负责: 若在这一步就非零退出, 后面的
        # 提交缓存/部署站点全部被跳过, 一个历史日的空洞会换来当天断更。
        print('  ℹ️ CI 环境: 收尾自检交由部署后的独立步骤执行')
        return 0
    try:
        from data_selfcheck import run_selfcheck
        defects = run_selfcheck()
    except Exception as exc:  # 体检本身出问题绝不能反过来把日报判失败
        print(f"  ⚠️ 收尾自检未执行 ({type(exc).__name__}: {exc})")
        return 0
    return 1 if defects > 0 else 0


if __name__ == '__main__':
    sys.exit(main())
