---
name: hw-litreview
description: Stage 1 (gate G1) of an IC/FPGA/AI-hardware paper - collect and verify prior work, build the state-of-the-art comparison table (sota_table.csv) with measurement-type labels and declared normalization, group prior work into a taxonomy, and draft the Related Work section in IEEE style citing only verified refs.bib entries. Use for "related work", "literature review", "survey related work and compare with prior research".
---

All bundled paths (`assets/`, `references/`, `scripts/`, `checklist.md`) are relative to the directory containing this `SKILL.md`. Resolve that directory before running a command; the paper project can be elsewhere. Follow the author’s requested response language.

# hw-litreview - Stage 1: related work + SOTA table (gate G1)

Goal: a comparison the reviewer cannot attack as unfair, and a Related Work section that *compares* rather than lists.

## Human-in-the-loop rules (always)
1. You prepare, the author decides. Never tick a checklist item, a gate or a STATUS.md row. You may write `READY FOR REVIEW` next to a gate.
2. No invented facts. Every number copied from a paper carries its location (`[key, Tab. III]`, `[key, Fig. 9]`, `[key, p. 6]`). No location -> leave the cell empty and add `TODO(source?)`.
3. No invented references. `refs.bib` holds only papers the author has read. Anything you find goes to `refs-candidates.bib` with `note = {UNVERIFIED}`; move it only after the author confirms.
4. Mark AI prose: in LaTeX wrap drafted text in `% AI-DRAFT(hw-litreview)` ... `% END-AI`.
5. Stop at the gate: finish by showing `checklist.md` (G1) and wait.
6. Never process a manuscript the author is reviewing for someone else.

## Workflow
1. **Collect.** Start from what the author gives (PDFs, .bib, list). If search tools exist (web search, OpenAlex, arXiv, or the ARS `deep-research` skill), search for missing strong work and add finds to `refs-candidates.bib` as UNVERIFIED. Where a DOI/arXiv lookup tool is available, check each candidate exists and that title, authors, year and venue match; report mismatches.
2. **Extract** each read paper into `lit/sota_table.csv` (template in `assets/`). Copy values exactly with their units; one row per design point. Fill `measurement_type` with one of: `measured-silicon`, `measured-board`, `post-PnR`, `post-synthesis`, `simulation`, `estimate`. Put the source location in `source_loc`.
3. **Normalize** only after the author picks a method from `references/normalization.md`. Put normalized values in separate `norm_*` columns and the method in `norm_method`; never overwrite reported values.
4. **Fairness check** (report problems, do not fix silently):
   - different precision, dataset or accuracy target across rows;
   - measured vs. estimated values side by side without a label;
   - FPGA power from vendor estimators next to measured power;
   - ASIC numbers from different nodes/voltages without normalization;
   - throughput of the compute core vs. end-to-end throughput with I/O.
5. **Taxonomy.** Group prior work into 3-5 categories along design axes (e.g. dataflow, precision, memory hierarchy, target device). For each: what it does, its limitation, how the author's work differs. Ask the author to confirm the differences - they know the work; you only propose.
6. **Draft Related Work** into `paper/main.tex` (or `paper/sections/related.tex`) following `references/related-work.md`, with `\cite{}` keys from `refs.bib` only.
7. **Gate G1.** Show `checklist.md`, set `READY FOR REVIEW` for G1 in STATUS.md, stop.

## Optional companion (max one)
- ARS `deep-research` (lit-review mode) from github.com/Imbad0202/academic-research-skills for a broad first search. Its output is still UNVERIFIED here.
