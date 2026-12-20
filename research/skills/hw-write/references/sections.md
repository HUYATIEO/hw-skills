# Section guide for IEEE hardware papers

Order of the paper (journal; letters/conference papers may merge II into I and V into IV):

| # | Section | Must contain | Common reviewer complaint |
|---|---|---|---|
| - | Title | The key idea + the application/metric; no hype words | Vague or overclaiming |
| - | Abstract (write last) | problem -> method -> numbers -> significance | No numbers |
| - | Index Terms | 4-8 keywords | - |
| I | Introduction | problem -> gap -> idea -> contributions (list) -> headline results -> organization | Gap not shown with evidence |
| II | Related Work | taxonomy, comparison, difference from this work | A list of papers |
| III | Background | only what the architecture needs | Too long / textbook |
| IV | Proposed Architecture | overview figure, design rationale, analysis, pseudo-code if useful | Describes *what*, never *why* |
| V | Implementation | device/node, tools, clocking, precision, optimizations | Missing details to reproduce |
| VI | Experimental Results | A. setup, B. results, C. ablation, D. comparison with SOTA, E. discussion & limitations | Unfair comparison, no ablation |
| VII | Conclusion | contributions + numbers, limitation, future work | New claims |
| - | Acknowledgment | funding; AI-use disclosure (IEEE requires it for AI-generated content) | Missing disclosure |
| - | References | only read, verified works | Fabricated or mismatched entries |
| - | Appendix | proofs, extra tables | - |

## Introduction template (paragraph by paragraph)
1. Context and problem, with one quantitative pain point and a citation.
2. Why existing approaches fall short - the gap, with numbers from prior work.
3. Key idea in 1-2 sentences ("In this paper, we ...").
4. Contributions as an itemized list (3-4 items), each testable.
5. Headline results with the comparison baseline.
6. Organization ("Section II reviews ...").

## Proposed Architecture
- Start with the overview figure and walk the main datapath left to right.
- For each key block: function, why this design (alternatives + trade-off), cost.
- Analysis subsection: formulas for latency/throughput, memory, bandwidth; state assumptions.
- Keep names identical to the figure and to RTL module names.

## Experimental Results
- **Setup**: board/device or node, tool + version, constraints, precision, dataset/split, measurement method and equipment, code link + commit.
- **Results**: resources/area, Fmax/timing, power (measured or estimated - say which), accuracy on hardware, throughput (peak vs sustained, core vs end-to-end).
- **Ablation**: change one technique at a time under identical conditions.
- **Comparison**: SOTA table with measurement-type labels and stated normalization.
- **Discussion & limitations**: why the results look the way they do; where the design is weaker.

## IEEE style
- Numbers and units: SI units, a space before the unit (`\SI{1.2}{\watt}` or `1.2~W`), consistent significant digits.
- Define each acronym once, at first use, in the abstract and again in the body.
- "Fig. 3", "Table II", "Section IV", "(5)" for equations; tables use Roman numerals in IEEE style.
- Citations are not nouns: "Chen et al. [5] proposed", not "[5] proposed".
- Avoid: "very", "novel" (show it), "obviously", unquantified "significantly".
- Tense: present for what the paper does, past for what was measured.
