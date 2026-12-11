/* Annual report benchmark (Market View). Maintained by Claude (daily task).
   peers[]: co, ir (investor page), fy26 = first FY 2026 results release of 2027 {label, expected, status, published, url (official), file (served copy), card},
   ar25 = latest full annual report already out (baseline for structure) {title, published, url, file, card}.
   card = { summary, structure[], themes[], targets[], wording[], kpis[] } — reading notes from the official document only.
   reviews[] (newest first) = comparisons of the redacted Aalberts draft with the peer reports:
   { id, date, draft (title of the uploaded version), basis[] (reports compared), summary, recs[{prio High|Medium|Low, theme, peers, us, rec}],
     structure[], missing[], wording[], files {pdf, docx} }. */
window.MV_AR = {
 "updated": "2026-12-11",
 "deadline": "2027-02-23",
 "peers": [
  {
   "co": "gebn-swx",
   "ir": "https://reports.geberit.com/annual-report/2025/business-report/geberit-share-information.html",
   "fy26": {
    "label": "FY 2026 sales (first information)",
    "expected": "2027-01-14",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "bean-swx",
   "ir": "https://www.belimo.com/ch/en_GB/about/investor-relations",
   "fy26": {
    "label": "FY 2026 sales",
    "expected": "2027-01-18",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "indt-ome",
   "ir": "https://mfn.se/all/a/indutrade",
   "fy26": {
    "label": "Year-end report 2026",
    "expected": "2027-01-27",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "lrcx-us",
   "ir": "https://investor.lamresearch.com/",
   "fy26": {
    "label": "Dec 2026 quarter results",
    "expected": "2027-01-27",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "asml-ams",
   "ir": "https://www.asml.com/investors",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-01-27",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "atco-a-ome",
   "ir": "https://www.atlascopcogroup.com/en/investors/calendar-and-events",
   "fy26": {
    "label": "Q4 2026 report",
    "expected": "2027-01-28",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "hon-us",
   "ir": "https://investor.honeywell.com/",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-01-28",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "abbn-swx",
   "ir": "https://www.abb.com/global/en/company/investors/events/calendar",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-01-28",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "klac-us",
   "ir": "https://ir.kla.com/",
   "fy26": {
    "label": "Q2 FY2027 results",
    "expected": "2027-01-28",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "mli-us",
   "ir": "https://ir.muellerindustries.com/",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-02-02",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "wts-us",
   "ir": "https://www.businesswire.com/news/home/20260115855468/en",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-02-10",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "lr-par",
   "ir": "https://www.abcbourse.com/marches/legrand-publie-ses-comptes-semestriels-2026-et-fixe-son-agenda-financier_700528",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-02-10",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "amat-us",
   "ir": "https://ir.appliedmaterials.com/",
   "fy26": {
    "label": "Q1 FY2027 results",
    "expected": "2027-02-11",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "rwc-asx",
   "ir": "https://announcements.asx.com.au/asxpdf/20260818/pdf/072vlvy38w14w2.pdf",
   "fy26": {
    "label": "H1 FY2027 results",
    "expected": "2027-02-16",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "mksi-us",
   "ir": "https://investor.mks.com/",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-02-16",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "besi-ams",
   "ir": "https://www.besi.com/investor-relations/financial-calendar/",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-02-18",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "uctt-us",
   "ir": "https://uct.com/investors/",
   "fy26": {
    "label": "Q4 / FY 2026 results",
    "expected": "2027-02-22",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "oerl-swx",
   "ir": "https://www.oerlikon.com/ecoma/files/2026-02-24_Oerlikon_Medienmitteilung_GJ_2025.pdf?download=1",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-02-23",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "fr-par",
   "ir": "https://live.euronext.com/en/products/equities/company-news/2026-02-26-valeo-fy-2025-results",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-02-25",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "e28-ses",
   "ir": "https://links.sgx.com/",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-02-26",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "vacn-swx",
   "ir": "https://vatgroup.com/investor-relations/financial-reports",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-03-02",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "gf-swx",
   "ir": "https://georgfischer.com/en/investors.html",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-03-03",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "tweka-ams",
   "ir": "https://www.tkhgroup.com/investors/financial-calendar",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-03-04",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "imi-lon",
   "ir": "https://www.imiplc.com/en/investors/results-reports-presentations/",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-03-09",
    "status": "confirmed",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  },
  {
   "co": "boy-lon",
   "ir": "https://www.lse.co.uk/rns/final-results-ndceaiaa8rn6lka.html",
   "fy26": {
    "label": "FY 2026 results",
    "expected": "2027-03-11",
    "status": "estimated",
    "published": null,
    "url": null,
    "file": null,
    "card": null
   },
   "ar25": {
    "title": null,
    "url": null,
    "file": null,
    "card": null
   }
  }
 ],
 "reviews": []
};
