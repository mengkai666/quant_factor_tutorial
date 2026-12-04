"""Windows 盘后每日自动定时任务管理脚本 (tools/setup_daily_schedule.py)

默认在每个交易工作日（周一至周五）注册两个定时更新任务：
  - QuantTerminal_Daily_1830 : 18:30 执行全量盘后数据采集 + 资产同步 (+ 可选 --publish)
  - QuantTerminal_Daily_2130 : 21:30 晚间复盘报告出炉后再次自动同步更新

用法:
  python tools/setup_daily_schedule.py --install          # 注册默认 18:30 & 21:30（含 --publish）
  python tools/setup_daily_schedule.py --install --local-only  # 仅本地更新不推 GitHub
  python tools/setup_daily_schedule.py --status           # 查询已注册定时任务状态
  python tools/setup_daily_schedule.py --remove           # 卸载定时任务
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
UPDATER = PROJECT_ROOT / "tools" / "daily_auto_update.py"

TASKS = [
    ("QuantTerminal_Daily_1830", "18:30"),
    ("QuantTerminal_Daily_2130", "21:30"),
]


def _resolve_silent_python() -> str:
    """优先选用无控制台窗口的 pythonw.exe，确保 Windows 计划任务完全后台静默运行。"""
    exe = Path(sys.executable)
    if exe.name.lower() == "pythonw.exe":
        return str(exe)
    pyw = exe.with_name("pythonw.exe")
    return str(pyw) if pyw.exists() else str(exe)


def _run_schtasks(args: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(
        ["schtasks", *args],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )


def install_tasks(local_only: bool = False) -> int:
    pyw = _resolve_silent_python()
    extra = "" if local_only else " --publish"
    # 直接通过 pythonw.exe 启动调度脚本，不经由 cmd /c，彻底消除黑框弹窗
    tr_cmd = f'"{pyw}" "{UPDATER}"{extra}'

    for name, at_time in TASKS:
        res = _run_schtasks([
            "/Create",
            "/TN", name,
            "/SC", "WEEKLY",
            "/D", "MON,TUE,WED,THU,FRI",
            "/ST", at_time,
            "/TR", tr_cmd,
            "/F",
        ])
        if res.returncode == 0:
            print(f"✅ 已注册定时任务 {name} (周一至周五 {at_time})")
        else:
            print(f"❌ 注册定时任务 {name} 失败: {res.stderr or res.stdout}")
            return 1
    return 0


def remove_tasks() -> int:
    for name, _ in TASKS:
        res = _run_schtasks(["/Delete", "/TN", name, "/F"])
        if res.returncode == 0:
            print(f"🗑️ 已卸载定时任务 {name}")
        else:
            print(f"ℹ️ 定时任务 {name} 未找到或已卸载")
    return 0


def show_status() -> int:
    found = 0
    for name, _ in TASKS:
        res = _run_schtasks(["/Query", "/TN", name, "/FO", "LIST"])
        if res.returncode == 0:
            found += 1
            print(f"--- {name} ---")
            print(res.stdout.strip())
        else:
            print(f"--- {name} ---: 未注册")
    return 0 if found > 0 else 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="管理量化终端每日自动更新 Windows 定时任务")
    parser.add_argument("--install", action="store_true", help="注册工作日 18:30 与 21:30 定时任务")
    parser.add_argument("--remove", action="store_true", help="删除定时任务")
    parser.add_argument("--status", action="store_true", help="查看当前定时任务状态")
    parser.add_argument("--local-only", action="store_true", help="仅本地更新，不推送 GitHub Pages")
    args = parser.parse_args(argv)

    if args.remove:
        rc = remove_tasks()
        if args.status:
            show_status()
        return rc
    if args.install:
        rc = install_tasks(local_only=args.local_only)
        if rc == 0 and args.status:
            show_status()
        return rc
    return show_status()


if __name__ == "__main__":
    sys.exit(main())
