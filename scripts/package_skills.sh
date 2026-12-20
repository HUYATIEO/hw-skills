#!/usr/bin/env bash
# Build standalone skill ZIPs and Claude plugin ZIPs from this local clone.
set -euo pipefail
cd "$(dirname "$0")/.."
python3 - <<'PY'
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path.cwd()
for group in ('research', 'development'):
    for skill in sorted((root / group / 'skills').iterdir()):
        if not (skill / 'SKILL.md').is_file():
            continue
        out = root / 'dist' / 'skills' / (skill.name + '.zip')
        out.parent.mkdir(parents=True, exist_ok=True)
        with ZipFile(out, 'w', ZIP_DEFLATED) as z:
            for path in sorted(skill.rglob('*')):
                if path.is_file() and '__pycache__' not in path.parts and path.suffix != '.pyc':
                    z.write(path, Path(skill.name) / path.relative_to(skill))
        print(out.relative_to(root))
    out = root / 'dist' / 'plugins' / (f'hw-{group}.zip')
    out.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(out, 'w', ZIP_DEFLATED) as z:
        for path in sorted((root / group).rglob('*')):
            if path.is_file() and '__pycache__' not in path.parts and path.suffix != '.pyc' and '.git' not in path.parts:
                z.write(path, path.relative_to(root / group))
    print(out.relative_to(root))
PY
