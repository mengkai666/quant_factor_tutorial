"""Recompose an existing daily report offline, preserving its original source."""
from pathlib import Path
import argparse
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "src"))
from mainline_report_layout import VERSION, write_report_pages


def restructure(path):
    path = Path(path).resolve()
    output = ROOT / "output"
    relative = path.relative_to(output)
    backup = output / ".report_layout_sources" / relative
    document = path.read_text(encoding="utf-8")
    if f'data-report-layout="{VERSION}"' in document:
        if not backup.exists():
            raise ValueError(f"Cannot recompose without original source: {backup}")
        document = backup.read_text(encoding="utf-8")
    else:
        backup.parent.mkdir(parents=True, exist_ok=True)
        backup.write_text(document, encoding="utf-8")
    result = write_report_pages(document, path, site_mode=path.parent.name == "reports")
    if f'data-report-layout="{VERSION}"' not in result:
        raise ValueError("Report lacks the review/decision sections required for recomposition")
    path.write_text(result, encoding="utf-8")
    print(f"Updated {path}; {len(document.encode('utf-8')):,} -> {len(result.encode('utf-8')):,} bytes")
    print(f"Original: {backup}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", type=Path)
    args = parser.parse_args()
    restructure(args.path)
