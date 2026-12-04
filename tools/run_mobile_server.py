"""Serve cached mobile reports immediately; refresh through a single background job."""
from __future__ import annotations

import argparse
import functools
import http.server
import json
import logging
import os
from pathlib import Path
import socket
import subprocess
import sys
import threading
from urllib.parse import unquote, urlsplit

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT / "src"))

from operations_service import OperationsService
from runtime_state import JobBusy

logger = logging.getLogger("MobileServer")
PORT = 8088
ROUTES = {
    "/api/operations/latest": None,
    "/api/decision/latest": "decision", "/api/quality/latest": "quality",
    "/api/focus-pool/latest": "focus-pool", "/api/reports/latest": "reports",
    "/api/jobs/current": "jobs", "/api/alerts/latest": "alerts",
    "/api/strategy-evidence/latest": "strategy-evidence",
}


class MobileRuntime:
    def __init__(self, root=PROJECT_ROOT, *, refresh=None, data_dir=None):
        self.root = Path(root)
        self.service = OperationsService(self.root, data_dir=data_dir)
        self.refresh = refresh or self._refresh

    def _refresh(self):
        log = self.root / "output" / "runtime" / "refresh.log"
        with log.open("a", encoding="utf-8") as handle:
            result = subprocess.run([sys.executable, str(self.root / "src" / "mobile_service.py")],
                                    cwd=self.root, stdout=handle, stderr=subprocess.STDOUT, timeout=900)
        if result.returncode:
            raise RuntimeError(f"数据更新退出码 {result.returncode}；详情见 output/runtime/refresh.log。")

    def start_refresh(self) -> tuple[dict, bool]:
        try:
            job = self.service.jobs.begin("更新移动端数据")
        except JobBusy:
            return self.service.jobs.current(), False
        try:
            threading.Thread(target=self._run, name="mobile-refresh", daemon=False).start()
        except Exception:
            self.service.jobs.finish("failed", "无法启动后台刷新任务。")
            raise
        return job, True

    def _run(self):
        try:
            with self.service.jobs.step("采集数据并生成移动端报告"):
                self.refresh()
        except Exception:
            logger.exception("Refresh failed")
            self.service.jobs.finish("failed", "数据更新失败，请查看 output/runtime/refresh.log 后重试。")
        else:
            self.service.jobs.finish()
        try:
            self.service.export()
        except Exception:
            logger.exception("Could not export operations snapshot")


class CustomHTTPHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, runtime: MobileRuntime, **kwargs):
        self.runtime = runtime
        super().__init__(*args, directory=str(runtime.root), **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()

    def _json(self, value, status=200):
        body = json.dumps(value, ensure_ascii=False, allow_nan=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_POST(self):
        if urlsplit(self.path).path != "/api/refresh":
            return self._json({"status": "not_found"}, 404)
        return self._start_refresh()

    def _start_refresh(self):
        job, started = self.runtime.start_refresh()
        self._json({"status": job["status"], "started": started, "job": job,
                    "message": "已开始后台更新" if started else "已有更新任务正在执行",
                    "status_url": "/api/jobs/current"}, 202)

    def do_HEAD(self):
        return self.do_GET()

    def do_GET(self):
        path = urlsplit(self.path).path
        if path in ("/", "/index.html"):
            self.send_response(302)
            self.send_header("Location", "/mobile_app/index.html")
            self.end_headers()
            return
        if path in ROUTES:
            name = ROUTES[path]
            return self._json(self.runtime.service.snapshot() if name is None else self.runtime.service.resource(name))
        if path == "/api/refresh" and self.command != "HEAD":
            return self._start_refresh()  # Existing callers may still use GET.
        if path.startswith("/api/"):
            return self._json({"status": "not_found"}, 404)
        resolved = Path(self.translate_path(path)).resolve()
        roots = [self.runtime.root / "mobile_app", self.runtime.root / "output"]
        allowed = any(resolved.is_relative_to(root.resolve()) for root in roots)
        relative = unquote(path).replace("\\", "/").split("/")
        if (not allowed or any(part.startswith(".") for part in relative if part)
                or resolved.is_relative_to((self.runtime.root / "output" / "runtime").resolve())):
            return self._json({"status": "not_found"}, 404)
        return super().do_GET() if self.command != "HEAD" else super().do_HEAD()

    def list_directory(self, path):
        self.send_error(404, "Directory listing is disabled")
        return None


def create_server(runtime, host="127.0.0.1", port=PORT):
    return http.server.ThreadingHTTPServer((host, port), functools.partial(CustomHTTPHandler, runtime=runtime))


def get_lan_ips():
    try:
        return [ip for ip in socket.gethostbyname_ex(socket.gethostname())[2] if not ip.startswith("127.")] or ["127.0.0.1"]
    except OSError:
        return ["127.0.0.1"]


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=PORT)
    parser.add_argument("--refresh", action="store_true", help="启动后在后台更新数据")
    args = parser.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
    runtime = MobileRuntime(data_dir=Path(os.environ.get("QF_DATA_DIR") or PROJECT_ROOT / "data"))
    httpd = create_server(runtime, args.host, args.port)
    runtime.service.export()
    if args.refresh:
        runtime.start_refresh()
    print(f"移动端：http://localhost:{args.port}/mobile_app/", flush=True)
    print(f"运行与数据状态：http://localhost:{args.port}/mobile_app/operations.html", flush=True)
    for ip in get_lan_ips():
        print(f"局域网：http://{ip}:{args.port}/mobile_app/", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
