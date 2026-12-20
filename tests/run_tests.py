#!/usr/bin/env python3
"""Self-tests for the hw-skills scripts. Run: python3 tests/run_tests.py"""
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SK = os.path.join(ROOT, "plugins", "hw-skills", "skills")
sys.path.insert(0, os.path.join(SK, "hw-results", "scripts"))
sys.path.insert(0, os.path.join(SK, "hw-review", "scripts"))
import extract_metrics as em  # noqa: E402
import check_paper as cp      # noqa: E402

FX = os.path.join(ROOT, "tests", "fixtures")
fails = 0


def get(recs, metric):
    for r in recs:
        if r["metric"] == metric:
            return r
    raise KeyError(metric)


def expect(name, cond):
    global fails
    print(("PASS  " if cond else "FAIL  ") + name)
    if not cond:
        fails += 1


fmt, r = em.extract(os.path.join(FX, "vivado_util.rpt"))
expect("vivado-util detected", fmt == "vivado-util")
expect("CLB LUTs used = 12345", get(r, "CLB LUTs used")["value"] == 12345)
expect("CLB LUTs line = 26", get(r, "CLB LUTs used")["line"] == 26)
expect("DSPs available = 1728", get(r, "DSPs available")["value"] == 1728)
expect("Block RAM Tile util = 15.38", get(r, "Block RAM Tile util")["value"] == 15.38)

fmt, r = em.extract(os.path.join(FX, "vivado_util_7series.rpt"))
expect("7-series util detected", fmt == "vivado-util")
expect("Slice LUTs used = 8123", get(r, "Slice LUTs used")["value"] == 8123)
expect("DSPs util = 29.09", get(r, "DSPs util")["value"] == 29.09)

fmt, r = em.extract(os.path.join(FX, "vivado_timing.rpt"))
expect("vivado-timing detected", fmt == "vivado-timing")
expect("WNS = 0.812", get(r, "WNS")["value"] == 0.812)
expect("WHS = 0.021", get(r, "WHS")["value"] == 0.021)
f = get(r, "Fmax (derived) [clk_pl_0]")
expect("derived Fmax = 238.78 and flagged", f["value"] == 238.78 and f["kind"] == "derived")

fmt, r = em.extract(os.path.join(FX, "vivado_power.rpt"))
expect("vivado-power detected", fmt == "vivado-power")
p = get(r, "Total on-chip power")
expect("power 1.234 W labelled estimate", p["value"] == 1.234 and p["kind"] == "estimate")

fmt, r = em.extract(os.path.join(FX, "top.fit.summary"))
expect("quartus-fit detected", fmt == "quartus-fit")
expect("ALMs used = 1234", get(r, "Logic utilization (in ALMs) used")["value"] == 1234)
expect("block memory bits available = 5662720", get(r, "Total block memory bits available")["value"] == 5662720)
expect("registers = 2345", get(r, "Total registers")["value"] == 2345)

fmt, r = em.extract(os.path.join(FX, "top.sta.rpt"))
expect("quartus-sta detected", fmt == "quartus-sta")
expect("restricted Fmax 85C clk_50 = 152.42",
       get(r, "Restricted Fmax [Slow 1100mV 85C Model][clk_50]")["value"] == 152.42)
expect("restricted Fmax 0C pll_clk = 102.5",
       get(r, "Restricted Fmax [Slow 1100mV 0C Model][pll_clk]")["value"] == 102.5)
expect("setup summary not parsed as Fmax", not any("Setup" in x["metric"] for x in r))

fmt, r = em.extract(os.path.join(FX, "metrics.json"))
expect("librelane detected", fmt == "librelane")
expect("instance area = 45210.5", get(r, "design__instance__area")["value"] == 45210.5)
expect("corner key is not key", get(r, "timing__setup__ws__corner:nom_tt_025C_1v80")["key"] is False)
expect("flow__errors__count ignored", not any(x["metric"] == "flow__errors__count" for x in r))

paper = os.path.join(FX, "paper")
issues, ai = cp.check(os.path.join(paper, "main.tex"), None, os.path.join(paper, "STATUS.md"))
msgs = [(s, m) for s, _, _, m in issues]
expect("missing cite is ERROR", ("ERROR", "\\cite{ghost2025} not found in the .bib file(s)") in msgs)
expect("UNVERIFIED cite is ERROR", any(s == "ERROR" and "cand2026" in m and "UNVERIFIED" in m for s, m in msgs))
expect("TODO is ERROR", any(s == "ERROR" and "TODO" in m for s, m in msgs))
expect("AI-DRAFT is ERROR", any(s == "ERROR" and "AI-DRAFT(hw-litreview)" in m for s, m in msgs))
expect("AI-REVIEWED listed for disclosure", ai == {"Introduction": {"hw-write"}})
expect("number without SRC is WARN", any(s == "WARN" and "238~MHz" in m for s, m in msgs))
expect("sourced abstract line not flagged", not any(l.endswith("main.tex:7") for _, l, _, _ in issues))
expect("table row without SRC is WARN", any(s == "WARN" and "table row" in m for s, m in msgs))
expect("exactly one table-row WARN", sum(1 for s, m in msgs if "table row" in m) == 1)
expect("unsigned G1-G4 warned, G0 not", sorted(m.split()[1] for s, m in msgs if m.startswith("gate")) == ["G1", "G2", "G3", "G4"])
expect("input{} file scanned", any("sections/results.tex" in l for _, l, _, _ in issues))
expect("exit code 1 with errors", cp.main([os.path.join(paper, "main.tex")]) == 1)

# venue scoring tests (Node.js)
import shutil, subprocess
if shutil.which("node"):
    rc = subprocess.call(["node", os.path.join(ROOT, "tests", "test_venue_score.js")])
    expect("venue scoring tests (node)", rc == 0)
else:
    print("SKIP  venue scoring tests: node not found")

print("\n%d failure(s)" % fails)
sys.exit(1 if fails else 0)
