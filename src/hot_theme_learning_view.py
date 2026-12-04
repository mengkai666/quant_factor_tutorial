"""Render conclusions before source excerpts; keep evidence inspectable."""
import html

from hot_theme_research import evidence_links


def _e(value):
    return html.escape(str(value if value is not None else ""), quote=True)


def trajectory_text(topic):
    labels = []
    for day in topic.get("trajectory", []):
        label = "偏强" if day["net"] > 0 else "偏弱" if day["net"] < 0 else "分化" if day["positive"] or day["negative"] else "仅提及"
        if day["positive"] and day["negative"] and day["net"]:
            label += "有分歧"
        labels.append(f"{day['date'][5:]} {label}")
    return " → ".join(labels) or "新闻方向记录不足"


def topic_explanation(topic):
    parts = [trajectory_text(topic) + "（新闻表述）"]
    if topic["kpl_count"]:
        parts.append(f"当日开盘啦记录 {topic['kpl_count']} 只涨停样本")
    rotations = [r for r in topic["rotations"] if r["days"] == 1 and r["change"] is not None]
    if rotations:
        row = rotations[0]
        parts.append(f"{'关联细分' if row['related'] else '板块'} {row['name']} 今日 {row['change']:+.2f}% / 第{row['rank']}")
    return "；".join(parts) + "。"


def render_learning(result, evidence=None):
    from hot_theme_conclusion_view import render_conclusions
    if not result:
        return ""
    return render_conclusions(result, evidence or {"target_date": result["target_date"]})
