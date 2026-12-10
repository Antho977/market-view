/* Results release calendar for the Market view page.
 * status "confirmed" = date published by the company (or its official calendar);
 * "estimated" = not announced yet, estimated from the same release last year (same weekday).
 * Checked 9 Dec 2026. src = where the date or the precedent comes from. */
window.MV_CAL = {
 checked: "2026-12-09",
 events: [
  {co:"aalb-ams", date:"2027-02-23", event:"FY 2026 results", status:"confirmed", src:"https://aalberts.com/investor"},
  {co:"aalb-ams", date:"2027-04-29", event:"Q1 2027 trading update", status:"confirmed", src:"https://aalberts.com/investor"},
  {co:"gebn-swx", date:"2027-01-14", event:"FY 2026 sales (first information)", status:"estimated", note:"Mid-January as in 2026", src:"https://reports.geberit.com/annual-report/2025/business-report/geberit-share-information.html"},
  {co:"gebn-swx", date:"2027-03-10", event:"FY 2026 results", status:"estimated", note:"Around 10 March, from Geberit's published calendar (to confirm)", src:"https://reports.geberit.com/annual-report/2025/business-report/geberit-share-information.html"},
  {co:"gf-swx", date:"2027-03-03", event:"FY 2026 results", status:"confirmed", src:"https://georgfischer.com/en/investors.html"},
  {co:"gf-swx", date:"2027-07-16", event:"H1 2027 results", status:"confirmed", src:"https://georgfischer.com/en/investors.html"},
  {co:"imi-lon", date:"2027-03-09", event:"FY 2026 results", status:"confirmed", src:"https://www.imiplc.com/en/investors/results-reports-presentations/"},
  {co:"bean-swx", date:"2027-01-18", event:"FY 2026 sales", status:"confirmed", src:"https://www.belimo.com/ch/en_GB/about/investor-relations"},
  {co:"bean-swx", date:"2027-03-01", event:"FY 2026 results and annual report", status:"confirmed", src:"https://www.belimo.com/ch/en_GB/about/investor-relations"},
  {co:"mli-us", date:"2027-02-02", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 3 Feb 2026", src:"https://ir.muellerindustries.com/"},
  {co:"wts-us", date:"2027-02-10", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 11 Feb 2026; date usually announced mid-January", src:"https://www.businesswire.com/news/home/20260115855468/en"},
  {co:"rwc-asx", date:"2027-02-16", event:"H1 FY2027 results", status:"estimated", note:"Mid-February as in 2026. Proposed acquisition by Brookfield announced Aug 2026: RWC may stop reporting if it completes", src:"https://announcements.asx.com.au/asxpdf/20260818/pdf/072vlvy38w14w2.pdf"},
  {co:"atco-a-ome", date:"2027-01-28", event:"Q4 2026 report", status:"confirmed", src:"https://www.atlascopcogroup.com/en/investors/calendar-and-events"},
  {co:"atco-a-ome", date:"2027-04-22", event:"Q1 2027 report", status:"confirmed", src:"https://www.atlascopcogroup.com/en/investors/calendar-and-events"},
  {co:"atco-a-ome", date:"2027-07-16", event:"Q2 2027 report", status:"confirmed", src:"https://www.atlascopcogroup.com/en/investors/calendar-and-events"},
  {co:"atco-a-ome", date:"2027-10-21", event:"Q3 2027 report", status:"confirmed", src:"https://www.atlascopcogroup.com/en/investors/calendar-and-events"},
  {co:"hon-us", date:"2027-01-28", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 29 Jan 2026; 2027 guidance in February", src:"https://investor.honeywell.com/"},
  {co:"boy-lon", date:"2027-03-11", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 11 Mar 2026. Possible offer by Apollo announced in 2026", src:"https://www.lse.co.uk/rns/final-results-ndceaiaa8rn6lka.html"},
  {co:"fr-par", date:"2027-02-25", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 26 Feb 2026", src:"https://live.euronext.com/en/products/equities/company-news/2026-02-26-valeo-fy-2025-results"},
  {co:"indt-ome", date:"2027-01-27", event:"Year-end report 2026", status:"confirmed", src:"https://mfn.se/all/a/indutrade"},
  {co:"abbn-swx", date:"2027-01-28", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 29 Jan 2026; some calendars show early February", src:"https://www.abb.com/global/en/company/investors/events/calendar"},
  {co:"tweka-ams", date:"2027-03-04", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 5 Mar 2026", src:"https://www.tkhgroup.com/investors/financial-calendar"},
  {co:"oerl-swx", date:"2027-02-23", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 24 Feb 2026", src:"https://www.oerlikon.com/ecoma/files/2026-02-24_Oerlikon_Medienmitteilung_GJ_2025.pdf?download=1"},
  {co:"lr-par", date:"2027-02-10", event:"FY 2026 results", status:"confirmed", src:"https://www.abcbourse.com/marches/legrand-publie-ses-comptes-semestriels-2026-et-fixe-son-agenda-financier_700528"},
  {co:"lr-par", date:"2027-05-05", event:"Q1 2027 results", status:"confirmed", src:"https://www.abcbourse.com/marches/legrand-met-en-ligne-ses-comptes-consolides-au-30-septembre-2026_705643"},
  {co:"mksi-us", date:"2027-02-16", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 17 Feb 2026", src:"https://investor.mks.com/"},
  {co:"e28-ses", date:"2027-02-26", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 27 Feb 2026", src:"https://links.sgx.com/"},
  {co:"uctt-us", date:"2027-02-22", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 23 Feb 2026, after market close", src:"https://uct.com/investors/"},
  {co:"vacn-swx", date:"2027-03-02", event:"FY 2026 results", status:"estimated", note:"FY 2025 was released on 3 Mar 2026", src:"https://vatgroup.com/investor-relations/financial-reports"},
  {co:"besi-ams", date:"2027-02-18", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 19 Feb 2026", src:"https://www.besi.com/investor-relations/financial-calendar/"},
  {co:"lrcx-us", date:"2027-01-27", event:"Dec 2026 quarter results", status:"estimated", note:"Usually announced about three weeks before", src:"https://investor.lamresearch.com/"},
  {co:"amat-us", date:"2027-02-11", event:"Q1 FY2027 results", status:"estimated", note:"Q1 FY2026 was released on 12 Feb 2026", src:"https://ir.appliedmaterials.com/"},
  {co:"klac-us", date:"2027-01-28", event:"Q2 FY2027 results", status:"estimated", note:"Late January, as usual", src:"https://ir.kla.com/"},
  {co:"asml-ams", date:"2027-01-27", event:"Q4 / FY 2026 results", status:"estimated", note:"Q4 2025 was released on 28 Jan 2026", src:"https://www.asml.com/investors"},
  {co:"mksi-us", date:"2026-12-14", event:"Investor Day 2026", status:"confirmed", note:"Strategy and long-term targets, 9:00 EST", src:"https://investor.mks.com/events-and-presentations"},
  {co:"asml-ams", date:"2027-06-10", event:"Capital Markets Day 2027", status:"confirmed", note:"Update of ASML's longer-term views", src:"https://investor.asml.com/financial-events/capital-markets-days"},
  {co:"abbn-swx", date:"2027-11-16", event:"Capital Markets Day 2027", status:"confirmed", note:"Bergamo, Italy; registration opens May 2027", src:"https://www.abb.com/global/en/company/investors/events/strategy-events/capital-markets-day-2027"}
 ]
};
