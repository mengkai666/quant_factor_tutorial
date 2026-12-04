"""Export the status page from local artifacts without fetching market data."""
from pathlib import Path
import os
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))

from operations_service import OperationsService


def main():
    snapshot = OperationsService(ROOT, data_dir=Path(os.environ.get("QF_DATA_DIR") or ROOT / "data")).export()
    print(f"状态页面：{ROOT / 'mobile_app' / 'operations.html'}")
    print(f"预案基准日：{snapshot['meta']['report_date']}；质量状态：{snapshot['quality']['status']}")
    evidence = snapshot['strategy_evidence']
    print(f"策略证据：{evidence['audit']['label']}；{evidence['summary']['validated']} / {evidence['summary']['total']} 项证据核验通过。")
    print(f"当前异常：{len(snapshot['alerts']['active'])}；本次未采集行情。")


if __name__ == "__main__":
    main()
