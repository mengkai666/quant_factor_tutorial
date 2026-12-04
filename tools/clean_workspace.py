"""工作区安全瘦身与垃圾清理工具 (clean_workspace.py)

功能：
1. 自动清理 output/ 历史过期跑批目录与历史审计日志；
2. 清理历史大体积单日 HTML 报告（默认保留最新 5 个交易日，不影响日常查看与移动端运行）；
3. 清理子项目中堆积的冗余虚拟环境 (.venv_v2, .venv_py38 等)；
4. 清理 data/ 目录下过期的重复 .bak 备份与 candidate 冗余文件，同时严格保留所有有效实时行情与基础因子缓存；
5. 清除因环境变量未转义误生成的系统临时目录（%SystemRoot%, %SystemDrive%）及根目录残留的临时日志。

安全保障：
- 严格保留权威行情缓存：price_history_cache.csv, baostock_close_long.csv, baostock_bars/ 等。
- 严格保留核心策略代码与配置文件。
- data/ 备份文件每类至少保留最新 1 份作为兜底。
"""

import os
import re
import shutil
import sys
import argparse
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent

def get_dir_size(path: Path) -> int:
    total = 0
    if not path.exists():
        return 0
    for root, dirs, files in os.walk(path):
        for f in files:
            fp = os.path.join(root, f)
            try:
                total += os.path.getsize(fp)
            except Exception:
                pass
    return total

def remove_readonly(func, path, excinfo):
    try:
        import stat
        os.chmod(path, stat.S_IWRITE)
        func(path)
    except Exception:
        pass

def safe_remove_dir(path: Path, dry_run: bool = True) -> int:
    if not path.exists() or not path.is_dir():
        return 0
    size = get_dir_size(path)
    if not dry_run:
        try:
            shutil.rmtree(path, onerror=remove_readonly)
        except Exception as e:
            print(f"  [警告] 目录删除失败 {path}: {e}")
            return 0
    return size

def safe_remove_file(path: Path, dry_run: bool = True) -> int:
    if not path.exists() or not path.is_file():
        return 0
    try:
        size = path.stat().st_size
    except Exception:
        size = 0
    if not dry_run:
        try:
            path.unlink(missing_ok=True)
        except Exception as e:
            print(f"  [警告] 文件删除失败 {path}: {e}")
            return 0
    return size

def parse_date_from_name(name: str):
    """提取类似 2026-10-25 或 20261025 的日期"""
    m = re.search(r'2026[-_]?(\d{2})[-_]?(\d{2})', name)
    if m:
        return int(f"2026{m.group(1)}{m.group(2)}")
    return None

