#!/usr/bin/env python3
"""Pre-submission checks for a LaTeX paper written with hw-skills.

ERROR (must fix before submitting)
  - \\cite key not found in the .bib file(s)
  - cited .bib entry still marked UNVERIFIED
  - \\TODO{...} or the word TODO left in the text
  - AI-DRAFT block not yet reviewed (marker never changed to AI-REVIEWED), or an unclosed AI block
WARN (the author decides)
  - number with a unit, or a table row with numbers, without % SRC:/CITE: or \\cite on the same line
  - .bib entry without doi / url / eprint
  - gates G0-G4 not signed in STATUS.md
INFO
  - sections that contain AI-REVIEWED text -> input for the AI-use disclosure

Markers (LaTeX comments on their own line):
  % AI-DRAFT(<skill>)  ...  % END-AI
  % AI-REVIEWED(<skill>) ... % END-AI
  ... 123~MHz  % SRC:R07        (or % CITE:[key, Tab. II])

Usage: check_paper.py paper/main.tex [--bib refs.bib ...] [--status STATUS.md]
"""
import argparse
import os
import re
import sys

UNIT = (r"(?:GHz|MHz|kHz|Hz|mW|uW|\\mu\s*W|µW|nW|W|pJ|nJ|fJ|uJ|µJ|mJ|J|GOPS|TOPS|GOP/s|TOP/s|"
        r"GFLOPS|TFLOPS|kLUTs?|LUTs?|FFs?|DSPs?|BRAMs?|URAMs?|ALMs?|LEs?|ms|us|\\mu\s*s|µs|ns|ps|"
        r"fps|FPS|mm\^?2|mm\$\^\{?2\}?\$|um\^?2|µm\^?2|mV|V|dB|cycles?|kB|MB|GB|Mb|Kb|\\%|%|"
        r"\$?\\times\$?|×)")
NUM_UNIT = re.compile(r"(?<![\w.])\d+(?:\.\d+)?(?:\s|~|\\,|\\ )?" + UNIT + r"(?![A-Za-z])")
SIUNIT = re.compile(r"\\(?:SI|qty)\{[^}]*\}\{[^}]*\}")
CITE = re.compile(r"\\(?:no)?cite[a-zA-Z]*\*?(?:\[[^\]]*\]){0,2}\{([^}]*)\}")
INPUT = re.compile(r"\\(?:input|include)\{([^}]*)\}")
BIBCMD = re.compile(r"\\bibliography\{([^}]*)\}")
SECTION = re.compile(r"\\(section|subsection)\*?\{([^}]*)\}")
START = re.compile(r"^\s*%\s*AI-(DRAFT|REVIEWED)\(([^)]*)\)")
END = re.compile(r"^\s*%\s*END-AI\b")
COMMENT = re.compile(r"(?<!\\)%")


def split_comment(line):
    m = COMMENT.search(line)
    return (line[:m.start()], line[m.start():]) if m else (line, "")


def load_tex(path, seen=None):
    """Yield (file, line_no, text) following \\input / \\include."""
    seen = seen if seen is not None else set()
    path = os.path.normpath(path)
    if path in seen or not os.path.exists(path):
        return
    seen.add(path)
    base = os.path.dirname(path)
    with open(path, encoding="utf-8", errors="replace") as f:
        for i, line in enumerate(f, 1):
            yield path, i, line.rstrip("\n")
            code, _ = split_comment(line)
            for inc in INPUT.findall(code):
                p = inc if inc.endswith(".tex") else inc + ".tex"
                for item in load_tex(os.path.join(base, p), seen):
                    yield item


def parse_bib(paths):
    entries = {}
    for p in paths:
        if not os.path.exists(p):
            continue
        text = open(p, encoding="utf-8", errors="replace").read()
        starts = [m for m in re.finditer(r"@(\w+)\s*\{\s*([^,\s]+)\s*,", text)]
        for k, m in enumerate(starts):
            if m.group(1).lower() in ("comment", "string", "preamble"):
                continue
            body = text[m.end(): starts[k + 1].start() if k + 1 < len(starts) else len(text)]
            entries[m.group(2)] = {
                "file": p,
                "line": text.count("\n", 0, m.start()) + 1,
                "has_link": bool(re.search(r"\b(doi|url|eprint)\s*=", body, re.I)),
                "unverified": "unverified" in body.lower(),
            }
    return entries


def unsigned_gates(status_path):
    out = []
    if not status_path or not os.path.exists(status_path):
        return out
    for line in open(status_path, encoding="utf-8", errors="replace"):
        m = re.match(r"^\|\s*(G[0-4])\s*\|", line)
        if m and not re.search(r"\[\s*[xX]\s*\]|☑", line):
            out.append(m.group(1))
    return out


