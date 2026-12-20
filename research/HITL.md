# Human review and decision gates

AI may search, extract, organize, draft, and cross-check. **Authors decide and remain responsible for the research and submission.** These are workflow gates for the paper project; the author can explicitly authorize subsequent work after reviewing the evidence.

## Rules for all research skills

1. AI prepares evidence and can mark a stage `READY FOR REVIEW`; only the author signs a gate or checks author-only items.
2. Never fabricate numbers. Link our results to a run ID in `results/provenance.yaml` and external results to a precise source location such as `[key, Tab. III]`. If unknown, write `\\TODO{source?}`.
3. Do not invent references. Suggested papers stay in `refs-candidates.bib` with `note = {UNVERIFIED}` until the author verifies and reads them.
4. Mark AI-drafted LaTeX with `% AI-DRAFT(<skill>)` and `% END-AI`. After author revision, use `% AI-REVIEWED(<skill>)`; review the venue's current AI disclosure policy.
5. End each stage with its checklist and clearly state what needs the author's judgment before proceeding.
6. Do not upload confidential third-party manuscripts obtained for peer review to an AI service without authorization under the venue's rules.

| Marker | Meaning |
|---|---|
| `[H]` | Author alone confirms. |
| `[AI→H]` | AI prepares evidence; author verifies it. |
| `⛔` | Stop condition to resolve before submission or the dependent stage. |
| `% SRC:R07` | Number traces to run R07 in `provenance.yaml`. |
| `% CITE:[key, Tab. II]` | Number traces to a precise location in prior work. |
| `HYPOTHESIS:` | AI-suggested explanation awaiting author review. |
| `confirmed_by_author: true` | Author confirmation only. |

| Gate | Stage | Skill | Checklist |
|---|---|---|---|
| G0 | Plan and venue | hw-plan | [checklist](skills/hw-plan/checklist.md) |
| G1 | Literature and SOTA | hw-litreview | [checklist](skills/hw-litreview/checklist.md) |
| G2 | Architecture and methods | hw-write | [checklist](skills/hw-write/checklist.md) |
| G3 | Experimental results | hw-results | [checklist](skills/hw-results/checklist.md) |
| G4 | Final narrative | hw-write | [checklist](skills/hw-write/checklist.md) |
| G5 | Pre-submission review | hw-review | [checklist](skills/hw-review/checklist.md) |
| G6 | Reviewer response | hw-review | [checklist](skills/hw-review/checklist.md) |

The AI does not sign a gate, assert unmeasured data, silently move unverified references into `refs.bib`, invent design intent, decide how to respond to a reviewer, or submit/contact editors on the author's behalf without an explicit request. Record important decisions and their dates in `STATUS.md`.
