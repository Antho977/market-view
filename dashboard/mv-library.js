/* Report library: documents published with the dashboard (files in reports/).
 * Each monthly run publishes two presentations, as PDF (viewer) and PowerPoint (download).
 * Documents added from the page itself are stored in the artifact's database, not here. */
window.MV_LIB = {
 docs: [
  {id:"ir-2026-12", added:"2026-12-09", period:"2026-12", type:"IR share price development", co:"aalb-ams",
   title:"IR share price development – December 2026", file:"reports/2026-12_IR_share_price_development.pdf",
   pptx:"reports/2026-12_IR_share_price_development.pptx.b64.txt",
    sources:["Nasdaq daily closes: Aalberts, 26 peers and AEX (to 3 Dec 2026)","Aalberts price and volume: Nasdaq","EV/EBITDA FY2012–2026: Aalberts internal valuation workbook"],
   note:"Price & volume, EV/EBITDA, 12-month and 30-day peer comparison by segment. Data to 3 Dec 2026."},
  {id:"peers-2026-12", added:"2026-12-10", period:"2026-12", type:"Peer analysis by segment", co:"aalb-ams",
   title:"Peer analysis by segment – December 2026", file:"reports/2026-12_Peer_analysis_by_segment.pdf",
   pptx:"reports/2026-12_Peer_analysis_by_segment.pptx.b64.txt",
    sources:["Performance: Nasdaq daily closes, 12 months to 3 Dec 2026","Drivers: official company releases, RNS / ASX / SGX announcements and SEC filings (22 links in the PowerPoint speaker notes)"],
   note:"Peer share price performance by segment over 12 months, based on the Nasdaq data: top and underperformers in Building, Industry and Semicon, and the drivers behind the moves. Data to 3 Dec 2026."}
 ]
};
