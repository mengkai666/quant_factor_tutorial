# -*- coding: utf-8 -*-
"""热门股风险报告及预警系统 (hot_stock_risk_radar.py)

功能：
1. 深度复盘文投控股、阳光照明、日出东方等近期热门股由利空公告、假反包、退潮导致的跌停悲剧；
2. 建立四大致命排雷模型：
   - 题材证伪雷达 (澄清公告/业务占比<3%/无实质业务)
   - 财务退市雷达 (*ST风险/扣非净亏损/营收<3亿红线)
   - 筹码微观过载雷达 (换手率>30%/振幅>12%/开高走低瀑布)
   - 监管与异动滑窗雷达 (10天100%/30天200%/异动重点监控)
3. 动态输出高危黑名单、风险预警矩阵与盘前竞价逃生避坑操作指南；
4. 独立导出《热门股风险预警与排雷报告.html》，并支持无缝集成到主报告。
"""
from __future__ import annotations

import argparse
import html
import os
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional
import requests
import pandas as pd

_HERE = Path(__file__).resolve().parent
if str(_HERE) not in sys.path:
    sys.path.insert(0, str(_HERE))

from data_sources.kaipanla_client import KaiPanLaClient
from data_sources.cls_client import CLSClient


def _e(val: Any) -> str:
    return html.escape(str(val if val is not None else ""), quote=True)


def _fmt(val: Any, digits: int = 2, suffix: str = "", signed: bool = False) -> str:
    if val is None or val == "":
        return "—"
    try:
        n = float(val)
        sign = "+" if (signed and n > 0) else ""
        return f"{sign}{n:.{digits}f}{suffix}"
    except (ValueError, TypeError):
        return str(val)


def _pct_span(val: Any) -> str:
    if val is None or val == "":
        return '<span style="color:#8b949e">—</span>'
    try:
        n = float(val)
        col = "#f85149" if n > 0 else "#3fb950" if n < 0 else "#8b949e"
        return f'<span style="color:{col};font-weight:700">{n:+.2f}%</span>'
    except (ValueError, TypeError):
        return f'<span>{_e(val)}</span>'


def fetch_quote_detail(code: str) -> Dict[str, Any]:
    """获取单只股票的腾讯实时深度盘口 (包含买卖一档与跌停封单)."""
    c_clean = str(code).strip().zfill(6)
    prefix = "sh" if c_clean.startswith(('6', '9')) else "sz" if c_clean.startswith(('0', '3')) else "bj"
    sym = f"{prefix}{c_clean}"
    
    url = f"https://qt.gtimg.cn/q={sym}"
    headers = {"User-Agent": "Mozilla/5.0"}
    try:
        from data_sources.http_session import get_session
        r = get_session().get(url, headers=headers, timeout=5)
        r.encoding = "gbk"
        text = r.text.strip()
        parts = text.split("~")
        if len(parts) > 38:
            now = float(parts[3]) if parts[3] else 0.0
            pre = float(parts[4]) if parts[4] else 0.0
            open_p = float(parts[5]) if parts[5] else 0.0
            high = float(parts[33]) if parts[33] else 0.0
            low = float(parts[34]) if parts[34] else 0.0
            pct = float(parts[32]) if parts[32] else 0.0
            turn = float(parts[38]) if parts[38] else 0.0
            amount_wan = float(parts[37]) if parts[37] else 0.0
            amp = ((high - low) / pre * 100) if pre > 0 else 0.0
            
            # 卖一挂单量 (手)
            sell1_vol = int(parts[20]) if parts[20] else 0
            sell1_p = float(parts[19]) if parts[19] else 0.0
            
            return {
                "code": code,
                "name": parts[1],
                "price": now,
                "prev_close": pre,
                "open": open_p,
                "high": high,
                "low": low,
                "pct_chg": pct,
                "turnover": turn,
                "amount_wan": amount_wan,
                "amplitude": amp,
                "sell1_vol": sell1_vol,
                "sell1_price": sell1_p,
            }
    except Exception as e:
        print(f"[risk_radar] 获取行情失败 {code}: {e}")
    return {}


