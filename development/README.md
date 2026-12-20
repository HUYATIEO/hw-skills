# hw-development

Skills for hardware design and teaching:

| Skill | Use | Output |
|---|---|---|
| `rtl-block-diagram` | Draw a hierarchical RTL block diagram. | `.drawio` and `.png`; blocks correspond to RTL modules. |
| `ppt-animation` | Build hardware lectures, explanatory slides, or animations. | LibreOffice Impress-compatible `.pptx` or a code-rendered video. |

Both skills finish with a checklist for the author to review before exporting. Install them for Codex, Gemini CLI, or Claude Code with `python3 scripts/install_skills.py --agent all --skills rtl-block-diagram ppt-animation --scope project --target /path/to/project` from the repository root. See the [main README](../README.md) for other installation options.