def check(main, bibs=None, status=None):
    issues, cited, ai_sections = [], {}, {}
    section, in_doc, in_tab, block = "Preamble", False, False, None
    bib_from_tex = []
    for path, ln, line in load_tex(main):
        code, comment = split_comment(line)
        loc = "%s:%d" % (path, ln)
        if "\\begin{document}" in code:
            in_doc = True
        if "\\begin{abstract}" in code:
            section = "Abstract"
        for kind, title in SECTION.findall(code):
            if kind == "section":
                section = title
        if re.search(r"\\begin\{tabular", code):
            in_tab = True
        if re.search(r"\\end\{tabular", code):
            in_tab = False
        for b in BIBCMD.findall(code):
            for name in b.split(","):
                name = name.strip()
                bib_from_tex.append(os.path.join(os.path.dirname(main), name if name.endswith(".bib") else name + ".bib"))

        m = START.match(line)
        if m:
            if block:
                issues.append(("ERROR", block["loc"], block["section"], "AI block opened here is not closed with % END-AI"))
            block = {"type": m.group(1), "skill": m.group(2), "loc": loc, "section": section}
            continue
        if END.match(line):
            if not block:
                issues.append(("ERROR", loc, section, "% END-AI without a matching AI-DRAFT/AI-REVIEWED"))
            else:
                if block["type"] == "DRAFT":
                    issues.append(("ERROR", block["loc"], block["section"],
                                   "unreviewed AI-DRAFT(%s): rewrite it, then change the marker to AI-REVIEWED" % block["skill"]))
                else:
                    ai_sections.setdefault(block["section"], set()).add(block["skill"])
                block = None
            continue
        if not in_doc:
            continue

        for keys in CITE.findall(code):
            for k in keys.split(","):
                k = k.strip()
                if k and k != "*":
                    cited.setdefault(k, loc)

        if "\\newcommand" not in code and ("\\TODO" in code or re.search(r"\bTODO\b", code)):
            issues.append(("ERROR", loc, section, "TODO left in the text"))

        sourced = "SRC:" in comment or "CITE:" in comment or "\\cite" in code
        if not sourced and section not in ("Preamble",):
            hit = NUM_UNIT.search(code) or SIUNIT.search(code)
            if hit:
                issues.append(("WARN", loc, section, "number without source (add %% SRC:Rxx or a citation): '%s'" % hit.group(0)))
            elif in_tab and "&" in code and re.search(r"\d", code):
                issues.append(("WARN", loc, section, "table row with numbers but no % SRC:/CITE: comment"))

    if block:
        issues.append(("ERROR", block["loc"], block["section"], "AI block opened here is not closed with % END-AI"))

    bib_paths = bibs or bib_from_tex
    entries = parse_bib(bib_paths)
    if cited and not entries:
        issues.append(("ERROR", main, "-", "no .bib file found (looked for: %s)" % (", ".join(bib_paths) or "none")))
    for k, loc in sorted(cited.items()):
        if k not in entries and entries:
            issues.append(("ERROR", loc, "-", "\\cite{%s} not found in the .bib file(s)" % k))
        elif k in entries and entries[k]["unverified"]:
            issues.append(("ERROR", loc, "-", "\\cite{%s} is marked UNVERIFIED - confirm it exists and was read" % k))
    for k, e in sorted(entries.items()):
        if k in cited and not e["has_link"]:
            issues.append(("WARN", "%s:%d" % (e["file"], e["line"]), "-", "bib entry '%s' has no doi/url/eprint" % k))
    for g in unsigned_gates(status):
        issues.append(("WARN", status, "-", "gate %s is not signed by the author in STATUS.md" % g))
    return issues, ai_sections


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("main")
    ap.add_argument("--bib", action="append", help="bib file(s); default: from \\bibliography{}")
    ap.add_argument("--status", help="STATUS.md of the paper project")
    a = ap.parse_args(argv)
    if not os.path.exists(a.main):
        print("not found: " + a.main, file=sys.stderr)
        return 2
    issues, ai_sections = check(a.main, a.bib, a.status)
    order = {"ERROR": 0, "WARN": 1}
    for sev, loc, sec, msg in sorted(issues, key=lambda x: (order[x[0]], x[1])):
        print("%-5s  %s  [%s]  %s" % (sev, loc, sec, msg))
    n_err = sum(1 for i in issues if i[0] == "ERROR")
    n_warn = sum(1 for i in issues if i[0] == "WARN")
    print("\nSummary: %d error(s), %d warning(s)" % (n_err, n_warn))
    if ai_sections:
        parts = ["%s (%s)" % (s, ", ".join(sorted(k))) for s, k in ai_sections.items()]
        print("AI-assisted sections, for the AI-use disclosure: " + "; ".join(parts))
    else:
        print("AI-assisted sections, for the AI-use disclosure: none marked")
    print("These checks do not replace reading the paper and the cited works yourself.")
    return 1 if n_err else 0


if __name__ == "__main__":
    sys.exit(main())
