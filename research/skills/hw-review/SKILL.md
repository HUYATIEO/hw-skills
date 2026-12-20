---
name: hw-review
description: Stages 5-6 of an IC/FPGA/AI-hardware paper - pre-submission check (gate G5) with scripts/check_paper.py (missing or unverified citations, TODOs, numbers without SRC, unreviewed AI-DRAFT text), referee-style self-review of the author's OWN manuscript, number consistency, IEEE AI-use disclosure drafting, submission checklist; and rebuttal (gate G6) - parse reviewer comments into a response table and draft replies. Use for "review a manuscript before submission, prepare AI-use disclosure or draft reviewer responses", "rebuttal", "response letter".
---

All bundled paths (`assets/`, `references/`, `scripts/`, `checklist.md`) are relative to the directory containing this `SKILL.md`. Resolve that directory before running a command; the paper project can be elsewhere. Follow the author’s requested response language.

# hw-review - Stages 5-6: pre-submission and rebuttal (gates G5, G6)

## Hard rule - confidentiality
Use this skill **only on the author's own manuscript**. If the text is a paper the author was asked to review for a journal or conference, stop and say why: IEEE treats putting a manuscript under review into a public AI platform as a breach of confidentiality (see `references/ieee-policy.md`).

## Human-in-the-loop rules (always)
1. You prepare, the author decides. Never tick a checklist item, a gate or a STATUS.md row. You may write `READY FOR REVIEW` next to a gate.
2. No invented facts or references; new numbers need provenance (hw-results), new citations need the author's confirmation (hw-litreview).
3. Mark AI prose: `% AI-DRAFT(hw-review)` ... `% END-AI` in LaTeX, `<!-- AI-DRAFT(hw-review) -->` ... `<!-- END-AI -->` in Markdown.
4. Decisions to accept or rebut a reviewer comment are the author's.
5. Stop at the gate: finish by showing the matching part of `checklist.md` and wait.

## Stage 5 - pre-submission (G5)
1. **Automatic checks**:
   ```bash
   python3 <absolute-skill-directory>/scripts/check_paper.py paper/main.tex --status STATUS.md
   ```
   Errors (must fix): `\cite` keys missing from the .bib, cited entries still marked UNVERIFIED, `\TODO` left, unreviewed `AI-DRAFT` blocks. Warnings (author judges): numbers with units and no `% SRC`/`\cite` on the line, .bib entries without DOI/URL/eprint, unsigned gates. Show the output as-is.
2. **Consistency**: every number in Abstract, Introduction and Conclusion equals the results table value with the same `SRC`; contributions in the Introduction each map to evidence in Results.
3. **Self-review as three referees** on the author's own paper, calibrated to the target venue profile in `plan.md`:
   - *Domain expert*: novelty against the strongest prior work, missing references.
   - *Methodology*: fairness of comparisons (measurement type, normalization, precision, end-to-end vs core), ablation, reproducibility.
   - *Venue fit*: does the evidence match the venue's currency, is the paper the right length and shape.
   Output `review/self-review.md`: each weakness with severity (major/minor), location, and a suggested fix. Do not soften major issues.
4. **AI-use disclosure**: `check_paper.py` lists the sections with `AI-REVIEWED` blocks. Draft the Acknowledgment disclosure from that list following `references/ieee-policy.md` (system used, sections, level of use). The author edits and approves it.
5. **Submission items**: template and page limit, Index Terms, figure quality, author list and ORCID, disclosure of prior similar publications (conference versions), preprint status, cover letter draft (why this venue, what is new).
6. **Gate G5.** Show the G5 part of `checklist.md`, set `READY FOR REVIEW`, stop.

## Stage 6 - rebuttal (G6)
1. Split the decision letter into atomic comments; build `review/response.md` with a table: ID (R1.3), comment summary, type (clarity / experiment / related work / error / out of scope), proposed action, location of change, status.
2. The author decides agree / partially agree / rebut for every row. For new experiments, go back to hw-results (provenance first).
3. Draft responses with `references/rebuttal.md`: thank, answer directly, point to the exact change (section, page, line), quote the revised text when short. Polite, no arguing from emotion.
4. Check that every comment has a response and every promised change exists in the manuscript; run `check_paper.py` again; update the AI-use disclosure if AI was used during revision.
5. **Gate G6.** Show the G6 part of `checklist.md`, set `READY FOR REVIEW`, stop.

## Optional companion (max one per stage)
- G5: ARS `/ars-citation-check` (github.com/Imbad0202/academic-research-skills) for a second citation-existence pass.
- G6: ARS `/ars-revision-coach` to structure the revision roadmap.
