global.window = {}; require('/home/user/market-view/mv-data.js'); require('/home/user/q3-peers/q3-data.js');
const M = window.MV, Q = window.Q3;
const add = (s, n) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const out = {};
for (const c of Q.companies) {
  const s = M.series[c.id]; if (!s) continue;
  let b = -1, e = -1;
  M.dates.forEach((d, i) => { if (d < c.date) b = i; if (d <= add(c.date, 7)) e = i; });
  out[c.id] = b >= 0 && s[b] && s[e] ? +((s[e] / s[b] - 1) * 100).toFixed(1) : null;
  console.log(c.id.padEnd(11), c.date, M.dates[b], M.dates[e], out[c.id]);
}
require('fs').writeFileSync(__dirname + '/q3px.json', JSON.stringify(out));
