/* Structure added to the main peer table: Aalberts segment rows, Building sub-segments, and peers taken from the
   group strategy deck "2026 Q3 results peer comparison" (25 Nov 2026). Values are display text, per quarter and row;
   cells left out are blank on purpose and can be completed by hand with Edit (saved in the shared db). */
window.QSUB = {
  segRows: { Building: "building segment", Industry: "industry segment", Semicon: "semicon segment" },
  subs: [
    { k: "sub-conn", name: "building – connection systems", members: ["gebn-swx", "gf-swx", "mli-us", "rwc-asx", "x-wienerberger"] },
    { k: "sub-boil", name: "building – boiler room", members: ["imi-lon", "bean-swx", "wts-us", "x-danfoss", "x-pentair"] },
    { k: "sub-valv", name: "building – valves", members: ["x-emerson", "x-flowserve", "x-crane", "x-kitz", "x-zurn"] }
  ],
  extras: {
    "x-wienerberger": "Wienerberger", "x-danfoss": "Danfoss", "x-pentair": "Pentair", "x-emerson": "Emerson Electric",
    "x-flowserve": "Flowserve", "x-crane": "Crane Co", "x-kitz": "KITZ Corporation", "x-zurn": "Zurn Elkay"
  },
  source: "group strategy deck “2026 Q3 results peer comparison”, 25 Nov 2026 (company publications, Nasdaq, Aalberts segment results from Power BI)",
  values: {
    Q3: {
      "seg-Building": { report: "Q3 2026", org: "+9.3%", orgSub: "Q3 2025: +3.2%" },
      "seg-Industry": { report: "Q3 2026", org: "+8.6%", orgSub: "Q3 2025: −1.1%" },
      "seg-Semicon": { report: "Q3 2026", org: "+34.1%", orgSub: "Q3 2025: −17.8%" },
      "x-wienerberger": { report: "Q3 2026", revChg: "+7.9%", ebitda: "14.2% margin", mgnChg: "−290 bps", px: "−8%", guid: "LSD growth · high one-off cost" },
      "x-danfoss": { report: "no quarter results", org: "", orgSub: "climate segment" },
      "x-pentair": { report: "Q3 2026", org: "+4.4%", orgSub: "flow segment", ebitda: "26.2% margin, segment", mgnChg: "+250 bps", px: "+13%", guid: "MSD growth · outlook adjusted slightly down for flow segment" },
      "x-emerson": { report: "Q3 2026", revChg: "+7.1%", ebitda: "27.8% EBITA margin", mgnChg: "+240 bps", px: "+0%", guid: "LSD growth · Q3 growth exceeded expectations across the board" },
      "x-flowserve": { report: "Q3 2026", org: "+7.7%", ebitda: "16.5% margin", mgnChg: "+170 bps", px: "+14%", guid: "LSD growth · raised FY guidance, record backlog of 3.5B" },
      "x-crane": { report: "Q3 2026", revChg: "+28.7%", revSub: "Process Flow", ebitda: "23.9% op. margin, segment", mgnChg: "+120 bps", px: "+7%", guid: "MSD growth · raised FY guidance" },
      "x-kitz": { report: "Q3 2026", revChg: "+24.3%", revSub: "valve manufacturing", ebitda: "13.5% op. margin, segment", mgnChg: "+10 bps", px: "−3%", guid: "LDD growth · cost increase expected in Q4, but higher sales and profit" },
      "x-zurn": { report: "Q3 2026", revChg: "+8.8%", ebitda: "28.3% margin", mgnChg: "+150 bps", px: "−10%", guid: "MSD growth · outlook adjusted slightly above upper end" }
    }
  }
};
