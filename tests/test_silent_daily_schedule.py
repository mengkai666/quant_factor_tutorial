# -*- coding: utf-8 -*-
"""盘后每日自动更新静默运行单元测试。"""
from __future__ import annotations

from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
if str(ROOT / "tools") not in sys.path:
    sys.path.insert(0, str(ROOT / "tools"))

import daily_auto_update as dau
import setup_daily_schedule as sds


def test_setup_schedule_uses_pythonw_without_cmd_wrapper(tmp_path, monkeypatch):
    fake_py = tmp_path / "python.exe"
    fake_pyw = tmp_path / "pythonw.exe"
    fake_py.write_text("", encoding="utf-8")
    fake_pyw.write_text("", encoding="utf-8")

    monkeypatch.setattr(sys, "executable", str(fake_py))
    captured_calls: list[list[str]] = []

    def _fake_schtasks(args: list[str]):
        captured_calls.append(list(args))
        return subprocess.CompletedProcess(["schtasks", *args], 0, stdout="SUCCESS", stderr="")

    monkeypatch.setattr(sds, "_run_schtasks", _fake_schtasks)

    rc = sds.install_tasks(local_only=False)
    assert rc == 0
    assert len(captured_calls) == 2
    for call in captured_calls:
        tr_idx = call.index("/TR") + 1
        tr_cmd = call[tr_idx]
        assert "cmd /c" not in tr_cmd.lower()
        assert str(fake_pyw) in tr_cmd
        assert "--publish" in tr_cmd


def test_daily_auto_update_run_step_sets_utf8_and_no_window(monkeypatch):
    seen: dict = {}

    def _fake_run(cmd, **kwargs):
        seen["cmd"] = cmd
        seen["kwargs"] = kwargs
        return subprocess.CompletedProcess(cmd, 0, stdout="✅ ok\n", stderr="")

    monkeypatch.setattr(subprocess, "run", _fake_run)
    monkeypatch.setattr(dau, "_log", lambda *_a, **_kw: None)

    ok = dau._run_step("测试步骤", ["python.exe", "-V"])
    assert ok is True
    assert seen["kwargs"]["env"]["PYTHONUTF8"] == "1"
    assert seen["kwargs"]["env"]["PYTHONIOENCODING"] == "utf-8"
    assert seen["kwargs"]["creationflags"] == getattr(subprocess, "CREATE_NO_WINDOW", 0)


def test_ensure_headless_stdio_handles_none_streams(monkeypatch):
    monkeypatch.setattr(sys, "stdout", None)
    monkeypatch.setattr(sys, "stderr", None)
    try:
        dau._ensure_headless_stdio()
        assert sys.stdout is not None
        assert sys.stderr is not None
        sys.stdout.write("silent ok\n")
    finally:
        for attr in ("stdout", "stderr"):
            st = getattr(sys, attr, None)
            if st is not None and not st.closed and getattr(st, "name", None):
                st.close()
