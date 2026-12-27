"""将最新 mobile_app/bundle.json 与 history_index.json 自动同步至云端量化终端。

环境变量：
  CLOUD_SYNC_URL: 云端服务基础地址（例如 https://quant-terminal.cloud.run）
  CLOUD_SYNC_KEY: 与服务端 BUNDLE_SYNC_KEY 一致的同步密钥

当任一环境变量未设置时，平滑跳过并返回退出码 0，不影响既有 GitHub Pages 跑批。
"""
from __future__ import annotations

import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
BUNDLE_PATH = BASE_DIR / "mobile_app" / "bundle.json"
HISTORY_PATH = BASE_DIR / "mobile_app" / "history_index.json"


def build_payload(bundle_path: Path = BUNDLE_PATH, history_path: Path = HISTORY_PATH) -> dict:
    raw = json.loads(bundle_path.read_text(encoding="utf-8"))
    history = json.loads(history_path.read_text(encoding="utf-8")) if history_path.is_file() else []
    # 只推送轻量核心模块，跳过 1MB+ 的 tab_dingpan，避免云端请求体积过大
    return {
        "bundle": {
            "meta": raw.get("meta", {}),
            "mood": raw.get("tab_mood", {}),
            "crowding": raw.get("tab_crowding", {}),
            "strategy": raw.get("tab_strategy", {}),
            "focus": raw.get("tab_focus", []),
        },
        "history": history,
    }


def main() -> int:
    sync_url = (os.environ.get("CLOUD_SYNC_URL") or "").strip().rstrip("/")
    sync_key = (os.environ.get("CLOUD_SYNC_KEY") or "").strip()
    if not sync_url or not sync_key:
        print("ℹ 未配置 CLOUD_SYNC_URL / CLOUD_SYNC_KEY，跳过云端同步。")
        return 0

    if not BUNDLE_PATH.is_file():
        print(f"⚠ 未找到 {BUNDLE_PATH}，跳过云端同步。")
        return 0

    payload = build_payload()
    body = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    endpoint = f"{sync_url}/api/sync/bundle"
    print(f"▶ 正在同步最新数据包至 {endpoint} ({len(body) // 1024} KB) ...")

    req = urllib.request.Request(
        endpoint,
        data=body,
        method="POST",
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "x-sync-key": sync_key,
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            resp_text = resp.read().decode("utf-8", errors="replace")
            print(f"✔ 云端同步成功 (HTTP {resp.status}): {resp_text}")
            return 0
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", errors="replace")
        print(f"✘ 云端同步失败 (HTTP {exc.code}): {detail}", file=sys.stderr)
        return 1
    except Exception as exc:
        print(f"✘ 云端同步异常: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
