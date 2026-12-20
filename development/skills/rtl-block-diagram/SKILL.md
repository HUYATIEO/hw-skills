---
name: "rtl-block-diagram"
description: "Draw hierarchy-style RTL block diagrams (draw.io + PNG) using Huy's rulebook: portable top, level colours, white data arrows, black control lines."
---

# RTL block diagram (hierarchy view)

Use whenever drawing an RTL block / hierarchy diagram. Apply every rule, every time.

## 0. Priority when rules conflict
correctness > architectural completeness > readability > aesthetics.
Never hide or invent a real signal to satisfy the layout; change the layout instead.

## 1. Content
- Diagram maps 1:1 to RTL modules (a file may hold several related modules). If the diagram needs a block the code lacks, refactor the code. If a module name needs explaining, rename the module.
- Top enclosure = technology-independent RTL top, portable to any FPGA or ASIC. No vendor IP, PHY or primitive-dependent blocks (PLL, clock dividers, serializers, I/O buffers), no physical PHY signals. Board parts live in a separate `<design>_<board>` wrapper, shown only in a separate platform view if needed.
- Show: main-datapath blocks; every block that decides who/when (scheduler, dispatch, arbiter, flow control, sequencing FSM) regardless of size; replicated units as stacked cards `xN`; shared and stage hand-off memories; external memory with its controller; clock-domain boundaries when >1 domain.
- Hide (zoom-in diagrams instead): pure functions with no policy (ROMs, CORDIC, 1/sqrt); memories private to one block; global clock/reset of a single domain.
- Ports go straight to the block that consumes/produces them, never ending at the enclosure edge.
- Overview: at most 3 levels; deeper levels in per-block zoom-in diagrams with the same rules.

## 2. Style
- Export `.drawio` plus `.png`, both generated from one layout source (e.g. a Python script that writes draw.io XML and renders the PNG with PIL).
- One font (Inter) for all blocks; text in the dark shade of the block hue.
- English names close to RTL module names, prefixes dropped.
- Colour = hierarchy level only; soft but lively; no grey; no dark saturated fills; 2 px border in a darker shade. Example palette: L0 #FFFBEB/#B45309/#78350F, L1 #DCFCE7/#15803D/#14532D, L2 #FCE7F3/#BE185D/#831843 (fill/border/text).
- Shape = block kind: memory = cylinder (draw.io `shape=cylinder3`), others = rounded rectangle.
- Enclosures solid, never dashed; the parent block is the enclosure with its name top-left (draw.io `container=1`).
- Data arrows: white `shape=flexArrow` with thin black outline, payload name inside; one label = one data type (pixel write / pixel read / RGB).
- Control arrows: thin solid black lines with filled heads; two-way handshake = one double-headed line.
- Main datapath on one left-to-right axis across levels; arrows attach at edge centres; balance top/bottom only with real signals, never add an arrow for symmetry; route side paths orthogonally around blocks.

## 3. Checklist
- Every block is a real module with a close name
- Nothing vendor/board/PHY-specific
- All schedulers/arbiters/sequencing FSMs visible; replicated units as xN
- Shared memories as cylinders; private ROMs hidden
- No clk/rst unless 2+ clock domains
- Ports go straight to blocks
- White labelled data arrows, distinct payload names; thin black control lines
- One main axis, edge-centred arrows, no symmetry-only arrows
- Colour = level, shape = kind, no grey/dark fills, borders visible
- At most 3 levels; .drawio and .png both exported
