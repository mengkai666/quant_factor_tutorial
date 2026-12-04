"""同步移动端前端资产到各 App 壳 (sync_mobile_assets.py)

只做「资产同步」这一件事，不触发 aapt2 / d8 / apksigner 全链路构建，
方便改完 mobile_app/index.html 后快速验证 Android / Flutter 壳。

与 tools/build_apk.py 第 1 步保持完全一致的行为：
  1. mobile_app/{index.html,bundle.json,version.json,manifest.json} -> android_app/assets/
  2. 由 bundle.json 生成离线首帧注入文件 bundle.js
     (`window.__INITIAL_BUNDLE__ = {...}`)，同时回写 mobile_app/bundle.js
  3. 同步 index.html 到 flutter_app 资源目录（若存在）

用法:
    python tools/sync_mobile_assets.py
"""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MOBILE_APP = PROJECT_ROOT / "mobile_app"
ANDROID_ASSETS = PROJECT_ROOT / "android_app" / "assets"
FLUTTER_ASSETS = PROJECT_ROOT / "flutter_app" / "assets"

ASSET_FILES = ["index.html", "bundle.json", "version.json", "manifest.json", "icon-192.png", "icon-512.png", "history_index.json", "history_index.js", "operations.html", "operations.json", "operations-data.js"]


def _safe_copy2(src: str | Path, dst: str | Path) -> None:
    """兼容 Windows 内存映射锁 (WinError 1224) 的安全文件复制。"""
    src_p, dst_p = Path(src), Path(dst)
    try:
        shutil.copy2(src_p, dst_p)
        return
    except OSError:
        pass
    try:
        if dst_p.exists():
            dst_p.unlink()
        shutil.copy2(src_p, dst_p)
    except OSError:
        pass


def _safe_write_text(path: Path, content: str) -> None:
    try:
        path.write_text(content, encoding="utf-8")
        return
    except OSError:
        pass
    try:
        if path.exists():
            path.unlink()
        path.write_text(content, encoding="utf-8")
    except OSError:
        pass


def update_version_manifest() -> dict:
    """根据当前 index.html 与 bundle.json 自动生成 version.json 并回写 APP_UI_BUILD 与时间戳。"""
    import hashlib
    import json
    import re
    index_path = MOBILE_APP / "index.html"
    bundle_path = MOBILE_APP / "bundle.json"

    b_meta = {}
    if bundle_path.exists():
        try:
            b_meta = json.loads(bundle_path.read_text(encoding="utf-8")).get("meta", {})
        except Exception:
            pass
    bundle_updated_at = str(b_meta.get("updated_at", ""))

    html_text = index_path.read_text(encoding="utf-8")
    normalized = re.sub(r"const APP_UI_BUILD = '[^']*';", "const APP_UI_BUILD = '__HASH__';", html_text)
    normalized = re.sub(r"const APP_UI_UPDATED_AT = '[^']*';", "const APP_UI_UPDATED_AT = '__TS__';", normalized)
    ui_hash = hashlib.sha256(normalized.encode("utf-8")).hexdigest()[:10]
    ui_build = f"1.2.{ui_hash}"
    new_html = re.sub(
        r"const APP_UI_BUILD = '[^']*';",
        f"const APP_UI_BUILD = '{ui_build}';",
        html_text,
        count=1,
    )
    new_html = re.sub(
        r"const APP_UI_UPDATED_AT = '[^']*';",
        f"const APP_UI_UPDATED_AT = '{bundle_updated_at}';",
        new_html,
        count=1,
    )
    if new_html != html_text:
        _safe_write_text(index_path, new_html)

    ver_data = {
        "ui_build": ui_build,
        "bundle_version": b_meta.get("version", "1.2.0"),
        "bundle_date": b_meta.get("date", ""),
        "bundle_updated_at": bundle_updated_at,
        "report_date": b_meta.get("report_date", ""),
        "target_date": b_meta.get("target_date", ""),
    }
    _safe_write_text(
        MOBILE_APP / "version.json",
        json.dumps(ver_data, ensure_ascii=False, indent=2),
    )
    print(f"✅ 生成 version.json (ui_build={ui_build}, bundle_updated_at={ver_data['bundle_updated_at']})")
    return ver_data


APK_EMBED_REPORT_DAYS = 7
APK_EMBED_CROWD_DAYS = 1
APK_EMBED_HISTORY_DAYS = 10