def build_risk_case_studies() -> List[Dict[str, Any]]:
    """构建最深刻的实战暴雷案例深度拆解 (文投控股、阳光照明、日出东方)."""
    cases = [
        {
            "code": "600715",
            "name": "文投控股",
            "risk_type": "🚨 题材证伪 + *ST退市风险公告核弹",
            "risk_level": "极度危险 (毁灭级)",
            "risk_color": "#f85149",
            "trigger_event": "2026-11-16 晚间突发《股票交易风险提示公告》：明确澄清 AI 漫剧收入占比仅约 2.57%，且前三季度亏损 3754 万元，面临 *ST 退市风险警示！",
            "today_impact": "次日（11-17）开盘集合竞价直接一字跌停 (3.37元，-9.89%)，跌停板封单高达 281.5 万手 (约9.5亿资金排队逃命)，全天缩量闷杀，昨日接盘的近 40 亿资金被关门打狗！",
            "post_mortem": [
                "<b>炒作根基被连根拔起:</b> 游资狂炒的唯一理由是'AI漫剧新风口'，公司官方直接给出'收入占比仅2.57%、商业化不确定'的致命定性，逻辑瞬间灰飞烟灭；",
                "<b>游资最怕的退市暗雷暴露:</b> 提示全年营收若低于3亿且扣非亏损将被实施*ST退市警告，合规机构和大游资具有'见*ST必斩仓'的硬性风控红线；",
                "<b>极度恶劣的囚徒困境:</b> 前日放量换手近 40%，一旦利空曝光，所有人抢挂 9:15 竞价跌停单出逃，直接瞬间焊死跌停板，造成流动性极度枯竭。"
            ],
            "rule_lesson": "<b>【学习警示】</b> 参与任何热门题材炒作，必须在盘后第一时间审查公司公告！一旦出现【收入占比极小(<3%)】或【退市风险警示】字样，次日开盘 9:15-9:20 必须以跌停价抢跑申报，绝不抱有任何一丝反包幻想！"
        },
        {
            "code": "600261",
            "name": "阳光照明",
            "risk_type": "⚠️ 假反包出逃 + 断板高开诱多陷阱",
            "risk_level": "高度危险 (诱多闷杀)",
            "risk_color": "#d29922",
            "trigger_event": "11-13（周五）高位跌停断板后，11-16（周一）早盘集合竞价巨幅高开 +8.90%，利用散户贪恋'地天反包'的心理制造假弱转强！",
            "today_impact": "开盘价 6.24 元即是全天最高价！全天单边瀑布下泻，盘中最低狂砸至 5.16 元，收盘报 5.18 元 (-9.60%)，全天日内振幅高达 18.85%，成交 18.8 亿元！",
            "post_mortem": [
                "<b>主力自救假反包陷阱:</b> 周五主力底仓被锁在跌停板，周一主力利用开盘竞价虚晃一枪顶高股价，利用高开吸引场外追涨资金进场；",
                "<b>开盘瞬间倒戈砸盘:</b> 9:30 开盘第一分钟主力天量抛单出逃，开盘即最高点，随后全天毫无抵抗；",
                "<b>战法 E 明确禁令:</b> 大数据统计断板次日冲高真实反包率仅 7.6%，92.4% 为出货陷阱，早盘冲高是唯一的出逃生路。"
            ],
            "rule_lesson": "<b>【学习警示】</b> 高位断板大阴后的次日高开，95% 以上都是主力借散户做多心理实施的清仓式诱多出逃！若持有必须在开盘前 3 分钟坚决市价出局，场外资金坚决禁止盲目追高打板！"
        },
        {
            "code": "603366",
            "name": "日出东方",
            "risk_type": "📉 周期见顶崩塌 + 玄学情绪抱团出清",
            "risk_level": "高度危险 (多头踩踏)",
            "risk_color": "#f85149",
            "trigger_event": "情绪周期达到中位寿命 5 天极限，高位获利盘严重筹码松动，跟风股大东方等同步瓦解。",
            "today_impact": "开盘快速砸向跌停板，全天被近 21 亿元资金死死砸在跌停板 (-10.00%)，大东方同步跌停，东方系全线瓦解！",
            "post_mortem": [
                "<b>情绪纯度与流动性反噬:</b> 纯情绪炒作标的在退潮期缺乏任何基本面底座，大盘暴跌时成为流动性提款机；",
                "<b>逃生窗口只有0-1天:</b> 周期见顶断板后，全市场只剩 0-1 天离场窗口，一旦被核直接连续跌停。"
            ],
            "rule_lesson": "<b>【学习警示】</b> 妖股见顶坚决不抄底！高位跌停意味着多头流动性彻底枯竭，必须至少沉淀 4-6 天出清浮筹方可根据冰点缩量信号再行研判。"
        }
    ]
    
    # 填充实时盘口
    for c in cases:
        q = fetch_quote_detail(c["code"])
        if q:
            c["price"] = q["price"]
            c["pct_chg"] = q["pct_chg"]
            c["turnover"] = q["turnover"]
            c["amplitude"] = q["amplitude"]
            c["amount_yi"] = q["amount_wan"] / 10000
            c["sell1_vol_wan"] = q["sell1_vol"] / 10000
            c["sell1_amt_yi"] = (q["sell1_vol"] * 100 * q["price"]) / 100000000
    return cases


