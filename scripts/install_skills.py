#!/usr/bin/env python3
"""Copy complete hw-skills folders to local agent discovery paths, without overwrite."""
import argparse
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKILLS = {p.name: p for group in ('research', 'development') for p in sorted((ROOT / group / 'skills').iterdir()) if (p / 'SKILL.md').is_file()}


def destinations(agent, scope, target):
    base = Path(target).expanduser().resolve() if target else (Path.cwd() if scope == 'project' else Path.home())
    if scope == 'project':
        names = {'.agents/skills'} if agent in ('codex', 'gemini') else ({'.claude/skills'} if agent == 'claude' else {'.agents/skills', '.claude/skills'})
    else:
        names = {'codex': {'.agents/skills'}, 'gemini': {'.gemini/skills'}, 'claude': {'.claude/skills'}, 'all': {'.agents/skills', '.gemini/skills', '.claude/skills'}}[agent]
    return [base / name for name in sorted(names)]


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--agent', choices=('codex', 'gemini', 'claude', 'all'), default='all')
    parser.add_argument('--scope', choices=('project', 'user'), default='project')
    parser.add_argument('--target', help='Target project directory (project scope) or user home directory (user scope)')
    parser.add_argument('--skills', nargs='+', choices=sorted(SKILLS), default=sorted(SKILLS), help='Skill names to install')
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args(argv)
    for folder in destinations(args.agent, args.scope, args.target):
        for name in args.skills:
            source, dest = SKILLS[name], folder / name
            if dest.exists() or dest.is_symlink():
                print(f'SKIP existing {dest}')
                continue
            if args.dry_run:
                print(f'WOULD COPY {source} -> {dest}')
                continue
            folder.mkdir(parents=True, exist_ok=True)
            shutil.copytree(source, dest)
            print(f'COPIED {source} -> {dest}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
