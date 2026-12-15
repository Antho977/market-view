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
 "updated": "2026-12-15",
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
     "co": "asml-ams",
     "label": "Q1 2025 results",
     "expected": "2025-04-16",
     "status": "published",
     "note": null,
     "published": "2025-04-16",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000093796625000014/pressreleasequarterlyresul.htm",
      "file": "reports/rb/asml-Q1-2025-release.pdf",
      "bytes": 52187
     },
     "deck": {
      "url": "https://ourbrand.asml.com/m/4911d1a455422b3f/original/Presentation-Investor-Relations-Q1-2025.pdf"
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q1 2025 results",
     "expected": "2025-04-17",
     "status": "published",
     "note": null,
     "published": "2025-04-17",
     "release": {
      "url": "https://library.e.abb.com/public/98ed699856fd412a843c359a66d391ad/ABB-Q1-2025-press-release-English.pdf",
      "file": "reports/rb/abbn-Q1-2025-release.pdf",
      "bytes": 711846
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q1 2025 trading update",
     "expected": "2025-04-17",
     "status": "published",
     "note": null,
     "published": "2025-04-17",
     "release": {
      "url": "https://www.vatgroup.com/files/live/sites/vat/files/financial_reports/2025/VAT%20media%20release%20on%20Q1%202025%20trading%20update.pdf",
      "file": "reports/rb/vacn-Q1-2025-release.pdf",
      "bytes": 123969
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q1 2025 results",
     "expected": "2025-04-22",
     "status": "published",
     "note": null,
     "published": "2025-04-22",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943925000015/exhibit991q12025earningsre.htm",
      "file": "reports/rb/mli-Q1-2025-release.pdf",
      "bytes": 71287
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2025 quarter results (Q3 FY2025)",
     "expected": "2025-04-23",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-04-23",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000051/lrcx_exhibitx991xq3x2025.htm",
      "file": "reports/rb/lrcx-Q1-2025-release.pdf",
      "bytes": 83616
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q1 2025 results",
     "expected": "2025-04-23",
     "status": "published",
     "note": null,
     "published": "2025-04-23",
     "release": {
      "url": "https://www.besi.com/fileadmin/user_upload/Q1-2025.pdf",
      "file": "reports/rb/besi-Q1-2025-release.pdf",
      "bytes": 290130
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q1 2025",
     "expected": "2025-04-25",
     "status": "published",
     "note": null,
     "published": "2025-04-25",
     "release": {
      "url": "https://storage.mfn.se/344d4771-e773-4451-8ce6-8820175d71f5/delarsrapport-3m-2025-eng.pdf",
      "file": "reports/rb/indt-Q1-2025-release.pdf",
      "bytes": 163892
     },
     "deck": {
      "url": "https://storage.mfn.se/a/indutrade/e5545265-43aa-402c-801b-087ac77f794b/webcast-q1-2025.pdf",
      "file": "reports/rb/indt-Q1-2025-deck.pdf",
      "bytes": 1610829
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q1 2025 results",
     "expected": "2025-04-28",
     "status": "published",
     "note": null,
     "published": "2025-04-28",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828025020279/q12025pressrelease.htm",
      "file": "reports/rb/uctt-Q1-2025-release.pdf",
      "bytes": 80866
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q1 2025 results",
     "expected": "2025-04-29",
     "status": "published",
     "note": null,
     "published": "2025-04-29",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384025000035/exhibit99-q12025earningsre.htm",
      "file": "reports/rb/hon-Q1-2025-release.pdf",
      "bytes": 132096
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q1 2025 report",
     "expected": "2025-04-29",
     "status": "published",
     "note": null,
     "published": "2025-04-29",
     "release": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20250429-en-q1-2025-rs.pdf",
      "file": "reports/rb/atco-Q1-2025-release.pdf",
      "bytes": 459388
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20250429-q1-2025-handout-en-rs.pdf",
      "file": "reports/rb/atco-Q1-2025-deck.pdf",
      "bytes": 1852686
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q1 2025 sales",
     "expected": "2025-04-29",
     "status": "published",
     "note": null,
     "published": "2025-04-29",
     "release": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/04/press-release_Q1-2025-Sales.pdf",
      "file": "reports/rb/fr-Q1-2025-release.pdf",
      "bytes": 117365
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/04/Valeo_Q1-2025-Sales-presentation.pdf",
      "file": "reports/rb/fr-Q1-2025-deck.pdf",
      "bytes": 6602589
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q3 FY2025 results (quarter to Mar)",
     "expected": "2025-04-30",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-04-30",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000009/exhibit991earningsrelease0.htm",
      "file": "reports/rb/klac-Q1-2025-release.pdf",
      "bytes": 119577
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q1 2025 results",
     "expected": "2025-05-06",
     "status": "published",
     "note": null,
     "published": "2025-05-06",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2025/media-release-first-quarter-2025.pdf",
      "file": "reports/rb/gebn-Q1-2025-release.pdf",
      "bytes": 159321
     },
     "deck": {
      "url": "https://www.geberit.com/assets/downloads/presentations/2025/investor-presentation-q1-2025.pdf",
      "file": "reports/rb/gebn-Q1-2025-deck.pdf",
      "bytes": 165405
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2025 trading update",
     "expected": "2025-05-06",
     "status": "published",
     "note": null,
     "published": "2025-05-06",
     "release": {
      "url": "https://www.oerlikon.com/ecoma/files/2025-05-06_Oerlikon_NewsRelease_Q1_2025.pdf?download=1",
      "file": "reports/rb/oerl-Q1-2025-release.pdf",
      "bytes": 69655
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q1 2025 results",
     "expected": "2025-05-07",
     "status": "published",
     "note": null,
     "published": "2025-05-07",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000155837025006761/wts-20250507xex99d1.htm",
      "file": "reports/rb/wts-Q1-2025-release.pdf",
      "bytes": 124041
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q1 2025 results",
     "expected": "2025-05-07",
     "status": "published",
     "note": null,
     "published": "2025-05-07",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000095017025065768/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q1-2025-release.pdf",
      "bytes": 110159
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lr-par",
     "label": "Q1 2025 results",
     "expected": "2025-05-07",
     "status": "published",
     "note": null,
     "published": "2025-05-07",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2025/3m/Legrand_Press_Release_Results_3M2025_1746533889.pdf",
      "file": "reports/rb/lr-Q1-2025-release.pdf",
      "bytes": 147815
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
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
     "co": "tweka-ams",
     "label": "Q1 2025 market update",
     "expected": "2025-05-13",
     "status": "published",
     "note": null,
     "published": "2025-05-13",
     "release": {
      "url": "https://storage.tkhgroup.com/cms/assets/Press_Release_TKH_Market_Update_Q1_2025_Final_e2ac3036a7.pdf",
      "file": "reports/rb/tweka-Q1-2025-release.pdf",
      "bytes": 139406
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q2 FY2025 results (quarter to Apr)",
     "expected": "2025-05-15",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2025-05-15",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000000695125000017/exhibit991q22025earningsre.htm",
      "file": "reports/rb/amat-Q1-2025-release.pdf",
      "bytes": 122961
     },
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
     "co": "indt-ome",
     "label": "Interim report Q2 2025 (January–June)",
     "expected": "2025-07-15",
     "status": "published",
     "note": null,
     "published": "2025-07-15",
     "release": {
      "url": "https://storage.mfn.se/d43f649c-1dd0-4661-afff-f3d955facfa7/delarsrapport-q2-2025-eng.pdf",
      "file": "reports/rb/indt-Q2-2025-release.pdf",
      "bytes": 590255
     },
     "deck": {
      "url": "https://storage.mfn.se/a/indutrade/357ad4fe-ea7b-4fda-bfd3-d1f1e06171f3/webcast-q2-2025.pdf",
      "file": "reports/rb/indt-Q2-2025-deck.pdf",
      "bytes": 1716189
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "asml-ams",
     "label": "Q2 2025 results",
     "expected": "2025-07-16",
     "status": "published",
     "note": null,
     "published": "2025-07-16",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000162828025034992/pressreleasequarterlyresul.htm",
      "file": "reports/rb/asml-Q2-2025-release.pdf",
      "bytes": 50675
     },
     "deck": {
      "url": "https://ourbrand.asml.com/m/39670b708ea03976/original/2025_07_16_Presentation-Investor-Relations-Q2-2025.pdf"
     },
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": "2025-07-17",
     "status": "published",
     "note": null,
     "published": "2025-07-17",
     "release": {
      "url": "https://library.e.abb.com/public/809d8bd98c984d3cb075705e4c5c38b5/ABB-Q2-2025-press-release-English.pdf",
      "file": "reports/rb/abbn-Q2-2025-release.pdf",
      "bytes": 711064
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2025 report (January–June)",
     "expected": "2025-07-18",
     "status": "published",
     "note": null,
     "published": "2025-07-18",
     "release": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20250718-en-q2-2025-wg.pdf",
      "file": "reports/rb/atco-Q2-2025-release.pdf",
      "bytes": 404570
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20250718-quarterly-results-presentations-q2-2025-wg.pdf",
      "file": "reports/rb/atco-Q2-2025-deck.pdf",
      "bytes": 1865858
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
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
     "co": "mli-us",
     "label": "Q2 2025 results",
     "expected": "2025-07-22",
     "status": "published",
     "note": null,
     "published": "2025-07-22",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943925000041/exhibit991q22025earningsre.htm",
      "file": "reports/rb/mli-Q2-2025-release.pdf",
      "bytes": 78525
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": "2025-07-23",
     "status": "published",
     "note": null,
     "published": "2025-07-23",
     "release": {
      "url": "https://www.vatgroup.com/uploads/financial_reports/2025/vat-media-release-half-year-2025-results.pdf",
      "file": "reports/rb/vacn-Q2-2025-release.pdf",
      "bytes": 152098
     },
     "deck": {
      "url": "https://www.vatgroup.com/uploads/financial_reports/2025/vat-half-year-presentation-2025.pdf",
      "file": "reports/rb/vacn-Q2-2025-deck.pdf",
      "bytes": 471997
     },
     "card": null,
     "cover": [
      "Q2",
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
     "co": "hon-us",
     "label": "Q2 2025 results",
     "expected": "2025-07-24",
     "status": "published",
     "note": null,
     "published": "2025-07-24",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384025000062/exhibit99-q22025earningsre.htm",
      "file": "reports/rb/hon-Q2-2025-release.pdf",
      "bytes": 141264
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2025 results",
     "expected": "2025-07-24",
     "status": "published",
     "note": null,
     "published": "2025-07-24",
     "release": {
      "url": "https://www.besi.com/fileadmin/user_upload/Q2-2025.pdf",
      "file": "reports/rb/besi-Q2-2025-release.pdf",
      "bytes": 314976
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "fr-par",
     "label": "H1 2025 results",
     "expected": "2025-07-24",
     "status": "published",
     "note": null,
     "published": "2025-07-24",
     "release": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/07/press-release_Results-HY-2025.pdf",
      "file": "reports/rb/fr-Q2-2025-release.pdf",
      "bytes": 271859
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/07/presentation_Valeo-H1-2025-Results.pdf",
      "file": "reports/rb/fr-Q2-2025-deck.pdf",
      "bytes": 13836150
     },
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q2 2025 results",
     "expected": "2025-07-28",
     "status": "published",
     "note": null,
     "published": "2025-07-28",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828025036187/q22025pressrelease.htm",
      "file": "reports/rb/uctt-Q2-2025-release.pdf",
      "bytes": 85308
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2025 quarter results (Q4 FY2025)",
     "expected": "2025-07-30",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-07-30",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000068/lrcx_exhibitx991xq4x2025.htm",
      "file": "reports/rb/lrcx-Q2-2025-release.pdf",
      "bytes": 84998
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q4 FY2025 results (quarter to Jun)",
     "expected": "2025-07-31",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-07-31",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000020/exhibit991earningsrelease7.htm",
      "file": "reports/rb/klac-Q2-2025-release.pdf",
      "bytes": 110536
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2025 results",
     "expected": "2025-07-31",
     "status": "published",
     "note": null,
     "published": "2025-07-31",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2025/6m/Legrand_Press_Release_Results_H12025_1753878364.pdf",
      "file": "reports/rb/lr-Q2-2025-release.pdf",
      "bytes": 398337
     },
     "deck": null,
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
     "co": "oerl-swx",
     "label": "H1 2025 results",
     "expected": "2025-08-05",
     "status": "published",
     "note": null,
     "published": "2025-08-05",
     "release": {
      "url": "https://www.oerlikon.com/ecoma/files/20250805_Oerlikon_News_Release_Q2_HY2025.pdf?download=1",
      "file": "reports/rb/oerl-Q2-2025-release.pdf",
      "bytes": 174739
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
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000155837025010556/wts-20250806xex99d1.htm",
      "file": "reports/rb/wts-Q2-2025-release.pdf",
      "bytes": 133375
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2025 results",
     "expected": "2025-08-06",
     "status": "published",
     "note": null,
     "published": "2025-08-06",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000095017025104141/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q2-2025-release.pdf",
      "bytes": 122234
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2025 results",
     "expected": "2025-08-12",
     "status": "published",
     "note": null,
     "published": "2025-08-12",
     "release": {
      "url": "https://storage.tkhgroup.com/cms/assets/Press_release_TKH_H1_2025_results_Final_07ffbe4992.pdf",
      "file": "reports/rb/tweka-Q2-2025-release.pdf",
      "bytes": 510438
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2025 results (quarter to Jul)",
     "expected": "2025-08-14",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2025-08-14",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000000695125000032/exhibit991q32025earningsre.htm",
      "file": "reports/rb/amat-Q2-2025-release.pdf",
      "bytes": 122755
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "e28-ses",
     "label": "H1 2025 results",
     "expected": "2025-08-14",
     "status": "published",
     "note": "Results document not reachable from here: link is the company's SGX notice of the release date",
     "published": "2025-08-14",
     "release": {
      "url": "https://links.sgx.com/1.0.0/corporate-announcements/SMKLSLOLSA8XRQIY/854466_DateOfReleaseOf1H25Results.pdf"
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "rwc-asx",
     "label": "FY2025 results (year to Jun)",
     "expected": "2025-08-19",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-08-19",
     "release": {
      "url": "https://www.rwc.com/sites/default/files/media-file-public/rwc_fy25_full_year_results_asx_announcement.pdf",
      "file": "reports/rb/rwc-Q2-2025-release.pdf",
      "bytes": 300921
     },
     "deck": {
      "url": "https://www.rwc.com/sites/default/files/media-file-public/rwc_fy25_results_presentation_0.pdf",
      "file": "reports/rb/rwc-Q2-2025-deck.pdf",
      "bytes": 2572954
     },
     "card": null,
     "cover": [
      "FY"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q2 / H1 2025 results",
     "expected": "2025-08-20",
     "status": "published",
     "note": null,
     "published": "2025-08-20",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2025/media-release-first-half-year-2025.pdf",
      "file": "reports/rb/gebn-Q2-2025-release.pdf",
      "bytes": 117134
     },
     "deck": {
      "url": "https://www.geberit.com/assets/downloads/presentations/2025/investor-presentation-h1-2025.pdf",
      "file": "reports/rb/gebn-Q2-2025-deck.pdf",
      "bytes": 235333
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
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
     "co": "asml-ams",
     "label": "Q3 2025 results",
     "expected": "2025-10-15",
     "status": "published",
     "note": null,
     "published": "2025-10-15",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000162828025045043/pressreleasequarterlyresul.htm",
      "file": "reports/rb/asml-Q3-2025-release.pdf",
      "bytes": 55011
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q3 2025 trading update",
     "expected": "2025-10-16",
     "status": "published",
     "note": null,
     "published": "2025-10-16",
     "release": {
      "url": "https://www.vatgroup.com/uploads/financial_reports/2025/vat-media-release-q3-2025-results-en.pdf",
      "file": "reports/rb/vacn-Q3-2025-release.pdf",
      "bytes": 141707
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q3 2025 results",
     "expected": "2025-10-16",
     "status": "published",
     "note": null,
     "published": "2025-10-16",
     "release": {
      "url": "https://www.abb.com/global/en/news/130000/q3-2025-results",
      "file": "reports/rb/abbn-Q3-2025-release.pdf",
      "bytes": 51822
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q3 2025 results",
     "expected": "2025-10-21",
     "status": "published",
     "note": null,
     "published": "2025-10-21",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943925000055/exhibit991q32025earningsre.htm",
      "file": "reports/rb/mli-Q3-2025-release.pdf",
      "bytes": 74423
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q3 2025",
     "expected": "2025-10-21",
     "status": "published",
     "note": null,
     "published": "2025-10-21",
     "release": {
      "url": "https://storage.mfn.se/c557c316-94ce-4875-a787-3a2df99347d3/delarsrapport-q3-2025-eng.pdf",
      "file": "reports/rb/indt-Q3-2025-release.pdf",
      "bytes": 566335
     },
     "deck": {
      "url": "https://storage.mfn.se/a/indutrade/58af8f95-8ee2-4e62-b412-acb7955cd5da/webcast-q3-2025.pdf",
      "file": "reports/rb/indt-Q3-2025-deck.pdf",
      "bytes": 1867707
     },
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Sep 2025 quarter results (Q1 FY2026)",
     "expected": "2025-10-22",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-10-22",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754925000082/lrcx_exhibitx991xq1x2026.htm",
      "file": "reports/rb/lrcx-Q3-2025-release.pdf",
      "bytes": 79910
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q3 2025 results",
     "expected": "2025-10-23",
     "status": "published",
     "note": null,
     "published": "2025-10-23",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384025000104/exhibit99-q32025earningsre.htm",
      "file": "reports/rb/hon-Q3-2025-release.pdf",
      "bytes": 150894
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q3 2025 report",
     "expected": "2025-10-23",
     "status": "published",
     "note": null,
     "published": "2025-10-23",
     "release": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20251023-en-q3-2025-ge.pdf",
      "file": "reports/rb/atco-Q3-2025-release.pdf",
      "bytes": 410941
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20251023-q3-2025-handout-en-ge.pdf",
      "file": "reports/rb/atco-Q3-2025-deck.pdf",
      "bytes": 2306841
     },
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q3 2025 results",
     "expected": "2025-10-23",
     "status": "published",
     "note": null,
     "published": "2025-10-23",
     "release": {
      "url": "https://www.besi.com/fileadmin/user_upload/Q3-2025.pdf",
      "file": "reports/rb/besi-Q3-2025-release.pdf",
      "bytes": 310195
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q3 2025 sales",
     "expected": "2025-10-23",
     "status": "published",
     "note": null,
     "published": "2025-10-23",
     "release": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/10/Valeo_press-release_Q3-2025-Sales.pdf",
      "file": "reports/rb/fr-Q3-2025-release.pdf",
      "bytes": 142700
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2025/10/Valeo_Q3-2025-Sales_Presentation.pdf",
      "file": "reports/rb/fr-Q3-2025-deck.pdf",
      "bytes": 4938932
     },
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q3 2025 results",
     "expected": "2025-10-28",
     "status": "published",
     "note": null,
     "published": "2025-10-28",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828025046810/q32025pressrelease.htm",
      "file": "reports/rb/uctt-Q3-2025-release.pdf",
      "bytes": 86428
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q1 FY2026 results (quarter to Sep)",
     "expected": "2025-10-29",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2025-10-29",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920125000031/exhibit991earningsrelease0.htm",
      "file": "reports/rb/klac-Q3-2025-release.pdf",
      "bytes": 107524
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "9M 2025 results",
     "expected": "2025-11-04",
     "status": "published",
     "note": null,
     "published": "2025-11-04",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2025/media-release-third-quarter-2025.pdf",
      "file": "reports/rb/gebn-Q3-2025-release.pdf",
      "bytes": 166469
     },
     "deck": {
      "url": "https://www.geberit.com/assets/downloads/presentations/2025/investor-presentation-q3-2025.pdf",
      "file": "reports/rb/gebn-Q3-2025-deck.pdf",
      "bytes": 282514
     },
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q3 2025 trading update",
     "expected": "2025-11-04",
     "status": "published",
     "note": null,
     "published": "2025-11-04",
     "release": {
      "url": "https://www.oerlikon.com/ecoma/files/20251104_Oerlikon_NewsRelease_Q3_2025.pdf?download=1",
      "file": "reports/rb/oerl-Q3-2025-release.pdf",
      "bytes": 46542
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q3 2025 results",
     "expected": "2025-11-05",
     "status": "published",
     "note": null,
     "published": "2025-11-05",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465925107038/wts-20251105xex99d1.htm",
      "file": "reports/rb/wts-Q3-2025-release.pdf",
      "bytes": 135069
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q3 2025 results",
     "expected": "2025-11-05",
     "status": "published",
     "note": null,
     "published": "2025-11-05",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000119312525267070/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q3-2025-release.pdf",
      "bytes": 131808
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
     "co": "lr-par",
     "label": "9M 2025 results",
     "expected": "2025-11-06",
     "status": "published",
     "note": null,
     "published": "2025-11-06",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2025/9m/Legrand_Press_Release_Results_9M2025_1762350196.pdf",
      "file": "reports/rb/lr-Q3-2025-release.pdf",
      "bytes": 386825
     },
     "deck": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2025/9m/Legrand_Slideshow_9M2025_EN_1762350198.pdf",
      "file": "reports/rb/lr-Q3-2025-deck.pdf",
      "bytes": 5642822
     },
     "card": null,
     "cover": [
      "9M"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "Q3 2025 market update",
     "expected": "2025-11-11",
     "status": "published",
     "note": null,
     "published": "2025-11-11",
     "release": {
      "url": "https://storage.tkhgroup.com/cms/assets/Press_Release_TKH_Market_Update_Q3_2025_Final_8b40a1e4b9.pdf",
      "file": "reports/rb/tweka-Q3-2025-release.pdf",
      "bytes": 154353
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q4 FY2025 results (quarter to Oct)",
     "expected": "2025-11-13",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2025-11-13",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000162828025051998/exhibit991q42025earningsre.htm",
      "file": "reports/rb/amat-Q3-2025-release.pdf",
      "bytes": 128730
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
     "co": "asml-ams",
     "label": "Q1 2026 results",
     "expected": "2026-04-15",
     "status": "published",
     "note": null,
     "published": "2026-04-15",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000162828026025147/pressreleasefinancialresul.htm",
      "file": "reports/rb/asml-Q1-2026-release.pdf",
      "bytes": 49853
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q1 2026 trading update",
     "expected": "2026-04-16",
     "status": "published",
     "note": null,
     "published": "2026-04-16",
     "release": {
      "url": "https://www.vatgroup.com/uploads/financial_reports/2026/vat-media-release-q1-2026-trading-update.pdf",
      "file": "reports/rb/vacn-Q1-2026-release.pdf",
      "bytes": 132345
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mli-us",
     "label": "Q1 2026 results",
     "expected": "2026-04-21",
     "status": "published",
     "note": null,
     "published": "2026-04-21",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943926000014/exhibit991q12026earningsre.htm",
      "file": "reports/rb/mli-Q1-2026-release.pdf",
      "bytes": 70818
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2026 quarter results (Q3 FY2026)",
     "expected": "2026-04-22",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-04-22",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000020/lrcx_exhibitx991xq3x2026.htm",
      "file": "reports/rb/lrcx-Q1-2026-release.pdf",
      "bytes": 83491
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q1 2026 results",
     "expected": "2026-04-22",
     "status": "published",
     "note": null,
     "published": "2026-04-22",
     "release": {
      "url": "https://library.e.abb.com/public/dd7e26e13f7a4a4783979a725ef8ff7e/ABB-Q1-2026-press-release-English.pdf",
      "file": "reports/rb/abbn-Q1-2026-release.pdf",
      "bytes": 669105
     },
     "deck": {
      "url": "https://library.e.abb.com/public/11e19711b84e4ca3910bde33a181fb3b/ABB-Q1-2026-Group-results-presenation.pdf",
      "file": "reports/rb/abbn-Q1-2026-deck.pdf",
      "bytes": 987841
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q1 2026 results",
     "expected": "2026-04-23",
     "status": "published",
     "note": null,
     "published": "2026-04-23",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384026000055/exhibit99-q12026earningsre.htm",
      "file": "reports/rb/hon-Q1-2026-release.pdf",
      "bytes": 148899
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q1 2026 results",
     "expected": "2026-04-23",
     "status": "published",
     "note": null,
     "published": "2026-04-23",
     "release": {
      "url": "https://www.besi.com/fileadmin/user_upload/Q1-2026.pdf",
      "file": "reports/rb/besi-Q1-2026-release.pdf",
      "bytes": 257912
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "fr-par",
     "label": "Q1 2026 sales",
     "expected": "2026-04-23",
     "status": "published",
     "note": null,
     "published": "2026-04-23",
     "release": {
      "url": "https://www.valeo.com/wp-content/uploads/2026/04/press-release_Valeo-First-quarter-results-2026.pdf",
      "file": "reports/rb/fr-Q1-2026-release.pdf",
      "bytes": 878284
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2026/04/Valeo-Q1-2026-Sales-presentation.pdf",
      "file": "reports/rb/fr-Q1-2026-deck.pdf",
      "bytes": 3947791
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q1 2026",
     "expected": "2026-04-24",
     "status": "published",
     "note": null,
     "published": "2026-04-24",
     "release": {
      "url": "https://storage.mfn.se/0df86d7c-43ab-4a39-ae15-a035828e2fa2/interim-report-1-january-31-march-2026.pdf",
      "file": "reports/rb/indt-Q1-2026-release.pdf",
      "bytes": 631245
     },
     "deck": {
      "url": "https://storage.mfn.se/a/indutrade/55c98847-07a6-4227-9783-7bf63aafe343/webcast-q1-2026-vf2.pdf",
      "file": "reports/rb/indt-Q1-2026-deck.pdf",
      "bytes": 1680906
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q1 2026 report",
     "expected": "2026-04-28",
     "status": "published",
     "note": null,
     "published": "2026-04-28",
     "release": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20260428-en-q1-2026-ib.pdf",
      "file": "reports/rb/atco-Q1-2026-release.pdf",
      "bytes": 496892
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20260428-q1-2026-quarterly-results-presentation-en-ib.pdf",
      "file": "reports/rb/atco-Q1-2026-deck.pdf",
      "bytes": 2246840
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "uctt-us",
     "label": "Q1 2026 results",
     "expected": "2026-04-28",
     "status": "published",
     "note": null,
     "published": "2026-04-28",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828026027952/q12026pressrelease.htm",
      "file": "reports/rb/uctt-Q1-2026-release.pdf",
      "bytes": 83778
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q3 FY2026 results (quarter to Mar)",
     "expected": "2026-04-29",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-04-29",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000014/exhibit991earningsrelease3.htm",
      "file": "reports/rb/klac-Q1-2026-release.pdf",
      "bytes": 113046
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2026 trading update",
     "expected": "2026-04-30",
     "status": "published",
     "note": null,
     "published": "2026-04-30",
     "release": {
      "url": "https://www.oerlikon.com/ecoma/files/2026-04-30_Oerlikon_NewsRelease_Q1_2026.pdf?download=true",
      "file": "reports/rb/oerl-Q1-2026-release.pdf",
      "bytes": 142582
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
     "expected": "2026-05-05",
     "status": "published",
     "note": null,
     "published": "2026-05-05",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2026/media-release-first-quarter-2026.pdf",
      "file": "reports/rb/gebn-Q1-2026-release.pdf",
      "bytes": 145168
     },
     "deck": {
      "url": "https://www.geberit.com/assets/downloads/presentations/2026/investor-presentation-q1-2026.pdf",
      "file": "reports/rb/gebn-Q1-2026-deck.pdf",
      "bytes": 549854
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "wts-us",
     "label": "Q1 2026 results",
     "expected": "2026-05-06",
     "status": "published",
     "note": null,
     "published": "2026-05-06",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465926056325/wts-20260506xex99d1.htm",
      "file": "reports/rb/wts-Q1-2026-release.pdf",
      "bytes": 125361
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q1 2026 results",
     "expected": "2026-05-06",
     "status": "published",
     "note": null,
     "published": "2026-05-06",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000119312526209140/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q1-2026-release.pdf",
      "bytes": 111203
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "lr-par",
     "label": "Q1 2026 results",
     "expected": "2026-05-07",
     "status": "published",
     "note": null,
     "published": "2026-05-07",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/3m/Legrand_Press_Release_Results_3M2026_1778074218.pdf",
      "file": "reports/rb/lr-Q1-2026-release.pdf",
      "bytes": 383722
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
     "co": "tweka-ams",
     "label": "Q1 2026 market update",
     "expected": "2026-05-12",
     "status": "published",
     "note": null,
     "published": "2026-05-12",
     "release": {
      "url": "https://storage.tkhgroup.com/cms/assets/Press_Release_TKH_Market_Update_Q1_2026_Final_b3ef65b567.pdf",
      "file": "reports/rb/tweka-Q1-2026-release.pdf",
      "bytes": 184664
     },
     "deck": {
      "url": "https://storage.tkhgroup.com/cms/assets/TKH_Q1_2026_Analyst_Presentation_eb0d8f4d9c.pdf",
      "file": "reports/rb/tweka-Q1-2026-deck.pdf",
      "bytes": 966994
     },
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q2 FY2026 results (quarter to Apr)",
     "expected": "2026-05-14",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2026-05-14",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000162828026035071/exhibit991q22026earningsre.htm",
      "file": "reports/rb/amat-Q1-2026-release.pdf",
      "bytes": 134435
     },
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
     "co": "asml-ams",
     "label": "Q2 2026 results",
     "expected": "2026-07-15",
     "status": "published",
     "note": null,
     "published": "2026-07-15",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/pressreleasefinancialresul.htm",
      "file": "reports/rb/asml-Q2-2026-release.pdf",
      "bytes": 51439
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2026 report (January–June)",
     "expected": "2026-07-16",
     "status": "published",
     "note": null,
     "published": "2026-07-16",
     "release": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20260716-en-q2-2026-fl.pdf",
      "file": "reports/rb/atco-Q2-2026-release.pdf",
      "bytes": 507864
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20260716-quarterly-results-presentations-q2-2026-en-fl.pdf",
      "file": "reports/rb/atco-Q2-2026-deck.pdf",
      "bytes": 2191750
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2026 results",
     "expected": "2026-07-16",
     "status": "published",
     "note": null,
     "published": "2026-07-16",
     "release": {
      "url": "https://library.e.abb.com/public/c585b474e3f44783bd99eb5c5ba56039/ABB%20Q2%202026%20Press%20release%20English.pdf",
      "file": "reports/rb/abbn-Q2-2026-release.pdf",
      "bytes": 677923
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "indt-ome",
     "label": "Interim report Q2 2026 (January–June)",
     "expected": "2026-07-16",
     "status": "published",
     "note": null,
     "published": "2026-07-16",
     "release": {
      "url": "https://storage.mfn.se/55d30722-da53-43f1-927c-84f18fb25623/interim-report-second-quarter-and-first-half-of-2026.pdf",
      "file": "reports/rb/indt-Q2-2026-release.pdf",
      "bytes": 653036
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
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
     "co": "mli-us",
     "label": "Q2 2026 results",
     "expected": "2026-07-21",
     "status": "published",
     "note": null,
     "published": "2026-07-21",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943926000029/exhibit991q22026earningsre.htm",
      "file": "reports/rb/mli-Q2-2026-release.pdf",
      "bytes": 75259
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2026 results",
     "expected": "2026-07-22",
     "status": "published",
     "note": null,
     "published": "2026-07-22",
     "release": {
      "url": "https://www.vatgroup.com/files/live/sites/vat/files/Investor%20relations/half-year-report/2026/vat-media-release-half-year-2026-results-en.pdf",
      "file": "reports/rb/vacn-Q2-2026-release.pdf",
      "bytes": 286671
     },
     "deck": {
      "url": "https://www.vatgroup.com/files/live/sites/vat/files/Investor%20relations/half-year-report/2026/vat-q2-half-year-2026-presentation.pdf",
      "file": "reports/rb/vacn-Q2-2026-deck.pdf",
      "bytes": 1131402
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ]
    },
    {
     "co": "fr-par",
     "label": "H1 2026 results",
     "expected": "2026-07-22",
     "status": "published",
     "note": null,
     "published": "2026-07-22",
     "release": {
      "url": "https://www.valeo.com/wp-content/uploads/2026/07/press-release_Valeo-H1-2026-Results.pdf",
      "file": "reports/rb/fr-Q2-2026-release.pdf",
      "bytes": 934695
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2026/07/Presentation-Valeo-H1-2026-Results.pdf",
      "file": "reports/rb/fr-Q2-2026-deck.pdf",
      "bytes": 9980945
     },
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q2 2026 results",
     "expected": "2026-07-23",
     "status": "published",
     "note": null,
     "published": "2026-07-23",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384026000120/exhibit99-q22026earningsre.htm",
      "file": "reports/rb/hon-Q2-2026-release.pdf",
      "bytes": 181754
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2026 results",
     "expected": "2026-07-23",
     "status": "published",
     "note": null,
     "published": "2026-07-23",
     "release": {
      "url": "https://www.besi.com/fileadmin/user_upload/PR_Q2-2026.pdf",
      "file": "reports/rb/besi-Q2-2026-release.pdf",
      "bytes": 273154
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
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
     "co": "klac-us",
     "label": "Q4 FY2026 results (quarter to Jun)",
     "expected": "2026-07-28",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-07-28",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000024/exhibit991earningsrelease7.htm",
      "file": "reports/rb/klac-Q2-2026-release.pdf",
      "bytes": 110855
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2026 quarter results (Q4 FY2026)",
     "expected": "2026-07-29",
     "status": "published",
     "note": "Fiscal year ends June",
     "published": "2026-07-29",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000033/lrcx_exhibitx991xq4x2026.htm",
      "file": "reports/rb/lrcx-Q2-2026-release.pdf",
      "bytes": 84036
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2026 results",
     "expected": "2026-07-29",
     "status": "published",
     "note": null,
     "published": "2026-07-29",
     "release": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/6m/Legrand_Press_Release_Results_6M2026_1785247989.pdf",
      "file": "reports/rb/lr-Q2-2026-release.pdf",
      "bytes": 381510
     },
     "deck": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/6m/Legrand_Slideshow_H12026_EN%20_1785247986.pdf",
      "file": "reports/rb/lr-Q2-2026-deck.pdf",
      "bytes": 6715937
     },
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
     "co": "uctt-us",
     "label": "Q2 2026 results",
     "expected": "2026-08-03",
     "status": "published",
     "note": null,
     "published": "2026-08-03",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828026051853/q22026pressrelease.htm",
      "file": "reports/rb/uctt-Q2-2026-release.pdf",
      "bytes": 85746
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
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
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465926091165/wts-20260805xex99d1.htm",
      "file": "reports/rb/wts-Q2-2026-release.pdf",
      "bytes": 134034
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2026 results",
     "expected": "2026-08-05",
     "status": "published",
     "note": null,
     "published": "2026-08-05",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000119312526335274/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q2-2026-release.pdf",
      "bytes": 123416
     },
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "H1 2026 results",
     "expected": "2026-08-06",
     "status": "published",
     "note": null,
     "published": "2026-08-06",
     "release": {
      "url": "https://www.oerlikon.com/ecoma/files/Oerlikon_InterimReportHY2026.pdf?download=true",
      "file": "reports/rb/oerl-Q2-2026-release.pdf",
      "bytes": 596166
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2026 results",
     "expected": "2026-08-11",
     "status": "published",
     "note": null,
     "published": "2026-08-11",
     "release": {
      "url": "https://storage.tkhgroup.com/cms/assets/TKH_H1_2026_Results_Release_991059911b.pdf",
      "file": "reports/rb/tweka-Q2-2026-release.pdf",
      "bytes": 575103
     },
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2026 results (quarter to Jul)",
     "expected": "2026-08-13",
     "status": "published",
     "note": "Fiscal year ends October",
     "published": "2026-08-13",
     "release": {
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000162828026056699/exhibit991q32026earningsre.htm",
      "file": "reports/rb/amat-Q2-2026-release.pdf",
      "bytes": 137719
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
     "expected": "2026-08-19",
     "status": "published",
     "note": null,
     "published": "2026-08-19",
     "release": {
      "url": "https://www.geberit.com/assets/downloads/media-releases/2026/media-release-first-half-year-2026.pdf",
      "file": "reports/rb/gebn-Q2-2026-release.pdf",
      "bytes": 155947
     },
     "deck": {
      "url": "https://www.geberit.com/assets/downloads/presentations/2026/investor-presentation-h1-2026.pdf",
      "file": "reports/rb/gebn-Q2-2026-deck.pdf",
      "bytes": 571320
     },
     "card": null,
     "cover": [
      "Q2",
      "H1"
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
      "url": "https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/pressreleasefinancialresul.htm",
      "file": "reports/rb/asml-Q3-2026-release.pdf",
      "bytes": 62566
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
      "url": "https://www.sec.gov/Archives/edgar/data/89439/000008943926000038/exhibit991q32026earningsre.htm",
      "file": "reports/rb/mli-Q3-2026-release.pdf",
      "bytes": 75639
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
      "url": "https://library.e.abb.com/public/8954633d5ea54a4fb35da2ddbd1834f7/ABB-Q3-2026-press-release-English.pdf",
      "file": "reports/rb/abbn-Q3-2026-release.pdf",
      "bytes": 726394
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
      "url": "https://www.sec.gov/Archives/edgar/data/707549/000070754926000052/lrcx_exhibitx991xq1x2027.htm",
      "file": "reports/rb/lrcx-Q3-2026-release.pdf",
      "bytes": 81623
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
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/20261022-en-q3-2026-dd.pdf",
      "file": "reports/rb/atco-Q3-2026-release.pdf",
      "bytes": 516390
     },
     "deck": {
      "url": "https://www.atlascopcogroup.com/content/dam/atlas-copco/group/documents/investors/financial-publications/english/quarterly-results-presentation-q3-2026-en.pdf",
      "file": "reports/rb/atco-Q3-2026-deck.pdf",
      "bytes": 3457530
     },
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
      "url": "https://www.sec.gov/Archives/edgar/data/773840/000077384026000141/exhibit99-q32026earningsre.htm",
      "file": "reports/rb/hon-Q3-2026-release.pdf",
      "bytes": 150768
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
      "url": "https://www.valeo.com/wp-content/uploads/2026/10/press-release_Q3-2026-Sales.pdf",
      "file": "reports/rb/fr-Q3-2026-release.pdf",
      "bytes": 853104
     },
     "deck": {
      "url": "https://www.valeo.com/wp-content/uploads/2026/10/presentation_Valeo-Q3-2026-Sales.pdf",
      "file": "reports/rb/fr-Q3-2026-deck.pdf",
      "bytes": 4321416
     },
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
      "url": "https://www.besi.com/fileadmin/user_upload/PR_Q3-2026.pdf",
      "file": "reports/rb/besi-Q3-2026-release.pdf",
      "bytes": 285586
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
     "deck": {
      "url": "https://storage.mfn.se/a/indutrade/4fd1523c-b096-4f12-acd0-3279ffadd062/webcast-q3-2026.pdf",
      "file": "reports/rb/indt-Q3-2026-deck.pdf",
      "bytes": 1627215
     },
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
      "url": "https://www.sec.gov/Archives/edgar/data/1275014/000162828026067578/q32026pressrelease.htm",
      "file": "reports/rb/uctt-Q3-2026-release.pdf",
      "bytes": 87571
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
      "url": "https://www.sec.gov/Archives/edgar/data/319201/000031920126000032/exhibit991earningsrelease0.htm",
      "file": "reports/rb/klac-Q3-2026-release.pdf",
      "bytes": 110894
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
      "url": "https://www.oerlikon.com/ecoma/files/20261029_Oerlikon_News_Release_Q3_26.pdf?download=true",
      "file": "reports/rb/oerl-Q3-2026-release.pdf",
      "bytes": 130371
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
      "url": "https://www.sec.gov/Archives/edgar/data/795403/000110465926122745/wts-ex99d1.htm",
      "file": "reports/rb/wts-Q3-2026-release.pdf",
      "bytes": 135841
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
      "url": "https://www.sec.gov/Archives/edgar/data/1049502/000119312526447410/mksi-ex99_1.htm",
      "file": "reports/rb/mksi-Q3-2026-release.pdf",
      "bytes": 123784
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
     "deck": {
      "url": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/9m/Legrand_Slideshow_9M2026_EN_1793791549.pdf",
      "file": "reports/rb/lr-Q3-2026-deck.pdf",
      "bytes": 9618714
     },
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
      "url": "https://storage.tkhgroup.com/cms/assets/Press_Release_TKH_Market_Update_Q3_2026_527ce626c2.pdf",
      "file": "reports/rb/tweka-Q3-2026-release.pdf",
      "bytes": 168102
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
      "url": "https://www.sec.gov/Archives/edgar/data/6951/000162828026073360/exhibit991q42026earningsre.htm",
      "file": "reports/rb/amat-Q3-2026-release.pdf",
      "bytes": 144034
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
     "co": "vacn-swx",
     "label": "Q1 2027 trading update",
     "expected": "2027-04-15",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://www.vatgroup.com/investor-relations/event-calendar"
    },
    {
     "co": "mli-us",
     "label": "Q1 2027 results",
     "expected": "2027-04-20",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 21 Apr 2026",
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
     "expected": "2027-04-20",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://www.abb.com/global/en/company/investors/events/calendar"
    },
    {
     "co": "lrcx-us",
     "label": "Mar 2027 quarter results (Q3 FY2027)",
     "expected": "2027-04-21",
     "status": "estimated",
     "note": "Fiscal year ends June · Estimated: Mar 2026 quarter results (Q3 FY2026) was released on 22 Apr 2026",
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
     "expected": "2027-04-22",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://www.atlascopcogroup.com/en/media/press-releases/2026/2027-fin-cal"
    },
    {
     "co": "hon-us",
     "label": "Q1 2027 results",
     "expected": "2027-04-22",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 23 Apr 2026",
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
     "expected": "2027-04-22",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://www.besi.com/investor-relations/financial-calendar/"
    },
    {
     "co": "fr-par",
     "label": "Q1 2027 sales",
     "expected": "2027-04-22",
     "status": "estimated",
     "note": "Estimated: Q1 2026 sales was released on 23 Apr 2026",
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
     "expected": "2027-04-23",
     "status": "estimated",
     "note": "Estimated: Interim report Q1 2026 was released on 24 Apr 2026",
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
     "expected": "2027-04-27",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 28 Apr 2026",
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
     "expected": "2027-04-28",
     "status": "estimated",
     "note": "Fiscal year ends June · Estimated: Q3 FY2026 results (quarter to Mar) was released on 29 Apr 2026",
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
     "expected": "2027-04-28",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://investor.asml.com/"
    },
    {
     "co": "oerl-swx",
     "label": "Q1 2027 trading update",
     "expected": "2027-04-29",
     "status": "estimated",
     "note": "Estimated: Q1 2026 trading update was released on 30 Apr 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q1 2027 results",
     "expected": "2027-05-04",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 5 May 2026",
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
     "expected": "2027-05-05",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 6 May 2026",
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
     "expected": "2027-05-05",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q1"
     ],
     "src": "https://www.legrand.com/sites/default/files/Documents_PDF_Legrand/Finance/2026/9m/Legrand_Slideshow_9M2026_EN_1793791549.pdf"
    },
    {
     "co": "mksi-us",
     "label": "Q1 2027 results",
     "expected": "2027-05-05",
     "status": "estimated",
     "note": "Estimated: Q1 2026 results was released on 6 May 2026",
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
     "expected": "2027-05-11",
     "status": "estimated",
     "note": "Estimated: Q1 2026 trading update was released on 12 May 2026",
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
     "expected": "2027-05-11",
     "status": "estimated",
     "note": "Estimated: Q1 2026 market update was released on 12 May 2026",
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
     "expected": "2027-05-13",
     "status": "estimated",
     "note": "Fiscal year ends October · Estimated: Q2 FY2026 results (quarter to Apr) was released on 14 May 2026",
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
     "co": "indt-ome",
     "label": "Interim report Q2 2027 (January–June)",
     "expected": "2027-07-15",
     "status": "estimated",
     "note": "Estimated: Interim report Q2 2026 (January–June) was released on 16 Jul 2026",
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
     "expected": "2027-07-16",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 17 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2027 report (January–June)",
     "expected": "2027-07-16",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ],
     "src": "https://www.atlascopcogroup.com/en/media/press-releases/2026/2027-fin-cal"
    },
    {
     "co": "bean-swx",
     "label": "H1 2027 results",
     "expected": "2027-07-19",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 20 Jul 2026",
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
     "expected": "2027-07-20",
     "status": "estimated",
     "note": "Estimated: Q2 2026 results was released on 21 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "abbn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": "2027-07-21",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ],
     "src": "https://www.abb.com/global/en/company/investors/events/calendar"
    },
    {
     "co": "vacn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": "2027-07-21",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
     ],
     "src": "https://www.vatgroup.com/investor-relations/event-calendar"
    },
    {
     "co": "asml-ams",
     "label": "Q2 2027 results",
     "expected": "2027-07-21",
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ],
     "src": "https://investor.asml.com/"
    },
    {
     "co": "fr-par",
     "label": "H1 2027 results",
     "expected": "2027-07-21",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 22 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "hon-us",
     "label": "Q2 2027 results",
     "expected": "2027-07-22",
     "status": "estimated",
     "note": "Estimated: Q2 2026 results was released on 23 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "besi-ams",
     "label": "Q2 / H1 2027 results",
     "expected": "2027-07-22",
     "status": "estimated",
     "note": "Estimated: Q2 / H1 2026 results was released on 23 Jul 2026",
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
     "co": "boy-lon",
     "label": "H1 2027 results",
     "expected": "2027-07-27",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 28 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "klac-us",
     "label": "Q4 FY2027 results (quarter to Jun)",
     "expected": "2027-07-27",
     "status": "estimated",
     "note": "Fiscal year ends June · Estimated: Q4 FY2026 results (quarter to Jun) was released on 28 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "lr-par",
     "label": "H1 2027 results",
     "expected": "2027-07-28",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 29 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "lrcx-us",
     "label": "Jun 2027 quarter results (Q4 FY2027)",
     "expected": "2027-07-28",
     "status": "estimated",
     "note": "Fiscal year ends June · Estimated: Jun 2026 quarter results (Q4 FY2026) was released on 29 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "imi-lon",
     "label": "H1 2027 results",
     "expected": "2027-07-30",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 31 Jul 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "e28-ses",
     "label": "H1 2027 results",
     "expected": "2027-07-30",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 31 Jul 2026",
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
     "expected": "2027-08-02",
     "status": "estimated",
     "note": "Estimated: Q2 2026 results was released on 3 Aug 2026",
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
     "expected": "2027-08-04",
     "status": "estimated",
     "note": "Estimated: Q2 2026 results was released on 5 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "mksi-us",
     "label": "Q2 2027 results",
     "expected": "2027-08-04",
     "status": "estimated",
     "note": "Estimated: Q2 2026 results was released on 5 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2"
     ]
    },
    {
     "co": "oerl-swx",
     "label": "H1 2027 results",
     "expected": "2027-08-05",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 6 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "tweka-ams",
     "label": "H1 2027 results",
     "expected": "2027-08-10",
     "status": "estimated",
     "note": "Estimated: H1 2026 results was released on 11 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "H1"
     ]
    },
    {
     "co": "amat-us",
     "label": "Q3 FY2027 results (quarter to Jul)",
     "expected": "2027-08-12",
     "status": "estimated",
     "note": "Fiscal year ends October · Estimated: Q3 FY2026 results (quarter to Jul) was released on 13 Aug 2026",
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
     "expected": "2027-08-17",
     "status": "estimated",
     "note": "Fiscal year ends June · Estimated: FY2026 results (year to Jun) was released on 18 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "FY"
     ]
    },
    {
     "co": "gebn-swx",
     "label": "Q2 / H1 2027 results",
     "expected": "2027-08-18",
     "status": "estimated",
     "note": "Estimated: Q2 / H1 2026 results was released on 19 Aug 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q2",
      "H1"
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
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ],
     "src": "https://www.vatgroup.com/investor-relations/event-calendar"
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
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ],
     "src": "https://www.abb.com/global/en/company/investors/events/calendar"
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
     "status": "confirmed",
     "note": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "Q3"
     ],
     "src": "https://www.atlascopcogroup.com/en/media/press-releases/2026/2027-fin-cal"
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
     "co": "gebn-swx",
     "label": "9M 2027 results",
     "expected": "2027-11-02",
     "status": "estimated",
     "note": "Estimated: 9M 2026 results was released on 3 Nov 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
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
     "co": "lr-par",
     "label": "9M 2027 results",
     "expected": "2027-11-04",
     "status": "estimated",
     "note": "Estimated: 9M 2026 results was released on 5 Nov 2026",
     "published": null,
     "release": null,
     "deck": null,
     "card": null,
     "cover": [
      "9M"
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
