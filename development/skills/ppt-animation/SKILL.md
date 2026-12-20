---
name: ppt-animation
description: Build explainer or teaching slides and step-by-step animations for hardware topics (RTL, FPGA, chip design) as LibreOffice-Impress-compatible .pptx or code-driven video, with a fixed rulebook - storyboard first, no floating labels, one value visible at a time, formula then term by term, outputs on a block's right edge, only the title in the top-left corner. Use for "slide", "create hardware teaching slides, animations or explanatory videos", "ppt", "animation", "explainer".
---

# ppt-animation - explainer slides and animation

Apply every rule, every time. When rules conflict: correctness > clarity > aesthetics.

## 0. Workflow - storyboard first
1. **Storyboard** before building anything, as a table:
   `# | slide title | objects on screen | what appears or changes in this step | narration (speech) | figure source`.
   Keep on-slide text minimal; the explanation goes in the narration column. Wait for the author to approve the storyboard.
2. **Draft 2-3 key slides or frames**, let the author check positions and pacing, then build the rest.
3. **Final export or render** only after the layout is approved.

## 1. Output format
- **Slides:** a `.pptx` that opens correctly in LibreOffice Impress (do not rely on PowerPoint-only features). Check by exporting with `soffice --headless --convert-to pdf deck.pptx` and looking at every page. Use the pptx skill to build the file when it is available.
- **Animation inside slides:** prefer *build slides* - each step is its own slide that repeats the previous one with exactly one change. They look identical in Impress, in PDF and in a video export. Use real entrance animations only when asked, limited to Appear/Fade, and check them in Impress.
- **Video:** code-driven (Python, Manim, HTML canvas - whatever the author uses), with every position, size and timing in one parameter block at the top of the script so it can be edited directly. Render preview stills at the key timestamps for checking; render the full video only after the layout is approved.
- **RTL figures** follow the rtl-block-diagram skill.

## 2. Labels and annotations
- No floating labels: every label clearly belongs to, or annotates, one specific object (attached, adjacent, or with a leader line).
- An annotation never appears before the object it describes.
- Short names, no overlapping figures, enough whitespace.

## 3. Stepping through values and formulas
- When stepping through values, showing a new item hides the previous one.
- For a formula: show the whole formula first, then an arrow moves term by term, with each term's value shown next to it.

## 4. Signals and states
- All output signals leave a block's right edge, with the signal name above the wire.
- An output shared through a MUX is one wire whose name changes with the active state, not separate arrows.
- A system state is shown by swapping the slide title, not by a floating all-caps label.

## 5. Titles and topic focus
- The top-left corner holds only one text: the slide title. Any second heading goes elsewhere or is dropped.
- When one topic is picked from a list (e.g. one TDC method), the other items are removed and the picked name moves to the top-left corner as the title, and stays there until that topic's section is finished.

## 6. Look and pacing
- Teaching slides in English by default; follow the author’s requested language when specified.
- Simple layout, light colours, little text; the figure carries the main idea and the key takeaway is emphasised.
- Motion has a purpose (reveal, compare, follow the data); no decorative motion.
- Pacing is explicit per step (duration in the parameter block or one build slide per step) so the author controls it.

## 7. Checklist - the author confirms before export
- [ ] Storyboard approved; narration carries the explanation, slides carry little text
- [ ] Every label is attached to its object; no annotation appears before its object
- [ ] Stepping shows only the current value; formulas shown whole first, then term by term
- [ ] Outputs leave right edges with names above the wires; a MUX output is one wire whose name changes
- [ ] State changes are shown by swapping the title
- [ ] Top-left holds only the title; a picked topic stays there for its whole section
- [ ] RTL figures follow rtl-block-diagram
- [ ] Opens and renders correctly in LibreOffice Impress, or preview stills checked before the full render