def sync_slim_android_reports_and_history() -> None:
    """精简同步 APK 内置研报与历史切片，将 70MB+ 安装包瘦身至 < 10MB。

    - 保留全部 dates 的 manifest.json / manifest.js，老日期研报自动按需从云端/局域网加载；
    - android_app/assets/reports 仅保留最近 7 个交易日 plan/cb/mainline 及最近 1 天 crowd；
    - android_app/assets/history 仅保留最近 10 个交易日 JSON 快照。
    """
    import re

    date_re = re.compile(r"(\d{4}-\d{2}-\d{2})")

    # 1. 精简 reports
    src_reports = MOBILE_APP / "reports"
    dst_reports = ANDROID_ASSETS / "reports"
    if src_reports.exists():
        if dst_reports.exists():
            shutil.rmtree(dst_reports, ignore_errors=True)
        dst_reports.mkdir(parents=True, exist_ok=True)

        for meta_name in ("manifest.json", "manifest.js"):
            mf = src_reports / meta_name
            if mf.exists():
                _safe_copy2(mf, dst_reports / meta_name)

        by_type: dict[str, list[tuple[str, Path]]] = {"plan": [], "cb": [], "mainline": [], "crowd": []}
        for f in src_reports.iterdir():
            if not f.is_file() or any(ord(c) > 127 for c in f.name):
                continue
            m = date_re.search(f.name)
            if not m:
                continue
            for pfx in by_type:
                if re.fullmatch(rf"{pfx}_\d{{4}}-\d{{2}}-\d{{2}}\.html", f.name):
                    by_type[pfx].append((m.group(1), f))
                    break

        kept_reports = 0
        for pfx, items in by_type.items():
            limit = APK_EMBED_CROWD_DAYS if pfx == "crowd" else APK_EMBED_REPORT_DAYS
            items.sort(key=lambda x: x[0], reverse=True)
            for _, f in items[:limit]:
                _safe_copy2(f, dst_reports / f.name)
                if pfx == 'mainline':
                    day = date_re.search(f.name).group(1)
                    for kind in ('data', 'structure', 'research'):
                        companion = src_reports / f'mainline_{kind}_{day}.html'
                        if companion.exists():
                            _safe_copy2(companion, dst_reports / companion.name)
                kept_reports += 1
        chart_asset = src_reports / 'echarts.min.js'
        if chart_asset.exists():
            _safe_copy2(chart_asset, dst_reports / chart_asset.name)
        print(f"✅ 精简同步到 android_app/assets/reports (内置 {kept_reports} 篇近期研报)")

    # 2. 精简 history
    src_hist = MOBILE_APP / "history"
    dst_hist = ANDROID_ASSETS / "history"
    if src_hist.exists():
        if dst_hist.exists():
            shutil.rmtree(dst_hist, ignore_errors=True)
        dst_hist.mkdir(parents=True, exist_ok=True)
        hist_files = []
        for f in src_hist.glob("bundle_*.json"):
            m = date_re.search(f.name)
            if m:
                hist_files.append((m.group(1), f))
        hist_files.sort(key=lambda x: x[0], reverse=True)
        for _, f in hist_files[:APK_EMBED_HISTORY_DAYS]:
            _safe_copy2(f, dst_hist / f.name)
        print(f"✅ 精简同步到 android_app/assets/history (内置近 {min(len(hist_files), APK_EMBED_HISTORY_DAYS)} 日历史快照)")


def sync() -> int:
    if not MOBILE_APP.exists():
        print(f"❌ 未找到 {MOBILE_APP}")
        return 1

    # 同步新版抱团预案长文并重建 reports/manifest.js（确保不写死）
    try:
        from sync_all_reports_manifest import sync_all_reports, build_and_save_manifest
        sync_all_reports()
        build_and_save_manifest()
    except Exception as exc:
        print(f"  ⚠️ 研报清单同步提示: {exc}")

    # Materialize the generated status page and settings link before copying assets.
    import os
    sys.path.insert(0, str(PROJECT_ROOT / "src"))
    from operations_service import OperationsService
    OperationsService(PROJECT_ROOT, data_dir=Path(os.environ.get("QF_DATA_DIR") or PROJECT_ROOT / "data")).export()
    update_version_manifest()
    ANDROID_ASSETS.mkdir(parents=True, exist_ok=True)
    copied = []
    for name in ASSET_FILES:
        src = MOBILE_APP / name
        if not src.exists():
            print(f"  ⚠️ 跳过缺失文件 {name}")
            continue
        _safe_copy2(src, ANDROID_ASSETS / name)
        copied.append(name)
    print(f"✅ 同步到 android_app/assets: {', '.join(copied)}")

    # 精简同步历史与研报目录，控制 APK 体积 < 10 MB
    sync_slim_android_reports_and_history()

    # 离线首帧注入：与 build_apk.py 一致
    bundle_json = MOBILE_APP / "bundle.json"
    if bundle_json.exists():
        content = bundle_json.read_text(encoding="utf-8")
        payload = f"window.__INITIAL_BUNDLE__ = {content};\n"
        _safe_write_text(ANDROID_ASSETS / "bundle.js", payload)
        _safe_write_text(MOBILE_APP / "bundle.js", payload)
        print(f"✅ 生成 bundle.js 离线注入 ({len(payload) / 1024:.0f} KB)")
    else:
        print("  ⚠️ 无 bundle.json，跳过 bundle.js 生成")

    if FLUTTER_ASSETS.parent.exists():
        FLUTTER_ASSETS.mkdir(parents=True, exist_ok=True)
        for name in ASSET_FILES:
            src = MOBILE_APP / name
            if src.exists():
                _safe_copy2(src, FLUTTER_ASSETS / name)
        print("✅ 同步到 flutter_app/assets")
    else:
        print("  ℹ️ 无 flutter_app/assets，跳过")

    # 同步静态站点副本（GitHub Pages 的 mobile 入口）
    site_mobile = PROJECT_ROOT / "output" / "site" / "mobile"
    if site_mobile.parent.exists():
        shutil.copytree(MOBILE_APP, site_mobile, dirs_exist_ok=True, copy_function=_safe_copy2)
        print("✅ 同步到 output/site/mobile")

    return 0


if __name__ == "__main__":
    sys.exit(sync())
