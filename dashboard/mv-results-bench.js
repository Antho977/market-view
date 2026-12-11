/* Results benchmark (Market View). Maintained by Claude (daily and weekly tasks).
   periods[] = Aalberts reporting moments: k (FY2026, Q1-2027, H1-2027, Q3-2027), label, win (season window), aalb {date, label, status} (null = date not announced yet),
   peers[] { co, label, expected, status (confirmed/estimated), published, release {url, file}, deck {url, file}, card } — official documents only;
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
   "k": "FY2026",
   "label": "FY 2026 results",
   "win": [
    "2027-01-01",
    "2027-03-31"
   ],
   "aalb": {
    "date": "2027-02-23",
    "label": "FY 2026 results",
    "status": "confirmed"
   },
   "peers": [
    {
     "co": "gebn-swx",
     "label": "FY 2026 sales (first information)",
     "expected": "2027-01-14",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": "FY 2026 sales",
     "expected": "2027-01-18",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "indt-ome",
     "label": "Year-end report 2026",
     "expected": "2027-01-27",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lrcx-us",
     "label": "Dec 2026 quarter results",
     "expected": "2027-01-27",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "asml-ams",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-01-27",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "atco-a-ome",
     "label": "Q4 2026 report",
     "expected": "2027-01-28",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "hon-us",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-01-28",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "abbn-swx",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-01-28",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "klac-us",
     "label": "Q2 FY2027 results",
     "expected": "2027-01-28",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mli-us",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-02-02",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "wts-us",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-02-10",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lr-par",
     "label": "FY 2026 results",
     "expected": "2027-02-10",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "amat-us",
     "label": "Q1 FY2027 results",
     "expected": "2027-02-11",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": "H1 FY2027 results",
     "expected": "2027-02-16",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mksi-us",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-02-16",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "besi-ams",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-02-18",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "uctt-us",
     "label": "Q4 / FY 2026 results",
     "expected": "2027-02-22",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "oerl-swx",
     "label": "FY 2026 results",
     "expected": "2027-02-23",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "fr-par",
     "label": "FY 2026 results",
     "expected": "2027-02-25",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": "FY 2026 results",
     "expected": "2027-02-26",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "vacn-swx",
     "label": "FY 2026 results",
     "expected": "2027-03-02",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gf-swx",
     "label": "FY 2026 results",
     "expected": "2027-03-03",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "tweka-ams",
     "label": "FY 2026 results",
     "expected": "2027-03-04",
     "status": "estimated",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "imi-lon",
     "label": "FY 2026 results",
     "expected": "2027-03-09",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": "FY 2026 results",
     "expected": "2027-03-11",
     "status": "estimated",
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
   "win": [
    "2027-04-01",
    "2027-05-31"
   ],
   "aalb": {
    "date": "2027-04-29",
    "label": "Q1 2027 trading update",
    "status": "confirmed"
   },
   "peers": [
    {
     "co": "atco-a-ome",
     "label": "Q1 2027 report",
     "expected": "2027-04-22",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lr-par",
     "label": "Q1 2027 results",
     "expected": "2027-05-05",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gebn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "imi-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mli-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "wts-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "hon-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "fr-par",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "indt-ome",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "abbn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "tweka-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "oerl-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mksi-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "uctt-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "vacn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "besi-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lrcx-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "amat-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "klac-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "asml-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "H1-2027",
   "label": "H1 2027",
   "win": [
    "2027-07-01",
    "2027-08-31"
   ],
   "aalb": null,
   "peers": [
    {
     "co": "gf-swx",
     "label": "H1 2027 results",
     "expected": "2027-07-16",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "atco-a-ome",
     "label": "Q2 2027 report",
     "expected": "2027-07-16",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gebn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "imi-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mli-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "wts-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "hon-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "fr-par",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "indt-ome",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "abbn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "tweka-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "oerl-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lr-par",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mksi-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "uctt-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "vacn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "besi-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lrcx-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "amat-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "klac-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "asml-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  },
  {
   "k": "Q3-2027",
   "label": "Q3 2027",
   "win": [
    "2027-10-01",
    "2027-11-30"
   ],
   "aalb": null,
   "peers": [
    {
     "co": "atco-a-ome",
     "label": "Q3 2027 report",
     "expected": "2027-10-21",
     "status": "confirmed",
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gebn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "gf-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "imi-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "bean-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mli-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "wts-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "rwc-asx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "hon-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "boy-lon",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "fr-par",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "indt-ome",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "abbn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "tweka-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "oerl-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lr-par",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "mksi-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "e28-ses",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "uctt-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "vacn-swx",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "besi-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "lrcx-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "amat-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "klac-us",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    },
    {
     "co": "asml-ams",
     "label": null,
     "expected": null,
     "status": null,
     "published": null,
     "release": null,
     "deck": null,
     "card": null
    }
   ]
  }
 ],
 "drafts": [],
 "reviews": []
};
