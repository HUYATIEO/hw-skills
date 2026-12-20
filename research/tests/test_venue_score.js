#!/usr/bin/env node
// Self-tests for the venue database and scoring. Run: node tests/test_venue_score.js
const path = require("path");
const SK = path.join(__dirname, "..", "skills", "hw-plan");
const db = require(path.join(SK, "references", "venues-db.js"));
const S = require(path.join(SK, "scripts", "venue_score.js"));
let fails = 0;
function expect(name, cond) { console.log((cond ? "PASS  " : "FAIL  ") + name); if (!cond) fails++; }
const top = (a, n = 5) => S.rank(db, a, n).top.map((r) => r.venue.id);

// database integrity
const ids = new Set();
let dbOk = true;
for (const v of db.venues) {
  if (ids.has(v.id)) dbOk = false; ids.add(v.id);
  if (!v.official || !v.official.sources.length || !v.official.scope || !v.official.format) dbOk = false;
  for (const [t] of db.topics) if (!(t in v.topics)) dbOk = false;
  for (const [c] of db.contrib) if (!(c in v.contrib)) dbOk = false;
  if (![1, 2, 3].includes(v.tier) || !v.lengths.length) dbOk = false;
  for (const s of v.official.sources) if (!/^https?:\/\//.test(s.url)) dbOk = false;
}
expect("database: unique ids, sources, all topic/contrib keys", dbOk);

// keyword detection
expect("detects radar + FPGA + AI", ["ai_hw", "fpga", "dsp_comm"].every((t) => S.detectTopics("Quantized INT8 FPGA accelerator for FMCW radar recognition", db.keywords).includes(t)));
expect("quantization is not quantum computing", !S.detectTopics("quantization of neural networks", db.keywords).includes("emerging"));
expect("short words need word boundaries ('pipeline' is not 'pin', 'said' is not 'ai')", !S.detectTopics("he said the pipeline", db.keywords).includes("ai_hw"));

// profiles
const radar = { topics: ["ai_hw", "fpga", "dsp_comm"], evidence: ["fpga_board", "synthesis"], contrib: "codesign", length: "long", kind: "journal", goal: "balanced", refs: [{ venue: "tcasai" }] };
const t1 = top(radar);
expect("FPGA radar journal → TVLSI, TCAS-I, TCASAI in top 5", ["tvlsi", "tcas1", "tcasai"].every((x) => t1.includes(x)));
expect("FPGA radar journal → no silicon-only venue in top 5", !t1.some((x) => ["jssc", "isscc", "esserc", "vlsi"].includes(x)));

const silicon = { topics: ["ai_hw", "digital_ic", "memory_cim"], evidence: ["silicon", "layout"], contrib: "arch", length: "short", kind: "conference", goal: "prestige" };
const t2 = top(silicon, 2);
expect("silicon AI chip, prestige conference → ISSCC and VLSI on top", t2.includes("isscc") && t2.includes("vlsi"));

const eda = { topics: ["eda"], evidence: ["simulation", "layout"], contrib: "eda", length: "conf", kind: "conference", goal: "prestige" };
const t3 = top(eda, 2);
expect("EDA tool, prestige conference → DAC and ICCAD on top", t3.includes("dac") && t3.includes("iccad"));

const arch = { topics: ["comp_arch", "ai_hw"], evidence: ["simulation"], contrib: "arch", length: "long", kind: "conference", goal: "prestige" };
expect("architecture simulation → ISCA, MICRO, HPCA top 3", ["isca", "micro", "hpca"].every((x) => top(arch, 3).includes(x)));

const fpgaShort = { topics: ["fpga", "ai_hw"], evidence: ["fpga_board"], contrib: "system", length: "short", kind: "conference", goal: "acceptance" };
const t5 = top(fpgaShort);
expect("short FPGA conference, acceptance → FPL in top 5, no tier-1 venue", t5.includes("fpl") && !t5.some((x) => db.venues.find((v) => v.id === x).tier === 1));

// hard requirement
const r = S.rank(db, { topics: ["digital_ic"], evidence: ["fpga_board"], length: "short", kind: "conference", goal: "prestige" }, 40).all;
const isscc = r.find((x) => x.venue.id === "isscc");
expect("ISSCC without silicon is penalized and explains why", isscc.score < 40 && isscc.gaps.some((g) => g.includes("Measured fabricated chip")));

// reference boost
const base = S.rank(db, { topics: ["ai_hw"], evidence: ["fpga_board"] }, 40).all.find((x) => x.venue.id === "fccm").score;
const withRef = S.rank(db, { topics: ["ai_hw"], evidence: ["fpga_board"], refs: [{ venue: "fccm" }] }, 40).all.find((x) => x.venue.id === "fccm").score;
expect("reference published at the venue raises its score", withRef > base);

// markdown
const res = S.rank(db, radar, 5);
const md = S.toMarkdown(res, radar, db, { [res.top[0].venue.id + ":0"]: true });
expect("markdown has 5 venues, ticked item and sources", (md.match(/^## \d\./gm) || []).length === 5 && md.includes("- [x]") && md.includes("Sources (dataset checked"));

console.log(`\n${fails} failure(s)`);
process.exit(fails ? 1 : 0);
