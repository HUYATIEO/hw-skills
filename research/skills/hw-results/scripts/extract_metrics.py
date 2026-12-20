#!/usr/bin/env python3
"""Extract key metrics from FPGA/ASIC tool reports, keeping file:line provenance.

Formats are detected from file content:
  vivado-util    Vivado report_utilization      (Used / Available / Util% per row)
  vivado-timing  Vivado report_timing_summary   (WNS, TNS, WHS, THS, clock periods)
  vivado-power   Vivado report_power            (total / dynamic / static, an ESTIMATE)
  quartus-fit    Quartus *.fit.summary          (logic, registers, memory bits, DSP ...)
  quartus-sta    Quartus *.sta.rpt              (Fmax / Restricted Fmax per clock and model)
  librelane      LibreLane / OpenLane metrics.json (area, timing, power, counts)

Nothing is estimated here. The only computed value is a "derived" Fmax for Vivado
when exactly one clock exists (1000 / (period - WNS)); it is flagged for the author.

Usage:
  python3 extract_metrics.py REPORT [REPORT ...] [--run R07] [--json out.json] [--all]
"""
import argparse
import json
import os
import re
import sys

NUM = r"-?\d[\d,]*\.?\d*(?:[eE][-+]?\d+)?"

KEY_UTIL = re.compile(
    r"^(CLB LUTs|Slice LUTs|LUT as Logic|LUT as Memory|CLB Registers|Slice Registers|"
    r"Register as Flip Flop|Register as Latch|Block RAM Tile|RAMB36/FIFO|RAMB18|URAM|"
    r"DSPs|DSP48E1 only|DSP48E2 only|Bonded IOB|BUFGCTRL|CARRY4|CARRY8|F7 Muxes|F8 Muxes)\*?$"
)
KEY_FIT = re.compile(
    r"^(Family|Device|Revision Name|Top-level Entity Name|Quartus Prime Version|Quartus II Version|"
    r"Logic utilization.*|Total logic elements|Total registers|Total pins|Total memory bits|"
    r"Total block memory bits|Total RAM Blocks|Embedded Multiplier 9-bit elements|"
    r"Total DSP Blocks|Total PLLs|Total HSSI.*)$"
)
KEY_LIBRELANE = re.compile(
    r"(design__instance__area|design__core__area|design__die__area|design__instance__count$|"
    r"timing__setup__ws|timing__hold__ws|timing__setup__tns|timing__hold__tns|"
    r"power__total|power__internal__total|power__switching__total|power__leakage__total|"
    r"route__wirelength$|violation__count)"
)


def to_num(s):
    """'1,234' -> 1234, '2.32' -> 2.32, '<0.01' -> None (kept as raw text)."""
    s = s.strip()
    if not re.fullmatch(NUM, s):
        return None
    v = float(s.replace(",", ""))
    return int(v) if v.is_integer() and "." not in s and "e" not in s.lower() else v


def rec(tool, path, line_no, metric, value, unit="", raw="", kind="reported", note="", key=True):
    return {
        "tool": tool, "file": path, "line": line_no, "metric": metric, "value": value,
        "unit": unit, "kind": kind, "note": note, "key": key, "raw": raw.rstrip("\n"),
    }


