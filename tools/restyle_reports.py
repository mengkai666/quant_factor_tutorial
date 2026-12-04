"""Refresh report styling without regenerating market data (offline, reversible)."""
import argparse
from datetime import datetime
import hashlib
import json
from pathlib import Path
import sys
import zipfile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'src'))
from report_theme import apply_report_theme, report_paths, strip_report_theme


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, default=ROOT / 'output')
    parser.add_argument('--site-dir', type=Path)
    args = parser.parse_args()
    output = args.output_dir.resolve()
    site = (args.site_dir or output / 'site').resolve()
    backup = output / 'theme_backups' / datetime.now().strftime('%Y%m%d_%H%M%S')
    backup.mkdir(parents=True, exist_ok=True)
    manifest = []
    with zipfile.ZipFile(backup / 'originals.zip', 'w', zipfile.ZIP_DEFLATED) as archive:
        for i, path in enumerate(report_paths(output, site)):
            raw = path.read_bytes()
            original = raw.decode('utf-8')
            updated_text = apply_report_theme(original)
            if strip_report_theme(original) != strip_report_theme(updated_text):
                raise ValueError(f'Business content changed: {path}')
            updated = updated_text.encode('utf-8')
            if updated == raw:
                continue
            member = f'{i:04d}/{path.name}'
            archive.writestr(member, raw)
            manifest.append({'path': str(path), 'archive_member': member,
                             'before_sha256': hashlib.sha256(raw).hexdigest(),
                             'after_sha256': hashlib.sha256(updated).hexdigest()})
            path.write_bytes(updated)
    (backup / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'updated': len(manifest), 'backup': str(backup)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
