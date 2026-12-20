# G2 and G4 — Writing

Legend: **[H]** author confirms · **[AI→H]** AI prepares evidence, author verifies · **⛔** stop condition.

## G2 — Background, architecture and implementation

### Stop conditions
- ⛔ Architecture diagram and RTL disagree about blocks or control logic: fix diagram or RTL.
- ⛔ Design rationale invents a reason the author did not actually use: correct it.

### Checklist
- [ ] [H] Diagram corresponds to RTL modules, includes control logic, and shows the main data flow.
- [ ] [H] Design rationale states real alternatives considered and tradeoffs behind the decisions.
- [ ] [AI→H] I checked each complexity, memory, bandwidth and critical-path formula.
- [ ] [H] Pseudocode matches the implemented RTL.
- [ ] [H] Background is sufficient for adjacent-field readers without repeating basic textbook material.
- [ ] [AI→H] Device/node, tool versions, clocks and bit widths are complete and sourced.
- [ ] [H] I revised AI-drafted text and marked it `AI-REVIEWED`.

Author approval G2: ____________________  Date: __________

## G4 — Abstract, introduction and conclusion (write last)

### Stop conditions
- ⛔ G3 results have not been approved: defer numerical claims in the abstract.
- ⛔ An abstract number differs from the results table: correct it.

### Checklist
- [ ] [AI→H] Numbers in the abstract, introduction and conclusion match sourced results.
- [ ] [H] The introduction's contribution agrees with G0 or a documented change in `STATUS.md`.
- [ ] [H] Each contribution is backed by a result.
- [ ] [H] Claims such as “first”, “best” or “state of the art” have been checked.
- [ ] [H] The abstract stands alone, covers problem → method → numbers → significance, and meets venue limits.
- [ ] [H] Index terms fit the venue.
- [ ] [H] I revised AI-drafted text and marked it `AI-REVIEWED`.

Author approval G4: ____________________  Date: __________
