"""盘后每日自动更新全链路调度脚本 (tools/daily_auto_update.py)

功能：
  1. 执行 `python src/mobile_service.py` 采集当日最新复盘、连板天梯、财联社电报、美股映射与明日预案；
  2. 执行 `python tools/sync_mobile_assets.py` 同步多端静态资产与精简安卓资产目录；
  3. 可选 `--publish`：执行 `python tools/publish_to_github_io.py` 推送至 GitHub Pages 云端；
  4. 可选 `--rebuild-apk`：执行 `python tools/build_apk.py` 重编精简 APK 安装包；
  5. 所有运行过程同步记录到 `logs/daily_update.log`。
"""

from __future__ import annotations

import argparse
import datetime
import os
import subprocess
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
LOG_DIR = PROJECT_ROOT / "logs"
LOG_FILE = LOG_DIR / "daily_update.log"
sys.path.insert(0, str(PROJECT_ROOT / "src"))
from operations_service import OperationsService
from runtime_state import JobBusy


def _ensure_headless_stdio() -> None:
    """pythonw.exe 静默运行时 stdout/stderr 可能为 None，统一兜底并设置 UTF-8。"""
    for attr in ("stdout", "stderr"):
        stream = getattr(sys, attr, None)
        if stream is None:
            setattr(sys, attr, open(os.devnull, "w", encoding="utf-8"))
        elif hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(encoding="utf-8", errors="replace")
            except Exception:
                pass


def _resolve_child_python() -> str:
    """子进程需捕获标准输出写入日志；配合 CREATE_NO_WINDOW 无弹窗运行。"""
    exe = Path(sys.executable)
    if exe.name.lower() == "pythonw.exe":
        sibling_py = exe.with_name("python.exe")
        if sibling_py.exists():
            return str(sibling_py)
    return str(exe)


def _log(msg: str) -> None:
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    if getattr(sys, "stdout", None) is not None:
        try:
            print(line, flush=True)
        except Exception:
            pass
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def _run_step(name: str, cmd: list[str]) -> bool:
    _log(f"▶ 开始步骤: {name} ({' '.join(cmd)})")
    env = os.environ.copy()
    env["PYTHONUTF8"] = "1"
    env["PYTHONIOENCODING"] = "utf-8"
    proc = subprocess.run(
        cmd,
        cwd=str(PROJECT_ROOT),
        env=env,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
    )
    if proc.stdout:
        for ln in proc.stdout.strip().splitlines()[-12:]:
            _log(f"  | {ln}")
    if proc.returncode != 0:
        _log(f"❌ 步骤失败: {name} (exit={proc.returncode})")
        if proc.stderr:
            for ln in proc.stderr.strip().splitlines()[-12:]:
                _log(f"  ! {ln}")
        return False
    _log(f"✅ 步骤完成: {name}")
    return True


def main(argv: list[str] | None = None) -> int:
    _ensure_headless_stdio()
    os.chdir(PROJECT_ROOT)
    parser = argparse.ArgumentParser(description="量化投研终端盘后每日自动更新脚本")
    parser.add_argument("--publish", action="store_true", help="同步完成后自动推送至 GitHub Pages 云端")
    parser.add_argument("--rebuild-apk", action="store_true", help="同步完成后重新编译签名精简 APK")
    args = parser.parse_args(argv)

    _log("=" * 60)
    _log("🚀 触发量化投研终端盘后每日更新流程")

    py = _resolve_child_python()
    steps: list[tuple[str, list[str]]] = [
        ("采集当日数据并构建最新 bundle.json", [py, str(PROJECT_ROOT / "src" / "mobile_service.py")]),
        ("同步多端资产与精简 APK 静态目录", [py, str(PROJECT_ROOT / "tools" / "sync_mobile_assets.py")]),
    ]
    if args.publish:
        steps.append(("推送云端 GitHub Pages", [py, str(PROJECT_ROOT / "tools" / "publish_to_github_io.py")]))
    if args.rebuild_apk:
        steps.append(("重新编译签名精简 APK", [py, str(PROJECT_ROOT / "tools" / "build_apk.py")]))

    service = OperationsService(PROJECT_ROOT, data_dir=Path(os.environ.get("QF_DATA_DIR") or PROJECT_ROOT / "data"))
    try:
        service.jobs.begin("盘后每日更新")
    except JobBusy:
        _log("已有更新任务正在运行，本次不重复执行。")
        return 2
    try:
        for name, cmd in steps:
            with service.jobs.step(name):
                if not _run_step(name, cmd):
                    raise RuntimeError("更新步骤失败")
    except Exception:
        service.jobs.finish("failed", "每日更新失败，请查看 logs/daily_update.log 后重试。")
        _log("⚠️ 每日更新流程中断，请检查上述报错日志。")
        return 1
    except BaseException:
        service.jobs.finish("interrupted", "每日更新被中断，请重新运行。")
        raise
    else:
        service.jobs.finish()
    finally:
        service.export()

    _log("🎉 盘后每日更新流程全部执行成功！")
    return 0


if __name__ == "__main__":
    sys.exit(main())
