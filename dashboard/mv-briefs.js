/* Results briefs for the Market view page: one entry per published release, from 2027 on.
 * Added on the day a company publishes (with published + pubUrl on the matching event in mv-calendar.js).
 * Only official sources: the company's own release, RNS / ASX / SGX announcement or SEC filing.
 * Entry: {co, date:"YYYY-MM-DD", event, url, headline,
 *   figures:[{l:label, v:value, c:"vs prior year / guidance"}],
 *   perf:[], ma:[], outlook:[], ai:[], other:[]}   (each list = short bullet points; empty list = not discussed) */
window.MV_BRIEFS = {
 updated: "2026-12-10",
 briefs: []
};
