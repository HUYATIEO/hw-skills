---
name: hw-write
description: Writing stages of an IC/FPGA/AI-hardware paper in IEEEtran LaTeX - Stage 2 (gate G2) Background, Proposed Architecture with design rationale and analysis, Implementation; Stage 4 (gate G4, written last) Abstract, Introduction, Conclusion. Provides the IEEE paper skeleton. Use for "write an IEEE paper, architecture section, introduction or abstract", "IEEEtran template".
---

All bundled paths (`assets/`, `references/`, `scripts/`, `checklist.md`) are relative to the directory containing this `SKILL.md`. Resolve that directory before running a command; the paper project can be elsewhere. Follow the author’s requested response language.

# hw-write - Stages 2 and 4: write the paper (gates G2, G4)

Writing order is not reading order:
**Stage 2** Background -> Architecture -> Implementation (gate G2) -> *Stage 3 results with hw-results (G3)* -> **Stage 4** Introduction -> Conclusion -> Abstract last (gate G4).

## Human-in-the-loop rules (always)
1. You prepare, the author decides. Never tick a checklist item, a gate or a STATUS.md row. You may write `READY FOR REVIEW` next to a gate.
2. No invented facts. Every number in the text has a source on the same line: `% SRC:R07` (entry in results/provenance.yaml) or a `\cite{}` with location. Missing -> `\TODO{source?}`.
3. No invented references: cite only keys in `refs.bib`.
4. Mark AI prose: wrap every block you draft in `% AI-DRAFT(hw-write)` ... `% END-AI`. The author rewrites it and changes the marker to `% AI-REVIEWED(hw-write)`; hw-review turns that list into the AI-use disclosure.
5. Never invent design rationale. *Why* the author chose a design is their knowledge: ask, then write what they say.
6. Stop at the gate: finish each stage by showing the matching part of `checklist.md` and wait.
7. Never process a manuscript the author is reviewing for someone else.

## Setup (first run)
- If `paper/main.tex` does not exist, copy `assets/main.tex` (IEEEtran, journal mode; switch to `conference` if needed) and an empty `refs.bib`.
- Read `plan.md` (contribution sentence, venue) and `STATUS.md`. If G0 is not signed, say so and ask whether to continue.

## Stage 2 - Background, Architecture, Implementation (G2)
Follow `references/sections.md`. In short:
1. **Background**: only what a reader outside the narrow sub-field needs to follow the architecture (e.g. the radar/CNN processing chain being accelerated). No textbook material.
2. **Proposed Architecture**
   - *Overview* with Fig. 1-style block diagram. Draw it with the **rtl-block-diagram** skill so blocks map 1:1 to RTL modules.
   - *Design rationale*: alternatives considered and the trade-off that decided each key choice. Interview the author; do not guess.
   - *Analysis*: complexity, memory footprint, bandwidth, critical path, scalability - with formulas the reader can check.
   - Pseudo-code (`algorithmic`) only where it clarifies control/dataflow; it must match the RTL.
3. **Implementation**: target device/node, tool versions, clocking, precision, optimizations specific to FPGA/ASIC.
4. Gate G2: show the G2 part of `checklist.md`, set `READY FOR REVIEW`, stop.

## Stage 4 - Introduction, Conclusion, Abstract (G4)
Only after G3 (results) is signed, because these sections repeat the final numbers.
1. **Introduction**: problem -> gap (with numbers) -> key idea in 1-2 sentences -> 3-4 contributions as a list -> headline results -> paper organization.
2. **Conclusion**: restate contributions with the key numbers, limitations in one sentence, concrete future work. No new claims.
3. **Abstract** (last): problem -> method -> quantitative results -> significance, within the venue word limit, standalone (no citations, no undefined acronyms).
4. **Index Terms**: 4-8 IEEE-style keywords.
5. Consistency: every number in Abstract/Introduction/Conclusion must equal the one in the results tables (same `SRC`).
6. Gate G4: show the G4 part of `checklist.md`, set `READY FOR REVIEW`, stop.

## Style
See `references/sections.md` -> "IEEE style". Prefer short sentences, active voice ("we"), consistent terminology and units (SI, space before unit), every acronym defined once.