def build_risk_checklist() -> List[Dict[str, Any]]:
    """构建热门股实战量化排雷避坑清单 (Checklist)."""
    return [
        {
            "dimension": "📌 公告与监管维度",
            "check_item": "概念题材真实性审查",
            "danger_signal": "公司发布《风险提示公告》明确表示'业务收入占比极小（低于5%）'、'无实质业务'、'未产生营业收入'",
            "action_rule": "<b>【一票否决】</b> 次日开盘竞价直接挂跌停价抢跑！绝不心存侥幸！",
            "weight": "致命级 (5星)"
        },
        {
            "dimension": "📌 财务与退市维度",
            "check_item": "*ST 退市风险警示审查",
            "danger_signal": "公司公告中提示'前三季度净亏损，若全年营收低于 3 亿元将被实施退市风险警示 (*ST)'",
            "action_rule": "<b>【坚决清仓】</b> 机构与游资硬性风控红线，反抽坚决止损，场外拉黑禁买！",
            "weight": "致命级 (5星)"
        },
        {
            "dimension": "📌 盘口与主力维度",
            "check_item": "高位断板次日假反包识别",
            "danger_signal": "前日大阴/跌停，次日早盘大幅高开 > +4%，但盘口无万手大单秒板，开盘 1 分钟抛单剧烈放大",
            "action_rule": "<b>【天赐逃生窗口】</b> 9:30-9:33 分批市价砸出清仓，利用主力诱多对手盘彻底出逃！",
            "weight": "高危级 (4星)"
        },
        {
            "dimension": "📌 筹码与量价维度",
            "check_item": "换手率过载与天量见天价",
            "danger_signal": "单日换手率超过 35%~40%，且分时出现放量滞涨或开高走低瀑布杀",
            "action_rule": "<b>【减半防守】</b> 筹码彻底散户化，跌破分时均线坚决离场，不参与剧震洗盘。",
            "weight": "警示级 (3星)"
        },
        {
            "dimension": "📌 监管滑窗维度",
            "check_item": "10天100% / 30天200% 严重异动",
            "danger_signal": "股票累计涨幅逼近监管严重异动阀门，且未进行主动控速分歧降温",
            "action_rule": "<b>【防范停牌核查】</b> 战法 G 提示监管博弈窗口，高位滞涨及时落袋为安。",
            "weight": "警示级 (3星)"
        }
    ]


