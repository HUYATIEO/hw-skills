# G3 — Experimental results

Legend: **[H]** author confirms · **[AI→H]** AI prepares evidence, author verifies · **⛔** stop condition.

## Stop conditions
- ⛔ A result has no `R##` record in `results/provenance.yaml`: keep it out of the paper.
- ⛔ Estimated values are compared with others' measurements without a label: fix the comparison.
- ⛔ Negative timing slack is reported as if the constrained clock were achieved: report an honest post-route metric.

## Checklist
- [ ] [AI→H] Every run records commit, tool version, constraints, command/script, report files and measurement method.
- [ ] [H] I checked the original reports for resources/area, Fmax, power and accuracy.
- [ ] [AI→H] I verified how each `derived` value, such as Fmax from period and WNS, was calculated.
- [ ] [H] Power is explicitly measured or estimated; measured power lists instrument, method and inclusion of static power.
- [ ] [H] Hardware accuracy reflects deployed precision and matches comparison datasets/splits.
- [ ] [AI→H] Ablations vary one factor at a time under otherwise identical conditions.
- [ ] [AI→H] Figures are produced from data by scripts kept in the repository.
- [ ] [AI→H] SOTA normalization follows G1; the “This work” row labels measurement type.
- [ ] [H] I confirmed, corrected or removed each `HYPOTHESIS:` explanation.
- [ ] [H] Limitations honestly describe weaknesses.
- [ ] [H] I decided whether code/scripts are public and any link points to the right commit.
- [ ] [H] I revised AI-drafted text and marked it `AI-REVIEWED`.

Author approval G3: ____________________  Date: __________
