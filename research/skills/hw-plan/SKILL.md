---
name: hw-plan
description: Stage 0 (gate G0) of an IC/FPGA/AI-hardware research paper - turn an idea or early results into a paper plan - problem, gap, one-sentence contribution with numbers, target venue and the evidence it demands, sample-paper venue profile, experiment plan, STATUS.md tracker. Use when the user starts a new paper, asks which venue fits (TCAS, TVLSI, JSSC, ISSCC, DAC, FPGA, FCCM...), or says "plan a paper, choose a venue, or define the research contribution".
---

All bundled paths (`assets/`, `references/`, `scripts/`, `checklist.md`) are relative to the directory containing this `SKILL.md`. Resolve that directory before running a command; the paper project can be elsewhere. Follow the author’s requested response language.

# hw-plan - Stage 0: paper plan (gate G0)

Goal: decide *what the paper claims, where it goes, and what evidence must exist* before anyone writes prose.
Output lives in the author's paper project (see "Project layout" below).

## Human-in-the-loop rules (always)
1. You prepare, the author decides. Never tick a checklist item, a gate or a STATUS.md row. You may write `READY FOR REVIEW` next to a gate.
2. No invented facts. Numbers about prior work come from a paper the author can open (cite location, e.g. "[12, Tab. III]"); numbers about the author's work come from their results. Unknown -> write `TODO(source?)`, never a guess.
3. No invented references. Papers you find by search are *candidates* until the author confirms they exist and were read.
4. Mark AI prose: wrap what you draft in `<!-- AI-DRAFT(hw-plan) -->` ... `<!-- END-AI -->` (Markdown) so the author can rewrite it.
5. Stop at the gate: finish by showing `checklist.md` (G0) and wait. Do not start Stage 1 on your own.
6. Never process a manuscript the author is reviewing for someone else (IEEE treats this as a confidentiality breach).

## Workflow
1. **Interview** (max 5 questions per turn, in the author's language). Ask only what is missing:
   - What problem, for whom, and why now? What breaks or costs too much today (with a number)?
   - Best existing solution(s) and their numbers - which 2-3 papers would a reviewer compare against?
   - What is new: architecture idea, algorithm-hardware co-design, circuit technique, tool/method?
   - What evidence exists or will exist: measured silicon / board measurement / post-P&R / post-synthesis / simulation?
   - Constraints: deadline, page budget, co-authors, whether code can be open-sourced.
2. **Contribution sentence.** Draft 2-3 variants of:
   > "We propose **X**; by **Y**, it achieves **Z** (metric, value) - **N x** better than **[best prior work]** under **[same conditions]**."
   If no honest number can fill Z/N yet, say so: the plan becomes "get evidence first" (G0 stop condition).
3. **Contributions list.** 3-4 bullets, each *testable* and mapped to the table/figure that will prove it.
4. **Venue fit.** Score the venues instead of guessing:
   - Write the interview answers to `venue-answers.json` (fields: `topics`, `evidence`, `contrib`, `length`, `kind`, `goal`, `refs`, `question`; keys are listed in `references/venues-db.js`) and run
     `node <absolute-skill-directory>/scripts/venue_score.js venue-answers.json --md venue-shortlist.md`.
     Without Node, read `references/venues-db.js` and apply the same rules by hand. The author can also use the offline questionnaire `assets/venue-finder/index.html` bundled with this skill (or `research/venue-finder/index.html` in the repository).
   - Show the top 5 with reasons and gaps; recommend one primary and one fallback venue. State the gap between the evidence the venue expects and what the author has (e.g. ISSCC/ESSERC require measured silicon).
   - Use each venue's `official.criteria` as the venue-specific checklist in `plan.md`; the author ticks them, you never do. `references/venues.md` gives the short "evidence currency" overview.
   - The score is a fit estimate, not an acceptance probability, and the official data has a `checked` date: remind the author to read the venue's *current* CFP/author guidelines (page limit, template, AI policy, preprint policy) before deciding.
5. **Venue profile.** Ask the author for 10-15 recent papers of the target venue (or search if tools allow, marking results UNVERIFIED). Fill the profile table in `plan.md`: contribution type, metrics reported, baselines used, mandatory figures/tables, typical length, measurement type.
6. **Evidence plan.** List each experiment -> which contribution it supports -> which table/figure -> tool/board -> status. Flag missing evidence first.
7. **Create the project files** (if absent) from `assets/`: `STATUS.md`, `plan.md`. Fill only what the author confirmed; leave the rest as `TODO`.
8. **Gate G0.** Show `checklist.md`, mark `READY FOR REVIEW` for G0 in STATUS.md, and stop.

## Project layout (shared by all hw-skills)
```
<paper>/
  STATUS.md            gates G0-G6, only the author ticks
  plan.md              this stage
  lit/                 sota_table.csv, notes/ (hw-litreview)
  refs.bib             only papers the author has read
  refs-candidates.bib  found but not yet verified/read
  results/             provenance.yaml, reports/, metrics/, figures/ (hw-results)
  paper/main.tex       IEEEtran skeleton (hw-write)
  review/              self-review.md, response.md (hw-review)
```

## Next stage
After the author signs G0: hw-litreview (Stage 1). Results experiments may run in parallel with hw-results.
