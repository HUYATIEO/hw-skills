# hw-research

Five skills support IC, FPGA, and AI-hardware papers from question to reviewer response. The author owns the claims and decisions. Each stage ends at a human review gate; see [HITL.md](HITL.md).

| Stage | Skill | Main deliverable | Gate |
|---|---|---|---|
| 0 | `hw-plan` | Research question, contribution, venue shortlist and experiment plan | G0 |
| 1 | `hw-litreview` | Verified related work and normalized SOTA table | G1 |
| 2 | `hw-write` | Background, architecture and implementation drafts | G2 |
| 3 | `hw-results` | Traceable experimental results, comparisons and limitations | G3 |
| 4 | `hw-write` | Introduction, conclusion and abstract after results stabilize | G4 |
| 5 | `hw-review` | Citation, formatting, AI-use and pre-submission checks | G5 |
| 6 | `hw-review` | Reviewer-response matrix and revised manuscript | G6 |

The optional `rtl-block-diagram` skill from the development collection can help with architecture figures. External research skills are not bundled; if installed separately, their output still needs verification and author review.

## Offline venue finder

Open [`venue-finder/index.html`](venue-finder/index.html) in a browser with the complete `research/skills/` directory beside it. The eight-question form ranks five matching venues from a 32-venue local database, explains evidence/format gaps, links the original venue sources, and downloads a Markdown report. The site is local and sends no answers to a server. Alternatively:

```bash
node research/skills/hw-plan/scripts/venue_score.js answers.json --md venue-shortlist.md
```

Run that command from the repository root. The score estimates **fit**, not acceptance probability. Tiers reflect this project's heuristic grouping, not official rankings. Dates and source links in the database document the source dataset; check the **current** CFP, author guidelines, page limits, fees, AI-use and preprint rules yourself before submission. To update a venue, edit `skills/hw-plan/references/venues-db.js`, update its sources and checked date, and run the tests.

## Paper project

`hw-plan` creates a separate folder for each paper. Subsequent skills extend it:

```text
<paper>/
  STATUS.md            G0–G6 human review record
  plan.md              question, contribution, venue and experiments
  lit/sota_table.csv   prior work with measurement types
  refs.bib             read and verified papers
  refs-candidates.bib  unverified suggestions
  results/             provenance.yaml, reports/, metrics/, figures/
  paper/main.tex       IEEEtran manuscript
  review/              self-review.md, response.md
```

Example requests: “Plan an FPGA FMCW radar accelerator paper targeting TCAS-I”; “Build a SOTA table from these eight PDFs and label measurement methods”; “Extract metrics from `results/reports/R07`”; “Review my manuscript for the current venue”; “Draft a response matrix from these reviewer comments.” The author verifies citations, experiments and reviewer decisions at every stage.

| Utility | Purpose |
|---|---|
| `skills/hw-plan/scripts/venue_score.js` | Shared offline browser and Node.js venue scoring. |
| `skills/hw-results/scripts/extract_metrics.py` | Parse Vivado, Quartus and LibreLane reports with file/line provenance; distinguish estimated power and derived Fmax. |
| `skills/hw-review/scripts/check_paper.py` | Check LaTeX for missing/unverified citations, TODOs, unreviewed AI text and unsourced numbers; assist AI-use disclosure. |

```bash
python3 research/tests/run_tests.py
```

Python 3 is sufficient for the Python tools; Node.js is needed for venue scoring. No third-party Python packages are required.
