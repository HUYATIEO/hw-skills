# IEEE policies that matter when AI helps (last checked 2026-12-20)

Re-check the current wording before each submission: policies change. Main sources:
- IEEE Circuits and Systems Society, "Using AI-Generated Content in an IEEE Article": https://ieee-cas.org/publications/using-ai-generated-content-ieee-article
- IEEE Author Center, submission and peer review policies: https://journals.ieeeauthorcenter.ieee.org/become-an-ieee-journal-author/publishing-ethics/guidelines-and-policies/submission-and-peer-review-policies/

## Authors
- AI-generated content in an article is allowed if it is disclosed in the **Acknowledgments** section. The disclosure names the AI system(s), the section(s) where AI was used, and briefly describes the level of use.
- Using AI only for editing and grammar enhancement is outside the scope of that requirement; disclosing it is recommended but not required.
- Authors remain responsible for all content, including AI-generated text: check facts, numbers and references yourself.

## Reviewers
- IEEE reviewers must not use a public AI platform, directly or indirectly, to generate content for a review: manuscripts under review are confidential. hw-skills refuses to process such manuscripts.

## Prior publication and preprints
- Disclose prior publications (e.g. a conference version) that are similar to the submitted article, and any concurrent submissions.
- Posting a preprint (e.g. arXiv, TechRxiv) does not by itself prevent submission to IEEE; follow the venue's posting policy and update the preprint after acceptance as required.

## Disclosure draft (edit to match what really happened)
```latex
\section*{Acknowledgment}
% Funding ...
The authors used Claude (Anthropic) to draft an initial version of
Section~II (Related Work) and to edit the language of Sections~I and~VII.
All AI-assisted text was rewritten and verified by the authors, and every
reference was checked against the original publication. No AI tool was used
to generate data, figures, or RTL code.
```
Build the section list from `check_paper.py` ("AI-assisted sections" in its output). If AI was used for figures or code that appear in the paper, say so.
