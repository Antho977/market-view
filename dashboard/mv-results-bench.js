/* Results benchmark (Market View). Maintained by Claude (daily and weekly tasks).
   periods[] = Aalberts reporting moments by calendar quarter covered, 2025 to 2027 (year banner): k (Q1-2027, Q2-2027 = Q2 / H1, Q3-2027), y (year), label, covers, aalb {date, label, status} (null = date not announced yet),
   peers[] { co, label (the company’s own name for the publication covering that quarter, null = none), note (fiscal year offset, half-yearly reporter), cover[] (what the publication contains: Q1, Q2, H1, Q3, 9M, FY — Q2 and H1 often come together), status none = no publication for that quarter, status collecting = already published, date and documents still to be added (past years), expected, status (confirmed/estimated), published, release {url, file}, deck {url, file}, card } — official documents only;
     file = served copy under reports/rb/, url = official link.
   card = { summary, structure[] (how the release / presentation is organised), messages[], outlook[] (guidance and targets, exact wording), wording[] (phrasing worth borrowing), kpis[] }.
   reviews[] (newest first) = comparisons of an uploaded Aalberts draft (redacted) with the peer documents of the same period:
   { id, period, draftId, date, draft (version name), kind (press release / presentation), basis[] (peer documents compared), summary, top[] (3-5 main changes),
     pages[{ page, section, tag (Add/Reword/Move/Remove/Consider), prio (High/Medium/Low), comment, peer }], missing[], structure[],
     files { annotated (PDF of the draft with comments in blue), docx (summary, base64 .docx.b64.txt) } }. */