def clean_workspace(dry_run: bool = True, keep_recent_days: int = 5):
    print("=" * 65)
    mode_str = "【预演模式 (Dry Run) - 不做实际删除】" if dry_run else "【执行模式 (Execute) - 正在清理】"
    print(f"  量化项目工作区瘦身工具 {mode_str}")
    print("=" * 65)

    total_freed = 0
    stats = {}

    def record(category: str, size: int, count: int = 1):
        nonlocal total_freed
        total_freed += size
        if category not in stats:
            stats[category] = {"size": 0, "count": 0}
        stats[category]["size"] += size
        stats[category]["count"] += count

    # -------------------------------------------------------------
    # 1. 清除误生成的异常环境变量目录 (%SystemRoot%, %SystemDrive%)
    # -------------------------------------------------------------
    for bad_name in ["%SystemRoot%", "%SystemDrive%"]:
        bad_path = PROJECT_ROOT / bad_name
        if bad_path.exists():
            sz = safe_remove_dir(bad_path, dry_run=dry_run)
            record("误生成环境变量目录 (%SystemRoot% 等)", sz, 1)

    # -------------------------------------------------------------
    # 2. 清除子项目冗余虚拟环境 (Anaconda 全局环境已满足日常运行)
    # -------------------------------------------------------------
    venv_paths = [
        PROJECT_ROOT / "ai_quant_trade" / ".venv_v2",
        PROJECT_ROOT / "ai_quant_trade" / ".venv_py38",
        PROJECT_ROOT / "wechat_autoreply" / ".venv",
    ]
    for vp in venv_paths:
        if vp.exists():
            sz = safe_remove_dir(vp, dry_run=dry_run)
            record("子项目冗余虚拟环境 (.venv)", sz, 1)

    # -------------------------------------------------------------
    # 3. 清除构建与打包临时缓存 (build/apk_temp 等)
    # -------------------------------------------------------------
    build_dir = PROJECT_ROOT / "build"
    if build_dir.exists():
        sz = safe_remove_dir(build_dir, dry_run=dry_run)
        record("构建产物与临时打包目录 (build/)", sz, 1)

    # -------------------------------------------------------------
    # 4. 清理 output/ 历史过期跑批目录与专项回测目录
    # -------------------------------------------------------------
    output_dirs_to_clean = [
        "crowding_conclusions_20261025",
        "crowding_auto_phases_20261025",
        "crowding_resume_20261025",
        "crowding_tracking_snapshots",
        "crowding_replay_snapshots",
        "height_pressure_year_20260916",
        "height_pressure_halfyear_20260915",
        "apk",
        "market_cycle_system_20260920",
        "decision_data_connection_20260909",
        "decision_data_connection_20260908",
        "report_audit_20260912",
        "strategy_qualification_validation",
        "perf",
        "playwright",
        "_pytest_tmp",
        "trading_playbooks",
        "tmp_ann",
    ]
    for dname in output_dirs_to_clean:
        dp = PROJECT_ROOT / "output" / dname
        if dp.exists():
            sz = safe_remove_dir(dp, dry_run=dry_run)
            record("output/ 历史过期专项跑批目录", sz, 1)

    # -------------------------------------------------------------
    # 5. 清理 output/audit 历史审计日志 (保留最新 5 天)
    # -------------------------------------------------------------
    audit_dir = PROJECT_ROOT / "output" / "audit"
    if audit_dir.exists():
        audit_files = sorted([f for f in audit_dir.glob("*.json")], key=lambda x: x.name)
        # 保留最后 keep_recent_days 个
        to_del = audit_files[:-keep_recent_days] if len(audit_files) > keep_recent_days else []
        for f in to_del:
            sz = safe_remove_file(f, dry_run=dry_run)
            record("output/audit 历史过期审计日志", sz, 1)

    # -------------------------------------------------------------
    # 6. 清理 output/ 根目录下历史单日超大报告 (保留最新 3 个交易日 + 最新版)
    # -------------------------------------------------------------
    output_root = PROJECT_ROOT / "output"
    if output_root.exists():
        daily_reports = []
        for f in output_root.iterdir():
            if f.is_file() and ("抱团周期分析_2026" in f.name or "抱团周期与新周期试错分析_2026" in f.name):
                d_val = parse_date_from_name(f.name)
                if d_val:
                    daily_reports.append((d_val, f))
        # 找出所有涉及的日期并排序
        distinct_dates = sorted(list({d for d, _ in daily_reports}))
        # 保留最近 3 个交易日
        keep_dates = set(distinct_dates[-3:]) if len(distinct_dates) > 3 else set(distinct_dates)
        for d_val, f in daily_reports:
            if d_val not in keep_dates and "最新" not in f.name:
                sz = safe_remove_file(f, dry_run=dry_run)
                record("output/ 历史每日巨型报告(保留最近3日)", sz, 1)

    # -------------------------------------------------------------
    # 7. 清理 HTML 静态报告多余副本 (output/site, mobile_app, android_app)
    #    保留最新 5 个交易日（完整覆盖最近一周），清理更早的历史单日 25MB 巨型 HTML
    # -------------------------------------------------------------
    report_dirs = [
        PROJECT_ROOT / "output" / "site" / "baotuan",
        PROJECT_ROOT / "output" / "site" / "crowding",
        PROJECT_ROOT / "output" / "site" / "mobile" / "reports",
        PROJECT_ROOT / "mobile_app" / "reports",
        PROJECT_ROOT / "android_app" / "assets" / "reports",
    ]
    for rdir in report_dirs:
        if not rdir.exists():
            continue
        html_files = []
        for f in rdir.glob("*.html"):
            d_val = parse_date_from_name(f.name)
            if d_val:
                html_files.append((d_val, f))
        distinct_dates = sorted(list({d for d, _ in html_files}))
        # 保留最近 5 期的 html 报告（约覆盖最近一周交易日，移动端体验与历史概要完好）
        keep_count = keep_recent_days
        keep_html_dates = set(distinct_dates[-keep_count:]) if len(distinct_dates) > keep_count else set(distinct_dates)
        for d_val, f in html_files:
            if d_val not in keep_html_dates and "最新" not in f.name and "latest" not in f.name:
                sz = safe_remove_file(f, dry_run=dry_run)
                record(f"历史 HTML 报告冗余副本 ({rdir.parent.name}/{rdir.name})", sz, 1)

    # -------------------------------------------------------------
    # 8. 清理 data/ 过期 .bak 备份（严格保留有效实时行情，且备份每种至少保留 1 份最新底单）
    # -------------------------------------------------------------
    data_dir = PROJECT_ROOT / "data"
    if data_dir.exists():
        # candidate 临时文件
        cand_files = list(data_dir.glob("*.candidate.csv"))
        for cf in cand_files:
            sz = safe_remove_file(cf, dry_run=dry_run)
            record("data/ 历史 candidate 临时数据", sz, 1)

        # bak 备份文件分组
        bak_files = [f for f in data_dir.iterdir() if f.is_file() and (".bak" in f.name or f.name.endswith(".conflict.bak"))]
        groups = {}
        for f in bak_files:
            # 提取前缀，如 price_history_cache.csv
            prefix = f.name.split(".bak")[0].split(".conflict.bak")[0]
            groups.setdefault(prefix, []).append(f)

        for prefix, flist in groups.items():
            flist.sort(key=lambda x: x.stat().st_mtime)
            # 严格保留最后 1 份最新的备份文件作为回滚底单，删除更早期的重复备份
            for f in flist[:-1]:
                sz = safe_remove_file(f, dry_run=dry_run)
                record("data/ 历史过期冗余备份 (每种保留最新1份)", sz, 1)

    # -------------------------------------------------------------
    # 9. 根目录临时/测试日志清理
    # -------------------------------------------------------------
    for f in PROJECT_ROOT.iterdir():
        if f.is_file():
            if f.name.endswith(".log") or f.name.startswith(".env.bak") or f.name in [
                "ui_dump.xml", "ui_now.xml",
                "source_extracted.docx", "source_extracted.md",
                "source_paragraphs.txt", "source_unescaped.txt"
            ]:
                sz = safe_remove_file(f, dry_run=dry_run)
                record("根目录临时调试日志与文档残留", sz, 1)

    # -------------------------------------------------------------
    # 输出清理明细报告
    # -------------------------------------------------------------
    print(f"\n{'类别名称':<35} | {'处理数量':<8} | {'释放空间 (MB)':<12}")
    print("-" * 65)
    for cat, val in stats.items():
        mb = val["size"] / (1024 * 1024)
        print(f"{cat:<35} | {val['count']:<8} | {mb:10.2f} MB")
    print("-" * 65)
    total_gb = total_freed / (1024 * 1024 * 1024)
    print(f"总计可释放空间: {total_gb:.2f} GB ({total_freed / (1024 * 1024):.2f} MB)")
    print("=" * 65)

    if dry_run:
        print("\n提示：当前为预演模式。若要执行实际删除，请在命令行中增加 --execute 参数。")
    else:
        print("\n✅ 安全清理已顺利完成！工作区已释放相应空间。")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="量化项目工作区安全瘦身工具")
    parser.add_argument("--execute", action="store_true", help="执行实际清理删除操作（默认为预演）")
    parser.add_argument("--keep-days", type=int, default=5, help="保留最近审计日志的天数 (默认 5 天)")
    args = parser.parse_args()

    clean_workspace(dry_run=not args.execute, keep_recent_days=args.keep_days)