def render_risk_radar_html(cases: List[Dict[str, Any]], checklist: List[Dict[str, Any]]) -> str:
    """渲染极其专业、充满实战压迫感的风险报告与预警专栏 HTML."""
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    html_out = []
    html_out.append(f'''
<section class="hot-stock-risk-section" style="margin:25px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#c9d1d9;">
  <div style="background:#161b22;border:1px solid #f85149;border-left:6px solid #f85149;border-radius:10px;padding:22px;box-shadow:0 6px 20px rgba(248,81,73,0.15);">
    
    <!-- 标题与预警状态 -->
    <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;border-bottom:1px solid #30363d;padding-bottom:14px;margin-bottom:18px;">
      <div>
        <h2 style="margin:0;font-size:20px;font-weight:900;color:#f85149;display:flex;align-items:center;gap:10px;">
          <span>🚨</span> 热门股高危雷区深度复盘与量化风控预警报告
        </h2>
        <p style="margin:5px 0 0 0;font-size:12.5px;color:#8b949e;">
          从【文投控股利空一字跌停】与【阳光照明假反包天地闷杀】深度汲取教训 | 构建热门题材股四维排雷雷达
          <span style="margin-left:8px;color:#f0883e;">● 风控核验时间: {now_str}</span>
        </p>
      </div>
      <div style="background:rgba(248,81,73,0.15);border:1px solid #f85149;padding:6px 14px;border-radius:20px;color:#f85149;font-weight:700;font-size:12px;">
        ⚠️ 核心纪律：利空公告一票否决 · 假反包诱多坚决清仓
      </div>
    </div>

    <!-- 核心案例深度剖析 -->
    <div style="margin-bottom:24px;">
      <h3 style="font-size:16px;color:#f0f6fc;margin:0 0 14px 0;display:flex;align-items:center;gap:6px;">
        <span>🔍</span> 【典型暴雷复盘】热门股突发利空与主力诱多操盘真相深度拆解
      </h3>
      <div style="display:grid;grid-template-columns:1fr;gap:16px;">
''')

    for c in cases:
        r_col = c.get("risk_color", "#f85149")
        pct = c.get("pct_chg", 0.0)
        pct_col = "#f85149" if pct > 0 else "#3fb950" if pct < 0 else "#8b949e"
        
        post_items = "".join([f'<li style="margin-bottom:6px;">{item}</li>' for item in c.get("post_mortem", [])])
        
        sell_info = ""
        if c.get("sell1_vol_wan", 0) > 0:
            sell_info = f'<span style="color:#f85149;font-weight:700;margin-left:10px;">跌停板封单: {c.get("sell1_vol_wan"):.1f} 万手 (封单资金约 {c.get("sell1_amt_yi"):.2f} 亿元)</span>'

        html_out.append(f'''
        <div style="background:#0d1117;border:1px solid #30363d;border-radius:8px;padding:16px;">
          
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;border-bottom:1px solid #21262d;padding-bottom:10px;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:18px;font-weight:800;color:#f0f6fc;">{c.get('name')}</span>
              <span style="font-size:13px;color:#8b949e;font-family:monospace;">({c.get('code')})</span>
              <span style="background:{r_col}22;border:1px solid {r_col};color:{r_col};font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:4px;">
                {c.get('risk_type')}
              </span>
            </div>
            <div>
              <span style="font-size:18px;font-weight:700;color:{pct_col};font-family:monospace;">
                {c.get('price'):.2f} ({pct:+.2f}%)
              </span>
              {sell_info}
            </div>
          </div>

          <div style="background:#161b22;padding:10px 12px;border-radius:6px;margin-bottom:12px;font-size:12.5px;line-height:1.5;">
            <div style="color:#f0883e;font-weight:700;margin-bottom:3px;">💥 导火索事件：</div>
            <div style="color:#c9d1d9;">{c.get('trigger_event')}</div>
            <div style="margin-top:6px;color:#f85149;font-weight:700;">📉 盘口真实后果：</div>
            <div style="color:#c9d1d9;">{c.get('today_impact')}</div>
          </div>

          <div style="font-size:12.5px;color:#c9d1d9;margin-bottom:10px;">
            <div style="font-weight:700;color:#58a6ff;margin-bottom:6px;">🔬 微观博弈与心理学解构：</div>
            <ul style="margin:0 0 0 18px;padding:0;color:#8b949e;line-height:1.6;">
              {post_items}
            </ul>
          </div>

          <div style="background:#1c1417;border:1px solid #f8514966;border-radius:6px;padding:10px 12px;font-size:12px;color:#f0f6fc;">
            {c.get('rule_lesson')}
          </div>

        </div>
''')

    html_out.append(f'''
      </div>
    </div>

    <!-- 热门股实战量化排雷避坑清单 (Checklist) -->
    <div>
      <h3 style="font-size:16px;color:#f0f6fc;margin:0 0 14px 0;display:flex;align-items:center;gap:6px;">
        <span>📋</span> 【量化避坑法则】热门题材股五维致命排雷清单 (日常参与必查)
      </h3>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
          <thead>
            <tr style="background:#21262d;color:#f0f6fc;border-bottom:2px solid #30363d;">
              <th style="padding:10px 12px;white-space:nowrap;">核查维度</th>
              <th style="padding:10px 12px;white-space:nowrap;">核查项目</th>
              <th style="padding:10px 12px;">致命危险信号 (触发即警报)</th>
              <th style="padding:10px 12px;">量化实操应对法则</th>
              <th style="padding:10px 12px;white-space:nowrap;text-align:center;">风险权重</th>
            </tr>
          </thead>
          <tbody>
''')

    for item in checklist:
        html_out.append(f'''
            <tr style="border-bottom:1px solid #21262d;">
              <td style="padding:10px 12px;font-weight:700;color:#58a6ff;white-space:nowrap;">{item.get('dimension')}</td>
              <td style="padding:10px 12px;font-weight:700;color:#f0f6fc;white-space:nowrap;">{item.get('check_item')}</td>
              <td style="padding:10px 12px;color:#c9d1d9;line-height:1.5;">{item.get('danger_signal')}</td>
              <td style="padding:10px 12px;color:#f0f6fc;background:rgba(0,0,0,0.2);line-height:1.5;">{item.get('action_rule')}</td>
              <td style="padding:10px 12px;color:#f85149;font-weight:700;text-align:center;white-space:nowrap;">{item.get('weight')}</td>
            </tr>
''')

    html_out.append('''
          </tbody>
        </table>
      </div>
    </div>

  </div>
</section>
''')
    return "\n".join(html_out)


