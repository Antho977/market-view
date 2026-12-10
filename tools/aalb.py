import openpyxl, datetime, json, re, sys
src = '/tmp/claude-0/s/744684215107/scratchpad/in3/757e858e-Book3.xlsx'
NL = {"jan":1,"feb":2,"mrt":3,"apr":4,"mei":5,"jun":6,"jul":7,"aug":8,"sep":9,"okt":10,"nov":11,"dec":12}
ws = openpyxl.load_workbook(src, data_only=True).worksheets[0]
rows, toks = [], set()
for d, p, v in ws.iter_rows(min_row=2, values_only=True):
    if d is None: continue
    if isinstance(d, str):
        dd, mm, yy = d.strip().split("-"); toks.add(mm)
        d = datetime.date(int(yy), NL[mm.lower()], int(dd))
    else: d = d.date()
    rows.append((d, float(p), int(v)))
rows.sort()
print("tokens:", toks, "| rows:", len(rows), rows[0][0], rows[-1][0], "| dup:", len(rows) - len({r[0] for r in rows}))
# compare with Nasdaq index series
s = open('/home/user/market-view/mv-data.js').read(); D = json.loads(s[s.index('{'):s.rindex('}')+1])
idx = dict(zip(D['dates'], D['series']['aalb-ams'])); base = rows[0][1]
diff = max(abs(p / base * 100 - idx[d.isoformat()]) for d, p, v in rows if d.isoformat() in idx)
print("max diff vs index:", round(diff, 3), "| missing days vs index:", sorted(set(D['dates']) - {r[0].isoformat() for r in rows}))
# cleaned workbook
wb = openpyxl.Workbook(); o = wb.active; o.title = "Aalberts AALB-AMS"
o.append(["Date", "Price (EUR)", "Volume (shares)"])
for d, p, v in rows:
    o.append([d, p, v]); o.cell(o.max_row, 1).number_format = "dd/mm/yyyy"; o.cell(o.max_row, 3).number_format = "#,##0"
o.column_dimensions["A"].width = 12; o.column_dimensions["B"].width = 12; o.column_dimensions["C"].width = 16
wb.save("/home/user/Aalberts_prix_volume_12M_corrige.xlsx")
with open("/home/user/market-view/mv-aalberts.js", "w") as f:
    f.write("/* Aalberts (AALB-AMS) daily close in EUR and volume in shares, Nasdaq extract. */\n")
    f.write("window.MV_AALB = " + json.dumps({"ccy": "EUR", "rows": [[d.isoformat(), p, v] for d, p, v in rows]}, separators=(",", ":")) + ";\n")