def cells(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def detect(text, path):
    name = os.path.basename(path).lower()
    head = text[:20000]
    if name.endswith(".json"):
        try:
            data = json.loads(text)
        except ValueError:
            return None
        if isinstance(data, dict) and any("__" in k for k in data):
            return "librelane"
        return None
    if "Fmax Summary" in text:
        return "quartus-sta"
    if "Fitter Status" in head or ("Total logic elements" in head and " : " in head) or "Logic utilization (in ALMs)" in head:
        return "quartus-fit"
    if "Design Timing Summary" in text or ("WNS(ns)" in text and "TNS(ns)" in text):
        return "vivado-timing"
    if "Total On-Chip Power" in text:
        return "vivado-power"
    if re.search(r"\|\s*Site Type\s*\|\s*Used\s*\|", text) or "Utilization Design Information" in head:
        return "vivado-util"
    return None


def parse_vivado_util(path, lines):
    out, header, seen = [], None, set()
    for i, line in enumerate(lines, 1):
        if not line.lstrip().startswith("|"):
            continue
        c = cells(line)
        if "Used" in c and not any(to_num(x) is not None for x in c):
            header = c
            continue
        if header is None or len(c) != len(header):
            continue
        name = c[0].rstrip("*").strip()
        used = to_num(c[header.index("Used")])
        if not name or used is None or name in seen:
            continue
        seen.add(name)
        is_key = bool(KEY_UTIL.match(c[0]))
        out.append(rec("vivado", path, i, name + " used", used, "", line, key=is_key))
        if "Available" in header:
            avail = to_num(c[header.index("Available")])
            if avail is not None:
                out.append(rec("vivado", path, i, name + " available", avail, "", line, key=is_key))
        if "Util%" in header:
            util = to_num(c[header.index("Util%")])
            if util is not None:
                out.append(rec("vivado", path, i, name + " util", util, "%", line, key=is_key))
    return out


def parse_vivado_timing(path, lines):
    out, periods = [], []
    wns, got_summary = None, False
    for i, line in enumerate(lines):
        if "WNS(ns)" in line and "TNS(ns)" in line and not got_summary:
            got_summary = True
            names = re.split(r"\s{2,}", line.strip())
            j = i + 1
            while j < len(lines) and (not lines[j].strip() or set(lines[j].strip()) <= set("- ")):
                j += 1
            if j < len(lines):
                vals = lines[j].split()
                if len(vals) == len(names):
                    for n, v in zip(names, vals):
                        num = to_num(v)
                        if num is None:
                            continue
                        unit = "ns" if "(ns)" in n else ""
                        metric = n.replace("(ns)", "").strip()
                        is_key = metric in ("WNS", "TNS", "WHS", "THS", "TNS Failing Endpoints")
                        out.append(rec("vivado", path, j + 1, metric, num, unit, lines[j], key=is_key))
                        if metric == "WNS":
                            wns = num
        m = re.match(r"^\s*(\S+)\s+\{\s*(" + NUM + r")\s+(" + NUM + r")\s*\}\s+(" + NUM + r")\s+(" + NUM + r")\s*$", line)
        if m:
            clk, period, freq = m.group(1), to_num(m.group(4)), to_num(m.group(5))
            if clk not in [p[0] for p in periods]:
                periods.append((clk, period, i + 1, line))
                out.append(rec("vivado", path, i + 1, "clock period [%s]" % clk, period, "ns", line))
                out.append(rec("vivado", path, i + 1, "clock constraint [%s]" % clk, freq, "MHz", line))
    if wns is not None and len(periods) == 1 and periods[0][1] - wns > 0:
        clk, period, ln, raw = periods[0]
        fmax = round(1000.0 / (period - wns), 2)
        out.append(rec("vivado", path, ln, "Fmax (derived) [%s]" % clk, fmax, "MHz", raw, kind="derived",
                       note="1000/(period - WNS); assumes the WNS path is on this clock. Verify with the "
                            "Intra Clock table before using it in the paper."))
    return out


def parse_vivado_power(path, lines):
    out, seen = [], set()
    wanted = {
        "Total On-Chip Power (W)": ("Total on-chip power", "W"),
        "Dynamic (W)": ("Dynamic power", "W"),
        "Device Static (W)": ("Device static power", "W"),
        "Junction Temperature (C)": ("Junction temperature", "C"),
        "Confidence Level": ("Confidence level", ""),
    }
    for i, line in enumerate(lines, 1):
        if not line.lstrip().startswith("|"):
            continue
        c = cells(line)
        if len(c) >= 2 and c[0] in wanted and c[0] not in seen:
            seen.add(c[0])
            metric, unit = wanted[c[0]]
            v = to_num(c[1])
            out.append(rec("vivado", path, i, metric, v if v is not None else c[1], unit, line,
                           kind="estimate", note="Vivado report_power is a tool estimate, not a measurement."))
    return out


def parse_quartus_fit(path, lines):
    out, seen = [], set()
    for i, line in enumerate(lines, 1):
        s = line.strip().strip(";").strip()
        if " : " in line:
            k, v = [x.strip() for x in line.split(" : ", 1)]
        elif s.count(";") == 1:
            k, v = [x.strip() for x in s.split(";", 1)]
        else:
            continue
        if not KEY_FIT.match(k) or k in seen:
            continue
        seen.add(k)
        m = re.match(r"^(" + NUM + r")\s*/\s*(" + NUM + r")\s*\(\s*(<?\s*" + NUM + r")\s*%\s*\)", v)
        if m:
            out.append(rec("quartus", path, i, k + " used", to_num(m.group(1)), "", line))
            out.append(rec("quartus", path, i, k + " available", to_num(m.group(2)), "", line))
            util = m.group(3).replace(" ", "")
            out.append(rec("quartus", path, i, k + " util", to_num(util) if to_num(util) is not None else util, "%", line))
        else:
            num = to_num(v)
            out.append(rec("quartus", path, i, k, num if num is not None else v, "", line))
    return out


def parse_quartus_sta(path, lines):
    out, model, header = [], None, None
    for i, line in enumerate(lines, 1):
        s = line.strip()
        if "Fmax Summary" in s:
            model = s.strip(";").strip().replace("Fmax Summary", "").strip() or "default"
            header = None
            continue
        if model is None or not s.startswith(";"):
            continue
        c = cells(s.replace(";", "|"))
        if "Fmax" in c and "Clock Name" in c:
            header = c
            continue
        if header is None or len(c) != len(header):
            continue
        if "MHz" not in c[header.index("Fmax")]:
            model, header = None, None  # left the Fmax table
            continue
        clk = c[header.index("Clock Name")]
        f = to_num(c[header.index("Fmax")].replace("MHz", ""))
        out.append(rec("quartus", path, i, "Fmax [%s][%s]" % (model, clk), f, "MHz", line, key=False))
        if "Restricted Fmax" in header:
            rf = to_num(c[header.index("Restricted Fmax")].replace("MHz", ""))
            out.append(rec("quartus", path, i, "Restricted Fmax [%s][%s]" % (model, clk), rf, "MHz", line,
                           note="Restricted Fmax accounts for minimum pulse width limits; report this one."))
    return out


def parse_librelane(path, text, lines):
    data = json.loads(text)
    out = []
    for k, v in data.items():
        if not KEY_LIBRELANE.search(k) or not isinstance(v, (int, float)):
            continue
        ln = next((i for i, l in enumerate(lines, 1) if '"%s"' % k in l), 0)
        unit = "um^2" if "area" in k else ("ns" if k.startswith("timing__") else ("W" if k.startswith("power__") else ""))
        out.append(rec("librelane", path, ln, k, v, unit, lines[ln - 1] if ln else "", key="__corner:" not in k))
    return out


def extract(path):
    with open(path, encoding="utf-8", errors="replace") as f:
        text = f.read()
    lines = text.splitlines()
    fmt = detect(text, path)
    if fmt == "vivado-util":
        return fmt, parse_vivado_util(path, lines)
    if fmt == "vivado-timing":
        return fmt, parse_vivado_timing(path, lines)
    if fmt == "vivado-power":
        return fmt, parse_vivado_power(path, lines)
    if fmt == "quartus-fit":
        return fmt, parse_quartus_fit(path, lines)
    if fmt == "quartus-sta":
        return fmt, parse_quartus_sta(path, lines)
    if fmt == "librelane":
        return fmt, parse_librelane(path, text, lines)
    return None, []


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("reports", nargs="+")
    ap.add_argument("--run", default="", help="provenance id, e.g. R07, copied into every record")
    ap.add_argument("--json", dest="json_out", help="write all records to this JSON file")
    ap.add_argument("--all", action="store_true", help="print every record, not only key metrics")
    a = ap.parse_args(argv)

    records, bad = [], []
    for p in a.reports:
        fmt, recs = extract(p)
        if fmt is None:
            bad.append(p)
            continue
        for r in recs:
            r["format"] = fmt
            r["run"] = a.run
        records.extend(recs)

    for r in records:
        if a.all or r["key"] or r["kind"] != "reported":
            flag = "" if r["kind"] == "reported" else "  [%s]" % r["kind"].upper()
            print("%-60s %14s %-4s  %s:%d%s" % (r["metric"][:60], r["value"], r["unit"], r["file"], r["line"], flag))
    if bad:
        print("\nNot recognized (skipped): " + ", ".join(bad), file=sys.stderr)
    if a.json_out:
        os.makedirs(os.path.dirname(os.path.abspath(a.json_out)), exist_ok=True)
        with open(a.json_out, "w", encoding="utf-8") as f:
            json.dump(records, f, indent=2, ensure_ascii=False)
        print("\nWrote %d records to %s" % (len(records), a.json_out))
    print("\nCheck every number you use against the raw report (file:line) before it enters the paper.")
    return 0 if records else 1


if __name__ == "__main__":
    sys.exit(main())