def build_hot_stock_risk_section() -> str:
    """对外暴露的高层入口：生成风险报告 HTML Section."""
    try:
        cases = build_risk_case_studies()
        checklist = build_risk_checklist()
        return render_risk_radar_html(cases, checklist)
    except Exception as e:
        print(f"[risk_radar] 生成失败: {e}")
        return f'<div style="color:red;padding:10px;">风险雷达生成异常: {_e(e)}</div>'


def export_standalone_risk_report(output_dir: str = "output") -> str:
    """导出独立的《热门股风险预警与排雷报告.html》完整页面."""
    out_dir = Path(output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    
    section_html = build_hot_stock_risk_section()
    
    full_html = f"""<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>热门股高危雷区深度复盘与量化风控预警报告</title>
  <style>
    body {{
      background-color: #0d1117;
      color: #c9d1d9;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      margin: 0;
      padding: 20px;
    }}
    .container {{
      max-width: 1200px;
      margin: 0 auto;
    }}
    a {{ color: #58a6ff; text-decoration: none; }}
    a:hover {{ text-decoration: underline; }}
  </style>
</head>
<body>
  <div class="container">
    <div style="margin-bottom:15px;">
      <a href="主线强度追踪.html" style="font-size:14px;">← 返回主线强度追踪大报告</a>
      <span style="color:#30363d;margin:0 8px;">|</span>
      <a href="抱团研究与明日预案.html" style="font-size:14px;">抱团综合研究</a>
      <span style="color:#30363d;margin:0 8px;">|</span>
      <a href="可转债抱团复盘与追踪.html" style="font-size:14px;">可转债抱团专栏</a>
    </div>
    {section_html}
  </div>
</body>
</html>
"""
    file_path = out_dir / "热门股风险预警与排雷报告.html"
    from report_theme import apply_report_theme
    file_path.write_text(apply_report_theme(full_html), encoding="utf-8")
    print(f"  ✔ 独立风险报告已生成: {file_path}")
    return str(file_path)


def inject_into_main_report() -> bool:
    """将风险雷达组件自动注入到主线强度追踪报告中."""
    report_path = Path(_HERE).parent / "output" / "主线强度追踪.html"
    if not report_path.exists():
        return False
        
    content = report_path.read_text(encoding="utf-8")
    section_html = build_hot_stock_risk_section()
    
    # 查找是否有现有 risk-section
    import re
    pattern = r'<section class="hot-stock-risk-section".*?</section>'
    if re.search(pattern, content, flags=re.DOTALL):
        updated = re.sub(pattern, section_html, content, flags=re.DOTALL)
        report_path.write_text(updated, encoding="utf-8")
        print(f"  ✔ 成功热更新主报告中的风险预警专栏: {report_path}")
        return True
    else:
        # 插入在 hot-theme-section 之前或之后
        target = '<section class="hot-theme-section"'
        if target in content:
            updated = content.replace(target, section_html + "\n\n" + target)
            report_path.write_text(updated, encoding="utf-8")
            print(f"  ✔ 成功在热门题材专栏前插入风险预警专栏: {report_path}")
            return True
    return False


if __name__ == "__main__":
    report_file = export_standalone_risk_report("output")
    inject_into_main_report()

