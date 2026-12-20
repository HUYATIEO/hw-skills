# Fair comparison and normalization

Normalization is a choice the **author** makes and states in the table footnote. Never normalize silently, and always keep the reported values next to the normalized ones.

## 1. Label the measurement type of every number
`measured-silicon` > `measured-board` > `post-PnR` > `post-synthesis` > `simulation` > `estimate` (e.g. Vivado/Quartus power estimators).
Comparing your estimate with someone else's measurement, unlabeled, is a common reason for rejection.

## 2. ASIC across technology nodes
First-order (classical) scaling, widely used in comparison tables:
- delay ∝ L, so frequency ∝ 1/L
- area ∝ L²
- energy per operation ∝ C·V² with C ∝ L, so `E_norm = E · (L_ref / L) · (V_ref / V)²`
- energy *efficiency* (TOPS/W = ops per joule) is the inverse, so the factors flip: `Eff_norm = Eff · (L / L_ref) · (V / V_ref)²`. Mixing up the two directions is a frequent error - check one row by hand.

Limits: first-order scaling is inaccurate for modern nodes (roughly below 28 nm) because voltage and wire behaviour no longer scale ideally. For more accurate scaling between 180 nm and 7 nm, many papers use the equations of Stillmaker and Baas (Integration, the VLSI Journal, 2017). Whichever method is chosen, write it in the footnote, e.g.:
> "Energy per operation normalized to 28 nm, 0.9 V as E·(28/L)·(0.9/V)², with L in nm and V in volts."

## 3. Precision
Report the bit-width of every row. If you convert to "equivalent 8-bit ops" or similar, state the rule. Never compare INT4 throughput to FP16 throughput without saying so.

## 4. FPGA across devices
- Prefer same family / speed grade comparisons; otherwise report device and speed grade for every row.
- Report resources (LUT, FF, BRAM/URAM, DSP) and per-resource efficiency such as GOPS/DSP or GOPS/kLUT, which travel better across devices than absolute numbers.
- Power: say whether it is measured (on-board sensor, external meter) or estimated, and whether static power is included.
- Fmax: post-route, per clock, with the constraint that was met.

## 5. Accuracy
Accuracy must come from the hardware's numeric format (after quantization), on the same dataset/split as the compared works. Note any accuracy drop vs. the floating-point model.

## 6. Throughput
State whether throughput is peak or sustained, core-only or end-to-end (including I/O and host transfer), and the batch size.
