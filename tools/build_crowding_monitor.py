"""Build the standalone crowding/index/abnormal monitor and its main-page entry."""
import argparse
from datetime import datetime
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
from crowding_monitor import embed_existing, export_report, select_baseline
from crowding_monitor_data import TZ, collect, read


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--as-of', default=datetime.now(TZ).date().isoformat())
    parser.add_argument('--refresh', action='store_true', help='读取公开API并保存独立证据；只允许当日')
    parser.add_argument('--focus', nargs='*', default=['002148'], help='额外关注代码；默认北纬科技')
    parser.add_argument('--embed', action='store_true', help='更新本地主页面及站点latest入口，保留备份')
    args = parser.parse_args()
    output = ROOT / 'output'
    evidence = None
    if args.refresh:
        path = collect(args.as_of, output, baseline=select_baseline(args.as_of, output), focus=args.focus)
        evidence = read(path)
    result = export_report(args.as_of, output_dir=output, evidence=evidence)
    if args.embed:
        result['embedded'] = embed_existing(args.as_of, output_dir=output)
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
