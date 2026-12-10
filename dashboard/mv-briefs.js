/* Results briefs for the Market view page: one entry per published release, from 2027 on.
 * Added on the day a company publishes (with published + pubUrl on the matching event in mv-calendar.js).
 * Only official sources: the company's own release, RNS / ASX / SGX announcement or SEC filing.
 * Entry (shown as "Key messages" with three boxes):
 *  {co, date:"YYYY-MM-DD", event, url, sources:[{l:"Q4 2026 results (PDF)", url}], headline,
 *   figures:[{l:label, v:value, c:"vs prior year"}]   (4 key figures),
 *   guidance:{status:"raised"|"confirmed"|"lowered"|"withdrawn"|"new", text:"what the company now expects"},
 *   perf:[]  box 1: walk through the results (segments, orders, margin, cash)
 *   ma:[]    box 2: acquisitions, disposals, offers received, done or announced
 *   ops:[]   box 3: strategy progress vs mid-term targets, capacity / restructuring,
 *            innovation and new products, AI / data centres, shareholder returns, governance
 *  Bullets may start with "Label: " (shown in bold). Empty list = not discussed. */
window.MV_BRIEFS = {
 updated: "2026-12-10",
 briefs: []
};
