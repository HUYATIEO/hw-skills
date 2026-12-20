# hw-skills

Reusable, local-first skills for **IC, FPGA, and AI-hardware research and development**. Every skill contains its `SKILL.md` and all of its own scripts, references, and assets.

| Collection | Skills | Details |
|---|---|---|
| [`research/`](research/) | `hw-plan`, `hw-litreview`, `hw-write`, `hw-results`, `hw-review` | Publication planning, literature, writing, provenance, and pre-submission review with human decision gates. See [research/README.md](research/README.md) and [HITL.md](research/HITL.md). |
| [`development/`](development/) | `rtl-block-diagram`, `ppt-animation` | RTL architecture diagrams and hardware teaching slides/animations. See [development/README.md](development/README.md). |

## Install after cloning

```bash
git clone https://github.com/HUYATIEO/hw-skills.git
cd hw-skills
python3 scripts/install_skills.py --agent all --scope project --target /path/to/your/project
```

This copies all seven complete skill folders into `/path/to/your/project/.agents/skills/` for Codex and Gemini CLI and `/path/to/your/project/.claude/skills/` for Claude Code. It creates directories but never overwrites an existing skill. Run `python3 scripts/install_skills.py --help` to choose `--agent codex|gemini|claude|all`, `--scope user`, or a subset of skills. For project scope, open your AI tool **in the target project**, restart or reload skill discovery, and select the skill by name. Gemini CLI may require trusting the workspace (`/trust`) and confirming skill activation.

| Environment | Project skills | User skills | Verify |
|---|---|---|---|
| OpenAI Codex | `.agents/skills/<name>/` | `~/.agents/skills/<name>/` | Start a fresh Codex session and invoke `$hw-plan`. |
| Gemini CLI | `.agents/skills/<name>/` | `~/.gemini/skills/<name>/` | `/skills list`, then `/skills reload` if needed. |
| Claude Code | `.claude/skills/<name>/` | `~/.claude/skills/<name>/` | Start a new session and invoke `/hw-plan`. |

The installer uses only the Python standard library and works offline after cloning. Python 3 and Node.js are needed to run the included research utilities; the browser questionnaire works offline without either. Installing a skill does not automatically provide a web browser, EDA tools, LaTeX, PowerPoint, or access to paywalled papers. The agent should report unavailable capabilities instead of inventing results.

### Claude plugin marketplace

The existing marketplace remains available for Claude Code:

```text
/plugin marketplace add HUYATIEO/hw-skills
/plugin install hw-research@hw-skills
/plugin install hw-development@hw-skills
```

Or run `claude --plugin-dir ./research --plugin-dir ./development` from this clone. Do not install both marketplace and copied skills in the same Claude session unless you want duplicate names.

### Web products

A local Git clone by itself cannot install skills into ChatGPT, Claude on the web, or Gemini on the web. On eligible **ChatGPT** accounts, use Plugins → Skills → Add → Upload from your computer with a **single-skill ZIP** from `dist/skills/` (run `bash scripts/package_skills.sh`). The ZIPs in `dist/plugins/` contain **Claude plugin** metadata, not a ChatGPT plugin manifest; do not import them as ChatGPT plugins. Availability depends on the plan and workspace settings. Claude web/Desktop installation and Gemini web customization follow their current product controls; use local CLI paths when the web product lacks a compatible upload surface. These workflows never bypass account permissions.

## Venue finder

Open [`research/venue-finder/index.html`](research/venue-finder/index.html) directly from the clone, or host the repository with GitHub Pages. It uses the bundled venue database and scoring script through relative paths, needs no network or backend, and exports a Markdown shortlist. Rankings are heuristic **venue-fit scores**, not predictions of acceptance; venue criteria are paraphrased from linked sources and require checking against the current call for papers.

## Packaging and verification

```bash
bash scripts/package_skills.sh
python3 research/tests/run_tests.py
python3 scripts/test_install.py
```

The packaging command creates one self-contained ZIP per skill under `dist/skills/` and Claude plugin ZIPs under `dist/plugins/`. Keep the full repository for the offline venue finder and shared tests. The required human review of scientific claims, citations, venue policies, and final submissions is described in [research/HITL.md](research/HITL.md).

MIT license: [LICENSE](LICENSE).
