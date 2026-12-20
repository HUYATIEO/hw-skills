# Venue guide for IC / FPGA / AI-hardware papers

Each venue has an "evidence currency": the kind of proof reviewers expect. Match the paper to it before writing.
Page limits, templates and policies change - always read the venue's current author guidelines; do not quote limits from memory.
The detailed, sourced data (scope, format, official criteria, links, checked date) for each venue is in `venues-db.js`; scoring is in `../scripts/venue_score.js`.

| Venue | Type | Evidence currency (what reviewers expect) |
|---|---|---|
| ISSCC, VLSI Symposium | Conference (circuits) | Measured silicon, die photo, comparison table vs. measured chips |
| JSSC, SSCL | Journal / letters (circuits) | Measured silicon; JSSC often extends ISSCC/VLSI papers |
| CICC, A-SSCC, ESSERC | Conference (circuits) | Measured silicon preferred; strong circuit insight |
| TCAS-I | Journal (regular papers) | Analysis + implementation; post-layout or measured results; thorough comparison |
| TCAS-II | Journal (short briefs) | One focused idea, concise, implementation results |
| TVLSI | Journal | Architecture/circuit for VLSI systems; synthesis/P&R or silicon numbers; area-power-delay trade-offs |
| TCAS-AI, JETCAS | Journal (AI circuits & systems, special topics) | Algorithm-hardware co-design with hardware evidence; accuracy measured with the hardware precision |
| TCAD | Journal (EDA) | Algorithms/tools for design automation; standard benchmarks; runtime and QoR |
| DAC, ICCAD, DATE, ASP-DAC | Conference (EDA / design) | Methods or architectures with solid evaluation on benchmarks |
| ISCA, MICRO, HPCA, ASPLOS | Conference (architecture) | Detailed simulation/modelling vs. strong baselines, deep analysis of *why*; RTL/silicon is a plus |
| FPGA, FCCM, FPL, FPT | Conference (reconfigurable) | Running on a real board; LUT/FF/DSP/BRAM, post-route Fmax, measured power, end-to-end throughput |
| TRETS | Journal (reconfigurable, ACM) | Extended FPGA work with full evaluation |
| ISCAS, AICAS | Conference (broad CAS) | Smaller increments are acceptable; good entry venue |

## Notes for choosing
- Hardware conferences (ISSCC, VLSI, ISCA/MICRO, DAC, FPGA) carry weight comparable to top journals in this field.
- A journal extension of a conference paper must add substantial new content and must disclose the earlier version at submission.
- Open-source shuttles (e.g. SKY130 via Tiny Tapeout) can provide measured silicon. Old nodes will not win on absolute numbers: argue novelty of the idea, compare after node normalization, or contribute a reproducible open method.
- If evidence is simulation only, prefer venues whose currency is simulation (architecture, EDA) or collect board/silicon evidence first.
