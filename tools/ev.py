import openpyxl, json
ws = openpyxl.load_workbook('/tmp/claude-0/s/744684215107/scratchpad/in4/12b2ac1c-Book3.xlsx', data_only=True)['Sheet2']
yrs = [c.value for c in ws[3][1:]]
row = lambda r: [c.value for c in ws[r][1:]]
ev, eb, mu = row(5), row(10), row(13)
rows = []
for y, a, b, c in zip(yrs, ev, eb, mu):
    if y and 2016 <= y <= 2026 and isinstance(c, (int, float)):
        assert abs(a / b - c) < 0.01, (y, a / b, c)
        rows.append({"label": str(y), "ev": round(a, 2), "ebitda": round(b, 2), "m": round(c, 2)})
data = {"unit": "EUR m", "source": "Aalberts EV and EBITDA per financial year (FY2016–FY2026), from the EV/EBITDA workbook; EV/EBITDA = EV ÷ EBITDA.", "rows": rows}
open('/home/user/market-view/mv-ev.js', 'w').write("/* Aalberts EV/EBITDA per financial year. */\nwindow.MV_EV = " + json.dumps(data) + ";\n")
ms = [r["m"] for r in rows]; print(len(rows), "avg 2016-26:", round(sum(ms) / len(ms), 2))
all_ = [c for y, c in zip(yrs, mu) if isinstance(c, (int, float))]; print("avg 2012-26:", round(sum(all_) / len(all_), 2))
