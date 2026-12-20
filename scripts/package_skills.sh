#!/usr/bin/env bash
# Build one ZIP per skill (folder at the top level of the ZIP) for upload to
# Claude on the web/desktop: Plugins -> Add -> Upload plugin.
set -euo pipefail
cd "$(dirname "$0")/.."
SKILLS=plugins/hw-skills/skills
mkdir -p dist
for d in "$SKILLS"/*/; do
  name=$(basename "$d")
  rm -f "dist/$name.zip"
  (cd "$SKILLS" && zip -qr "../../../dist/$name.zip" "$name" -x '*/__pycache__/*' '*.pyc')
  echo "dist/$name.zip"
done
