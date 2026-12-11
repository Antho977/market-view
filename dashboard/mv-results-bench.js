/* Results benchmark (Market View). Maintained by Claude (daily and weekly tasks).
   periods[] = Aalberts reporting moments by calendar quarter covered: k (Q1-2027, Q2-2027 = Q2 / H1, Q3-2027), label, covers, aalb {date, label, status} (null = date not announced yet),
   peers[] { co, label (the company’s own name for the publication covering that quarter, null = none), note (fiscal year offset, half-yearly reporter), cover[] (what the publication contains: Q1, Q2, H1, Q3, 9M, FY — Q2 and H1 often come together), status none = no publication for that quarter, expected, status (confirmed/estimated), published, release {url, file}, deck {url, file}, card } — official documents only;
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
   ]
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
   ]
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
   ]
  }
 ],
 "reviews": []
};
