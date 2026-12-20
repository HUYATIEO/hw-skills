#!/usr/bin/env python3
"""Check the local install and independent skill packaging without network access."""
import subprocess
import tempfile
from pathlib import Path
from zipfile import ZipFile
from install_skills import ROOT, SKILLS

with tempfile.TemporaryDirectory() as tmp:
    target = Path(tmp) / 'project'
    target.mkdir()
    cmd = ['python3', str(ROOT / 'scripts/install_skills.py'), '--agent', 'all', '--scope', 'project', '--target', str(target)]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL)
    for base in (target / '.agents/skills', target / '.claude/skills'):
        assert {p.name for p in base.iterdir()} == set(SKILLS)
        for name in SKILLS:
            assert (base / name / 'SKILL.md').is_file()
    app = target / '.agents/skills/hw-plan/assets/venue-finder/index.html'
    assert app.is_file()
    for rel in ('../../references/venues-db.js', '../../scripts/venue_score.js'):
        assert (app.parent / rel).is_file(), rel
    marker = target / '.agents/skills/hw-plan/keep.txt'
    marker.write_text('preserve me')
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL)
    assert marker.read_text() == 'preserve me'
    subprocess.run(['bash', str(ROOT / 'scripts/package_skills.sh')], cwd=ROOT, check=True, stdout=subprocess.DEVNULL)
    for name in SKILLS:
        with ZipFile(ROOT / 'dist/skills' / f'{name}.zip') as z:
            assert f'{name}/SKILL.md' in z.namelist()
            assert f'{name}/references/venues-db.js' in z.namelist() if name == 'hw-plan' else True
    source_html = (ROOT / 'research/venue-finder/index.html').read_text()
    asset_html = (ROOT / 'research/skills/hw-plan/assets/venue-finder/index.html').read_text()
    assert asset_html == source_html.replace('../skills/hw-plan/references/venues-db.js', '../../references/venues-db.js').replace('../skills/hw-plan/scripts/venue_score.js', '../../scripts/venue_score.js')
    for group in ('research', 'development'):
        with ZipFile(ROOT / 'dist/plugins' / f'hw-{group}.zip') as z:
            assert '.claude-plugin/plugin.json' in z.namelist()
print('PASS: project install, asset paths, no-overwrite, standalone ZIPs and plugin ZIPs')
