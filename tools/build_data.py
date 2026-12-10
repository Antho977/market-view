import sys, json, re, openpyxl, datetime
soc_file, out, *px_files = sys.argv[1:]
ws = openpyxl.load_workbook(soc_file, data_only=True)["Sociétés"]
segs = {"Building": [], "Industry": [], "Semicon": []}; cos = {}
for r in ws.iter_rows(min_row=2, values_only=True):
    seg, name, code, exch, ccy, self_ = r[:6]
    if not name or seg not in segs or not code: continue
    cid = re.sub(r"[^a-z0-9]+", "-", code.lower()).strip("-")
    cos.setdefault(cid, {"name": name.strip(), "code": code, "exch": exch, "ccy": ccy,
                         "self": self_ == "oui", "index": code == "AEX"})
    segs[seg].append(cid)
series, dates = {}, None
for f in px_files:
    ws = openpyxl.load_workbook(f, data_only=True).worksheets[0]
    rows = [r for r in ws.iter_rows(values_only=True) if r[0] is not None]
    d = [x[0].date().isoformat() for x in rows[1:]]
    if dates is None: dates = d
    assert d == dates, "dates differ between files"
    for j, h in enumerate(rows[0][1:], 1):
        m = re.search(r"\(([^)]+)\)\s*$", h or "")
        if not m: continue
        code = "AEX" if m.group(1) == "AEX-AMS" else m.group(1)
        cid = re.sub(r"[^a-z0-9]+", "-", code.lower()).strip("-")
        if cid in cos and cid not in series:
            series[cid] = [None if x[j] is None else round(float(x[j]), 3) for x in rows[1:]]
missing = [cos[c]["name"] for c in cos if c not in series]
print("missing:", missing, "| series:", len(series), "| dates:", dates[0], dates[-1], len(dates))
data = {"updated": dates[-1], "source": "Nasdaq (FactSet-style tickers), daily close indexed to 100",
        "dates": dates, "segments": segs, "companies": cos, "series": series}
with open(out, "w") as fh:
    fh.write("/* Market view data: generated from the Nasdaq extracts and the company list (Market_View workbook).\n"
             " * Values are share prices indexed to 100 on the first date; the page rebases them to each period. */\n")
    fh.write("window.MV = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