window.MV_RB = {
 "updated": "2026-12-11",
 "periods": [
  {
   "k": "Q1-2025",
   "y": 2025,
   "label": "Q1 2025",
   "covers": "January–March 2025",
   "aalb": {
    "date": "2025-05-02",
    "label": "Q1 2025 trading update",
    "status": "published",
    "release": {
     "url": "https://aalberts-website.s3.eu-west-1.amazonaws.com/media/App/Models/Download/000/000/536/attachment/original/1Q-2025-press%20release.pdf",
     "file": "reports/rb/aalb-Q1-2025-release.pdf",
     "bytes": 108888
    },
    "deck": null
   },
   "peers": [
    {
     "co": "imi-lon",
     "label": "Q1 2025 trading update",
     "expected": "2025-05-08",
     "status": "published",
     "note": null,
     "published": "2025-05-08",
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q1 2025 report",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q1 2025 sales",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q1 2025",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q1 2025 market update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2025 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lr-par",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q1 2025 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2025 quarter results (Q3 FY2025)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q2 FY2025 results (quarter to Apr)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q3 FY2025 results (quarter to Mar)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "Q2-2025",
   "y": 2025,
   "label": "Q2 / H1 2025",
   "covers": "April–June 2025 (half year)",
   "aalb": {
    "date": "2025-07-24",
    "label": "H1 2025 results",
    "status": "published",
    "release": {
     "url": "https://aalberts-website.s3.eu-west-1.amazonaws.com/media/App/Models/Download/000/000/555/attachment/original/1H2025.pdf",
     "file": "reports/rb/aalb-Q2-2025-release.pdf",
     "bytes": 257827
    },
    "deck": {
     "url": "https://aalberts-website.s3.eu-west-1.amazonaws.com/media/App/Models/Download/000/000/556/attachment/original/Aalberts%20-%20first%20half-year%20presentation%202025.pdf",
     "file": "reports/rb/aalb-Q2-2025-deck.pdf",
     "bytes": 1747131
    }
   },
   "peers": [
    {
     "co": "bean-swx",
     "label": "H1 2025 results",
     "expected": "2025-07-21",
     "status": "published",
     "note": null,
     "published": "2025-07-21",
     "release": {
      "url": "https://www.belimo.com/mam/corporate-communications/investor-relations/Reports%20and%20Presentations/2025_07_Semiannual_Report_2025_EN.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "gf-swx",
     "label": "H1 2025 results",
     "expected": "2025-07-24",
     "status": "published",
     "note": null,
     "published": "2025-07-24",
     "release": null,
     "deck": {
      "url": "https://www.georgfischer.com/content/dam/commonassets/corp/documents/reports/mid-year-reports/2025-mid-year-report/presentation-mid-year-report-2025-en.pdf",
      "file": "reports/rb/gf-Q2-2025-deck.pdf",
      "bytes": 3857736
     },
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "imi-lon",
     "label": "H1 2025 results",
     "expected": "2025-08-01",
     "status": "published",
     "note": null,
     "published": "2025-08-01",
     "release": {
      "url": "https://www.imiplc.com/media/41bkpiqj/imi-plc-interim-results-2025-press-release.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q2 2025 results",
     "expected": "2025-08-06",
     "status": "published",
     "note": null,
     "published": "2025-08-06",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000155837025010556/wts-20250806xex99d1.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q2 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "rwc-asx",
     "label": "FY2025 results (year to Jun)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "FY"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2025 report (January–June)",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q2 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "boy-lon",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "fr-par",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q2 2025 (January–June)",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "e28-ses",
     "label": "H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q2 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2025 quarter results (Q4 FY2025)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2025 results (quarter to Jul)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q4 FY2025 results (quarter to Jun)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q2 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    }
   ]
  },
  {
   "k": "Q3-2025",
   "y": 2025,
   "label": "Q3 2025",
   "covers": "July–September 2025",
   "aalb": {
    "date": "2025-10-23",
    "label": "Q3 2025 trading update",
    "status": "published",
    "release": {
     "url": "https://s3.eu-west-1.amazonaws.com/aalberts-website/media/App/Models/Download/000/000/569/attachment/original/Q3%202025.pdf",
     "file": "reports/rb/aalb-Q3-2025-release.pdf",
     "bytes": 127160
    },
    "deck": null
   },
   "peers": [
    {
     "co": "wts-us",
     "label": "Q3 2025 results",
     "expected": "2025-11-05",
     "status": "published",
     "note": null,
     "published": "2025-11-05",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465925107038/wts-20251105xex99d1.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "imi-lon",
     "label": "Q3 2025 trading update",
     "expected": "2025-11-06",
     "status": "published",
     "note": null,
     "published": "2025-11-06",
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q3 2025 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Sep 2025 quarter results (Q1 FY2026)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q3 2025 report",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q3 2025 sales",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q3 2025",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q1 FY2026 results (quarter to Sep)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q3 2025 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q3 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q3 2025 market update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q4 FY2025 results (quarter to Oct)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "9M 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "lr-par",
     "label": "9M 2025 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "Q1-2026",
   "y": 2026,
   "label": "Q1 2026",
   "covers": "January–March 2026",
   "aalb": {
    "date": "2026-05-01",
    "label": "Q1 2026 trading update",
    "status": "published",
    "release": {
     "url": "https://s3.eu-west-1.amazonaws.com/aalberts-website/media/App/Models/Download/000/000/601/attachment/original/Q1%202026%20results.pdf",
     "file": "reports/rb/aalb-Q1-2026-release.pdf",
     "bytes": 95452
    },
    "deck": null
   },
   "peers": [
    {
     "co": "wts-us",
     "label": "Q1 2026 results",
     "expected": "2026-05-06",
     "status": "published",
     "note": null,
     "published": "2026-05-06",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/0000795403/000110465926056325/wts-20260506xex99d1.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "imi-lon",
     "label": "Q1 2026 trading update",
     "expected": "2026-05-12",
     "status": "published",
     "note": null,
     "published": "2026-05-12",
     "release": {
      "url": "https://www.imiplc.com/media/32hieuvz/imi-plc-trading-update-q1-2026.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q1 2026 report",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q1 2026 sales",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q1 2026",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q1 2026 market update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2026 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lr-par",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q1 2026 trading update",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2026 quarter results (Q3 FY2026)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q2 FY2026 results (quarter to Apr)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q3 FY2026 results (quarter to Mar)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "Q2-2026",
   "y": 2026,
   "label": "Q2 / H1 2026",
   "covers": "April–June 2026 (half year)",
   "aalb": {
    "date": "2026-07-23",
    "label": "H1 2026 results",
    "status": "published",
    "release": {
     "url": "https://s3.eu-west-1.amazonaws.com/aalberts-website/media/App/Models/Download/000/000/609/attachment/original/Aalberts%20press%20release%201H2026.pdf",
     "file": "reports/rb/aalb-Q2-2026-release.pdf",
     "bytes": 242366
    },
    "deck": {
     "url": "https://s3.eu-west-1.amazonaws.com/aalberts-website/media/App/Models/Download/000/000/610/attachment/original/Aalberts%20-%20first%20half-year%20results%202026%20presentation.pdf",
     "file": "reports/rb/aalb-Q2-2026-deck.pdf",
     "bytes": 14854195
    }
   },
   "peers": [
    {
     "co": "gf-swx",
     "label": "H1 2026 results",
     "expected": "2026-07-17",
     "status": "published",
     "note": null,
     "published": "2026-07-17",
     "release": {
      "url": "https://www.georgfischer.com/content/dam/commonassets/corp/documents/reports/mid-year-reports/mid-year-report-2026/en/ad-hoc-announcement-en-mid-year-report-2026.pdf",
      "file": "reports/rb/gf-Q2-2026-release.pdf",
      "bytes": 549916
     },
     "deck": {
      "url": "https://www.georgfischer.com/content/dam/commonassets/corp/documents/reports/mid-year-reports/mid-year-report-2026/en/mid-year-report-2026-presentation-en.pdf",
      "file": "reports/rb/gf-Q2-2026-deck.pdf",
      "bytes": 2234059
     },
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "bean-swx",
     "label": "H1 2026 results",
     "expected": "2026-07-20",
     "status": "published",
     "note": null,
     "published": "2026-07-20",
     "release": {
      "url": "https://report.belimo.com/HY26/en/management-report"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "boy-lon",
     "label": "H1 2026 results",
     "expected": "2026-07-28",
     "status": "published",
     "note": null,
     "published": "2026-07-28",
     "release": {
      "url": "https://www.bodycote.com/wp-content/uploads/2026/07/HY-2026-Results-FULL-Press-Release.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "imi-lon",
     "label": "H1 2026 results",
     "expected": "2026-07-31",
     "status": "published",
     "note": null,
     "published": "2026-07-31",
     "release": {
      "url": "https://www.imiplc.com/media/uk3m0s4a/imi-plc-half-year-results-2026-press-release.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "e28-ses",
     "label": "H1 2026 results",
     "expected": "2026-07-31",
     "status": "published",
     "note": null,
     "published": "2026-07-31",
     "release": {
      "url": "https://links.sgx.com/1.0.0/corporate-announcements/LQ0P3ZB0TGI8QEAU/900813_Frencken_Result%20Announcement_1H2026.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q2 2026 results",
     "expected": "2026-08-05",
     "status": "published",
     "note": null,
     "published": "2026-08-05",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/0000795403/000110465926091165/wts-20260805xex99d1.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "rwc-asx",
     "label": "FY2026 results (year to Jun)",
     "expected": "2026-08-18",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-08-18",
     "release": {
      "url": "https://www.rwc.com/sites/default/files/media-file-public/RWC%20FY26%20Full%20Year%20Results%20Announcement.pdf",
      "file": "reports/rb/rwc-Q2-2026-release.pdf",
      "bytes": 803436
     },
     "deck": null,
     "card": null,
     "cover": [
      "FY"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q2 / H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q2 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2026 report (January–June)",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q2 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "fr-par",
     "label": "H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q2 2026 (January–June)",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q2 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2026 quarter results (Q4 FY2026)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2026 results (quarter to Jul)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q4 FY2026 results (quarter to Jun)",
     "expected": null,
     "status": "collecting",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q2 2026 results",
     "expected": null,
     "status": "collecting",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    }
   ]
  },
  {
   "k": "Q3-2026",
   "y": 2026,
   "label": "Q3 2026",
   "covers": "July–September 2026",
   "aalb": {
    "date": "2026-10-22",
    "label": "Q3 2026 trading update",
    "status": "published",
    "release": {
     "url": "https://www.globenewswire.com/news-release/2026/10/22/3386031/0/en/aalberts-n-v-aalberts-reports-third-quarter-2026-results.html"
    },
    "deck": null
   },
   "peers": [
    {
     "co": "asml-ams",
     "label": "Q3 2026 results",
     "expected": "2026-10-14",
     "status": "published",
     "note": null,
     "published": "2026-10-14",
     "release": {
      "url": "https://investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q3 2026 trading update",
     "expected": "2026-10-15",
     "status": "published",
     "note": null,
     "published": "2026-10-15",
     "release": {
      "url": "https://www.vatgroup.com/uploads/financial_reports/2026/vat-media-release-q3-2026-trading-update-en.pdf",
      "file": "reports/rb/vacn-Q3-2026-release.pdf",
      "bytes": 137277
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q3 2026 results",
     "expected": "2026-10-20",
     "status": "published",
     "note": null,
     "published": "2026-10-20",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943926000038/exhibit991q32026earningsre.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q3 2026 results",
     "expected": "2026-10-20",
     "status": "published",
     "note": null,
     "published": "2026-10-20",
     "release": {
      "url": "https://www.abb.com/global/en/news/139696/q3-2026-results"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Sep 2026 quarter results (Q1 FY2027)",
     "expected": "2026-10-21",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-10-21",
     "release": {
      "url": "https://investor.lamresearch.com/2026-10-21-Lam-Research-Corporation-Reports-Financial-Results-for-the-Quarter-Ended-September-27,-2026"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q3 2026 report",
     "expected": "2026-10-22",
     "status": "published",
     "note": null,
     "published": "2026-10-22",
     "release": {
      "url": "https://www.atlascopcogroup.com/en/media/press-releases/2026/2026-q3"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q3 2026 results",
     "expected": "2026-10-22",
     "status": "published",
     "note": null,
     "published": "2026-10-22",
     "release": {
      "url": "https://www.honeywell.com/us/en/news/press-releases/2026/10/honeywell-technologies-reports-third-quarter-results-raises-full-year-2026-outlook"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q3 2026 sales",
     "expected": "2026-10-22",
     "status": "published",
     "note": null,
     "published": "2026-10-22",
     "release": {
      "url": "https://www.valeo.com/en/press-release-q3-2026-sales/"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q3 2026 results",
     "expected": "2026-10-22",
     "status": "published",
     "note": null,
     "published": "2026-10-22",
     "release": {
      "url": "https://www.besi.com/investor-relations/press-releases/details/be-semiconductor-industries-nv-announces-q3-2026-results/"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q3 2026",
     "expected": "2026-10-23",
     "status": "published",
     "note": null,
     "published": "2026-10-23",
     "release": {
      "url": "https://storage.mfn.se/27f063cf-1b04-4cf1-9e43-f6ad8c5dab89/interim-report-q3-2026.pdf",
      "file": "reports/rb/indt-Q3-2026-release.pdf",
      "bytes": 676568
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q3 2026 results",
     "expected": "2026-10-27",
     "status": "published",
     "note": null,
     "published": "2026-10-27",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828026067578/q32026pressrelease.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q1 FY2027 results (quarter to Sep)",
     "expected": "2026-10-28",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-10-28",
     "release": {
      "url": "https://ir.kla.com/news-events/press-releases/detail/523/kla-corporation-reports-fiscal-2027-first-quarter-results"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "imi-lon",
     "label": "Q3 2026 trading update",
     "expected": "2026-10-29",
     "status": "published",
     "note": null,
     "published": "2026-10-29",
     "release": {
      "url": "https://www.imiplc.com/media/by0dbu01/imi-plc-trading-update-october-2026.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q3 2026 trading update",
     "expected": "2026-10-29",
     "status": "published",
     "note": null,
     "published": "2026-10-29",
     "release": {
      "url": "https://www.oerlikon.com/en/about-us/media/press-releases/third-quarter-2026-trading-update/"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "9M 2026 results",
     "expected": "2026-11-03",
     "status": "published",
     "note": null,
     "published": "2026-11-03",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2026/media-release-third-quarter-2026.pdf",
      "file": "reports/rb/gebn-Q3-2026-release.pdf",
      "bytes": 142689
     },
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q3 2026 results",
     "expected": "2026-11-04",
     "status": "published",
     "note": null,
     "published": "2026-11-04",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465926122745/wts-ex99d1.htm"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q3 2026 results",
     "expected": "2026-11-04",
     "status": "published",
     "note": null,
     "published": "2026-11-04",
     "release": {
      "url": "https://investor.mks.com/news-releases/news-release-details/mks-inc-reports-third-quarter-2026-financial-results"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "lr-par",
     "label": "9M 2026 results",
     "expected": "2026-11-05",
     "status": "published",
     "note": null,
     "published": "2026-11-05",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/9m/Legrand_Press_Release_Results_9M2026_1793791550.pdf",
      "file": "reports/rb/lr-Q3-2026-release.pdf",
      "bytes": 390113
     },
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q3 2026 market update",
     "expected": "2026-11-10",
     "status": "published",
     "note": null,
     "published": "2026-11-10",
     "release": {
      "url": "https://www.tkhgroup.com/news/q3-2026-market-update"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q4 FY2026 results (quarter to Oct)",
     "expected": "2026-11-12",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2026-11-12",
     "release": {
      "url": "https://ir.appliedmaterials.com/news-releases/news-release-details/applied-materials-announces-fourth-quarter-and-fiscal-year-2026"
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "Q1-2027",
   "label": "Q1 2027",
   "covers": "January–March 2027",
   "aalb": {
    "date": "2027-04-29",
    "label": "Q1 2027 trading update",
    "status": "confirmed"
   },
   "peers": [
    {
     "co": "gebn-swx",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "imi-lon",
     "label": "Q1 2027 trading update",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q1 2027 report",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q1 2027 sales",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q1 2027",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q1 2027 market update",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2027 trading update",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lr-par",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q1 2027 trading update",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2027 quarter results (Q3 FY2027)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q2 FY2027 results (quarter to Apr)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q3 FY2027 results (quarter to Mar)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ],
   "y": 2027
  },
  {
   "k": "Q2-2027",
   "label": "Q2 / H1 2027",
   "covers": "April–June 2027 (half year)",
   "aalb": {
    "date": "2027-07-22",
    "label": "H1 2027 results",
    "status": "estimated"
   },
   "peers": [
    {
     "co": "gebn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "gf-swx",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "imi-lon",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "bean-swx",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "rwc-asx",
     "label": "FY2027 results (year to Jun)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "FY"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2027 report (January–June)",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "boy-lon",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "fr-par",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q2 2027 (January–June)",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "e28-ses",
     "label": "H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2027 quarter results (Q4 FY2027)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2027 results (quarter to Jul)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q4 FY2027 results (quarter to Jun)",
     "expected": null,
     "status": null,
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q2 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    }
   ],
   "y": 2027
  },
  {
   "k": "Q3-2027",
   "label": "Q3 2027",
   "covers": "July–September 2027",
   "aalb": {
    "date": "2027-10-21",
    "label": "Q3 2027 trading update",
    "status": "estimated"
   },
   "peers": [
    {
     "co": "asml-ams",
     "label": "Q3 2027 results",
     "expected": "2027-10-13",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q3 2027 trading update",
     "expected": "2027-10-14",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q3 2027 results",
     "expected": "2027-10-19",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q3 2027 results",
     "expected": "2027-10-19",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Sep 2027 quarter results (Q1 FY2028)",
     "expected": "2027-10-20",
     "status": "estimated",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q3 2027 report",
     "expected": "2027-10-21",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q3 2027 results",
     "expected": "2027-10-21",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q3 2027 sales",
     "expected": "2027-10-21",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q3 2027 results",
     "expected": "2027-10-21",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q3 2027",
     "expected": "2027-10-22",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q3 2027 results",
     "expected": "2027-10-26",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q1 FY2028 results (quarter to Sep)",
     "expected": "2027-10-27",
     "status": "estimated",
     "note": "Fiscal year ends June",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "imi-lon",
     "label": "Q3 2027 trading update",
     "expected": "2027-10-28",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q3 2027 trading update",
     "expected": "2027-10-28",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q3 2027 results",
     "expected": "2027-11-03",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q3 2027 results",
     "expected": "2027-11-03",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q3 2027 market update",
     "expected": "2027-11-09",
     "status": "estimated",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q4 FY2027 results (quarter to Oct)",
     "expected": "2027-11-11",
     "status": "estimated",
     "note": "Fiscal year ends October",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "9M 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "lr-par",
     "label": "9M 2027 results",
     "expected": null,
     "status": null,
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Fiscal year ends June · Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": "none",
     "note": "Half-yearly reporter: no publication for this quarter",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ],
   "y": 2027
  }
 ],
 "reviews": []
};
