"""Atomic runtime records and one writer across the HTTP server and daily CLI."""
from __future__ import annotations

from contextlib import contextmanager
from copy import deepcopy
from datetime import datetime
import json
import os
from pathlib import Path
import tempfile
import threading
import time
import uuid
from zoneinfo import ZoneInfo


def timestamp() -> str:
    return datetime.now(ZoneInfo("Asia/Shanghai")).isoformat(timespec="seconds")


def atomic_json(path: Path, value: dict) -> None:
    atomic_text(path, json.dumps(value, ensure_ascii=False, indent=2, allow_nan=False) + "\n")


def atomic_text(path: Path, content: str) -> None:
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    name = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent,
                                         prefix=path.name + ".", suffix=".tmp", delete=False) as f:
            name = f.name
            f.write(content)
            f.flush()
            os.fsync(f.fileno())
        os.replace(name, path)
    finally:
        if name and os.path.exists(name):
            os.unlink(name)


def read_json(path: Path) -> dict:
    try:
        value = json.loads(Path(path).read_text(encoding="utf-8-sig"))
        return value if isinstance(value, dict) else {}
    except (OSError, ValueError):
        return {}


class JobBusy(RuntimeError):
    pass


class _WriterLock:
    """OS lock: released even when a process exits without cleanup."""

    def __init__(self, path: Path):
        path.parent.mkdir(parents=True, exist_ok=True)
        self.file = path.open("a+b")
        if self.file.seek(0, 2) == 0:
            self.file.write(b"0")
            self.file.flush()
        self.file.seek(0)
        try:
            if os.name == "nt":
                import msvcrt
                msvcrt.locking(self.file.fileno(), msvcrt.LK_NBLCK, 1)
            else:
                import fcntl
                fcntl.flock(self.file.fileno(), fcntl.LOCK_EX | fcntl.LOCK_NB)
        except OSError as exc:
            self.file.close()
            raise JobBusy("已有更新任务正在运行") from exc

    def close(self):
        self.file.close()


class JobTracker:
    def __init__(self, directory: Path):
        self.directory = Path(directory)
        self.path = self.directory / "job.json"
        self.lock_path = self.directory / "writer.lock"
        self._guard = threading.RLock()
        self._lease = None
        self._state = {}

    def current(self) -> dict:
        with self._guard:
            state = read_json(self.path) or {"status": "idle", "steps": []}
            if state.get("status") == "running":
                try:
                    lease = _WriterLock(self.lock_path)
                except JobBusy:
                    return state
                try:
                    state = read_json(self.path)
                    if state.get("status") == "running":
                        state.update(status="interrupted", finished_at=timestamp(),
                                     message="上次更新进程已退出，请重新运行更新。")
                        for step in state.get("steps", []):
                            if step.get("status") == "running":
                                step["status"] = "interrupted"
                        atomic_json(self.path, state)
                finally:
                    lease.close()
            return state

    def begin(self, name: str) -> dict:
        with self._guard:
            if self._lease is not None:
                raise JobBusy("已有更新任务正在运行")
            lease = _WriterLock(self.lock_path)
            self._state = {"job_id": uuid.uuid4().hex, "name": name, "status": "running",
                           "started_at": timestamp(), "finished_at": None, "steps": [], "message": ""}
            try:
                atomic_json(self.path, self._state)
            except BaseException:
                lease.close()
                raise
            self._lease = lease
            return deepcopy(self._state)

    @contextmanager
    def step(self, name: str):
        with self._guard:
            item = {"name": name, "status": "running", "started_at": timestamp()}
            self._state["steps"].append(item)
            atomic_json(self.path, self._state)
        try:
            yield
        except BaseException:
            item.update(status="failed", finished_at=timestamp())
            atomic_json(self.path, self._state)
            raise
        else:
            item.update(status="succeeded", finished_at=timestamp())
            atomic_json(self.path, self._state)

    def finish(self, status: str = "succeeded", message: str = "") -> None:
        with self._guard:
            try:
                self._state.update(status=status, message=message, finished_at=timestamp())
                atomic_json(self.path, self._state)
            finally:
                if self._lease:
                    self._lease.close()
                    self._lease = None


class AlertJournal:
    """Record state changes, not every poll; keep a bounded persistent history."""

    def __init__(self, path: Path):
        self.path = Path(path)
        self._guard = threading.Lock()

    def update(self, issues: list[dict], observed_at: str) -> dict:
        with self._guard:
            # HTTP reads and a separate exporting process share the same journal.
            for attempt in range(100):
                try:
                    lease = _WriterLock(self.path.with_suffix(".lock"))
                    break
                except JobBusy:
                    if attempt == 99:
                        raise
                    time.sleep(0.01)
            try:
                return self._update(issues, observed_at)
            finally:
                lease.close()

    def _update(self, issues: list[dict], observed_at: str) -> dict:
        stored = read_json(self.path)
        previous = stored.get("active", {})
        active = {item["key"]: item for item in issues}
        history = stored.get("history", [])
        for key, issue in active.items():
            if previous.get(key) != issue:
                history.append({**issue, "state": "opened" if key not in previous else "changed",
                                "observed_at": observed_at})
        for key, issue in previous.items():
            if key not in active:
                history.append({**issue, "state": "resolved", "observed_at": observed_at})
        result = {"active": active, "history": history[-200:]}
        if result != stored:
            atomic_json(self.path, result)
        return {"active": list(active.values()), "history": list(reversed(result["history"]))}
